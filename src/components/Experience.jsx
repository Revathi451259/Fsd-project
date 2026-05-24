import { motion } from "framer-motion";
import { Briefcase, Terminal, Milestone, Award, Circle } from "lucide-react";

export default function Experience() {
  const experiences = [
    {
      id: 1,
      role: "Angular Full Stack Developer Intern",
      company: "Infosys Springboard",
      duration: "JUNE 2024 - AUGUST 2024",
      description: "An intensive virtual and practical internship focused on modern web engineering frameworks, specifically building scalable applications using the Angular framework.",
      highlights: [
        "Architected modular routing models supporting nested children and lazy-loaded modules to optimize bundle assets.",
        "Engineered interactive web forms featuring robust custom form validators and real-time validation feedback loops.",
        "Created reusable, customized UI components incorporating elegant styling sheets to align with strict interface specifications.",
        "Integrated client-side services with backend REST API points, managing global state logs."
      ],
      color: "#00f0ff",
      badge: "Internship"
    },
    {
      id: 2,
      role: "Lead Developer / Academic Team Project",
      company: "Computer Science Engineering Division",
      duration: "OCTOBER 2024 - PRESENT",
      description: "Steering design flows for custom software modules as part of third-year academic project tracks.",
      highlights: [
        "Created custom middleware authentication checks preventing cross-site scripting vulnerabilities.",
        "Configured development workspaces and automated unit verification runs for agile team environments.",
      ],
      color: "#9d4edd",
      badge: "Academic"
    }
  ];

  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      {/* Aesthetic glowing background grids */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-neon-purple/5 blur-3xl -z-10 animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-neon-cyan/5 blur-3xl -z-10 animate-pulse" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-orbitron font-black text-3xl md:text-5xl uppercase tracking-wider mb-2">
            Activity <span className="bg-linear-to-r from-neon-cyan to-neon-purple bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(0,240,255,0.25)]">Ledger</span>
          </h2>
          <div className="w-24 h-1 bg-linear-to-r from-neon-cyan to-neon-purple mx-auto rounded-full mb-4" />
          <p className="font-mono text-xs uppercase tracking-widest text-slate-400">
            Timeline registry of professional and academic milestones
          </p>
        </div>

        {/* Timeline Path */}
        <div className="max-w-3xl mx-auto relative border-l border-white/5 pl-8 md:pl-12 ml-4 md:ml-auto">
          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="relative mb-16 last:mb-0"
            >
              {/* Pulsing timeline node */}
              <div
                className="absolute -left-[45px] md:-left-[61px] top-1 w-7 h-7 rounded-full bg-[#030014] border-2 flex items-center justify-center shadow-lg"
                style={{ borderColor: exp.color, boxShadow: `0 0 10px ${exp.color}50` }}
              >
                <Briefcase className="w-3.5 h-3.5" style={{ color: exp.color }} />
              </div>

              {/* Experience Card */}
              <div className="border border-white/5 rounded-lg p-6 cyber-glass relative overflow-hidden group">
                <div
                  className="absolute top-0 left-0 w-[4px] h-full"
                  style={{ backgroundColor: exp.color }}
                />
                
                {/* Header info */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="font-orbitron font-extrabold text-lg md:text-xl text-slate-100 tracking-wider">
                      {exp.role}
                    </h3>
                    <h4 className="font-rajdhani font-bold text-sm text-slate-300 mt-1 uppercase tracking-widest">
                      {exp.company}
                    </h4>
                  </div>
                  <div className="flex flex-col items-end gap-1.5 font-mono text-right">
                    <span className="text-[10px] text-slate-400 font-semibold">{exp.duration}</span>
                    <span
                      className="px-2 py-0.5 rounded-full border text-[9px] uppercase tracking-wider"
                      style={{
                        borderColor: `${exp.color}40`,
                        backgroundColor: `${exp.color}08`,
                        color: exp.color,
                      }}
                    >
                      {exp.badge}
                    </span>
                  </div>
                </div>

                <p className="text-xs md:text-sm text-slate-400 font-sans leading-relaxed mb-6">
                  {exp.description}
                </p>

                {/* Technical highlights */}
                <div className="space-y-3 font-sans">
                  <h5 className="font-mono text-[10px] text-slate-400 uppercase tracking-widest font-semibold flex items-center space-x-1.5">
                    <Terminal className="w-3.5 h-3.5 text-neon-cyan" />
                    <span>IMPLEMENTATION RECORDS:</span>
                  </h5>
                  <ul className="space-y-2.5 pl-1">
                    {exp.highlights.map((hl, hIdx) => (
                      <li key={hIdx} className="text-xs text-slate-400 flex items-start space-x-2">
                        <Circle className="w-1.5 h-1.5 rounded-full bg-neon-cyan/50 mt-1.5 shrink-0" />
                        <span className="leading-relaxed">{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
