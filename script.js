// Page navigation
const pages = document.querySelectorAll('.page');
const countdownPage = document.getElementById('countdown');
const welcomePage = document.getElementById('welcome');
const gamePage = document.getElementById('game');
const questionsPage = document.getElementById('questions');
const finalPage = document.getElementById('final');

// Countdown elements
const daysElement = document.getElementById('days');
const hoursElement = document.getElementById('hours');
const minutesElement = document.getElementById('minutes');
const secondsElement = document.getElementById('seconds');
const skipCountdownBtn = document.getElementById('skip-countdown');

// Navigation buttons
const nextToGameBtn = document.getElementById('next-to-game');
const nextToQuestionsBtn = document.getElementById('next-to-questions');
const nextToFinalBtn = document.getElementById('next-to-final');
const restartJourneyBtn = document.getElementById('restart-journey');
const retryGameBtn = document.getElementById('retry-game');

// Game elements
const heartGrid = document.getElementById('heartGrid');
const heartsFoundElement = document.getElementById('heartsFound');
const clickCountElement = document.getElementById('clickCount');
const gameMessage = document.getElementById('gameMessage');

// Questions elements
const questionsArea = document.querySelector('.questions-area');
const prevQuestionBtn = document.getElementById('prev-question');
const nextQuestionBtn = document.getElementById('next-question');
const questionCounter = document.getElementById('question-counter');

// Countdown to 10 seconds from now
let countdownDate = new Date();
countdownDate.setSeconds(countdownDate.getSeconds() + 10);

// Countdown function
function updateCountdown() {
    const now = new Date().getTime();
    const distance = countdownDate - now;
    
    if (distance < 0) {
        // Countdown finished
        daysElement.textContent = '00';
        hoursElement.textContent = '00';
        minutesElement.textContent = '00';
        secondsElement.textContent = '00';
        
        // Automatically go to welcome page
        switchPage(welcomePage);
        return;
    }
    
    // Calculate days, hours, minutes, seconds
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);
    
    // Update display
    daysElement.textContent = days.toString().padStart(2, '0');
    hoursElement.textContent = hours.toString().padStart(2, '0');
    minutesElement.textContent = minutes.toString().padStart(2, '0');
    secondsElement.textContent = seconds.toString().padStart(2, '0');
}

// Update countdown every second
const countdownInterval = setInterval(updateCountdown, 1000);
updateCountdown(); // Initial call

// Switch page function
function switchPage(targetPage) {
    // First hide all pages
    pages.forEach(page => {
        page.classList.remove('active-page');
    });
    
    // Then show the target page
    targetPage.classList.add('active-page');
}

// Skip countdown
skipCountdownBtn.addEventListener('click', () => {
    clearInterval(countdownInterval);
    switchPage(welcomePage);
});

// Navigate to game page
nextToGameBtn.addEventListener('click', () => {
    switchPage(gamePage);
    initializeGame();
});

// Navigate to questions page
nextToQuestionsBtn.addEventListener('click', () => {
    switchPage(questionsPage);
    initializeQuestions();
});

// Navigate to final page
nextToFinalBtn.addEventListener('click', () => {
    switchPage(finalPage);
});

// Restart the journey
restartJourneyBtn.addEventListener('click', () => {
    // Reset countdown
    countdownDate = new Date();
    countdownDate.setSeconds(countdownDate.getSeconds() + 10);
    updateCountdown();
    clearInterval(countdownInterval);
    setInterval(updateCountdown, 1000);
    
    // Go back to countdown
    switchPage(countdownPage);
    
    // Reset game
    initializeGame();
    
    // Reset questions
    currentQuestionIndex = 0;
});

// Game logic
let heartsFound = 0;
let clickCount = 0;
let heartPositions = [];

function initializeGame() {
    heartsFound = 0;
    clickCount = 0;
    heartPositions = [];
    heartsFoundElement.textContent = heartsFound;
    clickCountElement.textContent = clickCount;
    gameMessage.textContent = "Start searching for our special hearts!";
    nextToQuestionsBtn.classList.add('hidden');
    retryGameBtn.classList.add('hidden');
    
    // Clear grid
    heartGrid.innerHTML = '';
    
    // Generate 5 random heart positions
    while (heartPositions.length < 5) {
        const randomPos = Math.floor(Math.random() * 15);
        if (!heartPositions.includes(randomPos)) {
            heartPositions.push(randomPos);
        }
    }
    
    // Create 15 grid items (5 hearts, 10 flowers)
    for (let i = 0; i < 15; i++) {
        const gridItem = document.createElement('div');
        gridItem.className = 'heart-item';
        gridItem.dataset.index = i;
        
        if (heartPositions.includes(i)) {
            gridItem.innerHTML = '<i class="fas fa-heart"></i>';
            gridItem.dataset.isHeart = 'true';
        } else {
            gridItem.innerHTML = '<i class="fas fa-flower"></i>';
            gridItem.dataset.isHeart = 'false';
        }
        
        gridItem.addEventListener('click', handleGridClick);
        heartGrid.appendChild(gridItem);
    }
}

