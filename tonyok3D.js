import { M3D, createLabel2D, keys, mouse, touch } from './tonyok3D_module.js'; // นำเข้าโมดูลที่สร้างขึ้น
import * as THREE from 'three'; // three จากที่กำหนดใน importmap
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { TransformControls } from 'three/addons/controls/TransformControls.js';

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  60, window.innerWidth / window.innerHeight, 0.1, 1000
);
camera.position.set(0, 50, 100);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Controls
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;

// Light
scene.add(new THREE.AmbientLight(0xffffff, 0.5));
const light = new THREE.DirectionalLight(0xffffff, 1);
light.position.set(50, 100, 50);
scene.add(light);



const grassMaterial = new THREE.MeshLambertMaterial({ color: 0x3c8d2f });

// พื้นหญ้าฝั่งซ้าย
const leftGrassGeometry = new THREE.BoxGeometry(50, 1, 100);
const leftGrass = new THREE.Mesh(leftGrassGeometry, grassMaterial);
leftGrass.position.set(-30, 0, 0); // ขยับไปทางซ้าย
scene.add(leftGrass);

// พื้นหญ้าฝั่งขวา
const rightGrassGeometry = new THREE.BoxGeometry(50, 1, 100);
const rightGrass = new THREE.Mesh(rightGrassGeometry, grassMaterial);
rightGrass.position.set(30, 0, 0); // ขยับไปทางขวา
scene.add(rightGrass);



// วัสดุแม่น้ำ
const waterMaterial = new THREE.MeshLambertMaterial({ color: 0x1ca3ec }); // สีน้ำฟ้า

// แม่น้ำตรงกลาง
const riverGeometry = new THREE.BoxGeometry(10, 0.5, 100); // กว้าง 10 สูง 0.5 ยาว 100
const river = new THREE.Mesh(riverGeometry, waterMaterial);
river.position.set(0, -0.2, 0); // วางตรงกลาง
scene.add(river);




// ฟังก์ชันสร้างกระท่อม
function createHut(width = 10, height = 8, depth = 10, roofHeight = 5) {
  const hut = new THREE.Group();

  // ตัวบ้าน
  const houseMaterial = new THREE.MeshLambertMaterial({ color: 0x8b5a2b }); // น้ำตาล
  const houseGeometry = new THREE.BoxGeometry(width, height, depth);
  const house = new THREE.Mesh(houseGeometry, houseMaterial);
  house.position.y = height / 2; // วางบนพื้น
  hut.add(house);

  // หลังคา
  const roofMaterial = new THREE.MeshLambertMaterial({ color: 0xff0000 }); // แดง
  const roofGeometry = new THREE.ConeGeometry(width * 0.75, roofHeight, 4);
  const roof = new THREE.Mesh(roofGeometry, roofMaterial);
  roof.position.y = height + roofHeight / 2;
  roof.rotation.y = Math.PI / 4; // หมุนให้เป็นสี่เหลี่ยม
  hut.add(roof);

  return hut;
}

// สร้างกระท่อม
const hut = createHut();

// ตั้งค่าเริ่มต้นตำแหน่งและหมุน
hut.position.set(0, 0, 0);   // X, Y, Z
hut.rotation.y = Math.PI / 4; // หมุนรอบแกน Y
scene.add(hut);

// ตัวอย่างการเปลี่ยนตำแหน่งและหมุนหลังจากสร้าง
function moveHut(x, z, rotationY) {
  hut.position.set(x, 0, z);
  hut.rotation.y = rotationY;
}

// เรียกใช้ตัวอย่าง
moveHut(-30, 30, Math.PI / 2);





