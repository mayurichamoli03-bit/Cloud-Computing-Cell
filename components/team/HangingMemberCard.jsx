"use client";

import { useState } from "react";
import Image from "next/image";
import { FaGithub, FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import { getMemberInitials } from "./data/teamData";
import styles from "./Team.module.css";

const SWING_PRESETS = [
  { angle: 0.72, rest: -0.22, duration: 6.8, delay: -0.8, length: 34, shade: 1 },
  { angle: 0.85, rest: 0.25, duration: 7.6, delay: -2.4, length: 40, shade: 0.92 },
  { angle: 0.62, rest: -0.18, duration: 6.4, delay: -1.4, length: 30, shade: 1.06 },
  { angle: 0.78, rest: 0.2, duration: 7.2, delay: -3.5, length: 37, shade: 0.96 },
  { angle: 0.68, rest: 0.24, duration: 6.9, delay: -2.1, length: 39, shade: 1.04 },
  { angle: 0.82, rest: -0.26, duration: 7.8, delay: -4.2, length: 32, shade: 0.9 },
  { angle: 0.65, rest: 0.18, duration: 7.1, delay: -1.1, length: 38, shade: 1.02 },
  { angle: 0.86, rest: -0.2, duration: 6.6, delay: -3.0, length: 35, shade: 0.95 },
];

const SOCIAL_CONFIG = [
  { key: "github", label: "GitHub", Icon: FaGithub },
  { key: "linkedin", label: "LinkedIn", Icon: FaLinkedinIn },
  { key: "instagram", label: "Instagram", Icon: FaInstagram },
];

export default function HangingMemberCard({
  member,
  index,
  batchLabel,
  onPreviewPhoto,
  rowIndex = 0,
  colIndex = 0,
  colsCount = 4,
  isRevealed = true,
}) {
  const [imageFailed, setImageFailed] = useState(false);
  const [isClickSwinging, setIsClickSwinging] = useState(false);
  const preset = SWING_PRESETS[index % SWING_PRESETS.length];
  const initials = getMemberInitials(member.name);
  const showImage = Boolean(member.profile) && !imageFailed;
  const entersFromLeft = rowIndex % 2 === 0;
  const staggerIndex = entersFromLeft
    ? colIndex
    : Math.max(0, colsCount - 1 - colIndex);

  const cardStyle = {
    "--swing-angle": `${preset.angle}deg`,
    "--rest-tilt": `${preset.rest}deg`,
    "--swing-duration": `${preset.duration}s`,
    "--swing-delay": `${preset.delay}s`,
    "--string-length": `${preset.length}px`,
    "--string-shade": String(preset.shade),
    "--reveal-delay": `${staggerIndex * 55}ms`,
  };

  const photoStyle = {
    objectPosition: member.imagePosition || "50% 18%",
    transformOrigin: member.imageOrigin || "50% 50%",
    "--img-scale": String(member.imageScale || 1),
  };

  const activeSocials = SOCIAL_CONFIG.filter(({ key }) =>
    Boolean(member[key]?.trim()),
  );

  function handleCardClick(event) {
    if (event.target.closest("a, button")) return;
    setIsClickSwinging(true);
  }

  function handlePendulumAnimationEnd(event) {
    if (
      event.target === event.currentTarget &&
      event.animationName.includes("cardClickSwing")
    ) {
      setIsClickSwinging(false);
    }
  }

  return (
    <article
      className={styles.cardColumn}
      style={cardStyle}
      data-reveal-dir={entersFromLeft ? "left" : "right"}
      data-revealed={isRevealed ? "true" : "false"}
      data-swinging={isClickSwinging ? "true" : undefined}
      onClick={handleCardClick}
    >
      <div className={styles.anchorPin} aria-hidden="true" />

      <div
        className={`${styles.pendulum}${isClickSwinging ? ` ${styles.pendulumClickSwing}` : ""}`}
        onAnimationEnd={handlePendulumAnimationEnd}
      >
        <div className={styles.lanyardAssembly} aria-hidden="true">
          <span className={styles.hangingString} />
          <span className={styles.claspClip}>
            <span className={styles.claspRing} />
            <span className={styles.claspBody} />
            <span className={styles.claspHook} />
          </span>
        </div>

        <div className={styles.idCard}>
          <div className={styles.punchSlot} aria-hidden="true" />

          <button
            type="button"
            className={styles.photoButton}
            aria-label={`Preview ${member.name}'s photograph`}
            onClick={() =>
              onPreviewPhoto?.({ ...member, imageFailed }, batchLabel)
            }
          >
            <div className={styles.photoFrame}>
              {showImage ? (
                <Image
                  src={member.profile}
                  alt={member.name}
                  fill
                  sizes="(max-width: 440px) 228px, (max-width: 740px) 42vw, (max-width: 980px) 28vw, 204px"
                  unoptimized
                  className={styles.photoImg}
                  style={photoStyle}
                  onError={() => setImageFailed(true)}
                />
              ) : (
                <div className={styles.photoFallback} aria-hidden="true">
                  <span className={styles.photoInitials}>{initials}</span>
                </div>
              )}
              <span className={styles.photoSheen} aria-hidden="true" />
            </div>
          </button>

          <div className={styles.memberDetails}>
            <h3 className={styles.memberName}>{member.name}</h3>
            <p className={styles.memberDomain}>{member.domain}</p>
          </div>

          {activeSocials.length > 0 && (
            <ul
              className={styles.socialList}
              aria-label={`${member.name} social profiles`}
            >
              {activeSocials.map(({ key, label, Icon }) => (
                <li key={key}>
                  <a
                    href={member[key]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${styles.socialLink} ${styles[`social_${key}`]}`}
                    aria-label={`${member.name} on ${label} (opens in a new tab)`}
                    title={label}
                  >
                    <Icon aria-hidden="true" focusable="false" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </article>
  );
}
