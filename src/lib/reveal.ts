const sectionRange = [0.98, 0.7];
const deckRange = [0.95, 0.5];
const exitDistance = 0.5;
const headerHeight = 72;
const smoothing = 100;
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
const progress = new Map<HTMLElement, number>();
const resize = new ResizeObserver(schedule);
let frame = 0;
let previous = 0;

const clamp = (value: number) => Math.min(1, Math.max(0, value));

function documentTop(node: HTMLElement) {
  let top = 0;
  let current: Element | null = node;
  while (current instanceof HTMLElement) {
    top += current.offsetTop;
    current = current.offsetParent;
  }
  return top;
}

function targetOf(node: HTMLElement, viewport: number, limit: number) {
  if (reduced.matches) return 1;
  if (!node.offsetParent) return 0;
  const top = documentTop(node);
  if (node.dataset.reveal === "exit") {
    const end = top + node.offsetHeight - headerHeight;
    const start = Math.max(end - viewport * exitDistance, 0);
    return 1 - clamp((window.scrollY - start) / Math.max(end - start, 1));
  }
  const [from, to] = node.dataset.reveal === "deck" ? deckRange : sectionRange;
  const start = top - viewport * from;
  const end = Math.min(top - viewport * to, limit);
  return clamp((window.scrollY - start) / Math.max(end - start, 1));
}

function paint(node: HTMLElement, value: number) {
  node.toggleAttribute("data-moving", value < 1);
  node.style.setProperty("--reveal", value.toFixed(4));
}

function update(now: number) {
  const root = document.documentElement;
  const viewport = root.clientHeight;
  const limit = root.scrollHeight - viewport;
  const blend = 1 - Math.exp(-Math.min(now - previous, 64) / smoothing);
  let settled = true;
  previous = now;
  frame = 0;

  const targets = [...progress].map(([node, value]) => {
    if (!node.isConnected) {
      progress.delete(node);
      resize.unobserve(node);
    }
    return { node, value, target: targetOf(node, viewport, limit) };
  });
  for (const { node, value, target } of targets) {
    if (value === target || !progress.has(node)) continue;
    const next = value + (target - value) * blend;
    const done = Math.abs(target - next) < 0.002;
    progress.set(node, done ? target : next);
    paint(node, done ? target : next);
    settled &&= done;
  }
  if (!settled) frame = requestAnimationFrame(update);
}

function schedule() {
  if (frame) return;
  previous = performance.now() - 16;
  frame = requestAnimationFrame(update);
}

export function reveal(node: HTMLElement | null) {
  if (!node || progress.has(node)) return;
  const initial = node.dataset.reveal === "exit" || reduced.matches ? 1 : 0;
  progress.set(node, initial);
  paint(node, initial);
  resize.observe(node);
}

resize.observe(document.documentElement);
window.addEventListener("scroll", schedule, { passive: true });
reduced.addEventListener("change", schedule);
