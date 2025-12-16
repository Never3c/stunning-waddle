/** @type {HTMLButtonElement | null} */
const button = /** @type {HTMLButtonElement | null} */ (document.getElementById("weatherBtn"));
/** @type {HTMLDivElement | null} */
const resultDiv = /** @type {HTMLDivElement | null} */ (document.getElementById("result"));

if (button) {
  button.addEventListener("click", getWeather);
} else {
  console.error("Element with id 'weatherBtn' not found.");
}

async function getWeather() {
  /** @type {HTMLInputElement | null} */
  const cityInput = /** @type {HTMLInputElement | null} */ (document.getElementById("city"));
  const city = cityInput?.value ?? "";

  if (!city) {
    if (resultDiv) {
      resultDiv.innerText = "Skriv in en stad.";
    }
    return;
  }

  try {
   
    const geoResponse = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
    );
    const geoData = await geoResponse.json();

    if (!geoData.results) {
      if (resultDiv) {
        resultDiv.innerText = "Staden hittades inte.";
      }
      return;
    }

    const { latitude, longitude, name } = geoData.results[0];

   
    const weatherResponse = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
    );
    const weatherData = await weatherResponse.json();

    if (!weatherData.current_weather) {
      if (resultDiv) {
        resultDiv.innerText = "Kunde inte hämta väderdata.";
      }
      return;
    }

    const temp = weatherData.current_weather.temperature;
    const wind = weatherData.current_weather.windspeed;

    if (resultDiv) {
      resultDiv.innerHTML = `
        <strong>${name}</strong><br>
        🌡 Temperatur: ${temp} °C<br>
        Vind: ${wind} m/s
      `;
    }

  } catch (error) {
    if (resultDiv) {
      resultDiv.innerText = "Ett fel inträffade.";
    }
    console.error(error);
  }
}