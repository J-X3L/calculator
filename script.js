const display = document.getElementById('display');
let calcNow = false

function appendToDisplay(input){
    if(calcNow){
        display.value = ""
        calcNow = false
    }
    display.value += input;
    
}
function clearDisplay(){
    display.value = "";
    calcNow = false
}
function calculate(){
    try{
        display.value = eval(display.value);
    }catch(error){
        display.value="Error 🐟"
    }
    calcNow = true
    
}