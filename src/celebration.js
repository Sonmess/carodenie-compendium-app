// Victory sound, synthesized with the Web Audio API so it works offline
// without any audio files.

const SOUND_KEY = 'carodenie:sound'

let ctx = null

export function isSoundOn() {
  return localStorage.getItem(SOUND_KEY) !== 'off'
}

export function setSoundOn(on) {
  localStorage.setItem(SOUND_KEY, on ? 'on' : 'off')
}

/** Create/resume the audio context. Call from a click handler (browsers require a gesture). */
export function unlockAudio() {
  const AudioContext = window.AudioContext || window.webkitAudioContext
  if (!AudioContext) return null
  ctx ??= new AudioContext()
  if (ctx.state === 'suspended') ctx.resume()
  return ctx
}

/** A bell-like note: sine + overtone with a soft attack and long decay. */
function bell(ac, out, freq, start, length = 1.2, gain = 0.25) {
  const g = ac.createGain()
  g.gain.setValueAtTime(0.0001, start)
  g.gain.exponentialRampToValueAtTime(gain, start + 0.02)
  g.gain.exponentialRampToValueAtTime(0.0001, start + length)
  g.connect(out)
  for (const [mult, type, level] of [
    [1, 'triangle', 1],
    [2, 'sine', 0.35],
    [3.01, 'sine', 0.12],
  ]) {
    const o = ac.createOscillator()
    const og = ac.createGain()
    o.type = type
    o.frequency.setValueAtTime(freq * mult, start)
    og.gain.value = level
    o.connect(og).connect(g)
    o.start(start)
    o.stop(start + length + 0.05)
  }
}

const NOTE = (semitonesFromA4) => 440 * 2 ** (semitonesFromA4 / 12)

/** Magical rising fanfare with sparkles. */
export function playFanfare() {
  if (!isSoundOn()) return
  const ac = unlockAudio()
  if (!ac) return
  const out = ac.createGain()
  out.gain.value = 0.7
  out.connect(ac.destination)
  const t = ac.currentTime + 0.05

  // C major arpeggio up to the octave, then a full chord.
  const arpeggio = [3, 7, 10, 15] // C5 E5 G5 C6
  arpeggio.forEach((n, i) => bell(ac, out, NOTE(n), t + i * 0.12, 0.9, 0.22))
  const chordAt = t + arpeggio.length * 0.12 + 0.05
  for (const n of [3, 7, 10, 15, 19]) bell(ac, out, NOTE(n), chordAt, 2.2, 0.14)

  // Shimmer: a soft, fixed run up the same C major chord (C6 E6 G6 C7), so it stays in tune.
  ;[15, 19, 22, 27].forEach((n, i) => bell(ac, out, NOTE(n), chordAt + 0.25 + i * 0.09, 0.8, 0.05))
}

/** Short descending motif when Ostara wins. */
export function playDefeat() {
  if (!isSoundOn()) return
  const ac = unlockAudio()
  if (!ac) return
  const out = ac.createGain()
  out.gain.value = 0.6
  out.connect(ac.destination)
  const t = ac.currentTime + 0.05
  ;[10, 6, 3, -2].forEach((n, i) => bell(ac, out, NOTE(n), t + i * 0.22, 0.9, 0.18))
}
