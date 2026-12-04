
import * as THREE from 'three';
import './style.css';
const app = document.querySelector('#app');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x050b18);
scene.fog = new THREE.Fog(0x050b18, 18, 48);
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  100
);
camera.position.set(0, 2, 8);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
app.appendChild(renderer.domElement);

// iluminacion 
scene.add(new THREE.AmbientLight(0xffffff, 0.65));
const mainLight = new THREE.DirectionalLight(0xffffff, 2);
mainLight.position.set(4, 10, 6);
mainLight.castShadow = true;
mainLight.shadow.mapSize.set(2048, 2048);
scene.add(mainLight);

const blueLight = new THREE.PointLight(0x0088ff, 30, 14);
blueLight.position.set(-10, 4, -3);
scene.add(blueLight);

const cyanLight = new THREE.PointLight(0x00ffff, 28, 14);
cyanLight.position.set(0, 4, -3);
scene.add(cyanLight);

const purpleLight = new THREE.PointLight(0x9933ff, 30, 14);
purpleLight.position.set(10, 4, -3);
scene.add(purpleLight);

// piso, pared y techo
const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(30, 20),
  new THREE.MeshStandardMaterial({
    color: 0x17263d,
    roughness: 0.8,
    metalness: 0.2
  })
);

floor.rotation.x = -Math.PI / 2;
floor.receiveShadow = true;
scene.add(floor);

const wallMaterial = new THREE.MeshStandardMaterial({
  color: 0x24364f,
  roughness: 0.7
});

function createWall(x, y, z, width, height, depth) {
  const wall = new THREE.Mesh(
    new THREE.BoxGeometry(width, height, depth),
    wallMaterial
  );

  wall.position.set(x, y, z);
  wall.receiveShadow = true;
  scene.add(wall);
}
createWall(0, 2.5, -10, 30, 5, 0.5);
createWall(-15, 2.5, 0, 0.5, 5, 20);
createWall(15, 2.5, 0, 0.5, 5, 20);

// divisiones de las estaciones 
createWall(-5, 2.5, -6.5, 0.4, 5, 7);
createWall(-5, 2.5, 6.5, 0.4, 5, 7);
createWall(5, 2.5, -6.5, 0.4, 5, 7);
createWall(5, 2.5, 6.5, 0.4, 5, 7);

// techo
const ceiling = new THREE.Mesh(
  new THREE.BoxGeometry(30, 0.3, 20),
  new THREE.MeshStandardMaterial({
    color: 0x101c30,
    metalness: 0.3,
    roughness: 0.6
  })
);

ceiling.position.set(0, 5, 0);
scene.add(ceiling);

// letreros
function createLabel(text, x, y, z, color = '#42baff') {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');

  canvas.width = 1024;
  canvas.height = 256;

  context.fillStyle = '#071426';
  context.fillRect(0, 0, 1024, 256);

  context.strokeStyle = color;
  context.lineWidth = 12;
  context.strokeRect(8, 8, 1008, 240);

  context.fillStyle = color;
  context.font = 'bold 48px Arial';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillText(text, 512, 128);
  const texture = new THREE.CanvasTexture(canvas);
  const label = new THREE.Mesh(
    new THREE.PlaneGeometry(5.5, 1.35),
    new THREE.MeshBasicMaterial({
      map: texture,
      side: THREE.DoubleSide
    })
  );
  label.position.set(x, y, z);
  scene.add(label);
}
createLabel('ESTACION 1 - INFRAESTRUCTURA DE RED', -10, 4, -9.65);
createLabel('ESTACION 2 - COMPUTACION EN LA NUBE', 0, 4, -9.65);
createLabel('ESTACION 3 - CIBERSEGURIDAD', 10, 4, -9.65, '#bd8cff');

// interaciones 
const interactiveObjects = [];
const raycaster = new THREE.Raycaster();
const screenCenter = new THREE.Vector2(0, 0);

function registerInteractive(object, title, description, action = null) {
  object.userData.title = title;
  object.userData.description = description;
  object.userData.action = action;

  interactiveObjects.push(object);
}
//panel
const interactionPanel = document.createElement('div');
interactionPanel.id = 'interaction-panel';
interactionPanel.style.display = 'none';

interactionPanel.innerHTML = `
  <h2 id="panel-title">Información</h2>
  <p id="panel-description"></p>
  <button id="close-panel" type="button">Cerrar</button>
`;

