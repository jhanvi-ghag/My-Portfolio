
import * as THREE from "three";
import { RoomEnvironment } from "https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/environments/RoomEnvironment.js";

/* =========================================
   JHANVI GHAG — INTERACTIVE 3D PORTFOLIO
========================================= */

const canvas = document.getElementById("three-canvas");

if (canvas) {
    try {
        // SCENE
        const scene = new THREE.Scene();

        const camera = new THREE.PerspectiveCamera(
            45,
            window.innerWidth / window.innerHeight,
            0.1,
            100
        );

        camera.position.set(0, 0, 9);

        // RENDERER
        const renderer = new THREE.WebGLRenderer({
            canvas,
            alpha: true,
            antialias: true
        });

        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.2;

        // REFLECTION ENVIRONMENT
        const pmremGenerator = new THREE.PMREMGenerator(renderer);
        const roomEnvironment = new RoomEnvironment();
        const environmentTexture =
            pmremGenerator.fromScene(roomEnvironment).texture;

        scene.environment = environmentTexture;

        roomEnvironment.dispose();
        pmremGenerator.dispose();

        // LIGHTING
        const ambientLight = new THREE.AmbientLight(0xffffff, 1.7);
        scene.add(ambientLight);

        const pinkLight = new THREE.PointLight(0xf0c8d8, 45, 15);
        pinkLight.position.set(3, 4, 5);
        scene.add(pinkLight);

        const silverLight = new THREE.PointLight(0xffffff, 35, 15);
        silverLight.position.set(-4, -2, 4);
        scene.add(silverLight);

        // MAIN 3D GROUP
        const world = new THREE.Group();
        scene.add(world);

        const sculpture = new THREE.Group();
        world.add(sculpture);

        // MATERIALS
        const chromeMaterial = new THREE.MeshStandardMaterial({
            color: 0xe8dfe4,
            metalness: 0.92,
            roughness: 0.16,
            envMapIntensity: 1.8
        });

        const pearlMaterial = new THREE.MeshPhysicalMaterial({
            color: 0xf4dce5,
            metalness: 0.25,
            roughness: 0.12,
            transmission: 0.35,
            thickness: 1.2,
            transparent: true,
            opacity: 0.9,
            envMapIntensity: 1.5
        });

        const glassMaterial = new THREE.MeshPhysicalMaterial({
            color: 0xffffff,
            metalness: 0.15,
            roughness: 0.08,
            transmission: 0.6,
            thickness: 1.5,
            transparent: true,
            opacity: 0.85,
            envMapIntensity: 1.8
        });

        // CENTRAL CHROME SCULPTURE
        const knotGeometry = new THREE.TorusKnotGeometry(
            0.9,
            0.22,
            160,
            24,
            2,
            3
        );

        const centralKnot = new THREE.Mesh(
            knotGeometry,
            chromeMaterial
        );

        centralKnot.scale.set(1.1, 1.1, 1.1);
        sculpture.add(centralKnot);

        // ORBITAL RINGS
        const ringOne = new THREE.Mesh(
            new THREE.TorusGeometry(1.55, 0.018, 12, 150),
            chromeMaterial
        );

        ringOne.rotation.set(0.9, 0.3, 0.4);
        sculpture.add(ringOne);

        const ringTwo = new THREE.Mesh(
            new THREE.TorusGeometry(1.9, 0.012, 12, 150),
            new THREE.MeshStandardMaterial({
                color: 0xd6aabd,
                metalness: 0.75,
                roughness: 0.22
            })
        );

        ringTwo.rotation.set(1.2, 0.8, 0.2);
        sculpture.add(ringTwo);

        // GLASS SPHERE
        const glassSphere = new THREE.Mesh(
            new THREE.SphereGeometry(0.42, 48, 48),
            glassMaterial
        );

        glassSphere.position.set(1.5, 0.8, 0.2);
        sculpture.add(glassSphere);

        // PEARL OBJECT
        const pearl = new THREE.Mesh(
            new THREE.SphereGeometry(0.27, 48, 48),
            pearlMaterial
        );

        pearl.position.set(-1.4, -0.9, 0.5);
        sculpture.add(pearl);

        // FLOATING GEOMETRIC OBJECTS
        const floatingObjects = [];

        const geometries = [
            new THREE.IcosahedronGeometry(0.28, 1),
            new THREE.OctahedronGeometry(0.3),
            new THREE.BoxGeometry(0.35, 0.35, 0.35)
        ];

        for (let i = 0; i < 9; i++) {
            const material = i % 2 === 0
                ? chromeMaterial
                : pearlMaterial;

            const mesh = new THREE.Mesh(
                geometries[i % geometries.length],
                material
            );

            mesh.position.set(
                (Math.random() - 0.5) * 4,
                (Math.random() - 0.5) * 4,
                (Math.random() - 0.5) * 2
            );

            mesh.scale.setScalar(0.55 + Math.random() * 0.6);

            sculpture.add(mesh);
            floatingObjects.push({
                mesh,
                speed: 0.3 + Math.random() * 0.5,
                offset: Math.random() * Math.PI * 2
            });
        }

        // SUBTLE PARTICLE FIELD
        const starGeometry = new THREE.BufferGeometry();
        const starCount = 180;
        const positions = new Float32Array(starCount * 3);

        for (let i = 0; i < starCount; i++) {
            positions[i * 3] = (Math.random() - 0.5) * 14;
            positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
            positions[i * 3 + 2] = -2 - Math.random() * 5;
        }

        starGeometry.setAttribute(
            "position",
            new THREE.BufferAttribute(positions, 3)
        );

        const starMaterial = new THREE.PointsMaterial({
            color: 0xcba7b6,
            size: 0.025,
            transparent: true,
            opacity: 0.65,
            sizeAttenuation: true
        });

        const stars = new THREE.Points(
            starGeometry,
            starMaterial
        );

        scene.add(stars);

        // MOUSE MOVEMENT
        const pointer = {
            x: 0,
            y: 0
        };

        const targetPointer = {
            x: 0,
            y: 0
        };

        window.addEventListener("pointermove", (event) => {
            targetPointer.x =
                (event.clientX / window.innerWidth - 0.5) * 2;

            targetPointer.y =
                -(event.clientY / window.innerHeight - 0.5) * 2;
        }, { passive: true });

        // SCROLL POSITION
        let scrollProgress = 0;

        function updateScroll() {
            const maxScroll =
                document.documentElement.scrollHeight -
                window.innerHeight;

            scrollProgress = maxScroll > 0
                ? window.scrollY / maxScroll
                : 0;
        }

        window.addEventListener("scroll", updateScroll, {
            passive: true
        });

        updateScroll();

        // REDUCED MOTION SUPPORT
        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        // ANIMATION
        const clock = new THREE.Clock();

        function animate() {
            requestAnimationFrame(animate);

            const elapsed = clock.getElapsedTime();

            pointer.x += (targetPointer.x - pointer.x) * 0.035;
            pointer.y += (targetPointer.y - pointer.y) * 0.035;

            if (!reducedMotion) {
                centralKnot.rotation.x = elapsed * 0.12;
                centralKnot.rotation.y = elapsed * 0.18;

                ringOne.rotation.z = elapsed * 0.12;
                ringTwo.rotation.y = -elapsed * 0.1;

                glassSphere.position.y =
                    0.8 + Math.sin(elapsed * 0.8) * 0.12;

                pearl.position.y =
                    -0.9 + Math.cos(elapsed * 0.7) * 0.13;

                floatingObjects.forEach((item) => {
                    item.mesh.rotation.x += 0.003 * item.speed;
                    item.mesh.rotation.y += 0.004 * item.speed;

                    item.mesh.position.y +=
                        Math.sin(elapsed * item.speed + item.offset) * 0.0015;
                });

                stars.rotation.z = elapsed * 0.008;

                // The sculpture moves gently as visitors scroll.
                sculpture.rotation.y = pointer.x * 0.12 + elapsed * 0.025;
                sculpture.rotation.x = pointer.y * 0.08;

                const sectionMovement =
                    Math.sin(scrollProgress * Math.PI * 4) * 0.45;

                world.position.x =
                    2.2 + sectionMovement + pointer.x * 0.18;

                world.position.y =
                    pointer.y * 0.16;

                world.rotation.z = scrollProgress * 0.3;
            }

            renderer.render(scene, camera);
        }

        animate();

        // RESPONSIVE CANVAS
        function resizeScene() {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();

            renderer.setSize(window.innerWidth, window.innerHeight);
            renderer.setPixelRatio(
                Math.min(window.devicePixelRatio, 1.6)
            );

            if (window.innerWidth < 600) {
                world.scale.setScalar(0.72);
                world.position.x = 1.8;
            } else {
                world.scale.setScalar(1);
            }
        }

        window.addEventListener("resize", resizeScene);
        resizeScene();

    } catch (error) {
        console.error("3D scene could not be loaded:", error);

        const message = document.createElement("p");
        message.className = "scene-error";
        message.textContent = "3D experience is currently unavailable.";
        canvas.insertAdjacentElement("afterend", message);
    }
}

/* =========================================
   SCROLL REVEAL ANIMATIONS
========================================= */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach((element) => {
        revealObserver.observe(element);
    });
} else {
    revealElements.forEach((element) => {
        element.classList.add("visible");
    });
}

/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");

if (menuToggle && navbar) {
    menuToggle.addEventListener("click", () => {
        navbar.classList.toggle("active");
    });

    navbar.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navbar.classList.remove("active");
        });
    });
}

/* =========================================
   INTERACTIVE 3D CARD TILT
========================================= */

const tiltCards = document.querySelectorAll(".tilt-card");

const supportsFinePointer =
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;

if (supportsFinePointer) {
    tiltCards.forEach((card) => {
        card.addEventListener("pointermove", (event) => {
            const rect = card.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -3;
            const rotateY = ((x - centerX) / centerX) * 3;

            card.style.transform =
                `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        });

        card.addEventListener("pointerleave", () => {
            card.style.transform = "";
        });
    });
}

/* =========================================
   FOOTER YEAR
========================================= */

const yearElement = document.getElementById("current-year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

console.log("Jhanvi Ghag's 3D portfolio loaded successfully.");
