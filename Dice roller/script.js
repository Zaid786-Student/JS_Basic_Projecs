const rollBtn = document.getElementById('rollBtn');
const diceImages = document.getElementById('dice')
const result = document.getElementById("result")
const diceData = [
    {
        dice : "dice1",
        text : "Oops You have got 1"
    },
    {
        dice : "dice2",
        text : "Oops You have got 2"
    },
    {
        dice : "dice3",
        text : "You have got 3"
    },
    {
        dice : "dice4",
        text : "Nice You have got 4"
    },
    {
        dice : "dice5",
        text : "Good You have got 5"
    },
    {
        dice : "dice6",
        text : "Wow You have got 6"
    }
]

rollBtn.addEventListener('click', () => {
    const randomDice = Math.floor(Math.random()*5); // 0–5
     const selectedDice = diceData[randomDice].dice;
    diceImages.src = `${selectedDice}.png`
    result.innerText = diceData[randomDice].text
    console.log(randomDice);
    
})

// const rollBtn = document.getElementById('rollBtn');
// const diceImages = document.getElementById('dice');
// const result = document.getElementById("result");

// const diceData = [
//     { dice: "dice1", text: "Oops You have got 1" },
//     { dice: "dice2", text: "Oops You have got 2" },
//     { dice: "dice3", text: "You have got 3" },
//     { dice: "dice4", text: "Nice You have got 4" },
//     { dice: "dice5", text: "Good You have got 5" },
//     { dice: "dice6", text: "Wow You have got 6" }
// ];

// rollBtn.addEventListener('click', () => {
//     const randomDice = Math.floor(Math.random() * 5); // 0–5
//     const selectedDice = diceData[randomDice].dice;
//     diceImages.src = `${selectedDice}.png`; // Make sure the images are in same folder
//     result.innerText = diceData[randomDice].text;
//     console.log(randomDice);
// });
