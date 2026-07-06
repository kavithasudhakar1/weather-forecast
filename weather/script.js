const API_KEY = "af730bed3bda0b0bd41b8478656ff156"; // Replace with your OpenWeatherMap API key

function getWeatherIcon(condition) {
  const c = condition.toLowerCase();
  if (c.includes("clear")) return "☀️";
  if (c.includes("cloud")) return "☁️";
  if (c.includes("rain")) return "🌧️";
  if (c.includes("drizzle")) return "🌦️";
  if (c.includes("thunder")) return "⛈️";
  if (c.includes("snow")) return "❄️";
  if (c.includes("mist") || c.includes("fog") || c.includes("haze")) return "🌫️";
  return "🌡️";
}

async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  const resultDiv = document.getElementById("result");

  if (!city) {
    resultDiv.innerHTML = `<p class="error">Please enter a city name!</p>`;
    return;
  }

  resultDiv.innerHTML = `<p>Loading...</p>`;

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod != 200) {
      resultDiv.innerHTML = `<p class="error">City not found. Try again!</p>`;
      return;
    }

    const icon = getWeatherIcon(data.weather[0].description);

    resultDiv.innerHTML = `
      <div class="weather-icon">${icon}</div>
      <div class="city-name">${data.name}, ${data.sys.country}</div>
      <div class="temperature">${Math.round(data.main.temp)}°C</div>
      <div class="description">${data.weather[0].description}</div>
      <div class="details">
        <div>💧 Humidity <span>${data.main.humidity}%</span></div>
        <div>💨 Wind <span>${data.wind.speed} m/s</span></div>
        <div>🌡️ Feels Like <span>${Math.round(data.main.feels_like)}°C</span></div>
      </div>
    `;
  } catch (error) {
    resultDiv.innerHTML = `<p class="error">Something went wrong. Check your API key!</p>`;
  }
}

// Allow pressing Enter to search
document.getElementById("cityInput").addEventListener("keypress", function (e) {
  if (e.key === "Enter") getWeather();
});
