import * as THREE from
  "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

// 3D Earth
const globe = document.getElementById("globe");

if (globe) {
  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    45,
    globe.clientWidth / globe.clientHeight,
    0.1,
    100
  );
  camera.position.z = 3;

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true
  });

  renderer.setSize(globe.clientWidth, globe.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  globe.appendChild(renderer.domElement);

  const geometry = new THREE.SphereGeometry(1, 64, 64);

  const texture = new THREE.TextureLoader().load(
    "https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg"
  );

  const material = new THREE.MeshStandardMaterial({
    map: texture
  });

  const earth = new THREE.Mesh(geometry, material);
  scene.add(earth);

  const light = new THREE.DirectionalLight(0xffffff, 3);
  light.position.set(3, 2, 3);
  scene.add(light);

  scene.add(new THREE.AmbientLight(0xffffff, 0.5));

  function animate() {
    requestAnimationFrame(animate);
    earth.rotation.y += 0.002;
    renderer.render(scene, camera);
  }

  animate();

  window.addEventListener("resize", () => {
    const width = globe.clientWidth;
    const height = globe.clientHeight;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  });
}

// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", () => {
  menu.classList.toggle("active");
});

// Booking demo
const form = document.getElementById("bookingForm");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const destination =
    document.getElementById("destination").value;

  document.getElementById("message").textContent =
    `Thank you ${name}! Your ${destination} trip request is received.`;

  form.reset();
});

// Date restriction
document.getElementById("date").min =
  new Date().toISOString().split("T")[0];

// Footer year
document.getElementById("year").textContent =
  new Date().getFullYear();
