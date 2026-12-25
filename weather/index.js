const weatherForm = document.querySelector(".weather-form");
const cityInput = document.querySelector(".city-input");
const card = document.querySelector(".card");
const apiKey = "0462c986a80799faa158321d3963848b";

weatherForm.addEventListener("submit", async e => {

  e.preventDefault();

  const city = cityInput.value;

  if (city) {
    try {
      const weatherData = await getWeatherData(city);
      displayWeatherInfo(weatherData);
    }
    catch(error) {
      console.error(error);
      displayError(error);
    }
  } else {
    displayError("Please enter a valid city name");
  }

});

async function getWeatherData(city) {
  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;

  const responce = await fetch(apiUrl);

  if (!responce.ok) {
    throw new Error("Could not fetch weather data");
  } else {
    return await responce.json();
  }
};

function displayWeatherInfo(data) {
  const {name: city, 
         main: {temp, humidity}, 
         weather: [{description, id}]} = data;

  card.textContent = "";
  card.style.display = "flex";

  const cityDisplay = document.createElement("h1");
  const tempDisplay = document.createElement("p");
  const humidityDisplay = document.createElement("p");
  const descDisplay = document.createElement("p");
  const weatherEmoji = document.createElement("p");

  cityDisplay.textContent = city;
  tempDisplay.textContent = `${(temp - 273.15).toFixed(1)}°C` 
  humidityDisplay.textContent = `humidity: ${humidity}%`
  descDisplay.textContent = description;
  weatherEmoji.textContent = getWeatherEmoji(id);


  cityDisplay.classList.add("city-display");
  tempDisplay.classList.add("temp-display");
  humidityDisplay.classList.add("humidity-display");
  descDisplay.classList.add("desc-display");
  weatherEmoji.classList.add("weather-emoji");
  
  card.appendChild(cityDisplay);
  card.appendChild(tempDisplay);
  card.appendChild(humidityDisplay);
  card.appendChild(descDisplay);
  card.appendChild(weatherEmoji);
}

function getWeatherEmoji(weatherId) {
  switch(true) {
    case (weatherId >= 200 && weatherId < 300):
      return "⛈️"
    case (weatherId >= 300 && weatherId < 400):
      return "🌦️"
    case (weatherId >= 500 && weatherId < 600):
      return "🌧️"
    case (weatherId >= 600 && weatherId < 700):
      return "🌨️"
    case (weatherId >= 700 && weatherId < 800):
      return "🌫️"
    case (weatherId === 800):
      return "☀️"
    case (weatherId >= 801 && weatherId < 810):
      return "☁️"
    default:
      return "❔";
  }
}

function displayError(message) {
  const erorrDisplay = document.createElement("p");
  erorrDisplay.textContent = message;
  erorrDisplay.classList.add("error-display");

  card.textContent = "";
  card.style.display = "flex";
  card.appendChild(erorrDisplay);
}