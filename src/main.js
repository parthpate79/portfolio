/**
 * MAIN ENTRYPOINT: PORTFOLIO CONTROLLER
 */
import { getPortfolioData } from './data.js';
import { initBackgroundCanvas } from './canvas.js';
import { toggleSound, isSoundEnabled, playClickSound, playSuccessSound } from './audio.js';
import { renderProjectsGrid, initProjectFilters } from './projects.js';
import { initPlaygroundStudio } from './playground.js';
import { initCommandPalette } from './commandPalette.js';
import { initAdminModal } from './adminModal.js';
import * as lucide from 'lucide';

// Attach lucide globally for dynamic icon creation
window.lucide = lucide;

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Canvas & Playground
  initBackgroundCanvas();
  initPlaygroundStudio();
  initCommandPalette();

  // 2. Load & Render Portfolio Data
  let portfolioData = getPortfolioData();
  renderAllPortfolioContent(portfolioData);

  // 3. Initialize Admin Live Data Manager
  initAdminModal((updatedData) => {
    portfolioData = updatedData;
    renderAllPortfolioContent(portfolioData);
  });

  // 4. Setup Theme Selector
  setupThemeSelector();

  // 5. Setup Audio Sound Toggle
  setupAudioToggle();

  // 6. Setup Live Clock & Local Time
  setupLiveClock();

  // 7. Setup Form & Copy Email Handlers
  setupContactForm();

  // 8. Setup Mobile Drawer Toggle
  setupMobileDrawer();

  // 9. Typing Effect in Hero
  initTypingEffect();

  // 10. Scroll Observer for Back to Top Button
  setupScrollControls();
});

/**
 * Renders all dynamic sections from active portfolioData
 */
