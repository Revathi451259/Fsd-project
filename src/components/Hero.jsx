import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FileText, ArrowRight, Github, Send, Sparkles } from "lucide-react";

export default function Hero() {
  const [typedText, setTypedText] = useState("");
  const [roleIdx, setRoleIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const roles = [
    "React Developer",
    "Angular Developer",
    "MERN Stack Learner",
    "Future AI Engineer",
  ];

  const TYPING_SPEED = 100;
  const DELETING_SPEED = 50;
  const PAUSE_DURATION = 1500;

  useEffect(() => {
    let timer;
    const currentRole = roles[roleIdx];

    if (isDeleting) {
      timer = setTimeout(() => {
        setTypedText(currentRole.substring(0, typedText.length - 1));
      }, DELETING_SPEED);
    } else {
      timer = setTimeout(() => {
        setTypedText(currentRole.substring(0, typedText.length + 1));
      }, TYPING_SPEED);
    }

    if (!isDeleting && typedText === currentRole) {
      timer = setTimeout(() => setIsDeleting(true), PAUSE_DURATION);
    } else if (isDeleting && typedText === "") {
      setIsDeleting(false);
      setRoleIdx((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, roleIdx]);

  // Handle action scroll
  const handleScrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 80,
        behavior: "smooth",
      });
    }
  };

  const codeSnippets = [
    "const dev = { name: 'Revathi', role: 'Full Stack' };",
    "import { ThreeCanvas } from './ThreeCanvas';",
    "async function fetchGitHubProfile(username) { ... }",
    "model.compile({ optimizer: 'adam', loss: 'crossEntropy' });",
    "export default function Portfolio() { return <CyberUI /> };",
  ];

  return (
    <section
      id="home"
      className="min-h-screen relative flex items-center justify-center pt-16 overflow-hidden"
    >
      {/* Radial Gradient overlay for visual depth */}
      <div className="absolute inset-0 bg-radial-gradient(circle_at_center,transparent_40%,#030014_100%) pointer-events-none" />

      {/* Floating background code snippets */}
      <div className="absolute inset-0 pointer-events-none opacity-20 hidden md:block select-none">
        {codeSnippets.map((snippet, idx) => (
          <motion.div
            key={idx}
            initial={{
              x: Math.random() * window.innerWidth * 0.7,
              y: Math.random() * window.innerHeight * 0.7,
            }}
            animate={{
              y: [null, Math.random() * -100 - 50, Math.random() * 100 + 50],
              opacity: [0.15, 0.4, 0.15],
            }}
            transition={{
              duration: Math.random() * 20 + 20,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
            className="absolute font-mono text-[10px] text-neon-cyan/50"
          >
            {snippet}
          </motion.div>
        ))}
      </div>

      <div className="max-w-6xl mx-auto px-6 text-center relative z-10 flex flex-col items-center select-none">
        {/* Futuristic Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center space-x-2 px-3 py-1.5 rounded-full border border-neon-cyan/20 bg-neon-cyan/5 text-xs text-neon-cyan font-mono uppercase tracking-widest mb-6 shadow-[0_0_12px_rgba(0,240,255,0.15)]"
        >
          <Sparkles className="w-3.5 h-3.5 animate-pulse" />
          <span>PORTAL ACTIVE // SYSTEM ONLINE</span>
        </motion.div>

        {/* Massive Glowing Title */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-orbitron font-black text-6xl sm:text-7xl md:text-8xl lg:text-9xl uppercase tracking-tighter leading-none mb-4 select-none relative"
        >
          <span className="bg-linear-to-b from-[#fff] via-slate-100 to-slate-400 bg-clip-text text-transparent hover:text-transparent">
            REVATHI
          </span>
          <br className="sm:hidden" />
          <span className="bg-linear-to-r from-neon-cyan via-neon-purple to-neon-magenta bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(0,240,255,0.3)] animate-pulse pl-0 sm:pl-4">
            CHAVATAPALLI
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.h3
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="font-rajdhani font-semibold text-lg md:text-2xl text-slate-300 uppercase tracking-widest mb-3"
        >
          Full Stack Developer <span className="text-neon-cyan">•</span> AI Enthusiast <span className="text-neon-purple">•</span> Creative Coder
        </motion.h3>

        {/* Typewriter Specialty Cycling */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="h-8 font-mono text-sm md:text-lg text-neon-cyan drop-shadow-[0_0_8px_rgba(0,240,255,0.45)] cursor-blink font-semibold mb-10"
        >
          {`[ `}
          {typedText}
          {` ]`}
        </motion.div>

        {/* Futuristic Glowing Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-4 max-w-2xl"
        >
          <button
            onClick={() => handleScrollTo("#projects")}
            className="flex items-center space-x-2 px-6 py-3 rounded-md bg-linear-to-r from-neon-blue to-neon-cyan text-[#fff] font-orbitron text-xs font-bold uppercase tracking-wider glow-btn shadow-[0_0_15px_rgba(0,240,255,0.3)] hover:shadow-[0_0_25px_rgba(0,240,255,0.5)] hover:scale-105 transition-all cursor-pointer"
          >
            <span>View Projects</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => handleScrollTo("#contact")}
            className="flex items-center space-x-2 px-6 py-3 rounded-md border border-neon-purple/50 bg-[#9d4edd]/5 hover:bg-[#9d4edd]/20 text-[#fff] font-orbitron text-xs font-bold uppercase tracking-wider hover:border-neon-purple hover:shadow-[0_0_15px_rgba(157,78,221,0.3)] hover:scale-105 transition-all cursor-pointer"
          >
            <span>Contact Me</span>
            <Send className="w-4 h-4" />
          </button>

          <a
            href="https://github.com/Revathi451259"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 px-6 py-3 rounded-md border border-slate-700 bg-slate-950/70 hover:bg-slate-900 text-slate-300 font-orbitron text-xs font-bold uppercase tracking-wider hover:border-neon-magenta hover:text-[#fff] hover:scale-105 transition-all cursor-pointer"
          >
            <Github className="w-4 h-4" />
            <span>GitHub Profile</span>
          </a>

          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              alert("Resume data stream activated: Download simulated!");
            }}
            className="flex items-center space-x-2 px-6 py-3 rounded-md border border-dashed border-neon-cyan/45 bg-[#00f0ff]/5 hover:bg-[#00f0ff]/15 text-neon-cyan font-orbitron text-xs font-bold uppercase tracking-wider hover:border-neon-cyan hover:scale-105 transition-all cursor-pointer"
          >
            <FileText className="w-4 h-4" />
            <span>Download Resume</span>
          </a>
        </motion.div>
      </div>

      {/* Futuristic Scroll Down Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-60 hover:opacity-100 transition-opacity">
        <span className="text-[10px] font-mono text-neon-cyan tracking-widest uppercase mb-1">
          Scroll Down
        </span>
        <div className="w-5 h-9 rounded-full border-2 border-neon-cyan/40 p-[2px] flex justify-center">
          <motion.div
            animate={{
              y: [0, 12, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-1.5 h-2.5 rounded-full bg-neon-cyan"
          />
        </div>
      </div>
    </section>
  );
}
