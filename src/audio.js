/**
 * WEB AUDIO SYNTHESIZER FEEDBACK ENGINE
 */

let audioCtx = null;
let soundEnabled = false;

export function toggleSound() {
  soundEnabled = !soundEnabled;
  if (soundEnabled && !audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  return soundEnabled;
}

export function isSoundEnabled() {
  return soundEnabled;
}

export function playTone(freq = 440, duration = 0.15, type = 'sine') {
  if (!soundEnabled) return;

  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

    gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (e) {
    console.warn("Audio synthesis error:", e);
  }
}

export function playClickSound() {
  playTone(800, 0.08, 'triangle');
}

export function playSuccessSound() {
  playTone(523.25, 0.1, 'sine');
  setTimeout(() => playTone(659.25, 0.15, 'sine'), 80);
}
