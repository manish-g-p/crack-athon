// Enhanced WellConnect Application with Advanced AI Chatbot
const enhancedAppData = {
  "enhancedChatbot": {
    "conversationPatterns": {
      "anxiety": {
        "triggers": ["anxious", "worried", "panic", "nervous", "scared", "overwhelmed", "restless", "tense"],
        "responses": [
          "I hear that you're feeling anxious right now. That's completely understandable, and you're not alone in feeling this way. Let's work through this together. Would you like to try a quick breathing exercise, or would you prefer to talk about what's causing these feelings?",
          "Anxiety can feel really overwhelming, but remember that you're stronger than you think. I'm here to support you. Can you tell me more about what's triggering these anxious thoughts today?",
          "It sounds like you're going through a tough time with anxiety. These feelings are valid, and it's okay to feel this way. What would be most helpful right now - some grounding techniques, breathing exercises, or just talking through your concerns?"
        ],
        "followups": [
          "How would you rate your anxiety level on a scale of 1-10 right now?",
          "Have you noticed any specific triggers that tend to increase your anxiety?",
          "What coping strategies have helped you in the past?",
          "Would you like me to guide you through a 5-4-3-2-1 grounding exercise?"
        ],
        "tools": ["breathing", "grounding", "mood-tracker"]
      },
      "stress": {
        "triggers": ["stressed", "pressure", "deadline", "workload", "burnout", "exhausted", "overwhelmed"],
        "responses": [
          "I can sense you're dealing with a lot of stress right now. Stress is your body's way of responding to challenges, and it's completely normal. Let's find some ways to help you manage these feelings. What's contributing most to your stress today?",
          "Feeling stressed can be really draining. Thank you for sharing this with me. Sometimes breaking things down into smaller, manageable pieces can help. Would you like to talk about what's causing the most pressure for you?",
          "Stress affects all of us, and recognizing it is the first step toward managing it. I'm proud of you for reaching out. Would you like some immediate stress-relief techniques, or would you prefer to discuss the root causes?"
        ],
        "followups": [
          "What specific situation is causing you the most stress right now?",
          "How has this stress been affecting your sleep and daily activities?",
          "Would you like to try some progressive muscle relaxation techniques?"
        ],
        "tools": ["breathing", "relaxation", "mood-tracker"]
      },
      "depression": {
        "triggers": ["sad", "depressed", "hopeless", "empty", "worthless", "down", "lonely", "numb"],
        "responses": [
          "Thank you for trusting me with these feelings. Depression can make everything feel heavy and difficult, but please know that what you're experiencing is real and valid. You're taking a positive step by reaching out. How long have you been feeling this way?",
          "I'm really glad you're here talking with me today, even though you're feeling down. That shows strength, even if it doesn't feel like it right now. Depression can make us feel isolated, but you're not alone. What's been the most challenging part of your day?",
          "These feelings of sadness are important, and I want you to know that they matter. Depression can make it hard to see beyond the current moment, but there is help and hope. Would you like to explore some gentle activities that might help lift your mood, or just talk about what you're experiencing?"
        ],
        "followups": [
          "Have you been able to do any activities you normally enjoy?",
          "How has your sleep and appetite been lately?",
          "Would it help to talk about some small, achievable goals for today?"
        ],
        "tools": ["mood-tracker", "activities", "support"]
      },
      "crisis": {
        "triggers": ["suicide", "kill myself", "end it all", "can't go on", "hopeless", "harm myself", "hurt myself", "die"],
        "responses": [
          "I'm really concerned about what you've shared with me. Your life has value, and there are people who want to help you right now. I'm not able to provide the level of support you need, but there are trained professionals available 24/7. Please contact the National Suicide Prevention Lifeline at 988 immediately, or go to your nearest emergency room. Would you like me to provide more emergency resources?"
        ],
        "emergency": true,
        "tools": ["emergency-resources"]
      },
      "general": {
        "triggers": ["hello", "hi", "hey", "good morning", "good afternoon", "good evening"],
        "responses": [
          "Hello! I'm your enhanced AI mental health companion. I'm here to listen, support, and help you navigate whatever you're going through. How are you feeling today?",
          "Hi there! Welcome to our safe space. I'm equipped with advanced tools to help support your mental wellbeing. What's on your mind today?",
          "Good to see you! I'm here to provide personalized emotional support and guidance. Whether you need someone to talk to or want to try some wellness exercises, I'm here for you."
        ],
        "followups": [
          "What brings you here today?",
          "How has your day been so far?",
          "Is there anything specific you'd like support with?"
        ]
      }
    },
    "interactiveTools": {
      "breathingExercise": {
        "name": "4-7-8 Breathing Technique",
        "instructions": [
          "Find a comfortable position and close your eyes if you'd like",
          "Inhale quietly through your nose for 4 counts",
          "Hold your breath for 7 counts",
          "Exhale completely through your mouth for 8 counts",
          "Repeat this cycle 3-4 times"
        ],
        "phases": ["inhale", "hold", "exhale"],
        "timing": [4, 7, 8],
        "cycles": 4
      },
      "groundingExercise": {
        "name": "5-4-3-2-1 Grounding Technique",
        "instructions": [
          "Name 5 things you can see around you",
          "Name 4 things you can touch",
          "Name 3 things you can hear",
          "Name 2 things you can smell",
          "Name 1 thing you can taste"
        ]
      },
      "moodTracker": {
        "scales": ["Very Sad", "Sad", "Neutral", "Happy", "Very Happy"],
        "values": [1, 3, 5, 7, 10],
        "colors": ["#ff4757", "#ff6b7a", "#feca57", "#48dbfb", "#0abde3"]
      }
    },
    "emergencyResources": [
      {
        "name": "National Suicide Prevention Lifeline",
        "contact": "988",
        "description": "24/7 crisis support and suicide prevention",
        "type": "phone"
      },
      {
        "name": "Crisis Text Line",
        "contact": "Text HOME to 741741",
        "description": "24/7 text-based crisis counseling",
        "type": "text"
      },
      {
        "name": "National Domestic Violence Hotline",
        "contact": "1-800-799-7233",
        "description": "24/7 support for domestic violence situations",
        "type": "phone"
      },
      {
        "name": "SAMHSA National Helpline",
        "contact": "1-800-662-4357",
        "description": "Treatment referral and information service",
        "type": "phone"
      }
    ],
    "copingStrategies": {
      "anxiety": [
        "Practice deep breathing exercises (4-7-8 technique)",
        "Try progressive muscle relaxation",
        "Use grounding techniques (5-4-3-2-1 method)",
        "Challenge negative thoughts with evidence",
        "Engage in gentle physical activity",
        "Listen to calming music or nature sounds"
      ],
      "stress": [
        "Break large tasks into smaller, manageable steps",
        "Practice time management techniques",
        "Set realistic goals and expectations",
        "Take regular breaks throughout your day",
        "Engage in physical exercise or movement",
        "Connect with supportive friends or family"
      ],
      "depression": [
        "Maintain a regular daily routine",
        "Engage in activities you used to enjoy",
        "Get some sunlight and fresh air daily",
        "Practice self-compassion and kindness",
        "Connect with others, even briefly",
        "Focus on small, achievable goals"
      ],
      "general": [
        "Practice mindfulness and meditation",
        "Keep a gratitude journal",
        "Maintain good sleep hygiene",
        "Stay hydrated and eat nutritious foods",
        "Limit social media and news consumption",
        "Spend time in nature when possible"
      ]
    }
  },
  "skillExchanges": [
    {
      "id": 1,
      "teach": "Python Programming",
      "learn": "Graphic Design",
      "user": "Alex Chen",
      "level": "Intermediate"
    },
    {
      "id": 2,
      "teach": "Guitar Playing",
      "learn": "Web Development",
      "user": "Sarah Kim",
      "level": "Beginner"
    },
    {
      "id": 3,
      "teach": "Digital Marketing",
      "learn": "Photography",
      "user": "Mike Johnson",
      "level": "Advanced"
    },
    {
      "id": 4,
      "teach": "Spanish Language",
      "learn": "Cooking",
      "user": "Maria Rodriguez",
      "level": "Native"
    },
    {
      "id": 5,
      "teach": "Data Analysis",
      "learn": "Public Speaking",
      "user": "David Park",
      "level": "Expert"
    },
    {
      "id": 6,
      "teach": "Mindfulness & Meditation",
      "learn": "Video Editing",
      "user": "Emma Wilson",
      "level": "Certified"
    }
  ],
  "feedbackCategories": [
    {
      "id": "mental-health",
      "label": "Mental Health Features",
      "description": "AI chatbot and wellness tools"
    },
    {
      "id": "study",
      "label": "Study & Learning",
      "description": "Academic experiences and learning environment"
    },
    {
      "id": "events",
      "label": "Events & Activities",
      "description": "Campus events, workshops, and social activities"
    },
    {
      "id": "platform",
      "label": "Platform Experience",
      "description": "User interface and overall platform usability"
    },
    {
      "id": "general",
      "label": "General Feedback",
      "description": "Other feedback and suggestions"
    }
  ]
};

