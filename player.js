const players = [...document.querySelectorAll('#tracks audio')];
const playbackStatus = document.querySelector('#playback-status');
let activePlayer = null;

for (const [index, player] of players.entries()) {
  const lyrics = player.parentElement.querySelector('.lyrics');
  player.addEventListener('play', () => {
    activePlayer = player;
    playbackStatus.textContent = '';
    for (const other of players) {
      if (other === player) continue;
      if (!other.paused) other.pause();
      other.parentElement.querySelector('.lyrics').open = false;
    }
    lyrics.open = true;
  });
  player.addEventListener('ended', async () => {
    const next = players[index + 1];
    if (!next || activePlayer !== player) return;
    next.currentTime = 0;
    try {
      await next.play();
      if (activePlayer === next) {
        next.parentElement.querySelector('.track-heading').scrollIntoView({block: 'nearest'});
      }
    } catch {
      if (activePlayer !== player) return;
      const title = document.getElementById(next.getAttribute('aria-labelledby')).textContent;
      next.after(playbackStatus);
      playbackStatus.textContent = `Press play to continue with ${title}.`;
      next.scrollIntoView({block: 'nearest'});
    }
  });
  enableSingAlong(player, lyrics);
}

function enableSingAlong(player, lyrics) {
  const sheet = lyrics.querySelector('.lyric-sheet');
  const trackTitle = document.getElementById(player.getAttribute('aria-labelledby')).textContent;
  const source = player.getAttribute('src');
  const storageKey = `panikhida:lyrics:v1:${source}`;
  const automatic = typeof builtInLyricTimings === 'undefined' ? [] : builtInLyricTimings[source] ?? [];
  const lines = [];
  const content = document.createDocumentFragment();

  for (const stanza of sheet.textContent.trim().split(/\n\s*\n/)) {
    const paragraph = document.createElement('p');
    paragraph.className = 'lyric-stanza';
    for (const text of stanza.split('\n')) {
      const line = document.createElement('span');
      const speaker = /^\[(.+)\]$/.exec(text);
      line.className = speaker ? 'lyric-speaker' : 'lyric-line';
      line.textContent = speaker ? speaker[1] : text;
      paragraph.append(line);
      if (!speaker) lines.push(line);
    }
    content.append(paragraph);
  }
  sheet.replaceChildren(content);
  sheet.classList.add('has-lines');

  const tools = document.createElement('div');
  tools.className = 'lyric-tools';
  tools.innerHTML = `
    <div class="lyric-actions">
      <button type="button" data-sync>Sync from start</button>
      <button type="button" data-auto hidden>Use automatic timing</button>
    </div>
    <div class="lyric-actions" hidden>
      <button type="button" data-mark>Mark line</button>
      <button type="button" data-skip>Skip line</button>
      <button type="button" data-save>Save timing</button>
      <button type="button" data-cancel>Cancel</button>
    </div>
    <p class="lyric-sync-state" role="status"></p>
  `;
  sheet.before(tools);

  const sync = tools.querySelector('[data-sync]');
  const useAuto = tools.querySelector('[data-auto]');
  const mark = tools.querySelector('[data-mark]');
  const skip = tools.querySelector('[data-skip]');
  const save = tools.querySelector('[data-save]');
  const cancel = tools.querySelector('[data-cancel]');
  const status = tools.querySelector('[role="status"]');
  let custom = [];
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(stored)) {
      let previousTime = -1;
      let previousLine = -1;
      custom = stored.filter(cue => {
        if (!Array.isArray(cue)) return false;
        const [time, line] = cue;
        if (!Number.isFinite(time) || time < 0 || time <= previousTime ||
            !Number.isInteger(line) || line <= previousLine || line >= lines.length) return false;
        previousTime = time;
        previousLine = line;
        return true;
      });
    }
  } catch {
    // The player also works when browser storage is unavailable.
  }

  let draft = null;
  let nextLine = 0;
  let highlighted = null;

  function highlight(index) {
    const line = lines[index] ?? null;
    if (line === highlighted) return;
    highlighted?.removeAttribute('aria-current');
    highlighted = line;
    if (!line) return;
    line.setAttribute('aria-current', 'true');
    if (!lyrics.open) return;
    const panel = sheet.getBoundingClientRect();
    const box = line.getBoundingClientRect();
    if (box.top < panel.top + 16 || box.bottom > panel.bottom - 16) {
      sheet.scrollTop += box.top - panel.top - sheet.clientHeight / 3;
    }
  }

  function followPlayback() {
    if (draft) return;
    let index = -1;
    if (!player.ended) {
      for (const [start, line, end = Infinity] of (custom.length ? custom : automatic)) {
        if (start > player.currentTime) break;
        index = player.currentTime < end ? line : -1;
      }
    }
    highlight(index);
  }

  function updateEditor() {
    const lastTime = draft.at(-1)?.[0] ?? -1;
    mark.setAttribute('aria-disabled', String(nextLine >= lines.length || player.currentTime <= lastTime));
    skip.disabled = nextLine >= lines.length;
    save.disabled = draft.length === 0;
    highlight(nextLine);
  }

  function announceNextLine() {
    status.textContent = nextLine < lines.length
      ? `Line ${nextLine + 1} of ${lines.length}. Mark it when you hear it begin.`
      : 'Finished marking. Save timing to follow along on replay.';
  }

  function finishEditing(message) {
    draft = null;
    updateSyncLabel();
    sync.parentElement.hidden = false;
    mark.parentElement.hidden = true;
    status.textContent = message;
    followPlayback();
    sync.focus();
  }

  function updateSyncLabel() {
    sync.textContent = custom.length || automatic.length ? 'Adjust timing' : 'Sync from start';
    sync.setAttribute('aria-label', `${sync.textContent} for ${trackTitle}`);
    useAuto.hidden = !custom.length || !automatic.length;
  }

  const initialMessage = source === 'assets/audio/i-dont-chase-i-call.mp3'
    ? 'Draft timing is approximate. Use Adjust timing to fine-tune the lyrics by ear.'
    : automatic.length
      ? 'Lyrics follow the recording where timing is available.'
      : 'Sync once to highlight each line on replay.';
  const savedMessage = 'Sing-along timing saved in this browser.';
  updateSyncLabel();
  status.textContent = custom.length ? savedMessage : initialMessage;

  sync.addEventListener('click', () => {
    draft = [];
    nextLine = 0;
    player.currentTime = 0;
    sync.parentElement.hidden = true;
    mark.parentElement.hidden = false;
    sheet.scrollTop = 0;
    updateEditor();
    status.textContent = 'Press play if paused, then mark each highlighted line when it begins.';
    mark.focus();
  });

  mark.addEventListener('click', () => {
    const time = player.currentTime;
    if (!draft || nextLine >= lines.length || time <= (draft.at(-1)?.[0] ?? -1)) return;
    draft.push([time, nextLine]);
    nextLine++;
    updateEditor();
    announceNextLine();
    if (nextLine === lines.length) save.focus();
  });

  skip.addEventListener('click', () => {
    nextLine++;
    updateEditor();
    announceNextLine();
    if (nextLine === lines.length) (draft.length ? save : cancel).focus();
  });

  save.addEventListener('click', () => {
    custom = draft;
    let message = savedMessage;
    try {
      localStorage.setItem(storageKey, JSON.stringify(custom));
    } catch {
      message = 'Sing-along timing is active for this visit.';
    }
    finishEditing(message);
  });

  cancel.addEventListener('click', () => {
    finishEditing(custom.length ? savedMessage : initialMessage);
  });

  useAuto.addEventListener('click', () => {
    custom = [];
    try {
      localStorage.removeItem(storageKey);
    } catch {
      // Automatic timing also works when browser storage is unavailable.
    }
    finishEditing(initialMessage);
  });

  for (const event of ['timeupdate', 'seeking', 'ended']) {
    player.addEventListener(event, () => {
      if (draft) updateEditor();
      else followPlayback();
    });
  }

  lyrics.addEventListener('toggle', () => {
    if (!lyrics.open) return;
    highlight(-1);
    if (draft) updateEditor();
    else followPlayback();
  });
}
