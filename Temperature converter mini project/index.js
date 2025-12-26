const textBox = document.getElementById("textBox");
const toFahrenheit = document.getElementById("toFahrenheit");
const toCelsius = document.getElementById("toCelsius");
const result = document.getElementById("result");
let temp;


function convert(){
    
    if(toFahrenheit.checked){
        temp = Number(textBox.value);   
        temp = (temp * 9/5) + 32;
        result.textContent = `Temperature in Fahrenheit is ${temp}°F`;
    }
    else if(toCelsius.checked){
        temp = Number(textBox.value);
        temp = (temp - 32) * (5/9);
        result.textContent =`Temperatur in Celcius is ${temp}°C`
    }
    else{
        result.textContent = "Select a unit";
    }
}