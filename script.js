const weatherButton = document.getElementById("weatherSearch");

weatherButton.addEventListener("click", getWeather);

document.getElementById("cityInput")
  .addEventListener("keydown", event => {
    if (event.key === "Enter") getWeather();
  });

async function getWeather() {

  const city = document.getElementById("cityInput")
    .value.trim();

  const status = document.getElementById("weatherStatus");
  const result = document.getElementById("weatherResult");

  if (!city) {
    status.textContent = "Please enter a city name.";
    return;
  }

  weatherButton.disabled = true;
  weatherButton.textContent = "Loading...";
  status.textContent = "Getting live weather...";
  result.hidden = true;

  try {

    // Step 1: Find city coordinates
    const geoURL =
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

    const geoResponse = await fetch(geoURL);

    if (!geoResponse.ok) throw new Error("Location service error");

    const geoData = await geoResponse.json();

    if (!geoData.results || geoData.results.length === 0) {
      throw new Error("City not found. Try another city.");
    }

    const place = geoData.results[0];

    // Step 2: Get current weather
    const weatherURL =
      `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto`;

    const weatherResponse = await fetch(weatherURL);

    if (!weatherResponse.ok) throw new Error("Weather service error");

    const weatherData = await weatherResponse.json();

    const current = weatherData.current;

    // Step 3: Weather description
    const weatherTypes = {
      0: ["☀️", "Clear Sky"],
      1: ["🌤️", "Mainly Clear"],
      2: ["⛅", "Partly Cloudy"],
      3: ["☁️", "Overcast"],
      45: ["🌫️", "Foggy"],
      48: ["🌫️", "Foggy"],
      51: ["🌦️", "Light Drizzle"],
      53: ["🌦️", "Drizzle"],
      55: ["🌧️", "Heavy Drizzle"],
      61: ["🌧️", "Light Rain"],
      63: ["🌧️", "Rain"],
      65: ["🌧️", "Heavy Rain"],
      71: ["🌨️", "Snow"],
      80: ["🌦️", "Rain Showers"],
      81: ["🌧️", "Rain Showers"],
      82: ["⛈️", "Heavy Rain Showers"],
      95: ["⛈️", "Thunderstorm"],
      96: ["⛈️", "Thunderstorm"],
      99: ["⛈️", "Thunderstorm"]
    };

    const info = weatherTypes[current.weather_code]
      || ["🌍", "Weather information"];

    // Step 4: Display results
    document.getElementById("weatherCity").textContent =
      place.name + ", " + (place.country || "");

    document.getElementById("weatherIcon").textContent =
      info[0];

    document.getElementById("temperature").textContent =
      Math.round(current.temperature_2m) + "°C";

    document.getElementById("weatherDescription").textContent =
      info[1];

    document.getElementById("humidity").textContent =
      current.relative_humidity_2m + "%";

    document.getElementById("wind").textContent =
      current.wind_speed_10m + " km/h";

    document.getElementById("feelsLike").textContent =
      Math.round(current.apparent_temperature) + "°C";

    result.hidden = false;
    status.textContent = "Latest available weather conditions";

  } catch (error) {

    status.textContent = error.message;
    result.hidden = true;

  } finally {

    weatherButton.disabled = false;
    weatherButton.textContent = "Search";

  }
}
