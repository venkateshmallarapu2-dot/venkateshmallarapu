/* ══════════════════════════════════════════════════════
   scene3d.js — Three.js subtle face-relief depth
   Renders a soft 3D mesh over the hero portrait photo.
   Falls back silently if WebGL is unavailable.
   ══════════════════════════════════════════════════════ */
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

(function startScene() {
  const frame = document.querySelector('.photo-frame');
  const photo = frame && frame.querySelector('.photo-img');
  if (!frame || !photo) return;

  // Insert a canvas overlay inside the photo-inner div
  const photoInner = frame.querySelector('.photo-inner');
  if (!photoInner) return;

  const canvas = document.createElement('canvas');
  canvas.style.cssText =
    'position:absolute;inset:0;width:100%;height:100%;z-index:2;pointer-events:none;border-radius:inherit';
  photoInner.style.position = 'relative';
  photoInner.appendChild(canvas);

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  } catch (e) {
    canvas.remove();
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene  = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 2000);
  camera.position.z = 1000;

  // Lighting — warm key + cool fill for depth
  scene.add(new THREE.AmbientLight(0xffffff, 1.1));
  const key = new THREE.DirectionalLight(0xddeeff, 1.9);
  key.position.set(-140, 200, 480);
  scene.add(key);
  const fill = new THREE.PointLight(0xaa99ff, 0.55, 0, 2);
  fill.position.set(200, -80, 320);
  scene.add(fill);

  const faceGroup = new THREE.Group();
  scene.add(faceGroup);

  const rm = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  let mesh = null, frameId = 0, t0 = 0;
  let targetRX = 0, targetRY = 0, visible = true;

  function render(t) {
    frameId = 0;
    if (!visible || document.hidden) return;
    if (!rm && t - t0 > 1000 / 30) {
      t0 = t;
      faceGroup.rotation.x += (targetRX - faceGroup.rotation.x) * 0.07;
      faceGroup.rotation.y += (targetRY - faceGroup.rotation.y) * 0.07;
      // Gentle idle sway
      faceGroup.rotation.y += Math.sin(t * 0.00028) * 0.0005;
    }
    renderer.render(scene, camera);
    if (!rm) frameId = requestAnimationFrame(render);
  }
  function reqRender() {
    if (!frameId && !document.hidden && visible)
      frameId = requestAnimationFrame(render);
  }

  function makeFaceGeo(W) {
    const geo = new THREE.PlaneGeometry(1, 1, 96, 96);
    const pos = geo.attributes.position;
    const uvs = geo.attributes.uv;
    const s   = 0.062;
    function g(u, v, cu, cv, su, sv) {
      const du = (u - cu) / su, dv = (v - cv) / sv;
      return Math.exp(-0.5 * (du * du + dv * dv));
    }
    function sm(e0, e1, x) {
      const t = THREE.MathUtils.clamp((x - e0) / (e1 - e0), 0, 1);
      return t * t * (3 - 2 * t);
    }
    for (let i = 0; i < pos.count; i++) {
      const u = uvs.getX(i), v = 1 - uvs.getY(i);
      const fd = Math.hypot((u - 0.5) / 0.38, (v - 0.44) / 0.47);
      const mask = 1 - sm(0.75, 1, fd);
      const z = mask * (
        0.012 +
        0.044 * g(u, v, 0.51, 0.44, 0.044, 0.14) +  // nose bridge
        0.066 * g(u, v, 0.515, 0.52, 0.051, 0.051) + // nose tip
        0.020 * (g(u,v,0.39,0.47,0.1,0.08)+g(u,v,0.63,0.47,0.1,0.08)) + // cheeks
        0.015 * g(u, v, 0.51, 0.32, 0.17, 0.042) +   // brow
        0.021 * g(u, v, 0.51, 0.65, 0.11, 0.05)  -   // chin
        0.011 * (g(u,v,0.43,0.33,0.04,0.028)+g(u,v,0.59,0.33,0.04,0.028)) // eyes recessed
      );
      pos.setZ(i, z * s * W);
    }
    geo.computeVertexNormals();
    return geo;
  }

  function layout() {
    const pB = photoInner.getBoundingClientRect();
    const W = pB.width, H = pB.height;
    if (!W || !H) return;
    renderer.setSize(W, H, false);
    camera.left = -W / 2; camera.right = W / 2;
    camera.top  =  H / 2; camera.bottom = -H / 2;
    camera.updateProjectionMatrix();
    faceGroup.position.set(0, 0, 0);
    if (mesh) {
      mesh.geometry.dispose();
      mesh.geometry = makeFaceGeo(W);
      mesh.scale.set(W, H, W);
    }
    reqRender();
  }

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      if (!visible && frameId) { cancelAnimationFrame(frameId); frameId = 0; }
      else if (visible) reqRender();
    }).observe(frame);
  }
  document.addEventListener('visibilitychange', reqRender);
  if ('ResizeObserver' in window) {
    new ResizeObserver(layout).observe(photoInner);
  } else {
    window.addEventListener('resize', layout, { passive: true });
  }

  // Mouse parallax on the frame — subtle extra rotation
  if (!rm) {
    frame.addEventListener('pointermove', e => {
      const b = frame.getBoundingClientRect();
      targetRY = ((e.clientX - b.left) / b.width  - 0.5) *  0.5;
      targetRX = ((e.clientY - b.top)  / b.height - 0.5) * -0.35;
      reqRender();
    });
    frame.addEventListener('pointerleave', () => { targetRX = 0; targetRY = 0; });
  }

  layout();

  // Load photo texture
  new THREE.TextureLoader().load(
    photo.currentSrc || photo.src,
    tex => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
      const mat = new THREE.MeshStandardMaterial({
        map: tex, roughness: 0.84, metalness: 0, side: THREE.DoubleSide
      });
      mesh = new THREE.Mesh(makeFaceGeo(photo.clientWidth || 400), mat);
      faceGroup.add(mesh);
      layout();
      // Hide the flat <img> once 3D mesh is ready
      photo.style.opacity = '0';
    },
    undefined,
    () => canvas.remove()   // WebGL texture load failed → show original photo
  );
})();
