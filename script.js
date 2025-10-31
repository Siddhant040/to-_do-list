document.addEventListener("DOMContentLoaded", () => {
    const input = document.getElementById("todo-input")
    const newlist = document.getElementById("todo-list")
    const addtask = document.getElementById("add-task-btn")

    let tasks = JSON.parse(localStorage.getItem("taskes")) || [];

    tasks.forEach(task => rendertasks(task));

    addtask.addEventListener("click", () => {
        const tasktext = input.value.trim()
        if (tasktext === "") return;
        const newtask = {
            id: Date.now(),
            text: tasktext,
            completed: false,
        };
        tasks.push(newtask)
        saveTask()
        rendertasks(newtask)
        input.value = ""
        console.log(tasks);

    })
    function rendertasks(task) {
        const li = document.createElement("li")
        li.setAttribute("data-id", task.id)
        if (task.completed) li.classList.add("completed")

        li.innerHTML = `
    <span>${task.text}</span>
    <button>Delete</button>
    
    `;
        li.addEventListener("click", (e) => {
            if (e.target.tagName === "BUTTON") return;
            task.completed = !task.completed;
            li.classList.toggle("completed")
            saveTask()
        })
        li.querySelector("button").addEventListener("click", (e)=>{
            e.stopPropagation()
            tasks = tasks.filter(t=>t.id!==task.id)
            li.remove()
            saveTask()
        })
        newlist.appendChild(li)


    }
    function saveTask() {
        localStorage.setItem("taskes", JSON.stringify(tasks))

    }

})