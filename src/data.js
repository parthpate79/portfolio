/**
 * PORTFOLIO DATA CONFIGURATION
 * Edit this file anytime to update your bio, skills, projects, experience, and links!
 * Data is automatically saved to LocalStorage if edited via the web "Edit Data" modal.
 */

export const DEFAULT_PORTFOLIO_DATA = {
  personalInfo: {
    name: "Parth Patel",
    role: "Creative Developer & UI/UX Architect",
    availability: "Available for Freelance & High-Impact Roles",
    location: "San Francisco, CA (UTC-7)",
    bio: "Crafting digital experiences at the intersection of aesthetic design, interactive WebGL canvas, and ultra-high-performance web architecture.",
    email: "alex.rivers.dev@example.com",
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
    stats: [
      { label: "Years Experience", value: "5+" },
      { label: "Projects Completed", value: "34+" },
      { label: "Client Satisfaction", value: "100%" },
      { label: "Technologies Mastered", value: "18+" }
    ]
  },

  skills: [
    { id: 1, name: "JavaScript / TypeScript", level: 95, category: "frontend", icon: "code" },
    { id: 2, name: "React.js / Next.js", level: 92, category: "frontend", icon: "atom" },
    { id: 3, name: "HTML5 & Modern CSS3", level: 98, category: "frontend", icon: "layout" },
    { id: 4, name: "Canvas / WebGL / Three.js", level: 88, category: "creative", icon: "box" },
    { id: 5, name: "Node.js & Express API", level: 85, category: "backend", icon: "server" },
    { id: 6, name: "PostgreSQL & MongoDB", level: 82, category: "backend", icon: "database" },
    { id: 7, name: "UI/UX & Figma Design", level: 90, category: "design", icon: "figma" },
    { id: 8, name: "Animation (GSAP & Framer)", level: 89, category: "creative", icon: "sparkles" },
    { id: 9, name: "Tailwind & Glassmorphism", level: 94, category: "frontend", icon: "palette" },
    { id: 10, name: "Git & Web Performance (CWV)", level: 90, category: "backend", icon: "git-branch" }
  ],

  projects: [
    {
      id: "ai-analytics-dashboard",
      title: "Aurora AI Analytics Platform",
      category: "webapps",
      shortDesc: "Next-gen predictive AI analytics platform featuring real-time data visualizers and glassmorphic dashboards.",
      fullDesc: "Aurora is an enterprise-grade AI analytics suite designed for high-frequency signal processing and predictive data visualization. Built with dark-mode glassmorphic cards, custom WebGL canvas charts, and instant streaming data pipelines.",
      image: "/images/project_ai_dashboard.jpg",
      tags: ["React", "TypeScript", "D3.js", "Glassmorphism", "Node.js"],
      demoUrl: "https://example.com/demo-ai",
      githubUrl: "https://github.com/example/aurora-ai",
      metrics: "96.7% Model Accuracy • 4.8M Signals Processed Daily",
      role: "Lead UI Architect",
      challenge: "Rendering 10,000+ real-time data points simultaneously at 60 FPS without UI jank.",
      solution: "Engineered canvas offscreen rendering worker combined with WebSockets stream buffer."
    },
    {
      id: "spatial-3d-experience",
      title: "AuraLink 3D Spatial Audio",
      category: "creative",
      shortDesc: "Immersive 3D interactive web soundscape platform with real-time audio visualization.",
      fullDesc: "AuraLink merges 3D WebGL spatial meshes with Web Audio API sound synthesis. Users navigate through an interactive soundscape where distance and cursor coordinates modify ambient frequency filters.",
      image: "/images/project_3d_spatial.jpg",
      tags: ["Three.js", "Web Audio API", "Shader GLSL", "Vanilla JS"],
      demoUrl: "https://example.com/demo-auralink",
      githubUrl: "https://github.com/example/auralink-3d",
      metrics: "Spatial 3D Sound Engine • 24-bit Audio Synthesis",
      role: "Creative Technologist",
      challenge: "Synchronizing low-latency spatial audio nodes with dynamic 3D camera transforms.",
      solution: "Created custom WebAudio panner graph mapped to Three.js vector coordinates."
    },
    {
      id: "generative-art-studio",
      title: "GenStudio Particle Engine",
      category: "creative",
      shortDesc: "Browser-based generative art studio with customizable particle physics and 4K PNG export.",
      fullDesc: "GenStudio empowers digital artists to generate, manipulate, and export mathematical particle art directly inside the web browser. Includes real-time turbulence, flow fields, and audio-reactive modes.",
      image: "/images/project_generative_art.jpg",
      tags: ["HTML5 Canvas", "WebGL", "Math Physics", "CSS Grid"],
      demoUrl: "https://example.com/demo-genstudio",
      githubUrl: "https://github.com/example/gen-studio",
      metrics: "Over 125K Active Particles @ 60 FPS",
      role: "Solo Developer",
      challenge: "Exporting high-resolution vector snapshots without slowing down browser execution.",
      solution: "Implemented scalable offscreen canvas rasterizer with chunked PNG buffer generation."
    }
  ],

  experiences: [
    {
      period: "2023 - Present",
      role: "Senior Creative Developer",
      company: "Nexus Design Labs",
      location: "San Francisco, CA",
      details: "Leading frontend architectural design for high-traffic web applications. Pioneered custom WebGL interactive components boosting user engagement by 45%."
    },
    {
      period: "2021 - 2023",
      role: "UI/UX & Interactive Engineer",
      company: "Vortex Interactive Studio",
      location: "Remote",
      details: "Crafted 20+ responsive web platforms, glassmorphic design systems, and micro-interaction animation libraries for clients across fintech and AI."
    },
    {
      period: "2019 - 2021",
      role: "Frontend Developer",
      company: "Starlight Digital Agency",
      location: "New York, NY",
      details: "Developed modern web products, responsive landing experiences, optimized Lighthouse performance to 98+, and integrated headless CMS APIs."
    }
  ],

  testimonials: [
    {
      name: "Sarah Jenkins",
      title: "VP of Product",
      company: "Apex Tech",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
      quote: "Alex transformed our landing experience into a masterpiece. The interactive background canvas and speed of delivery exceeded all our expectations!",
      rating: 5
    },
    {
      name: "Marcus Vance",
      title: "Founder & CTO",
      company: "Aura Media",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
      quote: "Working with Alex is a dream for any startup. Exceptional eye for aesthetics combined with deep technical precision.",
      rating: 5
    }
  ]
};

const STORAGE_KEY = 'PORTFOLIO_USER_DATA_V1';

/**
 * Retrieves the active portfolio data from LocalStorage or returns DEFAULT_PORTFOLIO_DATA
 */
export function getPortfolioData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {
    console.warn("Error reading portfolio data from LocalStorage:", e);
  }
  return DEFAULT_PORTFOLIO_DATA;
}

/**
 * Saves updated portfolio data to LocalStorage
 */
export function savePortfolioData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data, null, 2));
    window.dispatchEvent(new CustomEvent('portfolioDataUpdated', { detail: data }));
    return true;
  } catch (e) {
    console.error("Error saving portfolio data:", e);
    return false;
  }
}

/**
 * Resets portfolio data back to defaults
 */
export function resetPortfolioData() {
  localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new CustomEvent('portfolioDataUpdated', { detail: DEFAULT_PORTFOLIO_DATA }));
  return DEFAULT_PORTFOLIO_DATA;
}
