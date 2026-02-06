

let output = document.getElementById("result");

function addition(){
let num1 = Number(document.getElementById("inum1").value);
let num2 = Number(document.getElementById("inum2").value);
    let btnText = event.target.innerText;
    let result = num1 + num2;
    output.innerText = btnText + " of (" + num1 + " + " + num2 + ") = " + result; 
}
function subtraction(){
    let num1 = Number(document.getElementById("inum1").value);
    let num2 = Number(document.getElementById("inum2").value);
    let btnText = event.target.innerText;
    let result = num1 - num2;
    output.innerText = btnText + " of (" + num1 + " - " + num2 + ") = " + result; 
}
function division(){
    let num1 = Number(document.getElementById("inum1").value);
    let num2 = Number(document.getElementById("inum2").value);   
    let btnText = event.target.innerText;
    let result = num1 / num2;
    output.innerText = btnText + " of (" + num1 + " / " + num2 + ") = " + result; 
}
function multiplication(){
    let num1 = Number(document.getElementById("inum1").value);
    let num2 = Number(document.getElementById("inum2").value);    
    let btnText = event.target.innerText;
    let result = num1 * num2;
    output.innerText = btnText + " of (" + num1 + " x " + num2 + ") = " + result; 
}
function remainder(){
    let num1 = Number(document.getElementById("inum1").value);
    let num2 = Number(document.getElementById("inum2").value);    
    let btnText = event.target.innerText;
    let result = num1 % num2;
    output.innerText = btnText + " of (" + num1 + " % " + num2 + ") = " + result; 
}