app.appendChild(interactionPanel);
const panelTitle = interactionPanel.querySelector('#panel-title');
const panelDescription = interactionPanel.querySelector('#panel-description');
const closeButton = interactionPanel.querySelector('#close-panel');
function showPanel(title, description) {
  panelTitle.textContent = title;
  panelDescription.textContent = description;
  interactionPanel.style.display = 'block';
}

function closeInfoPanel() {
  interactionPanel.style.display = 'none';
}
closeButton.addEventListener('click', closeInfoPanel);

//totem academico
function createAcademicTotem() {
  const totem = new THREE.Group();

  const navy = new THREE.MeshStandardMaterial({
    color: 0x073b78,
    metalness: 0.55,
    roughness: 0.3
  });
  const silver = new THREE.MeshStandardMaterial({
    color: 0xb8d9f2,
    metalness: 0.75,
    roughness: 0.25
  });

  // base
  const base = new THREE.Mesh(
    new THREE.BoxGeometry(2.5, 0.22, 0.9),
    silver
  );
  base.position.y = 0.11;
  base.castShadow = true;
  base.receiveShadow = true;
  totem.add(base);

  // soporte
  const support = new THREE.Mesh(
    new THREE.BoxGeometry(1.75, 0.18, 0.62),
    navy
  );
  support.position.y = 0.31;
  support.castShadow = true;
  totem.add(support);

  // cuerpo principal
  const board = new THREE.Mesh(
    new THREE.BoxGeometry(2.45, 3.65, 0.28),
    navy
  );
  board.position.y = 2.22;
  board.castShadow = true;
  board.receiveShadow = true;
  totem.add(board);

  // panel frontal con información y logotipos
  const canvas = document.createElement('canvas');
  canvas.width = 1000;
  canvas.height = 1500;
  const ctx = canvas.getContext('2d');

  function drawPanel() {
    const bg = ctx.createLinearGradient(0, 0, 1000, 1500);
    bg.addColorStop(0, '#ffffff');
    bg.addColorStop(1, '#dceeff');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1000, 1500);

    // encabezado
    ctx.fillStyle = '#073b78';
    ctx.fillRect(0, 0, 1000, 250);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.font = 'bold 43px Arial';
    ctx.fillText('INSTITUTO TECNOLÓGICO SUPERIOR', 500, 75);
    ctx.font = 'bold 35px Arial';
    ctx.fillText('DE FELIPE CARRILLO PUERTO', 500, 140);
    ctx.font = '28px Arial';
    ctx.fillText('AA proyecto de asignatura', 500, 205);

    // recuadros para los logotipos
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(95, 285, 365, 220);
    ctx.fillRect(540, 285, 365, 220);
    ctx.strokeStyle = '#8abde8';
    ctx.lineWidth = 5;
    ctx.strokeRect(95, 285, 365, 220);
    ctx.strokeRect(540, 285, 365, 220);

    // datos del alumno
    ctx.fillStyle = '#073b78';
    ctx.font = 'bold 39px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('DATOS DEL ALUMNO', 500, 570);

    const rows = [
      ['NOMBRE', 'Kelvin baltazar Pino Ake'],
      ['ASIGNATURA', 'Graficación'],
      ['SEMESTRE', '3er semestre'],
      ['GRUPO', 'J3'],
      ['CARRERA', 'Ingeniería en Sistemas Computacionales'],
      ['DOCENTE', 'MTI. Paloma Góngora Sabido']
    ];

    let y = 650;
    for (const [label, value] of rows) {
      ctx.textAlign = 'left';
      ctx.fillStyle = '#07529a';
      ctx.font = 'bold 25px Arial';
      ctx.fillText(label, 105, y);
      ctx.fillStyle = '#142b45';
      ctx.font = value.length > 32 ? '25px Arial' : '31px Arial';
      ctx.fillText(value, 105, y + 42, 790);
      ctx.strokeStyle = '#a9cbe8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(105, y + 62);
      ctx.lineTo(895, y + 62);
      ctx.stroke();
      y += 128;
    }

    // Pie
    ctx.fillStyle = '#073b78';
    ctx.fillRect(0, 1400, 1000, 100);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.font = 'bold 26px Arial';
    ctx.fillText('INGENIERÍA EN SISTEMAS COMPUTACIONALES', 500, 1460);
  }
  drawPanel();
  const loader = new THREE.TextureLoader();
  const logoFiles = [
    { url: `${import.meta.env.BASE_URL}logo-instituto.webp`, x: 95, y: 285, w: 365, h: 220 },
    { url: `${import.meta.env.BASE_URL}logo-carrera.webp`, x: 540, y: 285, w: 365, h: 220 }
  ];
  let loaded = 0;
  logoFiles.forEach((item) => {
    loader.load(
      item.url,
      (texture) => {
        const image = texture.image;
        const scale = Math.min(item.w / image.width, item.h / image.height);
        const width = image.width * scale;
        const height = image.height * scale;
        ctx.drawImage(
          image,
          item.x + (item.w - width) / 2,
          item.y + (item.h - height) / 2,
          width,
          height
        );
        loaded++;
        if (loaded === logoFiles.length) panelTexture.needsUpdate = true;
      },
      undefined,
      () => {
        console.warn(`No se pudo cargar el logotipo: ${item.url}`);
        loaded++;
        if (loaded === logoFiles.length) panelTexture.needsUpdate = true;
      }
    );
  });

  const panelTexture = new THREE.CanvasTexture(canvas);
  panelTexture.colorSpace = THREE.SRGBColorSpace;

  const frontPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(2.25, 3.38),
    new THREE.MeshBasicMaterial({ map: panelTexture })
  );
  frontPanel.position.set(0, 2.22, 0.151);
  totem.add(frontPanel);

  // Bordes luminosos
  const edgeMaterial = new THREE.MeshBasicMaterial({ color: 0x55caff });
  for (const x of [-1.19, 1.19]) {
    const edge = new THREE.Mesh(
      new THREE.BoxGeometry(0.035, 3.48, 0.035),
      edgeMaterial
    );
    edge.position.set(x, 2.22, 0.17);
    totem.add(edge);
  }
  totem.position.set(0, 0, 5.8);
  scene.add(totem);

  registerInteractive(
    totem,
    'Tótem académico - Kelvin baltazar Pino Ake',
    'Instituto Tecnológico Superior Felipe Carrillo Puerto. Asignatura: Graficación. Semestre: 3.er semestre. Grupo: J3. Carrera: Ingeniería en Sistemas Computacionales. Docente: MTI. Paloma Góngora Sabido.'
  );

  return totem;
}

