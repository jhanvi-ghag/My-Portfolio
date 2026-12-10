
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

// Jhanvi Ghag | Interactive 3D Portfolio

console.log("Welcome to Jhanvi Ghag's Portfolio!");

// Footer year
const year = document.querySelector("#current-year");

if (year) {
  year.textContent = new Date().getFullYear();
}

// Mobile navigation
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });
}

// Scroll reveal
const revealTargets = document.querySelectorAll(
  ".section-heading, .about-layout, .education-card, .skill-card, .project-card, .journey-layout, .contact-section"
);

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealTargets.forEach((element) => {
    element.classList.add("reveal");
    revealObserver.observe(element);
  });
} else {
  revealTargets.forEach((element) => element.classList.add("visible"));
}

// Interactive 3D hero scene
const canvas = document.querySelector("#three-canvas");

if (canvas) {
  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    38,
    canvas.clientWidth / canvas.clientHeight,
    0.1,
    100
  );

  camera.position.set(0, 0, 8);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true
  });

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  // Lighting
  const ambientLight = new THREE.AmbientLight(0xffffff, 1.8);
  scene.add(ambientLight);

  const softPinkLight = new THREE.PointLight(0xf2b9cb, 85, 15);
  softPinkLight.position.set(-3, 3, 4);
  scene.add(softPinkLight);

  const pearlLight = new THREE.PointLight(0xffffff, 65, 12);
  pearlLight.position.set(3, -2, 3);
  scene.add(pearlLight);

  const rimLight = new THREE.DirectionalLight(0xffffff, 2.5);
  rimLight.position.set(2, 4, 5);
  scene.add(rimLight);

  // Main sculpture group
  const sculpture = new THREE.Group();
  scene.add(sculpture);

  // Main floating glass sphere
  const glassGeometry = new THREE.SphereGeometry(1.05, 64, 64);

  const glassMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xf4dce5,
    metalness: 0.05,
    roughness: 0.08,
    transmission: 0.82,
    thickness: 1.3,
    ior: 1.35,
    transparent: true,
    opacity: 0.85,
    clearcoat: 1,
    clearcoatRoughness: 0.05
  });

  const glassSphere = new THREE.Mesh(glassGeometry, glassMaterial);
  glassSphere.position.set(0.35, 0.2, 0);
  sculpture.add(glassSphere);

  // Metallic central torus knot
  const knotGeometry = new THREE.TorusKnotGeometry(
    0.67,
    0.19,
    180,
    24,
    2,
    3
  );

  const chromeMaterial = new THREE.MeshStandardMaterial({
    color: 0xe8dce1,
    metalness: 0.88,
    roughness: 0.2
  });

  const chromeKnot = new THREE.Mesh(knotGeometry, chromeMaterial);
  chromeKnot.position.set(0.35, 0.2, 0.35);
  sculpture.add(chromeKnot);

  // Fine floating orbital rings
  const ringMaterial = new THREE.MeshStandardMaterial({
    color: 0xc99aa9,
    metalness: 0.8,
    roughness: 0.27
  });

  const ringOne = new THREE.Mesh(
    new THREE.TorusGeometry(1.65, 0.012, 12, 160),
    ringMaterial
  );
  ringOne.position.set(0.35, 0.2, -0.2);
  ringOne.rotation.set(1.05, 0.35, 0.3);
  sculpture.add(ringOne);

  const ringTwo = new THREE.Mesh(
    new THREE.TorusGeometry(1.85, 0.009, 12, 160),
    ringMaterial
  );
  ringTwo.position.set(0.35, 0.2, -0.3);
  ringTwo.rotation.set(0.45, 1.1, 0.8);
  sculpture.add(ringTwo);

  // Pearl-like floating spheres
  const pearlMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xfff5f7,
    metalness: 0.12,
    roughness: 0.12,
    clearcoat: 1,
    clearcoatRoughness: 0.08
  });

  const pearlPositions = [
    [-1.8, 1.1, 0.5, 0.19],
    [1.9, 1.25, 0.2, 0.13],
    [2.0, -0.9, 0.7, 0.22],
    [-1.65, -1.2, 0.4, 0.12],
    [0.1, 1.9, -0.5, 0.1],
    [-2.1, 0.1, -0.3, 0.08],
    [1.1, -1.75, -0.2, 0.1]
  ];

  const pearls = [];

  pearlPositions.forEach(([x, y, z, size], index) => {
    const pearl = new THREE.Mesh(
      new THREE.SphereGeometry(size, 32, 32),
      pearlMaterial
    );

    pearl.position.set(x, y, z);
    pearl.userData.floatOffset = index * 0.9;
    pearl.userData.baseY = y;

    sculpture.add(pearl);
    pearls.push(pearl);
  });

  // Small decorative metallic cubes
  const cubeMaterial = new THREE.MeshStandardMaterial({
    color: 0xd9b5c1,
    metalness: 0.75,
    roughness: 0.25
  });

  const cubes = [];

  [
    [-1.7, 1.8, -0.6],
    [1.8, -1.6, -0.5],
    [2.15, 0.3, -0.4]
  ].forEach((position, index) => {
    const cube = new THREE.Mesh(
      new THREE.BoxGeometry(0.13, 0.13, 0.13),
      cubeMaterial
    );

    cube.position.set(...position);
    cube.userData.rotationSpeed = 0.005 + index * 0.002;

    sculpture.add(cube);
    cubes.push(cube);
  });

  // Tiny background stars
  const starGeometry = new THREE.BufferGeometry();
  const starPositions = [];

  for (let i = 0; i < 100; i++) {
    starPositions.push(
      (Math.random() - 0.5) * 6,
      (Math.random() - 0.5) * 5,
      (Math.random() - 0.5) * 3 - 1
    );
  }

  starGeometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(starPositions, 3)
  );

  const starMaterial = new THREE.PointsMaterial({
    color: 0xc99aa9,
    size: 0.025,
    transparent: true,
    opacity: 0.65
  });

  const stars = new THREE.Points(starGeometry, starMaterial);
  scene.add(stars);

  // Mouse movement
  const pointer = { x: 0, y: 0 };
  const targetRotation = { x: 0, y: 0 };

  const canHover = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  ).matches;

  if (canHover) {
    canvas.addEventListener("pointermove", (event) => {
      const bounds = canvas.getBoundingClientRect();

      pointer.x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
      pointer.y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
    });

    canvas.addEventListener("pointerleave", () => {
      pointer.x = 0;
      pointer.y = 0;
    });
  }

  // Resize handling
  function resizeScene() {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;

    if (!width || !height) return;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    renderer.setSize(width, height, false);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  }

  window.addEventListener("resize", resizeScene);

  // Animation
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);

    const elapsed = clock.getElapsedTime();
    const motion = reducedMotion ? 0 : 1;

    targetRotation.x += (pointer.y * 0.16 - targetRotation.x) * 0.035;
    targetRotation.y += (pointer.x * 0.2 - targetRotation.y) * 0.035;

    sculpture.rotation.x = targetRotation.x;
    sculpture.rotation.y = targetRotation.y + elapsed * 0.075 * motion;

    glassSphere.rotation.y = elapsed * 0.12 * motion;
    chromeKnot.rotation.x = elapsed * 0.12 * motion;
    chromeKnot.rotation.y = elapsed * 0.18 * motion;

    ringOne.rotation.z = elapsed * 0.09 * motion;
    ringTwo.rotation.x = 0.45 + elapsed * 0.07 * motion;

    pearls.forEach((pearl) => {
      pearl.position.y =
        pearl.userData.baseY +
        Math.sin(elapsed * 0.8 + pearl.userData.floatOffset) * 0.08 * motion;
    });

    cubes.forEach((cube) => {
      cube.rotation.x += cube.userData.rotationSpeed * motion;
      cube.rotation.y += cube.userData.rotationSpeed * 1.4 * motion;
    });

    stars.rotation.y = elapsed * 0.012 * motion;

    renderer.render(scene, camera);
  }

  animate();
}

// Subtle 3D card tilt on desktop
const canTilt = window.matchMedia(
  "(hover: hover) and (pointer: fine)"
).matches;

if (canTilt) {
  document.querySelectorAll(".tilt-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const bounds = card.getBoundingClientRect();

      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;

      card.style.transform =
        `perspective(900px) rotateX(${-y * 2}deg) rotateY(${x * 2}deg) translateY(-3px)`;
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
}

console.log("Portfolio website loaded successfully!");
