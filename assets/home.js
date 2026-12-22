const hero = document.querySelector('.hero');
const scenes = hero.querySelectorAll('.scenes button');
const captions = hero.querySelectorAll('.tag p');

hero.querySelector('.scenes').hidden = false;
scenes.forEach((button, index) => {
  button.addEventListener('click', () => {
    hero.dataset.scene = index;
    scenes.forEach((item, i) => {
      item.setAttribute('aria-pressed', String(index === i));
      captions[i].hidden = index !== i;
    });
  });
});

const viewer = document.querySelector('dialog');
const shots = [...document.querySelectorAll('.gallery a')];
const [closeButton, previousButton, nextButton] = viewer.querySelectorAll('button');
let selected = 0;

function showScreen(index) {
  selected = (index + shots.length) % shots.length;
  const link = shots[selected];
  const image = viewer.querySelector('img');
  image.src = link.href;
  image.alt = link.querySelector('img').alt;
  viewer.querySelector('span').textContent = (selected + 1) + ' / ' + shots.length + '　' + link.textContent.trim();
  if (!viewer.open) viewer.showModal();
}

function bindViewer(link, index) {
  if (index < 0 || !viewer.showModal) return;
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    showScreen(index);
  });
}

shots.forEach(bindViewer);
document.querySelectorAll('.modes a').forEach(mode => {
  bindViewer(mode, shots.indexOf(document.querySelector(mode.hash)));
});
previousButton.addEventListener('click', () => showScreen(selected - 1));
nextButton.addEventListener('click', () => showScreen(selected + 1));
closeButton.addEventListener('click', () => viewer.close());
viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close();
});
viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') showScreen(selected - 1);
  if (event.key === 'ArrowRight') showScreen(selected + 1);
});