const academicTotem = createAcademicTotem();

// estacion 1 infraestructura de red 
function createServer(x, z, number) {
  const server = new THREE.Group();

  const body = new THREE.Mesh(
    new THREE.BoxGeometry(1.15, 2.8, 0.9),
    new THREE.MeshStandardMaterial({
      color: 0x101820,
      metalness: 0.8,
      roughness: 0.3
    })
  );

  body.position.y = 1.4;
  body.castShadow = true;
  body.receiveShadow = true;
  server.add(body);

  for (let i = 0; i < 5; i++) {
    const slot = new THREE.Mesh(
      new THREE.BoxGeometry(0.72, 0.035, 0.025),
      new THREE.MeshBasicMaterial({ color: 0x263d55 })
    );
    slot.position.set(0, 2.25 - i * 0.42, 0.465);
    server.add(slot);
    const led = new THREE.Mesh(
      new THREE.SphereGeometry(0.045, 10, 10),
      new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0x00d9ff : 0x00ff88
      })
    )
    led.position.set(0.38, 2.25 - i * 0.42, 0.49);
    server.add(led);
  }
  server.position.set(x, 0, z);
  scene.add(server);
  registerInteractive(
    server,
    `Servidor de datos ${number}`,
    'Un servidor almacena, procesa y distribuye información a otros dispositivos conectados a la red. En un centro de datos varios servidores trabajan juntos para ofrecer servicios y mantener disponible la información.'
  );

  return server;
}
createServer(-13, -5, 1);
createServer(-11, -5, 2);
createServer(-9, -5, 3);
createServer(-13, -2, 4);
createServer(-11, -2, 5);
createServer(-9, -2, 6);

