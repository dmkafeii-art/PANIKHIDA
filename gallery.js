const viewer = document.querySelector('.gallery-viewer');

if (typeof viewer?.showModal === 'function') {
  const photos = [...document.querySelectorAll('.gallery-frame a')];
  const preview = viewer.querySelector('img');
  const caption = viewer.querySelector('#gallery-caption');
  let selected = 0;

  function showPhoto(index) {
    selected = (index + photos.length) % photos.length;
    const link = photos[selected];
    preview.alt = link.querySelector('img').alt;
    preview.src = link.href;
    caption.textContent = link.parentElement.querySelector('figcaption').textContent;
  }

  photos.forEach((link, index) => {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      showPhoto(index);
      viewer.showModal();
    });
  });

  for (const button of viewer.querySelectorAll('[data-step]')) {
    button.addEventListener('click', () => showPhoto(selected + Number(button.dataset.step)));
  }

  viewer.addEventListener('keydown', event => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!step) return;
    event.preventDefault();
    showPhoto(selected + step);
  });
}
