const themeBtn=document.getElementById("theme-btn");
themeBtn.addEventListener("click",function(){
    const isDark=document.body.classList.toggle("dark");
    if(isDark){
        themeBtn.textContent="Light Mode";
    }
    else{
        themeBtn.textContent="Dark Mode";
    }
});

const skillList= document.getElementById("skill-list");
const inputField= document.getElementById("skill-input");
const addBtn=document.getElementById("add-skill");

addBtn.addEventListener("click",function(){
    const text=inputField.value;
    if(text){
        const item =document.createElement("li");
        item.textContent=text;
        skillList.appendChild(item);
        inputField.value = "";
    }

})