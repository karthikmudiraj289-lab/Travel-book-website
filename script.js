const API = "https://restcountries.com/v3.1";

// Mobile navigation
document.getElementById("menuBtn").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("active");
});

document.getElementById("year").textContent = new Date().getFullYear();

// COUNTRY EXPLORER
const countryGrid = document.getElementById("countryGrid");
let allCountries = [];

async function loadCountries() {
  try {
    countryGrid.innerHTML = "<p>Loading countries...</p>";

    const response = await fetch(
      `${API}/all?fields=name,capital,flags,region,population,currencies,cca2`
    );

    if (!response.ok) throw new Error("Country service unavailable");

    allCountries = await response.json();
    allCountries.sort((a, b) =>
      a.name.common.localeCompare(b.name.common)
    );

    displayCountries(allCountries);
  } catch (error) {
    countryGrid.innerHTML = "<p>Could not load countries. Please try again.</p>";
  }
}

function displayCountries(countries) {
  countryGrid.innerHTML = "";

  if (!countries.length) {
    countryGrid.innerHTML = "<p>No countries found.</p>";
    return;
  }

  countries.forEach(country => {
    const capital = country.capital?.[0] || "Not available";
    const currency = country.currencies
      ? Object.values(country.currencies).map(c => c.name).join(", ")
      : "Not available";

    const card = document.createElement("article");
    card.className = "country-card";

    const img = document.createElement("img");
    img.src = country.flags.png;
    img.alt = country.name.common;
    img.loading = "lazy";

    const info = document.createElement("div");
    info.className = "country-info";

    const title = document.createElement("h3");
    title.textContent = country.name.common;

    const details = document.createElement("p");
    details.textContent =
      `Capital: ${capital} | Region: ${country.region}`;

    const money = document.createElement("p");
    money.textContent = `Currency: ${currency}`;

    const button = document.createElement("button");
    button.textContent = "Explore on Map";

    button.addEventListener("click", () => {
      if (capital !== "Not available") {
        document.getElementById("placeSearch").value =
          `${capital}, ${country.name.common}`;
        findPlace();
      }
    });

    info.append(title, details, money, button);
    card.append(img, info);
    countryGrid.appendChild(card);
  });
}

// Country search
function searchCountries() {
  const query = document.getElementById("countrySearch")
    .value.toLowerCase().trim();

  const filtered = allCountries.filter(country =>
    country.name.common.toLowerCase().includes(query) ||
    (country.region || "").toLowerCase().includes(query)
  );

  displayCountries(filtered);
}

document.getElementById("searchBtn")
  .addEventListener("click", searchCountries);

document.getElementById("countrySearch")
  .addEventListener("input", searchCountries);

// WORLD MAP - LEAFLET + OPENSTREETMAP
const map = L.map("map").setView([20, 0], 2);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

let selectedMarker = null;
let selectedLocation = null;
let nearbyMarkers = [];

