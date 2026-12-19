const viewer = document.getElementById('lightbox');
const img = document.getElementById('lightbox-img');
const title = document.getElementById('lightbox-title');
document.querySelectorAll('.zoom').forEach(button => button.addEventListener('click', () => {
  img.src = button.dataset.src;
  img.alt = button.querySelector('img').alt;
  title.textContent = button.dataset.title;
  viewer.showModal();
  document.body.classList.add('modal-open');
}));
document.getElementById('close-lightbox').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', event => {if (event.target === viewer) viewer.close()});
viewer.addEventListener('close', () => document.body.classList.remove('modal-open'));
