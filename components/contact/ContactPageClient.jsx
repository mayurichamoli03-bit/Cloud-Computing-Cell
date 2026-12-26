import GlobalBackground from "../GlobalBackground";
import ContactForm from "./ContactForm";
import ContactHeader from "./ContactHeader";
import ContactInfoCards from "./ContactInfoCards";
import styles from "./Contact.module.css";

export default function ContactPageClient() {
  return (
    <div className={styles.wrapper}>
      <GlobalBackground />

      <main className={styles.main}>
        <ContactHeader />
        <ContactInfoCards />
        <ContactForm />
      </main>
    </div>
  );
}
