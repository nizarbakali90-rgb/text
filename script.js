// Three.js 3D Background Setup
let scene, camera, renderer, particles, particleSystem;
let currentSlide = 1;
const totalSlides = 11;

function initThreeJS() {
    // Scene setup
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 50;

    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    document.getElementById('three-container').appendChild(renderer.domElement);

    // Create particle system
    createParticles();

    // Create geometric shapes
    createGeometricShapes();

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0x4a90e2, 1, 100);
    pointLight.position.set(10, 10, 10);
    scene.add(pointLight);

    // Animation loop
    animate();
}

function createParticles() {
    const particleCount = 1000;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
        positions[i] = (Math.random() - 0.5) * 200;
        positions[i + 1] = (Math.random() - 0.5) * 200;
        positions[i + 2] = (Math.random() - 0.5) * 200;

        // Color gradient
        colors[i] = Math.random() * 0.5 + 0.5;
        colors[i + 1] = Math.random() * 0.5 + 0.5;
        colors[i + 2] = 1;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
        size: 0.5,
        vertexColors: true,
        transparent: true,
        opacity: 0.6,
        blending: THREE.AdditiveBlending
    });

    particleSystem = new THREE.Points(geometry, material);
    scene.add(particleSystem);
}

function createGeometricShapes() {
    // Create floating geometric shapes
    const shapes = [];
    
    // Torus
    const torusGeometry = new THREE.TorusGeometry(10, 3, 16, 100);
    const torusMaterial = new THREE.MeshPhongMaterial({
        color: 0x4a90e2,
        transparent: true,
        opacity: 0.3,
        wireframe: true
    });
    const torus = new THREE.Mesh(torusGeometry, torusMaterial);
    torus.position.set(-30, 20, -50);
    scene.add(torus);
    shapes.push(torus);

    // Icosahedron
    const icoGeometry = new THREE.IcosahedronGeometry(8, 0);
    const icoMaterial = new THREE.MeshPhongMaterial({
        color: 0xe74c3c,
        transparent: true,
        opacity: 0.3,
        wireframe: true
    });
    const icosahedron = new THREE.Mesh(icoGeometry, icoMaterial);
    icosahedron.position.set(30, -20, -60);
    scene.add(icosahedron);
    shapes.push(icosahedron);

    // Octahedron
    const octaGeometry = new THREE.OctahedronGeometry(6, 0);
    const octaMaterial = new THREE.MeshPhongMaterial({
        color: 0x2ecc71,
        transparent: true,
        opacity: 0.3,
        wireframe: true
    });
    const octahedron = new THREE.Mesh(octaGeometry, octaMaterial);
    octahedron.position.set(0, 30, -70);
    scene.add(octahedron);
    shapes.push(octahedron);

    // Store shapes for animation
    window.geometricShapes = shapes;
}

function animate() {
    requestAnimationFrame(animate);

    // Rotate particle system
    if (particleSystem) {
        particleSystem.rotation.y += 0.0005;
        particleSystem.rotation.x += 0.0002;
    }

    // Animate geometric shapes
    if (window.geometricShapes) {
        window.geometricShapes.forEach((shape, index) => {
            shape.rotation.x += 0.005 * (index + 1);
            shape.rotation.y += 0.003 * (index + 1);
            
            // Floating animation
            shape.position.y += Math.sin(Date.now() * 0.001 + index) * 0.02;
        });
    }

    renderer.render(scene, camera);
}

// Slide Navigation
function updateSlide(direction) {
    const slides = document.querySelectorAll('.slide');
    const currentSlideElement = document.querySelector('.slide.active');
    
    currentSlideElement.classList.remove('active');
    currentSlideElement.classList.add('exit');

    currentSlide += direction;
    
    if (currentSlide < 1) currentSlide = 1;
    if (currentSlide > totalSlides) currentSlide = totalSlides;

    setTimeout(() => {
        currentSlideElement.classList.remove('exit');
        const nextSlide = document.querySelector(`[data-slide="${currentSlide}"]`);
        nextSlide.classList.add('active');
        
        updateControls();
        updateProgress();
        animateSlideContent();
    }, 300);
}

function updateControls() {
    document.getElementById('slide-counter').textContent = `${currentSlide} / ${totalSlides}`;
    document.getElementById('prev-btn').disabled = currentSlide === 1;
    document.getElementById('next-btn').disabled = currentSlide === totalSlides;
}

function updateProgress() {
    const progress = (currentSlide / totalSlides) * 100;
    document.getElementById('progress-fill').style.width = `${progress}%`;
}

function animateSlideContent() {
    const activeSlide = document.querySelector('.slide.active');
    const elements = activeSlide.querySelectorAll('.content-box > *, .grid-content > *, .bullet-list > li');
    
    elements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            element.style.transition = 'all 0.5s ease';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    initThreeJS();
    updateControls();
    updateProgress();
    animateSlideContent();

    document.getElementById('prev-btn').addEventListener('click', () => updateSlide(-1));
    document.getElementById('next-btn').addEventListener('click', () => updateSlide(1));

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
            updateSlide(-1);
        } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') {
            e.preventDefault();
            updateSlide(1);
        }
    });

    // Touch swipe support
    let touchStartX = 0;
    let touchEndX = 0;

    document.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });

    document.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });

    function handleSwipe() {
        if (touchEndX < touchStartX - 50) {
            updateSlide(1);
        }
        if (touchEndX > touchStartX + 50) {
            updateSlide(-1);
        }
    }
});

// Handle window resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Slide transition effects based on slide number
function getSlideTransitionEffect(slideNumber) {
    const effects = {
        1: { color: 0x4a90e2, intensity: 1.2 },
        2: { color: 0x3498db, intensity: 1.0 },
        3: { color: 0xe74c3c, intensity: 1.1 },
        4: { color: 0xf39c12, intensity: 1.0 },
        5: { color: 0x9b59b6, intensity: 1.1 },
        6: { color: 0x1abc9c, intensity: 1.0 },
        7: { color: 0x2ecc71, intensity: 1.1 },
        8: { color: 0xe67e22, intensity: 1.0 },
        9: { color: 0x16a085, intensity: 1.1 },
        10: { color: 0x2980b9, intensity: 1.2 },
        11: { color: 0x8e44ad, intensity: 1.3 }
    };
    
    return effects[slideNumber] || effects[1];
}
