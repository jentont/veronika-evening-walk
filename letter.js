const cover = document.querySelector('#cover');
const openButton = document.querySelector('#open');
for (const surface of document.querySelectorAll('.mat, .panorama')) {
  const sparks = document.createElement('div');
  sparks.className = 'sparks';
  for (let index = 0; index < 32; index++) {
    const spark = document.createElement('i');
    spark.style.left = `${Math.random() * 100}%`;
    spark.style.top = `${10 + Math.random() * 90}%`;
    spark.style.setProperty('--size', `${1 + Math.random() * 2}px`);
    spark.style.setProperty('--duration', `${5 + Math.random() * 7}s`);
    spark.style.animationDelay = `${-12 * Math.random()}s`;
    sparks.append(spark);
  }
  surface.append(sparks);
}
cover.addEventListener('pointermove', event => {
  if (motion.matches) return;
  const x = event.clientX / innerWidth - .5;
  const y = event.clientY / innerHeight - .5;
  cover.style.setProperty('--dx', x * 26 + 'px');
  cover.style.setProperty('--dy', y * 18 + 'px');
  cover.style.setProperty('--tilt', x * 9 + 'deg');
});
const walk = document.querySelector('#walk');
const square = walk.querySelector('img');
const screenCanvas = walk.querySelector('canvas');
const skip = walk.querySelector('button');
const drawing = screenCanvas.getContext('2d');
let frame;

function showInvitation() {
  cancelAnimationFrame(frame);
  walk.hidden = true;
  cover.hidden = true;
  document.body.classList.replace('sealed', 'revealed');
  document.querySelectorAll('[inert]').forEach(section => section.inert = false);
  document.querySelector('#greeting').focus({preventScroll:true});
}

function projectSquare(progress) {
  const density = Math.min(devicePixelRatio, 2, 1800 / Math.max(innerWidth, innerHeight));
  const width = Math.round(innerWidth * density);
  const height = Math.round(innerHeight * density);
  if (screenCanvas.width !== width || screenCanvas.height !== height) {
    screenCanvas.width = width;
    screenCanvas.height = height;
  }
  const imageWidth = square.naturalWidth;
  const imageHeight = square.naturalHeight;
  const ground = Math.round(imageHeight * .78);
  const scale = Math.max(width / imageWidth, height / imageHeight) * 1.025;
  const travel = progress * progress * (3 - 2 * progress);
  const camera = .09 * travel;
  const center = .46 + .25 * travel;
  const zoom = scale / (1 - camera);
  const left = Math.min(0, Math.max(width - imageWidth * zoom, width / 2 - center * imageWidth * zoom));
  const top = -height * .012 + Math.sin(progress * Math.PI * 8) * height * .002;
  const base = top + ground * zoom;
  drawing.drawImage(square, 0, 0, imageWidth, ground, left, top, imageWidth * zoom, ground * zoom);
  const horizon = base - 64 * zoom;
  for (let row = Math.floor(base); row < height; row += 2) {
    const distance = (row - horizon) / (64 * zoom);
    const depth = 1 + camera * (distance - 1);
    const sourceRow = ground + (row - base) / (zoom * depth);
    const offset = (left - width / 2) * depth + width / 2;
    drawing.drawImage(square, 0, sourceRow, imageWidth, 2 / (zoom * depth * depth),
      offset, row, imageWidth * zoom * depth, 2);
  }
}

function startWalk() {
  cover.hidden = true;
  if (motion.matches || !drawing || !square.naturalWidth) return showInvitation();
  walk.hidden = false;
  skip.focus({preventScroll:true});
  const start = performance.now();
  function render(now) {
    const elapsed = now - start;
    if (elapsed >= 3200 || motion.matches) return showInvitation();
    projectSquare(Math.min(1, elapsed / 3000));
    frame = requestAnimationFrame(render);
  }
  render(start);
}

skip.addEventListener('click', showInvitation);
walk.addEventListener('keydown', event => {
  if (event.key === 'Escape') showInvitation();
});
openButton.addEventListener('click', () => {
  openButton.disabled = true;
  cover.classList.add('unfold');
  setTimeout(startWalk, motion.matches ? 0 : 1000);
});
addEventListener('scroll', () => {
  if (!motion.matches) document.body.style.setProperty('--scroll', Math.min(scrollY * .18, 80) + 'px');
}, {passive:true});

document.body.dataset.stage = 'scene';
document.querySelectorAll('[data-stage]').forEach(button => {
  if (button.tagName !== 'BUTTON') return;
  button.addEventListener('click', () => {
    document.body.dataset.stage = button.dataset.stage;
    window.scrollTo(0, 0);
    const heading = document.querySelector({scene:'#greeting',note:'.note p',places:'.planner h2'}[button.dataset.stage]);
    heading.tabIndex = -1;
    heading.focus({preventScroll:true});
  });
});

