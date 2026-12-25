import { CONTACT_INFO } from "./contactConfig";
import styles from "./Contact.module.css";

export default function ContactHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.headerEyebrow}>
        <span className={styles.eyebrowLine} aria-hidden="true" />
        <span className={styles.eyebrowText}>{CONTACT_INFO.eyebrow}</span>
        <span className={styles.eyebrowLine} aria-hidden="true" />
      </div>

      <h1 className={styles.title} aria-label={CONTACT_INFO.heading}>
        <svg
          className={styles.titleSvg}
          viewBox="0 0 640 82"
          role="presentation"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <linearGradient
              id="ccc-contact-heading-stroke"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#a78bfa" />
              <stop offset="50%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#a78bfa" />
            </linearGradient>
            <linearGradient
              id="ccc-contact-heading-hover-stroke"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#a78bfa" />
            </linearGradient>
          </defs>

          <text
            x="50%"
            y="54%"
            textAnchor="middle"
            dominantBaseline="central"
            className={styles.titleText}
          >
            {Array.from(CONTACT_INFO.heading).map((char, index) =>
              char === " " ? (
                <tspan key={`space-${index}`} className={styles.titleSpace}>
                  {" "}
                </tspan>
              ) : (
                <tspan key={`${char}-${index}`} className={styles.titleLetter}>
                  {char}
                </tspan>
              ),
            )}
          </text>
        </svg>
      </h1>

      <p className={styles.subtitle}>{CONTACT_INFO.subtitle}</p>
    </header>
  );
}
