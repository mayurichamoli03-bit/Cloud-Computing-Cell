import Link from "next/link";
import EventsCarousel from "../../components/events/EventsCarousel";
import { createPageMetadata } from "../../config/siteMetadata";
import GlobalBackground from "../../components/GlobalBackground";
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
  },
  {
    title: "NIMBUS",
    description:
      "The Cloud Computing Cell successfully conducted NIMBUS, a hands-on introductory workshop covering Git & GitHub, Cloud Computing, Python Programming, Docker, and Machine Learning.",
    date: "24th & 25th May 2024",
  },
  {
    title: "REACT-ION",
    description:
      "Cloud Computing Cell conducted React-ion, a hands-on workshop on the fundamentals of HTML, CSS, and the React framework.",
    date: "10th & 11th June 2023",
  },
   {
    title: "TECHBUZZ",
    description:
      "The Cloud Computing Cell successfully organized an engaging and insightful event, “TechBuzz, which featured Rohit Negi, a renowned YouTuber, tech enthusiast, and industry expert.",
    date: "15th December 2023",
  },
  {
    title: "CLOUDSPLORE",
    description:
      "The Cloud Computing Cell has conducted a workshop from 28th to 29th April 2022 titled as “CloudSplore” . The workshop was conducted under the guidance of Dr. Parneet Kaur and Dr. Abhilasha Singh .",
    date: "28th & 29th April 2022",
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
  const words = text.split(" ");
  let characterIndex = 0;

  return (
    <h1 className={styles.heroTitle} aria-label={text}>
      {words.map((word, wordIndex) => {
        const letters = Array.from(word).map((letter) => {
          const index = characterIndex++;

          return (
            <span
              key={`${letter}-${index}`}
              className={styles.titleLetter}
              style={{ animationDelay: `${0.55 + index * 0.035}s` }}
              aria-hidden="true"
            >
              {letter}
            </span>
          );
        });

        if (wordIndex < words.length - 1) {
          characterIndex++;
        }

        return (
          <span
            key={`${word}-${wordIndex}`}
            className={styles.titleWord}
            aria-hidden="true"
          >
            {letters}
          </span>
        );
      })}
    </h1>
  );
}

export default function EventsPage() {
  return (
    <main className={styles.page}>
      <GlobalBackground className={styles.eventsBackground} />
      {/* HERO SECTION */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <AnimatedHeading text="Where Ideas Turn Into Experiences" />

          <p className={styles.heroDescription}>
            Celebrating innovation, learning and collaboration through
            technology.
          </p>
        </div>
      </section>

      {/* FEATURED EVENTS CAROUSEL */}
      <EventsCarousel />

      {/* PAST EVENTS */}
      <section className={styles.contentSection} id="past-events">
        <div className={styles.sectionHeading}>
          <h2>Past Events</h2>
          <span className={styles.headingAccent} />
        </div>

        <div className={styles.pastGrid}>
          {pastEvents.map((event, index) => (
            <article className={styles.pastCard} key={`${event.title}-${index}`}>
              <div className={styles.pastImage}>
                <span className={styles.bannerLabel}>{event.title}</span>
              </div>

              <div className={styles.pastContent}>
                <span className={styles.eventMeta}>[{event.date}]</span>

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