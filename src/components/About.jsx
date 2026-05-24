import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { GraduationCap, Code, Cpu, Lightbulb, Zap, Rocket } from "lucide-react";

// CountUp component to animate stats in a high-tech scan style
function CountUp({ end, suffix = "", duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    let startTime = null;
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);
      
      setCount(Math.floor(percentage * end));

      if (percentage < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }, [isInView, end, duration]);

  return (
    <span ref={ref} className="font-mono text-3xl md:text-4xl font-extrabold text-neon-cyan drop-shadow-[0_0_8px_rgba(0,240,255,0.45)]">
      {count}
      {suffix}
    </span>
  );
}

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const stats = [
    { label: "Git Commits", end: 1420, suffix: "+" },
    { label: "Coding Hours", end: 2400, suffix: "h" },
    { label: "Projects Completed", end: 12, suffix: "+" },
    { label: "Coffee Infused", end: 420, suffix: "☕" },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Visual background lights */}
      <div className="absolute top-1/4 left-0 w-72 h-72 rounded-full bg-neon-purple/5 blur-3xl -z-10" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 rounded-full bg-neon-magenta/5 blur-3xl -z-10" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-orbitron font-black text-3xl md:text-5xl uppercase tracking-wider mb-2">
            System <span className="bg-linear-to-r from-neon-cyan to-neon-purple bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(0,240,255,0.2)]">Analysis</span>
          </h2>
          <div className="w-24 h-1 bg-linear-to-r from-neon-cyan to-neon-purple mx-auto rounded-full mb-4" />
          <p className="font-mono text-xs uppercase tracking-widest text-slate-400">
            Scanning credentials // Identifying developer persona
          </p>
        </div>

        {/* Floating Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {/* Card 1: Education */}
          <motion.div
            variants={cardVariants}
            className="cyber-glass-premium rounded-lg p-6 hover:shadow-[0_0_20px_rgba(0,240,255,0.12)] transition-all duration-300 relative group overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-neon-cyan/5 rounded-full blur-xl group-hover:bg-neon-cyan/15 transition-all" />
            <div className="w-12 h-12 rounded-md bg-neon-cyan/10 border border-neon-cyan/20 flex items-center justify-center mb-6">
              <GraduationCap className="w-6 h-6 text-neon-cyan" />
            </div>
            <h3 className="font-orbitron font-bold text-lg text-slate-100 mb-3 group-hover:text-neon-cyan transition-colors">
              B.Tech CSE Student
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed font-sans">
              Currently navigating my <strong>3rd Year</strong> in Computer Science and Engineering. Immersed in database theories, compiler systems, and software engineering methodologies.
            </p>
          </motion.div>

          {/* Card 2: Development Focus */}
          <motion.div
            variants={cardVariants}
            className="cyber-glass-premium rounded-lg p-6 hover:shadow-[0_0_20px_rgba(157,78,221,0.12)] transition-all duration-300 relative group overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-neon-purple/5 rounded-full blur-xl group-hover:bg-neon-purple/15 transition-all" />
            <div className="w-12 h-12 rounded-md bg-neon-purple/10 border border-neon-purple/20 flex items-center justify-center mb-6">
              <Code className="w-6 h-6 text-neon-purple" />
            </div>
            <h3 className="font-orbitron font-bold text-lg text-slate-100 mb-3 group-hover:text-neon-purple transition-colors">
              Full Stack & AI-ML
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed font-sans">
              Passionate about bridging backend solidity with front-end elegance. Actively experimenting with Neural Networks, custom training algorithms, and AI/ML model integrations.
            </p>
          </motion.div>

          {/* Card 3: Mindset */}
          <motion.div
            variants={cardVariants}
            className="cyber-glass-premium rounded-lg p-6 hover:shadow-[0_0_20px_rgba(255,0,127,0.12)] transition-all duration-300 relative group overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-neon-magenta/5 rounded-full blur-xl group-hover:bg-neon-magenta/15 transition-all" />
            <div className="w-12 h-12 rounded-md bg-neon-magenta/10 border border-neon-magenta/20 flex items-center justify-center mb-6">
              <Lightbulb className="w-6 h-6 text-neon-magenta" />
            </div>
            <h3 className="font-orbitron font-bold text-lg text-slate-100 mb-3 group-hover:text-neon-magenta transition-colors">
              Creative Problem Solver
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed font-sans">
              A quick learner carrying a strong engineering mindset. Loves applying core Data Structures and Algorithms to design solutions for complex web applications.
            </p>
          </motion.div>
        </motion.div>

        {/* Interactive Timeline Milestone (Education & Focus) */}
        <div className="mt-20 border border-white/5 rounded-lg p-8 cyber-glass relative overflow-hidden">
          <div className="absolute inset-0 bg-radial-gradient(circle_at_bottom_right,rgba(0,240,255,0.02),transparent_40%)" />
          <h3 className="font-orbitron text-lg font-bold text-slate-200 uppercase tracking-wider mb-6 flex items-center space-x-2">
            <Zap className="w-5 h-5 text-neon-cyan animate-pulse" />
            <span>DEVELOPMENT TRACK SEQUENCE</span>
          </h3>

          <div className="space-y-6 relative border-l border-neon-cyan/20 pl-6 ml-3">
            {/* Timeline Item 1 */}
            <div className="relative">
              <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-[#030014] border-2 border-neon-cyan shadow-[0_0_8px_#00f0ff]" />
              <div className="text-xs text-neon-cyan font-mono mb-1">2023 - PRESENT</div>
              <h4 className="font-orbitron font-semibold text-slate-200 text-sm">B.Tech in Computer Science Engineering</h4>
              <p className="text-xs text-slate-400 mt-1 font-sans">
                Focused on core computational subjects, programming structures, databases (DBMS), and advanced object-oriented architectures.
              </p>
            </div>

            {/* Timeline Item 2 */}
            <div className="relative">
              <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-[#030014] border-2 border-neon-purple shadow-[0_0_8px_#9d4edd]" />
              <div className="text-xs text-neon-purple font-mono mb-1">MID 2024</div>
              <h4 className="font-orbitron font-semibold text-slate-200 text-sm">Full Stack Development Specialization</h4>
              <p className="text-xs text-slate-400 mt-1 font-sans">
                Mastered component framework flows in Angular & React, and connected operational backend controllers using Node.js & Express.
              </p>
            </div>

            {/* Timeline Item 3 */}
            <div className="relative">
              <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-[#030014] border-2 border-neon-magenta shadow-[0_0_8px_#ff007f]" />
              <div className="text-xs text-neon-magenta font-mono mb-1">LATE 2024 - PRESENT</div>
              <h4 className="font-orbitron font-semibold text-slate-200 text-sm">AI Research & Future Integrations</h4>
              <p className="text-xs text-slate-400 mt-1 font-sans">
                Experimenting with neural networks, automated workflow models, and cloud solutions via AWS and Oracle Cloud Infrastructure.
              </p>
            </div>
          </div>
        </div>

        {/* Telemetry Stats / Counters */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="border border-white/5 bg-[#050514]/60 rounded-md p-6 text-center shadow-lg relative group overflow-hidden"
            >
              <div className="absolute inset-0 bg-linear-to-b from-transparent to-[#00f0ff]/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="mb-2">
                <CountUp end={stat.end} suffix={stat.suffix} />
              </div>
              <div className="font-rajdhani font-semibold text-xs tracking-wider text-slate-400 uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
