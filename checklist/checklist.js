const highLightBtn=document.getElementById("highlight-btn");
const taskList=document.getElementById("task-list")
highLightBtn.addEventListener("click",function(){
    taskList.classList.toggle("highlight");

});

const taskInput=document.getElementById("task-input");
const addBtn=document.getElementById("add-task");
const countText=document.getElementById("count");
let count=3;

addBtn.addEventListener("click",function(){
    const txt=taskInput.value;
    if(txt){
        const item =document.createElement("li");
        item.textContent=txt;
        taskList.appendChild(item);
        taskInput.value = "";
        count=count+1;
        countText.textContent=count;

    }

});

