const cover = document.querySelector('#cover');
const openButton = document.querySelector('#open');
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
    restart();
  }, motion.matches ? 0 : 1300);
});
addEventListener('scroll', () => {
  if (!motion.matches) document.body.style.setProperty('--scroll', Math.min(scrollY * .18, 80) + 'px');
}, {passive:true});
