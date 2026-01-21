const chatBox = document.getElementById('chatBox');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');

// Bot Responses
const botResponses = {
    "hello": "Hi there! How can I help you today? 👋",
    "hi": "Hello! Ready to chat. 🚀",
    "how are you": "I'm just a bot, but I'm feeling great! What about you?",
    "what is your name": "I'm ChatGenie, your virtual assistant.",
    "bye": "Goodbye! Have a great day! 👋",
    "default": "That's interesting! Tell me more."
};

// Colors for bot avatar
const BOT_IMG = "https://api.dicebear.com/7.x/bottts/svg?seed=Felix";

// Load History
document.addEventListener('DOMContentLoaded', loadMessages);

// Send Message Event
sendBtn.addEventListener('click', sendMessage);
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
});

function sendMessage() {
    const text = userInput.value.trim();
    if (!text) return;

    // 1. Add User Message
    addMessage(text, 'sent');
    saveMessage(text, 'sent');
    userInput.value = '';

    // 2. Bot Typing Animation
    showTypingIndicator();

    // 3. Bot Response Delay
    setTimeout(() => {
        removeTypingIndicator();
        const botReply = getBotResponse(text);
        addMessage(botReply, 'received');
        saveMessage(botReply, 'received');
    }, 1500);
}

function addMessage(text, type) {
    const div = document.createElement('div');
    div.classList.add('message', type);

    // Time
    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    div.innerHTML = `
        <p>${text}</p>
        <span class="time">${timeString}</span>
    `;

    chatBox.appendChild(div);
    scrollToBottom();
}

function getBotResponse(input) {
    input = input.toLowerCase();

    // Flexible matching
    for (let key in botResponses) {
        if (input.includes(key)) return botResponses[key];
    }
    return botResponses["default"];
}

function scrollToBottom() {
    chatBox.scrollTop = chatBox.scrollHeight;
}

// Typing Effect
function showTypingIndicator() {
    const div = document.createElement('div');
    div.classList.add('typing-indicator');
    div.setAttribute('id', 'typing');
    div.innerHTML = `
        <div class="dot"></div>
        <div class="dot"></div>
        <div class="dot"></div>
    `;
    chatBox.appendChild(div);
    scrollToBottom();
}

function removeTypingIndicator() {
    const typing = document.getElementById('typing');
    if (typing) typing.remove();
}

// Local Storage
function saveMessage(text, type) {
    const messages = JSON.parse(localStorage.getItem('chatHistory')) || [];
    messages.push({ text, type, time: new Date().toISOString() });
    localStorage.setItem('chatHistory', JSON.stringify(messages));
}

function loadMessages() {
    const messages = JSON.parse(localStorage.getItem('chatHistory')) || [];
    // Clear default welcome if history exists
    if (messages.length > 0) {
        // Keep default msg? Maybe not if we load history.
        // Let's remove the default static HTML message if we have history, 
        // OR just append. To avoid duplicates of the welcome msg, we can clear chatBox.
        const baseMsg = document.querySelector('.base-msg');
        if (baseMsg) baseMsg.remove();
    }

    messages.forEach(msg => {
        const div = document.createElement('div');
        div.classList.add('message', msg.type);

        const date = new Date(msg.time);
        const timeString = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        div.innerHTML = `
            <p>${msg.text}</p>
            <span class="time">${timeString}</span>
        `;
        chatBox.appendChild(div);
    });
    scrollToBottom();
}

function clearChat() {
    localStorage.removeItem('chatHistory');
    chatBox.innerHTML = `
        <div class="message received base-msg">
            <p>Chat history cleared. How can I help? 🧹</p>
            <span class="time">Just now</span>
        </div>
    `;
}
