const clock = document.getElementById('clock')

// setInterval(
// let  date = new Date()
// let now = date.toLocaleTimeString()
// console.log(now);
// , 1000)
setInterval(function(){
    let  date = new Date()
    clock.innerHTML = date.toLocaleTimeString()
}, 1000)

