"use client";

import { useState } from "react";
import Image from "next/image";
import { FaGithub, FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import { getMemberInitials } from "./data/teamData";
import styles from "./Team.module.css";

const SWING_PRESETS = [
  { angle: 1.7, rest: -0.6, hover: 1.6, duration: 5.4, delay: -0.8, length: 46, color: "stringBlue" },
  { angle: 2.1, rest: 0.7, hover: -1.8, duration: 6.2, delay: -2.6, length: 56, color: "stringPurple" },
  { angle: 1.5, rest: -0.4, hover: 1.4, duration: 4.9, delay: -1.4, length: 42, color: "stringTeal" },
  { angle: 2.0, rest: 0.5, hover: -1.6, duration: 5.8, delay: -3.5, length: 52, color: "stringBlue" },
  { angle: 1.6, rest: 0.6, hover: -1.5, duration: 5.2, delay: -2.1, length: 54, color: "stringTeal" },
  { angle: 1.9, rest: -0.7, hover: 1.9, duration: 6.3, delay: -4.2, length: 44, color: "stringPurple" },
  { angle: 1.5, rest: 0.4, hover: -1.7, duration: 5.6, delay: -1.1, length: 56, color: "stringBlue" },
  { angle: 2.2, rest: -0.5, hover: 1.5, duration: 5.1, delay: -3.0, length: 48, color: "stringPurple" },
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
}) {
  const [imageFailed, setImageFailed] = useState(false);
  const [isClickSwinging, setIsClickSwinging] = useState(false);
  const preset = SWING_PRESETS[index % SWING_PRESETS.length];
  const initials = getMemberInitials(member.name);
  const showImage = Boolean(member.profile) && !imageFailed;

  const cardStyle = {
    "--swing-angle": `${preset.angle}deg`,
    "--rest-tilt": `${preset.rest}deg`,
    "--hover-tilt": `${preset.hover}deg`,
    "--swing-duration": `${preset.duration}s`,
    "--swing-delay": `${preset.delay}s`,
    "--string-length": `${preset.length}px`,
  };

  const photoStyle = {
    objectPosition: member.imagePosition || "50% 18%",
    transformOrigin: member.imageOrigin || "50% 50%",
    "--img-scale": String(member.imageScale || 1),
  };

  const activeSocials = SOCIAL_CONFIG.filter(({ key }) =>
    Boolean(member[key]?.trim()),
  );

  function handleCardClick() {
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
      data-swinging={isClickSwinging ? "true" : undefined}
      onClick={handleCardClick}
    >
      <div className={styles.anchorPin} aria-hidden="true" />

      <div
        className={`${styles.pendulum}${isClickSwinging ? ` ${styles.pendulumClickSwing}` : ""}`}
        onAnimationEnd={handlePendulumAnimationEnd}
      >
        <div className={styles.lanyardAssembly} aria-hidden="true">
          <span className={`${styles.hangingString} ${styles[preset.color]}`} />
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
                  sizes="(max-width: 500px) 84vw, (max-width: 900px) 42vw, 250px"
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