// router y switch
function createNetworkDevice(x, z, color, name, description) {
  const device = new THREE.Group();

  const body = new THREE.Mesh(
    new THREE.BoxGeometry(2, 0.35, 1),
    new THREE.MeshStandardMaterial({
      color: 0x182b40,
      metalness: 0.8,
      roughness: 0.3
    })
  );

  body.castShadow = true;
  device.add(body);

  for (let i = 0; i < 6; i++) {
    const led = new THREE.Mesh(
      new THREE.BoxGeometry(0.1, 0.06, 0.04),
      new THREE.MeshBasicMaterial({ color })
    );

    led.position.set(-0.7 + i * 0.25, 0.05, 0.52);
    device.add(led);
  }
  device.position.set(x, 1.2, z);
  scene.add(device);
  registerInteractive(device, name, description);
  return device;
}
createNetworkDevice(
  -11,
  -3,
  0x00ff88,
  'Router principal',
  'El router conecta diferentes redes y dirige los paquetes de datos hacia su destino. Permite que los equipos se comuniquen con otras redes y con Internet.'
);
createNetworkDevice(
  -11,
  -1,
  0x00aaff,
  'Switch de red',
  'El switch conecta varios dispositivos dentro de una misma red local. Recibe los datos y los envía al dispositivo correspondiente.'
);

// estacion  2 computacion en la nube 
const cloudGroup = new THREE.Group();
const cloudMaterial = new THREE.MeshStandardMaterial({
  color: 0x36aaff,
  emissive: 0x063b88,
  emissiveIntensity: 1.2,
  metalness: 0.3,
  roughness: 0.3
});

function cloudPart(x, y, z, scale) {
  const sphere = new THREE.Mesh(
    new THREE.SphereGeometry(scale, 24, 24),
    cloudMaterial
  );

  sphere.position.set(x, y, z);
  cloudGroup.add(sphere);
}

cloudPart(-0.8, 0, 0, 0.8);
cloudPart(0, 0.4, 0, 1);
cloudPart(0.8, 0, 0, 0.8);
cloudPart(0, -0.2, 0, 0.8);

cloudGroup.position.set(0, 3, -3);
scene.add(cloudGroup);

registerInteractive(
  cloudGroup,
  'Computación en la nube',
  'La computación en la nube permite almacenar archivos, ejecutar aplicaciones y utilizar servicios mediante servidores conectados a Internet. Los usuarios pueden acceder a sus datos desde diferentes dispositivos.'
);

// almacenamiento
function createStorage(x, z) {
  const storage = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(2, 1.6, 1),
    new THREE.MeshStandardMaterial({
      color: 0x153c59,
      metalness: 0.7,
      roughness: 0.3
    })
  );

  body.position.y = 0.8;
  body.castShadow = true;
  storage.add(body);

  for (let i = 0; i < 3; i++) {
    const light = new THREE.Mesh(
      new THREE.SphereGeometry(0.07, 12, 12),
      new THREE.MeshBasicMaterial({ color: 0x00ffff })
    );

    light.position.set(-0.5 + i * 0.5, 1.3, 0.52);
    storage.add(light);
  }

  storage.position.set(x, 0, z);
  scene.add(storage);

  registerInteractive(
    storage,
    'Almacenamiento en la nube',
    'Los sistemas de almacenamiento guardan documentos, imágenes, bases de datos y otros archivos en servidores. La información puede recuperarse cuando un usuario autorizado la necesita.'
  );
}
createStorage(0, -1);
// estacion 3 ciberseguridad 
let firewallActive = true;
let firewallLed;
let firewallPanel;

function createFirewall(x, z) {
  const firewall = new THREE.Group();

  const body = new THREE.Mesh(
    new THREE.BoxGeometry(2.5, 2, 0.5),
    new THREE.MeshStandardMaterial({
      color: 0x172b45,
      metalness: 0.8,
      roughness: 0.3
    })
  );

  body.position.y = 1.5;
  body.castShadow = true;
  firewall.add(body);
  firewallPanel = new THREE.Mesh(
    new THREE.BoxGeometry(1.8, 0.3, 0.08),
    new THREE.MeshBasicMaterial({ color: 0x00ff88 })
  );
  firewallPanel.position.set(0, 1.8, 0.3);
  firewall.add(firewallPanel);
  firewallLed = new THREE.Mesh(
    new THREE.SphereGeometry(0.12, 16, 16),
    new THREE.MeshBasicMaterial({ color: 0x00ff88 })
  );
  firewallLed.position.set(0, 1, 0.3);
  firewall.add(firewallLed);
  firewall.position.set(x, 0, z);
  scene.add(firewall);
  registerInteractive(
    firewall,
    'Firewall de seguridad',
    'El firewall supervisa el tráfico de red y ayuda a bloquear conexiones no autorizadas. Presiona E para cambiar el estado de protección.',
    () => {
      firewallActive = !firewallActive;
      const color = firewallActive ? 0x00ff88 : 0xff2222;
      firewallLed.material.color.set(color);
      firewallPanel.material.color.set(color);
      showPanel(
        'Firewall',
        firewallActive
          ? 'Protección activada. El firewall está supervisando las conexiones.'
          : 'Protección desactivada. La red ya no cuenta con esta barrera de filtrado.'
      );
    }
  );
  return firewall;
}
createFirewall(10, -2);

