// // =========TASK Todo Application


let addTask = document.getElementById("addTask");
let task = document.getElementById("task");
let list = document.getElementById("list");

let editElement = null

addTask.addEventListener("click", () => {
  if (addTask.innerText === "Add Task") {
    if (task.value.trim() === "") return

    list.innerHTML += `
      <div class="main">
        <li>${task.value}</li>
        <div>
          <button onclick="edit(this)">Edit</button>
          <button onclick="removeTodo(this)">Delete</button>
        </div>
      </div>
    `;

    task.value = ""
  } 
  else {
    editElement.innerText = task.value
    addTask.innerText = "Add Task"
    task.value = ""
    editElement = null
  }
});

function edit(element) {
  let userToDo = element.parentNode.parentNode.querySelector("li")
  task.value = userToDo.innerText

  addTask.innerText = "Save"
  editElement = userToDo
}

function removeTodo(element) {
  element.parentNode.parentNode.remove();
}
