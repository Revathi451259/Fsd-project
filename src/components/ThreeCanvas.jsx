import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ThreeCanvas() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // 1. Scene setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x030014, 0.008);

    // 2. Camera setup
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      1,
      1000
    );
    camera.position.z = 250;
    camera.position.y = 80;
    camera.rotation.x = -0.3;

    // 3. Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    // 4. Particle Wave Setup
    const waveCountX = 75;
    const waveCountZ = 75;
    const numParticles = waveCountX * waveCountZ;

    const positions = new Float32Array(numParticles * 3);
    const colors = new Float32Array(numParticles * 3);
    const scales = new Float32Array(numParticles);

    const color1 = new THREE.Color("#00f0ff"); // Cyan
    const color2 = new THREE.Color("#9d4edd"); // Purple
    const color3 = new THREE.Color("#ff007f"); // Pink

    let idx = 0;
    for (let x = 0; x < waveCountX; x++) {
      for (let z = 0; z < waveCountZ; z++) {
        // Space out particles
        const px = (x - waveCountX / 2) * 12;
        const pz = (z - waveCountZ / 2) * 12;
        const py = 0;

        positions[idx * 3] = px;
        positions[idx * 3 + 1] = py;
        positions[idx * 3 + 2] = pz;

        // Gradient coloring
        const mixRatio = x / waveCountX;
        let c = new THREE.Color();
        if (mixRatio < 0.5) {
          c.copy(color1).lerp(color2, mixRatio * 2);
        } else {
          c.copy(color2).lerp(color3, (mixRatio - 0.5) * 2);
        }

        colors[idx * 3] = c.r;
        colors[idx * 3 + 1] = c.g;
        colors[idx * 3 + 2] = c.b;

        scales[idx] = Math.random() * 2 + 1;
        idx++;
      }
    }

    const waveGeometry = new THREE.BufferGeometry();
    waveGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    waveGeometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    // Custom circle textures for particles
    const createCircleTexture = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 16;
      canvas.height = 16;
      const ctx = canvas.getContext("2d");
      const grad = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
      grad.addColorStop(0, "rgba(255, 255, 255, 1)");
      grad.addColorStop(0.5, "rgba(255, 255, 255, 0.5)");
      grad.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(8, 8, 8, 0, Math.PI * 2);
      ctx.fill();
      return new THREE.CanvasTexture(canvas);
    };

    const waveMaterial = new THREE.PointsMaterial({
      size: 4,
      map: createCircleTexture(),
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const waveParticles = new THREE.Points(waveGeometry, waveMaterial);
    scene.add(waveParticles);

    // 5. Starfield Setup (drifting background dots)
    const starCount = 300;
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 800;
      starPositions[i * 3 + 1] = Math.random() * 300 - 50;
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 800;

      // white, cyan, or pink
      const r = Math.random();
      if (r < 0.2) {
        starColors[i * 3] = 0.0;
        starColors[i * 3 + 1] = 0.94;
        starColors[i * 3 + 2] = 1.0; // Cyan
      } else if (r < 0.4) {
        starColors[i * 3] = 1.0;
        starColors[i * 3 + 1] = 0.0;
        starColors[i * 3 + 2] = 0.5; // Pink
      } else {
        starColors[i * 3] = 1.0;
        starColors[i * 3 + 1] = 1.0;
        starColors[i * 3 + 2] = 1.0; // White
      }
    }

    const starGeometry = new THREE.BufferGeometry();
    starGeometry.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    starGeometry.setAttribute("color", new THREE.BufferAttribute(starColors, 3));

    const starMaterial = new THREE.PointsMaterial({
      size: 2,
      map: createCircleTexture(),
      vertexColors: true,
      transparent: true,
      opacity: 0.4,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const starParticles = new THREE.Points(starGeometry, starMaterial);
    scene.add(starParticles);

    // 6. Grid Ground Setup
    const gridHelper = new THREE.GridHelper(1000, 50, 0x9d4edd, 0x1f1a3a);
    gridHelper.position.y = -40;
    gridHelper.material.opacity = 0.25;
    gridHelper.material.transparent = true;
    scene.add(gridHelper);

    // 7. Interactive trackers
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    let scrollY = 0;
    let targetScrollY = 0;

    const handleMouseMove = (e) => {
      targetX = (e.clientX - window.innerWidth / 2) * 0.1;
      targetY = (e.clientY - window.innerHeight / 2) * 0.05;
    };

    const handleScroll = () => {
      targetScrollY = window.scrollY;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("scroll", handleScroll);

    // 8. Resize handler
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", handleResize);

    // 9. Animation Loop
    let time = 0;
    let animationFrameId;

    const clock = new THREE.Clock();

    const animate = () => {
      const delta = clock.getDelta();
      time += delta * 0.8;

      // Damped updates for mouse and scroll
      mouseX += (targetX - mouseX) * 0.05;
      mouseY += (targetY - mouseY) * 0.05;
      scrollY += (targetScrollY - scrollY) * 0.08;

      // Animate wave positions
      const positionsAttr = waveGeometry.attributes.position;
      let waveIdx = 0;
      for (let x = 0; x < waveCountX; x++) {
        for (let z = 0; z < waveCountZ; z++) {
          const px = positionsAttr.getX(waveIdx);
          const pz = positionsAttr.getZ(waveIdx);

          // Sine and Cosine waves compound formula
          const py =
            Math.sin(px * 0.025 + time) * Math.cos(pz * 0.025 + time) * 20 +
            Math.sin(px * 0.05 - time * 0.5) * 8 +
            Math.cos((px + pz) * 0.01 + time) * 12;

          positionsAttr.setY(waveIdx, py - 30);
          waveIdx++;
        }
      }
      positionsAttr.needsUpdate = true;

      // Camera position shifts based on mouse and scroll
      camera.position.x = mouseX * 1.5;
      camera.position.y = 80 - mouseY * 0.5 + scrollY * 0.15;
      camera.position.z = 250 + scrollY * 0.2;
      
      // Look slightly down at wave
      camera.lookAt(new THREE.Vector3(0, -20 - scrollY * 0.05, 0));

      // Slow drift stars
      starParticles.rotation.y = time * 0.02;
      starParticles.rotation.x = time * 0.005;

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // 10. Clean up
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);

      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      
      // Dispose resources
      waveGeometry.dispose();
      waveMaterial.dispose();
      starGeometry.dispose();
      starMaterial.dispose();
      gridHelper.geometry.dispose();
      gridHelper.material.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 w-full h-full -z-10 bg-[#030014] overflow-hidden"
    />
  );
}
