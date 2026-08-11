/**
 * COMMAND PALETTE OVERLAY (Ctrl + K) - PARTH PATEL PORTFOLIO
 */

export function initCommandPalette() {
  const overlay = document.getElementById('cmd-palette-overlay');
  const searchInput = document.getElementById('cmd-search-input');
  const resultsContainer = document.getElementById('cmd-results-container');
  const openBtn = document.getElementById('cmd-palette-btn');

  if (!overlay || !searchInput || !resultsContainer) return;

  const commands = [
    { label: "Jump to About & Professional Summary", icon: "user", action: () => scrollToSection('#about') },
    { label: "Jump to Skills Matrix", icon: "cpu", action: () => scrollToSection('#skills') },
    { label: "Jump to Deployed Projects", icon: "folder-git-2", action: () => scrollToSection('#projects') },
    { label: "Jump to Software Internship", icon: "briefcase", action: () => scrollToSection('#experience') },
    { label: "Jump to Academic Education", icon: "graduation-cap", action: () => scrollToSection('#education') },
    { label: "Jump to Contact & Social Links", icon: "send", action: () => scrollToSection('#contact') },
    { label: "Open LeetCode Profile (150+ Solved)", icon: "code-2", action: () => window.open("https://leetcode.com/u/parthpatel79_/", "_blank") },
    { label: "Open GitHub Profile", icon: "github", action: () => window.open("https://github.com/parthpate79", "_blank") },
    { label: "Manage Resume & Portfolio Content", icon: "edit-3", action: () => openAdminModal() },
    { label: "Switch Theme: Cyberpunk Neon", icon: "palette", action: () => setTheme('cyberpunk') },
    { label: "Switch Theme: Emerald Matrix", icon: "palette", action: () => setTheme('emerald') },
    { label: "Switch Theme: Sunset Glow", icon: "palette", action: () => setTheme('sunset') },
    { label: "Switch Theme: Deep Space", icon: "palette", action: () => setTheme('deepspace') }
  ];

  function open() {
    overlay.classList.add('active');
    searchInput.value = '';
    renderResults(commands);
    setTimeout(() => searchInput.focus(), 50);
  }

  function close() {
    overlay.classList.remove('active');
  }

  function renderResults(list) {
    resultsContainer.innerHTML = list.map((cmd, idx) => `
      <div class="cmd-item ${idx === 0 ? 'selected' : ''}" data-index="${idx}">
        <div class="flex items-center gap-3">
          <i data-lucide="${cmd.icon}"></i>
          <span>${cmd.label}</span>
        </div>
        <span class="cmd-esc-tag">↵ Enter</span>
      </div>
    `).join('');

    if (window.lucide) {
      window.lucide.createIcons();
    }

    resultsContainer.querySelectorAll('.cmd-item').forEach((el, index) => {
      el.addEventListener('click', () => {
        close();
        list[index].action();
      });
    });
  }

  function scrollToSection(selector) {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }

  function openAdminModal() {
    const adminModal = document.getElementById('admin-modal');
    if (adminModal) adminModal.classList.add('active');
  }

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const sel = document.getElementById('theme-selector');
    if (sel) sel.value = theme;
  }

  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (overlay.classList.contains('active')) {
        close();
      } else {
        open();
      }
    } else if (e.key === 'Escape' && overlay.classList.contains('active')) {
      close();
    }
  });

  if (openBtn) {
    openBtn.addEventListener('click', open);
  }

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) close();
  });

  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    const filtered = commands.filter(c => c.label.toLowerCase().includes(query));
    renderResults(filtered);
  });
}
