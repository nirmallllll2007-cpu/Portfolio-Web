const pages = [...document.querySelectorAll('.page')];

// The section currently at the middle of the screen
function current() {
  const middle = innerHeight / 2;
  return Math.max(0, pages.findLastIndex(p => p.getBoundingClientRect().top <= middle));
}
function go(n) {
  const i = Math.max(0, Math.min(n, pages.length - 1));
  pages[i].scrollIntoView();
}

document.getElementById('prev').onclick = () => go(current() - 1);
document.getElementById('next').onclick = () => go(current() + 1);
document.getElementById('toc').onclick = () => go(1);
addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') go(current() + 1);
  if (e.key === 'ArrowLeft') go(current() - 1);
});

// Light up the workflow nodes one by one
let timers = [];
document.getElementById('run').onclick = () => {
  timers.forEach(clearTimeout);
  const nodes = document.querySelectorAll('.node');
  nodes.forEach(n => n.classList.remove('on'));
  timers = [...nodes].map((n, i) => setTimeout(() => n.classList.add('on'), i * 500));
};