// Enhanced State Management
let currentPage = 'home';
let chatMessages = [];
let conversationContext = {
  currentMood: null,
  detectedEmotions: [],
  topicHistory: [],
  userProfile: {
    preferredCopingStrategies: [],
    moodHistory: [],
    conversationCount: 0
  }
};
let breathingTimer = null;
let isBreathingActive = false;
let currentBreathingPhase = 0;

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeEnhancedApp();
});

// Initialize Enhanced Application
function initializeEnhancedApp() {
    setupNavigation();
    populateSkillsGrid();
    initializeEnhancedChatbot();
    populateFeedbackCategories();
    populateEmergencyResources();
    populateCopingStrategies();
    setupForms();
    setupEnhancedChatInput();
    
    // Initialize with welcome message
    if (chatMessages.length === 0) {
        addWelcomeMessage();
    }
}

// Enhanced Chatbot Initialization
function initializeEnhancedChatbot() {
    populateEnhancedChatMessages();
    setupMoodSlider();
    setupBreathingExercise();
}

function addWelcomeMessage() {
    const welcomeMessage = {
        sender: 'bot',
        message: "Hello! I'm your enhanced AI mental health companion. I'm here to provide personalized emotional support, guide you through wellness exercises, and help you manage your mental wellbeing. How are you feeling today?",
        timestamp: getCurrentTime(),
        type: 'welcome'
    };
    
    chatMessages.push(welcomeMessage);
    conversationContext.userProfile.conversationCount++;
}

