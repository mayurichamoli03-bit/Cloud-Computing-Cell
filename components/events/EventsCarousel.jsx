
"use client";

import { useEffect, useState } from "react";
import styles from "../../app/events/events.module.css";

const events = [
  {
    image: "/images/SPOCC'22.png",
    alt: "SPOCC 2022",
  },
  {
    image: "/images/GRAPHICON.png",
    alt: "GRAPHICON",
  },
  {
    image: "/images/HACKOVERFLOW.png",
    alt: "HACKOVERFLOW",
  },
  {
    image: "/images/NIMBUS.png",
    alt: "NIMBUS",
  },
  {
    image: "/images/SPOCC'23.png",
    alt: "SPOCC 2023",
  },
  {
    image: "/images/DEVCLASH.png",
    alt: "DEVCLASH",
  },
];

export default function EventsCarousel() {
  const [activeIndex, setActiveIndex] = useState(2);
  const [manualNavigationVersion, setManualNavigationVersion] =
    useState(0);
  const [touchStartX, setTouchStartX] = useState(null);

  // Automatically move to the next slide every 5 seconds.
  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setActiveIndex((current) => (current + 1) % events.length);
    }, 5000);

    return () => window.clearTimeout(timeoutId);
  }, [activeIndex, manualNavigationVersion]);

  // Supports both direct indexes and functional updates.
  function navigateManually(indexOrUpdater) {
    setActiveIndex((current) =>
      typeof indexOrUpdater === "function"
        ? indexOrUpdater(current)
        : indexOrUpdater
    );

    setManualNavigationVersion((version) => version + 1);
  }

  function showPrevious() {
    navigateManually(
      (current) => (current - 1 + events.length) % events.length
    );
  }

  function showNext() {
    navigateManually((current) => (current + 1) % events.length);
  }

  function handleTouchEnd(event) {
    if (touchStartX === null) return;

    const touchEndX = event.changedTouches[0]?.clientX;

    if (typeof touchEndX !== "number") {
      setTouchStartX(null);
      return;
    }

    const distance = touchStartX - touchEndX;

    if (Math.abs(distance) >= 45) {
      if (distance > 0) {
        showNext();
      } else {
        showPrevious();
      }
    }

    setTouchStartX(null);
  }

  return (
    <section className={styles.featuredSection}>
      <div className={styles.carousel}>
        <div
          className={styles.arcStage}
          onTouchStart={(event) =>
            setTouchStartX(event.touches[0]?.clientX ?? null)
          }
          onTouchEnd={handleTouchEnd}
          onTouchCancel={() => setTouchStartX(null)}
        >
          {events.map((event, index) => {
            let offset = index - activeIndex;

            if (offset > 2) {
              offset -= events.length;
            }

            if (offset < -3) {
              offset += events.length;
            }

            const angle = 270 + (offset + 0.5) * 36;
            const radians = (angle * Math.PI) / 180;

            const x = Number(
              (50 + Math.cos(radians) * 43).toFixed(4)
            );

            const y = Number(
              (85 + Math.sin(radians) * 48).toFixed(4)
            );

            const isActive = offset === 0;

            return (
              <button
                key={event.image}
                type="button"
                className={`${styles.eventCard} ${
                  isActive ? styles.activeCard : styles.sideCard
                }`}
                style={{
                  left: `${x}%`,
                  top: `${y}%`,
                  zIndex: 10 - Math.abs(offset),
                }}
                onClick={() => navigateManually(index)}
                aria-label={`Show image ${index + 1}: ${event.alt}`}
                aria-pressed={isActive}
              >
                <div
                  className={styles.cardImage}
                  role="img"
                  aria-label={event.alt}
                  style={{
                    backgroundImage: `url("${event.image}")`,
                  }}
                />
              </button>
            );
          })}
        </div>

        <div className={styles.carouselControls}>

          <span className={styles.carouselCount}>
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(events.length).padStart(2, "0")}
          </span>
        </div>
      </div>
    </section>
  );
}
