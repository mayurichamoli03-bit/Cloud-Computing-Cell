import styles from "./Team.module.css";

const HEADING_TEXT = "OUR TEAM MEMBERS";

export default function TeamHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.headerEyebrow}>
        <span className={styles.eyebrowLine} aria-hidden="true" />
        <span className={styles.eyebrowText}>PEOPLE BEHIND THE BUILD</span>
        <span className={styles.eyebrowLine} aria-hidden="true" />
      </div>

      <h1 className={styles.title} aria-label={HEADING_TEXT}>
        <svg
          className={styles.titleSvg}
          viewBox="0 0 820 80"
          role="presentation"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <linearGradient
              id="ccc-heading-stroke"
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
              id="ccc-heading-hover-stroke"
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
            {Array.from(HEADING_TEXT).map((char, index) =>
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
    </header>
  );
}