// Enhanced Navigation
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetPage = this.getAttribute('href').substring(1);
            navigateToPage(targetPage);
        });
    });
}

function navigateToPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Show target page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
        currentPage = pageId;
    }
    
    // Update navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${pageId}`) {
            link.classList.add('active');
        }
    });
    
    // Special handling for chatbot page
    if (pageId === 'chatbot') {
        setTimeout(() => {
            populateEnhancedChatMessages();
        }, 100);
    }
    
    window.scrollTo(0, 0);
}

// Enhanced Mood Selection
function setMood(mood) {
    conversationContext.currentMood = mood;
    
    // Update UI
    document.querySelectorAll('.mood-btn').forEach(btn => {
        btn.classList.remove('selected');
    });
    
    document.querySelector(`[data-mood="${mood}"]`).classList.add('selected');
    
    // Update mood display
    const moodDisplay = document.getElementById('current-mood-display');
    if (moodDisplay) {
        moodDisplay.textContent = `Current mood: ${mood}`;
    }
    
    // Add mood-based message
    const moodMessage = generateMoodBasedResponse(mood);
    if (moodMessage) {
        chatMessages.push(moodMessage);
        populateEnhancedChatMessages();
    }
    
    showSuccessMessage(`Mood set to ${mood}. I'll tailor my responses accordingly.`);
}

function generateMoodBasedResponse(mood) {
    const moodResponses = {
        anxious: "I understand you're feeling anxious. Let's work together to help you feel more grounded. Would you like to try a breathing exercise or talk about what's making you feel this way?",
        stressed: "I can see you're dealing with stress right now. That's tough, but you're taking the right step by reaching out. What's been the biggest source of stress for you lately?",
        sad: "I'm sorry you're feeling sad. Your feelings are completely valid, and I'm here to support you through this. Sometimes it helps to talk about what's been weighing on your heart.",
        neutral: "I appreciate you sharing how you're feeling. Sometimes neutral days can be just what we need. Is there anything specific you'd like support with today?",
        happy: "It's wonderful that you're feeling happy! I'd love to help you maintain this positive energy. What's been going well for you lately?"
    };
    
    return {
        sender: 'bot',
        message: moodResponses[mood] || "Thank you for sharing how you're feeling. I'm here to support you.",
        timestamp: getCurrentTime(),
        type: 'mood-response'
    };
}

// Enhanced Chat Functionality
function populateEnhancedChatMessages() {
    const chatMessagesContainer = document.getElementById('chat-messages');
    if (!chatMessagesContainer) return;
    
    chatMessagesContainer.innerHTML = '';
    
    chatMessages.forEach((message, index) => {
        const messageElement = createEnhancedChatMessage(message, index);
        chatMessagesContainer.appendChild(messageElement);
    });
    
    // Scroll to bottom with smooth animation
    chatMessagesContainer.scrollTop = chatMessagesContainer.scrollHeight;
}

