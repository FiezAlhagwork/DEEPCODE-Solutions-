import { heroCodeLayout, heroCodeLines } from "../constants/HeroScene";
import type { HeroPaintContext, HeroPainter } from "../types/HeroScene";

// What is drawn on the devices' screens. Coordinates are the original Arabic
// (RTL) design's; `box` and `text` mirror them for English, so each screen is
// laid out once.

function rect(
  g: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  color: string,
) {
  g.fillStyle = color;
  g.beginPath();
  g.roundRect(x, y, w, h, r);
  g.fill();
}

function box(
  { g, w: width, direction }: HeroPaintContext,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  color: string,
) {
  rect(g, direction === "rtl" ? x : width - x - w, y, w, h, r, color);
}

/**
 * Text whose reading edge is at `x`, shrunk if it is wider than `maxWidth`:
 * English labels often run longer than the Arabic ones they replace.
 */
function text(
  { g, w, direction, fonts }: HeroPaintContext,
  value: string,
  x: number,
  y: number,
  size: number,
  color: string,
  maxWidth: number,
) {
  const rtl = direction === "rtl";
  g.direction = direction;
  g.textAlign = rtl ? "right" : "left";
  g.fillStyle = color;
  g.font = `800 ${size}px ${fonts.sans}`;
  const measured = g.measureText(value).width;
  if (measured > maxWidth) {
    g.font = `800 ${Math.floor((size * maxWidth) / measured)}px ${fonts.sans}`;
  }
  g.fillText(value, rtl ? x : w - x, y);
}

function disc(
  { g, w, direction }: HeroPaintContext,
  x: number,
  y: number,
  r: number,
  color: string,
) {
  g.fillStyle = color;
  g.beginPath();
  g.arc(direction === "rtl" ? x : w - x, y, r, 0, Math.PI * 2);
  g.fill();
}

/** The finished code, never mirrored; `createModels` covers what hasn't been typed yet. */
export const paintCode: HeroPainter = ({ g, w, h, fonts }) => {
  const { background, left, baseline, lineHeight, fontSize } = heroCodeLayout;
  rect(g, 0, 0, w, h, 14, background);
  rect(g, 0, 0, w, 54, 14, "#24123a");
  ["#c58af0", "#9a3bdc", "#6d3c94"].forEach((color, i) =>
    rect(g, 24 + i * 30, 19, 16, 16, 8, color),
  );
  rect(g, 0, 54, 78, h - 54, 2, "#1b0e2b");
  for (let i = 0; i < 4; i++) {
    rect(g, 26, 86 + i * 58, 26, 26, 6, i ? "#4d2a6b" : "#b45cf0");
  }

  g.direction = "ltr";

  heroCodeLines.forEach((line, row) => {
    const y = baseline + row * lineHeight;
    let x = left;

    g.font = `500 22px ${fonts.mono}`;
    g.textAlign = "right";
    g.fillStyle = "#8b6aa6";
    g.fillText(String(row + 1), 124, y);

    g.font = `500 ${fontSize}px ${fonts.mono}`;
    g.textAlign = "left";
    line.forEach((piece, column) => {
      const plain = column % 2 ? "#efe4f8" : "#c06bfa";
      g.fillStyle = piece.trimStart().startsWith('"') ? "#f2b8ff" : plain;
      g.fillText(piece, x, y);
      x += g.measureText(piece).width;
    });
  });
};

