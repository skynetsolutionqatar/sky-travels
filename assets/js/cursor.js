/* Mouse follower: a dot on the pointer and a ring that trails it.
   Mouse users only; off for touch screens and reduced motion. The system cursor stays visible. */
(() => {
  'use strict';
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const dot = document.createElement('div');
  const ring = document.createElement('div');
  dot.className = 'cursor-dot';
  ring.className = 'cursor-ring';
  dot.setAttribute('aria-hidden', 'true');
  ring.setAttribute('aria-hidden', 'true');
  document.body.append(ring, dot);

  const CLICKABLE = 'a, button, select, summary, label, .btn, [data-shot]';
  const TYPING = 'input, textarea, iframe';
  let x = 0, y = 0, rx = 0, ry = 0, frame = 0, seen = false;

  const follow = () => {
    rx += (x - rx) * 0.18;
    ry += (y - ry) * 0.18;
    ring.style.translate = `${rx}px ${ry}px`;
    frame = Math.abs(x - rx) + Math.abs(y - ry) > 0.2 ? requestAnimationFrame(follow) : 0;
  };
  const show = (on) => { dot.classList.toggle('on', on); ring.classList.toggle('on', on); };

  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    x = e.clientX;
    y = e.clientY;
    if (!seen) { rx = x; ry = y; seen = true; }
    dot.style.translate = `${x}px ${y}px`;
    const t = e.target instanceof Element ? e.target : null;
    show(!t?.closest(TYPING));
    ring.classList.toggle('over', Boolean(t?.closest(CLICKABLE)));
    if (!frame) frame = requestAnimationFrame(follow);
  }, { passive: true });
  addEventListener('pointerdown', () => ring.classList.add('down'));
  addEventListener('pointerup', () => ring.classList.remove('down'));
  document.documentElement.addEventListener('mouseleave', () => show(false));
  addEventListener('blur', () => show(false));
})();
