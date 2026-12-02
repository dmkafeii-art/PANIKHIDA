const gallery = document.querySelector('#gallery');
const grid = gallery?.querySelector('.gallery-grid');
const frames = [...(grid?.querySelectorAll('.gallery-frame') ?? [])];
const photos = frames.map(frame => frame.querySelector('a'));
const viewer = gallery?.querySelector('.gallery-viewer');

if (gallery && frames.length > 1) {
  const toolbar = gallery.querySelector('.gallery-toolbar');
  const carouselControls = toolbar.querySelector('[data-carousel-controls]');
  const counter = toolbar.querySelector('.gallery-count');
  const announcement = toolbar.querySelector('.gallery-announcement');
  const pauseButton = toolbar.querySelector('[data-gallery-pause]');
  const toggleButton = toolbar.querySelector('[data-gallery-toggle]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const lastPhotoKey = 'panikhida:gallery:last-photo:v1';

  function chooseStartPhoto() {
    let previous = -1;
    try {
      const saved = localStorage.getItem(lastPhotoKey);
      const index = saved === null ? -1 : Number(saved);
      if (Number.isInteger(index) && index >= 0 && index < frames.length) previous = index;
    } catch {
      // The gallery still opens on a random photo without browser storage.
    }
    const choices = frames.length - (previous < 0 ? 0 : 1);
    let index = Math.floor(Math.random() * choices);
    if (previous >= 0 && index >= previous) index++;
    return index;
  }

  let selected = chooseStartPhoto();
  let viewed = 0;
  let showingAll = false;
  let paused = reducedMotion.matches;
  let timer = null;

  function render() {
    grid.classList.toggle('is-carousel', !showingAll);
    if (showingAll) grid.removeAttribute('aria-roledescription');
    else grid.setAttribute('aria-roledescription', 'carousel');
    frames.forEach((frame, index) => {
      frame.hidden = !showingAll && index !== selected;
    });
    counter.textContent = `${selected + 1} / ${frames.length}`;
    carouselControls.hidden = showingAll;
    toggleButton.textContent = showingAll ? 'Back to carousel' : `View all ${frames.length} photos`;
    toggleButton.setAttribute('aria-expanded', String(showingAll));
    pauseButton.textContent = paused ? 'Play rotation' : 'Pause rotation';
    pauseButton.setAttribute('aria-pressed', String(paused));
    if (!showingAll) {
      try {
        localStorage.setItem(lastPhotoKey, String(selected));
      } catch {
        // Browser storage is optional.
      }
    }
  }

  function updateTimer() {
    clearInterval(timer);
    timer = null;
    if (showingAll || paused || document.hidden || viewer?.open ||
        grid.matches(':hover') || grid.contains(document.activeElement)) return;
    timer = setInterval(() => {
      selected = (selected + 1) % frames.length;
      render();
    }, 5500);
  }

  function move(step) {
    selected = (selected + step + frames.length) % frames.length;
    render();
    announcement.textContent = `${frames[selected].querySelector('figcaption').textContent}, ${counter.textContent}`;
    updateTimer();
  }

  toolbar.querySelectorAll('[data-gallery-step]').forEach(button => {
    button.addEventListener('click', () => move(Number(button.dataset.galleryStep)));
  });
  pauseButton.addEventListener('click', () => {
    paused = !paused;
    render();
    updateTimer();
  });
  toggleButton.addEventListener('click', () => {
    showingAll = !showingAll;
    render();
    announcement.textContent = showingAll ? `Showing all ${frames.length} photos` : 'Showing carousel';
    updateTimer();
  });

  grid.addEventListener('mouseenter', updateTimer);
  grid.addEventListener('mouseleave', updateTimer);
  grid.addEventListener('focusin', updateTimer);
  grid.addEventListener('focusout', () => setTimeout(updateTimer, 0));
  document.addEventListener('visibilitychange', updateTimer);
  reducedMotion.addEventListener?.('change', event => {
    if (event.matches) paused = true;
    render();
    updateTimer();
  });

  if (typeof viewer?.showModal === 'function') {
    const preview = viewer.querySelector('img');
    const caption = viewer.querySelector('#gallery-caption');

    function showPhoto(index) {
      viewed = (index + photos.length) % photos.length;
      const link = photos[viewed];
      preview.alt = link.querySelector('img').alt;
      preview.src = link.href;
      caption.textContent = frames[viewed].querySelector('figcaption').textContent;
    }

    photos.forEach((link, index) => {
      link.addEventListener('click', event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        showPhoto(index);
        viewer.showModal();
        updateTimer();
      });
    });

    viewer.querySelectorAll('[data-step]').forEach(button => {
      button.addEventListener('click', () => showPhoto(viewed + Number(button.dataset.step)));
    });
    viewer.addEventListener('keydown', event => {
      const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
      if (!step) return;
      event.preventDefault();
      showPhoto(viewed + step);
    });
    viewer.addEventListener('close', () => {
      selected = viewed;
      render();
      updateTimer();
    });
  }

  toolbar.hidden = false;
  render();
  updateTimer();
}
