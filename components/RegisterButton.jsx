import Link from "next/link";
import styles from "./RegisterButton.module.css";

export default function RegisterButton() {
  return (
    <Link
      href="/register"
      className={styles.registerButton}
      aria-label="Register for NIMBUS 3.0"
    >
      <span className={styles.registerLabel}>REGISTER</span>
      <span className={styles.registerClip} aria-hidden="true">
        <span className={`${styles.registerCorner} ${styles.leftTop}`} />
        <span className={`${styles.registerCorner} ${styles.rightBottom}`} />
        <span className={`${styles.registerCorner} ${styles.rightTop}`} />
        <span className={`${styles.registerCorner} ${styles.leftBottom}`} />
      </span>
      <span
        className={`${styles.registerArrow} ${styles.rightArrow}`}
        aria-hidden="true"
      />
      <span
        className={`${styles.registerArrow} ${styles.leftArrow}`}
        aria-hidden="true"
      />
    </Link>
  );
}
