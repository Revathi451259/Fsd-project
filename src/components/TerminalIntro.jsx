import { useState, useEffect } from "react";

export default function TerminalIntro({ onComplete }) {
  const [lines, setLines] = useState([]);
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState("booting"); // booting -> complete

  const bootLines = [
    { text: "REVATHIOS v4.4.46 CORE BOOT...", type: "system" },
    { text: "ESTABLISHING SECURE CONNECTION TO GITHUB: Revathi451259...", type: "info" },
    { text: "RETRIEVING DEVELOPER PROFILE...", type: "info" },
    { text: "  -> NAME: REVATHI CHAVATAPALLI", type: "success" },
    { text: "  -> STATUS: B.TECH COMPUTER SCIENCE STUDENT (3rd Year)", type: "success" },
    { text: "  -> INTERESTS: FULL STACK DEVELOPMENT // AI-ML // CREATIVE CODE", type: "success" },
    { text: "INITIALIZING 3D GRAPHICS PIPELINE (Three.js)... OK", type: "system" },
    { text: "COMPILING NEON GLOW GRID COMPONENT... OK", type: "system" },
    { text: "LOADING CYBERPUNK PORTFOLIO CORE ENVIRONMENT... STABLE", type: "success" },
    { text: "ALL SYSTEMS OPERATIONAL. LAUNCHING PORTAL...", type: "alert" }
  ];

  useEffect(() => {
    // Check if user has already visited in this session to bypass long intro
    const hasVisited = sessionStorage.getItem("portfolio-visited");
    if (hasVisited) {
      onComplete();
      return;
    }

    let lineIndex = 0;
    const lineTimer = setInterval(() => {
      if (lineIndex < bootLines.length) {
        setLines((prev) => [...prev, bootLines[lineIndex]]);
        lineIndex++;
      } else {
        clearInterval(lineTimer);
        setPhase("complete");
        sessionStorage.setItem("portfolio-visited", "true");
        // Fade out and notify parent after a delay
        setTimeout(() => {
          onComplete();
        }, 1200);
      }
    }, 280);

    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressTimer);
          return 100;
        }
        return prev + Math.floor(Math.random() * 8) + 2;
      });
    }, 100);

    return () => {
      clearInterval(lineTimer);
      clearInterval(progressTimer);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-[#02000d] z-50 flex items-center justify-center font-mono p-4">
      {/* Scanline and Grid background overlay */}
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-white/2 to-transparent bg-[length:100%_4px] pointer-events-none opacity-20" />
      <div className="absolute inset-0 bg-radial-gradient(ellipse_at_center,transparent_20%,#000000_100%) pointer-events-none" />

      {/* Terminal Window */}
      <div className="w-full max-w-2xl border border-neon-cyan/30 rounded-md cyber-glass shadow-[0_0_30px_rgba(0,240,255,0.15)] flex flex-col overflow-hidden max-h-[85vh]">
        {/* Terminal Header */}
        <div className="bg-[#0b0b1a] border-b border-neon-cyan/20 px-4 py-2 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
          </div>
          <span className="text-xs text-neon-cyan/60 font-semibold uppercase tracking-widest font-orbitron">
            Core Boot Console
          </span>
          <span className="text-[10px] text-neon-magenta/50">SECURE_SHELL v2.4</span>
        </div>

        {/* Terminal Body */}
        <div className="p-5 flex-1 overflow-y-auto space-y-3 min-h-[300px] text-sm md:text-base scrollbar-none">
          {lines.map((line, idx) => (
            <div key={idx} className="flex items-start space-x-2">
              <span className="text-neon-cyan/60 font-bold shrink-0">{`>`}</span>
              <span
                className={`${
                  line.type === "system"
                    ? "text-[#a2a6b0]"
                    : line.type === "success"
                    ? "text-neon-cyan drop-shadow-[0_0_4px_rgba(0,240,255,0.4)]"
                    : line.type === "alert"
                    ? "text-neon-magenta drop-shadow-[0_0_4px_rgba(255,0,127,0.4)] font-bold"
                    : "text-neon-purple"
                }`}
              >
                {line.text}
              </span>
            </div>
          ))}

          {/* Typing Prompt Indicator */}
          {phase === "booting" && (
            <div className="flex items-center space-x-2">
              <span className="text-neon-cyan/60 font-bold cursor-blink font-semibold">{`>`}</span>
              <span className="text-neon-cyan/40 text-xs italic">computing...</span>
            </div>
          )}
        </div>

        {/* Progress Bar Footer */}
        <div className="bg-[#080816] border-t border-neon-cyan/20 p-4">
          <div className="flex justify-between items-center mb-2 text-xs">
            <span className="text-neon-cyan/70 font-orbitron">PORTAL INTEGRATION STATUS</span>
            <span className="text-neon-cyan drop-shadow-[0_0_4px_rgba(0,240,255,0.45)] font-bold font-orbitron">
              {Math.min(progress, 100)}%
            </span>
          </div>
          <div className="w-full bg-slate-950 rounded-full h-2.5 overflow-hidden border border-neon-cyan/15">
            <div
              className="bg-linear-to-r from-neon-blue via-neon-cyan to-neon-magenta h-full transition-all duration-100 ease-out shadow-[0_0_8px_rgba(0,240,255,0.5)]"
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
