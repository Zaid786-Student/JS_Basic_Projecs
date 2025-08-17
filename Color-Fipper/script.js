const buttons = document.getElementById("btn")
const randomColor = function () {
  const hexCodes = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += hexCodes[Math.floor(Math.random() * 16)];
  }
  return color;
};

const body = document.querySelector("body")
const colorUpdate = document.getElementById('color')



buttons.addEventListener('click', function(){
    const newColor = randomColor();
    body.style.backgroundColor = newColor;
    colorUpdate.innerText = newColor;
    console.log("Changed");
    
})
// const buttons = document.getElementById("btn")
// const hexCodes = ['#212121', '#F54927', '#F5A623', '#8B572A', '#7ED321', 
//                     '#417505', '#BD10E0', '#9013FE', '#4A90E2', '#50E3C2',
//                     '#B8E986', '#F8E71C']

// const body = document.querySelector("body")
// const colorUpdate = document.getElementById('color')



// buttons.addEventListener('click', function(){
//     const arrVal = Math.floor(Math.random()* hexCodes.length)
//     body.style.backgroundColor = hexCodes[arrVal]
//     colorUpdate.innerText = hexCodes[arrVal]
//     console.log("Changed");
//     console.log(arrVal);
// })