// ฟังก์ชันสร้างต้นไม้
function createTree(trunkHeight = 4, trunkRadius = 0.5, leafRadius = 2) {
  const tree = new THREE.Group();

  // ลำต้น
  const trunkMaterial = new THREE.MeshLambertMaterial({ color: 0x8B4513 });
  const trunkGeometry = new THREE.CylinderGeometry(trunkRadius, trunkRadius, trunkHeight, 8);
  const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial);
  trunk.position.y = trunkHeight / 2;
  tree.add(trunk);

  // ใบ
  const leafMaterial = new THREE.MeshLambertMaterial({ color: 0x228B22 });
  const leafGeometry = new THREE.SphereGeometry(leafRadius, 8, 8);
  const leaf = new THREE.Mesh(leafGeometry, leafMaterial);
  leaf.position.y = trunkHeight + leafRadius * 0.8; // วางบนลำต้น
  tree.add(leaf);

  return tree;
}

// ฟังก์ชันวางป่าแบบเรียงกริด
function createForest(rows = 5, cols = 6, spacingX = 10, spacingZ = 10, offsetX = 0, offsetZ = 0) {
  const forest = new THREE.Group();

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const tree = createTree();

      // คำนวณตำแหน่งตามแถวและคอลัมน์
      const x = col * spacingX - ((cols - 1) * spacingX) / 2 + offsetX;
      const z = row * spacingZ - ((rows - 1) * spacingZ) / 2 + offsetZ;

      tree.position.set(x, 0, z);
      forest.add(tree);
    }
  }

  return forest;
}

// ตัวอย่างสร้างป่า
const forest = createForest(10, 6, 8, 10); // 10 แถว, 6 คอลัมน์, ระยะห่าง X=8, Z=10
scene.add(forest);

forest.position.set(30, 0, 0); // เลื่อนป่าไปทางซ้าย 30 หน่วย



// ฟังก์ชันสร้างภูเขา
function createMountain(radius = 15, height = 20, radialSegments = 8, color = 0x8B5A2B) {
  const mountainMaterial = new THREE.MeshLambertMaterial({ color: color });
  const mountainGeometry = new THREE.ConeGeometry(radius, height, radialSegments);
  const mountain = new THREE.Mesh(mountainGeometry, mountainMaterial);
  
  mountain.position.y = height / 2; // วางบนพื้น
  return mountain;
}

// ตัวอย่างสร้างภูเขา
const mountain1 = createMountain(15, 15, 8, 0x654321); // ขนาดและสีต่างกัน
mountain1.position.set(-35, 8, -30); // ปรับตำแหน่ง X, Y, Z
scene.add(mountain1);

const mountain2 = createMountain(12, 12, 6, 0x654321);
mountain2.position.set(-21, 6, -25);
scene.add(mountain2);



// สร้างพระอาทิตย์
function createSun(radius = 10, color = 0xFFD700) {
  const sunGeometry = new THREE.SphereGeometry(radius, 32, 32);
  const sunMaterial = new THREE.MeshBasicMaterial({ color: color });
  const sun = new THREE.Mesh(sunGeometry, sunMaterial);
  return sun;
}

// ตัวอย่างวางพระอาทิตย์
const sun = createSun(6, 0xFFD700); // ขนาด 6, สีทอง
sun.position.set(0, 50, -50);       // วางสูงเหนือฉาก
scene.add(sun);


// ฟังก์ชันสร้างก้อนเมฆเดียว
function createCloud() {
  const cloud = new THREE.Group();
  const material = new THREE.MeshLambertMaterial({ color: 0xffffff });

  // สร้างทรงกลม 3–4 ก้อนมาต่อกันให้ดูเหมือนเมฆ
  for (let i = 0; i < 4; i++) {
    const geometry = new THREE.SphereGeometry(4 + Math.random() * 2, 16, 16);
    const sphere = new THREE.Mesh(geometry, material);
    sphere.position.x = i * 3 - 5;
    sphere.position.y = Math.random() * 1.5;
    sphere.position.z = Math.random() * 1.5;
    cloud.add(sphere);
  }

  cloud.position.set(-40, 40, -70); // ตำแหน่งก้อนเมฆบนฟ้า
  return cloud;
}

// เพิ่มเมฆก้อนเดียวลงในฉาก
const cloud = createCloud();
scene.add(cloud);





// หมุนกล้อง
function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}
animate();
 
// ขยาย หด หน้าจอ
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
