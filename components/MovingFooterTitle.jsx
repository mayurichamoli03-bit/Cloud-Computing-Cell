"use client";

import { useRef } from "react";

const words = ["CLOUD", "COMPUTING", "CELL"];

export default function MovingFooterTitle() {
  const titleRef = useRef(null);

  function moveLetters(event) {
    if (
      event.pointerType === "touch" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const letters = titleRef.current?.querySelectorAll(".footer-title-letter");
    if (!letters?.length) return;

    letters.forEach((letter) => {
      const bounds = letter.getBoundingClientRect();
      const center = bounds.left + bounds.width / 2;
      const distance = Math.abs(event.clientX - center);
      const influence = Math.max(0, 1 - distance / 105);
      const direction = event.clientX < center ? 1 : -1;
      const vertical = event.clientY < bounds.top ? 1 : -1;

      letter.style.setProperty(
        "--letter-tilt",
        `${direction * influence * 12}deg`,
      );
      letter.style.setProperty(
        "--letter-lift",
        `${-vertical * influence * 10}px`,
      );
      letter.style.setProperty(
        "--letter-scale",
        `${1 + influence * 0.14}`,
      );
    });
  }

  function settleLetters() {
    titleRef.current
      ?.querySelectorAll(".footer-title-letter")
      .forEach((letter) => {
        letter.style.setProperty("--letter-tilt", "0deg");
        letter.style.setProperty("--letter-lift", "0px");
        letter.style.setProperty("--letter-scale", "1");
      });
  }

  return (
    <h2
      className="footer-title"
      ref={titleRef}
      aria-label="CLOUD COMPUTING CELL"
      onPointerMove={moveLetters}
      onPointerLeave={settleLetters}
    >
      {words.map((word, wordIndex) => (
        <span className="footer-title-word" key={word} aria-hidden="true">
          {Array.from(word, (letter, index) => {
            const letterIndex =
              words.slice(0, wordIndex).join("").length + index;

            return (
              <span className="footer-title-letter" key={`${letter}-${index}`}>
                <span
                  className="footer-title-letter-fill"
                  style={{ "--gradient-delay": `${letterIndex * -75}ms` }}
                >
                  {letter}
                </span>
              </span>
            );
          })}
        </span>
      ))}
    </h2>
  );
}
