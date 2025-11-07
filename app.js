// =========TASK Todo Application

let addTask = document.getElementById("addTask");
let task = document.getElementById("task");
let list = document.getElementById("list");

addTask.addEventListener("click", () => {
  if (addTask.innerHTML == "Add Task") {
    console.log(task);

    list.innerHTML += `<div class="main"><li>${task.value}</li> <div> <button onclick="edit(this)">Edit</button> <button  onclick="removeTodo(this)">Delete</button></div> </div>`;
    task.value = " ";
  } else {
    console.log("else chlrha ha");

    let updatedTodo = task.value
    console.log(updatedTodo);

    let element = document.querySelector(".main").firstElementChild;
    console.log(element);

    let previousTask = element; 
    console.log(previousTask);

    console.log(previousTask);
    console.log(updatedTodo);

    previousTask.innerHTML = updatedTodo;
    addTask.innerText = "Add Task";
    task.value = " ";

  }
});

function edit(element) {

  let userTodo = element.parentNode.parentNode.firstChild;

  task.value = userTodo.innerText;

  console.log(element.parentNode.parentNode.firstChild.innerText);

  addTask.innerHTML = "Change";
}

function removeTodo(event) {
  event.parentNode.parentNode.innerHTML = " "
}