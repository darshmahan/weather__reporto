const form = document.getElementById("weather-form");
const cityInput = document.getElementById("city-input");
const resultDiv = document.getElementById("result");

form.addEventListener("submit", async (e) => {
  e.preventDefault(); // Stop the browser from reloading the page
  const city = cityInput.value.trim();
  if (!city) return;

  resultDiv.classList.remove("hidden");
  resultDiv.innerHTML = `<p>Fetching weather for ${city}...</p>`;

  try {
    // 1. Convert city name to latitude & longitude
    const geoRes = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
    );
    const geoData = await geoRes.json();

    if (!geoData.results || geoData.results.length === 0) {
      resultDiv.innerHTML = `<p>City not found. Try another name.</p>`;
      return;
    }

    const { name, country, latitude, longitude } = geoData.results[0];

    // 2. Fetch current weather using those coordinates
    const weatherRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`
    );
    const weatherData = await weatherRes.json();
    const current = weatherData.current;

    // 3. Render the JSON values into HTML
    resultDiv.innerHTML = `
      <h2>${name}, ${country}</h2>
      <div class="temp">${current.temperature_2m}°C</div>
      <p>Humidity: <strong>${current.relative_humidity_2m}%</strong></p>
      <p>Wind Speed: <strong>${current.wind_speed_10m} km/h</strong></p>
    `;
  } catch (error) {
    resultDiv.innerHTML = `<p>Network error while fetching data.</p>`;
    console.error(error);
  }
});
const themeSwitch = document.getElementById("themeSwitch");

if (themeSwitch) {
  themeSwitch.addEventListener("change", () => {
    document.body.classList.toggle("day-mode", themeSwitch.checked);
  });
}