function createEnhancedChatMessage(message, index) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${message.sender}`;
    
    const avatar = message.sender === 'bot' ? '🤖' : '👤';
    
    // Add special styling for different message types
    let messageClass = '';
    if (message.type === 'emergency') messageClass = 'emergency-message';
    if (message.type === 'tool-suggestion') messageClass = 'tool-message';
    
    messageDiv.innerHTML = `
        <div class="message-avatar ${message.sender}">
            ${avatar}
        </div>
        <div class="message-content ${messageClass}">
            ${message.message}
            <div class="message-time">${message.timestamp}</div>
            ${message.tools ? createToolButtons(message.tools) : ''}
        </div>
    `;
    
    return messageDiv;
}

function createToolButtons(tools) {
    let buttonsHTML = '<div class="message-tools">';
    
    tools.forEach(tool => {
        const toolLabels = {
            'breathing': '🫁 Breathing Exercise',
            'grounding': '🌍 Grounding Technique',
            'mood-tracker': '📊 Mood Tracker',
            'emergency-resources': '🚨 Emergency Help'
        };
        
        buttonsHTML += `<button class="tool-suggestion-btn" onclick="activateTool('${tool}')">${toolLabels[tool]}</button>`;
    });
    
    buttonsHTML += '</div>';
    return buttonsHTML;
}

function setupEnhancedChatInput() {
    const chatInput = document.getElementById('chat-input');
    if (!chatInput) return;
    
    chatInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
    
    // Add typing indicator functionality
    let typingTimeout;
    chatInput.addEventListener('input', function() {
        clearTimeout(typingTimeout);
        // Could add "user is typing" indicator here
        typingTimeout = setTimeout(() => {
            // Clear typing indicator
        }, 1000);
    });
}

function sendMessage() {
    const chatInput = document.getElementById('chat-input');
    const message = chatInput.value.trim();
    
    if (!message) return;
    
    // Add user message
    const userMessage = {
        sender: 'user',
        message: message,
        timestamp: getCurrentTime(),
        type: 'user-input'
    };
    
    chatMessages.push(userMessage);
    
    // Update conversation context
    updateConversationContext(message);
    
    // Clear input
    chatInput.value = '';
    
    // Show typing indicator
    showEnhancedTypingIndicator();
    
    // Generate bot response after realistic delay
    setTimeout(() => {
        hideTypingIndicator();
        const botResponse = generateEnhancedBotResponse(message);
        chatMessages.push(botResponse);
        populateEnhancedChatMessages();
        
        // Suggest tools if appropriate
        suggestToolsBasedOnContext(message);
    }, 1500 + Math.random() * 1000); // Variable delay for realism
    
    populateEnhancedChatMessages();
}

function sendQuickReply(message) {
    const chatInput = document.getElementById('chat-input');
    chatInput.value = message;
    sendMessage();
}

function updateConversationContext(message) {
    const lowerMessage = message.toLowerCase();
    
    // Detect emotions
    const emotions = detectEmotions(lowerMessage);
    conversationContext.detectedEmotions = [...new Set([...conversationContext.detectedEmotions, ...emotions])];
    
    // Update topic history
    const topics = detectTopics(lowerMessage);
    conversationContext.topicHistory = [...conversationContext.topicHistory, ...topics].slice(-10);
}

function detectEmotions(message) {
    const emotionKeywords = {
        anxiety: ['anxious', 'worried', 'nervous', 'panic', 'scared'],
        stress: ['stressed', 'pressure', 'overwhelmed', 'busy'],
        sadness: ['sad', 'depressed', 'down', 'hopeless'],
        anger: ['angry', 'frustrated', 'annoyed', 'mad'],
        happiness: ['happy', 'excited', 'great', 'wonderful', 'good']
    };
    
    const detected = [];
    
    Object.keys(emotionKeywords).forEach(emotion => {
        if (emotionKeywords[emotion].some(keyword => message.includes(keyword))) {
            detected.push(emotion);
        }
    });
    
    return detected;
}

function detectTopics(message) {
    const topicKeywords = {
        academic: ['exam', 'test', 'study', 'school', 'homework', 'assignment'],
        work: ['job', 'work', 'boss', 'colleague', 'deadline', 'meeting'],
        relationship: ['friend', 'family', 'partner', 'relationship', 'conflict'],
        health: ['sleep', 'tired', 'sick', 'energy', 'exercise'],
        finance: ['money', 'bills', 'budget', 'financial', 'debt']
    };
    
    const detected = [];
    
    Object.keys(topicKeywords).forEach(topic => {
        if (topicKeywords[topic].some(keyword => message.includes(keyword))) {
            detected.push(topic);
        }
    });
    
    return detected;
}

function generateEnhancedBotResponse(userMessage) {
    const lowerMessage = userMessage.toLowerCase();
    const patterns = enhancedAppData.enhancedChatbot.conversationPatterns;
    
    // Check for crisis keywords first
    if (patterns.crisis.triggers.some(trigger => lowerMessage.includes(trigger))) {
        return {
            sender: 'bot',
            message: patterns.crisis.responses[0],
            timestamp: getCurrentTime(),
            type: 'emergency',
            tools: ['emergency-resources']
        };
    }
    
    // Check other patterns
    for (const [category, pattern] of Object.entries(patterns)) {
        if (category === 'crisis') continue;
        
        if (pattern.triggers.some(trigger => lowerMessage.includes(trigger))) {
            const response = pattern.responses[Math.floor(Math.random() * pattern.responses.length)];
            const followup = pattern.followups ? pattern.followups[Math.floor(Math.random() * pattern.followups.length)] : null;
            
            let fullResponse = response;
            if (followup) {
                fullResponse += ` ${followup}`;
            }
            
            return {
                sender: 'bot',
                message: fullResponse,
                timestamp: getCurrentTime(),
                type: 'contextual-response',
                tools: pattern.tools || []
            };
        }
    }
    
    // Generate contextual response based on conversation history
    return generateContextualResponse(userMessage);
}

function generateContextualResponse(userMessage) {
    const responses = [
        "I hear what you're saying, and I want you to know that your feelings are completely valid. Can you tell me more about what's been on your mind?",
        "Thank you for sharing that with me. It takes courage to open up about how you're feeling. What would be most helpful for you right now?",
        "I'm here to listen and support you through whatever you're experiencing. How has this been affecting your daily life?",
        "That sounds really challenging. You're not alone in feeling this way. What kind of support would feel most helpful to you right now?",
        "I appreciate you trusting me with this. Your wellbeing matters, and I want to help you find ways to feel better. What has helped you cope in similar situations before?"
    ];
    
    const response = responses[Math.floor(Math.random() * responses.length)];
    
    return {
        sender: 'bot',
        message: response,
        timestamp: getCurrentTime(),
        type: 'supportive-response',
        tools: ['mood-tracker', 'breathing']
    };
}

function suggestToolsBasedOnContext(message) {
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('anxious') || lowerMessage.includes('panic')) {
        setTimeout(() => {
            const toolSuggestion = {
                sender: 'bot',
                message: "Since you mentioned feeling anxious, I'd like to suggest trying our breathing exercise. It can help calm your nervous system and reduce anxiety symptoms. Would you like to try it?",
                timestamp: getCurrentTime(),
                type: 'tool-suggestion',
                tools: ['breathing', 'grounding']
            };
            chatMessages.push(toolSuggestion);
            populateEnhancedChatMessages();
        }, 2000);
    }
}

function showEnhancedTypingIndicator() {
    const chatMessagesContainer = document.getElementById('chat-messages');
    const typingIndicator = document.createElement('div');
    typingIndicator.className = 'chat-message bot typing-indicator';
    typingIndicator.innerHTML = `
        <div class="message-avatar bot">🤖</div>
        <div class="message-content">
            <em>AI Assistant is analyzing your message and preparing a thoughtful response...</em>
        </div>
    `;
    chatMessagesContainer.appendChild(typingIndicator);
    chatMessagesContainer.scrollTop = chatMessagesContainer.scrollHeight;
}

function hideTypingIndicator() {
    const typingIndicator = document.querySelector('.typing-indicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

// Interactive Tools Implementation
function toggleToolsPanel() {
    const toolsPanel = document.getElementById('tools-panel');
    if (toolsPanel) {
        toolsPanel.style.display = toolsPanel.style.display === 'none' ? 'flex' : 'none';
    }
}

function activateTool(toolName) {
    switch (toolName) {
        case 'breathing':
            toggleBreathingExercise();
            break;
        case 'grounding':
            startGroundingExercise();
            break;
        case 'mood-tracker':
            showMoodTracker();
            break;
        case 'emergency-resources':
            showEmergencyHelp();
            break;
    }
}

// Breathing Exercise Implementation
function setupBreathingExercise() {
    const breathingCircle = document.getElementById('breathing-circle');
    if (breathingCircle) {
        breathingCircle.addEventListener('click', toggleBreathingExercise);
    }
}

function toggleBreathingExercise() {
    if (!isBreathingActive) {
        startBreathingExercise();
    } else {
        stopBreathingExercise();
    }
}

function startBreathingExercise() {
    isBreathingActive = true;
    currentBreathingPhase = 0;
    
    const exerciseElement = document.getElementById('breathing-exercise');
    const toggleButton = document.querySelector('.tool-toggle');
    
    if (exerciseElement) {
        exerciseElement.classList.add('active');
    }
    
    if (toggleButton) {
        toggleButton.textContent = 'Stop';
        toggleButton.onclick = stopBreathingExercise;
    }
    
    runBreathingCycle();
    
    // Add message to chat
    const breathingMessage = {
        sender: 'bot',
        message: "Great! Let's start the breathing exercise. Follow the visual cues and breathe naturally. This will help activate your parasympathetic nervous system and reduce stress.",
        timestamp: getCurrentTime(),
        type: 'tool-activation'
    };
    
    chatMessages.push(breathingMessage);
    populateEnhancedChatMessages();
}

function runBreathingCycle() {
    if (!isBreathingActive) return;
    
    const phases = ['Inhale', 'Hold', 'Exhale'];
    const durations = [4000, 7000, 8000]; // milliseconds
    const circle = document.getElementById('breathing-circle');
    const instruction = document.getElementById('breathing-instruction');
    const count = document.getElementById('breathing-count');
    
    if (!circle || !instruction || !count) return;
    
    const currentPhase = phases[currentBreathingPhase];
    const duration = durations[currentBreathingPhase];
    
    instruction.textContent = currentPhase;
    
    // Visual animation
    circle.className = 'breathing-circle';
    if (currentPhase === 'Inhale') {
        circle.classList.add('inhale');
    } else if (currentPhase === 'Exhale') {
        circle.classList.add('exhale');
    }
    
    // Countdown
    let timeLeft = Math.ceil(duration / 1000);
    count.textContent = timeLeft;
    
    const countdownTimer = setInterval(() => {
        timeLeft--;
        if (timeLeft > 0) {
            count.textContent = timeLeft;
        } else {
            clearInterval(countdownTimer);
        }
    }, 1000);
    
    // Move to next phase
    breathingTimer = setTimeout(() => {
        currentBreathingPhase = (currentBreathingPhase + 1) % 3;
        
        // After 4 complete cycles (12 phases), stop automatically
        if (Math.floor(currentBreathingPhase / 3) >= 4) {
            completeBreathingExercise();
        } else {
            runBreathingCycle();
        }
    }, duration);
}

function stopBreathingExercise() {
    isBreathingActive = false;
    
    if (breathingTimer) {
        clearTimeout(breathingTimer);
        breathingTimer = null;
    }
    
    const exerciseElement = document.getElementById('breathing-exercise');
    const toggleButton = document.querySelector('.tool-toggle');
    const circle = document.getElementById('breathing-circle');
    
    if (exerciseElement) {
        exerciseElement.classList.remove('active');
    }
    
    if (toggleButton) {
        toggleButton.textContent = 'Start';
        toggleButton.onclick = toggleBreathingExercise;
    }
    
    if (circle) {
        circle.className = 'breathing-circle';
    }
}

function completeBreathingExercise() {
    stopBreathingExercise();
    
    const completionMessage = {
        sender: 'bot',
        message: "Excellent work! You've completed the breathing exercise. How are you feeling now? Many people notice feeling more relaxed and centered after this technique. Would you like to try it again or explore other coping strategies?",
        timestamp: getCurrentTime(),
        type: 'tool-completion'
    };
    
    chatMessages.push(completionMessage);
    populateEnhancedChatMessages();
    
    showSuccessMessage('Breathing exercise completed! Well done.');
}

// Mood Tracker Implementation
function setupMoodSlider() {
    const moodSlider = document.getElementById('mood-slider');
    if (moodSlider) {
        moodSlider.addEventListener('input', function() {
            updateMoodDisplay(this.value);
        });
    }
}

function updateMoodDisplay(value) {
    const moodValue = document.getElementById('current-mood-value');
    if (moodValue) {
        moodValue.textContent = value;
        
        // Change color based on mood
        const colors = ['#ff4757', '#ff6b7a', '#ffa502', '#feca57', '#48dbfb', '#0abde3'];
        const colorIndex = Math.min(Math.floor((value - 1) / 2), colors.length - 1);
        moodValue.style.backgroundColor = colors[colorIndex];
    }
}

function saveMoodEntry() {
    const moodSlider = document.getElementById('mood-slider');
    if (!moodSlider) return;
    
    const moodValue = parseInt(moodSlider.value);
    const moodEntry = {
        value: moodValue,
        timestamp: new Date().toISOString(),
        context: conversationContext.currentMood
    };
    
    conversationContext.userProfile.moodHistory.push(moodEntry);
    
    const moodMessage = {
        sender: 'bot',
        message: `Thank you for logging your mood (${moodValue}/10). I've recorded this in your mood history. ${getMoodInsight(moodValue)} Would you like to talk about what's contributing to how you're feeling?`,
        timestamp: getCurrentTime(),
        type: 'mood-log'
    };
    
    chatMessages.push(moodMessage);
    populateEnhancedChatMessages();
    
    showSuccessMessage('Mood logged successfully!');
}

