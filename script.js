

var editingTask = null;
var completedTask =0;
var totalTask = 0;

function formSubmit(e) {
  e.preventDefault();
 
  
  
var texts = document.getElementById('Task').value
if (editingTask != null) {
    editingTask.innerText = texts;
    editingTask.style.textDecoration = "none";
    editingTask = null;
    document.getElementById("Task").value = "";
    return;
  }
  console.log(texts);
  
  var tasks = document.createElement("div")
  tasks.classList.add("task-item");
  
  var taskspara = document.createElement("p")
  tasks.appendChild(taskspara)
  taskspara.classList.add("add-tasks");
  taskspara.innerText = texts;
  
  
  var tasklist = document.querySelector(".task-list");
  tasklist.appendChild(tasks) 
  
  
  totalTask++;
  updateProgress();
  var texts = document.getElementById('Task').value = ""
  
  tasks.classList.add("task-icon")

  
  var checkBox = document.createElement("div");
  checkBox.classList.add("check-box");
  tasks.appendChild(checkBox);
  tasks.appendChild(taskspara);
  checkBox.onclick = function() {
    checkBox.style.color = "black"
    var count = document.getElementById("count")
    if(checkBox.innerHTML == "") {
      checkBox.innerHTML = "✔";
      completedTask++;
    }
    else {
      checkBox.innerHTML = ""
      completedTask--;
    }
    updateProgress();
    if(totalTask > 0 && completedTask === totalTask){
       blackConfetti();
    }
    
    
  }
  function updateProgress(){
    var count = document.getElementById("count")
    count.innerText = completedTask + " / " + totalTask;
    var percentage = (completedTask / totalTask) * 100;
    var progressBar = document.getElementById("progress-bar");
    progressBar.style.width = percentage + "%";
    if (totalTask == 0) {
      progressBar.style.width = "0%";
  }
  else {
      var percentage = (completedTask / totalTask) * 100;
      progressBar.style.width = percentage + "%";
     
  }

  }

  var editbtn = document.createElement("img");
  tasks.appendChild(editbtn);
  editbtn.src = "./img/edit.png"
  editbtn.classList.add("edit-btn")
  editbtn.onclick = function() {
    taskspara.style.textDecoration = "line-through"
    document.getElementById("Task").value = taskspara.innerText;
    editingTask = taskspara;
  }

  var deleteBtn = document.createElement("img");
  tasks.appendChild(deleteBtn);
  deleteBtn.src = "./img/delete.png"
  deleteBtn.classList.add("delete-btn")
  deleteBtn.onclick = function () {
    tasks.remove();
  }

  deleteBtn.onclick = function() {
    if (checkBox.innerHTML == "✔") {
    completedTask--;
   }
    totalTask--;
    updateProgress();
    tasks.remove();
  }


  function blackConfetti() {

    const count = 200,
    defaults = { origin: { y: .7 } };
  
  function fire(particleRatio, opts) {
    confetti(Object.assign({}, defaults, opts, { particleCount: Math.floor(count * particleRatio) }));
  }
  fire(.25, {
    spread: 26,
    startVelocity: 55
  });
  fire(.2, { spread: 60 });
  fire(.35, {
    spread: 100,
    decay: .91,
    scalar: .8
  });
  fire(.1, {
    spread: 120,
    startVelocity: 25,
    decay: .92,
    scalar: 1.2
  });
  fire(.1, {
    spread: 120,
    startVelocity: 45
  });
  

}


}

