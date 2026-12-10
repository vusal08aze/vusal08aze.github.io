const keyMap = { KeyA: 'left', KeyD: 'right', Space: 'jump', KeyE: 'interact' };
export class Input {
  constructor(active, interact, pause) {
    this.held = new Map();
    this.jump = false;
    window.addEventListener('keydown', (e) => {
      if (!active() || e.ctrlKey || e.altKey || e.metaKey) return;
      if (e.code === 'Escape') {
        e.preventDefault();
        if (!e.repeat) pause();
        return;
      }
      const action = keyMap[e.code];
      if (action) {
        e.preventDefault();
        if (!e.repeat) this.press(e.code, action, interact);
      }
    });
    window.addEventListener('keyup', (e) => this.held.delete(e.code));
    for (const button of document.querySelectorAll('[data-control]')) {
      button.addEventListener('pointerdown', (e) => {
        if (!active()) return;
        e.preventDefault();
        button.setPointerCapture(e.pointerId);
        this.press(e.pointerId, button.dataset.control, interact);
        if (active()) button.classList.add('held');
      });
      const release = (e) => {
        this.held.delete(e.pointerId);
        button.classList.remove('held');
      };
      for (const event of ['pointerup', 'pointercancel', 'lostpointercapture'])
        button.addEventListener(event, release);
      button.addEventListener('contextmenu', (e) => e.preventDefault());
    }
  }
  press(id, action, interact) {
    this.held.set(id, action);
    if (action === 'jump') this.jump = true;
    if (action === 'interact') interact();
  }
  get axis() {
    const actions = new Set(this.held.values());
    return Number(actions.has('right')) - Number(actions.has('left'));
  }
  takeJump() {
    const value = this.jump;
    this.jump = false;
    return value;
  }
  clear() {
    this.held.clear();
    this.jump = false;
    document.querySelectorAll('.held').forEach((b) => b.classList.remove('held'));
  }
}
