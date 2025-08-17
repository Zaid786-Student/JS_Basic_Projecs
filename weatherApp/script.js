const cityInput = document.getElementById('cityInput');
const getBtn = document.getElementById('getWeather')
const updateName = document.getElementById('cityName')
const temperature = document.getElementById('temperature')
const condition = document.getElementById('description')

const conditionArr =  ["☀️ Sunny", "☁️ Cloudy", "🌧️ Rainy", "❄️ Snowy", "⛈️ Stormy", "💨 Windy"]

getBtn.addEventListener('click', () => {
    const cityText = cityInput.value
    if (cityText === '') {
        alert("please enter a city")
    } else if (cityText != '') {
        let conditionSelect = conditionArr[Math.floor(Math.random()*5)]
        let temp = Math.floor(Math.random()*22 + 18)
        updateName.innerText = cityText
        temperature.innerText = `Temperature: ${temp}°C`
        condition.innerText = `Condition: ${conditionSelect}`
        cityInput.value = ''
    } 
    
})





