/**
 * LIVE RESUME & CONTENT MANAGER MODAL
 */
import { getPortfolioData, savePortfolioData, resetPortfolioData } from './data.js';
import { showToast } from './main.js';

export function initAdminModal(onDataUpdateCallback) {
  const modal = document.getElementById('admin-modal');
  const openBtns = [
    document.getElementById('open-admin-btn'),
    document.getElementById('mobile-edit-btn')
  ];
  const closeBtn = document.getElementById('close-admin-btn');
  const tabs = document.querySelectorAll('.admin-tab');
  const panels = document.querySelectorAll('.admin-tab-panel');

  if (!modal) return;

  function openModal(defaultTab = 'personal') {
    populateAdminForms();
    switchTab(defaultTab);
    modal.classList.add('active');
  }

  function closeModal() {
    modal.classList.remove('active');
  }

  openBtns.forEach(btn => {
    if (btn) btn.addEventListener('click', () => openModal('personal'));
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  function switchTab(tabId) {
    tabs.forEach(t => t.classList.toggle('active', t.getAttribute('data-admin-tab') === tabId));
    panels.forEach(p => p.classList.toggle('active', p.id === `panel-${tabId}`));
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      const target = e.target.getAttribute('data-admin-tab');
      switchTab(target);
    });
  });

  function populateAdminForms() {
    const data = getPortfolioData();
    const p = data.personalInfo || {};

    document.getElementById('adm-name').value = p.name || '';
    document.getElementById('adm-role').value = p.role || '';
    document.getElementById('adm-availability').value = p.availability || '';
    document.getElementById('adm-bio').value = p.bio || '';
    
    const primaryEmail = Array.isArray(p.emails) ? p.emails[0] : p.email;
    document.getElementById('adm-email').value = primaryEmail || '';
    document.getElementById('adm-location').value = p.location || '';
    document.getElementById('adm-github').value = p.github || '';
    document.getElementById('adm-leetcode').value = p.leetcode || '';
    document.getElementById('adm-phone').value = p.phone || '';

    renderAdminSkillsList(data.skills || []);
    renderAdminProjectsList(data.projects || []);

    const jsonTextarea = document.getElementById('adm-json-textarea');
    if (jsonTextarea) {
      jsonTextarea.value = JSON.stringify(data, null, 2);
    }
  }

  const personalForm = document.getElementById('admin-personal-form');
  if (personalForm) {
    personalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const currentData = getPortfolioData();
      currentData.personalInfo = {
        ...currentData.personalInfo,
        name: document.getElementById('adm-name').value,
        role: document.getElementById('adm-role').value,
        availability: document.getElementById('adm-availability').value,
        bio: document.getElementById('adm-bio').value,
        emails: [document.getElementById('adm-email').value, "patelparth24483@gmail.com"],
        location: document.getElementById('adm-location').value,
        github: document.getElementById('adm-github').value,
        leetcode: document.getElementById('adm-leetcode').value,
        phone: document.getElementById('adm-phone').value
      };

      savePortfolioData(currentData);
      showToast("Personal details updated successfully!");
      if (onDataUpdateCallback) onDataUpdateCallback(currentData);
    });
  }

  function renderAdminSkillsList(skills) {
    const container = document.getElementById('admin-skills-list');
    const badge = document.getElementById('skill-count-badge');
    if (!container) return;

    if (badge) badge.textContent = skills.length;

    container.innerHTML = skills.map((skill, index) => `
      <div class="admin-item-row">
        <div>
          <strong style="color: var(--text-main); font-size: 0.95rem;">${skill.name}</strong>
          <span style="font-size: 0.8rem; color: var(--accent-secondary); margin-left: 8px;">(${skill.level}%)</span>
          <span class="tag-badge" style="margin-left: 8px;">${skill.category}</span>
        </div>
        <div style="display: flex; gap: 6px;">
          <button class="icon-btn-sm adm-edit-skill" data-index="${index}" title="Edit Skill"><i data-lucide="edit-2"></i></button>
          <button class="icon-btn-sm adm-delete-skill" data-index="${index}" title="Delete Skill" style="color: #fca5a5;"><i data-lucide="trash-2"></i></button>
        </div>
      </div>
    `).join('');

    if (window.lucide) window.lucide.createIcons();

    container.querySelectorAll('.adm-delete-skill').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const idx = parseInt(e.currentTarget.getAttribute('data-index'), 10);
        const data = getPortfolioData();
        data.skills.splice(idx, 1);
        savePortfolioData(data);
        showToast("Skill removed");
        populateAdminForms();
        if (onDataUpdateCallback) onDataUpdateCallback(data);
      });
    });

    container.querySelectorAll('.adm-edit-skill').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const idx = parseInt(e.currentTarget.getAttribute('data-index'), 10);
        const data = getPortfolioData();
        const s = data.skills[idx];
        const newName = prompt("Skill Name:", s.name);
        if (newName === null) return;
        const newLevel = prompt("Proficiency Level (1-100%):", s.level);
        if (newLevel === null) return;
        const newCat = prompt("Category (languages / frontend / backend / tools):", s.category);

        data.skills[idx] = {
          ...s,
          name: newName || s.name,
          level: Math.min(Math.max(parseInt(newLevel, 10) || 80, 1), 100),
          category: newCat || s.category
        };
        savePortfolioData(data);
        showToast("Skill updated!");
        populateAdminForms();
        if (onDataUpdateCallback) onDataUpdateCallback(data);
      });
    });
  }

  const addSkillBtn = document.getElementById('adm-add-skill-btn');
  if (addSkillBtn) {
    addSkillBtn.addEventListener('click', () => {
      const name = prompt("Enter Skill Name (e.g. Docker, Next.js, C++):");
      if (!name) return;
      const level = prompt("Enter Proficiency % (e.g. 90):", "85");
      const category = prompt("Category (languages / frontend / backend / tools):", "frontend");

      const data = getPortfolioData();
      data.skills.push({
        id: Date.now(),
        name,
        level: Math.min(Math.max(parseInt(level, 10) || 85, 1), 100),
        category: category || "frontend",
        icon: "code"
      });

      savePortfolioData(data);
      showToast(`Added new skill: ${name}`);
      populateAdminForms();
      if (onDataUpdateCallback) onDataUpdateCallback(data);
    });
  }

  function renderAdminProjectsList(projects) {
    const container = document.getElementById('admin-projects-list');
    const badge = document.getElementById('project-count-badge');
    if (!container) return;

    if (badge) badge.textContent = projects.length;

    container.innerHTML = projects.map((proj, index) => `
      <div class="admin-item-row">
        <div>
          <strong style="color: var(--text-main);">${proj.title}</strong>
          <span class="tag-badge" style="margin-left: 8px;">${proj.category}</span>
        </div>
        <div style="display: flex; gap: 6px;">
          <button class="icon-btn-sm adm-delete-proj" data-index="${index}" title="Delete Project" style="color: #fca5a5;"><i data-lucide="trash-2"></i></button>
        </div>
      </div>
    `).join('');

    if (window.lucide) window.lucide.createIcons();

    container.querySelectorAll('.adm-delete-proj').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const idx = parseInt(e.currentTarget.getAttribute('data-index'), 10);
        const data = getPortfolioData();
        data.projects.splice(idx, 1);
        savePortfolioData(data);
        showToast("Project removed");
        populateAdminForms();
        if (onDataUpdateCallback) onDataUpdateCallback(data);
      });
    });
  }

  const addProjectBtn = document.getElementById('adm-add-project-btn');
  if (addProjectBtn) {
    addProjectBtn.addEventListener('click', () => {
      const title = prompt("Project Title:");
      if (!title) return;
      const shortDesc = prompt("Short Description:");
      const category = prompt("Category (fullstack / frontend / dsa):", "fullstack");
      const demoUrl = prompt("Live Demo URL:", "https://example.com");

      const data = getPortfolioData();
      data.projects.push({
        id: `proj-${Date.now()}`,
        title,
        category: category || "fullstack",
        shortDesc: shortDesc || "Software engineering project.",
        fullDesc: shortDesc || "Detailed project case study.",
        image: "/images/project_ai_dashboard.jpg",
        tags: ["JavaScript", "React.js", "Web App"],
        demoUrl,
        githubUrl: "https://github.com/parthpate79",
        metrics: "Production Ready",
        role: "Developer"
      });

      savePortfolioData(data);
      showToast(`Added project: ${title}`);
      populateAdminForms();
      if (onDataUpdateCallback) onDataUpdateCallback(data);
    });
  }

  const applyJsonBtn = document.getElementById('save-json-btn');
  const copyJsonBtn = document.getElementById('copy-json-btn');
  const resetBtn = document.getElementById('reset-data-btn');

  if (applyJsonBtn) {
    applyJsonBtn.addEventListener('click', () => {
      try {
        const jsonText = document.getElementById('adm-json-textarea').value;
        const parsed = JSON.parse(jsonText);
        savePortfolioData(parsed);
        showToast("Custom JSON applied successfully!");
        if (onDataUpdateCallback) onDataUpdateCallback(parsed);
      } catch (e) {
        alert("Invalid JSON format. Please check your syntax.");
      }
    });
  }

  if (copyJsonBtn) {
    copyJsonBtn.addEventListener('click', () => {
      const jsonText = document.getElementById('adm-json-textarea').value;
      navigator.clipboard.writeText(jsonText);
      showToast("JSON copied to clipboard!");
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (confirm("Reset all portfolio data back to official resume details?")) {
        const resetData = resetPortfolioData();
        showToast("Reset to official resume defaults.");
        populateAdminForms();
        if (onDataUpdateCallback) onDataUpdateCallback(resetData);
      }
    });
  }
}
