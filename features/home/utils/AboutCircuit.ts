import type { AboutCircuitElements } from "../types/AboutCircuit";

const STEP_MS = 2400;
const PULSE_MS = 750;
/** The card lights up just before its pulse has fully arrived. */
const LIGHT_AFTER_MS = 640;

/** Draws the wires from the real layout, so they always end exactly on the
 *  cards, whatever the width, direction or text length. */
function route({ wrap, top, body, cards, wires, pulses }: AboutCircuitElements) {
  const origin = wrap.getBoundingClientRect();
  const chip = body.getBoundingClientRect();
  const startY = chip.bottom - origin.top + chip.height * 0.09;
  const centerX = chip.left + chip.width / 2 - origin.left;

  const targets = cards
    .map((card, index) => {
      const box = card.getBoundingClientRect();
      const row = card.parentElement as HTMLElement;
      return {
        index,
        x: box.left + box.width / 2 - origin.left,
        // Layout offsets, because a lit card is moved up by a transform.
        y: card.offsetTop + row.offsetTop - 8,
      };
    })
    .sort((a, b) => a.x - b.x);

  const starts = targets.map((_, n) => centerX + (n - 1) * chip.width * 0.27);
  const endY = targets[0].y;
  const laneTop = Math.max(startY, top.offsetTop + top.offsetHeight);
  const gap = endY - laneTop;
  const direction = (n: number) => (targets[n].x > starts[n] ? 1 : -1);

  // Horizontal lanes: wires going further out turn lower or higher so they
  // never cross.
  targets.forEach((target, n) => {
    const dir = direction(n);
    const rank = targets.filter(
      (_, m) => direction(m) === dir && (dir > 0 ? m > n : m < n),
    ).length;
    const lane = laneTop + gap * (0.3 + 0.3 * rank);
    const d =
      Math.abs(target.x - starts[n]) < 3
        ? `M${starts[n]} ${startY}V${endY}`
        : `M${starts[n]} ${startY}V${lane}H${target.x}V${endY}`;
    wires[target.index].setAttribute("d", d);
    pulses[target.index].setAttribute("d", d);
  });
}

/** Runs the About section: keeps the wires on the cards and sends a pulse to
 *  one card after another. Everything stops off screen; with reduced motion the
 *  cards are simply all lit. Until `ready` (the entrance is over) only the wires
 *  are kept in place. Returns the clean-up. */
export function startAboutCircuit(
  elements: AboutCircuitElements,
  reducedMotion: boolean,
  ready: boolean,
) {
  const { wrap, chip, cards, pulses } = elements;
  const listeners = new AbortController();
  const draw = () => {
    if (!listeners.signal.aborted) route(elements);
  };

  draw();
  const resize = new ResizeObserver(draw);
  resize.observe(wrap);
  document.fonts?.ready.then(draw);

  const light = (current: number | null) =>
    cards.forEach((card, index) =>
      card.toggleAttribute("data-on", current === null || index === current),
    );

  if (reducedMotion) {
    light(null);
    return () => {
      listeners.abort();
      resize.disconnect();
      cards.forEach((card) => card.removeAttribute("data-on"));
    };
  }

  let current = -1;
  let visible = false;
  let step = 0;
  let arrival = 0;
  let pulse: Animation | undefined;

  const fire = (index: number) => {
    current = index;
    const path = pulses[index];
    const length = path.getTotalLength();
    const dash = Math.max(40, length * 0.22);

    // Reading the layout in between is what replays the chip's flash.
    chip.removeAttribute("data-fire");
    void chip.offsetWidth;
    chip.setAttribute("data-fire", "");

    clearTimeout(arrival);
    path.style.strokeDasharray = `${dash} ${length + dash}`;
    pulse = path.animate(
      [
        { opacity: 1, strokeDashoffset: dash },
        { opacity: 1, strokeDashoffset: -length },
      ],
      { duration: PULSE_MS, easing: "cubic-bezier(.5,0,.6,1)" },
    );
    arrival = window.setTimeout(() => light(index), LIGHT_AFTER_MS);
  };
  const next = () => fire((current + 1) % cards.length);
  const stop = () => clearInterval(step);
  const start = () => {
    stop();
    if (visible) step = window.setInterval(next, STEP_MS);
  };

  const screen = new IntersectionObserver(
    (entries) => {
      const entry = entries[entries.length - 1];
      // The blinking dots and the button's beam are CSS, paused through this.
      wrap.toggleAttribute("data-idle", !entry.isIntersecting);
      const wasVisible = visible;
      visible = ready && entry.intersectionRatio >= 0.25;
      if (visible === wasVisible) return;
      if (visible) next();
      start();
    },
    { threshold: [0, 0.25] },
  );
  screen.observe(wrap);

  (ready ? cards : []).forEach((card, index) => {
    const options = { signal: listeners.signal };
    card.addEventListener(
      "pointerenter",
      () => {
        stop();
        if (current !== index) fire(index);
      },
      options,
    );
    card.addEventListener("pointerleave", start, options);
  });

  return () => {
    listeners.abort();
    resize.disconnect();
    screen.disconnect();
    stop();
    clearTimeout(arrival);
    pulse?.cancel();
    chip.removeAttribute("data-fire");
    wrap.removeAttribute("data-idle");
    cards.forEach((card) => card.removeAttribute("data-on"));
  };
}
