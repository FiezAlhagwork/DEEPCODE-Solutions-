import type { ServicesBeltOptions } from "../types/ServicesBelt";

const SECONDS_PER_CARD = 5.5;
const SECONDS_PER_SPARKS = 1.7;

/** Runs the services' conveyor: it moves by itself at a steady speed and
 *  visitors only watch. The same cards are drawn twice, as code and as product,
 *  and the light line decides which half of each is seen: both layers move
 *  together and each is clipped at the line (`--s`). Returns the clean-up. */
export function startServicesBelt({
  section,
  belt,
  rtl,
  reducedMotion,
  onShow,
}: ServicesBeltOptions) {
  const [code, prod, scan] = Array.from(belt.children) as HTMLElement[];
  const layers = [code, prod].map((layer) => ({
    layer,
    cards: Array.from(layer.children) as HTMLElement[],
  }));
  const count = prod.children.length;

  let disposed = false;
  let cardWidth = 0;
  let pitch = 0;
  let lineX = 0;
  let position = 0;
  let current = -1;
  let sinceSparks = 0;
  let frame = 0;
  let previous = 0;

  function draw() {
    for (let i = 0; i < count; i++) {
      // The shortest way round, so the belt never runs out of cards.
      const d = ((((i - position + count / 2) % count) + count) % count) - count / 2;
      const x = rtl
        ? lineX - pitch / 2 + d * pitch - cardWidth / 2
        : lineX + pitch / 2 - d * pitch - cardWidth / 2;
      for (const { cards } of layers) {
        cards[i].style.transform = `translate3d(${x}px,0,0)`;
      }
    }
  }

  function measure() {
    if (disposed) return;
    const width = belt.clientWidth;
    cardWidth = layers[1].cards[0].offsetWidth;
    pitch = cardWidth + (parseFloat(getComputedStyle(belt).columnGap) || 0);
    // Narrow screens give the finished side more of the room.
    lineX = width < 760 ? width * (rtl ? 0.62 : 0.38) : width / 2;
    for (const { layer } of layers) {
      layer.style.setProperty("--s", `${lineX}px`);
    }
    scan.style.left = `${lineX}px`;
    draw();
  }

  function throwSparks() {
    for (const dot of scan.children as HTMLCollectionOf<HTMLElement>) {
      dot.style.top = `${Math.random() * 100}%`;
      const x = (rtl ? -1 : 1) * (30 + Math.random() * 110);
      const y = Math.random() * 50 - 25;
      dot.animate(
        [
          { opacity: 1, transform: "translate(0,0)" },
          {
            opacity: 0,
            transform: `translate(${x}px,${y}px) rotate(120deg)`,
          },
        ],
        {
          duration: 600 + Math.random() * 700,
          delay: Math.random() * 1100,
          easing: "ease-out",
        },
      );
    }
  }

  function tick(now: number) {
    frame = requestAnimationFrame(tick);
    const elapsed = Math.min(0.05, Math.max(0, (now - previous) / 1000));
    previous = now;
    position = (position + elapsed / SECONDS_PER_CARD) % count;
    draw();

    // As soon as a card's front edge touches the line, not when its middle does:
    // the words change with the card, right as its first part is revealed.
    const lead = pitch ? cardWidth / pitch / 2 : 0;
    const arrived = Math.floor(position + 0.5 + lead) % count;
    if (arrived !== current) {
      current = arrived;
      onShow(arrived);
    }

    sinceSparks += elapsed;
    if (sinceSparks > SECONDS_PER_SPARKS) {
      sinceSparks = 0;
      throwSparks();
    }
  }

  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
  }

  measure();
  const resize = new ResizeObserver(measure);
  resize.observe(belt);
  document.fonts?.ready.then(measure);

  const screen = new IntersectionObserver(
    (entries) => {
      const entry = entries[entries.length - 1];
      // The drawings' own loops are CSS, paused through this.
      section.toggleAttribute("data-idle", !entry.isIntersecting);
      const running = !reducedMotion && entry.intersectionRatio >= 0.1;
      if (!running) stop();
      else if (!frame) {
        previous = performance.now();
        frame = requestAnimationFrame(tick);
      }
    },
    { threshold: [0, 0.1] },
  );
  screen.observe(belt);

  return () => {
    disposed = true;
    stop();
    resize.disconnect();
    screen.disconnect();
    for (const dot of scan.children) {
      dot.getAnimations().forEach((animation) => animation.cancel());
    }
    section.removeAttribute("data-idle");
  };
}
