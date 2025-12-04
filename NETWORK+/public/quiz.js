// Quiz State
let currentQuestionIndex = 0;
let activeQuestions = [];
let userAnswers = [];
let optionMappings = []; // Maps shuffled option indices to original indices
let quizStartTime = null;
let timerInterval = null;
let timeLimit = 0; // in seconds
let timeRemaining = 0;

// CompTIA A+ Core 1 Exam: 90 minutes for 90 questions = ~1 minute per question
const TIME_PER_QUESTION = 60; // 60 seconds per question

// Shuffle array function
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// Initialize topic selection on page load
window.addEventListener('DOMContentLoaded', () => {
    console.log('DOMContentLoaded fired');
    console.log('examTopics:', typeof examTopics !== 'undefined' ? examTopics : 'UNDEFINED');
    console.log('quizQuestions:', typeof quizQuestions !== 'undefined' ? quizQuestions.length + ' questions loaded' : 'UNDEFINED');

    // Wait a bit for questions.js to fully load
    setTimeout(() => {
        if (typeof examTopics === 'undefined' || typeof quizQuestions === 'undefined') {
            console.error('CRITICAL: questions.js failed to load!');
            const container = document.getElementById('topicSelection');
            if (container) {
                container.innerHTML = '<div class="alert alert-danger">Error: Quiz questions failed to load. Please refresh the page or contact support.</div>';
            }
        } else {
            initializeTopicSelection();
        }
    }, 500);
});

// Initialize topic checkboxes
function initializeTopicSelection() {
    console.log('initializeTopicSelection called');
    const container = document.getElementById('topicSelection');
    console.log('Container element:', container);

    if (!container) {
        console.error('topicSelection container not found!');
        return;
    }

    container.innerHTML = '';

    if (typeof examTopics === 'undefined') {
        console.error('examTopics is undefined!');
        return;
    }

    Object.keys(examTopics).forEach(topicKey => {
        const topic = examTopics[topicKey];
        const div = document.createElement('div');
        div.className = 'topic-checkbox-item';

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.id = 'topic_' + topicKey.replace(/\s+/g, '_');
        checkbox.value = topicKey;
        checkbox.checked = true;

        const label = document.createElement('label');
        label.htmlFor = checkbox.id;
        label.innerHTML = `<strong>${topic.name}</strong><br><small class="text-muted">${topic.description}</small>`;

        div.appendChild(checkbox);
        div.appendChild(label);
        container.appendChild(div);
    });

    console.log('Topic checkboxes created:', container.children.length);
}

// Select/Deselect all topics
function selectAllTopics() {
    document.querySelectorAll('#topicSelection input[type="checkbox"]').forEach(cb => cb.checked = true);
}

function deselectAllTopics() {
    document.querySelectorAll('#topicSelection input[type="checkbox"]').forEach(cb => cb.checked = false);
}

// Randomize Quiz Settings
function randomizeQuiz() {
    // Random number of questions (between 5 and 90)
    const questionCounts = [5, 10, 15, 25, 50, 75, 90];
    const randomCount = questionCounts[Math.floor(Math.random() * questionCounts.length)];
    document.getElementById('questionCount').value = randomCount;

    // Get all topic checkboxes
    const topicCheckboxes = document.querySelectorAll('#topicSelection input[type="checkbox"]');

    // Randomly select 1 to all topics (but at least 1)
    const numTopicsToSelect = Math.floor(Math.random() * topicCheckboxes.length) + 1;

    // First uncheck all
    topicCheckboxes.forEach(cb => cb.checked = false);

    // Randomly select topics
    const indices = Array.from({length: topicCheckboxes.length}, (_, i) => i);
    shuffleArray(indices);

    for (let i = 0; i < numTopicsToSelect; i++) {
        topicCheckboxes[indices[i]].checked = true;
    }
}

// Randomize and Start Quiz Immediately
function randomizeAndStartQuiz() {
    randomizeQuiz();
    startQuiz();
}

