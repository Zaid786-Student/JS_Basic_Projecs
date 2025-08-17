const inputVal = document.getElementById("taskInput");
const addTask = document.getElementById('addTaskBtn')
const taskList = document.getElementById('taskList')

addTask.addEventListener('click', () => {
    if (inputVal.value === "") {
        alert("Please Enter a Task")
        console.log("alert");
    } else if(inputVal.value != ""){
        const li = document.createElement('li');
        li.classList.add('listItem')
        const p = document.createElement('p')
        p.innerText = inputVal.value
        p.classList.add('taskText')
        const removeBtm = document.createElement('button')

        removeBtm.addEventListener('click', () => {
            removeBtm.parentElement.remove()
        })
        removeBtm.classList.add('delete-btn')
        removeBtm.innerText = "❌"
        li.appendChild(p)
        li.appendChild(removeBtm)
        taskList.appendChild(li)
        inputVal.value = ""
    }
})