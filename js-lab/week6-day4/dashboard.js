const API_URL =
  "https://api.open-meteo.com/v1/forecast?latitude=-1.28&longitude=36.82&current=temperature_2m,relative_humidity_2m,wind_speed_10m";

const statusEl = document.getElementById("status");
const weatherContent = document.getElementById("weather-content");
const refreshBtn = document.getElementById("refresh-btn");

async function loadWeather() {
  statusEl.textContent = "Loading...";
  weatherContent.innerHTML = "";

  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`API returned ${response.status}`);
    }

    const data = await response.json();

    const current = data.current;
    const units = data.current_units;

    weatherContent.innerHTML = `
      <div class="temperature">
        ${current.temperature_2m}${units.temperature_2m}
      </div>

      <p class="location">Nairobi, Kenya</p>

      <div class="weather-details">
        <div class="detail">
          <span>Humidity</span>
          <strong>${current.relative_humidity_2m}${units.relative_humidity_2m}</strong>
        </div>

        <div class="detail">
          <span>Wind speed</span>
          <strong>${current.wind_speed_10m} ${units.wind_speed_10m}</strong>
        </div>

        <div class="detail">
          <span>Last updated</span>
          <strong>${current.time}</strong>
        </div>
      </div>
    `;

    statusEl.textContent = "Live data loaded";
  } catch (error) {
    statusEl.textContent = `Error: ${error.message}`;
    weatherContent.innerHTML = "";
    console.error("Weather loading failed:", error.message);
  }
}

refreshBtn.addEventListener("click", loadWeather);

loadWeather();