import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fetchGitHubProfile, fetchGitHubRepos, fetchGitHubStats } from "../utils/github";
import { ExternalLink, Github, Star, GitFork, Library, User, Award, Circle } from "lucide-react";

export default function Projects() {
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadGitHubData() {
      try {
        const profileData = await fetchGitHubProfile();
        const reposData = await fetchGitHubRepos();
        const statsData = await fetchGitHubStats();
        setProfile(profileData);
        setRepos(reposData);
        setStats(statsData);
      } catch (err) {
        console.error("Failed to load GitHub streams", err);
      } finally {
        setLoading(false);
      }
    }
    loadGitHubData();
  }, []);

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      {/* Background aesthetics */}
      <div className="absolute top-10 right-1/2 w-96 h-96 rounded-full bg-neon-cyan/5 blur-3xl -z-10 animate-pulse" />
      <div className="absolute bottom-10 left-1/2 w-96 h-96 rounded-full bg-neon-magenta/5 blur-3xl -z-10 animate-pulse" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-orbitron font-black text-3xl md:text-5xl uppercase tracking-wider mb-2">
            Project <span className="bg-linear-to-r from-neon-cyan via-neon-purple to-neon-magenta bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(0,240,255,0.25)]">Showcase</span>
          </h2>
          <div className="w-24 h-1 bg-linear-to-r from-neon-cyan via-neon-purple to-neon-magenta mx-auto rounded-full mb-4" />
          <p className="font-mono text-xs uppercase tracking-widest text-slate-400">
            Scanning active repositories // Establishing live GitHub connection
          </p>
        </div>

        {/* GitHub Stats Dashboard Widget */}
        <div className="mb-16 border border-neon-cyan/20 rounded-lg p-6 cyber-glass shadow-[0_0_20px_rgba(0,240,255,0.05)] relative overflow-hidden">
          {/* Neon corner indicators */}
          <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-neon-cyan" />
          <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-neon-cyan" />
          <div className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b-2 border-l-2 border-neon-cyan" />
          <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b-2 border-r-2 border-neon-cyan" />

          {loading ? (
            <div className="flex flex-col items-center justify-center py-6 space-y-3 font-mono">
              <div className="w-8 h-8 rounded-full border-2 border-neon-cyan/35 border-t-neon-cyan animate-spin" />
              <span className="text-xs text-neon-cyan/70">Connecting neural link API...</span>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center font-mono">
              {/* Profile Card */}
              <div className="flex items-center space-x-4 border-b lg:border-b-0 lg:border-r border-white/10 pb-6 lg:pb-0 lg:pr-8">
                {profile && (
                  <>
                    <img
                      src={profile.avatar_url}
                      alt="GitHub Avatar"
                      className="w-16 h-16 rounded-full border-2 border-neon-cyan/50 shadow-[0_0_15px_rgba(0,240,255,0.3)]"
                    />
                    <div>
                      <h4 className="font-orbitron font-bold text-slate-100 text-sm tracking-wider flex items-center space-x-1.5">
                        <span>{profile.name || "Revathi"}</span>
                        <Award className="w-4 h-4 text-neon-cyan animate-bounce" />
                      </h4>
                      <p className="text-[10px] text-neon-cyan/85">@{profile.login}</p>
                      <p className="text-[11px] text-slate-400 mt-1 max-w-[200px] leading-tight">
                        {profile.bio || "Full Stack Developer"}
                      </p>
                    </div>
                  </>
                )}
              </div>

              {/* Stats Counters */}
              <div className="grid grid-cols-3 gap-4 text-center border-b lg:border-b-0 lg:border-r border-white/10 pb-6 lg:pb-0 lg:pr-8">
                <div>
                  <span className="text-xl md:text-2xl font-orbitron font-bold text-neon-purple drop-shadow-[0_0_6px_rgba(157,78,221,0.4)]">
                    {profile?.public_repos || "14"}
                  </span>
                  <p className="text-[9px] text-slate-500 uppercase tracking-widest mt-1">Repositories</p>
                </div>
                <div>
                  <span className="text-xl md:text-2xl font-orbitron font-bold text-neon-cyan drop-shadow-[0_0_6px_rgba(0,240,255,0.4)]">
                    {stats?.totalCommits || "1,420"}
                  </span>
                  <p className="text-[9px] text-slate-500 uppercase tracking-widest mt-1">Total Commits</p>
                </div>
                <div>
                  <span className="text-xl md:text-2xl font-orbitron font-bold text-neon-magenta drop-shadow-[0_0_6px_rgba(255,0,127,0.4)]">
                    {profile?.followers || "45"}
                  </span>
                  <p className="text-[9px] text-slate-500 uppercase tracking-widest mt-1">Followers</p>
                </div>
              </div>

              {/* Top Tech Languages Activity */}
              <div>
                <h5 className="text-[10px] text-slate-400 uppercase tracking-widest mb-3 font-semibold text-center lg:text-left">
                  Tech Activity Matrix
                </h5>
                <div className="space-y-2">
                  {stats?.mostUsedLanguages.map((lang, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex justify-between items-center text-[10px]">
                        <span className="text-slate-300 font-semibold">{lang.name}</span>
                        <span className="text-neon-cyan">{lang.percent}%</span>
                      </div>
                      <div className="w-full bg-slate-950 rounded-full h-1 overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${lang.percent}%`,
                            backgroundColor: lang.color,
                            boxShadow: `0 0 5px ${lang.color}`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Featured Showcase Project Card: Campus Event Hub */}
        <div className="mb-16">
          <h3 className="font-orbitron font-bold text-sm uppercase tracking-widest text-neon-cyan mb-6 flex items-center space-x-2">
            <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan animate-ping" />
            <span>PRIMARY SHOWCASE PROJECT</span>
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 border border-neon-cyan/30 rounded-lg p-6 lg:p-8 cyber-glass-premium shadow-[0_0_30px_rgba(0,240,255,0.08)] relative overflow-hidden group">
            {/* Holographic background wireframe */}
            <div className="absolute right-[-10%] top-[-10%] w-96 h-96 rounded-full border border-neon-cyan/5 bg-transparent pointer-events-none group-hover:scale-110 transition-transform duration-500" />

            {/* Visual Screen Mockup */}
            <div className="lg:col-span-5 flex items-center justify-center bg-[#07051d]/90 rounded-md border border-white/5 p-6 relative min-h-[220px]">
              {/* Retro code snippets visualizer */}
              <div className="absolute inset-4 font-mono text-[9px] text-[#00f0ff]/20 overflow-hidden select-none leading-relaxed">
                {`@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

export const routes: Routes = [
  { path: '', component: DashboardComponent, canActivate: [AuthGuard] },
  { path: 'events', component: EventManagerComponent },
  { path: 'admin', component: AdminPanelComponent, data: { roles: ['ADMIN'] } }
];`}
              </div>
              
              {/* High-tech HUD Display mock mockup */}
              <div className="relative z-10 text-center space-y-4">
                <Library className="w-12 h-12 text-neon-cyan mx-auto drop-shadow-[0_0_8px_rgba(0,240,255,0.5)] animate-pulse" />
                <div className="space-y-1">
                  <div className="font-orbitron font-bold text-slate-100 text-sm uppercase tracking-wider">
                    Campus Event Hub
                  </div>
                  <div className="font-mono text-[10px] text-neon-magenta font-semibold uppercase tracking-widest">
                    Event Management Matrix
                  </div>
                </div>
                {/* Simulated database signal nodes */}
                <div className="flex items-center justify-center space-x-2 text-[10px] font-mono text-[#00f0ff]/70">
                  <Circle className="w-2 h-2 text-green-500 fill-green-500" />
                  <span>MongoDB Atlas Connected</span>
                </div>
              </div>
            </div>

            {/* Project Details */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-md border border-neon-magenta/20 bg-neon-magenta/5 text-[10px] font-mono text-neon-magenta uppercase tracking-widest">
                    Featured
                  </span>
                  <div className="flex items-center space-x-1.5 text-xs font-mono text-slate-400">
                    <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                    <span>12 stars</span>
                  </div>
                </div>

                <h4 className="font-orbitron font-extrabold text-2xl md:text-3xl text-slate-100 tracking-wider">
                  CAMPUS EVENT HUB
                </h4>
                
                <p className="text-sm text-slate-400 leading-relaxed font-sans">
                  A high-performance modern campus event management portal equipped with a robust **Role-Based Access Control (RBAC)** authentication layer. Empowers coordinators with an administrative panel to publish events, track registrations, and stream API updates asynchronously.
                </p>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {["Angular", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"].map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full border border-white/5 bg-[#05051a]/80 text-xs font-mono text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <a
                  href="https://github.com/Revathi451259"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 px-5 py-2.5 rounded-md border border-neon-cyan/45 bg-[#00f0ff]/5 hover:bg-[#00f0ff]/15 text-neon-cyan text-xs font-orbitron font-bold uppercase tracking-wider hover:border-neon-cyan hover:shadow-[0_0_12px_rgba(0,240,255,0.25)] transition-all cursor-pointer"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub Repository</span>
                </a>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    alert("Campus Event Hub Demo system: Simulating launch sequence!");
                  }}
                  className="flex items-center space-x-2 px-5 py-2.5 rounded-md bg-linear-to-r from-neon-purple to-neon-magenta text-[#fff] text-xs font-orbitron font-bold uppercase tracking-wider glow-btn shadow-[0_0_12px_rgba(157,78,221,0.3)] hover:scale-105 transition-all cursor-pointer"
                >
                  <span>Launch Live Demo</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic repositories grid */}
        <div>
          <h3 className="font-orbitron font-bold text-sm uppercase tracking-widest text-neon-purple mb-6 flex items-center space-x-2">
            <span className="w-1.5 h-1.5 rounded-full bg-neon-purple animate-ping" />
            <span>ADDITIONAL SOURCE STREAMS</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {repos.map((repo, idx) => (
              <div
                key={repo.id || idx}
                className="border border-white/5 rounded-lg p-6 cyber-glass hover:shadow-[0_0_15px_rgba(157,78,221,0.08)] hover:border-neon-purple/40 transition-all duration-300 relative group overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-neon-purple/2 rounded-full blur-xl group-hover:bg-neon-purple/5 transition-all" />
                
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2 rounded-md bg-white/5 border border-white/10 text-neon-purple group-hover:text-neon-cyan transition-colors">
                    <Library className="w-5 h-5" />
                  </div>
                  <div className="flex items-center space-x-3 text-xs font-mono text-slate-400">
                    <span className="flex items-center space-x-1">
                      <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                      <span>{repo.stargazers_count}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <GitFork className="w-3.5 h-3.5 text-slate-400" />
                      <span>{repo.forks_count}</span>
                    </span>
                  </div>
                </div>

                <h4 className="font-orbitron font-bold text-base text-slate-200 uppercase tracking-widest mb-2 group-hover:text-neon-purple transition-colors">
                  {repo.name}
                </h4>
                
                <p className="text-xs text-slate-400 leading-relaxed font-sans mb-6 min-h-[40px]">
                  {repo.description || "No description stream supplied for this repository."}
                </p>

                {/* Footer specs */}
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest flex items-center space-x-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-purple inline-block" />
                    <span>{repo.language || "JavaScript"}</span>
                  </span>
                  
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-1 text-xs font-mono text-neon-cyan hover:text-neon-magenta hover:underline transition-all cursor-pointer"
                  >
                    <span>Inspect Code</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
