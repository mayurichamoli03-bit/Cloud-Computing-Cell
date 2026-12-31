"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import "./IntroScreen.css";

const INTRO_STORAGE_KEY = "ccc-intro-seen";
const EXIT_START_MS = 2000;
const COMPLETE_MS = 2600;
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

export default function IntroScreen() {
  const [phase, setPhase] = useState("active");
  const [reducedMotion, setReducedMotion] = useState(false);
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
      <div className="intro-bg-layer" aria-hidden="true" />
      <div className="intro-vignette" aria-hidden="true" />

      <div className="intro-center">
        <Image
          src="/cloud-computing-cell-logo.webp"
          alt="Cloud Computing Cell logo"
          width={868}
          height={768}
          preload
          className="intro-logo-img"
        />

        <h1 className="intro-heading">Cloud Computing Cell</h1>
        <p className="intro-tagline">Think Develop Deploy</p>
      </div>
    </div>
  );
}
