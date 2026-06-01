// Virtual Vernissage 3D Scene
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(ambientLight);
const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
directionalLight.position.set(10, 10, 5);
scene.add(directionalLight);

// Green Grass Ground
const grassGeometry = new THREE.PlaneGeometry(50, 20);
const grassMaterial = new THREE.MeshLambertMaterial({ color: 0x228B22 });
const grass = new THREE.Mesh(grassGeometry, grassMaterial);
grass.rotation.x = -Math.PI / 2;
grass.position.y = -1;
scene.add(grass);

// Ocean
const oceanGeometry = new THREE.PlaneGeometry(50, 30);
const oceanMaterial = new THREE.MeshLambertMaterial({ color: 0x4682B4 });
const ocean = new THREE.Mesh(oceanGeometry, oceanMaterial);
ocean.rotation.x = -Math.PI / 2;
ocean.position.set(0, -1.5, -15);
scene.add(ocean);

// Boat (simple box + sails)
const boatGroup = new THREE.Group();
const boatHull = new THREE.Mesh(new THREE.BoxGeometry(4, 1, 2), new THREE.MeshLambertMaterial({ color: 0x8B4513 }));
boatHull.position.y = 0.5;
boatGroup.add(boatHull);
const sail1 = new THREE.Mesh(new THREE.PlaneGeometry(3, 4), new THREE.MeshLambertMaterial({ color: 0xFFFFFF, side: THREE.DoubleSide }));
sail1.position.set(0, 3, 0);
boatGroup.add(sail1);
boatGroup.position.set(0, 0, -10);
scene.add(boatGroup);

// Pink Street / Platform for pictures
const streetGeometry = new THREE.PlaneGeometry(8, 30);
const streetMaterial = new THREE.MeshLambertMaterial({ color: 0xFF69B4 });
const street = new THREE.Mesh(streetGeometry, streetMaterial);
street.rotation.x = -Math.PI / 2;
street.position.set(15, -0.9, 0);
scene.add(street);

// Five Picture Frames (placeholders)
const picturePositions = [
    {x: 13, z: -10}, {x: 13, z: -5}, {x: 13, z: 0},
    {x: 13, z: 5}, {x: 13, z: 10}
];
const pictures = [];
const placeholderImages = [
    'https://picsum.photos/id/1015/800/600',
    'https://picsum.photos/id/102/800/600',
    'https://picsum.photos/id/103/800/600',
    'https://picsum.photos/id/104/800/600',
    'https://picsum.photos/id/106/800/600'
];

for (let i = 0; i < 5; i++) {
    const frameGeo = new THREE.PlaneGeometry(6, 4);
    const frameMat = new THREE.MeshLambertMaterial({ map: new THREE.TextureLoader().load(placeholderImages[i]) });
    const pic = new THREE.Mesh(frameGeo, frameMat);
    pic.position.set(picturePositions[i].x, 2, picturePositions[i].z);
    pic.rotation.y = -Math.PI / 2; // Face towards viewer
    scene.add(pic);
    pictures.push(pic);
}

// Flower in pot (simplified with scaling animation)
const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 1, 1.5, 16), new THREE.MeshLambertMaterial({ color: 0x8B4513 }));
pot.position.set(-8, 0.5, 5);
scene.add(pot);

const flowerStem = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 3, 8), new THREE.MeshLambertMaterial({ color: 0x228B22 }));
flowerStem.position.set(-8, 2.5, 5);
scene.add(flowerStem);

const flowerHead = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 16), new THREE.MeshLambertMaterial({ color: 0xFF1493 }));
flowerHead.position.set(-8, 4, 5);
scene.add(flowerHead);

// Camera position
camera.position.set(0, 5, 15);
camera.lookAt(5, 2, 0);

// Animation variables
let boatDirection = 1;
let flowerScale = 1;
let flowerGrowing = true;
let time = 0;

// Audio setup (simple Web Audio for demo - replace with real MP3 URLs)
let audioContext;
const tracks = [
    'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3'
];
let currentAudio = null;

function playTrack(index) {
    if (currentAudio) currentAudio.pause();
    currentAudio = new Audio(tracks[index]);
    currentAudio.loop = false;
    currentAudio.play().catch(e => console.log('Audio play prevented:', e));
}

// Handle resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Animation loop
function animate() {
    requestAnimationFrame(animate);
    time += 0.01;

    // Boat floating left-right slowly
    boatGroup.position.x += 0.02 * boatDirection;
    if (boatGroup.position.x > 10 || boatGroup.position.x < -10) boatDirection *= -1;
    boatGroup.position.y = Math.sin(time) * 0.2; // bob on water

    // Flower grow and bloom cycle
    if (flowerGrowing) {
        flowerScale += 0.005;
        if (flowerScale > 1.4) flowerGrowing = false;
    } else {
        flowerScale -= 0.005;
        if (flowerScale < 0.8) flowerGrowing = true;
    }
    flowerStem.scale.set(1, flowerScale, 1);
    flowerHead.scale.set(flowerScale, flowerScale, flowerScale);

    renderer.render(scene, camera);
}

animate();

console.log('Virtual Vernissage 3D loaded. Enjoy the scene!');
