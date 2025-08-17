const buttons = document.querySelectorAll('.btn');
const userChoice = document.getElementById('userChoice')
const computerOption = document.getElementById('computerChoice')
const yourScoreCard = document.getElementById('yourScore')
const computerScoreCard = document.getElementById('computerScore')
const winner = document.getElementById('winner')
let optArr = ["rock", "paper", "scissors"]

console.log(computerChoice);
let yourScore = 0;
let computerScore = 0;
buttons.forEach((btn) => {
    btn.addEventListener('click', function(e){
        const computerChoice = optArr[Math.floor(Math.random()*3)]
        let selectedId = e.target.id 
        if (selectedId === computerChoice) {
                console.log("its a draw");
                winner.textContent = "It's a Draw! 🤝";
                computerOption.textContent = `Computer chose: ${computerChoice}`;
                userChoice.textContent = `You chose: ${selectedId}`;
        } else if (selectedId === "rock" && computerChoice === "scissors" || 
            selectedId === "paper" && computerChoice === "rock" ||
            selectedId === "scissors" && computerChoice === "paper"
         ) {
            console.log(` You Win! 🥳 (${selectedId} beats ${computerChoice}`);
            computerOption.textContent = `Computer chose: ${computerChoice}`;
            userChoice.textContent = `You chose: ${selectedId}`;
            winner.textContent = ` You Win! 🥳 ${selectedId} beats ${computerChoice}`
            yourScore++;
            yourScoreCard.textContent = `Your Score = ${yourScore}`;

        } else {
            console.log(`You Lose! 😢 (${computerChoice} beats ${selectedId})`);
            computerOption.textContent = `Computer chose: ${computerChoice}`;
            userChoice.textContent = `You chose: ${selectedId}`;
            winner.textContent = `You Lose! 😢 ${computerChoice} beats ${selectedId}`
            computerScore++;
            computerScoreCard.textContent = `Computer Score = ${computerScore}`;
        }
    })
})

const resetBtn = document.getElementById('resetGame');
resetBtn.addEventListener('click', function() {
    yourScore = 0;
    computerScore = 0;
    yourScoreCard.textContent = `Your Score = 0`;
    computerScoreCard.textContent = `Computer Score = 0`;
    userChoice.textContent = `You chose: ...`;
    computerOption.textContent = `Computer chose: ...`;
    winner.textContent = `Result: ...`;
});