import { useState, useEffect } from "react";
import { Menu, X, Github, Terminal } from "lucide-react";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Certifications", href: "#certifications" },
    { name: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // 1. Calculate scroll progress
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }

      // 2. Track active section
      const scrollPosition = window.scrollY + 150;
      for (const link of navLinks) {
        const el = document.querySelector(link.href);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.href.substring(1));
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 80,
        behavior: "smooth",
      });
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-40 bg-[#030014]/65 backdrop-blur-md border-b border-white/5 transition-all duration-300">
      {/* Scroll Progress Bar */}
      <div
        className="h-[3px] bg-linear-to-r from-neon-cyan via-neon-purple to-neon-magenta shadow-[0_0_12px_rgba(0,240,255,0.7)] transition-all duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, "#home")}
          className="flex items-center space-x-2 group cursor-pointer"
        >
          <div className="w-9 h-9 rounded-md bg-linear-to-br from-neon-cyan to-neon-purple p-[1px] shadow-[0_0_15px_rgba(0,240,255,0.2)] group-hover:shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-all">
            <div className="w-full h-full bg-[#030014] rounded-md flex items-center justify-center">
              <Terminal className="w-4 h-4 text-neon-cyan group-hover:text-neon-magenta transition-colors" />
            </div>
          </div>
          <span className="font-orbitron font-black text-sm md:text-base tracking-widest bg-linear-to-r from-[#fff] via-slate-200 to-neon-cyan bg-clip-text text-transparent group-hover:neon-glow-cyan transition-all">
            RC_PORTAL
          </span>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center space-x-1">
          {navLinks.map((link) => {
            const isTargetActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`px-4 py-1.5 rounded-md font-rajdhani font-semibold text-sm uppercase tracking-wider relative transition-all cursor-pointer ${
                  isTargetActive
                    ? "text-[#fff]"
                    : "text-slate-400 hover:text-neon-cyan"
                }`}
              >
                {isTargetActive && (
                  <span className="absolute inset-0 bg-white/5 rounded-md border-b-2 border-neon-cyan shadow-[0_4px_12px_rgba(0,240,255,0.15)]" />
                )}
                <span className="relative z-10">{link.name}</span>
              </a>
            );
          })}
        </div>

        {/* GitHub Shortcut */}
        <div className="hidden lg:flex items-center">
          <a
            href="https://github.com/Revathi451259"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-1.5 px-3 py-1.5 border border-neon-cyan/30 rounded-md bg-[#00f0ff]/5 hover:bg-[#00f0ff]/15 hover:border-neon-cyan transition-all text-xs font-mono text-neon-cyan shadow-[0_0_10px_rgba(0,240,255,0.05)] cursor-pointer"
          >
            <Github className="w-4 h-4" />
            <span>Revathi451259</span>
          </a>
        </div>

        {/* Mobile Menu Toggler */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden p-1.5 text-slate-300 hover:text-neon-cyan transition-colors cursor-pointer"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden w-full bg-[#030014]/95 border-b border-neon-purple/20 py-4 px-6 flex flex-col space-y-3 font-mono text-center">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className={`py-2 text-sm uppercase tracking-wider border-b border-slate-900/40 ${
                activeSection === link.href.substring(1)
                  ? "text-neon-cyan drop-shadow-[0_0_4px_rgba(0,240,255,0.5)] font-bold"
                  : "text-slate-400"
              }`}
            >
              {link.name}
            </a>
          ))}
          <a
            href="https://github.com/Revathi451259"
            target="_blank"
            rel="noopener noreferrer"
            className="w-fit mx-auto mt-2 flex items-center justify-center space-x-1.5 px-4 py-2 border border-neon-magenta/30 rounded-md bg-[#ff007f]/5 text-xs text-neon-magenta hover:bg-[#ff007f]/15 transition-all cursor-pointer"
          >
            <Github className="w-4 h-4" />
            <span>GitHub Profile</span>
          </a>
        </div>
      )}
    </nav>
  );
}