function renderAllPortfolioContent(data) {
  const { personalInfo, skills, projects, experiences, testimonials } = data;

  // Hero Section
  if (personalInfo) {
    setTextContent('header-brand-name', personalInfo.name);
    setTextContent('hero-name', personalInfo.name);
    setTextContent('footer-name', personalInfo.name);
    setTextContent('hero-bio', personalInfo.bio);
    setTextContent('hero-availability', personalInfo.availability);
    setTextContent('contact-location-text', personalInfo.location || "San Francisco, CA");
    
    const emailLink = document.getElementById('contact-email-link');
    if (emailLink && personalInfo.email) {
      emailLink.textContent = personalInfo.email;
      emailLink.href = `mailto:${personalInfo.email}`;
    }

    // Hero Stats
    const statsContainer = document.getElementById('hero-stats-container');
    if (statsContainer && personalInfo.stats) {
      statsContainer.innerHTML = personalInfo.stats.map(s => `
        <div class="stat-item">
          <h3>${s.value}</h3>
          <p>${s.label}</p>
        </div>
      `).join('');
    }
  }

  // Skills Matrix
  renderSkillsMatrix(skills || []);

  // Projects Grid & Filters
  renderProjectsGrid(projects || [], 'all');
  initProjectFilters(projects || []);

  // Experience Timeline
  renderExperienceTimeline(experiences || []);

  // Testimonials Grid
  renderTestimonials(testimonials || []);

  // Refresh Lucide Icons
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

/**
 * Renders Skills Grid with Category Filters
 */
function renderSkillsMatrix(skills, activeCat = 'all') {
  const container = document.getElementById('skills-grid-container');
  const filterBar = document.getElementById('skill-filter-bar');
  if (!container) return;

  const filtered = activeCat === 'all'
    ? skills
    : skills.filter(s => s.category === activeCat);

  container.innerHTML = filtered.map(skill => `
    <div class="glass-card skill-card">
      <div class="skill-card-top">
        <div class="skill-info">
          <div class="skill-icon-box">
            <i data-lucide="${skill.icon || 'code'}"></i>
          </div>
          <div>
            <div class="skill-name">${skill.name}</div>
            <span class="tag-badge" style="font-size: 0.7rem; text-transform: uppercase;">${skill.category}</span>
          </div>
        </div>
        <span class="skill-percent">${skill.level}%</span>
      </div>
      <div class="progress-bar-track">
        <div class="progress-bar-fill" style="width: ${skill.level}%;"></div>
      </div>
    </div>
  `).join('');

  if (window.lucide) window.lucide.createIcons();

  // Attach filter events
  if (filterBar) {
    filterBar.querySelectorAll('.filter-tab').forEach(tab => {
      tab.addEventListener('click', (e) => {
        playClickSound();
        filterBar.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
        e.target.classList.add('active');
        const cat = e.target.getAttribute('data-skill-cat');
        renderSkillsMatrix(skills, cat);
      });
    });
  }
}

/**
 * Renders Experience Timeline
 */
function renderExperienceTimeline(experiences) {
  const container = document.getElementById('experience-timeline-container');
  if (!container) return;

  container.innerHTML = experiences.map(exp => `
    <div class="glass-card timeline-card">
      <div class="timeline-header">
        <h3 class="timeline-role">${exp.role}</h3>
        <span class="timeline-period">${exp.period}</span>
      </div>
      <div class="timeline-company">${exp.company} • ${exp.location}</div>
      <p style="color: var(--text-muted); font-size: 0.95rem;">${exp.details}</p>
    </div>
  `).join('');
}

/**
 * Renders Testimonials
 */
function renderTestimonials(testimonials) {
  const container = document.getElementById('testimonials-grid-container');
  if (!container) return;

  container.innerHTML = testimonials.map(t => `
    <div class="glass-card testimonial-card">
      <div class="rating-stars">
        ${'<i data-lucide="star" style="width:16px; fill:#f59e0b;"></i>'.repeat(t.rating || 5)}
      </div>
      <p class="testimonial-quote">"${t.quote}"</p>
      <div class="testimonial-author">
        <img src="${t.avatar}" alt="${t.name}" class="author-avatar" />
        <div>
          <div class="author-name">${t.name}</div>
          <div class="author-role">${t.title}, ${t.company}</div>
        </div>
      </div>
    </div>
  `).join('');
}

/**
 * Typing Effect
 */
function initTypingEffect() {
  const typedEl = document.getElementById('typed-text');
  if (!typedEl) return;

  const roles = [
    "High-Performance Web Apps",
    "Interactive WebGL Canvas 3D",
    "Glassmorphic UI Systems",
    "Scalable Full-Stack Products"
  ];

  let roleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;

  function type() {
    const current = roles[roleIdx];

    if (isDeleting) {
      typedEl.textContent = current.substring(0, charIdx - 1);
      charIdx--;
    } else {
      typedEl.textContent = current.substring(0, charIdx + 1);
      charIdx++;
    }

    let speed = isDeleting ? 40 : 80;

    if (!isDeleting && charIdx === current.length) {
      speed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      speed = 400;
    }

    setTimeout(type, speed);
  }

  type();
}

/**
 * Setup Theme Selector
 */
function setupThemeSelector() {
  const selector = document.getElementById('theme-selector');
  if (!selector) return;

  selector.addEventListener('change', (e) => {
    playClickSound();
    document.documentElement.setAttribute('data-theme', e.target.value);
    showToast(`Theme changed to ${e.target.options[e.target.selectedIndex].text}`);
  });
}

/**
 * Setup Audio Sound Toggle
 */
function setupAudioToggle() {
  const btn = document.getElementById('sound-toggle-btn');
  const icon = document.getElementById('sound-icon');
  const text = document.getElementById('sound-text');

  if (!btn) return;

  btn.addEventListener('click', () => {
    const enabled = toggleSound();
    btn.classList.toggle('active', enabled);
    text.textContent = enabled ? 'Audio ON' : 'Audio OFF';
    if (icon) {
      icon.setAttribute('data-lucide', enabled ? 'volume-2' : 'volume-x');
    }
    if (window.lucide) window.lucide.createIcons();
    if (enabled) playSuccessSound();
    showToast(enabled ? "Sound synth feedback activated" : "Sound feedback muted");
  });
}

/**
 * Live Clock
 */
function setupLiveClock() {
  const clock = document.getElementById('local-time-clock');
  if (!clock) return;

  function updateTime() {
    const now = new Date();
    clock.textContent = now.toLocaleTimeString('en-US', { timeZone: 'America/Los_Angeles', hour: '2-digit', minute: '2-digit', second: '2-digit' }) + ' PST';
  }

  updateTime();
  setInterval(updateTime, 1000);
}

/**
 * Form & Copy Email
 */
function setupContactForm() {
  const form = document.getElementById('contact-form');
  const copyBtn = document.getElementById('copy-email-btn');

  if (form) {
    form.querySelectorAll('.budget-chip').forEach(chip => {
      chip.addEventListener('click', (e) => {
        playClickSound();
        form.querySelectorAll('.budget-chip').forEach(c => c.classList.remove('active'));
        e.currentTarget.classList.add('active');
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      playSuccessSound();
      showToast("Message sent successfully! I will reach out shortly.");
      form.reset();
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const email = document.getElementById('contact-email-link')?.textContent || '';
      navigator.clipboard.writeText(email);
      playSuccessSound();
      showToast("Email address copied to clipboard!");
    });
  }
}

/**
 * Mobile Drawer Navigation
 */
function setupMobileDrawer() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const closeBtn = document.getElementById('close-drawer-btn');

  if (toggleBtn && drawer) {
    toggleBtn.addEventListener('click', () => drawer.classList.add('open'));
  }
  if (closeBtn && drawer) {
    closeBtn.addEventListener('click', () => drawer.classList.remove('open'));
  }

  drawer?.querySelectorAll('.drawer-link').forEach(link => {
    link.addEventListener('click', () => drawer.classList.remove('open'));
  });
}

/**
 * Scroll Controls
 */
function setupScrollControls() {
  const scrollTopBtn = document.getElementById('scroll-to-top');

  window.addEventListener('scroll', () => {
    if (scrollTopBtn) {
      if (window.scrollY > 400) {
        scrollTopBtn.style.opacity = '1';
        scrollTopBtn.style.pointerEvents = 'auto';
      } else {
        scrollTopBtn.style.opacity = '0';
        scrollTopBtn.style.pointerEvents = 'none';
      }
    }
  });

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

/**
 * Helper: Toast Notification
 */
export function showToast(message) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i data-lucide="check-circle" style="color: var(--accent-secondary);"></i> <span>${message}</span>`;
  container.appendChild(toast);

  if (window.lucide) window.lucide.createIcons();

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.3s';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

function setTextContent(id, text) {
  const el = document.getElementById(id);
  if (el && text) el.textContent = text;
}
