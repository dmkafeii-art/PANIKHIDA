// Lock-screen, headset and car controls for the recordings (Media Session API).
// Works alongside player.js without changing it: player.js still decides what plays
// and when; this file tells the phone what is playing and passes its buttons back.
(() => {
  if (!('mediaSession' in navigator) || typeof MediaMetadata === 'undefined') return;
  const players = [...document.querySelectorAll('#tracks audio')];
  if (!players.length) return;

  const session = navigator.mediaSession;
  const artwork = [
    {src: new URL('assets/icons/panikhida-180.png', location.href).href, sizes: '180x180', type: 'image/png'},
    {src: new URL('assets/rodion.webp', location.href).href, sizes: '1086x1448', type: 'image/webp'},
  ];
  const titleOf = player => document.getElementById(player.getAttribute('aria-labelledby'))?.textContent.trim() || 'PANIKHIDA';
  let current = null;

  function showPosition(player) {
    if (!('setPositionState' in session) || !Number.isFinite(player.duration)) return;
    try {
      session.setPositionState({duration: player.duration, playbackRate: player.playbackRate, position: Math.min(player.currentTime, player.duration)});
    } catch {
      // Some browsers reject a position while the duration is still settling.
    }
  }

  function playNeighbour(step) {
    const next = players[players.indexOf(current) + step];
    if (!next) return;
    next.currentTime = 0;
    next.play().catch(() => {});
  }

  for (const player of players) {
    player.addEventListener('play', () => {
      current = player;
      session.metadata = new MediaMetadata({title: titleOf(player), artist: 'PANIKHIDA', album: 'New York Sessions', artwork});
      session.playbackState = 'playing';
      showPosition(player);
    });
    player.addEventListener('pause', () => {
      if (player === current) session.playbackState = 'paused';
    });
    for (const event of ['loadedmetadata', 'seeked', 'ratechange']) {
      player.addEventListener(event, () => { if (player === current) showPosition(player); });
    }
  }

  const handle = (action, handler) => {
    try { session.setActionHandler(action, handler); } catch { /* action not supported here */ }
  };
  handle('play', () => { (current || players[0]).play().catch(() => {}); });
  handle('pause', () => current?.pause());
  handle('stop', () => { if (current) { current.pause(); current.currentTime = 0; } });
  handle('previoustrack', () => {
    if (!current) return;
    if (current.currentTime > 3) { current.currentTime = 0; return; }
    playNeighbour(-1);
  });
  handle('nexttrack', () => { if (current) playNeighbour(1); });
  handle('seekto', details => {
    if (!current) return;
    if (details.fastSeek && 'fastSeek' in current) current.fastSeek(details.seekTime);
    else current.currentTime = details.seekTime;
  });
  handle('seekbackward', details => { if (current) current.currentTime = Math.max(0, current.currentTime - (details.seekOffset || 10)); });
  handle('seekforward', details => { if (current) current.currentTime = Math.min(current.duration || Infinity, current.currentTime + (details.seekOffset || 10)); });
})();
