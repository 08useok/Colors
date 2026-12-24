// On-screen controls for phones and tablets: a move stick, a menu button in matches (Esc on a keyboard),
// and buttons that also work while another finger holds the stick.
const RADIUS = 46, DEAD_ZONE = .22;

export function createTouchControls({ document, buttons, ultimateButton }) {
  const stick = document.createElement('div');
  stick.id = 'touch-stick'; stick.className = 'touch-stick'; stick.setAttribute('aria-hidden', 'true');
  const knob = document.createElement('i'); stick.append(knob);
  const menu = document.createElement('button');
  menu.id = 'touch-menu-btn'; menu.className = 'touch-menu-btn'; menu.type = 'button'; menu.textContent = '☰ 메뉴';
  menu.addEventListener('click', () => document.body.classList.toggle('beta-ui-peek'));
  document.body.append(stick, menu);

  const move = { x: 0, y: 0 };
  let pointer = null;
  const release = () => { pointer = null; move.x = move.y = 0; knob.style.transform = ''; stick.classList.remove('active'); };
  const follow = event => {
    const rect = stick.getBoundingClientRect();
    let x = (event.clientX - rect.left - rect.width / 2) / RADIUS, y = (event.clientY - rect.top - rect.height / 2) / RADIUS;
    const length = Math.hypot(x, y);
    if (length > 1) { x /= length; y /= length; }
    knob.style.transform = `translate(${x * RADIUS}px, ${y * RADIUS}px)`;
    move.x = length < DEAD_ZONE ? 0 : x; move.y = length < DEAD_ZONE ? 0 : -y;
  };
  // The stick keeps its events to itself, so it never moves or releases an aim held by another finger.
  stick.addEventListener('pointerdown', event => {
    event.stopPropagation(); event.preventDefault();
    if (pointer !== null) return;
    pointer = event.pointerId; stick.setPointerCapture(pointer); stick.classList.add('active'); follow(event);
  });
  stick.addEventListener('pointermove', event => { event.stopPropagation(); if (event.pointerId === pointer) follow(event); });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) stick.addEventListener(type, event => { event.stopPropagation(); if (event.pointerId === pointer) release(); });
  addEventListener('blur', release);

  // Browsers send no click for a finger that taps while another is down, or that drags to aim. Click on release instead.
  buttons.addEventListener('touchend', event => { if (event.cancelable) event.preventDefault(); }, { passive: false });
  buttons.addEventListener('pointerup', event => {
    const button = event.pointerType === 'touch' && event.target.closest?.('button');
    if (!button) return;
    const over = document.elementFromPoint(event.clientX, event.clientY)?.closest?.('button') === button;
    // After the page's own pointerup handlers have ended the aim, as with a native click.
    if (over || button === ultimateButton) setTimeout(() => button.click(), 0);
  });

  return {
    move,
    setActive(on) { document.body.classList.toggle('touch-controls', on); if (!on) release(); },
  };
}
