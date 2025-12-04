const PALETTE_STORAGE_KEY = 'ccnaAdminPalette';
const LAYOUT_STORAGE_KEY = 'ccnaAdminPaneWidth';

const defaultPalette = {
    light: {
        background: '#f8f9fa',
        surface: '#ffffff',
        surfaceAlt: '#f1f3f5',
        border: '#dee2e6',
        text: '#212529',
        accent: '#0d6efd',
        accentContrast: '#ffffff'
    },
    dark: {
        background: '#242426',
        surface: '#2f3033',
        surfaceAlt: '#36383c',
        border: '#44464b',
        text: '#f7f7f7',
        accent: '#66c0ff',
        accentContrast: '#0b1020'
    }
};

const MIN_OPTIONS = 4;

const state = {
    examTopics: {},
    questions: [],
    filtered: [],
    selectedId: null,
    isLoading: false,
    palette: clonePalette(defaultPalette),
    theme: 'light',
    isDirty: false,
    pendingNavigation: null,
    isPopulating: false
};

const elements = {
    alertPlaceholder: document.getElementById('alertPlaceholder'),
    questionCount: document.getElementById('questionCount'),
    questionsTable: document.getElementById('questionsTable'),
    questionSearch: document.getElementById('questionSearch'),
    refreshButton: document.getElementById('refreshQuestions'),
    newQuestionButton: document.getElementById('newQuestionBtn'),
    deleteButton: document.getElementById('deleteQuestionBtn'),
    questionForm: document.getElementById('questionForm'),
    questionId: document.getElementById('questionId'),
    questionText: document.getElementById('questionText'),
    questionCategory: document.getElementById('questionCategory'),
    questionType: document.getElementById('questionType'),
    optionsList: document.getElementById('optionsList'),
    addOptionButton: document.getElementById('addOptionBtn'),
    formTitle: document.getElementById('formTitle'),
    formSubtitle: document.getElementById('formSubtitle'),
    questionNumberInput: document.getElementById('questionNumberInput'),
    themeToggleBtn: document.getElementById('themeToggleBtn'),
    layoutContainer: document.getElementById('adminLayout'),
    resizeHandle: document.getElementById('paneResizeHandle'),
    questionPane: document.getElementById('questionPane'),
    previewLink: document.getElementById('previewLink')
};

document.addEventListener('DOMContentLoaded', () => {
    state.palette = loadPalette();
    initializeTheme();
    initializePaneResizer();
    attachEventListeners();
    resetForm();
    loadQuestions();
    window.addEventListener('storage', handleStorageChange);
    attachFormChangeListeners();
    window.addEventListener('beforeunload', handleBeforeUnload);
});

function initializeTheme() {
    const storedTheme = localStorage.getItem('ccnaAdminTheme') || 'light';
    setTheme(storedTheme);
    if (elements.themeToggleBtn) {
        elements.themeToggleBtn.addEventListener('click', () => {
            const nextTheme = state.theme === 'dark' ? 'light' : 'dark';
            setTheme(nextTheme);
        });
    }
}

function attachEventListeners() {
    elements.refreshButton.addEventListener('click', () => loadQuestions(state.selectedId));
    elements.questionSearch.addEventListener('input', () => renderQuestions());
    elements.newQuestionButton.addEventListener('click', resetForm);
    elements.deleteButton.addEventListener('click', handleDeleteQuestion);
    elements.addOptionButton.addEventListener('click', () => addOptionRow());
    elements.questionForm.addEventListener('submit', handleSaveQuestion);
    if (elements.previewLink) {
        elements.previewLink.addEventListener('click', (event) => {
            const href = elements.previewLink.getAttribute('href');
            if (!href) return;
            event.preventDefault();
            attemptNavigation(href);
        });
    }
}

function setLoading(isLoading) {
    state.isLoading = isLoading;
    elements.refreshButton.disabled = isLoading;
    elements.questionForm.querySelectorAll('input, textarea, select, button').forEach(el => {
        if (el === elements.addOptionButton) return;
        el.disabled = isLoading;
    });
    elements.addOptionButton.disabled = isLoading;
    elements.newQuestionButton.disabled = isLoading;
    elements.deleteButton.disabled = isLoading || !elements.questionId.value;
}

function setTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-bs-theme', theme);
    localStorage.setItem('ccnaAdminTheme', theme);
    applyPalette(theme);
    updateThemeIcon();
}

function applyPalette(mode) {
    const palette = (state.palette && state.palette[mode]) || defaultPalette[mode];
    const root = document.documentElement;
    root.style.setProperty('--admin-bg', palette.background);
    root.style.setProperty('--admin-surface', palette.surface);
    root.style.setProperty('--admin-surface-alt', palette.surfaceAlt);
    root.style.setProperty('--admin-border', palette.border);
    root.style.setProperty('--admin-text', palette.text);
    root.style.setProperty('--admin-accent', palette.accent);
    root.style.setProperty('--admin-accent-contrast', palette.accentContrast);
}

function loadPalette() {
    try {
        const stored = JSON.parse(localStorage.getItem(PALETTE_STORAGE_KEY));
        return {
            light: { ...defaultPalette.light, ...(stored?.light || {}) },
            dark: { ...defaultPalette.dark, ...(stored?.dark || {}) }
        };
    } catch (error) {
        console.warn('Failed to parse saved palette, reverting to defaults.', error);
        return clonePalette(defaultPalette);
    }
}

function handleStorageChange(event) {
    if (event.key === PALETTE_STORAGE_KEY) {
        state.palette = loadPalette();
        applyPalette(state.theme || 'light');
    }
}

function clonePalette(palette) {
    return JSON.parse(JSON.stringify(palette));
}

function getNextQuestionId() {
    if (!state.questions.length) {
        return 1;
    }
    const maxId = state.questions.reduce((max, q) => Math.max(max, q.id || 0), 0);
    return maxId + 1;
}

function attachFormChangeListeners() {
    if (!elements.questionForm) return;
    elements.questionForm.addEventListener('input', markDirty);
    elements.questionForm.addEventListener('change', markDirty);
}

function markDirty() {
    if (state.isPopulating) return;
    state.isDirty = true;
}

function setDirty(value) {
    state.isDirty = value;
}

function handleBeforeUnload(event) {
    if (state.isDirty) {
        event.preventDefault();
        event.returnValue = '';
    }
}

function initializePaneResizer() {
    const container = elements.layoutContainer;
    const handle = elements.resizeHandle;
    if (!container || !handle) return;

    const applyStoredWidth = () => {
        if (window.innerWidth < 992) {
            container.style.removeProperty('--pane-left-width');
            return;
        }
        const stored = parseFloat(localStorage.getItem(LAYOUT_STORAGE_KEY));
        if (!Number.isNaN(stored)) {
            setPaneWidth(stored);
        } else {
            const fallback = container.getBoundingClientRect().width * 0.45;
            setPaneWidth(fallback);
        }
    };

    applyStoredWidth();

    let isDragging = false;

    const startDrag = (event) => {
        if (window.innerWidth < 992) return;
        isDragging = true;
        document.body.classList.add('is-resizing');
        event.preventDefault();
    };

    const dragTo = (clientX) => {
        if (!isDragging || window.innerWidth < 992) return;
        const bounds = container.getBoundingClientRect();
        const minWidth = 320;
        const maxWidth = bounds.width - 340;
        let newWidth = clientX - bounds.left;
        newWidth = Math.max(minWidth, Math.min(newWidth, Math.max(minWidth, maxWidth)));
        setPaneWidth(newWidth);
        localStorage.setItem(LAYOUT_STORAGE_KEY, String(newWidth));
    };

    const handleMouseMove = (event) => dragTo(event.clientX);
    const handleTouchMove = (event) => {
        if (event.touches.length > 0) {
            dragTo(event.touches[0].clientX);
        }
    };

    const stopDrag = () => {
        if (!isDragging) return;
        isDragging = false;
        document.body.classList.remove('is-resizing');
    };

    handle.addEventListener('mousedown', startDrag);
    handle.addEventListener('touchstart', (event) => {
        startDrag(event);
        if (event.touches.length) {
            dragTo(event.touches[0].clientX);
        }
    }, { passive: false });

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('mouseup', stopDrag);
    window.addEventListener('touchend', stopDrag);
    window.addEventListener('touchcancel', stopDrag);
    window.addEventListener('resize', applyStoredWidth);
}

