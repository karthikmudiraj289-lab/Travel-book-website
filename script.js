* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html { scroll-behavior: smooth; }

body {
  font-family: Arial, sans-serif;
  background: #071426;
  color: white;
}

.navbar {
  min-height: 75px;
  padding: 15px 6%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #091a30;
  position: sticky;
  top: 0;
  z-index: 1000;
}

.logo {
  color: #38d9ff;
  text-decoration: none;
  font-weight: bold;
  font-size: 21px;
}

nav {
  display: flex;
  gap: 25px;
}

nav a {
  color: white;
  text-decoration: none;
  font-size: 14px;
}

nav a:hover { color: #38d9ff; }

.menu-btn {
  display: none;
  background: none;
  color: white;
  border: 0;
  font-size: 25px;
}

.hero {
  min-height: 570px;
  padding: 80px 8%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: radial-gradient(circle at 75% 45%, #145080, #071426 60%);
}

.hero-content { max-width: 620px; }

.eyebrow, .section-heading span {
  color: #38d9ff;
  letter-spacing: 3px;
  font-size: 12px;
  font-weight: bold;
}

.hero h1 {
  font-size: clamp(42px, 6vw, 72px);
  line-height: 1.1;
  margin: 22px 0;
}

.hero h1 span { color: #38d9ff; }

.hero p {
  color: #bdccdc;
  line-height: 1.8;
  margin-bottom: 30px;
}

.hero-globe {
  font-size: clamp(130px, 25vw, 280px);
  animation: float 5s ease-in-out infinite;
  filter: drop-shadow(0 0 40px #1584be);
}

@keyframes float {
  50% { transform: translateY(-20px) rotate(8deg); }
}

.primary-btn, .search-bar button,
.map-tools button, .book-package {
  display: inline-block;
  border: 0;
  border-radius: 8px;
  padding: 14px 22px;
  background: #22c4e8;
  color: #061426;
  font-weight: bold;
  cursor: pointer;
  text-decoration: none;
}

.primary-btn:hover, button:hover {
  filter: brightness(1.15);
  transform: translateY(-2px);
}

.section {
  padding: 85px 7%;
}

.section-heading {
  text-align: center;
  margin-bottom: 35px;
}

.section-heading h2 {
  font-size: 36px;
  margin: 13px 0;
}

.section-heading p { color: #aebfd0; }

.search-bar, .map-tools {
  display: flex;
  justify-content: center;
  gap: 10px;
  max-width: 700px;
  margin: 25px auto 35px;
}

.search-bar input, .map-tools input {
  flex: 1;
  min-width: 0;
  padding: 15px;
  border: 1px solid #31516d;
  border-radius: 8px;
  background: #102941;
  color: white;
}

.country-grid, .package-grid, .nearby-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

.country-card, .package-card, .nearby-card {
  background: #102941;
  border: 1px solid #1c3b57;
  border-radius: 14px;
  overflow: hidden;
  transition: 0.3s;
}

.country-card:hover, .package-card:hover,
.nearby-card:hover {
  transform: translateY(-6px);
  border-color: #38d9ff;
}

.country-card img {
  width: 100%;
  height: 175px;
  object-fit: cover;
}

.country-info, .package-info { padding: 20px; }

.country-info h3, .package-info h3 { margin-bottom: 10px; }

.country-info p, .package-info p {
  color: #b5c5d5;
  line-height: 1.7;
  margin: 6px 0;
}

.country-info button {
  margin-top: 12px;
  background: #22c4e8;
  color: #061426;
  padding: 10px 15px;
  border: 0;
  border-radius: 6px;
  cursor: pointer;
}

#map {
  width: 100%;
  height: 480px;
  border-radius: 15px;
  border: 2px solid #24445f;
  z-index: 1;
}

#mapStatus {
  text-align: center;
  margin: 15px;
  color: #38d9ff;
}

.nearby-grid { grid-template-columns: repeat(3, 1fr); }

.nearby-card { padding: 18px; }

.nearby-card p {
  color: #bdccdc;
  margin-top: 8px;
  font-size: 14px;
}

.package-card img {
  width: 100%;
  height: 210px;
  object-fit: cover;
}

.package-info span {
  color: #38d9ff;
  font-size: 11px;
  letter-spacing: 2px;
}

.package-info h4 {
  color: #38d9ff;
  margin: 15px 0;
}

.trip-form {
  max-width: 750px;
  margin: auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
  background: #102941;
  padding: 28px;
  border-radius: 15px;
}

.trip-form label {
  display: grid;
  gap: 8px;
  color: #bdccdc;
}

.trip-form input {
  padding: 13px;
  background: #071426;
  color: white;
  border: 1px solid #31516d;
  border-radius: 7px;
  width: 100%;
}

.trip-form button { grid-column: 1 / -1; }

.budget-result {
  text-align: center;
  margin: 25px auto;
  color: #38d9ff;
  line-height: 2;
}

.saved-trips {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 15px;
}

.trip-card {
  background: #102941;
  padding: 20px;
  border-radius: 12px;
  line-height: 1.8;
}

.trip-card p { color: #bdccdc; }

.secondary-btn {
  display: block;
  margin: 25px auto;
  padding: 12px 20px;
  border-radius: 8px;
  border: 1px solid #38d9ff;
  background: transparent;
  color: white;
  cursor: pointer;
}

footer {
  text-align: center;
  padding: 40px;
  background: #030c18;
  color: #b5c5d5;
  line-height: 2;
}

footer h2 { color: #38d9ff; }

@media(max-width: 850px) {
  .menu-btn { display: block; }

  nav {
    display: none;
    position: absolute;
    top: 75px;
    right: 5%;
    background: #102941;
    padding: 22px;
    border-radius: 10px;
    flex-direction: column;
  }

  nav.active { display: flex; }

  .hero {
    flex-direction: column;
    text-align: center;
  }

  .hero-globe { margin-top: 30px; }

  .country-grid, .package-grid, .nearby-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media(max-width: 550px) {
  .section { padding: 60px 5%; }
  .country-grid, .package-grid, .nearby-grid,
  .saved-trips, .trip-form {
    grid-template-columns: 1fr;
  }

  .trip-form button { grid-column: auto; }

  .search-bar, .map-tools {
    flex-wrap: wrap;
  }

  .search-bar input, .map-tools input {
    flex-basis: 100%;
  }

  #map { height: 350px; }
}
