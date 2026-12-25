import Image from "next/image";
import Link from "next/link";
import EventsCarousel from "../../components/events/EventsCarousel";
import styles from "./events.module.css";

const pastEvents = [
  {
    title: "DEVCLASH",
    description:
      "The Cloud Computing Cell, the technical society under the IT Department , successfully organized “DevClash, an event designed exclusively for 2nd-year students to showcase their front-end development skills in web and app development",
    date: "6th December 2024",
  },
  {
    title: "NIMBUS",
    description:
      "The Cloud Computing Cell successfully conducted “NIMBUS, a hands-on introductory workshop covering Git & GitHub, Cloud Computing, Python Programming, Docker, and Machine Learning.",
    date: "24th & 25th May 2024",
  },
  {
    title: "REACT-ION",
    description:
      "Cloud Computing Cell has conducted a workshop with name React-ion, a hanson workshop on fundamentals of HTML, CSS , REACT FRAMEWORKS",
    date: "10th & 11th June 2023",
  },
];

const categories = [
  { icon: "ϟ", name: "Hackathons" },
  { icon: "⚒", name: "Workshops" },
  { icon: "◈", name: "Seminars" },
  { icon: "🏆", name: "Competitions" },
  { icon: "▣", name: "Technical Sessions" },
];

export default function EventsPage() {
  return (
    <main className={styles.page}>
      {/* Top Navigation Bar */}
      <header className={styles.topBar}>
        <div className={styles.brand}>
          <Image
            src="/cloud-computing-cell-logo.png"
            alt="Cloud Computing Cell logo"
            width={38}
            height={38}
            className={styles.brandLogo}
          />

          <div>
            <div className={styles.brandName}>CLOUD COMPUTING CELL</div>
            <span className={styles.brandTagline}>
              TECHNICAL SOCIETY
            </span>
          </div>
        </div>

        <div className={styles.topLabel}>● FLOOR 03 // EVENTS</div>
      </header>

      {/* Hero Section */}
      <section className={styles.hero}>
        <span className={styles.eyebrow}>
          FLOOR 03 // EXPERIENCES
        </span>

        <h1>Where Ideas Turn Into Experiences</h1>

        <p>
          Celebrating innovation, learning and collaboration through
          technology.
        </p>
      </section>

      {/* Six Image Carousel */}
      <EventsCarousel />

      {/* Past Events Section */}
      <section className={styles.contentSection}>
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>
            ARCHIVE // COMPLETED
          </span>

          <h2>Past Events</h2>
        </div>

        <div className={styles.pastGrid}>
          {pastEvents.map((event, index) => (
            <article className={styles.pastCard} key={event.title}>
              <div
                className={styles.pastImage}
                style={{
                  backgroundImage: `linear-gradient(135deg, rgba(30, 46, 70, 0.2), rgba(15, 20, 35, 0.5)), url("/images/events/past-event-${index + 1}.jpg")`,
                }}
              />

              <div className={styles.pastContent}>
                <span className={styles.eventMeta}>
                  [{event.date}]
                </span>

                <h3>{event.title}</h3>

                <p>{event.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Event Categories and CTA */}
      <section className={styles.contentSection}>
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>FORMATS</span>
          <h2>Event Categories</h2>
        </div>

        <div className={styles.categories}>
          {categories.map((category) => (
            <div className={styles.category} key={category.name}>
              <span className={styles.categoryIcon}>
                {category.icon}
              </span>

              <span>{category.name}</span>
            </div>
          ))}
        </div>

        <div className={styles.cta}>
          <div>
            <h2>Ready to Be Part of Our Next Event?</h2>

            <p>
              Join upcoming technical sessions or apply to become a
              member of Cloud Computing Cell.
            </p>
          </div>

          <Link href="/register" className={styles.primaryButton}>
            Explore Opportunities
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div>
          <h3>CLOUD COMPUTING CELL</h3>

          <p>
            College technical society focused on cloud computing,
            artificial intelligence, software engineering, and
            community innovation.
          </p>
        </div>

        <div>
          <span className={styles.eyebrow}>NAVIGATION</span>

          <Link href="/">Home</Link>
          <Link href="/events">Events</Link>
          <Link href="/team">Team / Members</Link>
          <Link href="/register">Recruitment</Link>
          <Link href="/contact">Contact Us</Link>
        </div>

        <div>
          <span className={styles.eyebrow}>CONTACT & SOCIALS</span>

          <p>[contact@cloudcomputingcell.edu]</p>
          <p>[College Campus Address Placeholder]</p>
          <p>IG · IN · FB · X · GH</p>
        </div>

        <div className={styles.footerBottom}>
          © Cloud Computing Cell. All rights reserved.
        </div>
      </footer>
    </main>
  );
}