function setPaneWidth(widthPx) {
    const container = elements.layoutContainer;
    if (!container || window.innerWidth < 992) return;

    const bounds = container.getBoundingClientRect();
    const minWidth = 320;
    const maxWidth = bounds.width - 320;
    const clamped = Math.max(minWidth, Math.min(widthPx, maxWidth));
    container.style.setProperty('--pane-left-width', `${clamped}px`);
}

function attemptNavigation(url) {
    if (!state.isDirty) {
        window.location.href = url;
        return;
    }

    const wantsSave = confirm('You have unsaved changes. Press OK to save before leaving, or Cancel to leave without saving.');
    if (wantsSave) {
        state.pendingNavigation = url;
        elements.questionForm.requestSubmit();
    } else {
        setDirty(false);
        window.location.href = url;
    }
}

function updateThemeIcon() {
    if (!elements.themeToggleBtn) return;
    const isDark = state.theme === 'dark';
    const iconClass = isDark ? 'bi bi-sun' : 'bi bi-cloud-lightning';
    elements.themeToggleBtn.innerHTML = `<i class="${iconClass}"></i>`;
    elements.themeToggleBtn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
}

async function loadQuestions(selectId = null) {
    try {
        setLoading(true);
        const response = await fetch('/api/questions');
        if (!response.ok) {
            throw new Error('Unable to fetch questions.');
        }

        const data = await response.json();
        state.examTopics = data.examTopics || {};
        state.questions = (data.quizQuestions || []).sort((a, b) => a.id - b.id);

        renderCategoryOptions();
        renderQuestions();

        if (selectId) {
            state.selectedId = selectId;
        } else if (state.selectedId && !state.questions.some(q => q.id === state.selectedId)) {
            state.selectedId = null;
        }

        if (state.selectedId) {
            const selected = state.questions.find(q => q.id === state.selectedId);
            if (selected) {
                populateForm(selected);
                highlightSelectedRow();
            }
        } else {
            resetForm();
        }
    } catch (error) {
        console.error(error);
        showAlert('Failed to load questions. Check the server logs for details.', 'danger');
    } finally {
        setLoading(false);
    }
}

function renderCategoryOptions() {
    elements.questionCategory.innerHTML = '';
    const placeholder = document.createElement('option');
    placeholder.value = '';
    placeholder.textContent = 'Select a category';
    placeholder.disabled = true;
    placeholder.selected = true;
    elements.questionCategory.appendChild(placeholder);

    Object.keys(state.examTopics).forEach(key => {
        const option = document.createElement('option');
        option.value = state.examTopics[key].name || key;
        option.textContent = state.examTopics[key].name || key;
        elements.questionCategory.appendChild(option);
    });
}

