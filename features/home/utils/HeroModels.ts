import {
  BoxGeometry,
  CanvasTexture,
  Color,
  CylinderGeometry,
  ExtrudeGeometry,
  Group,
  LinearSRGBColorSpace,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PlaneGeometry,
  Scene,
  Shape,
  SphereGeometry,
  SRGBColorSpace,
  Vector3,
  type Material,
  type Texture,
} from "three";

import {
  paintApp,
  paintBarsCard,
  paintCartCard,
  paintCode,
  paintDashboard,
  paintKeyboard,
  paintMonitoring,
  paintRingCard,
  paintStore,
} from "./HeroPainters";
import { heroCodeLayout, heroCodeLines } from "../constants/HeroScene";
import type {
  HeroPaintContext,
  HeroPaintedTexture,
  HeroPainter,
} from "../types/HeroScene";

/**
 * The design was written for three r128, which used light and unlit
 * colours as linear values without converting them. Newer versions convert
 * every hex from sRGB, which would darken them; this keeps the raw value.
 */
export function rawColor(hex: number) {
  return new Color().setHex(hex, LinearSRGBColorSpace);
}

/** The bright panels the metal reflects. */
export function createReflections() {
  const scene = new Scene();
  const panels: [number, number, number, number, number, number, number, number][] = [
    [0, 10, 0, 16, 0.2, 8, 0xffffff, 5],
    [-11, 3, 3, 0.2, 10, 7, 0x9a3bdc, 8],
    [11, 4, 1, 0.2, 9, 5, 0xe3c8ff, 6],
    [0, 2, 12, 14, 2, 0.2, 0xffffff, 1.5],
  ];
  for (const [x, y, z, w, h, d, color, strength] of panels) {
    const panel = new Mesh(
      new BoxGeometry(w, h, d),
      new MeshBasicMaterial({ color: rawColor(color).multiplyScalar(strength) }),
    );
    panel.position.set(x, y, z);
    scene.add(panel);
  }
  return scene;
}

function createMaterials(envMap: Texture) {
  // `envMap` on each material rather than `scene.environment`: only then does
  // a recent three honour `envMapIntensity` per material.
  const standard = (
    color: string,
    roughness: number,
    metalness: number,
    envMapIntensity: number,
  ) =>
    new MeshStandardMaterial({
      color,
      roughness,
      metalness,
      envMap,
      envMapIntensity,
    });

  return {
    aluminium: standard("#a296b8", 0.38, 0.65, 0.6),
    trackpad: standard("#8f83a3", 0.45, 0.6, 0.5),
    dark: standard("#2a1540", 0.28, 0.5, 0.9),
    black: standard("#120a1c", 0.2, 0.4, 0.8),
    violet: standard("#7814b7", 0.22, 0.25, 0.7),
    lilac: standard("#c58af0", 0.2, 0.2, 0.6),
    white: standard("#f3ebfa", 0.2, 0.1, 0.6),
  };
}

function roundedRect(w: number, h: number, r: number) {
  const shape = new Shape();
  const x = w / 2;
  const y = h / 2;
  shape.moveTo(-x + r, -y);
  shape.lineTo(x - r, -y);
  shape.absarc(x - r, -y + r, r, -Math.PI / 2, 0);
  shape.lineTo(x, y - r);
  shape.absarc(x - r, y - r, r, 0, Math.PI / 2);
  shape.lineTo(-x + r, y);
  shape.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI);
  shape.lineTo(-x, -y + r);
  shape.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5);
  return shape;
}

