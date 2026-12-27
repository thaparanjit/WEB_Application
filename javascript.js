const myName="Ranjit";
console.log("Hello,"+ myName);

function sum(a,b){
    return (a+b);
}

console.log(sum(16,9));

for(let i=1;i<=5;i++){
    console.log(i);
}

const skill=["HTML","CSS","JAVASCRIPT"];
skill.forEach(function(skill){
    console.log(skill);
});
let marks=50;

if(marks>=40){
    console.log("Pass");
}
else{
    console.log("Fail");
    
}
