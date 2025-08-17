const quote = document.getElementById('quote')
const author = document.getElementById('author')
const generateBtn = document.getElementById('generate')

const quateArr = [
    {
        quote: "The only limit to our realization of tomorrow is our doubts of today.",
        author: "— Franklin D. Roosevelt "
    },
    {
        quote: "Success is not final, failure is not fatal: It is the courage to continue that counts.",
        author: "— Winston S. Churchill"
    },
    {
        quote: "Don’t let yesterday take up too much of today.",
        author: "— Will Rogers"
    },
    {
        quote: "Believe you can and you're halfway there.",
        author: "— Theodore Roosevelt"
    },
    {
        quote: "What lies behind us and what lies before us are tiny matters compared to what lies within us.",
        author: "— Ralph Waldo Emerson"
    },
    {
        quote: "The only way to do great work is to love what you do.",
        author: "— Steve Jobs"
    },
    {
        quote: "You miss 100% of the shots you don't take.",
        author: "— Wayne Gretzky"
    },
    {
        quote: "The best time to plant a tree was 20 years ago. The second best time is now.",
        author: "— Chinese Proverb"
    },
    {
        quote: "Your time is limited, so don't waste it living someone else's life.",
        author: "— Steve Jobs"
    },
    {
        quote: "The only impossible journey is the one you never begin.",
        author: "— Tony Robbins"
    },
]


generateBtn.addEventListener('click', function(){
const selctQuote = Math.floor(Math.random()*quateArr.length)
quote.innerText = quateArr[selctQuote].quote
author.innerText = quateArr[selctQuote].author
})