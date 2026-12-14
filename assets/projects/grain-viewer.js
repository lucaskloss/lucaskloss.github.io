import { CELL, COLS, ROWS, DT, FEED_HALF_COLS, FEED_HALF_ROWS, createGrainBed } from './grain-model.js';

const viewport = document.querySelector('[data-grain-view]');
const preview = viewport.dataset.grainView === 'preview';
const motion = document.querySelector('[data-grain-motion]');
const inflow = document.querySelector('#grain-inflow');
const outflow = document.querySelector('#grain-outflow');

async function mount() {
  const THREE = await import('three');
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, preview ? 1.5 : 2));
  renderer.setClearColor(new THREE.Color(getComputedStyle(viewport).getPropertyValue('--project-scene-bg').trim()));
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
  camera.position.set(8, 13, 22);
  camera.lookAt(0, 2.2, 0);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8a8a8a, 2.1));
  const sun = new THREE.DirectionalLight(0xffffff, 2.4);
  sun.position.set(-7, 12, 6);
  scene.add(sun);

  const width = (COLS - 1) * CELL;
  const depth = (ROWS - 1) * CELL;
  const feedWidth = (2 * FEED_HALF_COLS + 1) * CELL;
  const feedDepth = (2 * FEED_HALF_ROWS + 1) * CELL;
  const chuteY = 6;
  const steel = new THREE.MeshStandardMaterial({ color: 0x757575, metalness: 0.35, roughness: 0.55 });
  const outlet = new THREE.MeshStandardMaterial({ color: 0x424242, metalness: 0.35, roughness: 0.55 });
  function beam(w, h, d, x, y, z, material = steel) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
    mesh.position.set(x, y, z);
    scene.add(mesh);
  }
  beam(width + 0.35, 0.24, depth + 0.32, 0, -0.15, 0);
  beam(width + 0.35, 0.14, 0.2, 0, 0, depth / 2 + 0.12, outlet);
  for (const sign of [-1, 1]) {
    beam(0.14, 0.5, depth, sign * (width / 2 + 0.07), 0.12, 0);
    beam(0.15, 0.48, feedDepth, sign * feedWidth / 2, chuteY + 0.24, 0);
    beam(feedWidth + 0.15, 0.48, 0.15, 0, chuteY + 0.24, sign * feedDepth / 2);
  }
  beam(width, 0.5, 0.14, 0, 0.12, -depth / 2);
  beam(width + 0.4, 0.15, 0.7, 0, -1, depth / 2 + 0.45);

  // Join the exposed perimeter to the tray floor so the cutaway shows depth.
  const terrain = new THREE.PlaneGeometry(width, depth, COLS - 1, ROWS - 1);
  terrain.rotateX(-Math.PI / 2);
  const top = terrain.getAttribute('position');
  const rim = [];
  for (let x = 0; x < COLS; x++) rim.push(x);
  for (let z = 1; z < ROWS; z++) rim.push(z * COLS + COLS - 1);
  for (let x = COLS - 2; x >= 0; x--) rim.push((ROWS - 1) * COLS + x);
  for (let z = ROWS - 2; z > 0; z--) rim.push(z * COLS);
  const skirt = new THREE.BufferGeometry();
  const side = new THREE.Float32BufferAttribute(new Float32Array(rim.length * 6), 3);
  const indices = [];
  rim.forEach((cell, i) => {
    const a = i * 2;
    const b = ((i + 1) % rim.length) * 2;
    for (const v of [a, a + 1]) side.setXYZ(v, top.getX(cell), 0, top.getZ(cell));
    indices.push(a, b, a + 1, b, b + 1, a + 1);
  });
  skirt.setIndex(indices);
  skirt.setAttribute('position', side);
  scene.add(new THREE.Mesh(skirt, new THREE.MeshStandardMaterial({ color: 0xb47a36, side: THREE.DoubleSide })));
  const colors = new THREE.Float32BufferAttribute(new Float32Array(top.count * 3), 3);
  terrain.setAttribute('color', colors);
  scene.add(new THREE.Mesh(terrain, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1 })));
  const ochre = new THREE.Color(0xc78d3c);
  const gold = new THREE.Color(0xffdb86);
  const tint = new THREE.Color();
  const fleck = Array.from({ length: top.count }, () => Math.random() * 0.15);
  let bed = createGrainBed({ empty: true });
  const timeScale = 8;

  // These few falling kernels indicate the source and sink; the grid carries the mass.
  const feedCount = 200;
  const kernels = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 6, 4),
    new THREE.MeshStandardMaterial({ color: 0xf8c76b }), feedCount + 6 * COLS);
  kernels.frustumCulled = false;
  scene.add(kernels);
  const pose = new THREE.Object3D();
  const samples = Array.from({ length: kernels.count }, () => Array.from({ length: 4 }, () => Math.random()));
  let elapsed = 0;
  let feedScale = 1, outletScale = 1;
  function updateBed() {
    for (let i = 0; i < top.count; i++) {
      const h = bed.heights[Math.floor(i / COLS)][i % COLS];
      top.setY(i, h);
      tint.copy(ochre).lerp(gold, Math.min(1, h / chuteY + fleck[i]));
      tint.lerp(steel.color, Math.max(0, 1 - h / 0.035));
      colors.setXYZ(i, tint.r, tint.g, tint.b);
    }
    rim.forEach((cell, i) => side.setY(2 * i, top.getY(cell)));
    top.needsUpdate = side.needsUpdate = colors.needsUpdate = true;
    terrain.computeVertexNormals();
    skirt.computeVertexNormals();

    samples.forEach(([u, v, phase, density], i) => {
      const isFeed = i < feedCount;
      const t = (phase + elapsed * (isFeed ? 1.4 : 2.1)) % 1;
      let visible;
      if (isFeed) {
        const x = (u - 0.5) * feedWidth;
        const z = (v - 0.5) * feedDepth;
        const h = bed.heights[Math.round(z / CELL + (ROWS - 1) / 2)][Math.round(x / CELL + (COLS - 1) / 2)];
        pose.position.set(x, chuteY - (chuteY - h) * t * t, z);
        visible = elapsed > 0 && density < feedScale / 2 && h < chuteY;
      } else {
        const col = (i - feedCount) % COLS;
        pose.position.set((col - (COLS - 1) / 2 + 0.6 * (u - 0.5)) * CELL,
          -0.08 - 0.84 * t * t, depth / 2 + 0.16 + 0.4 * t);
        visible = density < outletScale / 2 && bed.heights[ROWS - 1][col] > 1e-4;
      }
      pose.scale.set(0.042, 0.08, 0.038).multiplyScalar(visible ? 1 : 0);
      pose.rotation.z = 0.65 * Math.sin(phase * 10 + 4 * t);
      pose.updateMatrix();
      kernels.setMatrixAt(i, pose.matrix);
    });
    kernels.instanceMatrix.needsUpdate = true;
  }

  function draw() { renderer.render(scene, camera); }
  function resize() {
    const w = viewport.clientWidth, h = viewport.clientHeight;
    if (!w || !h) return;
    const aspect = w / h;
    const halfHeight = Math.max(5.8, 8.4 / aspect);
    camera.left = -aspect * halfHeight;
    camera.right = aspect * halfHeight;
    camera.top = halfHeight;
    camera.bottom = -halfHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    draw();
  }
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let playing = preview && !reduced.matches;
  let visible = false;
  let frame = null, previous = null, pending = 0;
  function tick(now) {
    pending += previous === null ? 0 : timeScale * Math.min((now - previous) / 1000, 0.12);
    previous = now;
    if (pending >= DT) {
      while (pending >= DT) {
        bed.step(feedScale, outletScale);
        elapsed += DT / timeScale;
        pending -= DT;
      }
      updateBed();
      draw();
    }
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    if (motion) motion.textContent = playing ? 'Pause simulation' : 'Play simulation';
    if (playing && visible && !document.hidden) frame ??= requestAnimationFrame(tick);
    else {
      cancelAnimationFrame(frame);
      frame = previous = null;
    }
  }
  motion?.addEventListener('click', () => { playing = !playing; sync(); });
  if (inflow && outflow) {
    function syncRates() {
      feedScale = inflow.valueAsNumber / 100;
      outletScale = outflow.valueAsNumber / 100;
      for (const slider of [inflow, outflow]) {
        document.querySelector(`output[for="${slider.id}"]`).value = `${slider.value}%`;
        slider.setAttribute('aria-valuetext', `${slider.value}% of default`);
      }
    }
    function refreshRates() {
      syncRates();
      updateBed();
      draw();
    }
    inflow.addEventListener('input', refreshRates);
    outflow.addEventListener('input', refreshRates);
    document.querySelector('[data-grain-reset]').addEventListener('click', () => {
      bed = createGrainBed({ empty: true });
      pending = elapsed = 0;
      previous = null;
      inflow.value = inflow.defaultValue;
      outflow.value = outflow.defaultValue;
      refreshRates();
    });
    syncRates();
  }
  reduced.addEventListener('change', ({ matches }) => {
    if (preview || matches) playing = !matches;
    sync();
  });
  document.addEventListener('visibilitychange', sync);
  renderer.domElement.setAttribute('role', 'img');
  renderer.domElement.setAttribute('aria-label', 'Cutaway of a wheat bed with grain entering at the center and leaving along the front edge');
  updateBed();
  resize();
  viewport.append(renderer.domElement);

  if (!preview) document.querySelector('.grain-controls').hidden = false;
  sync();
  new ResizeObserver(resize).observe(viewport);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }).observe(viewport);
}

new IntersectionObserver(([entry], observer) => {
  if (!entry.isIntersecting) return;
  observer.disconnect();
  mount().catch(error => {
    const status = document.querySelector('[data-grain-status]');
    if (status) status.textContent = 'The live view could not load. It requires WebGL 2 and access to Three.js.';
    console.warn('Grain simulation unavailable:', error);
  });
}, { rootMargin: '160px' }).observe(viewport);