function showLocation(lat, lon, name) {
  selectedLocation = { lat, lon, name };

  if (selectedMarker) map.removeLayer(selectedMarker);

  selectedMarker = L.marker([lat, lon])
    .addTo(map)
    .bindPopup(`<b>${escapeHTML(name)}</b>`)
    .openPopup();

  map.setView([lat, lon], 12);

  document.getElementById("mapStatus").textContent =
    `Selected location: ${name}`;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

// Click map to select a location
map.on("click", event => {
  const { lat, lng } = event.latlng;
  showLocation(lat, lng, "Selected map location");
});

// Search city or country using Nominatim
async function findPlace() {
  const query = document.getElementById("placeSearch").value.trim();

  if (!query) {
    alert("Please enter a city or country.");
    return;
  }

  const status = document.getElementById("mapStatus");
  status.textContent = "Searching location...";

  try {
    const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&q=${encodeURIComponent(query)}`;
    const response = await fetch(url, {
      headers: { "Accept": "application/json" }
    });

    if (!response.ok) throw new Error("Search unavailable");

    const results = await response.json();

    if (!results.length) {
      status.textContent = "Location not found.";
      return;
    }

    const place = results[0];
    showLocation(
      Number(place.lat),
      Number(place.lon),
      place.display_name
    );
  } catch (error) {
    status.textContent = "Could not search location. Try again.";
  }
}

document.getElementById("placeSearchBtn")
  .addEventListener("click", findPlace);

document.getElementById("placeSearch")
  .addEventListener("keydown", event => {
    if (event.key === "Enter") findPlace();
  });

// NEARBY HOTELS AND RESTAURANTS
async function loadNearbyPlaces() {
  if (!selectedLocation) {
    alert("First select a location on the map.");
    return;
  }

  const resultsBox = document.getElementById("nearbyResults");
  const status = document.getElementById("mapStatus");

  resultsBox.innerHTML = "";
  status.textContent = "Finding nearby hotels and restaurants...";

  const { lat, lon } = selectedLocation;

  const query = `
    [out:json][timeout:25];
    (
      node(around:5000,${lat},${lon})["tourism"="hotel"];
      way(around:5000,${lat},${lon})["tourism"="hotel"];
      node(around:5000,${lat},${lon})["amenity"="restaurant"];
      way(around:5000,${lat},${lon})["amenity"="restaurant"];
      node(around:5000,${lat},${lon})["amenity"="cafe"];
      way(around:5000,${lat},${lon})["amenity"="cafe"];
    );
    out center tags;
  `;

  try {
    const response = await fetch(
      "https://overpass-api.de/api/interpreter",
      {
        method: "POST",
        body: "data=" + encodeURIComponent(query)
      }
    );

    if (!response.ok) throw new Error("Nearby search unavailable");

    const data = await response.json();

    nearbyMarkers.forEach(marker => map.removeLayer(marker));
    nearbyMarkers = [];

    resultsBox.innerHTML = "";

    if (!data.elements.length) {
      resultsBox.textContent =
        "No mapped hotels or restaurants found nearby.";
      status.textContent = "Try another location.";
      return;
    }

    data.elements.slice(0, 30).forEach(place => {
      const tags = place.tags || {};
      const name = tags.name || "Unnamed place";
      const type = tags.tourism === "hotel"
        ? "Hotel"
        : tags.amenity === "cafe" ? "Cafe" : "Restaurant";

      const latitude = place.lat ?? place.center?.lat;
      const longitude = place.lon ?? place.center?.lon;

      if (latitude == null || longitude == null) return;

      const marker = L.marker([latitude, longitude])
        .addTo(map)
        .bindPopup(
          `<b>${escapeHTML(name)}</b><br>${escapeHTML(type)}`
        );

      nearbyMarkers.push(marker);

      const card = document.createElement("article");
      card.className = "nearby-card";

      const heading = document.createElement("h3");
      heading.textContent = name;

      const description = document.createElement("p");
      description.textContent = type;

      const button = document.createElement("button");
      button.className = "country-info";
      button.textContent = "Show on map";
      button.addEventListener("click", () => {
        map.setView([latitude, longitude], 17);
        marker.openPopup();
      });

      card.append(heading, description, button);
      resultsBox.appendChild(card);
    });

    status.textContent =
      `Found ${resultsBox.children.length} mapped places.`;
  } catch (error) {
    status.textContent =
      "Nearby search failed. Please try again later.";
  }
}

document.getElementById("nearbyBtn")
  .addEventListener("click", loadNearbyPlaces);

// PACKAGE SELECTION
document.querySelectorAll(".book-package").forEach(button => {
  button.addEventListener("click", () => {
    const name = button.dataset.name;

    document.getElementById("tripDestination").value = name;
    document.getElementById("planner").scrollIntoView({
      behavior: "smooth"
    });
  });
});

// TRIP BUDGET CALCULATOR + LOCAL STORAGE
const tripForm = document.getElementById("tripForm");
const budgetResult = document.getElementById("budgetResult");

function getTrips() {
  try {
    return JSON.parse(localStorage.getItem("karthikTrips")) || [];
  } catch {
    return [];
  }
}

tripForm.addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("travelerName").value.trim();
  const destination = document.getElementById("tripDestination").value.trim();
  const date = document.getElementById("tripDate").value;

  const people = Number(document.getElementById("travelers").value);
  const hotel = Number(document.getElementById("hotelCost").value);
  const food = Number(document.getElementById("foodCost").value);
  const travel = Number(document.getElementById("travelCost").value);

  if (!name || !destination || !date ||
      people < 1 || hotel < 0 || food < 0 || travel < 0) {
    alert("Please enter valid trip details.");
    return;
  }

  const total = (hotel + food + travel) * people;

  const trip = {
    id: Date.now(),
    name,
    destination,
    date,
    people,
    total
  };

  const trips = getTrips();
  trips.push(trip);

  try {
    localStorage.setItem("karthikTrips", JSON.stringify(trips));
  } catch {
    alert("Could not save trip in this browser.");
    return;
  }

  budgetResult.textContent =
    `Estimated budget: ₹${total.toLocaleString("en-IN")} for ${people} traveler(s).`;

  displayTrips();
  tripForm.reset();
});

function displayTrips() {
  const box = document.getElementById("savedTrips");
  const trips = getTrips();

  box.innerHTML = "";

  if (!trips.length) {
    box.textContent = "No saved trips yet.";
    return;
  }

  trips.forEach(trip => {
    const card = document.createElement("article");
    card.className = "trip-card";

    const title = document.createElement("h3");
    title.textContent = trip.destination;

    const detail = document.createElement("p");
    detail.textContent =
      `${trip.name} · ${trip.date} · ${trip.people} traveler(s)`;

    const price = document.createElement("strong");
    price.textContent =
      `Estimated total: ₹${trip.total.toLocaleString("en-IN")}`;

    card.append(title, detail, price);
    box.appendChild(card);
  });
}

document.getElementById("clearTrips").addEventListener("click", () => {
  if (confirm("Delete all saved trips?")) {
    localStorage.removeItem("karthikTrips");
    displayTrips();
    budgetResult.textContent = "";
  }
});

document.getElementById("tripDate").min =
  new Date().toISOString().split("T")[0];

// Start website
loadCountries();
displayTrips();
