/**
 * PARTH PATEL - PORTFOLIO DATA STORE
 */

export const PORTFOLIO_DATA = {
  personalInfo: {
    name: "Parth Patel",
    role: "Full-Stack MERN Developer & C++ Programmer",
    university: "Pandit Deendayal Energy University (PDEU)",
    degree: "B.Tech. - Information and Communications Technology",
    cgpa: "7.78 / 10",
    availability: "Open for Software Engineering Roles",
    location: "Godhra, Gujarat, India - 389001",
    bio: "Software Developer with hands-on experience in C++, JavaScript, React.js, and the MERN Stack, with a strong foundation in Data Structures and Algorithms. Built and deployed full-stack web applications and solved 150+ LeetCode problems.",
    primaryEmail: "patelparth24483@gmail.com",
    collegeEmail: "23bit127@sot.pdpu.ac.in",
    phone: "+91 7623820601",
    alternatePhone: "+91 9879971696",
    github: "https://github.com/parthpate79",
    leetcode: "https://leetcode.com/u/parthpatel79_/",
    whatsapp: "https://wa.me/917623820601",
    avatar: "/images/parth_patel.jpg"
  },

  projects: {
    "car-rental-system": {
      title: "CAR-RENTAL Platform",
      category: "MERN Full-Stack",
      shortDesc: "Full-stack car rental platform with user authentication, car browsing, booking management, and admin listing approvals.",
      fullDesc: "Developed a full-stack car rental platform using the MERN Stack. Features user authentication, vehicle browsing, booking, and rental management. Implemented a dual-sided workflow where users can submit their vehicles for rent, which are published to the marketplace only after admin approval via a dedicated CRUD admin dashboard.",
      image: "/images/project_ai_dashboard.jpg",
      tags: ["MERN Stack", "MongoDB", "Express.js", "React.js", "Node.js", "REST API", "Authentication", "CRUD"],
      demoUrl: "https://car-rental-system-phi-one.vercel.app/login",
      githubUrl: "https://github.com/parthpate79",
      metrics: "Deployed on Vercel • REST APIs & Admin Approval Dashboard",
      role: "Solo Full-Stack Developer",
      challenge: "Building a secure vehicle listing submission & approval pipeline with role-based admin controls.",
      solution: "Designed Express REST API endpoints with middleware authentication and MongoDB schema validations."
    },
    "portfolio-frontend": {
      title: "Interactive Portfolio (Frontend)",
      category: "Frontend Web",
      shortDesc: "High-performance responsive web application built with HTML5, CSS3, JavaScript (ES6+), Vite, and Vercel deployment.",
      fullDesc: "Designed and deployed a responsive personal portfolio website showcasing software projects, skill proficiency, internship experience, and academic highlights. Features custom glassmorphism styling, CSS animations, and instant Vercel deployment.",
      image: "/images/project_3d_spatial.jpg",
      tags: ["HTML5", "CSS3", "JavaScript (ES6+)", "Vite", "CSS Animations", "Interactive UI", "GitHub", "Vercel"],
      demoUrl: "https://portfolio-zeta-sepia-fm3mqmj9rg.vercel.app/#contact",
      githubUrl: "https://github.com/parthpate79",
      metrics: "Live on Vercel • 100% Mobile & Desktop Responsive",
      role: "Frontend Developer",
      challenge: "Creating smooth interactive UI transitions while maintaining fast initial page load time.",
      solution: "Utilized Vite bundler alongside CSS custom properties and lightweight keyframe transitions."
    }
  }
};
const STORAGE_KEY = "PORTFOLIO_USER_DATA_V1";

export function getPortfolioData() {
    try {
        const savedData = localStorage.getItem(STORAGE_KEY);

        if (savedData) {
            return JSON.parse(savedData);
        }
    } catch (error) {
        console.warn("Error reading portfolio data:", error);
    }

    return PORTFOLIO_DATA;
}

export function savePortfolioData(data) {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(data, null, 2)
        );

        window.dispatchEvent(
            new CustomEvent("portfolioDataUpdated", {
                detail: data
            })
        );

        return true;
    } catch (error) {
        console.error("Error saving portfolio data:", error);
        return false;
    }
}

export function resetPortfolioData() {
    localStorage.removeItem(STORAGE_KEY);

    window.dispatchEvent(
        new CustomEvent("portfolioDataUpdated", {
            detail: PORTFOLIO_DATA
        })
    );

    return PORTFOLIO_DATA;
}