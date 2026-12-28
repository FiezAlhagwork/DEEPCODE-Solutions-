import {
  DirectionalLight,
  Fog,
  GridHelper,
  Group,
  Material,
  Mesh,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  PointLight,
  Scene,
  ShadowMaterial,
  Texture,
  WebGLRenderer,
  type Object3D,
} from "three";

import {
  HERO_FLOOR_Y,
  HERO_SIDE_BY_SIDE_QUERY,
  HERO_STATE_SECONDS,
  HERO_TURN_SPEED,
  HERO_TYPING_SPEED,
  heroCodeLines,
  heroFraming,
  heroRing,
  heroSceneStates,
} from "../constants/HeroScene";
import type {
  HeroSceneController,
  HeroSceneOptions,
} from "../types/HeroScene";
import { createModels, createReflections, rawColor } from "./HeroModels";
import { nextPhase, ringPose } from "./HeroRing";

const CODE_LENGTH = heroCodeLines.flat().join("").length;

/** Long enough for every eased value to land: draws a state at rest. */
const SETTLED = 99;

function disposeTree(root: Object3D) {
  root.traverse((object) => {
    const { geometry, material } = object as Partial<Mesh>;
    geometry?.dispose();
    if (!material) return;
    for (const item of Array.isArray(material) ? material : [material]) {
      const { map } = item as Material & { map?: Texture | null };
      map?.dispose();
      item.dispose();
    }
  });
}

/**
 * The hero's 3D scene, outside React: it owns its canvas, its frame loop and
 * its listeners, and `dispose()` takes all of them down.
 *
 * Ported from a design written for three r128. Its lights were multiplied by π
 * and faded with a different curve; the intensities below are converted so the
 * picture matches.
 */
