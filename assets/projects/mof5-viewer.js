import { CELL_LENGTH, frameworkAtoms, frameworkBonds, methaneSwarm } from "./mof5-model.js";

const viewport = document.querySelector("[data-mof-preview], #mof-viewport");
const preview = viewport.hasAttribute("data-mof-preview");
const status = viewport.querySelector(".mof-status");

async function mountViewer() {
  if (status) status.textContent = "Loading the 3D view…";
  const [THREE, orbitModule] = await Promise.all([
    import("three"),
    preview ? null : import("three/addons/controls/OrbitControls.js"),
  ]);

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  const canvas = renderer.domElement;
  if (!preview) {
    canvas.tabIndex = 0;
    canvas.setAttribute("aria-label", "Interactive MOF-5 unit cell with 50 methane molecules");
    canvas.setAttribute("aria-describedby", "mof-help");
  }
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(getComputedStyle(viewport).getPropertyValue('--project-scene-bg').trim());
  scene.fog = new THREE.Fog(scene.background, 57, 110);
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 150);
  camera.position.set(37, 28, 47);
  camera.lookAt(0, 0, 0);

  scene.add(new THREE.HemisphereLight(0xdceeff, 0x647184, 2));
  const light = new THREE.DirectionalLight(0xffecd0, 2.2);
  light.position.set(12, 20, 8);
  scene.add(light);

  const cellGeometry = new THREE.BoxGeometry(CELL_LENGTH, CELL_LENGTH, CELL_LENGTH);
  const edges = new THREE.LineSegments(
    new THREE.EdgesGeometry(cellGeometry),
    new THREE.LineDashedMaterial({ color: 0x56616e, opacity: 0.7, transparent: true, dashSize: 0.5, gapSize: 0.3 }),
  );
  cellGeometry.dispose();
  edges.computeLineDistances();
  scene.add(edges);

  const sphere = new THREE.SphereGeometry(1, 16, 12);
  const cylinder = new THREE.CylinderGeometry(1, 1, 1, 8);
  const transform = new THREE.Object3D();
  const up = new THREE.Vector3(0, 1, 0);
  const delta = new THREE.Vector3();
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();

  function instances(geometry, count, color = 0xffffff, moving = false) {
    const mesh = new THREE.InstancedMesh(geometry, new THREE.MeshStandardMaterial({ color }), count);
    if (moving) {
      mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      mesh.frustumCulled = false;
    }
    scene.add(mesh);
    return mesh;
  }

  function placeSphere(mesh, index, center, radius) {
    transform.position.copy(center);
    transform.quaternion.identity();
    transform.scale.setScalar(radius);
    transform.updateMatrix();
    mesh.setMatrixAt(index, transform.matrix);
  }

  function placeBond(mesh, index, start, end, radius) {
    delta.subVectors(end, start);
    const length = delta.length();
    transform.position.copy(start).lerp(end, 0.5);
    transform.quaternion.setFromUnitVectors(up, delta.divideScalar(length));
    transform.scale.set(radius, length, radius);
    transform.updateMatrix();
    mesh.setMatrixAt(index, transform.matrix);
  }

  const atoms = frameworkAtoms();
  const atomStyles = {
    Zn: { color: 0x7d80b0, radius: 0.64 },
    O: { color: 0xff0d0d, radius: 0.4 },
    C: { color: 0x202124, radius: 0.36 },
    H: { color: 0xffffff, radius: 0.22 },
  };
  const crystalAtoms = instances(sphere, atoms.length);
  atoms.forEach(({ element, position }, index) => {
    const { color, radius } = atomStyles[element];
    placeSphere(crystalAtoms, index, a.fromArray(position), radius);
    crystalAtoms.setColorAt(index, new THREE.Color(color));
  });

  const bonds = [...frameworkBonds(atoms)];
  const crystalBonds = instances(cylinder, bonds.length, 0x86909b);
  bonds.forEach(([start, end], index) => {
    placeBond(crystalBonds, index, a.fromArray(start), b.fromArray(end), 0.105);
  });

  const { molecules, advance } = methaneSwarm(atoms);
  const tetrahedron = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]]
    .map(([x, y, z]) => new THREE.Vector3(x, y, z).setLength(1.09));
  const carbon = instances(sphere, molecules.length, atomStyles.C.color, true);
  const hydrogen = instances(sphere, molecules.length * 4, atomStyles.H.color, true);
  const methaneBonds = instances(cylinder, molecules.length * 4, 0xffc56d, true);
  const spinAxes = molecules.map(({ spin }) => new THREE.Vector3(...spin));
  const rotation = new THREE.Quaternion();

  function updateMethane() {
    molecules.forEach(({ position, angle }, index) => {
      a.fromArray(position);
      rotation.setFromAxisAngle(spinAxes[index], angle);
      placeSphere(carbon, index, a, 0.53);
      tetrahedron.forEach((offset, hydrogenIndex) => {
        const slot = index * 4 + hydrogenIndex;
        b.copy(offset).applyQuaternion(rotation).add(a);
        placeSphere(hydrogen, slot, b, 0.3);
        placeBond(methaneBonds, slot, a, b, 0.105);
      });
    });
    for (const mesh of [carbon, hydrogen, methaneBonds]) mesh.instanceMatrix.needsUpdate = true;
  }

  const render = () => renderer.render(scene, camera);
  function resize() {
    const width = viewport.clientWidth;
    const height = viewport.clientHeight;
    if (width === 0 || height === 0) return;
    const aspect = width / height;
    const halfHeight = 23.5 / Math.min(1, aspect);
    camera.left = -halfHeight * aspect;
    camera.right = halfHeight * aspect;
    camera.top = halfHeight;
    camera.bottom = -halfHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    render();
  }

  const motion = document.querySelector("#mof-motion");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let playing = !reduceMotion.matches;
  let visible = false;
  let frame = null;
  let lastTime = null;

  function tick(now) {
    if (lastTime !== null) {
      advance(Math.min((now - lastTime) / 1000, 0.04));
      updateMethane();
      render();
    }
    lastTime = now;
    frame = requestAnimationFrame(tick);
  }

  function updatePlayback() {
    if (motion) motion.textContent = playing ? "Pause motion" : "Play motion";
    if (playing && visible && !document.hidden) {
      frame ??= requestAnimationFrame(tick);
    } else {
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
      lastTime = null;
    }
  }

  motion?.addEventListener("click", () => {
    playing = !playing;
    updatePlayback();
  });
  reduceMotion.addEventListener("change", ({ matches }) => {
    if (preview || matches) playing = !matches;
    updatePlayback();
  });
  document.addEventListener("visibilitychange", updatePlayback);

  if (orbitModule) {
    const controls = new orbitModule.OrbitControls(camera, canvas);
    controls.enablePan = false;
    controls.minZoom = 0.75;
    controls.maxZoom = 2.7;
    controls.update();
    controls.saveState();
    controls.addEventListener("change", render);
    document.querySelector("#mof-reset").addEventListener("click", () => controls.reset());

    const orbit = new THREE.Spherical();
    canvas.addEventListener("keydown", (event) => {
      orbit.setFromVector3(camera.position);
      const step = Math.PI / 24;
      switch (event.key) {
        case "ArrowLeft": orbit.theta -= step; break;
        case "ArrowRight": orbit.theta += step; break;
        case "ArrowUp": orbit.phi -= step; break;
        case "ArrowDown": orbit.phi += step; break;
        case "+":
        case "=": camera.zoom = Math.min(controls.maxZoom, camera.zoom * 1.12); break;
        case "-": camera.zoom = Math.max(controls.minZoom, camera.zoom / 1.12); break;
        default: return;
      }
      event.preventDefault();
      camera.position.setFromSpherical(orbit.makeSafe());
      camera.updateProjectionMatrix();
      controls.update();
      render();
    });
  }

  updateMethane();
  viewport.append(canvas);
  resize();
  if (status) {
    status.hidden = true;
    document.querySelector("#mof-controls").hidden = false;
    document.querySelector("#mof-help").hidden = false;
  }

  updatePlayback();
  new ResizeObserver(resize).observe(viewport);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updatePlayback();
  }).observe(viewport);
}

function startViewer() {
  mountViewer().catch((error) => {
    viewport.querySelector("canvas")?.remove();
    if (status) status.textContent = "The 3D view couldn’t load. Check that WebGL 2 is available and try reloading.";
    console.warn("MOF-5 viewer unavailable:", error);
  });
}

if (preview) {
  new IntersectionObserver(([entry], observer) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    startViewer();
  }, { rootMargin: "160px" }).observe(viewport);
} else {
  startViewer();
}
