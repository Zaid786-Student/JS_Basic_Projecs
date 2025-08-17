const billAmount = document.getElementById("billAmount")
const tipPercent = document.getElementById("tipPercent")
const calculateBtn = document.getElementById("calculateBtn")
const tipAmount = document.getElementById("tipAmount")
const totalBill = document.getElementById("totalAmount")

calculateBtn.addEventListener('click', function(){
    const bill = parseInt(billAmount.value)
    const tip =  parseInt(tipPercent.value)
    
    console.log(tip);
    console.log(bill);
    const updateTip = (bill*tip)/100
    const total = Math.round(bill + updateTip)
    tipAmount.innerText = updateTip
    totalBill.innerText = total
})