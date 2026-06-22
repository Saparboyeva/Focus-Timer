// DOM Elementlarini olish
const timerDisplay = document.getElementById('timer');
const statusText = document.getElementById('status');
const startBtn = document.getElementById('start-btn');
const resetBtn = document.getElementById('reset-btn');

// Taymer sozlamalari (soniyalarda: 25 min va 5 min)
const FOCUS_TIME = 30 * 60;
const BREAK_TIME = 5 * 60;

let timeLeft = FOCUS_TIME;
let timerId = null;
let isFocusMode = true;

// Vaqtni ekranga chiroyli chiqarish funksiyasi (00:00 formatda)
function updateDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

// Taymer mantiqi
function countdown() {
    if (timeLeft > 0) {
        timeLeft--;
        updateDisplay();
    } else {
        // Vaqt tugaganda rejimni almashtirish
        clearInterval(timerId);
        timerId = null;
        startBtn.textContent = 'Start';
        
        // Ovozli signal chalinadi
        playAlert();

        isFocusMode = !isFocusMode;
        if (isFocusMode) {
            timeLeft = FOCUS_TIME;
            statusText.textContent = 'Focus Time';
            statusText.style.color = '#9ca3af';
        } else {
            timeLeft = BREAK_TIME;
            statusText.textContent = 'Short Break';
            statusText.style.color = '#3b82f6'; // Tanaffusda ko'kroq rang
        }
        updateDisplay();
    }
}

// Start / Pause tugmasi bosilganda
startBtn.addEventListener('click', () => {
    if (timerId === null) {
        // Taymerni ishga tushirish
        timerId = setInterval(countdown, 1000);
        startBtn.textContent = 'Pause';
    } else {
        // Taymerni vaqtincha to'xtatish
        clearInterval(timerId);
        timerId = null;
        startBtn.textContent = 'Start';
    }
});

// Reset tugmasi bosilganda
resetBtn.addEventListener('click', () => {
    clearInterval(timerId);
    timerId = null;
    isFocusMode = true;
    timeLeft = FOCUS_TIME;
    statusText.textContent = 'Focus Time';
    statusText.style.color = '#9ca3af';
    startBtn.textContent = 'Start';
    updateDisplay();
});

// Vaqt tugaganda chalinadigan sun'iy signal (audio faylsiz ishlashi uchun)
function playAlert() {
    const context = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(440, context.currentTime);
    gain.gain.setValueAtTime(0.1, context.currentTime);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + 0.5); // 0.5 soniya chaladi
}

// Dastlabki ekranni sozlash
updateDisplay();