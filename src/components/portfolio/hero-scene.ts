import * as THREE from "three";

export function mountHeroScene(host: HTMLElement, onReady: () => void, onUnavailable: () => void) {
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.65));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 30);
  const object = new THREE.Group();
  scene.add(object);

  const knotGeometry = new THREE.TorusKnotGeometry(1.03, 0.31, 176, 28, 2, 3);
  const knotMaterial = new THREE.MeshPhysicalMaterial({
    color: "#a8c648",
    metalness: 0.42,
    roughness: 0.26,
    clearcoat: 0.76,
    clearcoatRoughness: 0.31,
    iridescence: 0.12,
    emissive: "#25350d",
    emissiveIntensity: 0.53,
  });
  object.add(new THREE.Mesh(knotGeometry, knotMaterial));
  object.scale.set(1.06, 1, 0.94);

  scene.add(new THREE.HemisphereLight("#e4ffa7", "#1a210c", 2.15));
  const key = new THREE.DirectionalLight("#edffba", 3.2);
  key.position.set(-4, 5, 4);
  scene.add(key);
  const rim = new THREE.DirectionalLight("#bcfb46", 2.6);
  rim.position.set(1, -3, -4);
  scene.add(rim);
  const fill = new THREE.DirectionalLight("#759c6d", 1.5);
  fill.position.set(4, 1, 1);
  scene.add(fill);

  const orbitPositions: THREE.Vector3[] = [];
  for (let step = 0; step < 140; step++) {
    const angle = step / 140 * Math.PI * 2;
    orbitPositions.push(new THREE.Vector3(Math.cos(angle) * 2.30, Math.sin(angle) * 2.30, 0));
  }
  const orbitGeometry = new THREE.BufferGeometry().setFromPoints(orbitPositions);
  const orbitMaterial = new THREE.LineBasicMaterial({ color: "#b8df65", transparent: true, opacity: 0.30 });
  const orbit = new THREE.LineLoop(orbitGeometry, orbitMaterial);
  orbit.rotation.set(0.95, -0.5, 0.2);
  scene.add(orbit);
  const orbitTwo = new THREE.LineLoop(orbitGeometry, orbitMaterial);
  orbitTwo.rotation.set(-0.93, 0.32, 0.2);
  orbitTwo.scale.setScalar(1.1);
  scene.add(orbitTwo);

  host.append(renderer.domElement);
  renderer.domElement.addEventListener("webglcontextlost", onUnavailable);

  let visible = true;
  let paused = false;
  let frame = 0;
  let time = 0;
  let previous = 0;
  let pointerX = 0;
  let pointerY = 0;

  function draw() {
    object.rotation.x = THREE.MathUtils.lerp(object.rotation.x, -0.18 + pointerY * 0.43 + Math.sin(time * 0.45) * 0.14, 0.07);
    object.rotation.y = THREE.MathUtils.lerp(object.rotation.y, 0.45 + pointerX * 0.52 + time * 0.28, 0.07);
    object.rotation.z = -0.31 + Math.sin(time * 0.5) * 0.09;
    object.position.y = Math.sin(time * 0.9) * 0.12;
    renderer.render(scene, camera);
  }

  function tick(now: number) {
    frame = 0;
    if (!visible || paused || document.hidden) return;
    time += previous ? Math.min((now - previous) / 1000, 0.045) : 0;
    previous = now;
    draw();
    schedule();
  }

  function schedule() {
    if (!frame && visible && !paused && !document.hidden) frame = requestAnimationFrame(tick);
  }

  function resize() {
    camera.aspect = host.clientWidth / Math.max(host.clientHeight, 1);
    camera.position.z = Math.max(7.4, 7.35 / camera.aspect);
    camera.updateProjectionMatrix();
    renderer.setSize(host.clientWidth, host.clientHeight, false);
    draw();
  }

  function point(event: PointerEvent) {
    if (event.pointerType === "touch") return;
    const bounds = host.getBoundingClientRect();
    pointerX = (event.clientX - bounds.left) / bounds.width - 0.5;
    pointerY = (event.clientY - bounds.top) / bounds.height - 0.5;
  }

  function resetPoint() {
    pointerX = 0;
    pointerY = 0;
  }

  resize();
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(host);
  const viewObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    previous = 0;
    schedule();
  });
  viewObserver.observe(host);
  host.addEventListener("pointermove", point);
  host.addEventListener("pointerleave", resetPoint);
  document.addEventListener("visibilitychange", schedule);
  schedule();
  onReady();

  return {
    setPaused(value: boolean) {
      paused = value;
      previous = 0;
      schedule();
    },
    dispose() {
      cancelAnimationFrame(frame);
      viewObserver.disconnect();
      resizeObserver.disconnect();
      host.removeEventListener("pointermove", point);
      host.removeEventListener("pointerleave", resetPoint);
      document.removeEventListener("visibilitychange", schedule);
      renderer.domElement.removeEventListener("webglcontextlost", onUnavailable);
      renderer.domElement.remove();
      renderer.dispose();
      knotGeometry.dispose();
      knotMaterial.dispose();
      orbitGeometry.dispose();
      orbitMaterial.dispose();
    },
  };
}
