const bells = new Audio('./sounds/bell.wav');
const startBtn = document.querySelector('.btn-start');
const stopBtn = document.querySelector('.btn-stop');
const messageDiv = document.querySelector('.app-message');
const minuteDiv = document.querySelector('.minutes');
const secondDiv = document.querySelector('.seconds');

const SESSION_MINUTES = 25;

let myInterval;
let totalSeconds = SESSION_MINUTES * 60;
let state = "idle";

const updateDisplay = () => {
  let minutesLeft = Math.floor(totalSeconds / 60);
  let secondsLeft = totalSeconds % 60;

  secondDiv.textContent = secondsLeft < 10 ? '0' + secondsLeft : secondsLeft;
  minuteDiv.textContent = minutesLeft < 10 ? '0' + minutesLeft : minutesLeft;
};

const tick = () => {
  totalSeconds--;
  updateDisplay();

  if (totalSeconds <= 0) {
    bells.play();
    clearInterval(myInterval);
    state = "idle";
    startBtn.textContent = 'start';
    messageDiv.textContent = 'press start to begin';
    totalSeconds = SESSION_MINUTES * 60;
    updateDisplay();
  }
};

const startTimer = () => {
  myInterval = setInterval(tick, 1000);
  state = 'running';
  startBtn.textContent = 'pause';
  messageDiv.textContent = 'stay focused';
};

const pauseTimer = () => {
  clearInterval(myInterval);
  state = 'paused';
  startBtn.textContent = 'resume';
  messageDiv.textContent = 'paused';
};
    
const handleStartClick = () => {
  if(state === 'idle' || state === 'paused') {
    startTimer();
  } else if (state === 'running') {
    pauseTimer();
  }
};

const handleStopClick = () => {
  clearInterval(myInterval);
  state = 'idle';
  totalSeconds = SESSION_MINUTES * 60;
  startBtn.textContent = 'start';
  messageDiv.textContent = 'press start to begin';
  updateDisplay();
};

startBtn.addEventListener('click', handleStartClick);
stopBtn.addEventListener('click', handleStopClick);