function getMoodInsight(value) {
    if (value <= 3) {
        return "I notice you're having a difficult time right now. Remember that these feelings are temporary, and support is available.";
    } else if (value <= 5) {
        return "It sounds like you're having a neutral day. That's perfectly okay - not every day needs to be amazing.";
    } else if (value <= 7) {
        return "I'm glad to hear you're feeling relatively positive today. What's been going well for you?";
    } else {
        return "It's wonderful that you're feeling so positive! I'd love to hear about what's bringing you joy.";
    }
}

function showMoodTracker() {
    const toolsPanel = document.getElementById('tools-panel');
    if (toolsPanel) {
        toolsPanel.style.display = 'flex';
        
        // Scroll to mood tracker
        const moodTracker = toolsPanel.querySelector('.mood-tracker');
        if (moodTracker) {
            moodTracker.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }
}

// Grounding Exercise Implementation
function startGroundingExercise() {
    const groundingMessage = {
        sender: 'bot',
        message: "Let's try the 5-4-3-2-1 grounding technique together. This helps bring your attention to the present moment. Take your time with each step:\n\n1. Name 5 things you can SEE around you\n2. Name 4 things you can TOUCH\n3. Name 3 things you can HEAR\n4. Name 2 things you can SMELL\n5. Name 1 thing you can TASTE\n\nStart whenever you're ready, and let me know how it goes!",
        timestamp: getCurrentTime(),
        type: 'grounding-exercise'
    };
    
    chatMessages.push(groundingMessage);
    populateEnhancedChatMessages();
}

// Emergency Resources and Safety
function showEmergencyHelp() {
    showModal('emergency-modal');
}

function populateEmergencyResources() {
    const containers = ['emergency-resources', 'emergency-resources-compact'];
    
    containers.forEach(containerId => {
        const container = document.getElementById(containerId);
        if (container) {
            container.innerHTML = '';
            enhancedAppData.enhancedChatbot.emergencyResources.forEach(resource => {
                const resourceElement = createEmergencyResourceElement(resource);
                container.appendChild(resourceElement);
            });
        }
    });
}

function createEmergencyResourceElement(resource) {
    const div = document.createElement('div');
    div.className = 'resource-item';
    
    div.innerHTML = `
        <div class="resource-name">${resource.name}</div>
        <div class="resource-phone">${resource.contact}</div>
        <p class="resource-description">${resource.description}</p>
    `;
    
    return div;
}

// Coping Strategies
function populateCopingStrategies() {
    const container = document.getElementById('coping-strategies-panel');
    if (!container) return;
    
    container.innerHTML = '';
    
    // Get strategies based on detected emotions or show general ones
    const currentEmotions = conversationContext.detectedEmotions;
    let strategies = enhancedAppData.enhancedChatbot.copingStrategies.general;
    
    if (currentEmotions.length > 0) {
        const primaryEmotion = currentEmotions[0];
        strategies = enhancedAppData.enhancedChatbot.copingStrategies[primaryEmotion] || strategies;
    }
    
    strategies.forEach(strategy => {
        const strategyElement = document.createElement('div');
        strategyElement.className = 'coping-tip';
        strategyElement.textContent = `💡 ${strategy}`;
        container.appendChild(strategyElement);
    });
}

// Skills and Feedback (Enhanced versions of original functions)
function populateSkillsGrid() {
    const skillsGrid = document.getElementById('skills-grid');
    if (!skillsGrid) return;
    
    skillsGrid.innerHTML = '';
    
    enhancedAppData.skillExchanges.forEach(skill => {
        const skillCard = createSkillCard(skill);
        skillsGrid.appendChild(skillCard);
    });
}

function createSkillCard(skill) {
    const card = document.createElement('div');
    card.className = 'skill-card';
    
    card.innerHTML = `
        <div class="skill-header">
            <span class="skill-user">${skill.user}</span>
            <span class="skill-level">${skill.level}</span>
        </div>
        <div class="skill-exchange">
            <p class="skill-teach">📚 Teach: ${skill.teach}</p>
            <p class="skill-learn">🎯 Learn: ${skill.learn}</p>
        </div>
        <button class="btn btn--primary btn--sm btn--full-width" onclick="connectWithUser('${skill.user}')">
            Connect
        </button>
    `;
    
    return card;
}

function connectWithUser(username) {
    showSuccessMessage(`Connection request sent to ${username}!`);
}

function populateFeedbackCategories() {
    const categoriesContainer = document.getElementById('feedback-categories');
    if (!categoriesContainer) return;
    
    categoriesContainer.innerHTML = '';
    
    enhancedAppData.feedbackCategories.forEach(category => {
        const categoryElement = createCategoryCheckbox(category);
        categoriesContainer.appendChild(categoryElement);
    });
}

function createCategoryCheckbox(category) {
    const label = document.createElement('label');
    label.className = 'checkbox-item';
    
    label.innerHTML = `
        <input type="checkbox" name="feedback-category" value="${category.id}">
        <span>${category.label}</span>
    `;
    
    return label;
}

// Form Handling
function setupForms() {
    // Skill form
    const skillForm = document.getElementById('skill-form');
    if (skillForm) {
        skillForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleSkillSubmission();
        });
    }
    
    // Feedback form
    const feedbackForm = document.getElementById('feedback-form');
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleFeedbackSubmission();
        });
    }
    
    // Login/Signup forms
    document.querySelectorAll('#login-modal form, #signup-modal form').forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const modalId = this.closest('.modal').id;
            const action = modalId.includes('login') ? 'Login' : 'Account creation';
            showSuccessMessage(`${action} successful! Welcome to WellConnect.`);
            closeModal(modalId);
        });
    });
}

