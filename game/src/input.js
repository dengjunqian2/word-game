// Keyboard and mouse state: the game loop consumes pressed keys each frame,
// and click positions are handed to the renderer hit tests.
// `pressed` is a queue, not a map: two presses of the same key inside one
// frame must both land, or a word with a repeated letter (LEVEL, TENT)
// loses a letter when typed fast.
export function makeInput(canvas) {
  const input = {
    keys: {},
    pressed: [],
    mouseX: -1,
    mouseY: -1,
    clicked: false,
    clickX: 0,
    clickY: 0,
    consumeClick() {
      const c = this.clicked;
      this.clicked = false;
      return c;
    },
  };

  window.addEventListener('keydown', (e) => {
    if (e.repeat) return;
    const name = e.key.length === 1
      ? (e.ctrlKey || e.metaKey ? 'Ctrl+' : '') + e.key.toUpperCase()
      : e.key;
    input.keys[name] = true;
    input.pressed.push(name);
    if ([' ', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(e.key)) e.preventDefault();
  });
  window.addEventListener('keyup', (e) => {
    const name = e.key.length === 1
      ? (e.ctrlKey || e.metaKey ? 'Ctrl+' : '') + e.key.toUpperCase()
      : e.key;
    input.keys[name] = false;
  });
  canvas.addEventListener('mousemove', (e) => {
    const r = canvas.getBoundingClientRect();
    input.mouseX = ((e.clientX - r.left) / r.width) * canvas.width;
    input.mouseY = ((e.clientY - r.top) / r.height) * canvas.height;
  });
  canvas.addEventListener('mousedown', (e) => {
    const r = canvas.getBoundingClientRect();
    input.clickX = ((e.clientX - r.left) / r.width) * canvas.width;
    input.clickY = ((e.clientY - r.top) / r.height) * canvas.height;
    input.clicked = true;
  });
  return input;
}
