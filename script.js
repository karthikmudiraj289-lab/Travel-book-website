const modal = document.getElementById("weatherModal");
const result = document.getElementById("weatherResult");

function openWeather() {
  modal.style.display = "flex";
}

function closeWeather() {
  modal.style.display = "none";
}

function toggleTheme() {
  document.body.classList.toggle("light-mode");
}

document.getElementById("budget").addEventListener("input", function() {
  document.getElementById("budgetValue").textContent =
    "₹" + Number(this.value).toLocaleString("en-IN");
});

function calculateBudget() {
  const amount = Number(document.getElementById("budget").value);
  const type = document.getElementById("tripType").value;

  const estimated = type === "International"
    ? amount * 0.8
    : amount * 0.7;

  document.getElementById("budgetResult").textContent =
    "Estimated spending: ₹" +
    estimated.toLocaleString("en-IN");
}

// WEATHER CITY SEARCH
async function getCityWeather() {
  const city = document.getElementById("cityInput").value.trim();

  if (!city) {
    result.textContent = "Please enter a city name.";
    return;
  }

  result.textContent = "Searching city...";

  try {
    const response = await fetch(
      "https://geocoding-api.open-meteo.com/v1/search?name=" +
      encodeURIComponent(city) + "&count=1&language=en&format=json"
    );

    if (!response.ok) throw new Error("City search failed.");

    const data = await response.json();

    if (!data.results || !data.results.length) {
      throw new Error("City not found. Try another city.");
    }

    const place = data.results[0];

    await showWeather(
      place.latitude,
      place.longitude,
      place.name + (place.country ? ", " + place.country : "")
    );

  } catch (error) {
    result.textContent = error.message;
  }
}

// CURRENT LOCATION
function getCurrentWeather() {
  if (!navigator.geolocation) {
    result.textContent = "Location is not supported by your browser.";
    return;
  }

  result.textContent = "Detecting your location...";

  navigator.geolocation.getCurrentPosition(
    async function(position) {
      await showWeather(
        position.coords.latitude,
        position.coords.longitude,
        "Your Current Location"
      );
    },
    function(error) {
      if (error.code === 1) {
        result.textContent =
          "Location permission denied. Allow location access in browser settings.";
      } else if (error.code === 2) {
        result.textContent = "Location unavailable. Try again.";
      } else {
        result.textContent = "Location request timed out. Try again.";
      }
    },
    {
      enableHighAccuracy: true,
      timeout: 20000,
      maximumAge: 0
    }
  );
}

// WEATHER DATA
async function showWeather(lat, lon, city) {
  result.textContent = "Loading live weather...";

  try {
    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m&timezone=auto`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Weather service unavailable.");
    }

    const data = await response.json();
    const w = data.current;

    const conditions = {
      0: "Clear Sky ☀️",
      1: "Mainly Clear 🌤️",
      2: "Partly Cloudy ⛅",
      3: "Cloudy ☁️",
      45: "Foggy 🌫️",
      48: "Foggy 🌫️",
      51: "Light Drizzle 🌦️",
      53: "Drizzle 🌧️",
      55: "Heavy Drizzle 🌧️",
      61: "Light Rain 🌧️",
      63: "Moderate Rain 🌧️",
      65: "Heavy Rain 🌧️",
      71: "Light Snow ❄️",
      73: "Snow ❄️",
      75: "Heavy Snow ❄️",
      80: "Rain Showers 🌦️",
      81: "Rain Showers 🌧️",
      82: "Heavy Showers 🌧️",
      95: "Thunderstorm ⛈️",
      96: "Thunderstorm ⛈️",
      99: "Heavy Thunderstorm ⛈️"
    };

    const condition =
      conditions[w.weather_code] || "Weather information";

    result.innerHTML = `
      <h3>📍 ${city}</h3>
      <h1>${Math.round(w.temperature_2m)}°C</h1>
      <h3>${condition}</h3>
      <p>🌡️ Feels Like: ${w.apparent_temperature}°C</p>
      <p>💧 Humidity: ${w.relative_humidity_2m}%</p>
      <p>💨 Wind: ${w.wind_speed_10m} km/h</p>
      <p>🌧️ Rain: ${w.precipitation} mm</p>
      <small>Updated: ${w.time.replace("T", " ")}</small>
    `;

  } catch (error) {
    result.textContent = error.message;
  }
}

// ENTER KEY SEARCH
document.getElementById("cityInput").addEventListener(
  "keydown",
  function(event) {
    if (event.key === "Enter") getCityWeather();
  }
);

// CLOSE WEATHER WHEN CLICKING OUTSIDE
modal.addEventListener("click", function(event) {
  if (event.target === modal) closeWeather();
});

document.addEventListener("keydown", function(event) {
  if (event.key === "Escape") closeWeather();
});
