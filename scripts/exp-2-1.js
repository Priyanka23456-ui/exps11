// Experiment 2.1 - Live Character Counter JavaScript

const textInput = document.getElementById('textInput');
const charCount = document.getElementById('charCount');
const wordCount = document.getElementById('wordCount');
const lineCount = document.getElementById('lineCount');
const paraCount = document.getElementById('paraCount');

// Update counter on input
textInput.addEventListener('input', updateCounter);

function updateCounter() {
    const text = textInput.value;

    // Character count
    charCount.textContent = text.length;

    // Word count
    const words = text.trim().split(/\s+/).filter(word => word.length > 0);
    wordCount.textContent = text.trim().length === 0 ? 0 : words.length;

    // Line count
    const lines = text.split('\n');
    lineCount.textContent = text.length === 0 ? 0 : lines.length;

    // Paragraph count
    const paragraphs = text.trim().split(/\n\n+/).filter(para => para.length > 0);
    paraCount.textContent = text.trim().length === 0 ? 0 : paragraphs.length;
}

function clearText() {
    if (textInput.value.length > 0) {
        if (confirm('Are you sure you want to clear all text?')) {
            textInput.value = '';
            updateCounter();
            textInput.focus();
        }
    }
}

function copyStats() {
    const stats = `Characters: ${charCount.textContent}
Words: ${wordCount.textContent}
Lines: ${lineCount.textContent}
Paragraphs: ${paraCount.textContent}`;
    
    navigator.clipboard.writeText(stats).then(() => {
        alert('Stats copied to clipboard!');
    });
}

// Initialize counter on page load
document.addEventListener('DOMContentLoaded', function() {
    updateCounter();
});
