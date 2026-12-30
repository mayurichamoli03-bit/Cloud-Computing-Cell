import GlobalBackground from "../GlobalBackground";
import ContactForm from "./ContactForm";
import ContactHeader from "./ContactHeader";
import ContactInfoCards from "./ContactInfoCards";
import styles from "./Contact.module.css";

const MAPS_LOCATION_URL =
  "https://www.google.com/maps/search/?api=1&query=Ajay+Kumar+Garg+Engineering+College%2C+Ghaziabad%2C+Uttar+Pradesh%2C+India";
const MAPS_EMBED_URL =
  "https://maps.google.com/maps?q=Ajay+Kumar+Garg+Engineering+College%2C+Ghaziabad%2C+Uttar+Pradesh%2C+India&z=16&output=embed";

export default function ContactPageClient() {
  return (
    <div className={styles.wrapper}>
      <GlobalBackground />

      <main className={styles.main}>
        <ContactHeader />
        <ContactInfoCards />
        <ContactForm />

        <section className={styles.mapSection} aria-labelledby="contact-map-title">
          <div className={styles.mapHeading}>
            <span className={styles.formEyebrow}>VISIT OUR CAMPUS</span>
            <h2 className={styles.formTitle} id="contact-map-title">
              Find Us at AKGEC
            </h2>
            <span className={styles.formAccentBar} aria-hidden="true" />
          </div>

          <div className={styles.mapFrame}>
            <iframe
              className={styles.mapEmbed}
              src={MAPS_EMBED_URL}
              title="Map showing Ajay Kumar Garg Engineering College in Ghaziabad, Uttar Pradesh"
              loading="lazy"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />

            <div className={styles.mapInfo}>
              <h3>Ajay Kumar Garg Engineering College</h3>
              <a
                href={MAPS_LOCATION_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in Google Maps
                <span aria-hidden="true"> ↗</span>
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
