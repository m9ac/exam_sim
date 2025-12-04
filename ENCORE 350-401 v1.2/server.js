const express = require('express');
const path = require('path');
const compression = require('compression');
const fs = require('fs');
const vm = require('vm');

const app = express();
const PORT = 3504;
const QUESTIONS_FILE = path.join(__dirname, 'public', 'questions.js');

app.use(express.json({ limit: '1mb' }));

// Enable gzip compression for large files
app.use(compression());

// Serve static files with proper headers
// Serve the main page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Serve admin dashboard
app.get('/admin', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'admin.html'));
});

// Serve static assets (styles, scripts, images, etc.)
app.use(express.static('public', {
    setHeaders: (res, servedPath) => {
        if (servedPath.endsWith('.js')) {
            res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
            res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
        }
    }
}));

function loadQuestionsFile() {
    const fileContent = fs.readFileSync(QUESTIONS_FILE, 'utf8');
    const sandbox = { console };
    vm.createContext(sandbox);
    vm.runInContext(
        `${fileContent}; globalThis.__examTopics = examTopics; globalThis.__quizQuestions = quizQuestions;`,
        sandbox,
        { filename: 'questions.js' }
    );

    if (!Array.isArray(sandbox.__quizQuestions)) {
        throw new Error('Failed to parse quiz questions from questions.js');
    }

    const quizQuestions = sandbox.__quizQuestions
        .map(q => ({ ...q }))
        .sort((a, b) => (a.id || 0) - (b.id || 0));

    return {
        examTopics: sandbox.__examTopics || {},
        quizQuestions
    };
}

function persistQuestions(questions) {
    if (!Array.isArray(questions)) {
        throw new Error('Questions payload must be an array');
    }

    questions.sort((a, b) => (a.id || 0) - (b.id || 0));

    const serializedQuestions = JSON.stringify(questions, null, 4);
    const fileContent = fs.readFileSync(QUESTIONS_FILE, 'utf8');
    const quizArrayPattern = /const quizQuestions = \[[\s\S]*?\];/;

    if (!quizArrayPattern.test(fileContent)) {
        throw new Error('Unable to locate quizQuestions array in questions.js');
    }

    let updatedContent = fileContent.replace(
        quizArrayPattern,
        `const quizQuestions = ${serializedQuestions};`
    );

    if (!updatedContent.endsWith('\n')) {
        updatedContent += '\n';
    }

    fs.writeFileSync(QUESTIONS_FILE, updatedContent, 'utf8');
}

function getNextQuestionId(questions) {
    return questions.reduce((max, q) => Math.max(max, q.id || 0), 0) + 1;
}

function normalizeQuestionId(value) {
    const candidate = parseInt(value, 10);
    return Number.isInteger(candidate) && candidate > 0 ? candidate : null;
}

function shiftQuestionIds(questions, startId, delta) {
    if (!delta) return;
    const filtered = questions.filter(q => typeof q.id === 'number' && q.id >= startId);
    const ordered = delta > 0
        ? filtered.sort((a, b) => b.id - a.id)
        : filtered.sort((a, b) => a.id - b.id);

    ordered.forEach(question => {
        question.id += delta;
    });
}

function reindexAfterDeletion(questions, removedId) {
    shiftQuestionIds(questions, removedId + 1, -1);
}

function insertQuestionWithResolution(questions, newQuestion, desiredId, conflictResolution) {
    const targetId = desiredId || getNextQuestionId(questions);
    const conflictIndex = questions.findIndex(q => q.id === targetId);

    if (conflictIndex === -1) {
        newQuestion.id = targetId;
        questions.push(newQuestion);
        return { success: true, question: newQuestion };
    }

    if (!conflictResolution) {
        return { success: false, conflict: true, targetId };
    }

    if (conflictResolution === 'replace') {
        newQuestion.id = targetId;
        questions.splice(conflictIndex, 1, newQuestion);
        return { success: true, question: newQuestion };
    }

    if (conflictResolution === 'before') {
        shiftQuestionIds(questions, targetId, 1);
        newQuestion.id = targetId;
        questions.push(newQuestion);
        return { success: true, question: newQuestion };
    }

    if (conflictResolution === 'after') {
        shiftQuestionIds(questions, targetId + 1, 1);
        newQuestion.id = targetId + 1;
        questions.push(newQuestion);
        return { success: true, question: newQuestion };
    }

    return { success: false, conflict: true, targetId };
}

