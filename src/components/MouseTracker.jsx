import { useEffect } from "react";

export default function MouseTracker() {
  useEffect(() => {
    const handleMouseMove = (e) => {
      // Set variables on document element for global access
      document.documentElement.style.setProperty("--x", `${e.clientX}px`);
      document.documentElement.style.setProperty("--y", `${e.clientY}px`);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-30 interactive-glow" />
  );
}
