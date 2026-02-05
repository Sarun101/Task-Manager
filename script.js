const newbtn = document.getElementById("newtask");
const tasks = document.getElementById("task-container");
const task = document.getElementById("input");
const deletebtn = document.getElementById("delete")
const saveBtn = document.getElementById("save");

const taskdata = [];
let taskcount = 1;

newbtn.addEventListener("click",()=>{
    createTasks();
});

deletebtn.addEventListener("click",()=>{
    if(taskcount>1){
        taskcount--;
    }

    const alltasks = document.querySelectorAll(".inputwrapper");

    const lasttask = alltasks[alltasks.length-1];

    if(lasttask)
        lasttask.remove();
});

saveBtn.addEventListener("click",()=>{
    location.reload();
    saveData();
})

window.addEventListener("load",()=>{
    const savedtasks = JSON.parse(localStorage.getItem("notedata"));
    savedtasks.forEach(text => {createTasks(text)});
})

function saveData(){
    localStorage.setItem("notedata",JSON.stringify(taskdata));
}

function createTasks(value=""){
    taskcount++;

    const newInput = document.createElement('div');
    newInput.className = 'inputwrapper';
    
    

    const newinputnumber = document.createElement("span");
    newinputnumber.className = "number";
    newinputnumber.innerHTML = `${taskcount}. `;

    const newinputbox = document.createElement("input");


    newinputbox.className = "inputbox";
    newinputbox.type = "text";
    newinputbox.value = value;

    taskdata.push(value);
    const index = taskdata.length-1 
    newinputbox.addEventListener("input",()=>{
        taskdata[index]=newinputbox.value;
        saveData();
    });

    newInput.appendChild(newinputnumber);
    newInput.appendChild(newinputbox);
    tasks.appendChild(newInput);
     newinputbox.focus();
    }
