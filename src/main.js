/**
 * MAIN ENTRYPOINT: PARTH PATEL PORTFOLIO CONTROLLER
 */
import { getPortfolioData } from './data.js';
import { initBackgroundCanvas } from './canvas.js';
import { renderProjectsGrid, initProjectFilters } from './projects.js';
import { initCommandPalette } from './commandPalette.js';
import { initAdminModal } from './adminModal.js';
import * as lucide from 'lucide';

window.lucide = lucide;

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Background Canvas & Command Palette
  initBackgroundCanvas();
  initCommandPalette();

  // 2. Load & Render Portfolio Data
  let portfolioData = getPortfolioData();
  renderAllPortfolioContent(portfolioData);

  // 3. Initialize Admin Content Manager
  initAdminModal((updatedData) => {
    portfolioData = updatedData;
    renderAllPortfolioContent(portfolioData);
  });

  // 4. Setup Theme Selector
  setupThemeSelector();

  // 5. Setup Form & Copy Email Handlers
  setupContactForm();

  // 6. Setup Mobile Drawer Toggle
  setupMobileDrawer();

  // 7. Typing Effect in Hero
  initTypingEffect();

  // 8. Scroll Observer for Back to Top Button
  setupScrollControls();
});

/**
 * Renders all dynamic sections from active portfolioData
 */
function renderAllPortfolioContent(data) {
  const { personalInfo, skills, projects, experiences, education } = data;

  // Hero & Personal Info
  if (personalInfo) {
    setTextContent('header-brand-name', personalInfo.name);
    setTextContent('hero-name', personalInfo.name);
    setTextContent('footer-name', personalInfo.name);
    setTextContent('hero-bio', personalInfo.bio);
    setTextContent('hero-availability', personalInfo.availability);
    setTextContent('contact-location-text', personalInfo.location);

    const avatarImg = document.getElementById('hero-avatar-img');
    if (avatarImg && personalInfo.avatar) {
      avatarImg.src = personalInfo.avatar;
    }

    const primaryEmail = Array.isArray(personalInfo.emails) ? personalInfo.emails[0] : personalInfo.email;
    const emailLink = document.getElementById('contact-email-link');
    if (emailLink && primaryEmail) {
      emailLink.textContent = primaryEmail;
      emailLink.href = `mailto:${primaryEmail}`;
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

  // Deployed Projects Grid & Filters
  renderProjectsGrid(projects || [], 'all');
  initProjectFilters(projects || []);

  // Experience Timeline (Internship)
  renderExperienceTimeline(experiences || []);

  // Academic Education Grid
  renderEducationGrid(education || []);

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
          <div class="skill-name">${skill.name}</div>
        </div>
        <span class="skill-percent">${skill.level}%</span>
      </div>
      <div class="progress-bar-track">
        <div class="progress-bar-fill" style="width: ${skill.level}%;"></div>
      </div>
    </div>
  `).join('');

  if (filterBar) {
    filterBar.querySelectorAll('.filter-tab').forEach(tab => {
      tab.addEventListener('click', (e) => {
        filterBar.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
        e.target.classList.add('active');
        const cat = e.target.getAttribute('data-skill-cat');
        renderSkillsMatrix(skills, cat);
      });
    });
  }
}

/**
 * Renders Internship / Work Experience Timeline
 */
function renderExperienceTimeline(experiences) {
  const container = document.getElementById('experience-timeline-container');
  if (!container) return;

  if (!experiences || experiences.length === 0) {
    container.innerHTML = `
      <div class="glass-card p-6 text-center">
        <p class="text-muted">No internship experience listed.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = experiences.map(exp => `
    <div class="glass-card timeline-card">
      <div class="timeline-header">
        <h3 class="timeline-role">${exp.role}</h3>
        <span class="timeline-period">${exp.period}</span>
      </div>
      <div class="timeline-company">${exp.company} • ${exp.department || 'Software'} • ${exp.location}</div>
      <p style="color: var(--text-muted); font-size: 0.95rem; margin-bottom: 14px;">${exp.details}</p>
      ${exp.keySkills ? `
        <div class="flex flex-wrap gap-2">
          ${exp.keySkills.map(k => `<span class="tag-badge" style="background: rgba(99, 102, 241, 0.15); color: var(--accent-secondary);">${k}</span>`).join('')}
        </div>
      ` : ''}
    </div>
  `).join('');
}

/**
 * Renders Academic Education Grid
 */
function renderEducationGrid(education) {
  const container = document.getElementById('education-grid-container');
  if (!container) return;

  if (!education || education.length === 0) {
    container.innerHTML = `
      <div class="glass-card p-6 text-center">
        <p class="text-muted">No education records listed.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = education.map(edu => `
    <div class="glass-card feature-card">
      <div class="card-badge-header flex items-center justify-between">
        <span class="tag-badge-accent">${edu.period}</span>
        <span style="font-size: 0.8rem; color: var(--text-dim);">${edu.location}</span>
      </div>
      <h3 class="card-heading">${edu.institution}</h3>
      <p class="card-subheading">${edu.degree} ${edu.school ? `• ${edu.school}` : ''}</p>
      <p class="card-highlight">${edu.score}</p>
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
    "Full-Stack MERN Developer",
    "C++ & DSA Programmer (150+ Solved)",
    "ICT Undergraduate at PDEU",
    "REST API & Database Engineer"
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
    document.documentElement.setAttribute('data-theme', e.target.value);
    showToast(`Theme changed to ${e.target.options[e.target.selectedIndex].text}`);
  });
}

/**
 * Form & Copy Email
 */
function setupContactForm() {
  const form = document.getElementById('contact-form');
  const copyBtn = document.getElementById('copy-email-btn');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast("Message sent successfully! Thank you for reaching out.");
      form.reset();
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const email = document.getElementById('contact-email-link')?.textContent || '';
      navigator.clipboard.writeText(email);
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