// Initialize Quiz
function startQuiz() {
    // Get selected topics
    const selectedTopics = Array.from(document.querySelectorAll('#topicSelection input[type="checkbox"]:checked'))
        .map(cb => cb.value);

    if (selectedTopics.length === 0) {
        alert('Please select at least one topic!');
        return;
    }

    // Filter questions by selected topics
    const filteredQuestions = quizQuestions.filter(q => selectedTopics.includes(q.category));

    if (filteredQuestions.length === 0) {
        alert('No questions available for selected topics!');
        return;
    }

    // Get selected question count
    const questionCount = parseInt(document.getElementById('questionCount').value);

    // Use weighted selection based on CompTIA A+ exam blueprint
    activeQuestions = selectWeightedQuestions(filteredQuestions, selectedTopics, questionCount);

    // Initialize user answers array and option mappings
    userAnswers = new Array(activeQuestions.length).fill(null);
    optionMappings = new Array(activeQuestions.length);

    // Create shuffled option mappings for each question
    activeQuestions.forEach((question, index) => {
        const indices = question.options.map((_, i) => i);
        optionMappings[index] = shuffleArray(indices);
    });

    // Reset current question index
    currentQuestionIndex = 0;
    quizStartTime = new Date();

    // Set up timer (1 minute per question)
    timeLimit = activeQuestions.length * TIME_PER_QUESTION;
    timeRemaining = timeLimit;
    startTimer();

    document.getElementById('welcomeScreen').style.display = 'none';
    document.getElementById('quizScreen').style.display = 'block';

    initializeQuestionNavigator();
    displayQuestion();
}

// Select questions based on CompTIA A+ Core 1 exam topic weights
function selectWeightedQuestions(questions, selectedTopics, totalCount) {
    const selectedQuestions = [];

    // Calculate total weight of selected topics
    let totalWeight = 0;
    selectedTopics.forEach(topic => {
        if (examTopics[topic]) {
            totalWeight += examTopics[topic].weight;
        }
    });

    // Calculate how many questions per topic based on weight
    selectedTopics.forEach(topic => {
        if (!examTopics[topic]) return;

        const topicWeight = examTopics[topic].weight;
        const proportion = topicWeight / totalWeight;
        const questionsForTopic = Math.round(totalCount * proportion);

        // Get questions for this topic
        const topicQuestions = questions.filter(q => q.category === topic);

        // Shuffle and select the calculated number
        const shuffled = shuffleArray(topicQuestions);
        const selected = shuffled.slice(0, Math.min(questionsForTopic, shuffled.length));

        selectedQuestions.push(...selected);
    });

    // If we don't have enough questions, fill in with random questions from available pool
    if (selectedQuestions.length < totalCount) {
        const remaining = questions.filter(q => !selectedQuestions.includes(q));
        const shuffledRemaining = shuffleArray(remaining);
        const needed = totalCount - selectedQuestions.length;
        selectedQuestions.push(...shuffledRemaining.slice(0, needed));
    }

    // If we have too many (due to rounding), trim to exact count
    if (selectedQuestions.length > totalCount) {
        return shuffleArray(selectedQuestions).slice(0, totalCount);
    }

    // Final shuffle to mix the order
    return shuffleArray(selectedQuestions);
}

