let errorState = false;
let display = document.getElementById('display');
let firstNumber = "";
let operator = "";
let secondNumber = "";

function appendNumber(number){
    if(errorState) clearDisplay();
    display.value += number;
}

function setOperator(op){
    if(errorState) return;
    if(firstNumber !== "" && display.value !== ""){
        calculate();
    }
    firstNumber = display.value;
    operator = op;
    display.value = "";
}

function calculate(){
    secondNumber = display.value;
    let result;
    if(operator === "+"){
        result = Number(firstNumber) + Number(secondNumber);
    }
    else if (operator === "-") {
        result = Number(firstNumber) - Number(secondNumber);
    } 
    else if (operator === "*") {
        result = Number(firstNumber) * Number(secondNumber);
    }
    else if (operator === "/") {
        if(Number(secondNumber) === 0){
            display.value = "Greska! Nije moguce dijeljenje se 0!";
            errorState = true;
            return;
        }
        result = Number(firstNumber) / Number(secondNumber);
    }
    display.value = result;
    firstNumber = result;
    operator = "";
}

function clearDisplay(){
    display.value = "";
    firstNumber = "";
    secondNumber = "";
    operator = "";
    errorState = false;
}

function appendDecimal(){
    if(errorState) return;
    if(!display.value.includes(".")){
        display.value += "."
    }
}