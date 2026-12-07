// Neve natalina suave em Canvas 60 FPS (nao interfere em cliques ou rolagem)
let snowStarted = false;

export function initChristmasSnow() {
  if (snowStarted) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  snowStarted = true;

  const canvas = document.createElement('canvas');
  canvas.id = 'christmasSnowCanvas';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let w = window.innerWidth;
  let h = window.innerHeight;
  let dpr = Math.min(2, window.devicePixelRatio || 1);

  function resize() {
    w = window.innerWidth;
    h = window.innerHeight;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  resize();
  window.addEventListener('resize', resize);

  const count = w < 640 ? 48 : 78;
  const flakes = Array.from({ length: count }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: 1.4 + Math.random() * 3.4,
    vy: 0.45 + Math.random() * 1.15,
    vx: (Math.random() - 0.5) * 0.35,
    swayAmp: 0.3 + Math.random() * 0.7,
    swaySpeed: 0.008 + Math.random() * 0.015,
    phase: Math.random() * Math.PI * 2,
    alpha: 0.28 + Math.random() * 0.58,
    gold: Math.random() > 0.88,
  }));

  let tick = 0;
  function step() {
    tick += 1;
    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    for (const f of flakes) {
      f.y += f.vy;
      f.x += f.vx + Math.sin(tick * f.swaySpeed + f.phase) * f.swayAmp;

      if (f.y > h + 10) {
        f.y = -10;
        f.x = Math.random() * w;
      }
      if (f.x > w + 10) f.x = -10;
      if (f.x < -10) f.x = w + 10;

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = f.gold
        ? `rgba(217, 155, 30, ${f.alpha * 0.78})`
        : `rgba(255, 255, 255, ${Math.min(0.95, f.alpha + 0.15)})`;
      ctx.shadowColor = 'rgba(140, 18, 32, 0.22)';
      ctx.shadowBlur = 4;
      ctx.fill();
    }

    ctx.restore();
    requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
