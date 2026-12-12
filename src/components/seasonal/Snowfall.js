import { useEffect, useRef } from "react";

/*
 * Light snowfall: small white dots drifting down over the whole site.
 * One fixed, click-through <canvas>; no DOM nodes per flake.
 * - Fewer flakes on small screens, and the count scales with screen area.
 * - Stops while the tab is hidden.
 * - Not shown at all for visitors who ask for reduced motion.
 */
const Snowfall = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    if (
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }

    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    let flakes = [];
    let frame = 0;
    let last = 0;

    const makeFlake = (anywhere) => {
      const r = Math.random() * 2.2 + 0.8; // 0.8–3px
      return {
        x: Math.random() * width,
        y: anywhere ? Math.random() * height : -r - Math.random() * 40,
        r,
        speed: r * 18 + Math.random() * 14, // bigger = closer = faster (px/s)
        drift: Math.random() * 0.8 + 0.3, // sway width
        phase: Math.random() * Math.PI * 2,
        alpha: Math.random() * 0.45 + 0.5,
      };
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const target = Math.round(
        Math.min(140, Math.max(35, (width * height) / 14000))
      );
      if (flakes.length > target) flakes.length = target;
      while (flakes.length < target) flakes.push(makeFlake(true));
    };

    const tick = (now) => {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0.016;
      last = now;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#fff";
      ctx.shadowColor = "rgba(0, 0, 0, 0.18)";
      ctx.shadowBlur = 2;

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.phase += dt * 1.2;
        f.y += f.speed * dt;
        f.x += Math.sin(f.phase) * f.drift * 30 * dt;
        if (f.y - f.r > height || f.x < -10 || f.x > width + 10) {
          flakes[i] = makeFlake(false);
          continue;
        }
        ctx.globalAlpha = f.alpha;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (!frame) {
        last = 0;
        frame = requestAnimationFrame(tick);
      }
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const onVisibility = () => (document.hidden ? stop() : start());

    resize();
    start();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      stop();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="c4-snow" aria-hidden="true" />;
};

export default Snowfall;
