let input = document.querySelector("#task-input");
let tskBtn = document.querySelector("#tskBtn");
let ul = document.querySelector("#task-list");
let emptyState = document.querySelector("#empty-state");
let totalCount = document.querySelector("#count-total");
let completedCount = document.querySelector("#count-completed");
let remainingCount = document.querySelector("#count-remaining");
let clearAllBtn = document.querySelector("#clear-all-btn");

let tasks = [];

// ---------- Load tasks ----------
let savedTasks = localStorage.getItem("tasks");

if (savedTasks) {
    tasks = JSON.parse(savedTasks);

    tasks.forEach(task => {
        createTask(task);
    });

    emptyState.style.display = tasks.length ? "none" : "block";
}

// ---------- Clear All ----------
clearAllBtn.addEventListener("click", () => {
    ul.innerHTML = "";
    tasks = [];
    localStorage.removeItem("tasks");
    emptyState.style.display = "block";
    updateCounts();
    input.focus();
});

// ---------- Counts ----------
function updateCounts() {
    totalCount.innerText = ul.children.length;
    completedCount.innerText = document.querySelectorAll(".completed").length;
    remainingCount.innerText =
        ul.children.length - document.querySelectorAll(".completed").length;
}

// ---------- Enter Key ----------
input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        tskBtn.click();
    }
});

// ---------- Create Task ----------
function createTask(task) {

    let li = document.createElement("li");
    li.classList.add("task-item");

    if (task.completed) {
        li.classList.add("completed");
    }

    let checkbox = document.createElement("div");
    checkbox.classList.add("task-checkbox");

    checkbox.addEventListener("click", () => {

        li.classList.toggle("completed");

        task.completed = li.classList.contains("completed");

        localStorage.setItem("tasks", JSON.stringify(tasks));

        updateCounts();
    });

    let sp = document.createElement("span");
    sp.classList.add("task-text");
    sp.innerText = task.text;

   let editinput = document.createElement("input");
editinput.type = "text";
editinput.value = task.text;
editinput.classList.add("task-edit-input");
editinput.style.display = "none";


    let editbutton = document.createElement("button");
    editbutton.classList.add("btn-edit");
    editbutton.innerText = "Edit";

    editbutton.addEventListener("click", () => {

        if (editbutton.innerText == "Edit") {

            sp.style.display = "none";
            editinput.style.display = "inline";
            editbutton.innerText = "Save";

        } else {

    if (editinput.value.trim() !== "") {
        task.text = editinput.value.trim();
        sp.innerText = task.text;

        localStorage.setItem("tasks", JSON.stringify(tasks));
    }

    sp.style.display = "inline";
    editinput.style.display = "none";
    editbutton.innerText = "Edit";
}

    });

    let delButn = document.createElement("button");
    delButn.innerText = "X";
    delButn.classList.add("btn-delete");

    delButn.addEventListener("click", () => {

        li.remove();

        tasks = tasks.filter(t => t !== task);

        localStorage.setItem("tasks", JSON.stringify(tasks));

        updateCounts();

        if (ul.children.length == 0) {
            emptyState.style.display = "block";
        }

    });

    li.append(checkbox);
    li.append(sp);
    li.append(editinput);
    li.append(editbutton);
    li.append(delButn);

    ul.append(li);

    updateCounts();
}

// ---------- Add Task ----------
tskBtn.addEventListener("click", () => {

    if (input.value.trim() == "") {
        return;
    }

    let task = {
        text: input.value.trim(),
        completed: false
    };

    tasks.push(task);

    localStorage.setItem("tasks", JSON.stringify(tasks));

    createTask(task);

    input.value = "";
    input.focus();

    emptyState.style.display = "none";
});