function handleSkillSubmission() {
    const teachSkill = document.getElementById('teach-skill').value.trim();
    const learnSkill = document.getElementById('learn-skill').value.trim();
    const skillLevel = document.getElementById('skill-level').value;
    
    if (!teachSkill || !learnSkill || !skillLevel) {
        alert('Please fill in all fields');
        return;
    }
    
    const newSkill = {
        id: enhancedAppData.skillExchanges.length + 1,
        teach: teachSkill,
        learn: learnSkill,
        user: 'You',
        level: skillLevel.charAt(0).toUpperCase() + skillLevel.slice(1)
    };
    
    enhancedAppData.skillExchanges.unshift(newSkill);
    populateSkillsGrid();
    
    document.getElementById('skill-form').reset();
    showSuccessMessage('Your skills have been posted successfully!');
}

function handleFeedbackSubmission() {
    const feedbackText = document.getElementById('feedback-text').value.trim();
    const selectedCategories = Array.from(document.querySelectorAll('input[name="feedback-category"]:checked'))
        .map(checkbox => checkbox.value);
    
    if (!feedbackText) {
        alert('Please enter your feedback');
        return;
    }
    
    document.getElementById('feedback-form').reset();
    showSuccessMessage('Your anonymous feedback has been submitted successfully!');
}