/** An example online store. */
export const paintStore: HeroPainter = (context) => {
  const { g, w, h, labels } = context;
  const { name, headline, cta } = labels.store;
  rect(g, 0, 0, w, h, 14, "#f6f0fb");
  rect(g, 0, 0, w, 78, 14, "#ffffff");
  text(context, name, w - 40, 52, 34, "#5a0c8c", 290);
  for (let i = 0; i < 4; i++) {
    box(context, 340 + i * 92, 34, 60, 10, 5, "#c9b8d8");
  }
  box(context, 36, 20, 116, 40, 20, "#7814b7");

  box(context, 30, 100, w - 60, 232, 24, "#7814b7");
  text(context, headline, w - 70, 196, 62, "#fff", 630);
  box(context, w - 250, 236, 180, 56, 28, "#fff");
  text(context, cta, w - 84, 274, 30, "#5a0c8c", 152);
  disc(context, 200, 216, 92, "#9a3bdc");
  box(context, 150, 150, 100, 136, 22, "#f3dcff");
  box(context, 174, 122, 52, 36, 10, "#2a1540");

  ["#ead7f7", "#dcc3f0", "#f3e3fb", "#d3b4ec"].forEach((tint, i) => {
    const x = 30 + i * 246;
    box(context, x, 354, 226, 262, 20, "#fff");
    box(context, x + 14, 368, 198, 142, 14, tint);
    if (i % 2) box(context, x + 80, 392, 66, 94, 16, "#7814b7");
    else disc(context, x + 113, 439, 44, "#9a3bdc");
    box(context, x + 72, 530, 140, 14, 7, "#5b4a6b");
    box(context, x + 122, 560, 90, 12, 6, "#c9b8d8");
    box(context, x + 14, 552, 42, 42, 12, "#7814b7");
  });
};

/** The admin dashboard behind the phone's app. */
export const paintDashboard: HeroPainter = (context) => {
  const { g, w, h, labels, direction } = context;
  const { title, menu, stats } = labels.dashboard;
  rect(g, 0, 0, w, h, 14, "#130a1e");
  box(context, w - 190, 0, 190, h, 14, "#21103a");
  box(context, w - 150, 34, 110, 20, 8, "#c58af0");
  menu.forEach((item, i) => {
    const selected = i === 1;
    if (selected) box(context, w - 176, 150, 162, 56, 14, "#7814b7");
    const color = selected ? "#fff" : "#b9a3cf";
    text(context, item, w - 34, 116 + i * 70, 26, color, 144);
  });
  text(context, title, w - 226, 70, 40, "#fff", 740);

  stats.forEach((stat, i) => {
    const x = 30 + (2 - i) * 260;
    box(context, x, 104, 244, 130, 20, i ? "#2b1548" : "#7814b7");
    text(context, stat, x + 220, 150, 26, "#f0e4fa", 196);
    box(context, x + 110, 180, 110, 24, 10, i ? "#c58af0" : "#fff");
  });

  // The panel moves to the other side in English, but time still runs left to
  // right inside it, in both languages.
  box(context, 30, 256, 764, 170, 20, "#21103a");
  const chartX = direction === "rtl" ? 56 : w - 794 + 26;
  [50, 80, 64, 100, 76, 118, 92, 128, 84, 110, 136, 98, 122, 142].forEach(
    (value, i) =>
      rect(
        g,
        chartX + i * 52,
        410 - value,
        30,
        value,
        8,
        i === 13 ? "#fff" : "#9a3bdc",
      ),
  );

  for (let i = 0; i < 3; i++) {
    const y = 444 + i * 60;
    box(context, 30, y, 764, 50, 14, "#21103a");
    box(context, 744, y + 8, 34, 34, 17, "#c58af0");
    box(context, 560, y + 19, 166, 12, 6, "#e6d6f3");
    box(context, 52, y + 12, 96, 26, 13, i === 1 ? "#4d2a6b" : "#7814b7");
  }
};

/** Server monitoring: traffic, then processor, memory and storage. */
export const paintMonitoring: HeroPainter = (context) => {
  const { g, w, h, labels, direction } = context;
  const { title, status, gauges } = labels.monitoring;
  rect(g, 0, 0, w, h, 14, "#0f0818");
  text(context, title, w - 36, 66, 40, "#fff", 740);
  box(context, 36, 34, 150, 42, 21, "#2b1548");
  box(context, 54, 48, 14, 14, 7, "#c58af0");
  text(context, status, 164, 64, 24, "#fff", 88);

  rect(g, 30, 100, w - 60, 270, 20, "#1c0f2e");
  g.strokeStyle = "#38215a";
  g.lineWidth = 2;
  for (let i = 1; i < 4; i++) {
    g.beginPath();
    g.moveTo(54, 100 + i * 67);
    g.lineTo(w - 54, 100 + i * 67);
    g.stroke();
  }
  const waves: [string, number][] = [
    ["#c58af0", 0],
    ["#8a2ad0", 2.4],
  ];
  g.lineWidth = 7;
  waves.forEach(([color, shift]) => {
    g.strokeStyle = color;
    g.beginPath();
    for (let x = 54; x <= w - 54; x += 8) {
      const y =
        235 +
        shift * 16 +
        Math.sin(x * 0.016 + shift) * 44 +
        Math.sin(x * 0.045 + shift * 2) * 20;
      g.lineTo(x, y);
    }
    g.stroke();
  });

  gauges.forEach((gauge, i) => {
    const x = 30 + (2 - i) * 328;
    const centre = direction === "rtl" ? x + 154 : w - x - 154;
    const value = [0.42, 0.63, 0.35][i];
    box(context, x, 392, 308, 218, 20, "#1c0f2e");
    text(context, gauge, x + 282, 448, 32, "#e6d6f3", 256);
    g.lineWidth = 22;
    g.lineCap = "round";
    g.strokeStyle = "#38215a";
    g.beginPath();
    g.arc(centre, 560, 72, Math.PI, 0);
    g.stroke();
    g.strokeStyle = i === 1 ? "#fff" : "#b45cf0";
    g.beginPath();
    g.arc(centre, 560, 72, Math.PI, Math.PI * (1 + value));
    g.stroke();
  });
};