// Escudo de seguridad
const shieldShape = new THREE.Shape();
shieldShape.moveTo(0, 1.5);
shieldShape.lineTo(1, 1);
shieldShape.lineTo(0.8, -0.5);
shieldShape.lineTo(0, -1.2);
shieldShape.lineTo(-0.8, -0.5);
shieldShape.lineTo(-1, 1);
shieldShape.closePath();
const shield = new THREE.Mesh(
  new THREE.ShapeGeometry(shieldShape),
  new THREE.MeshBasicMaterial({
    color: 0x00aaff,
    side: THREE.DoubleSide
  })
);
shield.position.set(10, 3.5, -4);
scene.add(shield);
registerInteractive(
  shield,
  'Protección de datos',
  'La ciberseguridad utiliza herramientas y procedimientos para proteger la información contra accesos no autorizados, ataques y pérdida de datos'
);
// mesas y monitores 
function createTable(x, z) {
  const table = new THREE.Group();
  const material = new THREE.MeshStandardMaterial({
    color: 0x263b52,
    metalness: 0.65,
    roughness: 0.35
  });
  const top = new THREE.Mesh(
    new THREE.BoxGeometry(3, 0.15, 1.5),
    material
  );
  top.position.y = 1.2;
  top.castShadow = true;
  table.add(top);
  for (const px of [-1.3, 1.3]) {
    for (const pz of [-0.55, 0.55]) {
      const leg = new THREE.Mesh(
        new THREE.BoxGeometry(0.12, 1.2, 0.12),
        material
      );
      leg.position.set(px, 0.6, pz);
      table.add(leg);
    }
  }
  table.position.set(x, 0, z);
  scene.add(table);
}
createTable(-10, 3);
createTable(0, 3);
createTable(10, 3);
function createMonitor(x, z, color, title, description) {
  const monitor = new THREE.Group();
  const frame = new THREE.Mesh(
    new THREE.BoxGeometry(1.4, 0.9, 0.12),
    new THREE.MeshStandardMaterial({
      color: 0x101820,
      metalness: 0.7,
      roughness: 0.3
    })
  );
  frame.position.y = 1.85;
  monitor.add(frame);
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(1.2, 0.7),
    new THREE.MeshBasicMaterial({ color })
  );
  screen.position.set(0, 1.85, 0.066);
  monitor.add(screen);
  const stand = new THREE.Mesh(
    new THREE.BoxGeometry(0.12, 0.45, 0.12),
    new THREE.MeshStandardMaterial({
      color: 0x53677d,
      metalness: 0.8
    })
  );
  stand.position.y = 1.42;
  monitor.add(stand);
  monitor.position.set(x, 0, z);
  scene.add(monitor);
  registerInteractive(monitor, title, description);
}
createMonitor(
  -10,
  3,
  0x00aaff,
  'Monitor de infraestructura',
  'Este monitor representa la supervisión de servidores, dispositivos de red y conexiones. Permite observar el estado de los equipos.'
);
createMonitor(
  0,
  3,
  0x00ff99,
  'Monitor de servicios en la nube',
  'Desde este equipo se pueden representar servicios de almacenamiento, procesamiento y acceso remoto a la información.'
);
createMonitor(
  10,
  3,
  0x9b59ff,
  'Monitor de ciberseguridad',
  'Este monitor representa la supervisión de alertas, conexiones sospechosas y eventos de seguridad dentro de una red.'
);
// particulas de transmision de datos 
const particles = [];
const particleGeometry = new THREE.SphereGeometry(0.07, 8, 8);
const particleMaterial = new THREE.MeshBasicMaterial({
  color: 0x00ffff
});

