

const sendBtn = document.getElementById('send-btn');
const userInput = document.getElementById('user-input');
const chatContainer = document.getElementById('chat-box');
sendBtn.addEventListener('click', () => {
const message = userInput.value;
if (message.trim() !== '') {
const msgElement = document.createElement('div');
msgElement.textContent = message;
chatContainer.appendChild(msgElement);
userInput.value = '';
}
})
