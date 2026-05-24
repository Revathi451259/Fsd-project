import { useState, useEffect, useRef } from "react";
import { Github, Linkedin, Mail, Volume2, VolumeX, Terminal } from "lucide-react";

export default function Footer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioContextRef = useRef(null);
  const oscillatorRef = useRef(null);
  const gainNodeRef = useRef(null);
  const filterNodeRef = useRef(null);
  const canvasRef = useRef(null);
  const animFrameIdRef = useRef(null);

  // Initialize synth sound using Web Audio API (code-synthesized low sci-fi drone)
  const toggleMusic = () => {
    if (isPlaying) {
      // Stop synth
      if (oscillatorRef.current) {
        try {
          oscillatorRef.current.stop();
        } catch (e) {}
      }
      setIsPlaying(false);
    } else {
      try {
        // Start or resume Audio Context
        if (!audioContextRef.current) {
          audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
        }
        
        const ctx = audioContextRef.current;
        if (ctx.state === "suspended") {
          ctx.resume();
        }

        // Create Nodes
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const filter = ctx.createBiquadFilter();

        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(65.41, ctx.currentTime); // C2 low drone note

        // Soft volume envelope
        gain.gain.setValueAtTime(0, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.04, ctx.currentTime + 1.5); // very soft background drone

        // Cyber lowpass filter sweeping
        filter.type = "lowpass";
        filter.Q.setValueAtTime(5, ctx.currentTime);
        filter.frequency.setValueAtTime(250, ctx.currentTime);

        // Connect Nodes
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        // Start oscillator
        osc.start();

        // LFO sweeps lowpass filter frequency for futuristic sci-fi movement
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        lfo.frequency.setValueAtTime(0.2, ctx.currentTime); // 0.2Hz sweep speed
        lfoGain.gain.setValueAtTime(150, ctx.currentTime);
        
        lfo.connect(lfoGain);
        lfoGain.connect(filter.frequency);
        lfo.start();

        oscillatorRef.current = osc;
        gainNodeRef.current = gain;
        filterNodeRef.current = filter;

        setIsPlaying(true);
      } catch (err) {
        console.error("Web Audio API not allowed or supported on this client", err);
      }
    }
  };

  // Animate Canvas Visualizer
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const numBars = 12;
    const barWidth = 4;
    const barSpacing = 3;
    const heights = new Array(numBars).fill(2);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      for (let i = 0; i < numBars; i++) {
        // If playing, fluctuate bars. If paused, keep flat.
        if (isPlaying) {
          const target = Math.random() * 20 + 3;
          heights[i] += (target - heights[i]) * 0.25;
        } else {
          heights[i] += (2 - heights[i]) * 0.15;
        }

        const h = heights[i];
        const x = i * (barWidth + barSpacing);
        const y = canvas.height - h;

        // Custom pink-cyan gradients
        const grad = ctx.createLinearGradient(x, y, x, canvas.height);
        grad.addColorStop(0, "#ff007f");
        grad.addColorStop(1, "#00f0ff");

        ctx.fillStyle = grad;
        ctx.fillRect(x, y, barWidth, h);
      }

      animFrameIdRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animFrameIdRef.current);
    };
  }, [isPlaying]);

  // Cleanup synth on unmount
  useEffect(() => {
    return () => {
      if (oscillatorRef.current) {
        try {
          oscillatorRef.current.stop();
        } catch (e) {}
      }
    };
  }, []);

  return (
    <footer className="border-t border-[#ff007f]/20 bg-[#02000a] py-12 relative overflow-hidden font-mono select-none">
      {/* Visual neon divider line glow */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-linear-to-r from-neon-cyan via-neon-purple to-neon-magenta shadow-[0_0_12px_rgba(255,0,127,0.8)] animate-pulse" />

      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Designer Credits */}
        <div className="text-center md:text-left">
          <p className="text-xs text-slate-300 font-orbitron font-bold tracking-wider">
            DESIGNED & BUILT BY <span className="text-neon-cyan neon-glow-cyan">REVATHI CHAVATAPALLI</span>
          </p>
          <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-widest">
            POWERED BY REACT + THREE.JS + TAILWIND v4
          </p>
        </div>

        {/* Music Synth Visualizer */}
        <div className="flex items-center space-x-3 px-4 py-2 rounded-md border border-white/5 bg-slate-950/80">
          <button
            onClick={toggleMusic}
            className="text-xs text-slate-400 hover:text-neon-cyan transition-colors flex items-center space-x-1.5 cursor-pointer uppercase tracking-wider font-semibold"
          >
            {isPlaying ? (
              <>
                <Volume2 className="w-4 h-4 text-neon-cyan animate-pulse" />
                <span>Ambient: ON</span>
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4 text-slate-500" />
                <span>Ambient: OFF</span>
              </>
            )}
          </button>
          <canvas ref={canvasRef} width={80} height={24} className="opacity-80" />
        </div>

        {/* Social Comms Links */}
        <div className="flex items-center space-x-4">
          <a
            href="https://github.com/Revathi451259"
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 rounded-md border border-white/10 flex items-center justify-center text-slate-400 hover:text-neon-cyan hover:border-neon-cyan/40 hover:shadow-[0_0_10px_rgba(0,240,255,0.2)] transition-all cursor-pointer"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 rounded-md border border-white/10 flex items-center justify-center text-slate-400 hover:text-neon-purple hover:border-neon-purple/40 hover:shadow-[0_0_10px_rgba(157,78,221,0.2)] transition-all cursor-pointer"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href="mailto:revathichavatapalli@gmail.com"
            className="w-9 h-9 rounded-md border border-white/10 flex items-center justify-center text-slate-400 hover:text-neon-magenta hover:border-neon-magenta/40 hover:shadow-[0_0_10px_rgba(255,0,127,0.2)] transition-all cursor-pointer"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>
      </div>

      <div className="text-center text-[9px] text-slate-600 uppercase tracking-widest mt-8">
        © 2026 REVATHI CHAVATAPALLI. ALL PORTALS ONLINE.
      </div>
    </footer>
  );
}
