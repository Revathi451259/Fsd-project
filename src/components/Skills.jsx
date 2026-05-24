import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Cpu, Terminal, Database, Cloud, Star } from "lucide-react";

// Inline Custom 3D Tilt Wrapper
function TiltCard({ children, glowColor = "#00f0ff" }) {
  const cardRef = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Position of mouse relative to card center, normalized from -1 to 1
    const x = (e.clientX - rect.left - width / 2) / (width / 2);
    const y = (e.clientY - rect.top - height / 2) / (height / 2);

    setCoords({ x, y });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setCoords({ x: 0, y: 0 });
  };

  const tiltStyle = {
    transform: isHovered
      ? `perspective(1000px) rotateX(${-coords.y * 12}deg) rotateY(${coords.x * 12}deg) scale3d(1.03, 1.03, 1.03)`
      : "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
    boxShadow: isHovered
      ? `0 0 25px ${glowColor}30, inset 0 0 10px ${glowColor}10`
      : "0 4px 20px rgba(0, 0, 0, 0.4)",
    borderColor: isHovered ? glowColor : "rgba(255, 255, 255, 0.08)",
    transition: "transform 0.15s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.3s ease, border-color 0.3s ease",
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={tiltStyle}
      className="border rounded-lg p-5 cyber-glass relative overflow-hidden"
    >
      {/* Glare effect follows cursor */}
      {isHovered && (
        <div
          className="absolute pointer-events-none w-32 h-32 rounded-full -translate-x-1/2 -translate-y-1/2 bg-white/5 blur-xl"
          style={{
            left: `${(coords.x + 1) * 50}%`,
            top: `${(coords.y + 1) * 50}%`,
          }}
        />
      )}
      {children}
    </div>
  );
}

export default function Skills() {
  const skillCategories = [
    {
      title: "Languages & Core",
      icon: <Terminal className="w-5 h-5 text-neon-cyan" />,
      skills: [
        { name: "Python", level: 90, color: "#3572A5", glow: "#00f0ff" },
        { name: "JavaScript", level: 88, color: "#f1e05a", glow: "#00f0ff" },
        { name: "DSA", level: 85, color: "#4B0082", glow: "#00f0ff" },
      ],
    },
    {
      title: "Frontend Stack",
      icon: <Cpu className="w-5 h-5 text-neon-purple" />,
      skills: [
        { name: "React.js", level: 85, color: "#61dafb", glow: "#9d4edd" },
        { name: "Angular", level: 80, color: "#dd0031", glow: "#9d4edd" },
      ],
    },
    {
      title: "Backend Frameworks",
      icon: <Terminal className="w-5 h-5 text-neon-magenta" />,
      skills: [
        { name: "Node.js", level: 82, color: "#339933", glow: "#ff007f" },
        { name: "Express.js", level: 80, color: "#000000", glow: "#ff007f" },
      ],
    },
    {
      title: "Databases & Storage",
      icon: <Database className="w-5 h-5 text-neon-blue" />,
      skills: [
        { name: "MongoDB", level: 84, color: "#47a248", glow: "#0072ff" },
        { name: "MySQL", level: 82, color: "#4479a1", glow: "#0072ff" },
        { name: "DBMS", level: 85, color: "#005c8a", glow: "#0072ff" },
      ],
    },
    {
      title: "Cloud & Infrastructure",
      icon: <Cloud className="w-5 h-5 text-slate-300" />,
      skills: [
        { name: "AWS", level: 75, color: "#ff9900", glow: "#ffffff" },
        { name: "OCI", level: 78, color: "#f30000", glow: "#ffffff" },
      ],
    },
  ];

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Back glow circles */}
      <div className="absolute top-1/3 right-1/4 w-80 h-80 rounded-full bg-neon-cyan/5 blur-3xl -z-10" />
      <div className="absolute bottom-1/3 left-1/4 w-80 h-80 rounded-full bg-neon-purple/5 blur-3xl -z-10" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-orbitron font-black text-3xl md:text-5xl uppercase tracking-wider mb-2">
            Skill <span className="bg-linear-to-r from-neon-purple to-neon-magenta bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(157,78,221,0.25)]">Registry</span>
          </h2>
          <div className="w-24 h-1 bg-linear-to-r from-neon-purple to-neon-magenta mx-auto rounded-full mb-4" />
          <p className="font-mono text-xs uppercase tracking-widest text-slate-400">
            Scanning core framework matrix // Assessing tech capabilities
          </p>
        </div>

        {/* Skills Board Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, idx) => (
            <TiltCard key={idx} glowColor={cat.skills[0].glow}>
              <div className="flex items-center space-x-3 mb-6 pb-3 border-b border-white/5">
                <div className="p-2 rounded-md bg-white/5 border border-white/10">
                  {cat.icon}
                </div>
                <h3 className="font-orbitron font-bold text-sm md:text-base text-slate-200 uppercase tracking-widest">
                  {cat.title}
                </h3>
              </div>

              <div className="space-y-5">
                {cat.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="space-y-2">
                    <div className="flex justify-between items-center text-xs font-mono">
                      <span className="text-slate-200 font-semibold">{skill.name}</span>
                      <span
                        className="font-bold font-orbitron"
                        style={{ color: skill.glow }}
                      >
                        {skill.level}%
                      </span>
                    </div>

                    {/* Progress Bar Container */}
                    <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden border border-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: "easeOut", delay: sIdx * 0.1 }}
                        className="h-full rounded-full shadow-[0_0_8px_rgba(0,240,255,0.2)]"
                        style={{
                          background: `linear-gradient(90deg, ${skill.color}88, ${skill.color})`,
                          boxShadow: `0 0 10px ${skill.glow}70`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </TiltCard>
          ))}
        </div>

        {/* Dynamic Interactive Stats Banner */}
        <div className="mt-16 border border-dashed border-neon-cyan/35 rounded-lg p-6 bg-slate-950/40 text-center relative overflow-hidden">
          <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-neon-cyan animate-ping" />
          <p className="font-mono text-xs text-neon-cyan leading-relaxed">
            [SYS_REPORT] Revathi's knowledge matrix matches industry requirements for modern Full Stack developers. Highly proficient in JavaScript, React, and databases with basic foundations in AWS Cloud infrastructure.
          </p>
        </div>
      </div>
    </section>
  );
}
