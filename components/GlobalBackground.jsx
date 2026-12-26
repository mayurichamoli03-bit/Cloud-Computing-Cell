"use client";

import { useEffect, useRef } from "react";
import styles from "./GlobalBackground.module.css";

export default function GlobalBackground({ className }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return undefined;

    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = motionQuery.matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let stars = [];
    let constellationNodes = [];
    let rafId = 0;
    const pointer = { x: -9999, y: -9999, active: false };

    const seedScene = () => {
      const area = Math.max(1, width * height);
      const starCount = Math.min(220, Math.max(70, Math.floor(area / 6200)));
      const nodeCount = Math.min(34, Math.max(14, Math.floor(area / 36000)));

      stars = Array.from({ length: starCount }, () => {
        const tintRoll = Math.random();
        const tint =
          tintRoll < 0.24
            ? "167, 139, 250"
            : tintRoll < 0.48
              ? "56, 189, 248"
              : "241, 245, 249";

        return {
          x: Math.random() * width,
          y: Math.random() * height,
          radius: 0.6 + Math.random() * 1.5,
          vx: (Math.random() - 0.5) * 0.08,
          vy: -0.04 - Math.random() * 0.1,
          phase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.0014 + Math.random() * 0.0022,
          baseAlpha: 0.25 + Math.random() * 0.65,
          tint,
        };
      });

      constellationNodes = Array.from({ length: nodeCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        radius: 1.4 + Math.random() * 1.4,
      }));
    };

    const drawFrame = (time) => {
      if (width <= 0 || height <= 0) return;

      ctx.clearRect(0, 0, width, height);

      for (const star of stars) {
        if (!reducedMotion) {
          star.x += star.vx;
          star.y += star.vy;

          if (star.y < -4) {
            star.y = height + 4;
            star.x = Math.random() * width;
          }
          if (star.x < -4) star.x = width + 4;
          if (star.x > width + 4) star.x = -4;
        }

        const twinkle = reducedMotion
          ? 0.85
          : 0.55 + 0.45 * Math.sin(time * star.twinkleSpeed + star.phase);
        const alpha = Math.min(1, star.baseAlpha * twinkle);

        ctx.fillStyle = `rgba(${star.tint}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = 0; i < constellationNodes.length; i++) {
        const node = constellationNodes[i];
        if (!reducedMotion) {
          node.x += node.vx;
          node.y += node.vy;

          if (node.x < 0 || node.x > width) node.vx *= -1;
          if (node.y < 0 || node.y > height) node.vy *= -1;
        }

        for (let j = i + 1; j < constellationNodes.length; j++) {
          const other = constellationNodes[j];
          const dist = Math.hypot(node.x - other.x, node.y - other.y);
          if (dist < 155) {
            const lineAlpha = (1 - dist / 155) * 0.14;
            ctx.strokeStyle = `rgba(139, 92, 246, ${lineAlpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(other.x, other.y);
            ctx.stroke();
          }
        }

        if (pointer.active) {
          const pointerDist = Math.hypot(
            node.x - pointer.x,
            node.y - pointer.y,
          );
          if (pointerDist < 190) {
            const glowAlpha = (1 - pointerDist / 190) * 0.34;
            ctx.strokeStyle = `rgba(56, 189, 248, ${glowAlpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = "rgba(167, 139, 250, 0.38)";
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const nextWidth = Math.max(0, Math.floor(rect.width));
      const nextHeight = Math.max(0, Math.floor(rect.height));

      if (nextWidth === width && nextHeight === height) return;

      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = nextWidth;
      height = nextHeight;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      seedScene();
      if (reducedMotion) {
        drawFrame(0);
      }
    };

    const handlePointerMove = (event) => {
      const rect = container.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        pointer.x = x;
        pointer.y = y;
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handleMotionChange = () => {
      reducedMotion = motionQuery.matches;
      window.cancelAnimationFrame(rafId);
      if (reducedMotion) {
        drawFrame(0);
      } else {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    resize();

    let resizeObserver;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(container);
    }

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handlePointerMove);
    window.addEventListener("mouseleave", handlePointerLeave);
    motionQuery.addEventListener("change", handleMotionChange);

    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(drawFrame);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handlePointerMove);
      window.removeEventListener("mouseleave", handlePointerLeave);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  const backdropClassName = className
    ? `${styles.backdrop} ${className}`
    : styles.backdrop;

  return (
    <>
      <div ref={containerRef} aria-hidden="true" className={backdropClassName}>
        <canvas ref={canvasRef} className={styles.canvas} />
      </div>
      <div className={styles.ambientWash} aria-hidden="true" />
    </>
  );
}
