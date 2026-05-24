import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Github, Linkedin, Phone, Send, Terminal, ShieldCheck } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle -> sending -> sent

  const contactDetails = [
    {
      label: "Secure Email",
      value: "revathichavatapalli@gmail.com",
      href: "mailto:revathichavatapalli@gmail.com",
      icon: <Mail className="w-5 h-5 text-neon-cyan" />,
      color: "rgba(0, 240, 255, 0.2)"
    },
    {
      label: "GitHub Profile",
      value: "github.com/Revathi451259",
      href: "https://github.com/Revathi451259",
      icon: <Github className="w-5 h-5 text-neon-purple" />,
      color: "rgba(157, 78, 221, 0.2)"
    },
    {
      label: "LinkedIn Node",
      value: "linkedin.com/in/revathi-chavatapalli",
      href: "https://linkedin.com",
      icon: <Linkedin className="w-5 h-5 text-neon-magenta" />,
      color: "rgba(255, 0, 127, 0.2)"
    },
    {
      label: "Comms Channel",
      value: "+91 (Simulated)",
      href: "tel:#",
      icon: <Phone className="w-5 h-5 text-green-500" />,
      color: "rgba(34, 197, 94, 0.2)"
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    setStatus("sending");
    setTimeout(() => {
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
      
      // Reset success banner after 5 seconds
      setTimeout(() => setStatus("idle"), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background glow flares */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-neon-cyan/5 rounded-full blur-3xl -z-10 animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-neon-magenta/5 rounded-full blur-3xl -z-10 animate-pulse" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-orbitron font-black text-3xl md:text-5xl uppercase tracking-wider mb-2">
            Comms <span className="bg-linear-to-r from-neon-cyan via-neon-purple to-neon-magenta bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(0,240,255,0.25)]">Portal</span>
          </h2>
          <div className="w-24 h-1 bg-linear-to-r from-neon-cyan via-neon-purple to-neon-magenta mx-auto rounded-full mb-4" />
          <p className="font-mono text-xs uppercase tracking-widest text-slate-400">
            Establish neural link connection // Dispatch packet payload
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Quick Contact Cards */}
          <div className="lg:col-span-5 space-y-4">
            {contactDetails.map((detail, idx) => (
              <a
                key={idx}
                href={detail.href}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/5 rounded-lg p-4 cyber-glass hover:border-neon-cyan/40 hover:shadow-[0_0_15px_rgba(0,240,255,0.08)] transition-all duration-300 flex items-center space-x-4 group cursor-pointer"
              >
                <div
                  className="p-2.5 rounded-md border border-white/10"
                  style={{ backgroundColor: detail.color }}
                >
                  {detail.icon}
                </div>
                <div className="font-mono text-xs">
                  <p className="text-slate-500 uppercase tracking-widest font-semibold">{detail.label}</p>
                  <p className="text-slate-200 mt-1 font-orbitron group-hover:text-neon-cyan transition-colors">
                    {detail.value}
                  </p>
                </div>
              </a>
            ))}
          </div>

          {/* Contact Form Terminal */}
          <div className="lg:col-span-7 border border-neon-purple/20 rounded-lg p-6 lg:p-8 cyber-glass shadow-[0_0_30px_rgba(157,78,221,0.08)] relative overflow-hidden">
            {/* Holographic terminal status */}
            <div className="flex justify-between items-center pb-4 mb-6 border-b border-white/5 font-mono text-[10px] text-slate-500">
              <div className="flex items-center space-x-1.5">
                <Terminal className="w-3.5 h-3.5 text-neon-purple" />
                <span>COMMS_SHELL.SH</span>
              </div>
              <span>SECURE LAYER ACTIVE</span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div className="space-y-2">
                <label className="font-mono text-xs text-slate-400 uppercase tracking-widest block">
                  Sender Alias
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter name or agency..."
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  disabled={status === "sending" || status === "sent"}
                  className="w-full bg-[#050514]/90 border border-white/10 rounded-md px-4 py-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-hidden focus:border-neon-cyan focus:shadow-[0_0_12px_rgba(0,240,255,0.25)] transition-all"
                />
              </div>

              {/* Email Field */}
              <div className="space-y-2">
                <label className="font-mono text-xs text-slate-400 uppercase tracking-widest block">
                  Return Address (Email)
                </label>
                <input
                  type="email"
                  required
                  placeholder="name@organization.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  disabled={status === "sending" || status === "sent"}
                  className="w-full bg-[#050514]/90 border border-white/10 rounded-md px-4 py-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-hidden focus:border-neon-purple focus:shadow-[0_0_12px_rgba(157,78,221,0.25)] transition-all"
                />
              </div>

              {/* Message Field */}
              <div className="space-y-2">
                <label className="font-mono text-xs text-slate-400 uppercase tracking-widest block">
                  Payload Contents (Message)
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Enter query message stream..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  disabled={status === "sending" || status === "sent"}
                  className="w-full bg-[#050514]/90 border border-white/10 rounded-md px-4 py-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-hidden focus:border-neon-magenta focus:shadow-[0_0_12px_rgba(255,0,127,0.25)] transition-all resize-none"
                />
              </div>

              {/* Action Button & Dispatch Status */}
              <div className="pt-2 flex flex-col sm:flex-row items-center gap-4">
                <button
                  type="submit"
                  disabled={status !== "idle"}
                  className="w-full sm:w-auto flex items-center justify-center space-x-2 px-6 py-3 rounded-md bg-linear-to-r from-neon-blue via-neon-purple to-neon-magenta text-[#fff] font-orbitron text-xs font-bold uppercase tracking-wider glow-btn shadow-[0_0_15px_rgba(157,78,221,0.4)] disabled:opacity-50 transition-all cursor-pointer"
                >
                  <span>Dispatch Payload</span>
                  <Send className="w-4 h-4" />
                </button>

                <AnimatePresence mode="wait">
                  {status === "sending" && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="font-mono text-xs text-neon-cyan flex items-center space-x-2"
                    >
                      <div className="w-4 h-4 rounded-full border border-neon-cyan/35 border-t-neon-cyan animate-spin" />
                      <span>Encrypting and routing packet...</span>
                    </motion.div>
                  )}

                  {status === "sent" && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="font-mono text-xs text-green-400 flex items-center space-x-2"
                    >
                      <ShieldCheck className="w-4 h-4 text-green-400 animate-bounce" />
                      <span>[SUCCESS] Packet dispatched successfully!</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
