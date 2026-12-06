import { useEffect, useRef } from 'react';
import { useTheme } from '@/context/ThemeContext';

type Star = {
  x: number;
  y: number;
  r: number;
  baseAlpha: number;
  twinkleSpeed: number;
  twinklePhase: number;
  vx: number;
  vy: number;
};

type Meteor = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
};

const STAR_DENSITY = 9000; // one star per N square pixels
const MAX_STARS = 220;
const METEOR_INTERVAL_MS = 4200;

function StarfieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let stars: Star[] = [];
    let meteors: Meteor[] = [];
    let raf = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let lastTime = performance.now();
    let nextMeteorAt = performance.now() + 1200;

    const spawnMeteor = () => {
      const startX = width * (0.15 + Math.random() * 0.7);
      const angle = Math.PI * (0.72 + Math.random() * 0.1); // down-left diagonal
      const speed = 620 + Math.random() * 260;
      const maxLife = 0.7 + Math.random() * 0.5;
      meteors.push({
        x: startX,
        y: -20 + Math.random() * height * 0.25,
        vx: Math.cos(angle) * speed,
        vy: -Math.sin(angle) * speed,
        life: 0,
        maxLife,
      });
    };

    const buildStars = () => {
      const count = Math.min(MAX_STARS, Math.floor((width * height) / STAR_DENSITY));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.4 + Math.random() * 1.1,
        baseAlpha: 0.25 + Math.random() * 0.55,
        twinkleSpeed: 0.4 + Math.random() * 1.4,
        twinklePhase: Math.random() * Math.PI * 2,
        vx: -2.2 + Math.random() * 4.4,
        vy: -3.5 + Math.random() * 4.5,
      }));
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildStars();
    };

    const draw = (time: number) => {
      const dt = Math.min((time - lastTime) / 1000, 0.05);
      lastTime = time;

      ctx.clearRect(0, 0, width, height);

      for (const star of stars) {
        if (!reduceMotion) {
          star.x += star.vx * dt;
          star.y += star.vy * dt;
          if (star.x < -4) star.x = width + 4;
          if (star.x > width + 4) star.x = -4;
          if (star.y < -4) star.y = height + 4;
          if (star.y > height + 4) star.y = -4;
        }
        const twinkle = reduceMotion
          ? 1
          : 0.65 + 0.35 * Math.sin(time * 0.001 * star.twinkleSpeed + star.twinklePhase);
        const alpha = star.baseAlpha * twinkle;

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(226, 232, 255, ${alpha.toFixed(3)})`;
        ctx.fill();

        if (star.r > 1.1) {
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.r * 2.6, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(196, 181, 253, ${(alpha * 0.18).toFixed(3)})`;
          ctx.fill();
        }
      }

      if (!reduceMotion && time >= nextMeteorAt) {
        spawnMeteor();
        nextMeteorAt = time + METEOR_INTERVAL_MS * (0.6 + Math.random() * 0.9);
      }

      meteors = meteors.filter((m) => m.life < m.maxLife);
      for (const m of meteors) {
        m.life += dt;
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        const fade = 1 - m.life / m.maxLife;
        const tailX = m.x - m.vx * 0.13;
        const tailY = m.y - m.vy * 0.13;
        const gradient = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
        gradient.addColorStop(0, `rgba(240, 220, 255, ${(0.85 * fade).toFixed(3)})`);
        gradient.addColorStop(0.35, `rgba(196, 181, 253, ${(0.4 * fade).toFixed(3)})`);
        gradient.addColorStop(1, 'rgba(196, 181, 253, 0)');
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 1.6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();
      }

      raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize);
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="fixed inset-0 -z-20 pointer-events-none"
    />
  );
}

const orbs = [
  {
    className:
      'left-[-8%] top-[8%] size-[26rem] bg-pink-300/40 dark:hidden animate-orb-a',
    light: true,
  },
  {
    className:
      'right-[-10%] top-[28%] size-[30rem] bg-violet-300/40 dark:hidden animate-orb-b',
    light: true,
  },
  {
    className:
      'left-[18%] bottom-[-6%] size-[24rem] bg-sky-300/40 dark:hidden animate-orb-c',
    light: true,
  },
] as const;

export function AnimatedBackground() {
  const { theme } = useTheme();

  return (
    <div aria-hidden className="fixed inset-0 -z-30 overflow-hidden pointer-events-none">
      {/* Base tints */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-[#faf7ff] to-[#f3f6ff] dark:hidden" />
      <div className="absolute inset-0 hidden dark:block bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(76,29,149,0.28),transparent_60%),radial-gradient(ellipse_60%_50%_at_85%_100%,rgba(157,23,77,0.14),transparent_60%)]" />

      {/* Light mode: floating pastel orbs */}
      {theme === 'light' &&
        orbs.map((orb, i) => (
          <div key={i} className={`absolute rounded-full blur-3xl ${orb.className}`} />
        ))}

      {/* Dark mode: starfield canvas */}
      {theme === 'dark' && <StarfieldCanvas />}
    </div>
  );
}
