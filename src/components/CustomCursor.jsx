import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0, lastX: 0, lastY: 0 });
  const pointsRef = useRef([]);

  useEffect(() => {
    // Check if it's mobile or touch device
    const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    if (isTouch) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Track mouse
    const handleMouseMove = (e) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      
      // Add particle point
      pointsRef.current.push({
        x: e.clientX,
        y: e.clientY,
        age: 0,
        color: Math.random() > 0.5 ? "#00f0ff" : "#ff007f",
        size: Math.random() * 4 + 2,
        vx: (Math.random() - 0.5) * 1.5,
        vy: (Math.random() - 0.5) * 1.5,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Animation Loop
    let animationFrameId;
    const maxAge = 25;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // 1. Draw glowing dot cursor
      const mouse = mouseRef.current;
      // Interpolate main cursor position for smoothness
      mouse.lastX += (mouse.x - mouse.lastX) * 0.15;
      mouse.lastY += (mouse.y - mouse.lastY) * 0.15;

      // Glow backing
      const radialGlow = ctx.createRadialGradient(
        mouse.lastX, mouse.lastY, 2,
        mouse.lastX, mouse.lastY, 18
      );
      radialGlow.addColorStop(0, "rgba(0, 240, 255, 0.4)");
      radialGlow.addColorStop(0.5, "rgba(255, 0, 127, 0.1)");
      radialGlow.addColorStop(1, "rgba(3, 0, 20, 0)");

      ctx.fillStyle = radialGlow;
      ctx.beginPath();
      ctx.arc(mouse.lastX, mouse.lastY, 18, 0, Math.PI * 2);
      ctx.fill();

      // Main core dot
      ctx.fillStyle = "#ffffff";
      ctx.shadowBlur = 10;
      ctx.shadowColor = "#00f0ff";
      ctx.beginPath();
      ctx.arc(mouse.lastX, mouse.lastY, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0; // reset

      // 2. Draw trailing particles
      const points = pointsRef.current;
      for (let i = points.length - 1; i >= 0; i--) {
        const p = points[i];
        p.age++;
        p.x += p.vx;
        p.y += p.vy;

        if (p.age > maxAge) {
          points.splice(i, 1);
          continue;
        }

        const opacity = 1 - p.age / maxAge;
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = p.color;
        ctx.globalAlpha = opacity;
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * opacity, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1.0;
      ctx.shadowBlur = 0;

      // Draw thin connection line between recent cursor trail for fluidity
      if (points.length > 1) {
        ctx.beginPath();
        ctx.moveTo(mouse.lastX, mouse.lastY);
        // Connect first few points
        const numConnect = Math.min(points.length, 6);
        ctx.strokeStyle = "rgba(0, 240, 255, 0.25)";
        ctx.lineWidth = 1;
        for (let i = points.length - 1; i >= points.length - numConnect; i--) {
          if (points[i]) {
            ctx.lineTo(points[i].x, points[i].y);
          }
        }
        ctx.stroke();
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-50 mix-blend-screen"
    />
  );
}