for (let i = 0; i < 30; i++) {
  const particle = new THREE.Mesh(
    particleGeometry,
    particleMaterial
  );

  particle.position.set(
    -13 + Math.random() * 26,
    2 + Math.random() * 2,
    -4
  );

  particle.userData.speed = 0.025 + Math.random() * 0.04;
  scene.add(particle);
  particles.push(particle);
}
// controles 
let tourActive = false;
let tourIndex = 0;
let tourStartTime = 0;
let tourPanelShown = false;
const keys = {};
let yaw = 0;
let pitch = 0;
let pointerLocked = false;
const movementSpeed = 0.12;

// interacion con los objetos 
function interact() {
  if (tourActive) return;

  raycaster.setFromCamera(screenCenter, camera);
  const intersections = raycaster.intersectObjects(
    interactiveObjects,
    true
  );
  if (intersections.length === 0) {
    showPanel(
      'Sin objeto seleccionado',
      'Coloca el centro de la pantalla sobre un servidor, monitor o equipo y presiona E.'
    );
    return;
  }
  let selected = intersections[0].object;

  // Buscar el grupo registrado como objeto interactivo
  while (selected && !selected.userData.title) {
    selected = selected.parent;
  }
  if (!selected || !selected.userData.title) {
    showPanel(
      'Objeto no reconocido',
      'Intenta apuntar directamente al objeto.'
    );
    return;
  }

  if (intersections[0].distance > 8) {
    showPanel(
      'Objeto lejano',
      'Acércate al objeto para poder consultar su información.'
    );
    return;
  }

  if (selected.userData.action) {
    selected.userData.action();
  } else {
    showPanel(
      selected.userData.title,
      selected.userData.description
    );
  }
}

// controles 
renderer.domElement.addEventListener('click', () => {
  if (!tourActive && interactionPanel.style.display !== 'block') {
    renderer.domElement.requestPointerLock();
  }
});
// detectar el bloqueo del cursor
document.addEventListener('pointerlockchange', () => {
  pointerLocked =
    document.pointerLockElement === renderer.domElement;
});
// detectar errores de bloqueo
document.addEventListener('pointerlockerror', () => {
  console.error('No se pudo activar el control del ratón.');
});
// movimiento del ratón
document.addEventListener('mousemove', (event) => {
  if (!pointerLocked || tourActive) return;
  yaw -= event.movementX * 0.002;
  pitch -= event.movementY * 0.002;
  pitch = Math.max(-1.4, Math.min(1.4, pitch));
  camera.rotation.order = 'YXZ';
  camera.rotation.y = yaw;
  camera.rotation.x = pitch;
});

// teclado
document.addEventListener('keydown', (event) => {
  const movementKeys = [
    'KeyW',
    'KeyA',
    'KeyS',
    'KeyD',
    'ArrowUp',
    'ArrowDown',
    'ArrowLeft',
    'ArrowRight'
  ];
  if (movementKeys.includes(event.code)) {
    event.preventDefault();
  }
  keys[event.code] = true;
  if (event.code === 'KeyE' && !event.repeat) {
    interact();
  }
  if (event.code === 'Escape') {
    closeInfoPanel();
  }
});
document.addEventListener('keyup', (event) => {
  keys[event.code] = false;
});
window.addEventListener('blur', () => {
  Object.keys(keys).forEach((key) => {
    keys[key] = false;
  });
});
// movimiento del jugador
function movePlayer() {
  if (!pointerLocked || tourActive) return;

  const direction = new THREE.Vector3();

  if (keys['KeyW'] || keys['ArrowUp']) {
    direction.z -= 1;
  }

  if (keys['KeyS'] || keys['ArrowDown']) {
    direction.z += 1;
  }

  if (keys['KeyA'] || keys['ArrowLeft']) {
    direction.x -= 1;
  }

  if (keys['KeyD'] || keys['ArrowRight']) {
    direction.x += 1;
  }
  if (direction.lengthSq() > 0) {
    direction.normalize();
    direction.applyAxisAngle(
      new THREE.Vector3(0, 1, 0),
      yaw
    );
    camera.position.addScaledVector(direction, movementSpeed);
  }
  camera.position.x = THREE.MathUtils.clamp(
    camera.position.x,
    -14,
    14
  );
  camera.position.z = THREE.MathUtils.clamp(
    camera.position.z,
    -9,
    9
  );

  camera.position.y = 2;
}
// titulo
const projectTitle = document.createElement('div');
projectTitle.id = 'project-title';
projectTitle.innerHTML = `
  <h1>Centro de Datos y Ciberseguridad</h1>

`;

