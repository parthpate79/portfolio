# 🚀 How to Manage & Update Your Portfolio (Day-by-Day Guide)

Your new creative portfolio site comes equipped with **2 easy ways** to update your skills, projects, experience, and bio anytime!

---

## ⚡ Option 1: Live Content Manager (Right on the Website!)

You don't even need to edit code files to update your portfolio! 

1. **Launch the website** in your browser (`npm run dev`).
2. Click the **"Manage Content"** or **"Edit Portfolio Data"** button in the header or hero section (or press `Ctrl + K` and select *Manage Content*).
3. A sleek **Content Manager Window** will open:
   - **Personal Bio & Links Tab**: Instantly update your name, role title, bio text, email, location, GitHub, and social links.
   - **Manage Skills Tab**: Click **"+ Add New Skill"** to add any skill, set proficiency level (1-100%), or select category tags (*Frontend, Backend, Creative Tech, Design*). You can also edit or delete existing skills with 1 click.
   - **Manage Projects Tab**: Click **"+ Add New Project"** to add project titles, short descriptions, categories, and live links.
   - **Raw JSON Mode Tab**: View or copy your complete portfolio configuration, paste updated JSON data, or reset to original defaults anytime.
4. Your updates are saved instantly to your browser's `LocalStorage` and rendered live!

---

## 📁 Option 2: Updating via Code (`src/data.js`)

If you want to permanently update the default portfolio data in code so it persists across all devices:

1. Open [`src/data.js`](file:///c:/Users/patel/OneDrive%20-%20pdpu.ac.in/Desktop/protfolio/src/data.js) in your editor.
2. You will find clean JavaScript objects:

### Adding / Updating a Skill in `src/data.js`:
```js
{
  id: 11,
  name: "Vue.js",
  level: 90,
  category: "frontend", // Choose: "frontend", "backend", "creative", "design"
  icon: "layout"
}
```

### Adding a New Showcase Project in `src/data.js`:
```js
{
  id: "my-cool-app",
  title: "My Super Cool Web App",
  category: "webapps",
  shortDesc: "A short high-level overview of the project.",
  fullDesc: "Detailed case study description for the pop-up modal.",
  image: "/images/project_ai_dashboard.jpg",
  tags: ["React", "Node.js", "Tailwind"],
  demoUrl: "https://my-live-demo.com",
  githubUrl: "https://github.com/myusername/my-repo",
  metrics: "10k Active Users",
  role: "Lead Developer"
}
```

---

## 🎨 Changing Color Themes

The portfolio comes with 4 built-in aesthetic dark-mode themes:
1. **Cyberpunk Neon** (Default Indigo / Cyan / Magenta)
2. **Emerald Matrix** (Neo-Mint / Deep Emerald)
3. **Sunset Glow** (Amber / Warm Orange / Violet)
4. **Deep Space** (Ice Blue / Cosmic Purple)

You can switch themes anytime using the **Theme Dropdown** in the navbar or via `Ctrl + K`.

---

## 🛠️ Running Locally & Building for Production

- **Start Local Server**: `npm run dev`
- **Build Production Bundle**: `npm run build`
- **Preview Production Build**: `npm run preview`
