let count = 0;
const countText =document.getElementById('count')
const increase =document.getElementById('increase')
const decrease =document.getElementById('decrease')
const reset =document.getElementById('reset')
function updateCount() {
    countText.innerText = count
}

increase.addEventListener('click', function() {
    count++
    updateCount()
})
decrease.addEventListener('click', function() {
    if (count > 0) {
        count--
    updateCount()
    }else {
        alert("Count cannot be negative")
    }
})
reset.addEventListener('click', function() {
    count = 0
    updateCount()
})