function renderQuestions() {
    const term = elements.questionSearch.value.trim().toLowerCase();
    const list = term
        ? state.questions.filter(q => {
            const idMatch = String(q.id || '').toLowerCase().includes(term);
            const questionMatch = (q.question || '').toLowerCase().includes(term);
            const categoryMatch = (q.category || '').toLowerCase().includes(term);
            const optionsMatch = Array.isArray(q.options) && q.options.some(opt => (opt || '').toLowerCase().includes(term));
            return idMatch || questionMatch || categoryMatch || optionsMatch;
        })
        : state.questions;

    state.filtered = list;
    elements.questionsTable.innerHTML = '';
    elements.questionCount.textContent = `${state.questions.length} questions loaded`;

    if (list.length === 0) {
        const emptyRow = document.createElement('tr');
        const td = document.createElement('td');
        td.colSpan = 5;
        td.className = 'text-center text-muted py-4';
        td.textContent = term ? 'No questions match your search.' : 'No questions available.';
        emptyRow.appendChild(td);
        elements.questionsTable.appendChild(emptyRow);
        return;
    }

    const fragment = document.createDocumentFragment();
    list.forEach(question => {
        const tr = document.createElement('tr');
        if (question.id === state.selectedId) {
            tr.classList.add('table-active');
        }

        const idCell = document.createElement('td');
        idCell.textContent = question.id;

        const textCell = document.createElement('td');
        const truncated = question.question.length > 80
            ? `${question.question.slice(0, 77)}…`
            : question.question;
        textCell.textContent = truncated;

        const categoryCell = document.createElement('td');
        const categoryBadge = document.createElement('span');
        categoryBadge.className = 'badge text-bg-secondary';
        categoryBadge.textContent = question.category;
        categoryCell.appendChild(categoryBadge);

        const typeCell = document.createElement('td');
        const typeBadge = document.createElement('span');
        typeBadge.className = `badge ${question.type === 'multiple' ? 'text-bg-warning' : 'text-bg-info'}`;
        typeBadge.textContent = question.type === 'multiple' ? 'Multi' : 'Single';
        typeCell.appendChild(typeBadge);

        const actionCell = document.createElement('td');
        const editButton = document.createElement('button');
        editButton.type = 'button';
        editButton.className = 'btn btn-sm btn-outline-primary w-100';
        editButton.textContent = 'Edit';
        actionCell.appendChild(editButton);

        tr.append(idCell, textCell, categoryCell, typeCell, actionCell);

        tr.addEventListener('click', () => selectQuestion(question.id));
        editButton.addEventListener('click', (event) => {
            event.stopPropagation();
            selectQuestion(question.id);
        });

        fragment.appendChild(tr);
    });

    elements.questionsTable.appendChild(fragment);
}

function selectQuestion(id) {
    const question = state.questions.find(q => q.id === id);
    if (!question) return;

    state.selectedId = id;
    populateForm(question);
    highlightSelectedRow();
}

function highlightSelectedRow() {
    Array.from(elements.questionsTable.querySelectorAll('tr')).forEach(row => row.classList.remove('table-active'));
    const selectedRow = Array.from(elements.questionsTable.querySelectorAll('tr'))
        .find(row => Number(row.firstElementChild?.textContent) === state.selectedId);
    if (selectedRow) {
        selectedRow.classList.add('table-active');
    }
}

function resetForm() {
    state.selectedId = null;
    state.isPopulating = true;
    elements.questionForm.reset();
    elements.questionId.value = '';
    if (elements.questionNumberInput) {
        elements.questionNumberInput.value = getNextQuestionId();
    }
    elements.formTitle.textContent = 'Create Question';
    elements.formSubtitle.textContent = 'Fill out the form and click Save Question.';
    elements.deleteButton.disabled = true;
    elements.questionType.value = 'single';
    renderOptions([]);
    state.isPopulating = false;
    setDirty(false);
}

function populateForm(question) {
    state.isPopulating = true;
    elements.questionId.value = question.id;
    if (elements.questionNumberInput) {
        elements.questionNumberInput.value = question.id;
    }
    elements.questionText.value = question.question;
    if (!Array.from(elements.questionCategory.options).some(option => option.value === question.category)) {
        const fallbackOption = new Option(question.category, question.category, true, true);
        elements.questionCategory.appendChild(fallbackOption);
    }
    elements.questionCategory.value = question.category;
    elements.questionType.value = question.type;
    elements.formTitle.textContent = `Editing Question #${question.id}`;
    elements.formSubtitle.textContent = 'Update the fields below and click Save Question.';
    elements.deleteButton.disabled = false;
    renderOptions(question.options, question.correct || []);
    state.isPopulating = false;
    setDirty(false);
}

function renderOptions(options = [], correctIndexes = []) {
    elements.optionsList.innerHTML = '';
    const fallback = options.length ? options : Array.from({ length: MIN_OPTIONS }, () => '');
    fallback.forEach((text, idx) => {
        const isCorrect = correctIndexes.includes(idx);
        const row = createOptionRow(text, isCorrect);
        elements.optionsList.appendChild(row);
    });
    ensureMinimumOptions();
    updateOptionIndices();
}