// Timer functions
function startTimer() {
    updateTimerDisplay();
    timerInterval = setInterval(() => {
        timeRemaining--;
        updateTimerDisplay();

        if (timeRemaining <= 0) {
            clearInterval(timerInterval);
            alert('Time is up! Your quiz will be submitted automatically.');
            submitQuiz();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;
    const display = `Time: ${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

    const timerElement = document.getElementById('timerDisplay');
    timerElement.textContent = display;

    // Change color based on time remaining
    timerElement.classList.remove('time-warning', 'time-critical');
    const percentRemaining = (timeRemaining / timeLimit) * 100;

    if (percentRemaining <= 10) {
        timerElement.classList.add('time-critical');
    } else if (percentRemaining <= 25) {
        timerElement.classList.add('time-warning');
    }
}

function stopTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

// Initialize Question Navigator
function initializeQuestionNavigator() {
    const navigator = document.getElementById('questionNavigator');
    navigator.innerHTML = '';

    activeQuestions.forEach((_, index) => {
        const btn = document.createElement('button');
        btn.className = 'question-nav-btn';
        btn.textContent = index + 1;
        btn.onclick = () => goToQuestion(index);
        navigator.appendChild(btn);
    });

    updateQuestionNavigator();
}

// Display Current Question
function displayQuestion() {
    const question = activeQuestions[currentQuestionIndex];

    // Update question info
    document.getElementById('currentQuestion').textContent = currentQuestionIndex + 1;
    document.getElementById('totalQuestions').textContent = activeQuestions.length;
    document.getElementById('questionText').textContent = question.question;

    // Update question type badge
    const typeText = question.type === 'single' ? 'Single Answer' : 'Multiple Answers (Select all that apply)';
    document.getElementById('questionType').textContent = typeText;
    document.getElementById('questionType').className = question.type === 'single' ? 'badge bg-primary mb-3' : 'badge bg-secondary mb-3';

    // Update progress
    const progress = ((currentQuestionIndex + 1) / activeQuestions.length) * 100;
    document.getElementById('progressBar').style.width = progress + '%';
    document.getElementById('progressPercent').textContent = Math.round(progress);

    // Display options
    displayOptions();

    // Update navigation buttons
    updateNavigationButtons();

    // Update question navigator
    updateQuestionNavigator();
}

// Display Options
function displayOptions() {
    const question = activeQuestions[currentQuestionIndex];
    const container = document.getElementById('optionsContainer');
    container.innerHTML = '';

    const shuffledIndices = optionMappings[currentQuestionIndex];

    shuffledIndices.forEach((originalIndex, displayPosition) => {
        const option = question.options[originalIndex];
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option-item';

        const inputType = question.type === 'single' ? 'radio' : 'checkbox';
        const inputName = question.type === 'single' ? 'question' + currentQuestionIndex : 'question' + currentQuestionIndex + '_' + displayPosition;

        const input = document.createElement('input');
        input.type = inputType;
        input.id = 'option' + displayPosition;
        input.name = inputName;
        input.value = originalIndex;

        // Check if this option was previously selected
        if (userAnswers[currentQuestionIndex]) {
            if (question.type === 'single') {
                input.checked = userAnswers[currentQuestionIndex][0] === originalIndex;
            } else {
                input.checked = userAnswers[currentQuestionIndex].includes(originalIndex);
            }
        }

        // Add event listener
        input.addEventListener('change', () => handleOptionSelect(originalIndex));

        const label = document.createElement('label');
        label.htmlFor = 'option' + displayPosition;
        label.textContent = option;

        optionDiv.appendChild(input);
        optionDiv.appendChild(label);

        // Add click event to entire div
        optionDiv.addEventListener('click', (e) => {
            if (e.target !== input) {
                input.checked = !input.checked;
                input.dispatchEvent(new Event('change'));
            }
        });

        // Update selected class
        if (input.checked) {
            optionDiv.classList.add('selected');
        }

        container.appendChild(optionDiv);
    });
}

// Handle Option Selection
function handleOptionSelect(optionIndex) {
    const question = activeQuestions[currentQuestionIndex];

    if (question.type === 'single') {
        // Single answer: replace the answer
        userAnswers[currentQuestionIndex] = [optionIndex];
    } else {
        // Multiple answers: toggle the option
        if (!userAnswers[currentQuestionIndex]) {
            userAnswers[currentQuestionIndex] = [];
        }

        const answerArray = userAnswers[currentQuestionIndex];
        const indexInArray = answerArray.indexOf(optionIndex);

        if (indexInArray > -1) {
            answerArray.splice(indexInArray, 1);
        } else {
            answerArray.push(optionIndex);
        }

        // If no options selected, set to null
        if (answerArray.length === 0) {
            userAnswers[currentQuestionIndex] = null;
        }
    }

    // Update UI
    updateOptionStyles();
    updateQuestionNavigator();
}

// Update Option Styles
function updateOptionStyles() {
    const options = document.querySelectorAll('.option-item');
    options.forEach((option, index) => {
        const input = option.querySelector('input');
        if (input.checked) {
            option.classList.add('selected');
        } else {
            option.classList.remove('selected');
        }
    });
}

// Navigation Functions
function nextQuestion() {
    if (currentQuestionIndex < activeQuestions.length - 1) {
        currentQuestionIndex++;
        displayQuestion();
    }
}

function previousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        displayQuestion();
    }
}

function goToQuestion(index) {
    currentQuestionIndex = index;
    displayQuestion();
}

// Update Navigation Buttons
function updateNavigationButtons() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');

    // Previous button
    prevBtn.disabled = currentQuestionIndex === 0;

    // Next/Submit button
    if (currentQuestionIndex === activeQuestions.length - 1) {
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'block';
    } else {
        nextBtn.style.display = 'block';
        submitBtn.style.display = 'none';
    }
}

// Update Question Navigator
function updateQuestionNavigator() {
    const buttons = document.querySelectorAll('.question-nav-btn');
    buttons.forEach((btn, index) => {
        btn.classList.remove('current', 'answered');

        if (index === currentQuestionIndex) {
            btn.classList.add('current');
        }

        if (userAnswers[index] !== null && userAnswers[index] !== undefined) {
            btn.classList.add('answered');
        }
    });
}

// Submit Quiz
function submitQuiz() {
    // Stop the timer
    stopTimer();

    // Check if user wants to submit with unanswered questions
    const unanswered = userAnswers.filter(a => a === null).length;
    if (unanswered > 0 && timeRemaining > 0) {
        const confirmSubmit = confirm(`You have ${unanswered} unanswered question(s). Do you want to submit anyway?`);
        if (!confirmSubmit) {
            // Restart timer if user cancels
            startTimer();
            return;
        }
    }

    calculateResults();
    displayResults();
}

// Calculate Results
function calculateResults() {
    let correct = 0;
    let incorrect = 0;
    let unanswered = 0;
    const topicStats = {};

    activeQuestions.forEach((question, index) => {
        const userAnswer = userAnswers[index];
        const category = question.category;

        // Initialize topic stats if not exists
        if (!topicStats[category]) {
            topicStats[category] = { correct: 0, incorrect: 0, unanswered: 0, total: 0 };
        }

        topicStats[category].total++;

        if (userAnswer === null || userAnswer === undefined) {
            unanswered++;
            topicStats[category].unanswered++;
        } else {
            // Check if answer is correct
            const correctAnswer = question.correct;
            const isCorrect = arraysEqual(userAnswer.sort(), correctAnswer.sort());

            if (isCorrect) {
                correct++;
                topicStats[category].correct++;
            } else {
                incorrect++;
                topicStats[category].incorrect++;
            }
        }
    });

    return { correct, incorrect, unanswered, topicStats };
}

// Helper function to compare arrays
function arraysEqual(a, b) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
        if (a[i] !== b[i]) return false;
    }
    return true;
}

// Display Results
function displayResults() {
    const results = calculateResults();
    const totalQuestions = activeQuestions.length;
    const scorePercent = Math.round((results.correct / totalQuestions) * 100);

    // Hide quiz screen, show results screen
    document.getElementById('quizScreen').style.display = 'none';
    document.getElementById('resultsScreen').style.display = 'block';

    // Update score display
    document.getElementById('scorePercent').textContent = scorePercent + '%';
    document.getElementById('scoreText').textContent = `${results.correct}/${totalQuestions}`;
    document.getElementById('correctCount').textContent = results.correct;
    document.getElementById('incorrectCount').textContent = results.incorrect;
    document.getElementById('unansweredCount').textContent = results.unanswered;

    // Determine letter grade
    let grade = '';
    let gradeClass = '';
    if (scorePercent >= 90) {
        grade = 'Grade: A';
        gradeClass = 'text-success';
    } else if (scorePercent >= 80) {
        grade = 'Grade: B';
        gradeClass = 'text-info';
    } else if (scorePercent >= 70) {
        grade = 'Grade: C';
        gradeClass = 'text-warning';
    } else {
        grade = 'DID NOT PASS. RETAKE';
        gradeClass = 'text-danger';
    }

    const gradeDisplay = document.getElementById('gradeDisplay');
    gradeDisplay.textContent = grade;
    gradeDisplay.className = 'mb-3 ' + gradeClass;

    // Performance message
    const messageDiv = document.getElementById('performanceMessage');
    let message = '';
    let alertClass = '';

    if (scorePercent >= 90) {
        message = 'Excellent! You have a strong understanding of CompTIA A+ concepts!';
        alertClass = 'alert-success';
    } else if (scorePercent >= 80) {
        message = 'Great job! You\'re well on your way to CompTIA A+ certification!';
        alertClass = 'alert-info';
    } else if (scorePercent >= 70) {
        message = 'Good effort! Keep studying and you\'ll improve your score!';
        alertClass = 'alert-info';
    } else if (scorePercent >= 60) {
        message = 'Not bad, but there\'s room for improvement. Review the areas where you struggled.';
        alertClass = 'alert-warning';
    } else {
        message = 'Keep studying! Focus on the fundamentals and try again.';
        alertClass = 'alert-danger';
    }

    messageDiv.className = 'alert mt-4 ' + alertClass;
    messageDiv.textContent = message;

    // Display topic performance breakdown
    displayTopicBreakdown(results.topicStats);

    // Display detailed results
    displayDetailedResults();

    // Scroll to top
    window.scrollTo(0, 0);
}

// Display Topic Performance Breakdown
function displayTopicBreakdown(topicStats) {
    const container = document.getElementById('topicBreakdownContent');
    container.innerHTML = '';

    Object.keys(topicStats).sort().forEach(category => {
        const stats = topicStats[category];
        const percentage = Math.round((stats.correct / stats.total) * 100);

        const itemDiv = document.createElement('div');
        itemDiv.className = 'topic-performance-item';

        const header = document.createElement('div');
        header.className = 'd-flex justify-content-between align-items-center mb-2';

        const topicName = document.createElement('strong');
        topicName.textContent = examTopics[category] ? examTopics[category].name : category;

        const score = document.createElement('span');
        score.textContent = `${stats.correct}/${stats.total} (${percentage}%)`;

        header.appendChild(topicName);
        header.appendChild(score);

        const barContainer = document.createElement('div');
        barContainer.className = 'topic-performance-bar';

        const barFill = document.createElement('div');
        barFill.className = 'topic-performance-fill';
        barFill.style.width = percentage + '%';

        barContainer.appendChild(barFill);

        itemDiv.appendChild(header);
        itemDiv.appendChild(barContainer);

        container.appendChild(itemDiv);
    });
}

// Display Detailed Results
function displayDetailedResults() {
    const container = document.getElementById('detailedResults');
    container.innerHTML = '';

    activeQuestions.forEach((question, index) => {
        const resultDiv = document.createElement('div');
        resultDiv.className = 'result-item';

        const userAnswer = userAnswers[index];
        const correctAnswer = question.correct;

        // Determine if correct
        let isCorrect = false;
        let status = 'unanswered';

        if (userAnswer !== null && userAnswer !== undefined) {
            isCorrect = arraysEqual(userAnswer.sort(), correctAnswer.sort());
            status = isCorrect ? 'correct' : 'incorrect';
        }

        resultDiv.classList.add(status);

        // Question header
        const header = document.createElement('h6');
        header.innerHTML = `Question ${index + 1}: <span class="badge ${status === 'correct' ? 'bg-success' : status === 'incorrect' ? 'bg-danger' : 'bg-warning'}">${status.toUpperCase()}</span>`;
        resultDiv.appendChild(header);

        // Question text
        const questionText = document.createElement('p');
        questionText.innerHTML = `<strong>${question.question}</strong>`;
        resultDiv.appendChild(questionText);

        // User answer
        if (userAnswer !== null && userAnswer !== undefined) {
            const userAnswerText = document.createElement('p');
            const userAnswerOptions = userAnswer.map(i => question.options[i]).join(', ');
            userAnswerText.innerHTML = `<span class="user-answer">Your answer:</span> ${userAnswerOptions}`;
            resultDiv.appendChild(userAnswerText);
        } else {
            const noAnswer = document.createElement('p');
            noAnswer.innerHTML = `<span class="user-answer">Your answer:</span> No answer selected`;
            resultDiv.appendChild(noAnswer);
        }

        // Correct answer (if user was wrong or didn't answer)
        if (!isCorrect) {
            const correctAnswerText = document.createElement('p');
            const correctAnswerOptions = correctAnswer.map(i => question.options[i]).join(', ');
            correctAnswerText.innerHTML = `<span class="correct-answer">Correct answer:</span> ${correctAnswerOptions}`;
            resultDiv.appendChild(correctAnswerText);
        }

        container.appendChild(resultDiv);
    });
}

// Restart Quiz
function restartQuiz() {
    currentQuestionIndex = 0;
    activeQuestions = [];
    userAnswers = [];
    optionMappings = [];
    stopTimer();
    timeRemaining = 0;
    timeLimit = 0;

    document.getElementById('resultsScreen').style.display = 'none';
    document.getElementById('welcomeScreen').style.display = 'block';

    window.scrollTo(0, 0);
}
