import Link from "next/link";
import EventsCarousel from "../../components/events/EventsCarousel";
import { createPageMetadata } from "../../config/siteMetadata";
import styles from "./events.module.css";

export const metadata = createPageMetadata({
  title: "Events",
  description:
    "Explore Cloud Computing Cell events at AKGEC, including workshops, hackathons, technical sessions, and competitions.",
  path: "/events",
});

const pastEvents = [
  {
    title: "DEVCLASH",
    description:
      "The Cloud Computing Cell, the technical society under the IT Department, successfully organized DevClash, an event designed exclusively for 2nd-year students to showcase their front-end development skills in web and app development.",
    date: "6th December 2024",
    image: "/images/DEVCLASH.png",
  },
  {
    title: "NIMBUS",
    description:
      "The Cloud Computing Cell successfully conducted NIMBUS, a hands-on introductory workshop covering Git & GitHub, Cloud Computing, Python Programming, Docker, and Machine Learning.",
    date: "24th & 25th May 2024",
    image: "/images/NIMBUS.png",
  },
  {
    title: "REACT-ION",
    description:
      "Cloud Computing Cell conducted React-ion, a hands-on workshop on the fundamentals of HTML, CSS, and the React framework.",
    date: "10th & 11th June 2023",
    image: null,
  },
   {
    title: "TECHBUZZ",
    description:
      "The Cloud Computing Cell successfully organized an engaging and insightful event, “TechBuzz, which featured Rohit Negi, a renowned YouTuber, tech enthusiast, and industry expert.",
    date: "15th December 2023",
    image: null,
  },
  {
    title: "CLOUDSPLORE",
    description:
      "The Cloud Computing Cell has conducted a workshop from 28th to 29th April 2022 titled as “CloudSplore” . The workshop was conducted under the guidance of Dr. Parneet Kaur and Dr. Abhilasha Singh .",
    date: "28th & 29th April 2022",
    image: null,
  },
 
];

const categories = [
  { icon: "ϟ", name: "Hackathons" },
  { icon: "⚒", name: "Workshops" },
  { icon: "◈", name: "Seminars" },
  { icon: "🏆", name: "Competitions" },
  { icon: "▣", name: "Technical Sessions" },
];

function AnimatedHeading({ text }) {
  return (
    <h1 className={styles.heroTitle} aria-label={text}>
      {Array.from(text).map((letter, index) => (
        <span
          key={`${letter}-${index}`}
          className={`${styles.titleLetter} ${
            letter === " " ? styles.titleSpace : ""
          }`}
          style={{ animationDelay: `${0.55 + index * 0.035}s` }}
          aria-hidden="true"
        >
          {letter === " " ? "\u00A0" : letter}
        </span>
      ))}
    </h1>
  );
}

export default function EventsPage() {
  return (
    <main className={styles.page}>
      {/* HERO SECTION */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <AnimatedHeading text="Where Ideas Turn Into
    Experiences" />

          <p className={styles.heroDescription}>
            Celebrating innovation, learning and collaboration through
            technology.
          </p>
        </div>
      </section>

      {/* FEATURED EVENTS CAROUSEL */}
      <EventsCarousel />

      {/* PAST EVENTS */}
      <section className={styles.contentSection}>
        <div className={styles.sectionHeading}>
          <h2>Past Events</h2>
          <span className={styles.headingAccent} />
        </div>

        <div className={styles.pastGrid}>
          {pastEvents.map((event, index) => (
            <article className={styles.pastCard} key={`${event.title}-${index}`}>
              <div
                className={styles.pastImage}
                style={{
                  backgroundImage: event.image
                    ? `linear-gradient(135deg, rgba(30, 46, 70, 0.2), rgba(15, 20, 35, 0.5)), url("${event.image}")`
                    : undefined,
                }}
              >
                <span className={styles.imageNumber}>
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className={styles.pastContent}>
                <span className={styles.eventMeta}>[{event.date}]</span>

                <h3>{event.title}</h3>

                <p>{event.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* EVENT CATEGORIES */}
      <section className={styles.contentSection}>
        <div className={styles.sectionHeading}>
          <h2>Event Categories</h2>
          <span className={styles.headingAccent} />
        </div>

        <div className={styles.categories}>
          {categories.map((category, index) => (
            <div className={styles.category} key={category.name}>
              <span className={styles.categoryIcon}>{category.icon}</span>
              <span className={styles.categoryName}>{category.name}</span>
              <span className={styles.categoryNumber}>
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className={styles.cta}>
          <div className={styles.ctaContent}>
            <span className={styles.ctaEyebrow}>YOUR NEXT EXPERIENCE</span>

            <h2>Ready to Be Part of Our Next Event?</h2>

            <p>
              Join upcoming technical sessions or apply to become a member of
              Cloud Computing Cell.
            </p>
          </div>

          <Link href="/register" className={styles.primaryButton}>
            Explore Opportunities <span>↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
}