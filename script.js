// Lets add the weather
navigator.geolocation.getCurrentPosition(success, error);

function success(position){
  const lat = position.coords.latitude;
  const lon = position.coords.longitude;
  getWeather(lat,lon)
}

function error(){
  console.log("Location access denied..!!!!")

}

async function getWeather(lat, lon){
const apikey = "467b622077c73db64d3ffb53c72cf0eb";
const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apikey}&units=metric`; 


try{

  const response = await fetch(url);
  const data = await response.json();
  document.getElementById("display_weather").innerText = `🏠${data.name},🌡️${data.main.temp + "°C"}, ⛅${data.weather[0].description}`
    console.log("📍 Location:", data.name);
    console.log("🌡️ Temp:", data.main.temp + "°C");
    console.log("🌥️ Weather:", data.weather[0].description);
}
catch(error){
  console.log("Fetch error:", error)
}
}







// ..........................................................

// take all buttons and display area
const buttons = document.querySelectorAll("button");
const display = document.getElementById("calcDisplay");

let currentInput = "";
let operator = ""; 
let firstOperand = null; 

// Loop through all buttons and add event listeners
buttons.forEach(button => {
  button.addEventListener("click", () => {
    const buttonValue = button.textContent;

    // If the button is a number or dot (.)
    if (buttonValue >= '0' && buttonValue <= '9' || buttonValue === '.') {
      currentInput += buttonValue;  
      display.value = currentInput; 
    }

    // If the button is an operator (+, -, *, /)
    else if (button.classList.contains("operator")) {
      if (firstOperand === null) {
        firstOperand = parseFloat(currentInput);
        currentInput = ""; 
      }
      operator = buttonValue; // Store the operator
    }

    
    else if (button.classList.contains("equal")) {
      if (firstOperand !== null && currentInput !== "") {
  
        const secondOperand = parseFloat(currentInput);

        let result = 0;
        switch (operator) {
          case "+":
            result = firstOperand + secondOperand;
            break;
          case "-":
            result = firstOperand - secondOperand;
            break;
          case "*":
            result = firstOperand * secondOperand;
            break;
          case "/":
            if (secondOperand === 0) {
              result = "Error"; 
            } else {
              result = firstOperand / secondOperand;
            }
            break;
          default:
            result = secondOperand; 
        }

        display.value = result; 
        firstOperand = result; 
        currentInput = "";
      }
    }

    else if (buttonValue === "C") {
      firstOperand = null;
      currentInput = "";
      operator = "";
      display.value = ""; // Clear the display
    }
  });
});