function createOptionRow(value = '', isCorrect = false) {
    const wrapper = document.createElement('div');
    wrapper.className = 'option-row border rounded p-2 mb-2';
    wrapper.innerHTML = `
        <div class="d-flex align-items-center gap-2">
            <span class="badge text-bg-light text-muted option-index">1</span>
            <input type="text" class="form-control option-text" placeholder="Option text">
            <div class="form-check form-switch m-0">
                <input class="form-check-input option-correct" type="checkbox">
                <label class="form-check-label small">Correct</label>
            </div>
            <button type="button" class="btn btn-outline-danger btn-sm option-remove" title="Remove option">&times;</button>
        </div>
    `;

    const correctToggle = wrapper.querySelector('.option-correct');
    if (isCorrect) {
        correctToggle.checked = true;
    }

    const textInput = wrapper.querySelector('.option-text');
    textInput.value = value || '';

    correctToggle.addEventListener('change', () => {
        handleCorrectSelectionChange();
    });

    const removeButton = wrapper.querySelector('.option-remove');
    removeButton.addEventListener('click', () => removeOptionRow(wrapper));

    return wrapper;
}

function ensureMinimumOptions() {
    const rows = elements.optionsList.querySelectorAll('.option-row');
    let current = rows.length;
    while (current < MIN_OPTIONS) {
        elements.optionsList.appendChild(createOptionRow());
        current++;
    }
    updateOptionIndices();
}

function addOptionRow() {
    const row = createOptionRow();
    elements.optionsList.appendChild(row);
    updateOptionIndices();
    if (!state.isPopulating) {
        setDirty(true);
    }
}

function removeOptionRow(row) {
    const rows = elements.optionsList.querySelectorAll('.option-row');
    if (rows.length <= MIN_OPTIONS) {
        showAlert(`At least ${MIN_OPTIONS} options are required.`, 'warning');
        return;
    }

    row.remove();
    updateOptionIndices();
    if (!state.isPopulating) {
        setDirty(true);
    }
}

function updateOptionIndices() {
    Array.from(elements.optionsList.querySelectorAll('.option-row')).forEach((row, index) => {
        const badge = row.querySelector('.option-index');
        if (badge) {
            badge.textContent = index + 1;
        }
    });
}

function gatherFormData() {
    const question = elements.questionText.value.trim();
    const category = elements.questionCategory.value;
    const type = elements.questionType.value;
    const rows = Array.from(elements.optionsList.querySelectorAll('.option-row'));
    const desiredId = parseInt(elements.questionNumberInput.value, 10);

    if (!question) {
        showAlert('Question text is required.', 'warning');
        return null;
    }

    if (!category) {
        showAlert('Please choose a category.', 'warning');
        return null;
    }

    if (!Number.isInteger(desiredId) || desiredId < 1) {
        showAlert('Question number must be a positive integer.', 'warning');
        return null;
    }

    const options = [];
    const correct = [];

    for (let index = 0; index < rows.length; index++) {
        const textInput = rows[index].querySelector('.option-text');
        const correctInput = rows[index].querySelector('.option-correct');
        const optionText = textInput.value.trim();

        if (!optionText) {
            showAlert(`Option ${index + 1} cannot be empty.`, 'warning');
            return null;
        }

        options.push(optionText);
        if (correctInput.checked) {
            correct.push(index);
        }
    }

    if (options.length < MIN_OPTIONS) {
        showAlert(`A minimum of ${MIN_OPTIONS} options is required.`, 'warning');
        return null;
    }

    if (correct.length === 0) {
        showAlert('Mark at least one correct option.', 'warning');
        return null;
    }

    return { question, category, type, options, correct, desiredId };
}

function handleCorrectSelectionChange() {
    if (state.isPopulating) return;
    const correctCount = Array.from(elements.optionsList.querySelectorAll('.option-correct'))
        .filter(cb => cb.checked).length;
    if (correctCount > 1) {
        elements.questionType.value = 'multiple';
    }
}

