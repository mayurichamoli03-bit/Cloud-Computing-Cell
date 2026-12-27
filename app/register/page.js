import Link from "next/link";
import styles from "./register.module.css";

const NIMBUS_REGISTER_URL = "https://nimbus-30.vercel.app/register/embed";

export const metadata = {
  title: "Register | Cloud Computing Cell, AKGEC",
  description:
    "Register for NIMBUS 3.0 through the live Nimbus registration portal.",
};

export default function RegisterPage() {
  return (
    <div className={styles.wrapper}>
      <main className={styles.main}>
        <div className={styles.backRow}>
          <Link className={styles.backLink} href="/">
            ← Back to Overview
          </Link>
        </div>

        <iframe
          className={styles.registrationFrame}
          src={NIMBUS_REGISTER_URL}
          title="Nimbus 3.0 registration"
          loading="eager"
        />
      </main>
    </div>
  );
}
