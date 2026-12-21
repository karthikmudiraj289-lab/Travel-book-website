<section id="weather">
  <h2>Weather Forecast</h2>

  <input
    type="text"
    id="cityInput"
    placeholder="Enter city name"
  />

  <button onclick="getCityWeather()">
    Search City
  </button>

  <button onclick="getCurrentWeather()">
    📍 Current Location
  </button>

  <div id="weatherResult">
    Weather details will appear here.
  </div>
</section>
