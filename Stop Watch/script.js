let hours = 0;
let minutes = 0;
let seconds = 0;

const startBtn = document.getElementById('start')
const pauseBtn = document.getElementById('pause')
const resetBtn = document.getElementById('reset')
const resumeBtn = document.getElementById('resume')
const display = document.getElementById('display')
let timer;
let isRunning = false;
function format(num) {
    return num < 10 ? `0${num}` : num;
}
startBtn.addEventListener('click', function() {
    if (!isRunning) {
        timer = setInterval(() => {
            seconds++;
            if (seconds === 60) {
                minutes++;
                seconds = 0;
            }
            if (minutes === 60) {
                hours++;
                minutes = 0;
            }
            display.textContent = `${format(hours)}:${format(minutes)}:${format(seconds)} `
        }, 1000)
        isRunning = true;
}
})
pauseBtn.addEventListener('click', function(){
    clearInterval(timer)
    isRunning =  false
})
resetBtn.addEventListener('click', function(){
    hours = 0;
    minutes = 0;
    seconds = 0;
    clearInterval(timer);
    display.textContent = `${format(hours)}:${format(minutes)}:${format(seconds)} `
    isRunning = false
    
})
resumeBtn.addEventListener('click', function() {
     timer = setInterval(() => {
        seconds++;
        if (seconds === 60) {
            minutes++;
            seconds = 0;
        }
        if (minutes === 60) {
            hours++;
            minutes = 0;
        }
        display.textContent = `${format(hours)}:${format(minutes)}:${format(seconds)} `
    }, 1000)
})