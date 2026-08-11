/**
 * CREATIVE PLAYGROUND LAB: GENERATIVE ART & SYNTHESIZER PADS
 */
import { playTone, playSuccessSound } from './audio.js';

export function initPlaygroundStudio() {
  const canvas = document.getElementById('playground-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height;
  let particles = [];
  let animId = null;

  // Controls
  const ctrlCount = document.getElementById('ctrl-count');
  const ctrlSpeed = document.getElementById('ctrl-speed');
  const ctrlPalette = document.getElementById('ctrl-palette');
  const ctrlSpin = document.getElementById('ctrl-spin');

  const valCount = document.getElementById('val-count');
  const valSpeed = document.getElementById('val-speed');
  const exportBtn = document.getElementById('export-canvas-btn');

  const colorPalettes = {
    neon: ['#6366f1', '#06b6d4', '#ec4899', '#3b82f6'],
    emerald: ['#10b981', '#34d399', '#059669', '#6ee7b7'],
    sunset: ['#f59e0b', '#f43f5e', '#fbbf24', '#e11d48'],
    cosmic: ['#3b82f6', '#8b5cf6', '#a855f7', '#60a5fa']
  };

  function resize() {
    if (!canvas.parentElement) return;
    width = canvas.width = canvas.parentElement.clientWidth;
    height = canvas.height = canvas.parentElement.clientHeight || 280;
    createParticles();
  }

  class LabParticle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.angle = Math.random() * Math.PI * 2;
      this.speed = (Math.random() * 1.5 + 0.5) * parseFloat(ctrlSpeed ? ctrlSpeed.value : 1.5);
      this.radius = Math.random() * 3 + 1;
      const palette = colorPalettes[ctrlPalette ? ctrlPalette.value : 'neon'] || colorPalettes.neon;
      this.color = palette[Math.floor(Math.random() * palette.length)];
    }

    update() {
      const spin = parseFloat(ctrlSpin ? ctrlSpin.value : 2) * 0.01;
      this.angle += spin;
      this.x += Math.cos(this.angle) * this.speed;
      this.y += Math.sin(this.angle) * this.speed;

      if (this.x < 0 || this.x > width || this.y < 0 || this.y > height) {
        this.reset();
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.shadowBlur = 8;
      ctx.shadowColor = this.color;
      ctx.fill();
    }
  }

  function createParticles() {
    particles = [];
    const count = parseInt(ctrlCount ? ctrlCount.value : 120, 10);
    for (let i = 0; i < count; i++) {
      particles.push(new LabParticle());
    }
  }

  function animate() {
    ctx.fillStyle = 'rgba(8, 12, 20, 0.2)';
    ctx.fillRect(0, 0, width, height);

    particles.forEach(p => {
      p.update();
      p.draw();
    });

    animId = requestAnimationFrame(animate);
  }

  // Event Listeners for Controls
  if (ctrlCount) {
    ctrlCount.addEventListener('input', (e) => {
      if (valCount) valCount.textContent = e.target.value;
      createParticles();
    });
  }

  if (ctrlSpeed) {
    ctrlSpeed.addEventListener('input', (e) => {
      if (valSpeed) valSpeed.textContent = `${e.target.value}x`;
      createParticles();
    });
  }

  if (ctrlPalette) {
    ctrlPalette.addEventListener('change', createParticles);
  }

  if (exportBtn) {
    exportBtn.addEventListener('click', () => {
      playSuccessSound();
      const link = document.createElement('a');
      link.download = 'generative-artwork.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    });
  }

  window.addEventListener('resize', resize);
  resize();
  animate();

  // Initialize Synthesizer Pad Controls
  initSynthPads();
}

function initSynthPads() {
  const pads = document.querySelectorAll('.synth-pad');
  if (!pads.length) return;

  function triggerPad(pad) {
    const freq = parseFloat(pad.getAttribute('data-freq'));
    playTone(freq, 0.25, 'triangle');
    pad.classList.add('playing');
    setTimeout(() => pad.classList.remove('playing'), 200);
  }

  pads.forEach(pad => {
    pad.addEventListener('click', () => triggerPad(pad));
  });

  // Keyboard shortcut listener (1-6 keys)
  window.addEventListener('keydown', (e) => {
    if (['1', '2', '3', '4', '5', '6'].includes(e.key)) {
      const idx = parseInt(e.key, 10) - 1;
      if (pads[idx]) triggerPad(pads[idx]);
    }
  });
}
