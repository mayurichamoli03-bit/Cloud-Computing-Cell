import Link from "next/link";
import { createPageMetadata } from "../../config/siteMetadata";
import styles from "./register.module.css";

const NIMBUS_REGISTER_URL = "https://nimbus-30.vercel.app/register/embed";

export const metadata = createPageMetadata({
  title: "Register for NIMBUS 3.0",
  description:
    "Register for NIMBUS 3.0 through the live Nimbus registration portal.",
  path: "/register",
});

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
          scrolling="yes"
        />
      </main>
    </div>
  );
}
