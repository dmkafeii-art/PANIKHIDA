/* Lighter copies for listening: each recording also exists as AAC at 128 kbps in
   assets/audio/stream/ (about 28% smaller than the original MP3, same timing to the millisecond).
   When the browser can play AAC, the player streams the copy; otherwise, or if a copy fails to load,
   it plays the original. The original files are never replaced.

   Runs after player.js, which reads each <audio>'s original src to find its lyric timings, so the
   timings and any saved by the listener keep working. index.html keeps pointing at the originals. */
(() => {
  'use strict';
  const probe = document.createElement('audio');
  if (!probe.canPlayType || !probe.canPlayType('audio/mp4; codecs="mp4a.40.2"')) return;

  for (const audio of document.querySelectorAll('audio[src$=".mp3"]')) {
    const original = audio.getAttribute('src');
    const parts = /^(.*\/)?([^/]+)\.mp3$/.exec(original);
    if (!parts) continue;
    audio.dataset.original = original;
    audio.src = (parts[1] || '') + 'stream/' + parts[2] + '.m4a';
    // if the copy fails right after the listener pressed play, the original starts without a second tap
    let pressed = 0;
    audio.addEventListener('play', () => { pressed = performance.now(); });
    audio.addEventListener('error', () => {
      if (audio.getAttribute('src') === original) return;
      const retry = performance.now() - pressed < 8000;
      audio.src = original;
      if (retry) audio.play().catch(() => {});
    }, {once: true});
  }
})();
