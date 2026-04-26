const questions = [
    { id: 'energy', title: 'Energy', text: 'How would you rate your physical and mental energy levels lately?' },
    { id: 'mood', title: 'Mood', text: 'Overall, how positive or stable has your mood been?' },
    { id: 'focus', title: 'Focus', text: 'How well are you able to concentrate and stay on task?' },
    { id: 'stress', title: 'Stress', text: 'How effectively are you managing stress or pressure?' },
    { id: 'social', title: 'Social', text: 'How connected and supported do you feel in your relationships?' },
    { id: 'purpose', title: 'Purpose', text: 'How strong is your sense of meaning or motivation?' },
    { id: 'resilience', title: 'Resilience', text: 'How well do you bounce back from setbacks or difficulties?' }
];

let currentQuestionIndex = 0;
let scores = {};

// DOM Elements
const introView = document.getElementById('intro-view');
const assessmentView = document.getElementById('assessment-view');
const analysisView = document.getElementById('analysis-view');

const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');
const questionTitle = document.getElementById('question-title');
const progressBar = document.getElementById('progress-bar');
const optionBtns = document.querySelectorAll('.option-btn');

const finalScoreEl = document.getElementById('final-score');
const scoreLabelEl = document.getElementById('score-label');
const strengthsList = document.getElementById('strengths-list');
const careList = document.getElementById('care-list');
const questionCard = document.getElementById('question-card');

// Initialization
function init() {
    startBtn.addEventListener('click', startAssessment);
    restartBtn.addEventListener('click', resetAssessment);
    
    optionBtns.forEach(btn => {
        btn.addEventListener('click', (e) => handleScore(parseInt(e.target.dataset.score)));
    });
}

function switchView(hideView, showView) {
    hideView.classList.remove('active');
    hideView.classList.add('hidden');
    
    setTimeout(() => {
        showView.classList.remove('hidden');
        showView.classList.add('active');
    }, 100);
}

function startAssessment() {
    currentQuestionIndex = 0;
    scores = {};
    updateQuestionUI();
    switchView(introView, assessmentView);
}

function updateQuestionUI() {
    // Re-trigger animation
    questionCard.classList.remove('smooth-entry');
    void questionCard.offsetWidth; // Trigger reflow
    questionCard.classList.add('smooth-entry');

    const question = questions[currentQuestionIndex];
    questionTitle.textContent = `${question.title}: ${question.text}`;
    
    // Update Progress Bar
    const progressPercentage = (currentQuestionIndex / questions.length) * 100;
    progressBar.style.width = `${progressPercentage}%`;
}

function handleScore(score) {
    const question = questions[currentQuestionIndex];
    scores[question.title] = score;
    
    currentQuestionIndex++;
    
    if (currentQuestionIndex < questions.length) {
        updateQuestionUI();
    } else {
        progressBar.style.width = '100%';
        setTimeout(showAnalysis, 400);
    }
}

function showAnalysis() {
    let totalScore = 0;
    const strengths = [];
    const careNeeded = [];
    
    for (const [title, score] of Object.entries(scores)) {
        totalScore += score;
        if (score >= 3) {
            strengths.push(title);
        } else {
            careNeeded.push(title);
        }
    }
    
    const percentage = Math.round((totalScore / 28) * 100);
    
    // Determine Label
    let label = '';
    if (percentage >= 80) label = 'Thriving';
    else if (percentage >= 60) label = 'Steady';
    else if (percentage >= 40) label = 'Strained';
    else label = 'Struggling';
    
    // Update DOM
    finalScoreEl.textContent = `${percentage}%`;
    scoreLabelEl.textContent = label;
    
    strengthsList.innerHTML = strengths.length > 0 
        ? strengths.map(item => `<li>${item}</li>`).join('')
        : '<li>None currently highlighted.</li>';
        
    careList.innerHTML = careNeeded.length > 0 
        ? careNeeded.map(item => `<li>${item}</li>`).join('')
        : '<li>All areas look good!</li>';
        
    switchView(assessmentView, analysisView);
}

function resetAssessment() {
    switchView(analysisView, introView);
    // Reset progress bar visually when hidden
    setTimeout(() => {
        progressBar.style.width = '0%';
    }, 500);
}

// Start app
document.addEventListener('DOMContentLoaded', init);
