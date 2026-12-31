"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import "./IntroScreen.css";

const INTRO_STORAGE_KEY = "ccc-intro-seen";
const EXIT_START_MS = 4000;
const COMPLETE_MS = 4700;
const REDUCED_EXIT_MS = 900;
const REDUCED_COMPLETE_MS = 1350;

function readIntroSeen() {
  try {
    return window.sessionStorage.getItem(INTRO_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function markIntroSeen() {
  try {
    window.sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
  } catch {
    // Ignore storage errors (private browsing / restricted storage).
  }
}

function createWaveParticles(count) {
  const streams = [
    {
      offsetX: 0.78,
      ampX: 0.14,
      ampX2: 0.045,
      freq1: 1.55,
      freq2: 3.1,
      phase: 0.2,
      spread: 0.085,
      hue: "cyan",
      speed: 0.55,
      weight: 0.3,
    },
    {
      offsetX: 0.72,
      ampX: 0.18,
      ampX2: 0.05,
      freq1: 1.35,
      freq2: 2.65,
      phase: 2.15,
      spread: 0.095,
      hue: "blue",
      speed: 0.45,
      weight: 0.32,
    },
    {
      offsetX: 0.85,
      ampX: 0.11,
      ampX2: 0.04,
      freq1: 1.85,
      freq2: 3.4,
      phase: 4.1,
      spread: 0.075,
      hue: "sky",
      speed: 0.62,
      weight: 0.22,
    },
    {
      offsetX: 0.66,
      ampX: 0.15,
      ampX2: 0.055,
      freq1: 1.2,
      freq2: 2.35,
      phase: 5.25,
      spread: 0.08,
      hue: "indigo",
      speed: 0.38,
      weight: 0.16,
    },
  ];

  // Deterministic pseudo-random generator for stable visual geometry.
  let seed = 42197;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const particles = [];

  for (const stream of streams) {
    const streamCount = Math.floor(count * stream.weight);
    const cols = 9;
    const rows = Math.max(18, Math.floor(streamCount / cols));

    for (let r = 0; r < rows; r += 1) {
      const v = r / Math.max(1, rows - 1);
      for (let c = 0; c < cols; c += 1) {
        const u = cols > 1 ? c / (cols - 1) - 0.5 : 0;
        particles.push({
          v,
          u,
          jitterX: (rand() - 0.5) * 0.012,
          jitterY: (rand() - 0.5) * 0.014,
          size: 0.7 + rand() * 1.15,
          alpha: 0.24 + (1 - Math.abs(u) * 1.7) * 0.62 + rand() * 0.14,
          twinklePhase: rand() * Math.PI * 2,
          stream,
        });
      }
    }
  }

  // Ambient floating stardust flecks across the dark navy backdrop.
  const dustCount = Math.max(24, Math.floor(count * 0.04));
  const dust = [];
  for (let i = 0; i < dustCount; i += 1) {
    dust.push({
      x: rand(),
      y: rand(),
      vx: (rand() - 0.5) * 0.008,
      vy: -0.004 - rand() * 0.01,
      size: 0.7 + rand() * 1.5,
      alpha: 0.16 + rand() * 0.45,
      twinkle: rand() * Math.PI * 2,
      cyan: rand() > 0.42,
    });
  }

  return { particles, dust };
}

function getStreamColor(hue, alpha) {
  if (hue === "cyan") return `rgba(103, 232, 249, ${alpha})`;
  if (hue === "sky") return `rgba(56, 189, 248, ${alpha})`;
  if (hue === "indigo") return `rgba(99, 102, 241, ${alpha})`;
  return `rgba(59, 130, 246, ${alpha})`;
}

export default function IntroScreen() {
  const [phase, setPhase] = useState("active");
  const [reducedMotion, setReducedMotion] = useState(false);
  const canvasRef = useRef(null);
  const startedRef = useRef(false);

  // Manage intro session check, reduced motion, and automatic exit/unmount.
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!startedRef.current && readIntroSeen()) {
      const skipTimer = window.setTimeout(() => {
        setPhase("done");
      }, 0);
      return () => window.clearTimeout(skipTimer);
    }

    startedRef.current = true;

    const motionTimer = prefersReduced
      ? window.setTimeout(() => setReducedMotion(true), 0)
      : null;

    const exitDelay = prefersReduced ? REDUCED_EXIT_MS : EXIT_START_MS;
    const completeDelay = prefersReduced ? REDUCED_COMPLETE_MS : COMPLETE_MS;

    const exitTimer = window.setTimeout(() => {
      markIntroSeen();
      setPhase("exiting");
    }, exitDelay);

    const completeTimer = window.setTimeout(() => {
      markIntroSeen();
      setPhase("done");
    }, completeDelay);

    return () => {
      if (motionTimer !== null) window.clearTimeout(motionTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(completeTimer);
    };
  }, []);

  // High-DPI animated blue particle-wave field (inspired by reference image 1).
  useEffect(() => {
    if (phase === "done" || reducedMotion) return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return undefined;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let particleData = createWaveParticles(
      window.innerWidth < 768 ? 980 : window.innerWidth < 1200 ? 1500 : 2100
    );

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = width < 768 ? 980 : width < 1200 ? 1500 : 2100;
      if (Math.abs(particleData.particles.length - targetCount) > 400) {
        particleData = createWaveParticles(targetCount);
      }
    };

    resize();
    window.addEventListener("resize", resize);

    const startTime = performance.now();

    const draw = (now) => {
      const elapsed = (now - startTime) * 0.001;
      // Smoothly bring particles in during the first 0.55s.
      const reveal = Math.min(1, elapsed / 0.55);
      const easedReveal = 1 - Math.pow(1 - reveal, 3);

      ctx.clearRect(0, 0, width, height);

      const isCompact = width < 768;
      const horizontalScale = isCompact ? 1.35 : 1;
      const anchorShift = isCompact ? -0.14 : 0;

      // Soft right-side atmospheric wave glow backing the dots.
      const glowX = width * (isCompact ? 0.68 : 0.77);
      const glowY = height * 0.48;
      const glowRadius = Math.max(width, height) * (isCompact ? 0.52 : 0.44);
      const radialGlow = ctx.createRadialGradient(
        glowX,
        glowY,
        0,
        glowX,
        glowY,
        glowRadius
      );
      radialGlow.addColorStop(0, `rgba(29, 78, 216, ${0.22 * easedReveal})`);
      radialGlow.addColorStop(0.45, `rgba(14, 116, 144, ${0.1 * easedReveal})`);
      radialGlow.addColorStop(1, "rgba(2, 6, 15, 0)");
      ctx.fillStyle = radialGlow;
      ctx.fillRect(0, 0, width, height);

      // Draw layered undulating dotted ribbons sweeping down the right side.
      const { particles, dust } = particleData;
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        const s = p.stream;
        const t = elapsed * s.speed + s.phase;

        const baseV = p.v;
        const wavePrimary = Math.sin(baseV * Math.PI * s.freq1 + t) * s.ampX;
        const waveSecondary =
          Math.cos(baseV * Math.PI * s.freq2 - t * 0.75) * s.ampX2;
        const twist = Math.sin(baseV * Math.PI * 2.1 + t * 0.9);
        const ribbonOffset = p.u * s.spread * (0.45 + 0.55 * Math.abs(twist));

        const normX =
          s.offsetX +
          anchorShift +
          (wavePrimary + waveSecondary + ribbonOffset + p.jitterX) *
            horizontalScale;
        const normY =
          -0.06 +
          baseV * 1.12 +
          Math.sin(p.u * 3.14 + t * 0.8) * 0.014 +
          p.jitterY;

        const px = normX * width;
        const py = normY * height;

        // Fade particles out gently near top/bottom and on the far left side.
        const verticalFade = Math.sin(Math.max(0, Math.min(1, baseV)) * Math.PI);
        const leftFade = Math.max(0, Math.min(1, (normX - 0.34) / 0.28));
        const depth = 0.5 + 0.5 * Math.cos(baseV * Math.PI * 2.2 - t * 0.6);
        const twinkle = 0.82 + 0.18 * Math.sin(elapsed * 2.4 + p.twinklePhase);

        const finalAlpha = Math.max(
          0,
          Math.min(
            0.95,
            p.alpha * verticalFade * leftFade * (0.45 + 0.55 * depth) * twinkle * easedReveal
          )
        );

        if (finalAlpha < 0.03) continue;

        const radius = p.size * (0.72 + 0.55 * depth);
        ctx.fillStyle = getStreamColor(s.hue, finalAlpha);
        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw soft floating ambient dust specks.
      for (let i = 0; i < dust.length; i += 1) {
        const d = dust[i];
        const x = ((d.x + elapsed * d.vx) % 1 + 1) % 1;
        const y = ((d.y + elapsed * d.vy) % 1 + 1) % 1;
        const twinkle = 0.55 + 0.45 * Math.sin(elapsed * 1.9 + d.twinkle);
        const alpha = d.alpha * twinkle * easedReveal;

        ctx.fillStyle = d.cyan
          ? `rgba(125, 211, 252, ${alpha})`
          : `rgba(147, 197, 253, ${alpha})`;
        ctx.beginPath();
        ctx.arc(x * width, y * height, d.size, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [phase, reducedMotion]);

  if (phase === "done") return null;

  return (
    <div
      className={`intro-screen${phase === "exiting" ? " is-exiting" : ""}${
        reducedMotion ? " is-reduced-motion" : ""
      }`}
      role="status"
      aria-live="polite"
      aria-label="Cloud Computing Cell intro"
    >
      {/* Atmospheric background lighting */}
      <div className="intro-bg-layer" aria-hidden="true" />
      <div className="intro-grid-mist" aria-hidden="true" />

      {/* Right-side animated blue particle-wave canvas */}
      {!reducedMotion && (
        <canvas
          ref={canvasRef}
          className="intro-particle-canvas"
          aria-hidden="true"
        />
      )}

      {/* Subtle corner edge vignette matching dark navy aesthetic */}
      <div className="intro-vignette" aria-hidden="true" />

      {/* Centered brand lockup */}
      <div className="intro-center">
        <div className="intro-logo-stage">
          <div className="intro-logo-halo" aria-hidden="true" />
          <div className="intro-logo-ring" aria-hidden="true" />
          <div className="intro-logo-ring intro-logo-ring-outer" aria-hidden="true" />
          <span className="intro-orbit-dot intro-orbit-dot-a" aria-hidden="true" />
          <span className="intro-orbit-dot intro-orbit-dot-b" aria-hidden="true" />

          {/* Luminance mask makes black background transparent while preserving exact original CCC logo */}
          <div className="intro-logo-glow">
            <div className="intro-logo-crop">
              <Image
                src="/cloud-computing-cell-logo.webp"
                alt="Cloud Computing Cell logo"
                width={868}
                height={768}
                preload
                className="intro-logo-img"
              />
            </div>
          </div>

          <div className="intro-logo-sweep" aria-hidden="true" />
        </div>

        <h1 className="intro-heading">
          <span className="intro-line-mask">
            <span className="intro-line intro-line-primary">CLOUD</span>
          </span>
          <span className="intro-line-mask">
            <span className="intro-line intro-line-secondary">
              COMPUTING CELL
            </span>
          </span>
        </h1>

        <p className="intro-tagline">
          <span className="intro-tagline-rule" aria-hidden="true" />
          <span className="intro-tagline-text">
            THINK &middot; DEVELOP &middot; DEPLOY
          </span>
          <span className="intro-tagline-rule" aria-hidden="true" />
        </p>
      </div>
    </div>
  );
}
