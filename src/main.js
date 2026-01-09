import './style.css'
import * as THREE from 'three';
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight, 0.1, 1000 );

const renderer = new THREE.WebGLRenderer();
renderer.setSize( window.innerWidth, window.innerHeight );
document.body.appendChild( renderer.domElement );

const geo1 = new THREE.BoxGeometry( 1, 1, 1 );
const mat1 = new THREE.MeshNormalMaterial( { color: 0x00ff00 } );
const cube = new THREE.Mesh( geo1, mat1 );
scene.add( cube );

camera.position.z = 500;

// ... camera and renderer created above

const controls = new OrbitControls(camera, renderer.domElement);



// light
const light = new THREE.DirectionalLight(0xffffff, 1);
light.position.set(1, 1, 2);
scene.add(light);


//font
const loader = new FontLoader();
loader.load(
    // Resource URL (path to your JSON font)
    '/Press Start 2P_Regular.json',

    // onLoad callback
    function (font) {
        const geometry = new TextGeometry('Hello World', {
            font: font,
            size: 80,      // Size of the text
            depth: 1,      // Thickness (Z-axis)
            curveSegments: 1, // Lower is faster, higher is smoother
            bevelEnabled: true,
            bevelThickness: 1,
            bevelSize: 1,
            bevelOffset: 0,
            bevelSegments: 1
        });

        // Optional: Center the text (see section 4)
        geometry.center();

        const material = new THREE.MeshNormalMaterial();
        const textMesh = new THREE.Mesh(geometry, material);
        
        scene.add(textMesh);
    },

    // onProgress callback (optional)
    function (xhr) {
        console.log((xhr.loaded / xhr.total * 100) + '% loaded');
    },

    // onError callback (optional)
    function (err) {
        console.log('An error happened');
    }
);




// 1. DEFINE VARIABLES (Global Scope)
let scrollPercent = 0;
let smoothedScrollPercent = 0; // Make sure this exists!
let currentParallaxX = 0;
let currentParallaxY = 0;
const cursor = { x: 0, y: 0 };


// 2. SCROLL LISTENER
window.addEventListener('scroll', () => {
    const totalHeight = document.body.scrollHeight - window.innerHeight;
    scrollPercent = window.scrollY / totalHeight;
});


// 3. MOUSE LISTENER
window.addEventListener('mousemove', (event) => {
    cursor.x = event.clientX / window.innerWidth - 0.5;
    cursor.y = event.clientY / window.innerHeight - 0.5;
});


// 4. THE ANIMATION LOOP
function animate() {
    requestAnimationFrame(animate);

    // Smooth the scroll
    smoothedScrollPercent = THREE.MathUtils.lerp(smoothedScrollPercent, scrollPercent, 0.05);

    // ... [Your Voxel/Mesh Update Logic Goes Here] ...

    // Camera Orbit + Parallax Logic
    const orbitRadius = 20;
    const orbitAngle = smoothedScrollPercent * 0.5;
    
    // Base position from scroll
    const baseX = orbitRadius * Math.cos(orbitAngle);
    const baseZ = orbitRadius * Math.sin(orbitAngle);
    const baseY = 20;

    // Smooth parallax movement
    currentParallaxX = THREE.MathUtils.lerp(currentParallaxX, cursor.x * 5, 0.1);
    currentParallaxY = THREE.MathUtils.lerp(currentParallaxY, cursor.y * 5, 0.1);

    // Apply combined position
    camera.position.x = baseX + currentParallaxX;
    camera.position.y = baseY + currentParallaxY;
    camera.position.z = baseZ + currentParallaxX;

    camera.lookAt(0, 0, 0);
  controls.update();
    renderer.render(scene, camera);
}

renderer.setAnimationLoop( animate );


// // Start camera slightly away
// camera.position.set(0, 0, 5);


// --- THE SCROLL LOGIC ---

// // 1. Variable to store where we want to go
// let scrollY = 0;

// // 2. Listen to scroll events
// window.addEventListener('scroll', () => {
//     // We normalize the scroll to make the math easier
//     // This value increases as you scroll down
//     scrollY = window.scrollY * 0.01; 
// });


// // --- ANIMATION LOOP ---
// function animate() {
//     requestAnimationFrame(animate);

//     // --- SMOOTH TRANSITION (LERP) ---
//     // Formula: current = current + (target - current) * speed
    
//     // Example 1: Move Camera Z (Zoom out as you scroll)
//     const targetZ = 5 + scrollY * 20; // Base Z is 5, add more as we scroll
//     camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.05);

//     // Example 2: Rotate the Cube based on scroll
//     const targetRotation = scrollY * 2; // Rotate 2 radians per scroll unit
//     cube.rotation.x = THREE.MathUtils.lerp(cube.rotation.x, targetRotation, 0.05);
//     cube.rotation.y = THREE.MathUtils.lerp(cube.rotation.y, targetRotation, 0.05);

//     renderer.render(scene, camera);
// }

// animate();