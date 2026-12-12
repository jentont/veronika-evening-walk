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
openButton.addEventListener('click', () => {
  openButton.disabled = true;
  cover.classList.add('unfold');
  setTimeout(() => {
    cover.hidden = true;
    document.body.classList.replace('sealed', 'revealed');
    document.querySelectorAll('[inert]').forEach(section => section.inert = false);
    document.querySelector('#greeting').focus({preventScroll:true});
  }, motion.matches ? 0 : 1300);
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