export const paintApp: HeroPainter = (context) => {
  const { g, w, h, labels } = context;
  rect(g, 0, 0, w, h, 56, "#10081a");
  rect(g, w / 2 - 62, 20, 124, 30, 15, "#000");
  text(context, labels.appGreeting, w - 38, 136, 44, "#fff", 330);
  box(context, 36, 92, 60, 60, 30, "#c58af0");

  box(context, 30, 184, w - 60, 220, 34, "#7814b7");
  box(context, w - 250, 222, 186, 16, 8, "#e3c8ff");
  box(context, w - 330, 262, 266, 34, 12, "#fff");
  box(context, 62, 332, 120, 42, 16, "#fff");

  ["#c58af0", "#fff", "#fff", "#c58af0"].forEach((color, i) => {
    const x = i % 2 ? w / 2 + 10 : 30;
    const y = i < 2 ? 430 : 622;
    box(context, x, y, w / 2 - 40, 172, 30, "#2b1342");
    box(context, x + 24, y + 26, 54, 54, i % 3 ? 27 : 14, color);
    box(context, x + 24, y + 112, 110, 14, 7, "#8b6aa6");
  });

  box(context, 30, 830, w - 60, 92, 46, "#1f1030");
  for (let i = 0; i < 4; i++) {
    box(context, 74 + i * 96, 860, 32, 32, 16, i ? "#6d3c94" : "#fff");
  }
};

export const paintKeyboard: HeroPainter = ({ g, w }) => {
  for (let row = 0; row < 5; row++) {
    const isLast = row === 4;
    let x = 0;
    for (let i = 0; i < (isLast ? 7 : 13); i++) {
      const lastRowKey = i === 3 ? w * 0.44 : (w * 0.56) / 6;
      const key = isLast ? lastRowKey : w / 13;
      rect(g, x + 5, row * 92 + 5, key - 10, 82, 12, "#1d1029");
      x += key;
    }
  }
};

export const paintBarsCard: HeroPainter = ({ g, w, h }) => {
  rect(g, 0, 0, w, h, 34, "#1f1030");
  [70, 120, 95, 160, 205].forEach((value, i) =>
    rect(
      g,
      28 + i * 50,
      h - 28 - value * 0.8,
      30,
      value * 0.8,
      10,
      i === 4 ? "#fff" : "#a94be6",
    ),
  );
};

export const paintRingCard: HeroPainter = ({ g, w, h }) => {
  rect(g, 0, 0, w, h, 34, "#7814b7");
  g.lineWidth = 28;
  g.lineCap = "round";
  g.strokeStyle = "#4d0c77";
  g.beginPath();
  g.arc(w / 2, h / 2, 68, 0, 7);
  g.stroke();
  g.strokeStyle = "#fff";
  g.beginPath();
  g.arc(w / 2, h / 2, 68, -1.57, 2.9);
  g.stroke();
};

export const paintCartCard: HeroPainter = (context) => {
  const { g, w, h, labels } = context;
  rect(g, 0, 0, w, h, 34, "#f3ebfa");
  text(context, labels.addToCart, w - 40, h / 2 + 15, 42, "#5a0c8c", w - 80);
};
