"use client";

import { useEffect, useRef } from "react";

const vertexShaderSource = `
  attribute vec2 a_position;
  varying vec2 v_uv;

  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const fragmentShaderSource = `
  precision mediump float;
  uniform vec2 u_resolution;
  uniform float u_time;
  varying vec2 v_uv;

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;
    for (int i = 0; i < 4; i++) {
      value += amplitude * noise(p);
      p = p * 2.03 + vec2(17.1, 9.2);
      amplitude *= 0.5;
    }
    return value;
  }

  void main() {
    vec2 uv = v_uv;
    vec2 p = (uv - 0.5) * vec2(u_resolution.x / u_resolution.y, 1.0);
    float time = u_time * 0.11;

    vec2 warp = vec2(
      fbm(p * 1.2 + vec2(1.7, time)),
      fbm(p * 1.2 + vec2(8.4, -time * 0.78))
    );
    vec2 fold = vec2(
      fbm(p * 1.55 + warp * 1.7 + vec2(time * 0.55, 3.3)),
      fbm(p * 1.55 + warp * 1.7 + vec2(5.8, -time * 0.44))
    );
    float field = fbm(p * 1.7 + fold * 1.8 + warp * 1.15);

    float curve = p.y
      + (warp.y - 0.5) * 1.35
      + (fold.y - 0.5) * 0.72
      - sin(p.x * 1.65 + warp.x * 3.0 + time) * 0.23;
    float broadFold = exp(-abs(curve) * 3.0);
    float thinFold = exp(-abs(curve + (fold.x - 0.5) * 0.22) * 9.0);
    float haze = smoothstep(0.38, 0.76, field) * 0.42;
    float veil = (broadFold * 0.24 + thinFold * 0.28 + haze) *
      smoothstep(0.12, 0.38, field);
    float edgeLight = pow(max(0.0, thinFold - 0.52), 2.0) * 0.32;

    vec3 color = vec3(0.008, 0.006, 0.014);
    color += vec3(0.16, 0.018, 0.43) * veil;
    color += vec3(0.22, 0.035, 0.58) * edgeLight;
    color *= 0.83 + 0.17 * smoothstep(0.0, 0.8, field);

    gl_FragColor = vec4(color, 1.0);
  }
`;

function createShader(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader) {
    throw new Error("Could not create a footer background shader.");
  }

  gl.shaderSource(shader, source);
  gl.compileShader(shader);

  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const message = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    throw new Error(`Could not compile the footer background shader: ${message}`);
  }

  return shader;
}

export default function FooterBackdrop({ className = "footer-backdrop" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) canvas.style.display = "block";
    const gl = canvas?.getContext("webgl", {
      alpha: false,
      antialias: false,
      powerPreference: "low-power",
    });

    if (!gl) {
      console.error("WebGL is unavailable; the footer uses its static fallback.");
      if (canvas) canvas.style.display = "none";
      return undefined;
    }

    let program;
    let animationFrame;

    try {
      const vertexShader = createShader(
        gl,
        gl.VERTEX_SHADER,
        vertexShaderSource,
      );
      const fragmentShader = createShader(
        gl,
        gl.FRAGMENT_SHADER,
        fragmentShaderSource,
      );
      program = gl.createProgram();

      if (!program) {
        throw new Error("Could not create the footer background program.");
      }

      gl.attachShader(program, vertexShader);
      gl.attachShader(program, fragmentShader);
      gl.linkProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);

      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        throw new Error(
          `Could not link the footer background shader: ${gl.getProgramInfoLog(program)}`,
        );
      }
    } catch (error) {
      console.error("Could not initialize the footer background.", error);
      if (canvas) canvas.style.display = "none";
      return undefined;
    }

    const positionLocation = gl.getAttribLocation(program, "a_position");
    const resolutionLocation = gl.getUniformLocation(program, "u_resolution");
    const timeLocation = gl.getUniformLocation(program, "u_time");
    const positionBuffer = gl.createBuffer();

    if (
      positionLocation < 0 ||
      !resolutionLocation ||
      !timeLocation ||
      !positionBuffer
    ) {
      console.error("The footer background shader is missing required inputs.");
      gl.deleteProgram(program);
      return undefined;
    }

    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW,
    );
    gl.useProgram(program);
    gl.enableVertexAttribArray(positionLocation);
    gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible) {
        draw(performance.now(), true);
      } else {
        cancelAnimationFrame(animationFrame);
      }
    });
    const resizeObserver = new ResizeObserver(resize);
    const startTime = performance.now();
    let isVisible = false;
    let lastFrameTime = 0;

    function resize() {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.25) * 0.8;
      const width = Math.max(1, Math.round(canvas.clientWidth * pixelRatio));
      const height = Math.max(1, Math.round(canvas.clientHeight * pixelRatio));

      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, width, height);
      gl.uniform2f(resolutionLocation, width, height);
      if (isVisible) draw(performance.now(), true);
    }

    function draw(now = performance.now(), force = false) {
      cancelAnimationFrame(animationFrame);
      if (force || motionPreference.matches || now - lastFrameTime >= 1000 / 30) {
        gl.uniform1f(
          timeLocation,
          motionPreference.matches ? 0 : (now - startTime) / 1000,
        );
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        lastFrameTime = now;
      }

      if (isVisible && !motionPreference.matches) {
        animationFrame = requestAnimationFrame(draw);
      }
    }

    function handleMotionPreferenceChange() {
      if (isVisible) draw(performance.now(), true);
    }

    visibilityObserver.observe(canvas);
    resizeObserver.observe(canvas);
    motionPreference.addEventListener("change", handleMotionPreferenceChange);

    return () => {
      cancelAnimationFrame(animationFrame);
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      motionPreference.removeEventListener(
        "change",
        handleMotionPreferenceChange,
      );
      gl.deleteBuffer(positionBuffer);
      gl.deleteProgram(program);
    };
  }, []);

  return <canvas className={className} ref={canvasRef} aria-hidden="true" />;
}
