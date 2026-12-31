
"use client";

import { useRef } from "react";
import Image from "next/image";
import styles from "./FloatingImage.module.css";

export default function FloatingImage({ src, alt, className = "" }) {
  const imageRef = useRef(null);

  const handleMouseMove = (event) => {
    const image = imageRef.current;
    if (!image) return;

    const rect = image.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    const rotateY = (x - 0.5) * 20;
    const rotateX = (0.5 - y) * 20;

    image.style.transform = `
      perspective(1000px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      translateY(-8px)
      scale(1.03)
    `;
  };

  const handleMouseLeave = () => {
    if (!imageRef.current) return;

    imageRef.current.style.transform = `
      perspective(1000px)
      rotateX(0deg)
      rotateY(0deg)
      translateY(0)
      scale(1)
    `;
  };

  return (
    <div
      className={`${styles.floatingImage} ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div ref={imageRef} className={styles.floatingImageInner}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 600px) 100vw, (max-width: 1200px) 50vw, 40vw"
        />
      </div>
    </div>
  );
}
