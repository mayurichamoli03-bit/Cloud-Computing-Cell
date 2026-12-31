"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { gsap } from "gsap";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { Volume2, VolumeX, X } from "lucide-react";
import { navigationLinks } from "../config/siteLinks";
import MobileHeader from "./MobileHeader";
import FooterBackdrop from "./FooterBackdrop";
import "./ElevatorSidebar.css";

const COMPACT_MEDIA_QUERY = "(max-width: 1023px)";

function subscribeCompactMedia(callback) {
  const mediaQuery = window.matchMedia(COMPACT_MEDIA_QUERY);
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getCompactMediaSnapshot() {
  return window.matchMedia(COMPACT_MEDIA_QUERY).matches;
}

function getCompactMediaServerSnapshot() {
  return false;
}

const floors = navigationLinks.map(({ floor, label, href }) => ({
  floor,
  name: label.toUpperCase(),
  href,
}));

function getFloorForPath(pathname) {
  return (
    floors.find(
      (floor) =>
        floor.href === pathname ||
        (floor.href !== "/" && pathname.startsWith(`${floor.href}/`)),
    ) || floors[0]
  );
}

function playTone(context, frequency, duration, startTime, peak = 0.035) {
  const oscillator = context.createOscillator();
  const gain = context.createGain();

  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(frequency, startTime);
  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.exponentialRampToValueAtTime(peak, startTime + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start(startTime);
  oscillator.stop(startTime + duration);
}

export default function ElevatorSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const currentFloor = getFloorForPath(pathname);
  const [displayedFloor, setDisplayedFloor] = useState(currentFloor);
  const [pendingFloor, setPendingFloor] = useState(null);
  const [status, setStatus] = useState("STANDBY");
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [drawerState, setDrawerState] = useState({ open: false, path: pathname });
  const isCompactViewport = useSyncExternalStore(
    subscribeCompactMedia,
    getCompactMediaSnapshot,
    getCompactMediaServerSnapshot,
  );
  const isDrawerOpen =
    isCompactViewport && drawerState.open && drawerState.path === pathname;
  const displayNumberRef = useRef(null);
  const transitionLockRef = useRef(false);
  const previousPathRef = useRef(pathname);
  const audioContextRef = useRef(null);
  const soundEnabledRef = useRef(soundEnabled);
  const shouldPlayArrivalRef = useRef(false);
  const hamburgerButtonRef = useRef(null);
  const closeButtonRef = useRef(null);
  const openedByKeyboardRef = useRef(false);

  function closeDrawer({ restoreFocus = false } = {}) {
    setDrawerState({ open: false, path: pathname });
    if (restoreFocus) {
      window.requestAnimationFrame(() => {
        hamburgerButtonRef.current?.focus();
      });
    }
  }

  function toggleDrawer(event) {
    openedByKeyboardRef.current = event?.detail === 0;
    setDrawerState((current) => {
      const currentlyOpen = current.open && current.path === pathname;
      return { open: !currentlyOpen, path: pathname };
    });
  }

  function getAudioContext() {
    if (!soundEnabledRef.current) return null;

    if (!audioContextRef.current) {
      const AudioContextConstructor =
        window.AudioContext || window.webkitAudioContext;

      if (!AudioContextConstructor) return null;
      audioContextRef.current = new AudioContextConstructor();
    }

    const context = audioContextRef.current;
    if (context.state === "suspended") {
      context.resume().catch((error) => {
        console.error("Could not resume elevator audio.", error);
      });
    }
    return context;
  }

  function playButtonSound() {
    const context = getAudioContext();
    if (context) {
      playTone(context, 760, 0.09, context.currentTime, 0.025);
    }
  }

  function playMovementSound() {
    const context = getAudioContext();
    if (context) {
      const now = context.currentTime;
      playTone(context, 145, 0.34, now, 0.018);
      playTone(context, 190, 0.28, now + 0.11, 0.012);
    }
  }

  useEffect(() => {
    if (previousPathRef.current === pathname) return undefined;
    previousPathRef.current = pathname;

    const arrivingFloor = getFloorForPath(pathname);
    setDisplayedFloor(arrivingFloor);
    setPendingFloor(null);
    setIsTransitioning(false);
    transitionLockRef.current = false;
    document.body.classList.remove("elevator-is-moving");
    setStatus("ARRIVING");

    if (shouldPlayArrivalRef.current && soundEnabledRef.current) {
      const context = audioContextRef.current;
      if (context) {
        const now = context.currentTime;
        playTone(context, 523.25, 0.22, now, 0.018);
        playTone(context, 783.99, 0.28, now + 0.1, 0.014);
      }
    }
    shouldPlayArrivalRef.current = false;

    const animation = gsap.fromTo(
      displayNumberRef.current,
      { y: -8, autoAlpha: 0.5 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.34,
        ease: "power2.out",
      },
    );
    const statusTimer = window.setTimeout(() => setStatus("STANDBY"), 700);

    return () => {
      animation.kill();
      window.clearTimeout(statusTimer);
    };
  }, [pathname]);

  useEffect(() => {
    const desktopMedia = window.matchMedia("(min-width: 1024px)");

    function handleDesktopSwitch(event) {
      if (event.matches) {
        setDrawerState((current) =>
          current.open ? { open: false, path: current.path } : current,
        );
      }
    }

    desktopMedia.addEventListener("change", handleDesktopSwitch);
    return () => {
      desktopMedia.removeEventListener("change", handleDesktopSwitch);
    };
  }, []);

  useEffect(() => {
    if (!isDrawerOpen) return undefined;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    if (openedByKeyboardRef.current) {
      closeButtonRef.current?.focus();
      openedByKeyboardRef.current = false;
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        setDrawerState({ open: false, path: pathname });
        window.requestAnimationFrame(() => {
          hamburgerButtonRef.current?.focus();
        });
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isDrawerOpen, pathname]);

  useEffect(
    () => () => {
      if (audioContextRef.current) {
        audioContextRef.current.close().catch((error) => {
          console.error("Could not close elevator audio.", error);
        });
      }
    },
    [],
  );

  function handleFloorClick(event, floor) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) {
      return;
    }

    event.preventDefault();

    if (isCompactViewport) {
      setDrawerState({ open: false, path: pathname });
    }

    if (transitionLockRef.current) return;

    playButtonSound();

    if (floor.href === pathname) {
      gsap.fromTo(
        event.currentTarget,
        { scale: 0.93 },
        { scale: 1, duration: 0.32, ease: "back.out(2.4)" },
      );
      return;
    }

    transitionLockRef.current = true;
    shouldPlayArrivalRef.current = soundEnabledRef.current;
    setIsTransitioning(true);
    setPendingFloor(floor.floor);
    setStatus("IN TRANSIT");
    document.body.classList.add("elevator-is-moving");
    playMovementSound();

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const duration = reducedMotion ? 0.01 : 0.2;

    gsap
      .timeline({
        onComplete: () => router.push(floor.href),
      })
      .to(event.currentTarget, {
        scale: 0.92,
        duration,
        ease: "power1.in",
      })
      .to(event.currentTarget, {
        scale: 1,
        duration: reducedMotion ? 0.01 : 0.24,
        ease: "back.out(2.3)",
      })
      .to(
        displayNumberRef.current,
        {
          y: -10,
          autoAlpha: 0,
          duration,
          ease: "power1.in",
        },
        0,
      )
      .call(() => setDisplayedFloor(floor))
      .set(displayNumberRef.current, { y: 10 })
      .to(displayNumberRef.current, {
        y: 0,
        autoAlpha: 1,
        duration: reducedMotion ? 0.01 : 0.22,
        ease: "power2.out",
      })
      .call(() => setStatus("ARRIVING"));
  }

  function toggleSound() {
    setSoundEnabled((enabled) => {
      const nextEnabled = !enabled;
      soundEnabledRef.current = nextEnabled;
      return nextEnabled;
    });
  }

  const activeFloor = pendingFloor || currentFloor.floor;

  return (
    <>
      <MobileHeader
        isOpen={isDrawerOpen}
        onToggle={toggleDrawer}
        onClose={() => closeDrawer()}
        buttonRef={hamburgerButtonRef}
      />

      <div
        className={`elevator-backdrop${isDrawerOpen ? " is-open" : ""}`}
        aria-hidden="true"
        onClick={() => closeDrawer()}
      />

      <aside
        id="elevator-sidebar"
        className={`elevator-sidebar${isDrawerOpen ? " is-open" : ""}`}
        role={isCompactViewport && isDrawerOpen ? "dialog" : undefined}
        aria-modal={isCompactViewport && isDrawerOpen ? true : undefined}
        aria-label="Global floor navigation"
        aria-hidden={isCompactViewport && !isDrawerOpen ? true : undefined}
      >
        <div
          className={`elevator-panel${isTransitioning ? " is-moving" : ""}`}
        >
          <div className="elevator-header-fallback" aria-hidden="true" />
          <FooterBackdrop className="elevator-header-backdrop" />
          <div className="elevator-drawer-header">
            <span className="elevator-drawer-title">NAVIGATION</span>
            <button
              ref={closeButtonRef}
              type="button"
              className="elevator-drawer-close"
              aria-label="Close navigation menu"
              onClick={() => closeDrawer({ restoreFocus: true })}
            >
              <X size={18} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>

          <div className="elevator-brand">
            <Image
              className="elevator-brand-logo"
              src="/cloud-computing-cell-logo.webp"
              alt="Cloud Computing Cell logo"
              width={868}
              height={768}
              priority
            />
            <div className="elevator-brand-copy">
              <span className="elevator-brand-name">Cloud Computing Cell</span>
              <span className="elevator-brand-tagline">
                Think Develop Deploy
              </span>
            </div>
          </div>

          <section
            className="elevator-display"
            aria-label={`Floor ${displayedFloor.floor}, ${displayedFloor.name}${status === "STANDBY" ? "" : `, ${status}`}`}
            aria-live="polite"
          >
            <div className="elevator-display-heading">
              <span>FLOOR</span>
            </div>
            <span className="elevator-floor-number" ref={displayNumberRef}>
              {displayedFloor.floor}
            </span>
            <span className="elevator-floor-name">{displayedFloor.name}</span>
            {status !== "STANDBY" && (
              <span className="elevator-status">{status}</span>
            )}
          </section>

          <div className="elevator-divider" aria-hidden="true">
            <span />
            <span>SELECT FLOOR</span>
            <span />
          </div>

          <nav className="elevator-navigation" aria-label="Site pages">
            <ol className="elevator-floor-list">
              {floors.map((floor) => {
                const isActive = floor.floor === activeFloor;

                return (
                  <li className="elevator-floor-item" key={floor.floor}>
                    <Link
                      className={`elevator-floor-link${isActive ? " is-active" : ""}`}
                      href={floor.href}
                      aria-label={`Floor ${floor.floor}, ${floor.name}`}
                      aria-current={isActive ? "page" : undefined}
                      onClick={(event) => handleFloorClick(event, floor)}
                    >
                      <span className="elevator-button">
                        <span className="elevator-button-number">
                          {floor.floor}
                        </span>
                      </span>
                      <span className="elevator-button-label">
                        {floor.name}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </nav>

          <div className="elevator-footer">
            <span className="elevator-sound-label">SOUND</span>
            <button
              className={`elevator-sound-toggle${soundEnabled ? " is-on" : ""}`}
              type="button"
              aria-label={`Turn elevator sound ${soundEnabled ? "off" : "on"}`}
              aria-pressed={soundEnabled}
              onClick={toggleSound}
            >
              {soundEnabled ? (
                <Volume2 size={15} strokeWidth={1.8} aria-hidden="true" />
              ) : (
                <VolumeX size={15} strokeWidth={1.8} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
