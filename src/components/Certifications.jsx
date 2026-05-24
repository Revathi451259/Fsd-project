import { motion } from "framer-motion";
import { Award, ShieldAlert, Cpu, Database, Blocks, Zap, Terminal } from "lucide-react";

export default function Certifications() {
  const certifications = [
    {
      title: "OCI Data Science Professional",
      issuer: "Oracle Cloud Infrastructure",
      year: "2024",
      icon: <Cpu className="w-6 h-6 text-neon-cyan" />,
      color: "rgba(0, 240, 255, 0.4)",
      badge: "Cloud AI"
    },
    {
      title: "AWS Solutions Architect",
      issuer: "Amazon Web Services",
      year: "2024",
      icon: <Award className="w-6 h-6 text-neon-purple" />,
      color: "rgba(157, 78, 221, 0.4)",
      badge: "Architecture"
    },
    {
      title: "Python Programming",
      issuer: "Academic Stream",
      year: "2023",
      icon: <Terminal className="w-6 h-6 text-neon-magenta" />,
      color: "rgba(255, 0, 127, 0.4)",
      badge: "Core Logic"
    },
    {
      title: "AI for All",
      issuer: "Intel / Govt. of India",
      year: "2023",
      icon: <Zap className="w-6 h-6 text-yellow-500" />,
      color: "rgba(234, 179, 8, 0.4)",
      badge: "AI Literacy"
    },
    {
      title: "Angular Full Stack Development",
      issuer: "Infosys Springboard",
      year: "2024",
      icon: <Blocks className="w-6 h-6 text-neon-blue" />,
      color: "rgba(0, 114, 255, 0.4)",
      badge: "Frameworks"
    },
    {
      title: "Cisco Basic Data Science",
      issuer: "Cisco Networking Academy",
      year: "2023",
      icon: <Database className="w-6 h-6 text-green-500" />,
      color: "rgba(34, 197, 94, 0.4)",
      badge: "Analytics"
    },
    {
      title: "GitHub Copilot Fundamentals",
      issuer: "GitHub / Microsoft",
      year: "2024",
      icon: <ShieldAlert className="w-6 h-6 text-[#fff]" />,
      color: "rgba(255, 255, 255, 0.4)",
      badge: "AI Tooling"
    }
  ];

  return (
    <section id="certifications" className="py-24 relative overflow-hidden">
      {/* Background visual lighting */}
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-neon-purple/5 rounded-full blur-3xl -z-10 animate-pulse" />
      <div className="absolute bottom-1/3 right-0 w-80 h-80 bg-neon-cyan/5 rounded-full blur-3xl -z-10 animate-pulse" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-orbitron font-black text-3xl md:text-5xl uppercase tracking-wider mb-2">
            Holo <span className="bg-linear-to-r from-neon-cyan via-neon-purple to-neon-magenta bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(0,240,255,0.25)]">Credentials</span>
          </h2>
          <div className="w-24 h-1 bg-linear-to-r from-neon-cyan via-neon-purple to-neon-magenta mx-auto rounded-full mb-4" />
          <p className="font-mono text-xs uppercase tracking-widest text-slate-400">
            Scanning authenticated security certificates // Verifying credentials
          </p>
        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {certifications.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="border border-white/5 rounded-lg p-5 cyber-glass relative overflow-hidden group hover:-translate-y-2 hover:border-white/15 transition-all duration-300 flex flex-col justify-between min-h-[190px]"
            >
              {/* Dynamic holographic overlay glare */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-300"
                style={{
                  background: `radial-gradient(circle at var(--x, 50%) var(--y, 50%), ${cert.color} 0%, transparent 60%)`,
                }}
              />

              {/* Card Header */}
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2 bg-white/5 rounded-md border border-white/10 group-hover:scale-110 transition-transform">
                    {cert.icon}
                  </div>
                  <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest font-semibold">
                    {cert.year}
                  </span>
                </div>

                <h3 className="font-orbitron font-extrabold text-sm text-slate-200 tracking-wider mb-2 leading-tight uppercase group-hover:text-neon-cyan transition-colors">
                  {cert.title}
                </h3>
                
                <p className="font-rajdhani font-medium text-xs text-slate-400 uppercase tracking-widest">
                  {cert.issuer}
                </p>
              </div>

              {/* Card Footer Tag */}
              <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-3">
                <span className="text-[8px] font-mono text-slate-500">ID_VERIFIED: OK</span>
                <span
                  className="px-2 py-0.5 rounded-full border text-[8px] uppercase tracking-widest font-mono font-bold"
                  style={{
                    borderColor: cert.color,
                    color: cert.color.replace("0.4", "1"),
                    backgroundColor: cert.color.replace("0.4", "0.05"),
                  }}
                >
                  {cert.badge}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
