import { memo, useEffect, useRef } from "react";

const LiquidBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animRef = useRef<number | null>(null);
  const prefersReducedMotion = useRef<boolean>(false);
  const mouse = useRef({ x: 0.5, y: 0.5, smoothX: 0.5, smoothY: 0.5 });
  const tRef = useRef(0);

  useEffect(() => {
    prefersReducedMotion.current = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    
    const onMove = (e: MouseEvent) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      mouse.current.x = e.clientX / w;
      mouse.current.y = e.clientY / h;
    };
    window.addEventListener("mousemove", onMove, { passive: true });

    const setup = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = { w: window.innerWidth, h: window.innerHeight };
      canvas.width = Math.floor(rect.w * dpr);
      canvas.height = Math.floor(rect.h * dpr);
      canvas.style.width = rect.w + "px";
      canvas.style.height = rect.h + "px";
      const ctx = canvas.getContext("2d", { alpha: true });
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    setup();
    const onResize = () => setup();
    window.addEventListener("resize", onResize);

    const draw = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      tRef.current += 0.005; // Slower, smoother animation

      // Smooth mouse movement
      mouse.current.smoothX += (mouse.current.x - mouse.current.smoothX) * 0.05;
      mouse.current.smoothY += (mouse.current.y - mouse.current.smoothY) * 0.05;

      const mx = (mouse.current.smoothX - 0.5) * 2;
      const my = (mouse.current.smoothY - 0.5) * 2;

      // Clear
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";

      const centerX = w * 0.5;
      const centerY = h * 0.5;
      const radiusBase = Math.min(w, h) * 0.35;

      // Enhanced liquid ether blobs - smoother, more elegant with theme colors
      const blobs = [
        {
          color: "hsla(349, 75%, 70%, ",
          ox: Math.cos(tRef.current * 0.6) * 180 + mx * 120,
          oy: Math.sin(tRef.current * 0.5) * 140 + my * 100,
          r: radiusBase * 1.3,
          alpha: 0.12,
          speed: 0.6,
        },
        {
          color: "hsla(349, 70%, 72%, ",
          ox: Math.cos(tRef.current * 0.5 + Math.PI) * -200 + mx * -130,
          oy: Math.sin(tRef.current * 0.45 + Math.PI) * 160 + my * -110,
          r: radiusBase * 1.25,
          alpha: 0.10,
          speed: 0.5,
        },
        {
          color: "hsla(220, 50%, 75%, ",
          ox: Math.cos(tRef.current * 0.55 + Math.PI / 2) * 150 + mx * 90,
          oy: Math.sin(tRef.current * 0.48 + Math.PI / 2) * -150 + my * 95,
          r: radiusBase * 1.15,
          alpha: 0.08,
          speed: 0.55,
        },
        {
          color: "hsla(349, 65%, 68%, ",
          ox: Math.cos(tRef.current * 0.48 + Math.PI * 1.5) * -160 + mx * -100,
          oy: Math.sin(tRef.current * 0.52 + Math.PI * 1.5) * 130 + my * -85,
          r: radiusBase * 1.05,
          alpha: 0.07,
          speed: 0.48,
        },
      ];

      // Calculate blob positions first
      const blobPositions = blobs.map(b => ({
        ...b,
        cx: centerX + b.ox,
        cy: centerY + b.oy,
      }));

      // Draw connections between nearby blobs first (liquid ether effect)
      for (let i = 0; i < blobPositions.length; i++) {
        for (let j = i + 1; j < blobPositions.length; j++) {
          const b1 = blobPositions[i];
          const b2 = blobPositions[j];
          const dist = Math.sqrt((b2.cx - b1.cx) ** 2 + (b2.cy - b1.cy) ** 2);
          const maxDist = (b1.r + b2.r) * 0.75;
          
          if (dist < maxDist && dist > 0) {
            const connectionAlpha = Math.max(0, (1 - dist / maxDist) * 0.04);
            const connectionGrad = ctx.createLinearGradient(b1.cx, b1.cy, b2.cx, b2.cy);
            connectionGrad.addColorStop(0, `${b1.color}${connectionAlpha})`);
            connectionGrad.addColorStop(0.5, `${b2.color}${connectionAlpha * 1.3})`);
            connectionGrad.addColorStop(1, `${b2.color}${connectionAlpha})`);
            
            ctx.strokeStyle = connectionGrad;
            ctx.lineWidth = 1.5;
            ctx.globalAlpha = 1;
            ctx.beginPath();
            ctx.moveTo(b1.cx, b1.cy);
            ctx.lineTo(b2.cx, b2.cy);
            ctx.stroke();
          }
        }
      }

      // Draw blobs on top of connections
      for (const b of blobPositions) {
        // Create smoother gradient for liquid effect
        const grad = ctx.createRadialGradient(b.cx, b.cy, 0, b.cx, b.cy, b.r);
        grad.addColorStop(0, `${b.color}${Math.min(1, b.alpha)})`);
        grad.addColorStop(0.2, `${b.color}${Math.max(0, b.alpha * 0.85)})`);
        grad.addColorStop(0.4, `${b.color}${Math.max(0, b.alpha * 0.65)})`);
        grad.addColorStop(0.6, `${b.color}${Math.max(0, b.alpha * 0.45)})`);
        grad.addColorStop(0.8, `${b.color}${Math.max(0, b.alpha * 0.25)})`);
        grad.addColorStop(1, `${b.color}0)`);
        
        ctx.fillStyle = grad;
        ctx.globalAlpha = 1;
        ctx.beginPath();
        ctx.arc(b.cx, b.cy, b.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Very subtle vignette for depth (reduced for cleaner look)
      ctx.globalCompositeOperation = "source-over";
      const vg = ctx.createRadialGradient(
        centerX,
        centerY,
        Math.min(w, h) * 0.4,
        centerX,
        centerY,
        Math.max(w, h) * 0.95
      );
      vg.addColorStop(0, "rgba(0,0,0,0)");
      vg.addColorStop(1, "rgba(0,0,0,0.01)");
      ctx.fillStyle = vg;
      ctx.fillRect(0, 0, w, h);

      animRef.current = requestAnimationFrame(draw);
    };
    
    animRef.current = prefersReducedMotion.current ? null : requestAnimationFrame(draw);
    
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", onResize);
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
};

export default memo(LiquidBackground);
