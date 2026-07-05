/* ADETIVE — hero "Signal Path" visualization
   A tube-geometry curve representing the automation pipeline
   (Enquiry -> AI Agent -> CRM -> Automation -> Deal Won) with
   glowing pulses travelling along it and orbiting node markers. */
(function () {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas || !window.THREE) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const scene = new THREE.Scene();
  const stage = canvas.parentElement;
  let w = stage.clientWidth, h = stage.clientHeight;

  const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 100);
  camera.position.set(0, 0.6, 7.2);

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(w, h);

  // ---- Curve: a gentle S-path representing the pipeline ----
  const points = [
    new THREE.Vector3(-3.6, 1.3, 0),
    new THREE.Vector3(-1.9, -0.7, 0.6),
    new THREE.Vector3(-0.3, 1.0, -0.4),
    new THREE.Vector3(1.3, -0.9, 0.5),
    new THREE.Vector3(3.4, 0.8, -0.2),
  ];
  const curve = new THREE.CatmullRomCurve3(points, false, 'catmullrom', 0.5);

  const tubeGeo = new THREE.TubeGeometry(curve, 200, 0.03, 8, false);
  const tubeMat = new THREE.MeshBasicMaterial({ color: 0x2c344a, transparent: true, opacity: 0.55 });
  const tube = new THREE.Mesh(tubeGeo, tubeMat);
  scene.add(tube);

  // faint outer glow tube
  const glowGeo = new THREE.TubeGeometry(curve, 200, 0.075, 8, false);
  const glowMat = new THREE.MeshBasicMaterial({ color: 0x37e6dc, transparent: true, opacity: 0.06 });
  scene.add(new THREE.Mesh(glowGeo, glowMat));

  // ---- Node markers along the path (pipeline stages) ----
  const nodeColors = [0xffb13c, 0xff8a3c, 0x37e6dc, 0x2aa9ff, 0x7c6cff];
  const nodes = [];
  points.forEach((p, i) => {
    const g = new THREE.SphereGeometry(0.075, 24, 24);
    const m = new THREE.MeshBasicMaterial({ color: nodeColors[i % nodeColors.length] });
    const mesh = new THREE.Mesh(g, m);
    mesh.position.copy(p);
    scene.add(mesh);
    nodes.push(mesh);

    // halo ring
    const ringGeo = new THREE.RingGeometry(0.11, 0.14, 32);
    const ringMat = new THREE.MeshBasicMaterial({ color: nodeColors[i % nodeColors.length], transparent: true, opacity: 0.45, side: THREE.DoubleSide });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.position.copy(p);
    scene.add(ring);
    nodes.push(ring);
  });

  // ---- Traveling pulses ----
  const PULSE_COUNT = 6;
  const pulses = [];
  for (let i = 0; i < PULSE_COUNT; i++) {
    const geo = new THREE.SphereGeometry(0.05, 16, 16);
    const mat = new THREE.MeshBasicMaterial({ color: 0xffe3ad });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.userData.t = i / PULSE_COUNT;
    scene.add(mesh);
    pulses.push(mesh);
  }

  // ---- Background particle field ----
  const starGeo = new THREE.BufferGeometry();
  const starCount = 140;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    starPos[i * 3] = (Math.random() - 0.5) * 14;
    starPos[i * 3 + 1] = (Math.random() - 0.5) * 8;
    starPos[i * 3 + 2] = (Math.random() - 0.5) * 6 - 2;
  }
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const starMat = new THREE.PointsMaterial({ color: 0x8a93a6, size: 0.02, transparent: true, opacity: 0.6 });
  scene.add(new THREE.Points(starGeo, starMat));

  const group = new THREE.Group();
  scene.add(group);
  [tube, ...nodes].forEach(o => { scene.remove(o); group.add(o); });

  let mouseX = 0, mouseY = 0;
  stage.addEventListener('mousemove', e => {
    const r = stage.getBoundingClientRect();
    mouseX = ((e.clientX - r.left) / r.width) - 0.5;
    mouseY = ((e.clientY - r.top) / r.height) - 0.5;
  });

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;

    if (!prefersReduced) {
      group.rotation.y = Math.sin(t * 0.15) * 0.18 + mouseX * 0.4;
      group.rotation.x = Math.cos(t * 0.12) * 0.06 + mouseY * 0.2;

      pulses.forEach((p, i) => {
        p.userData.t += dt * 0.12;
        if (p.userData.t > 1) p.userData.t -= 1;
        const pos = curve.getPointAt(p.userData.t);
        p.position.copy(pos);
        const s = 0.85 + Math.sin(t * 4 + i) * 0.15;
        p.scale.setScalar(s);
      });
    }

    renderer.render(scene, camera);
  }
  animate();

  function resize() {
    w = stage.clientWidth; h = stage.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }
  window.addEventListener('resize', resize);
})();
