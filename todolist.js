Notification.requestPermission();
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let update=document.getElementById("update")
let add=document.getElementById("add")
let edit=0;
let now = new Date();
function addTask() {
    let input = document.getElementById("taskInput");//get input value
    let task = input.value;

    if (task === "") return;
    if(edit!==0){
   let t;
   let now = new Date();
   let day = now.getDate().toString().padStart(2, '0');
   let month = (now.getMonth() + 1).toString().padStart(2, '0');
   let year = now.getFullYear();

   formattedDate = day + "/" + month + "/" + year
   for( let i=0;i<tasks.length;i++){
      if(tasks[i].Id===edit){
         t=tasks[i];
         break;
      
      }
   }
   
   t.text=task;
  t.date=formattedDate;
      t.time=now.toLocaleTimeString();
      t.reminder=document.getElementById("reminderTime").value
      scheduleReminder(t);
      edit=0;
        update.style.display="none";
        add.style.display="inline";

 }
 else{
 let now = new Date();
   

let day = now.getDate().toString().padStart(2, '0');
let month = (now.getMonth() + 1).toString().padStart(2, '0');
let year = now.getFullYear();

let formattedDate = day + "/" + month + "/" + year;
let count=tasks.length+1;
let TaskObj = {
    Id: count,
    text: task,
    date: formattedDate,
    time: now.toLocaleTimeString(),
    reminder:document.getElementById("reminderTime").value
};
    tasks.push(TaskObj);
    scheduleReminder(TaskObj);
    
 }
    
    localStorage.setItem("tasks",JSON.stringify(tasks));
   displayTasks();
   input.value="";
}
function scheduleReminder(task) {
    let reminderTime = new Date(task.reminder).getTime();
    let delay = reminderTime - Date.now();

    if (delay > 0) {
        setTimeout(() => {
            if(Notification.permission === "granted"){
                new Notification("Reminder!", { 
                    body: task.text + " should be completed by now!" 
                });
            } else {
                alert("⏰ Reminder: " + task.text + " should be completed by now!");
            }
        }, delay);
    }
}
function displayTasks(){
   let taskList=document.getElementById("taskList");
   taskList.innerHTML="";
   tasks.forEach((TaskObj, index) => {

        let li = document.createElement("li");

        let taskSpan = document.createElement("span");
         taskSpan.className = "task-text";
        
        taskSpan.innerText = TaskObj.text;
        
         let timeSpan = document.createElement("span");
         timeSpan.className = "task-time";

        timeSpan.innerText = " (" + TaskObj.date + " " + TaskObj.time + ")";
        
         let actionsDiv = document.createElement("div");
        actionsDiv.className = "actions";
        let editBtn = document.createElement("button");
        editBtn.innerText = "Edit";
        if(TaskObj.reminder){
}

        editBtn.onclick = function () {
            add.style.display="none";
            update.style.display="inline";

            document.getElementById("taskInput").value = TaskObj.text;

            edit=TaskObj.Id;


             localStorage.setItem("tasks", JSON.stringify(tasks));

             displayTasks();
        };

let dlt = document.createElement("button");
        dlt.innerText = "Delete";

        dlt.onclick = function () {
            let dlt1=confirm("Do you want to delete it");
            if(dlt1){
            tasks.splice(index, 1);

            localStorage.setItem("tasks", JSON.stringify(tasks));

            displayTasks();
            }
        };
actionsDiv.appendChild(editBtn);
        actionsDiv.appendChild(dlt);


        // append all to li
        li.appendChild(taskSpan);
        li.appendChild(timeSpan);
        li.appendChild(actionsDiv);


        taskList.appendChild(li);

    });
}

displayTasks();
tasks.forEach(t => scheduleReminder(t));
