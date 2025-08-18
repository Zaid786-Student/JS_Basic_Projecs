const inputVal = document.getElementById('guessInput')
const submitBtn = document.getElementById('submitBtn')
const message = document.getElementById('message')
const restartBtn = document.getElementById('restartBtn')
const attempts = document.getElementById('attempts')
const ans = document.getElementById('ans')
let computerGuess = Math.floor(Math.random()*101 + 1)
let attemptRemaining = 10;
submitBtn.addEventListener('click', function(){

    const textDisplay = parseInt(inputVal.value)
    if (isNaN(textDisplay) || textDisplay < 1 || textDisplay > 100) {
        alert("Please Enter the Valid Number")
    } 
    if (textDisplay === computerGuess) {
        message.innerText = `Congratulations You Won the game`
        attemptRemaining--;
        submitBtn.disabled = true;
        inputVal.disabled = true;
        restartBtn.style.display = 'block';
        
    } else if (textDisplay > computerGuess) {
        message.innerText = `Its Too High think little Low`
        attemptRemaining--;  
    }else if (textDisplay < computerGuess) {
        message.innerText = `Its Too Low think little High`
        attemptRemaining--;
    }
    if (attemptRemaining === 0 && textDisplay !== computerGuess) {
        message.innerText = `Game Over! The correct number was ${computerGuess}.`
        submitBtn.disabled = true;
        restartBtn.style.display = 'block';
    }
    
    attempts.innerText = `Attempts: ${attemptRemaining}`
    inputVal.value = ''
})

restartBtn.addEventListener('click', function(){
    inputVal.disabled = false;
    submitBtn.disabled = false;
    message.innerText = '';
    inputVal.value = '';
    attemptRemaining = 10;
    attempts.innerText = `Attempts: ${attemptRemaining}`
    restartBtn.style.display = 'none';
    computerGuess = Math.floor(Math.random()*101 + 1);
})

 