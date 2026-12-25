import ContactBackdrop from "./ContactBackdrop";
import ContactForm from "./ContactForm";
import ContactHeader from "./ContactHeader";
import ContactInfoCards from "./ContactInfoCards";
import styles from "./Contact.module.css";

export default function ContactPageClient() {
  return (
    <div className={styles.wrapper}>
      <ContactBackdrop className={styles.backdrop} />
      <div className={styles.ambientWash} aria-hidden="true" />

      <main className={styles.main}>
        <ContactHeader />
        <ContactInfoCards />
        <ContactForm />
      </main>
    </div>
  );
}
