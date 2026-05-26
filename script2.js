function appendValue(value){
    document.getElementById("display").value += value;
}

//Clear the display

function clearDisplay(){
    document.getElementById("display").value ="";
}

//Performs display

function calculate(){
    try{
        let result = eval(document.getElementById("display").value);
        document.getElementById("display").value = result;
    }
    catch{
        document.getElementById("display").value = "result";
    }
}