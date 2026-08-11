/**
 * PROJECTS SHOWCASE & CASE STUDY MODAL ENGINE
 */

let activeCategory = 'all';
let projectsData = [];

export function renderProjectsGrid(projects, category = 'all') {
  projectsData = projects || [];
  activeCategory = category;
  const container = document.getElementById('projects-grid-container');
  if (!container) return;

  const filtered = category === 'all' 
    ? projectsData 
    : projectsData.filter(p => p.category === category);

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="glass-card p-8 text-center" style="grid-column: 1 / -1;">
        <p class="text-muted">No projects found matching this category.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(project => `
    <article class="glass-card project-card" data-project-id="${project.id}">
      <div class="project-thumb-wrapper">
        <img src="${project.image}" alt="${project.title}" class="project-thumb" loading="lazy" />
      </div>
      <div class="project-card-body">
        <div class="project-tags">
          ${(project.tags || []).map(tag => `<span class="tag-badge">${tag}</span>`).join('')}
        </div>
        <h3 class="project-title">${project.title}</h3>
        <p class="project-desc">${project.shortDesc}</p>
        
        <div class="project-actions">
          <button class="btn btn-outline-sm open-case-study-btn" data-id="${project.id}">
            <i data-lucide="book-open"></i> Case Study
          </button>
          <div class="flex gap-2">
            ${project.demoUrl ? `<a href="${project.demoUrl}" target="_blank" rel="noopener" class="icon-btn-sm" title="Live Demo"><i data-lucide="external-link"></i></a>` : ''}
            ${project.githubUrl ? `<a href="${project.githubUrl}" target="_blank" rel="noopener" class="icon-btn-sm" title="View GitHub Code"><i data-lucide="github"></i></a>` : ''}
          </div>
        </div>
      </div>
    </article>
  `).join('');

  if (window.lucide) {
    window.lucide.createIcons();
  }

  container.querySelectorAll('.open-case-study-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = e.currentTarget.getAttribute('data-id');
      openCaseStudyModal(id);
    });
  });
}

export function openCaseStudyModal(projectId) {
  const project = projectsData.find(p => p.id === projectId);
  if (!project) return;

  const modal = document.getElementById('case-study-modal');
  const content = document.getElementById('case-study-content');
  if (!modal || !content) return;

  content.innerHTML = `
    <div style="display: flex; flex-direction: column; gap: 20px;">
      <img src="${project.image}" alt="${project.title}" style="width:100%; height: 260px; object-fit: cover; border-radius: 12px; border: 1px solid var(--border-glass);" />
      
      <div>
        <span class="tag-badge-accent" style="margin-bottom: 8px; display: inline-block;">${project.role || 'Project Overview'}</span>
        <h2 style="font-size: 1.8rem; font-weight: 800; margin-bottom: 8px;">${project.title}</h2>
        <p style="color: var(--text-muted); font-size: 1rem; line-height: 1.6;">${project.fullDesc}</p>
      </div>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; background: rgba(0,0,0,0.3); padding: 16px; border-radius: 12px; border: 1px solid var(--border-glass);">
        <div>
          <span style="font-size: 0.75rem; color: var(--text-dim); text-transform: uppercase;">Key Metrics / Impact</span>
          <p style="font-weight: 700; color: var(--accent-secondary);">${project.metrics || 'Production Deployed'}</p>
        </div>
        <div>
          <span style="font-size: 0.75rem; color: var(--text-dim); text-transform: uppercase;">My Role</span>
          <p style="font-weight: 700;">${project.role || 'Software Developer'}</p>
        </div>
      </div>

      <div>
        <h4 style="font-weight: 700; margin-bottom: 6px;">Technical Challenge</h4>
        <p style="color: var(--text-muted); font-size: 0.95rem;">${project.challenge || 'Full stack architectural implementation.'}</p>
      </div>

      <div>
        <h4 style="font-weight: 700; margin-bottom: 6px;">Engineering Solution</h4>
        <p style="color: var(--text-muted); font-size: 0.95rem;">${project.solution || 'Modular component structure with REST APIs and database models.'}</p>
      </div>

      <div style="display: flex; gap: 12px; margin-top: 10px; flex-wrap: wrap;">
        ${project.demoUrl ? `<a href="${project.demoUrl}" target="_blank" rel="noopener" class="btn btn-primary"><i data-lucide="external-link"></i> Launch Live App</a>` : ''}
        ${project.githubUrl ? `<a href="${project.githubUrl}" target="_blank" rel="noopener" class="btn btn-secondary"><i data-lucide="github"></i> View GitHub Code</a>` : ''}
      </div>
    </div>
  `;

  if (window.lucide) {
    window.lucide.createIcons();
  }

  modal.classList.add('active');
}

export function initProjectFilters(projects) {
  const bar = document.getElementById('project-filter-bar');
  if (!bar) return;

  bar.querySelectorAll('.project-tab').forEach(tab => {
    tab.addEventListener('click', (e) => {
      bar.querySelectorAll('.project-tab').forEach(t => t.classList.remove('active'));
      e.target.classList.add('active');
      const cat = e.target.getAttribute('data-proj-cat');
      renderProjectsGrid(projects, cat);
    });
  });
}
