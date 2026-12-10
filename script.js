
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";
import { RoomEnvironment } from "https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/environments/RoomEnvironment.js";

// JHANVI GHAG | PREMIUM INTERACTIVE 3D PORTFOLIO

console.log("Welcome to Jhanvi Ghag's Portfolio!");

// Footer year
const year = document.querySelector("#current-year");
if (year) year.textContent = new Date().getFullYear();

// Mobile navigation
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const open = siteNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });

  siteNav.querySelectorAll("a").forEach(link => {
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
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealTargets.forEach(element => {
    element.classList.add("reveal");
    observer.observe(element);
  });
} else {
  revealTargets.forEach(element => element.classList.add("visible"));
}

// THREE.JS SCENE
const canvas = document.querySelector("#three-canvas");

if (canvas) {
  try {
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0, 8);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance"
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;

    // Environment reflections for realistic metallic surfaces
    const pmrem = new THREE.PMREMGenerator(renderer);
    const environment = new RoomEnvironment();
    const environmentTexture = pmrem.fromScene(environment).texture;

    scene.environment = environmentTexture;
    environment.dispose();
    pmrem.dispose();

    // Lighting
    scene.add(new THREE.AmbientLight(0xffffff, 1.3));

    const pinkLight = new THREE.PointLight(0xf1b5c9, 65, 18);
    pinkLight.position.set(-3, 3, 4);
    scene.add(pinkLight);

    const pearlLight = new THREE.PointLight(0xffffff, 55, 16);
    pearlLight.position.set(3, -2, 4);
    scene.add(pearlLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 3);
    rimLight.position.set(2, 4, 5);
    scene.add(rimLight);

    // Main 3D sculpture group
    const sculpture = new THREE.Group();
    scene.add(sculpture);

    // Glass sphere
    const glassMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xf5dce6,
      metalness: 0.05,
      roughness: 0.06,
      transmission: 0.95,
      thickness: 1.4,
      ior: 1.45,
      clearcoat: 1,
      clearcoatRoughness: 0.04,
      envMapIntensity: 1.5
    });

    const glassSphere = new THREE.Mesh(
      new THREE.SphereGeometry(1.08, 72, 72),
      glassMaterial
    );
    glassSphere.position.set(0.2, 0.1, 0);
    sculpture.add(glassSphere);

    // Chrome torus knot
    const chromeMaterial = new THREE.MeshStandardMaterial({
      color: 0xe9e3e7,
      metalness: 1,
      roughness: 0.13,
      envMapIntensity: 1.8
    });

    const chromeKnot = new THREE.Mesh(
      new THREE.TorusKnotGeometry(0.72, 0.2, 220, 32, 2, 3),
      chromeMaterial
    );
    chromeKnot.position.set(0.2, 0.1, 0.35);
    sculpture.add(chromeKnot);

    // Metallic orbital rings
    const ringMaterial = new THREE.MeshStandardMaterial({
      color: 0xc995a9,
      metalness: 1,
      roughness: 0.18,
      envMapIntensity: 1.6
    });

    const ringOne = new THREE.Mesh(
      new THREE.TorusGeometry(1.65, 0.018, 16, 180),
      ringMaterial
    );
    ringOne.position.set(0.2, 0.1, -0.15);
    ringOne.rotation.set(1.05, 0.35, 0.3);
    sculpture.add(ringOne);

    const ringTwo = new THREE.Mesh(
      new THREE.TorusGeometry(1.9, 0.012, 16, 180),
      ringMaterial
    );
    ringTwo.position.set(0.2, 0.1, -0.25);
    ringTwo.rotation.set(0.45, 1.1, 0.8);
    sculpture.add(ringTwo);

    const ringThree = new THREE.Mesh(
      new THREE.TorusGeometry(1.45, 0.009, 12, 160),
      chromeMaterial
    );
    ringThree.position.set(0.2, 0.1, 0.1);
    ringThree.rotation.set(1.5, 0.3, 0.2);
    sculpture.add(ringThree);

    // Floating pearl objects
    const pearlMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xfff6f8,
      metalness: 0.12,
      roughness: 0.1,
      clearcoat: 1,
      clearcoatRoughness: 0.05
    });

    const pearlPositions = [
      [-1.8, 1.1, 0.5, 0.18],
      [1.9, 1.25, 0.2, 0.13],
      [2, -0.9, 0.7, 0.21],
      [-1.65, -1.2, 0.4, 0.12],
      [0.1, 1.9, -0.5, 0.1],
      [-2.1, 0.1, -0.3, 0.09],
      [1.1, -1.75, -0.2, 0.11]
    ];

    const pearls = [];

    pearlPositions.forEach(([x, y, z, size], index) => {
      const pearl = new THREE.Mesh(
        new THREE.SphereGeometry(size, 32, 32),
        pearlMaterial
      );

      pearl.position.set(x, y, z);
      pearl.userData.baseY = y;
      pearl.userData.offset = index * 0.9;

      sculpture.add(pearl);
      pearls.push(pearl);
    });

    // Floating metallic cubes
    const cubeMaterial = new THREE.MeshStandardMaterial({
      color: 0xd8aaba,
      metalness: 0.9,
      roughness: 0.18
    });

    const cubes = [];

    [
      [-1.7, 1.8, -0.6],
      [1.8, -1.6, -0.5],
      [2.15, 0.3, -0.4]
    ].forEach((position, index) => {
      const cube = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 0.14, 0.14),
        cubeMaterial
      );

      cube.position.set(...position);
      cube.userData.speed = 0.005 + index * 0.002;

      sculpture.add(cube);
      cubes.push(cube);
    });

    // Small background particles
    const starPositions = [];

    for (let i = 0; i < 140; i++) {
      starPositions.push(
        (Math.random() - 0.5) * 6,
        (Math.random() - 0.5) * 5,
        (Math.random() - 0.5) * 3 - 1
      );
    }

    const starGeometry = new THREE.BufferGeometry();
    starGeometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(starPositions, 3)
    );

    const stars = new THREE.Points(
      starGeometry,
      new THREE.PointsMaterial({
        color: 0xc58da2,
        size: 0.025,
        transparent: true,
        opacity: 0.7
      })
    );
    scene.add(stars);

    // Mouse interaction
    const pointer = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };

    const canHover = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    if (canHover) {
      canvas.addEventListener("pointermove", event => {
        const bounds = canvas.getBoundingClientRect();
        pointer.x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
        pointer.y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
      });

      canvas.addEventListener("pointerleave", () => {
        pointer.x = 0;
        pointer.y = 0;
      });
    }

    // Responsive resizing
    function resizeScene() {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;

      if (!width || !height) return;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    }

    const resizeObserver = new ResizeObserver(resizeScene);
    resizeObserver.observe(canvas);
    window.addEventListener("resize", resizeScene);
    resizeScene();

    // Animation
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const clock = new THREE.Clock();

    function animate() {
      requestAnimationFrame(animate);

      const elapsed = clock.getElapsedTime();
      const motion = reducedMotion ? 0 : 1;

      target.x += (pointer.y * 0.16 - target.x) * 0.04;
      target.y += (pointer.x * 0.2 - target.y) * 0.04;

      sculpture.rotation.x = target.x + Math.sin(elapsed * 0.35) * 0.025 * motion;
      sculpture.rotation.y = target.y + elapsed * 0.075 * motion;

      glassSphere.rotation.y = elapsed * 0.12 * motion;
      chromeKnot.rotation.x = elapsed * 0.12 * motion;
      chromeKnot.rotation.y = elapsed * 0.18 * motion;

      ringOne.rotation.z = elapsed * 0.09 * motion;
      ringTwo.rotation.x = 0.45 + elapsed * 0.07 * motion;
      ringThree.rotation.y = elapsed * 0.1 * motion;

      pearls.forEach(pearl => {
        pearl.position.y =
          pearl.userData.baseY +
          Math.sin(elapsed * 0.8 + pearl.userData.offset) * 0.09 * motion;
      });

      cubes.forEach(cube => {
        cube.rotation.x += cube.userData.speed * motion;
        cube.rotation.y += cube.userData.speed * 1.4 * motion;
      });

      stars.rotation.y = elapsed * 0.012 * motion;

      renderer.render(scene, camera);
    }

    animate();

    // Cleanup if the page is unloaded
    window.addEventListener("pagehide", () => {
      resizeObserver.disconnect();
      renderer.dispose();
      environmentTexture.dispose();
      starGeometry.dispose();
      starMaterial.dispose();
    }, { once: true });

  } catch (error) {
    console.error("3D scene could not start:", error);
    canvas.insertAdjacentHTML(
      "afterend",
      '<p class="scene-error">The 3D experience could not load. Please refresh the page.</p>'
    );
  }
}

// Interactive project and education card tilt
const canTilt = window.matchMedia(
  "(hover: hover) and (pointer: fine)"
).matches;

if (canTilt) {
  document.querySelectorAll(".tilt-card").forEach(card => {
    card.addEventListener("pointermove", event => {
      const bounds = card.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;

      card.style.transform =
        `perspective(900px) rotateX(${-y * 3}deg) rotateY(${x * 3}deg) translateY(-3px)`;
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
}

console.log("Portfolio website loaded successfully!");