app.appendChild(projectTitle);
const instructions = document.createElement('div');
instructions.id = 'instructions';
instructions.innerHTML = `
  <strong>Controles:</strong>
  WASD: Moverse |
  Ratón: Mirar |
  E: Interactuar |
  ESC: Liberar cursor
`;

app.appendChild(instructions);
const crosshair = document.createElement('div');
crosshair.id = 'crosshair';
app.appendChild(crosshair);


// recorrigo guiado
const tourStops = [
  {
    position: new THREE.Vector3(-10, 2, 1),
    target: new THREE.Vector3(-10, 2, -4),
    title: 'Estación 1: Infraestructura de red',
    description: 'Conoce los servidores, routers y switches que permiten conectar los dispositivos y transmitir información.'
  },
  {
    position: new THREE.Vector3(0, 2, 2),
    target: new THREE.Vector3(0, 3, -3),
    title: 'Estación 2: Computación en la nube',
    description: 'Observa cómo los servidores permiten almacenar y procesar información mediante servicios en la nube.'
  },
  {
    position: new THREE.Vector3(10, 2, 2),
    target: new THREE.Vector3(10, 3, -3),
    title: 'Estación 3: Ciberseguridad',
    description: 'Conoce herramientas como el firewall y los mecanismos que ayudan a proteger los datos.'
  }
];

const tourButton = document.createElement('button');
tourButton.id = 'tour-button';
tourButton.textContent = 'Iniciar recorrido guiado';
app.appendChild(tourButton);

// guardar posición inicial para el recorrido
const tourInitialPosition = new THREE.Vector3();
function startTour() {
  tourActive = true;
  tourIndex = 0;
  tourStartTime = performance.now();
  tourPanelShown = false;
  tourInitialPosition.copy(camera.position);
  if (document.pointerLockElement) {
    document.exitPointerLock();
  }
  closeInfoPanel();
}
tourButton.addEventListener('click', () => {
  if (tourActive) {
    tourActive = false;
    tourButton.textContent = 'Iniciar recorrido guiado';
    closeInfoPanel();
  } else {
    startTour();
    tourButton.textContent = 'Detener recorrido';
  }
});
// actualizar recorrido
function updateTour() {
  if (!tourActive) return;
  const stop = tourStops[tourIndex];
  const elapsed = performance.now() - tourStartTime;
  const duration = 4000;
  const pauseDuration = 3500;
  const progress = Math.min(elapsed / duration, 1);
  const smoothProgress =
    progress * progress * (3 - 2 * progress);
  const previousPosition = tourIndex === 0
    ? tourInitialPosition
    : tourStops[tourIndex - 1].position;
  camera.position.lerpVectors(
    previousPosition,
    stop.position,
    smoothProgress
  );
  const targetQuaternion =
    new THREE.Quaternion().setFromRotationMatrix(
      new THREE.Matrix4().lookAt(
        camera.position,
        stop.target,
        new THREE.Vector3(0, 1, 0)
      )
    );
  camera.quaternion.slerp(targetQuaternion, 0.06);
  if (progress >= 1 && !tourPanelShown) {
    showPanel(stop.title, stop.description);
    tourPanelShown = true;
  }
  if (elapsed >= duration + pauseDuration) {
    closeInfoPanel();
    tourIndex++;
    if (tourIndex >= tourStops.length) {
      tourActive = false;
      tourButton.textContent = 'Iniciar recorrido guiado';
      showPanel(
        'Recorrido finalizado',
        'Has visitado las tres estaciones del Centro de Datos y Ciberseguridad.'
      );
      return;
    }
    tourStartTime = performance.now();
    tourPanelShown = false;
  }
}
// animacion 
function animate() {
  requestAnimationFrame(animate);
  movePlayer();
  // movimiento de partículas de datos
  particles.forEach((particle) => {
    particle.position.x += particle.userData.speed;

    if (particle.position.x > 14) {
      particle.position.x = -14;
    }
  });
  // animación del escudo
  shield.position.y =
    3.5 + Math.sin(performance.now() * 0.002) * 0.15;
  // animación de la nube
  cloudGroup.rotation.y += 0.002;
  // actualizar recorrido
  updateTour();
  // dibujar escena
  renderer.render(scene, camera);
}
animate();
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(
    window.innerWidth,
    window.innerHeight
  );
  renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, 2)
  );
});
