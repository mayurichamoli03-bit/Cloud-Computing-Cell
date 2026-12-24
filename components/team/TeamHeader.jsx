import styles from "./Team.module.css";

export default function TeamHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.headerEyebrow}>
        <span className={styles.eyebrowLine} aria-hidden="true" />
        <span className={styles.eyebrowText}>PEOPLE BEHIND THE BUILD</span>
        <span className={styles.eyebrowLine} aria-hidden="true" />
      </div>
      <h1 className={styles.title}>OUR TEAM MEMBERS</h1>
      <p className={styles.subtitle}>ILLUMINATE</p>
    </header>
  );
}
