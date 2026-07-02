const welcomePopup =
document.getElementById("welcomePopup");
const celebrationMessage =
document.getElementById("celebrationMessage");
const quoteBox = document.getElementById("quoteBox");
const clearAllBtn = document.getElementById("clearAllBtn");
const allBtn = document.getElementById("allBtn");
const pendingBtn = document.getElementById("pendingBtn");
const completedBtn = document.getElementById("completedBtn");
const darkModeBtn = document.getElementById("darkModeBtn");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
localStorage.removeItem("tasks");
const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const priority = document.getElementById("priority");
const dueDate = document.getElementById("dueDate");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const dateElement = document.getElementById("date");
const dayElement = document.getElementById("day");

const today = new Date();

dateElement.innerText = today.toLocaleDateString();

dayElement.innerText = today.toLocaleDateString('en-US',{
    weekday:'long'
});

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function(e){

    if(e.key === "Enter"){
        addTask();
    }

});

function saveTasks(){

    localStorage.setItem("tasks", JSON.stringify(tasks));

}

function updateTaskStats(){

    totalTasks.innerText = `Tasks: ${tasks.length}`;

    const completed = tasks.filter(task => task.completed).length;

    completedTasks.innerText = `Completed: ${completed}`;
    if(tasks.length > 0 &&
   completed === tasks.length){

    celebrationMessage.innerText =
    " All Tasks Completed! 🌸 Great Job!";

}
else{

    celebrationMessage.innerText = "";

}

    let percentage = 0;

    if(tasks.length > 0){
        percentage = Math.round((completed / tasks.length) * 100);
    }

    progressBar.style.width = percentage + "%";

    progressText.innerText = `${percentage}% Completed`;
}

function addTask(){

    if(taskInput.value.trim() === ""){

        alert("Please enter a task");

        return;
    }

    const taskData = {
    text: taskInput.value,
    priority: priority.value,
    dueDate: dueDate.value,
    completed:false
};

    tasks.push(taskData);

    saveTasks();

    updateTaskStats();

    const li = document.createElement("li");

    li.innerHTML = `

        <div class="task-left">

            <input type="checkbox" class="check-task">

            <div>

                <span class="task-text">${taskInput.value}</span>

<small class="due-date">📅 ${dueDate.value || "No Date"}</small>

<span class="priority ${priority.value.toLowerCase()}">${priority.value}</span>
            </div>

        </div>

        <div class="task-actions">
    <button class="edit-btn">✏️</button>
    <button class="delete-btn">&times;</button>
</div>
    `;

    taskList.appendChild(li);

    taskInput.value = "";

    const checkbox = li.querySelector(".check-task");

    checkbox.addEventListener("change", function(){

        li.classList.toggle("completed");

        taskData.completed = checkbox.checked;

        saveTasks();

        updateTaskStats();

    });

    const editBtn = li.querySelector(".edit-btn");

editBtn.addEventListener("click", function(){

    const newText = prompt(
        "Edit your task:",
        taskData.text
    );

    if(newText && newText.trim() !== ""){

        taskData.text = newText;

        li.querySelector(".task-text").innerText = newText;

        saveTasks();

    }

});
    const deleteBtn = li.querySelector(".delete-btn");

    deleteBtn.addEventListener("click", function(){

        li.remove();

        tasks = tasks.filter(task => task !== taskData);

        saveTasks();

        updateTaskStats();

    });

}

tasks.forEach(task => {

    const li = document.createElement("li");

    li.innerHTML = `

        <div class="task-left">

            <input type="checkbox" class="check-task" ${task.completed ? "checked" : ""}>

            <div>

                <span class="task-text">${task.text}</span>

<small class="due-date">📅 ${task.dueDate || "No Date"}</small>

<span class="priority ${task.priority.toLowerCase()}">${task.priority}</span>
            </div>

        </div>
        const editBtn = li.querySelector(".edit-btn");

editBtn.addEventListener("click", function(){

    const newText = prompt(
        "Edit your task:",
        task.text
    );

    if(newText && newText.trim() !== ""){

        task.text = newText;

        li.querySelector(".task-text").innerText = newText;

        saveTasks();

    }

});

        <div class="task-actions">
    <button class="edit-btn">✏️</button>
    <button class="delete-btn">&times;</button>
</div>

    `;

    if(task.completed){

        li.classList.add("completed");

    }

    taskList.appendChild(li);

});

updateTaskStats();
darkModeBtn.addEventListener("click", function(){

    document.body.classList.toggle("dark-mode");

});
searchTask.addEventListener("keyup", function(){

    const searchValue = searchTask.value.toLowerCase();

    const allTasks = document.querySelectorAll("#taskList li");

    allTasks.forEach(task => {

        const text = task
            .querySelector(".task-text")
            .innerText
            .toLowerCase();

        if(text.includes(searchValue)){
            task.style.display = "flex";
        }
        else{
            task.style.display = "none";
        }

    });

});
allBtn.addEventListener("click", function(){

    document.querySelectorAll("#taskList li").forEach(li=>{
        li.style.display = "flex";
    });

});

pendingBtn.addEventListener("click", function(){

    document.querySelectorAll("#taskList li").forEach(li=>{

        if(li.classList.contains("completed")){
            li.style.display = "none";
        }else{
            li.style.display = "flex";
        }

    });

});

completedBtn.addEventListener("click", function(){

    document.querySelectorAll("#taskList li").forEach(li=>{

        if(li.classList.contains("completed")){
            li.style.display = "flex";
        }else{
            li.style.display = "none";
        }

    });

});
clearAllBtn.addEventListener("click", function(){

    if(confirm("Delete all tasks?")){

        tasks = [];

        localStorage.removeItem("tasks");

        taskList.innerHTML = "";

        updateTaskStats();

    }

});
const quotes = [

" Bloom at your own pace",

" Small steps every day",

" Progress, not perfection",

" Be proud of how far you've come",

" Done is better than perfect",

" One task at a time",

" Little by little, a little becomes a lot",

" You are closer than you think",

" Make today count",

" Rest if you must, but don't quit",

" Start where you are",

" Believe in your growth",

" Every day is a fresh start",

" Focus on the next step",

" Your future self will thank you"

];
const randomQuote =
quotes[Math.floor(Math.random() * quotes.length)];

quoteBox.innerText = randomQuote;
const greetings = [

"🌸 Welcome Back! Keep Blooming",

"✨ Ready to make today productive?",

"💖 One task at a time",

"🌷 Let's turn plans into progress",

"🌈 Today is full of possibilities",

"🦋 You've got this!"

];

const randomGreeting =
greetings[Math.floor(Math.random()*greetings.length)];

welcomePopup.innerText = randomGreeting;

welcomePopup.style.opacity = "1";

setTimeout(function(){

    welcomePopup.style.opacity = "0";

},3000);