export function createHeroScene({
  container,
  labels,
  direction,
  fonts,
  lowPower,
  reducedMotion,
  onAdvance,
  onProgress,
}: HeroSceneOptions): HeroSceneController {
  // A canvas of its own per scene: a disposed context can't be reused, and
  // React mounts effects twice in development.
  const canvas = document.createElement("canvas");
  canvas.className = "block size-full";
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(
    // Phone screens run at 3; below 2.5 the scene looks pixelated on them.
    Math.min(lowPower ? 2.5 : 2, window.devicePixelRatio || 1),
  );
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  container.append(canvas);

  const scene = new Scene();
  // The page's own background, so the floor dissolves into it.
  const fog = new Fog(0x0d0d0e, 38, 62);
  scene.fog = fog;
  const camera = new PerspectiveCamera(30, 1, 1, 140);
  const world = new Group();
  scene.add(world);

  const reflections = createReflections();
  const pmrem = new PMREMGenerator(renderer);
  const environment = pmrem.fromScene(reflections, 0.02);
  pmrem.dispose();
  disposeTree(reflections);

  const key = new DirectionalLight(0xffffff, 0.9 * Math.PI);
  key.position.set(-8, 17, 13);
  key.castShadow = true;
  key.shadow.mapSize.setScalar(lowPower ? 512 : 1024);
  key.shadow.radius = lowPower ? 1 : 2;
  key.shadow.bias = -0.0008;
  Object.assign(key.shadow.camera, {
    left: -17,
    bottom: -17,
    right: 17,
    top: 17,
    far: 60,
  });
  scene.add(key);

  // Decay 1 follows r128's fade closely over the distances these two cover.
  const rim = new PointLight(rawColor(0x9a3bff), 36, 45, 1);
  rim.position.set(9, 6, -9);
  scene.add(rim);

  const models = createModels(
    { labels, direction, fonts },
    environment.texture,
  );
  const glow = new PointLight(rawColor(0x8a3cf0), 4.7, 11, 1);
  glow.position.set(0, 3.6, 1.5);
  models.laptop.add(glow);
  world.add(models.laptop, models.phone, models.server, models.symbol);

  const floor = new Mesh(
    new PlaneGeometry(110, 110),
    new ShadowMaterial({ opacity: 0.62 }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = HERO_FLOOR_Y;
  floor.receiveShadow = true;
  scene.add(floor);

  const grid = new GridHelper(72, 36, rawColor(0x9a3bdc), rawColor(0x5c2389));
  grid.position.y = HERO_FLOOR_Y + 0.01;
  grid.material.transparent = true;
  grid.material.opacity = 0.42;
  world.add(grid);

  let current = 0;
  let autoPlay = false;
  let elapsed = 0;
  let held = 0;
  let lidOpen = 0;
  let cardsOut = 0;
  let framing = heroFraming.stacked;
  let phase = 0;
  let targetPhase = 0;
  let spread = 1;
  let laptopTurn = 1;
  let symbolScale = 0.6;
  let typed = 0;
  let shownCharacters = -1;
  let yaw = 0;
  let pitch = 0;
  let targetYaw = 0;
  let targetPitch = 0;

  function draw(delta: number) {
    const { key: state } = heroSceneStates[current];
    const ease = 1 - Math.exp(-delta * 3.6);

    yaw += (targetYaw - yaw) * ease;
    pitch += (targetPitch - pitch) * ease;
    world.rotation.y = yaw + Math.sin(elapsed * 0.5) * 0.07;
    world.rotation.x = pitch;

    phase += (targetPhase - phase) * (1 - Math.exp(-delta * HERO_TURN_SPEED));
    spread += ((heroSceneStates[current].front === 0 ? 1 : 0) - spread) * ease;
    laptopTurn += ((state === "website" ? -0.5 : 1) - laptopTurn) * ease;
    heroRing.forEach(({ device }, i) => {
      const turn = device === "laptop" ? laptopTurn : 1;
      const reach = framing.ring + spread * framing.wide;
      const pose = ringPose(i, phase, reach, turn);
      const bob = device === "phone" ? Math.sin(elapsed * 1.2) * 0.2 : 0;
      const object = models[device];
      object.position.set(pose.x, pose.y + bob, pose.z);
      object.rotation.y = pose.rotation;
      object.scale.setScalar(pose.scale);
    });

    symbolScale += ((state === "code" ? 0.52 : 0) - symbolScale) * ease;
    models.symbol.visible = symbolScale > 0.02;
    const [symbolX, symbolY] = framing.symbol;
    models.symbol.position.set(
      symbolX,
      symbolY + Math.sin(elapsed * 1.2) * 0.22,
      2.5,
    );
    models.symbol.rotation.y = -0.3 + Math.sin(elapsed * 0.8) * 0.3;
    models.symbol.scale.setScalar(Math.max(0.001, symbolScale));

    lidOpen += (1 - lidOpen) * (1 - Math.exp(-delta * 2.2));
    models.lid.rotation.x = 1.5 - lidOpen * 1.78;

    cardsOut += ((state === "website" ? 1 : 0) - cardsOut) * ease;
    models.cards.visible = cardsOut > 0.02;
    models.cardList.forEach(({ group, restY }, i) => {
      group.scale.setScalar(
        Math.max(0.001, Math.min(1, cardsOut * 1.5 - i * 0.22)),
      );
      group.position.y = restY + Math.sin(elapsed * 1.1 + i * 2) * 0.16;
      group.rotation.y = i ? -0.22 : 0.25;
    });

    models.screens.forEach(({ material }, i) => {
      if (i) material.opacity += ((i === current ? 1 : 0) - material.opacity) * ease;
    });

    if (current === 0) typed += delta * HERO_TYPING_SPEED;
    const characters = reducedMotion
      ? CODE_LENGTH
      : Math.min(CODE_LENGTH, Math.floor(typed));
    if (characters !== shownCharacters) {
      shownCharacters = characters;
      models.revealCode(characters);
    }

    for (const { material, color, phase } of models.leds) {
      const lit = Math.sin(elapsed * 3.2 + phase) > -0.2;
      material.color.copy(color).multiplyScalar(lit ? 1 : 0.35);
    }

    renderer.render(scene, camera);
  }

  // Runs only while the scene is on screen; the browser itself pauses
  // `requestAnimationFrame` in a background tab.
  let frame = 0;
  let previous = 0;

  function tick(time: number) {
    frame = requestAnimationFrame(tick);
    const passed = previous ? Math.max(0, (time - previous) / 1000) : 0;
    const delta = Math.min(0.05, passed);
    previous = time;
    elapsed += delta;
    if (autoPlay) {
      // Real time rather than `delta`, so a slow device still keeps the pace.
      held += Math.min(0.25, passed);
      if (held >= HERO_STATE_SECONDS) {
        held = 0;
        onAdvance();
      }
      onProgress(held / HERO_STATE_SECONDS);
    }
    draw(delta);
  }

  function resize() {
    const width = container.clientWidth;
    const height = container.clientHeight;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    const beside = window.matchMedia(HERO_SIDE_BY_SIDE_QUERY).matches;
    const above = camera.aspect < 1.1 ? heroFraming.narrow : heroFraming.stacked;
    framing = beside ? heroFraming.beside : above;
    world.position.x = direction === "rtl" ? -framing.shift : framing.shift;
    const distance = Math.max(35, (35 * framing.fit) / camera.aspect);
    fog.near = distance + 3;
    fog.far = distance + 27;
    camera.position.set(0, distance * 0.27, distance * 0.96);
    camera.lookAt(0, -0.6, 0);
    camera.updateProjectionMatrix();
    // Resizing clears the canvas, so it is redrawn before the browser paints.
    draw(reducedMotion ? SETTLED : 0);
  }

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);

  const visibility = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    previous = 0;
    if (entry.isIntersecting && !reducedMotion) {
      frame = requestAnimationFrame(tick);
    }
  });
  visibility.observe(container);

  // Follows the mouse over the scene and the word under it, not over the text.
  const listeners = new AbortController();
  const pointerArea = container.closest<HTMLElement>("[data-hero-stage]") ?? container;
  if (!reducedMotion) {
    pointerArea.addEventListener(
      "pointermove",
      (event) => {
        const bounds = container.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width;
        const y = Math.min(1, (event.clientY - bounds.top) / bounds.height);
        targetYaw = (x - 0.5) * 0.7;
        targetPitch = (y - 0.45) * 0.16;
      },
      { passive: true, signal: listeners.signal },
    );
    pointerArea.addEventListener(
      "pointerleave",
      () => {
        targetYaw = 0;
        targetPitch = 0;
      },
      { signal: listeners.signal },
    );
  }

  // The screens are painted at once with whatever font is ready, then again
  // when the site's own fonts have loaded.
  let disposed = false;
  Promise.all([
    document.fonts.load(`800 40px ${fonts.sans}`, Object.values(labels).join()),
    document.fonts.load(`500 20px ${fonts.mono}`),
  ])
    .then(() => {
      if (disposed) return;
      models.textures.forEach(({ repaint }) => repaint());
      if (reducedMotion) draw(SETTLED);
    })
    .catch(() => {});

  return {
    setState(index) {
      if (index === current) return;
      if (index === 0) typed = 0;
      current = index;
      targetPhase = nextPhase(targetPhase, heroSceneStates[index].front);
      if (reducedMotion) draw(SETTLED);
    },
    setAutoPlay(value) {
      autoPlay = value && !reducedMotion;
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibility.disconnect();
      listeners.abort();
      disposeTree(scene);
      key.dispose();
      environment.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    },
  };
}
