const input = document.getElementById("input");
const display = document.getElementById("display");

function appendToDisplay(inKey){
    input.value += inKey;
}

function clearAll(){
    display.value = "";
    input.value = "";
}

function calculate(){
    try{
            display.value = eval(input.value);
    }
    catch(error){
        display.value = "Error";
    }
}