// Modal Management
function openLoginModal() {
    showModal('login-modal');
}

function openSignupModal() {
    showModal('signup-modal');
}

function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('hidden');
        document.body.style.overflow = '';
    }
}

// Utility Functions
function getCurrentTime() {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function showSuccessMessage(message) {
    const successToast = document.getElementById('success-message');
    const successText = document.getElementById('success-text');
    
    if (successToast && successText) {
        successText.textContent = message;
        successToast.classList.remove('hidden');
        
        setTimeout(() => {
            hideSuccessMessage();
        }, 5000);
    }
}

function hideSuccessMessage() {
    const successToast = document.getElementById('success-message');
    if (successToast) {
        successToast.classList.add('hidden');
    }
}

// Event Listeners for Enhanced Functionality
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal')) {
        e.target.classList.add('hidden');
        document.body.style.overflow = '';
    }
});

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal:not(.hidden)').forEach(modal => {
            modal.classList.add('hidden');
            document.body.style.overflow = '';
        });
    }
});

// Initialize page navigation
document.addEventListener('DOMContentLoaded', function() {
    const hash = window.location.hash.substring(1);
    if (hash && document.getElementById(hash)) {
        navigateToPage(hash);
    } else {
        navigateToPage('home');
    }
});

window.addEventListener('popstate', function() {
    const hash = window.location.hash.substring(1);
    if (hash && document.getElementById(hash)) {
        navigateToPage(hash);
    } else {
        navigateToPage('home');
    }
});

// Enhanced navigation with URL updates
function navigateToPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
        currentPage = pageId;
        window.history.pushState({}, '', `#${pageId}`);
    }
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${pageId}`) {
            link.classList.add('active');
        }
    });
    
    if (pageId === 'chatbot') {
        setTimeout(() => {
            populateEnhancedChatMessages();
            populateCopingStrategies();
        }, 100);
    }
    
    window.scrollTo(0, 0);
}

// Performance optimization
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Memory cleanup
window.addEventListener('beforeunload', function() {
    if (breathingTimer) {
        clearTimeout(breathingTimer);
    }
});

// Export functions for testing (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        generateEnhancedBotResponse,
        detectEmotions,
        updateConversationContext,
        conversationContext
    };
}