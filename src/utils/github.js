// GitHub integration utility for user: Revathi451259

const MOCK_PROFILE = {
  login: "Revathi451259",
  name: "Revathi Chavatapalli",
  avatar_url: "https://github.com/Revathi451259.png",
  bio: "B.Tech Computer Science Student | Full Stack Developer & AI Enthusiast",
  public_repos: 14,
  followers: 45,
  following: 52,
  html_url: "https://github.com/Revathi451259"
};

const MOCK_REPOS = [
  {
    id: 101,
    name: "Campus-Event-Hub",
    description: "A futuristic campus event management platform with role-based authentication, admin controls, interactive dashboards, and real-time announcements.",
    html_url: "https://github.com/Revathi451259/Campus-Event-Hub",
    homepage: "https://campus-event-hub.vercel.app",
    stargazers_count: 12,
    forks_count: 4,
    language: "Angular",
    topics: ["angular", "node-js", "express", "mongodb", "rbac"]
  },
  {
    id: 102,
    name: "AI-Assistant-Orb",
    description: "Interactive floating 3D AI assistant system with natural language query capabilities and visualizers powered by WebGL & TensorFlow.",
    html_url: "https://github.com/Revathi451259/AI-Assistant-Orb",
    homepage: "",
    stargazers_count: 8,
    forks_count: 2,
    language: "JavaScript",
    topics: ["three-js", "webgl", "tensorflow-js", "framer-motion"]
  },
  {
    id: 103,
    name: "Cyber-Portfolio",
    description: "Award-winning cyberpunk portfolio website built with React, Vite, Framer Motion, GSAP, and Three.js particle waves.",
    html_url: "https://github.com/Revathi451259/Cyber-Portfolio",
    homepage: "https://revathi-chavatapalli.vercel.app",
    stargazers_count: 18,
    forks_count: 3,
    language: "React",
    topics: ["react", "vite", "gsap", "three-js", "cyberpunk"]
  },
  {
    id: 104,
    name: "Python-Image-Recognizer",
    description: "Deep learning neural network implementation for image classification, featuring an intuitive modern GUI built using Python.",
    html_url: "https://github.com/Revathi451259/Python-Image-Recognizer",
    homepage: "",
    stargazers_count: 6,
    forks_count: 1,
    language: "Python",
    topics: ["python", "keras", "opencv", "neural-network"]
  }
];

export async function fetchGitHubProfile(username = "Revathi451259") {
  try {
    const response = await fetch(`https://api.github.com/users/${username}`);
    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.warn("GitHub Profile API failed, using cached mock data.", error);
    return MOCK_PROFILE;
  }
}

export async function fetchGitHubRepos(username = "Revathi451259") {
  try {
    const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=10`);
    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status}`);
    }
    const data = await response.json();
    
    // Filter out forks or keep interesting ones, sort by stars
    const filtered = data
      .filter(repo => !repo.fork)
      .sort((a, b) => b.stargazers_count - a.stargazers_count);
      
    return filtered.length > 0 ? filtered : MOCK_REPOS;
  } catch (error) {
    console.warn("GitHub Repos API failed, using cached mock data.", error);
    return MOCK_REPOS;
  }
}

export async function fetchGitHubStats(username = "Revathi451259") {
  // Return mock stats since complete stats require GraphQL authenticated requests
  return {
    totalCommits: 1420,
    pullRequests: 32,
    codeReviews: 15,
    issuesClosed: 48,
    currentStreak: 12,
    mostUsedLanguages: [
      { name: "JavaScript", percent: 40, color: "#f1e05a" },
      { name: "TypeScript", percent: 25, color: "#3178c6" },
      { name: "Python", percent: 20, color: "#3572A5" },
      { name: "HTML/CSS", percent: 15, color: "#e34c26" }
    ]
  };
}
