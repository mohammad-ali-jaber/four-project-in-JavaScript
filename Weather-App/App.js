const cityInput = document.getElementById("cityInput");
const getWeatherBtn = document.getElementById("getWeatherBtn");
const weatherResult = document.getElementById("weatherResult");

const API_KEY = "f712befeae9e54e26e3834ea87c22cdb";

getWeatherBtn.onclick = async function() {
  const city = cityInput.value.trim();
  if (city === "") return;

  weatherResult.innerHTML = "Loading...";

  try {
    const data = await fetchWeather(city);
    displayWeather(data);
  } catch (error) {
    weatherResult.innerHTML = "City not found or API error!";
  }
};

async function fetchWeather(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
  const response = await fetch(url);
  if (!response.ok) throw new Error("Network response was not ok");
  const data = await response.json();
  return data;
}

function displayWeather(data) {
  const temperature = data.main.temp;
  const description = data.weather[0].description;
  const humidity = data.main.humidity;

  weatherResult.innerHTML = `
    <div class="card shadow p-3 bg-light text-center">
      <h4 class="card-title mb-3 p-2 border border-4 rounded-pill">Weather in ${data.name}</h4>
      <p class="mb-3 border border-4 p-2 rounded-pill"><strong>Temperature:</strong> ${temperature}°C</p>
      <p class="mb-3 border border-4 p-2 rounded-pill "><strong>Weather:</strong> ${description}</p>
      <p class="mb-0 border border-4 p-2 rounded-pill "><strong>Humidity:</strong> ${humidity}%</p>
    </div>
  `;
}
