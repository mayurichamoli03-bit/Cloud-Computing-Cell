"use client";

import { useEffect, useRef } from "react";

function computeCircumcircle(ax, ay, bx, by, cx, cy) {
  const d = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by));
  if (Math.abs(d) < 1e-6) return null;

  const a2 = ax * ax + ay * ay;
  const b2 = bx * bx + by * by;
  const c2 = cx * cx + cy * cy;

  const ux = (a2 * (by - cy) + b2 * (cy - ay) + c2 * (ay - by)) / d;
  const uy = (a2 * (cx - bx) + b2 * (ax - cx) + c2 * (bx - ax)) / d;

  return {
    cx: ux,
    cy: uy,
    r2: (ax - ux) * (ax - ux) + (ay - uy) * (ay - uy),
  };
}

function triangulate(points, width, height) {
  const n = points.length;
  const span = 2 * Math.max(width, height);
  const vertices = [
    ...points,
    { x: -span, y: -span },
    { x: width + 2 * span, y: -span },
    { x: 0.5 * width, y: height + 2 * span },
  ];

  const initial = computeCircumcircle(
    vertices[n].x,
    vertices[n].y,
    vertices[n + 1].x,
    vertices[n + 1].y,
    vertices[n + 2].x,
    vertices[n + 2].y,
  );
  if (!initial) return [];

  let triangles = [
    {
      a: n,
      b: n + 1,
      c: n + 2,
      cx: initial.cx,
      cy: initial.cy,
      r2: initial.r2,
    },
  ];

  for (let i = 0; i < n; i++) {
    const px = vertices[i].x;
    const py = vertices[i].y;
    const bad = [];

    for (const tri of triangles) {
      const dx = px - tri.cx;
      const dy = py - tri.cy;
      if (dx * dx + dy * dy <= tri.r2 + 1e-4) {
        bad.push(tri);
      }
    }

    const polygon = [];
    for (const tri of bad) {
      const edges = [
        [tri.a, tri.b],
        [tri.b, tri.c],
        [tri.c, tri.a],
      ];

      for (const [u, v] of edges) {
        const isShared = bad.some(
          (other) =>
            other !== tri &&
            ((other.a === u && other.b === v) ||
              (other.b === u && other.a === v) ||
              (other.b === u && other.c === v) ||
              (other.c === u && other.b === v) ||
              (other.c === u && other.a === v) ||
              (other.a === u && other.c === v)),
        );
        if (!isShared) {
          polygon.push([u, v]);
        }
      }
    }

    triangles = triangles.filter((tri) => !bad.includes(tri));

    for (const [u, v] of polygon) {
      const circle = computeCircumcircle(
        vertices[u].x,
        vertices[u].y,
        vertices[v].x,
        vertices[v].y,
        px,
        py,
      );
      if (circle) {
        triangles.push({
          a: u,
          b: v,
          c: i,
          cx: circle.cx,
          cy: circle.cy,
          r2: circle.r2,
        });
      }
    }
  }

  return triangles;
}

export default function MeshBackground({ className }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return undefined;

    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let points = [];
    let rafId = 0;
    const mouse = { x: -9999, y: -9999, active: false };

    const seedPoints = () => {
      const cols = Math.max(6, Math.ceil(width / 115) + 2);
      const rows = Math.max(5, Math.ceil(height / 115) + 2);
      const cellW = width / (cols - 2);
      const cellH = height / (rows - 2);

      points = [];
      for (let row = -1; row < rows - 1; row++) {
        for (let col = -1; col < cols - 1; col++) {
          const x = (col + 0.5 + (Math.random() - 0.5) * 0.68) * cellW;
          const y = (row + 0.5 + (Math.random() - 0.5) * 0.68) * cellH;
          points.push({
            x,
            y,
            baseX: x,
            baseY: y,
            vx: (Math.random() - 0.5) * 0.18,
            vy: (Math.random() - 0.5) * 0.18,
            phase: Math.random() * Math.PI * 2,
          });
        }
      }
    };

    const draw = (time) => {
      if (width <= 0 || height <= 0) return;

      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, width, height);

      if (!reducedMotion) {
        for (const p of points) {
          p.x += p.vx + 0.1 * Math.sin(0.00045 * time + p.phase);
          p.y += p.vy + 0.1 * Math.cos(0.0004 * time + p.phase);
          p.x += (p.baseX - p.x) * 0.006;
          p.y += (p.baseY - p.y) * 0.006;
        }
      }

      const triangles = triangulate(points, width, height);
      const edgeMap = new Map();
      const glowX = 0.46 * width;
      const glowY = 0.36 * height;
      const glowRadius = 0.52 * Math.min(width, height);
      const pulse = 0.9 + 0.1 * Math.sin(0.0012 * time);

      ctx.lineWidth = 1;

      for (let i = 0; i < triangles.length; i++) {
        const tri = triangles[i];
        const edges = [
          [tri.a, tri.b],
          [tri.b, tri.c],
          [tri.c, tri.a],
        ];

        for (const [u, v] of edges) {
          const key = u < v ? `${u}_${v}` : `${v}_${u}`;
          const prevIndex = edgeMap.get(key);
          if (prevIndex === undefined) {
            edgeMap.set(key, i);
            continue;
          }

          const other = triangles[prevIndex];
          if (
            (tri.cx < -150 && other.cx < -150) ||
            (tri.cx > width + 150 && other.cx > width + 150) ||
            (tri.cy < -150 && other.cy < -150) ||
            (tri.cy > height + 150 && other.cy > height + 150)
          ) {
            continue;
          }

          const mx = (tri.cx + other.cx) * 0.5;
          const my = (tri.cy + other.cy) * 0.5;
          const baseGlow = Math.max(
            0,
            1 - Math.hypot(mx - glowX, my - glowY) / glowRadius,
          );

          let mouseGlow = 0;
          if (mouse.active) {
            const dist = Math.hypot(mx - mouse.x, my - mouse.y);
            if (dist < 190) {
              mouseGlow = (1 - dist / 190) * 0.55;
            }
          }

          const intensity = Math.min(1, 0.92 * baseGlow * pulse + mouseGlow);
          const r = Math.round(22 + 68 * intensity);
          const g = Math.round(52 + 168 * intensity);
          const b = Math.round(108 + 147 * intensity);
          const edgeFade = Math.max(
            0.08,
            Math.min(
              1,
              Math.min(
                Math.min(mx, width - mx) / (0.22 * width),
                Math.min(my, height - my) / (0.22 * height),
              ),
            ),
          );
          const alpha = Math.min(0.78, (0.2 + 0.56 * intensity) * edgeFade);

          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(tri.cx, tri.cy);
          ctx.lineTo(other.cx, other.cy);
          ctx.stroke();
        }
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(draw);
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

      seedPoints();
      if (reducedMotion) {
        draw(0);
      }
    };

    const handleMouseMove = (event) => {
      const rect = container.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        mouse.x = x;
        mouse.y = y;
        mouse.active = true;
      } else {
        mouse.active = false;
      }
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    resize();

    let resizeObserver;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(container);
    }

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);

    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(draw);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div ref={containerRef} aria-hidden="true" className={className}>
      <canvas ref={canvasRef} style={{ width: "100%", height: "100%" }} />
    </div>
  );
}
