import './style.css'
import * as THREE from 'three';
import { AstronomicalObject } from './astronomicalObject';
import { Vector2D } from './vector2d';
import { objects, addObject, clearObjects } from './astronomicalObjects';

const denominator = 50;
let speed = 1 / denominator;

function updatePositions(delta: number) {
  objects.forEach(obj => {
    obj.position = obj.position.add(obj.velocity.multiply(delta));
  });
}

const container = document.querySelector<HTMLDivElement>('#app')!;
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 5;

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
renderer.domElement.style.position = 'absolute';
renderer.domElement.style.top = '0';
renderer.domElement.style.left = '0';
renderer.domElement.style.width = '100%';
renderer.domElement.style.height = '100%';
container.appendChild(renderer.domElement);

const meshes: THREE.Mesh[] = [];

function animate() {
  requestAnimationFrame(animate);
  // Update positions of all astronomical objects
  updatePositions(speed);
  // Update mesh positions to match objects
  for (let i = 0; i < meshes.length; i++) {
    const obj = objects[i];
    meshes[i].position.set(obj.position.x, obj.position.y, 0);
  }
  renderer.render(scene, camera);
}
animate();
renderObjects();

function renderObjects() {
  // Remove previous meshes
  meshes.forEach(m => scene.remove(m));
  meshes.length = 0;

  objects.forEach(obj => {
    const geometry = new THREE.SphereGeometry(0.025, 16, 16);
    const material = new THREE.MeshBasicMaterial({ color: 0xff4500 });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(obj.position.x, obj.position.y, 0);
    scene.add(mesh);
    meshes.push(mesh);
  });
}

window.addEventListener('keydown', (e) => {
  if (e.key === 'Home') {
    clearObjects();
    addObject(new AstronomicalObject(new Vector2D(-0.97000436, 0.24308753), new Vector2D(0.4662036850, 0.4323657300)));
    addObject(new AstronomicalObject(new Vector2D(0, 0), new Vector2D(-0.93240737, -0.86473146)));
    addObject(new AstronomicalObject(new Vector2D(0.97000436, -0.24308753), new Vector2D(0.4662036850, 0.4323657300)));
    renderObjects();
  } else if (e.key === 'PageUp') {
    denominator *= 0.8;
    speed = 1 / denominator;
  } else if (e.key === 'PageDown') {
    denominator *= 1.2;
    speed = 1 / denominator;
  }
}); 
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