/** A plate with rounded corners and soft edges; every device is made of these. */
function slab(w: number, h: number, d: number, r: number, material: Material) {
  const bevel = Math.min(0.09, d / 3);
  const geometry = new ExtrudeGeometry(
    roundedRect(w - 2 * bevel, h - 2 * bevel, Math.max(0.02, r - bevel)),
    {
      depth: d - 2 * bevel,
      bevelSize: bevel,
      bevelThickness: bevel,
      bevelSegments: 4,
      curveSegments: 10,
    },
  );
  geometry.translate(0, 0, -d / 2 + bevel);
  const mesh = new Mesh(geometry, material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function face(w: number, h: number, map: Texture) {
  return new Mesh(
    new PlaneGeometry(w, h),
    new MeshBasicMaterial({ map, transparent: true, fog: false }),
  );
}

function tube(points: [number, number][], material: Material) {
  const group = new Group();
  const up = new Vector3(0, 1, 0);

  points.forEach(([x, y], i) => {
    const joint = new Mesh(new SphereGeometry(0.36, 28, 20), material);
    joint.position.set(x, y, 0);
    joint.castShadow = true;
    group.add(joint);

    const next = points[i + 1];
    if (!next) return;
    const from = new Vector3(x, y, 0);
    const to = new Vector3(next[0], next[1], 0);
    const bar = new Mesh(
      new CylinderGeometry(0.36, 0.36, from.distanceTo(to), 28),
      material,
    );
    bar.position.copy(from).lerp(to, 0.5);
    bar.quaternion.setFromUnitVectors(up, to.clone().sub(from).normalize());
    bar.castShadow = true;
    group.add(bar);
  });

  return group;
}

/** Laptop, phone, server and the `</>` symbol, with the parts that move. */
export function createModels(
  paint: Pick<HeroPaintContext, "labels" | "direction" | "fonts">,
  envMap: Texture,
) {
  const { aluminium, trackpad, dark, black, violet, lilac, white } =
    createMaterials(envMap);
  const textures: HeroPaintedTexture[] = [];

  function painted(w: number, h: number, painter: HeroPainter) {
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const texture = new CanvasTexture(canvas);
    texture.colorSpace = SRGBColorSpace;
    texture.anisotropy = 8;
    const g = canvas.getContext("2d");
    const entry: HeroPaintedTexture = {
      texture,
      repaint: () => {
        if (!g) return;
        g.clearRect(0, 0, w, h);
        painter({ g, w, h, ...paint });
        texture.needsUpdate = true;
      },
    };
    entry.repaint();
    textures.push(entry);
    return entry;
  }

  // Laptop
  const laptop = new Group();
  const base = slab(12.4, 8.2, 0.42, 0.55, aluminium);
  base.rotation.x = -Math.PI / 2;
  base.position.y = 0.21;
  const keyboard = face(10.6, 3.9, painted(1024, 460, paintKeyboard).texture);
  keyboard.rotation.x = -Math.PI / 2;
  keyboard.position.set(0, 0.43, -1.35);
  const pad = slab(3.8, 2.3, 0.05, 0.2, trackpad);
  pad.rotation.x = -Math.PI / 2;
  pad.position.set(0, 0.42, 2.35);

  const lid = new Group();
  lid.position.set(0, 0.42, -4);
  const lidBack = slab(12.4, 8, 0.26, 0.55, aluminium);
  lidBack.position.y = 4;
  const bezel = slab(12, 7.6, 0.05, 0.4, black);
  bezel.position.set(0, 4, 0.13);
  lid.add(lidBack, bezel);
  // One screen per state, in the order of `heroSceneStates`, stacked over the
  // code and faded in and out.
  const screens = [
    painted(1024, 640, paintCode),
    painted(1024, 640, paintStore),
    painted(1024, 640, paintDashboard),
    painted(1024, 640, paintMonitoring),
  ].map(({ texture }, i) => {
    const screen = face(11.5, 7.19, texture);
    screen.position.set(0, 4, 0.17 + i * 0.006);
    screen.material.opacity = i ? 0 : 1;
    screen.renderOrder = i;
    lid.add(screen);
    return screen;
  });
  laptop.add(base, keyboard, pad, lid);

  // Typing uncovers the finished code line by line. Repainting the screen for
  // every character meant a new texture per frame, which dropped frames on
  // ordinary laptops.
  const { background, left, baseline, lineHeight, advance } = heroCodeLayout;
  const unit = 11.5 / 1024;
  const coverMaterial = new MeshBasicMaterial({
    color: background,
    transparent: true,
    fog: false,
  });
  const covers = heroCodeLines.map((line, row) => {
    const cover = new Mesh(new PlaneGeometry(1, 1), coverMaterial);
    const middle = baseline - 11 + row * lineHeight;
    cover.position.set(0, 4 + (320 - middle) * unit, 0.173);
    cover.scale.y = lineHeight * unit;
    cover.renderOrder = 0.5;
    lid.add(cover);
    return { cover, length: line.join("").length };
  });

  /** Shows the first `characters` of the code. */
  function revealCode(characters: number) {
    let remaining = characters;
    for (const { cover, length } of covers) {
      const typed = Math.max(0, Math.min(length, remaining));
      remaining -= length;
      cover.visible = typed < length;
      const from = left + typed * advance;
      const to = left + (length + 1) * advance;
      cover.scale.x = (to - from) * unit;
      cover.position.x = ((from + to) / 2 - 512) * unit;
    }
  }

  // Cards that float out of the laptop
  const cards = new Group();
  const card = (
    w: number,
    h: number,
    [x, y, z]: [number, number, number],
    painter: HeroPainter,
  ) => {
    const group = new Group();
    const front = face(
      w,
      h,
      painted(Math.round(w * 110), Math.round(h * 110), painter).texture,
    );
    front.position.z = 0.12;
    group.add(slab(w + 0.06, h + 0.06, 0.2, 0.32, dark), front);
    group.position.set(x, y, z);
    cards.add(group);
    return { group, restY: y };
  };
  const cardList = [
    card(2.7, 2.1, [-7.9, 7.2, 0.6], paintBarsCard),
    card(2.1, 2.1, [7.7, 7.2, 0.6], paintRingCard),
    card(3.5, 1.15, [5.7, 1.9, 4.2], paintCartCard),
  ];
  laptop.add(cards);

  // Phone
  const phone = new Group();
  const phoneBezel = slab(3.84, 7.74, 0.08, 0.66, black);
  phoneBezel.position.z = 0.2;
  const phoneScreen = face(3.66, 7.42, painted(480, 960, paintApp).texture);
  phoneScreen.position.z = 0.262;
  phone.add(slab(4, 7.9, 0.42, 0.72, aluminium), phoneBezel, phoneScreen);
  for (const y of [1.6, 0.6]) {
    const button = slab(0.1, 0.8, 0.14, 0.04, aluminium);
    button.position.set(2.03, y, 0);
    phone.add(button);
  }
  phone.rotation.x = -0.05;

  // Server
  const server = new Group();
  const cabinet = slab(6, 8.6, 5, 0.5, dark);
  cabinet.position.y = 4.3;
  server.add(cabinet);
  const leds: { material: MeshBasicMaterial; color: Color; phase: number }[] =
    [];
  for (let unit = 0; unit < 5; unit++) {
    const y = 1.15 + unit * 1.57;
    const highlighted = unit === 2;
    const drawer = slab(5.3, 1.3, 0.36, 0.24, highlighted ? violet : black);
    drawer.position.set(0, y, 2.52);
    server.add(drawer);
    for (let i = 0; i < 9; i++) {
      const vent = slab(0.13, 0.72, 0.06, 0.05, highlighted ? white : lilac);
      vent.position.set(-0.2 + i * 0.29, y, 2.73);
      vent.castShadow = false;
      server.add(vent);
    }
    for (let i = 0; i < 3; i++) {
      const color = rawColor(i === 1 ? 0xffffff : 0xc06bfa);
      const material = new MeshBasicMaterial({ color });
      const led = new Mesh(new SphereGeometry(0.13, 16, 12), material);
      led.position.set(-2.1 + i * 0.48, y, 2.74);
      server.add(led);
      leds.push({ material, color, phase: unit * 1.3 + i * 2.1 });
    }
  }

  // </>
  const symbol = new Group();
  symbol.add(
    tube([[-1.9, 1.35], [-3.4, 0], [-1.9, -1.35]], lilac),
    tube([[0.75, 1.75], [-0.75, -1.75]], white),
    tube([[1.9, 1.35], [3.4, 0], [1.9, -1.35]], violet),
  );

  return {
    laptop,
    lid,
    screens,
    revealCode,
    cards,
    cardList,
    phone,
    server,
    leds,
    symbol,
    textures,
  };
}
