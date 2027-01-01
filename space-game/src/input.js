// Contrail: keyboard input (adapted from Snow Park's input.js). Held keys via isDown,
// one-shot presses via wasPressed (cleared each frame by endFrame).
const down = new Set();
const pressed = new Set();
const PREVENT = new Set(['Space', 'Tab', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'F1', 'Slash']);

window.addEventListener('keydown', (e) => {
  if (PREVENT.has(e.code)) e.preventDefault();
  if (!e.repeat) pressed.add(e.code);
  if (e.key === '?' || e.key === '/') { e.preventDefault(); if (!e.repeat) pressed.add('Question'); }
  down.add(e.code);
});
window.addEventListener('keyup', (e) => { down.delete(e.code); });
window.addEventListener('blur', () => { down.clear(); });

const any = (...c) => c.some((k) => down.has(k));

export const input = {
  isDown(code) { return down.has(code); },
  wasPressed(code) { return pressed.has(code); },
  anyPressed() { return pressed.size > 0; },
  endFrame() { pressed.clear(); },
  // +1 pull up (S / Down), -1 dive (W / Up): like a plane's stick, push forward to dive
  pitch() { return (any('KeyS', 'ArrowDown') ? 1 : 0) - (any('KeyW', 'ArrowUp') ? 1 : 0); },
  // +1 bank right (D / Right), -1 left (A / Left)
  roll() { return (any('KeyD', 'ArrowRight') ? 1 : 0) - (any('KeyA', 'ArrowLeft') ? 1 : 0); },
  tuck() { return any('ShiftLeft', 'ShiftRight') ? 1 : 0; },
  spread() { return any('Space') ? 1 : 0; },
};