function handleGridClick(e) {
    const item = e.currentTarget;
    const index = parseInt(item.dataset.index);
    const isHeart = item.dataset.isHeart === 'true';
    
    // Don't allow clicking on already found hearts
    if (item.classList.contains('found')) return;
    
    clickCount++;
    clickCountElement.textContent = clickCount;
    
    if (isHeart) {
        // Found a heart
        item.classList.add('found');
        heartsFound++;
        heartsFoundElement.textContent = heartsFound;
        
        // Heart-specific messages
        const heartMessages = [
            "You found a heart! This one represents our first meeting.",
            "Another heart! This is for our first date.",
            "Beautiful! This heart is for all our laughter together.",
            "Amazing! This heart holds all our sweet memories.",
            "Perfect! This final heart is for our future together."
        ];
        
        gameMessage.textContent = heartMessages[heartsFound - 1];
        
        if (heartsFound === 5) {
            gameMessage.textContent = "You found all our hearts! Every moment with you is special.";
            nextToQuestionsBtn.classList.remove('hidden');
            retryGameBtn.classList.remove('hidden');
        }
    } else {
        // Clicked on a flower
        const flowerMessages = [
            "That's a beautiful flower, but look for hearts!",
            "Flowers are nice, but hearts are what connect us!",
            "Keep searching for our special hearts!",
            "Almost there! Find all 5 hearts.",
            "You're getting closer!"
        ];
        
        const randomMessage = flowerMessages[Math.floor(Math.random() * flowerMessages.length)];
        gameMessage.textContent = randomMessage;
    }
}

// Retry game
retryGameBtn.addEventListener('click', initializeGame);

// Questions logic
let currentQuestionIndex = 0;
const questions = [
    {
        text: "What's your favorite memory of us together?",
        options: [
            "Our first date",
            "That time we laughed until we cried",
            "Our last vacation together",
            "Just relaxing and being together"
        ]
    },
    {
        text: "What do you love most about our relationship?",
        options: [
            "How we understand each other",
            "The way we make each other laugh",
            "The trust and support we share",
            "All of the above"
        ]
    },
    {
        text: "What's your dream adventure for us?",
        options: [
            "A tropical beach getaway",
            "Exploring a new city together",
            "A cozy cabin in the mountains",
            "Anywhere, as long as we're together"
        ]
    },
    {
        text: "What quality do you appreciate most in me?",
        options: [
            "My sense of humor",
            "My kindness",
            "My loyalty",
            "All of these and more"
        ]
    },
    {
        text: "How do you feel when we're together?",
        options: [
            "Completely happy and at peace",
            "Excited and full of joy",
            "Loved and cherished",
            "All of these feelings combined"
        ]
    }
];

let userAnswers = new Array(questions.length).fill(null);

function initializeQuestions() {
    currentQuestionIndex = 0;
    userAnswers.fill(null);
    renderQuestion(currentQuestionIndex);
    updateQuestionNavigation();
    nextToFinalBtn.classList.add('hidden');
}

function renderQuestion(index) {
    questionsArea.innerHTML = '';
    
    const question = questions[index];
    
    const questionElement = document.createElement('div');
    questionElement.className = 'question';
    
    const questionText = document.createElement('div');
    questionText.className = 'question-text';
    questionText.textContent = question.text;
    
    const optionsContainer = document.createElement('div');
    optionsContainer.className = 'options';
    
    question.options.forEach((option, optionIndex) => {
        const optionElement = document.createElement('div');
        optionElement.className = 'option';
        if (userAnswers[index] === optionIndex) {
            optionElement.classList.add('selected');
        }
        optionElement.textContent = option;
        optionElement.dataset.optionIndex = optionIndex;
        
        optionElement.addEventListener('click', () => {
            // Remove selected class from all options
            optionsContainer.querySelectorAll('.option').forEach(opt => {
                opt.classList.remove('selected');
            });
            
            // Add selected class to clicked option
            optionElement.classList.add('selected');
            
            // Save answer
            userAnswers[index] = optionIndex;
            
            // Show next button if all questions are answered
            if (userAnswers.every(answer => answer !== null)) {
                nextToFinalBtn.classList.remove('hidden');
            }
        });
        
        optionsContainer.appendChild(optionElement);
    });
    
    questionElement.appendChild(questionText);
    questionElement.appendChild(optionsContainer);
    questionsArea.appendChild(questionElement);
    
    // Update question counter
    questionCounter.textContent = `Question ${index + 1} of ${questions.length}`;
    
    // Update navigation buttons
    updateQuestionNavigation();
}

function updateQuestionNavigation() {
    prevQuestionBtn.disabled = currentQuestionIndex === 0;
    nextQuestionBtn.disabled = currentQuestionIndex === questions.length - 1;
    
    // Update button text for last question
    if (currentQuestionIndex === questions.length - 1) {
        nextQuestionBtn.textContent = "Finish";
    } else {
        nextQuestionBtn.textContent = "Next";
    }
}

// Previous question
prevQuestionBtn.addEventListener('click', () => {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        renderQuestion(currentQuestionIndex);
    }
});

// Next question
nextQuestionBtn.addEventListener('click', () => {
    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        renderQuestion(currentQuestionIndex);
    }
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    console.log("Website loaded successfully!");
    console.log("Navigation should work now:");
    console.log("1. Countdown -> Welcome");
    console.log("2. Welcome -> Game");
    console.log("3. Game -> Questions");
    console.log("4. Questions -> Final");
});