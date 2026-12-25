import Link from "next/link";
import { ArrowLeft, Mail, MapPin } from "lucide-react";
import { Orbitron } from "next/font/google";
import MeshBackground from "../../components/register/MeshBackground";
import RegistrationForm from "../../components/register/RegistrationForm";
import { NIMBUS_EVENT } from "../../components/register/nimbusConfig";
import styles from "./register.module.css";

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
});

export const metadata = {
  title: "NIMBUS 3.0 | Cloud Computing Cell, AKGEC",
  description:
    "Official registration portal for NIMBUS 3.0 — Cloud Computing Cell, AKGEC.",
};

export default function RegisterPage() {
  return (
    <div className={`${styles.wrapper} ${orbitron.variable}`}>
      <MeshBackground className={styles.backdrop} />

      <main className={styles.main}>
        <div className={styles.backRow}>
          <Link className={styles.backLink} href="/">
            <ArrowLeft className={styles.backIcon} aria-hidden="true" />
            Back to Overview
          </Link>
        </div>

        <div className={styles.grid}>
          <div className={styles.intro}>
            <div className={styles.badge}>
              <span className={styles.badgeDot} aria-hidden="true" />
              TECHNICAL SOCIETY · {NIMBUS_EVENT.shortOrg}
            </div>

            <div>
              <h1 className={styles.title}>{NIMBUS_EVENT.eventName}</h1>
              <p className={styles.tagline}>{NIMBUS_EVENT.tagline}</p>
              <p className={styles.description}>
                Exclusively for 1st Year B.Tech students at AKGEC. Fill your
                details to generate your official{" "}
                <span className={styles.emailHighlight}>@akgec.ac.in</span>{" "}
                email and reserve your seat.
              </p>
            </div>

            <div className={styles.infoList}>
              <div className={styles.infoCard}>
                <MapPin className={styles.infoIcon} aria-hidden="true" />
                <span>{NIMBUS_EVENT.venueLabel}</span>
              </div>
              <a
                href={`mailto:${NIMBUS_EVENT.contactEmail}`}
                className={styles.contactCard}
              >
                <Mail className={styles.infoIcon} aria-hidden="true" />
                <span>{NIMBUS_EVENT.contactEmail}</span>
              </a>
            </div>
          </div>

          <div className={styles.formColumn}>
            <RegistrationForm />
          </div>
        </div>
      </main>
    </div>
  );
}
