// Lyric timing check for PANIKHIDA. Run from the repository root: node tests/lyrics-check.mjs
// For every recording on index.html it checks that lyrics-timing.js has cues, that cues are
// in order and do not overlap, and that every cue points to a lyric line that exists.
// Optional: pass --durations to also check that no cue runs past the end of the MP3, and that each
// streaming copy in assets/audio/stream/ lasts as long as its original (needs ffprobe).
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const html = readFileSync(new URL('index.html', root), 'utf8');
const timings = vm.runInNewContext(readFileSync(new URL('lyrics-timing.js', root), 'utf8') + '\n;builtInLyricTimings', {});
const decode = s => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&nbsp;/g, ' ');
const withDurations = process.argv.includes('--durations');

let failures = 0;
const check = (ok, message) => { console.log((ok ? 'PASS  ' : 'FAIL  ') + message); if (!ok) failures++; };

// Each track: <audio ... src="..."> followed by its lyric sheet.
const trackRe = /<audio[^>]*src="([^"]+)"[\s\S]*?class="lyric-sheet">([\s\S]*?)<\/(?:div|pre|p)>/g;
let match, tracks = 0;
while ((match = trackRe.exec(html))) {
  tracks++;
  const [, src, raw] = match;
  const text = decode(raw.replace(/<[^>]+>/g, '')).trim();
  // Same rules as player.js: stanzas split by blank lines, [Name] lines are speakers, not lyrics.
  const lines = text.split(/\n\s*\n/).flatMap(stanza => stanza.split('\n')).filter(l => !/^\s*\[.+\]\s*$/.test(l));
  const cues = timings[src] || [];
  const name = src.split('/').pop();
  check(cues.length > 0, `${name}: has timed cues (${cues.length} for ${lines.length} lines)`);
  let ordered = true, overlap = [], badLine = [], badSpan = [];
  cues.forEach(([start, line, end], i) => {
    const prev = cues[i - 1];
    if (prev && start < prev[0]) ordered = false;
    if (prev && prev[2] !== undefined && start < prev[2] - 0.001) overlap.push(i + 1);
    if (!Number.isInteger(line) || line < 0 || line >= lines.length) badLine.push(i + 1);
    if (end !== undefined && !(end > start)) badSpan.push(i + 1);
  });
  check(ordered, `${name}: cues are in time order`);
  check(overlap.length === 0, `${name}: no overlapping cues` + (overlap.length ? ` (cues ${overlap.slice(0, 8).join(', ')})` : ''));
  check(badLine.length === 0, `${name}: every cue points to an existing line` + (badLine.length ? ` (cues ${badLine.slice(0, 8).join(', ')})` : ''));
  check(badSpan.length === 0, `${name}: every cue ends after it starts` + (badSpan.length ? ` (cues ${badSpan.slice(0, 8).join(', ')})` : ''));
  const covered = new Set(cues.map(c => c[1])).size;
  console.log(`      ${name}: ${covered} of ${lines.length} lines have a cue`);
  if (withDurations) {
    const seconds = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', new URL(src, root).pathname]).toString());
    const last = Math.max(...cues.map(c => c[2] ?? c[0]));
    check(last <= seconds + 0.5, `${name}: last cue ${last.toFixed(1)} s within the recording (${seconds.toFixed(1)} s)`);
    // the streaming copy (streaming.js) must last as long as the original, so the cues still fit
    const copy = src.replace(/([^/]+)\.mp3$/, 'stream/$1.m4a');
    let copySeconds = NaN;
    try { copySeconds = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', new URL(copy, root).pathname]).toString()); } catch {}
    check(Math.abs(copySeconds - seconds) < 0.1, `${name}: streaming copy ${copy.split('/').pop()} lasts ${Number.isNaN(copySeconds) ? 'missing' : copySeconds.toFixed(2) + ' s'} (original ${seconds.toFixed(2)} s)`);
  }
}
check(tracks === Object.keys(timings).length, `Every recording with timings is on the page (${tracks} tracks, ${Object.keys(timings).length} timing sets)`);
console.log(failures ? `\n${failures} check(s) failed.` : '\nAll checks passed.');
process.exit(failures ? 1 : 0);