async function handleSaveQuestion(event) {
    event.preventDefault();
    const payload = gatherFormData();
    if (!payload) return;

    const { desiredId, ...questionData } = payload;
    const isEditing = Boolean(elements.questionId.value);
    const questionId = Number(elements.questionId.value);
    const endpoint = isEditing ? `/api/questions/${questionId}` : '/api/questions';
    const method = isEditing ? 'PUT' : 'POST';
    const baseBody = {
        ...questionData,
        desiredId
    };
    if (isEditing) {
        baseBody.originalId = questionId;
    }

    try {
        setLoading(true);
        const savedQuestion = await submitQuestionWithConflict(endpoint, method, baseBody);
        await loadQuestions(savedQuestion.id);
        showAlert(isEditing ? 'Question updated successfully.' : 'Question created successfully.', 'success');
        setDirty(false);
        if (state.pendingNavigation) {
            const target = state.pendingNavigation;
            state.pendingNavigation = null;
            window.location.href = target;
            return;
        }
    } catch (error) {
        console.error(error);
        if (error.message === 'conflict-cancelled') {
            showAlert('Save cancelled.', 'info');
        } else {
            showAlert('Failed to save the question.', 'danger');
        }
        state.pendingNavigation = null;
    } finally {
        setLoading(false);
    }
}

async function handleDeleteQuestion() {
    const questionId = Number(elements.questionId.value);
    if (!questionId) return;

    const confirmed = confirm('Are you sure you want to delete this question? This action cannot be undone.');
    if (!confirmed) return;

    try {
        setLoading(true);
        const response = await fetch(`/api/questions/${questionId}`, { method: 'DELETE' });
        if (!response.ok) {
            throw new Error('Failed to delete question.');
        }

        await loadQuestions();
        resetForm();
        showAlert('Question deleted successfully.', 'success');
        setDirty(false);
    } catch (error) {
        console.error(error);
        showAlert('Failed to delete the question.', 'danger');
    } finally {
        setLoading(false);
    }
}

async function submitQuestionWithConflict(endpoint, method, basePayload) {
    let payload = { ...basePayload };

    while (true) {
        const response = await fetch(endpoint, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (response.status === 409) {
            let conflictData = {};
            try {
                conflictData = await response.json();
            } catch (_) {
                conflictData = {};
            }
            const resolution = promptConflictResolution(conflictData.targetId || payload.desiredId);
            if (!resolution) {
                throw new Error('conflict-cancelled');
            }
            payload = { ...basePayload, conflictResolution: resolution };
            continue;
        }

        if (!response.ok) {
            const message = await response.text();
            throw new Error(message || 'Server rejected the request.');
        }

        return response.json();
    }
}

function promptConflictResolution(targetId) {
    const message = `Question #${targetId} already exists.\n` +
        'Choose an option:\n' +
        '• Enter K to keep this number and replace the existing question.\n' +
        '• Enter B to insert before it (existing and later questions shift down).\n' +
        '• Enter A to insert after it (new question becomes the next number).';

    while (true) {
        const input = prompt(message, 'K / B / A');
        if (input === null) {
            return null;
        }

        const normalized = input.trim().toLowerCase();
        if (['k', 'keep', 'replace'].includes(normalized)) {
            return 'replace';
        }
        if (['b', 'before'].includes(normalized)) {
            return 'before';
        }
        if (['a', 'after'].includes(normalized)) {
            return 'after';
        }

        alert('Please enter K, B, or A.');
    }
}

function showAlert(message, type = 'success', timeout = 4000) {
    const wrapper = document.createElement('div');
    wrapper.className = `alert alert-${type} alert-dismissible fade show`;
    wrapper.role = 'alert';
    wrapper.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    `;

    elements.alertPlaceholder.appendChild(wrapper);

    if (timeout > 0 && window.bootstrap?.Alert) {
        setTimeout(() => {
            const alertInstance = window.bootstrap.Alert.getOrCreateInstance(wrapper);
            alertInstance.close();
        }, timeout);
    }
}
