import { useState, useEffect } from "react";
import TerminalIntro from "./components/TerminalIntro";
import ThreeCanvas from "./components/ThreeCanvas";
import CustomCursor from "./components/CustomCursor";
import MouseTracker from "./components/MouseTracker";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import AIAssistant from "./components/AIAssistant";
import Footer from "./components/Footer";

export default function App() {
  const [isBooted, setIsBooted] = useState(false);

  // Once terminal booting finishes, remove the loader class from body to allow scroll
  const handleBootComplete = () => {
    setIsBooted(true);
    document.body.classList.remove("loading-active");
  };

  useEffect(() => {
    // If user has already visited in this session, immediately remove scrollbar lock
    const hasVisited = sessionStorage.getItem("portfolio-visited");
    if (hasVisited) {
      document.body.classList.remove("loading-active");
      setIsBooted(true);
    }
  }, []);

  return (
    <>
      {/* 1. Loader Terminal Boot Screen */}
      {!isBooted && <TerminalIntro onComplete={handleBootComplete} />}

      {/* 2. Global Interactive FX */}
      <ThreeCanvas />
      <CustomCursor />
      <MouseTracker />

      {/* 3. Main Site Shell */}
      <div className={`relative z-10 min-h-screen flex flex-col transition-opacity duration-1000 ${
        isBooted ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}>
        <Navbar />
        
        <main className="flex-grow">
          <Hero />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            <About />
            
            {/* Ambient cyber line separator */}
            <div className="h-[1px] bg-linear-to-r from-transparent via-neon-cyan/25 to-transparent" />
            
            <Skills />
            
            <div className="h-[1px] bg-linear-to-r from-transparent via-neon-purple/25 to-transparent" />
            
            <Projects />
            
            <div className="h-[1px] bg-linear-to-r from-transparent via-neon-magenta/25 to-transparent" />
            
            <Experience />
            
            <div className="h-[1px] bg-linear-to-r from-transparent via-neon-cyan/25 to-transparent" />
            
            <Certifications />
            
            <div className="h-[1px] bg-linear-to-r from-transparent via-[#ff007f]/25 to-transparent" />
            
            <Contact />
          </div>
        </main>

        <AIAssistant />
        <Footer />
      </div>
    </>
  );
}