function buildQuestionPayload(body) {
    return {
        question: body.question,
        type: body.type,
        options: Array.isArray(body.options) ? [...body.options] : [],
        correct: Array.isArray(body.correct) ? [...body.correct] : [],
        category: body.category
    };
}

// API: Fetch exam topics and question bank
app.get('/api/questions', (req, res) => {
    try {
        const data = loadQuestionsFile();
        res.json(data);
    } catch (error) {
        console.error('Failed to load questions:', error);
        res.status(500).json({ error: 'Failed to load questions.' });
    }
});

// API: Create new question
app.post('/api/questions', (req, res) => {
    try {
        const data = loadQuestionsFile();
        const questions = data.quizQuestions;
        const payload = req.body || {};

        if (!payload.question || !Array.isArray(payload.options) || !payload.type || !Array.isArray(payload.correct) || !payload.category) {
            return res.status(400).json({ error: 'Invalid question payload.' });
        }

        const desiredId = normalizeQuestionId(payload.desiredId) || getNextQuestionId(questions);
        const newQuestion = buildQuestionPayload(payload);
        const insertion = insertQuestionWithResolution(questions, newQuestion, desiredId, payload.conflictResolution);

        if (insertion.conflict) {
            return res.status(409).json({
                error: 'Question number already exists.',
                errorCode: 'ID_CONFLICT',
                targetId: insertion.targetId
            });
        }

        persistQuestions(questions);

        res.status(201).json(insertion.question);
    } catch (error) {
        console.error('Failed to create question:', error);
        res.status(500).json({ error: 'Failed to create question.' });
    }
});

// API: Update existing question
app.put('/api/questions/:id', (req, res) => {
    try {
        const questionId = parseInt(req.params.id, 10);
        const payload = req.body || {};
        const data = loadQuestionsFile();
        const questions = data.quizQuestions;
        const index = questions.findIndex(q => q.id === questionId);

        if (index === -1) {
            return res.status(404).json({ error: 'Question not found.' });
        }

        if (!payload.question || !Array.isArray(payload.options) || !payload.type || !Array.isArray(payload.correct) || !payload.category) {
            return res.status(400).json({ error: 'Invalid question payload.' });
        }

        const desiredId = normalizeQuestionId(payload.desiredId) || questionId;
        const conflictResolution = payload.conflictResolution;
        const existingQuestion = questions.splice(index, 1)[0];
        const updatedQuestion = buildQuestionPayload(payload);

        const insertion = insertQuestionWithResolution(questions, updatedQuestion, desiredId, conflictResolution);

        if (insertion.conflict) {
            questions.splice(index, 0, existingQuestion);
            return res.status(409).json({
                error: 'Question number already exists.',
                errorCode: 'ID_CONFLICT',
                targetId: insertion.targetId
            });
        }

        persistQuestions(questions);
        res.json(insertion.question);
    } catch (error) {
        console.error('Failed to update question:', error);
        res.status(500).json({ error: 'Failed to update question.' });
    }
});

// API: Delete question
app.delete('/api/questions/:id', (req, res) => {
    try {
        const questionId = parseInt(req.params.id, 10);
        const data = loadQuestionsFile();
        const questions = data.quizQuestions;
        const index = questions.findIndex(q => q.id === questionId);

        if (index === -1) {
            return res.status(404).json({ error: 'Question not found.' });
        }

        const [deleted] = questions.splice(index, 1);
        reindexAfterDeletion(questions, questionId);
        persistQuestions(questions);
        res.json({ success: true, deleted });
    } catch (error) {
        console.error('Failed to delete question:', error);
        res.status(500).json({ error: 'Failed to delete question.' });
    }
});

app.listen(PORT, () => {
    console.log(`Cisco ENCOR 350-401 Quiz server running at http://localhost:${PORT}`);
});
