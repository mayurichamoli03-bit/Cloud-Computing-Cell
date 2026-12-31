
"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./page.module.css";
import FloatingImage from "../components/FloatingImage";
import GlobalBackground from "../components/GlobalBackground";
import RegisterButton from "../components/RegisterButton";

/* =========================================
   ANIMATED SVG HEADING
========================================= */

function AnimatedHeading({
  children,
  className = "",
  level = "h2",
  imageReveal = false,
}) {
  const gradientId = useId().replace(/:/g, "");
  const HeadingTag = level;
  const text = String(children);
  const viewWidth = imageReveal
    ? 520
    : Math.max(280, text.length * 48);

  return (
    <HeadingTag
      className={`${styles.animatedHeading} ${imageReveal ? styles.heroRevealHeading : ""} ${className}`}
      aria-label={text}
    >
      <svg
        className={styles.headingSvg}
        viewBox={`0 0 ${viewWidth} 112`}
        role="img"
        aria-hidden="true"
        style={{ "--heading-natural-width": `${viewWidth}px` }}
      >
        <defs>
          <linearGradient
            id={`${gradientId}-stroke`}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#53e1ed" />
            <stop offset="50%" stopColor="#8c9cff" />
            <stop offset="100%" stopColor="#c29aff" />
          </linearGradient>

          <linearGradient
            id={`${gradientId}-hover`}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#53e1ed" />
            <stop offset="100%" stopColor="#b99aff" />
          </linearGradient>

          {imageReveal && (
            <pattern
              id={`${gradientId}-hero-image`}
              patternUnits="userSpaceOnUse"
              width={viewWidth}
              height="112"
            >
              <image
                href="/images/HomeHero.png"
                x="-180"
                y="-22"
                width={viewWidth + 360}
                height="156"
                preserveAspectRatio="xMidYMid slice"
              />
            </pattern>
          )}
        </defs>

        <text
          className={styles.headingText}
          x="2"
          y="86"
          textLength={imageReveal ? viewWidth - 4 : undefined}
          lengthAdjust={imageReveal ? "spacingAndGlyphs" : undefined}
          fill={
            imageReveal
              ? `url(#${gradientId}-hero-image)`
              : "transparent"
          }
          stroke={
            imageReveal
              ? "rgba(220, 236, 255, 0.82)"
              : `url(#${gradientId}-stroke)`
          }
          strokeWidth={imageReveal ? "0.8" : "1.5"}
          strokeLinecap="round"
          strokeLinejoin="round"
          style={
            imageReveal
              ? { fill: `url(#${gradientId}-hero-image)` }
              : undefined
          }
        >
          {text}
        </text>
      </svg>
    </HeadingTag>
  );
}

/* =========================================
   HOMEPAGE CONTENT
========================================= */

const missionCards = [
  {
    number: "01",
    title: "Innovation",
    description:
      "Exploring emerging cloud-native patterns, AI models, and modern software architectures through hands-on experimentation.",
    color: "#2761c3",
  },
  {
    number: "02",
    title: "Collaboration",
    description:
      "Cross-disciplinary engineering teams uniting developers, cloud architects, security researchers, and product designers.",
    color: "#B9A4FF",
  },
  {
    number: "03",
    title: "Learning",
    description:
      "Structured mentorship, peer code reviews, and technical workshops designed to turn curiosity into engineering mastery.",
    color: "#E9B875",
  },
];

const domains = [
  {
    imageSrc: "/images/cloudcomputing.png",
    title: "Cloud Computing",
    description:
      "Distributed infrastructure, containers, Kubernetes, serverless compute, and multi-cloud architecture.",
    detailedDescription:
      "Discover how modern applications are built, deployed, and scaled using cloud technologies. Explore distributed systems, cloud infrastructure, containerization, and serverless computing while learning to build reliable and scalable digital solutions.",
    technologies: ["AWS", "Azure", "Docker", "Kubernetes", "DevOps"],
    highlights: [
      "Cloud Infrastructure",
      "Containerization",
      "Serverless Architecture",
      "Cloud Deployment",
    ],
    color: "#48d9e9",
  },
  {
    imageSrc: "/images/webdev.png",
    title: "Web Development",
    description:
      "Modern full-stack web applications, scalable APIs, edge rendering, and high-performance interfaces.",
    detailedDescription:
      "Turn creative ideas into interactive digital experiences. Learn to design responsive interfaces, develop powerful frontend applications, build backend services, and connect everything through modern APIs and web technologies.",
    technologies: ["HTML", "CSS", "JavaScript", "React", "Next.js"],
    highlights: [
      "Frontend Development",
      "Backend Development",
      "Full-Stack Applications",
      "API Integration",
    ],
    color: "#8b9cff",
  },
  {
    imageSrc: "/images/appdev.png",
    title: "App Development",
    description:
      "Cross-platform and native mobile experiences engineered with responsive state and cloud sync.",
    detailedDescription:
      "Bring applications to life on mobile devices. Explore mobile-first development, intuitive user experiences, application architecture, and integrations that make everyday digital interactions smarter and more accessible.",
    technologies: ["React Native", "Flutter", "Kotlin", "Swift"],
    highlights: [
      "Android Development",
      "iOS Development",
      "Cross-Platform Apps",
      "Mobile UI Design",
    ],
    color: "#b38cff",
  },
  {
    imageSrc: "/images/aiml.png",
    title: "Artificial Intelligence & ML",
    description:
      "Applied machine learning, neural networks, LLM tooling, and scalable MLOps inference pipelines.",
    detailedDescription:
      "Explore the technologies shaping the future of intelligent systems. Work with machine learning models, neural networks, generative AI, and data-driven solutions to create applications that can learn, adapt, and solve real-world problems.",
    technologies: ["Python", "TensorFlow", "PyTorch", "LLMs", "OpenAI APIs"],
    highlights: [
      "Machine Learning",
      "Deep Learning",
      "Generative AI",
      "Intelligent Applications",
    ],
    color: "#e6a5ff",
  },
  {
    imageSrc: "/images/uiuxdesign.png",
    title: "UI/UX Design",
    description:
      "Design systems, interface prototyping, visual identity, and user-centered product architecture.",
    detailedDescription:
      "Combine creativity with technology to build meaningful digital experiences. Understand user behavior, create intuitive interfaces, experiment with visual systems, and transform ideas into engaging product designs.",
    technologies: ["Figma", "Wireframing", "Prototyping", "Design Systems"],
    highlights: [
      "User Research",
      "Interface Design",
      "Interactive Prototypes",
      "Design Systems",
    ],
    color: "#f4b86a",
  },
  {
    imageSrc: "/images/competitiveprog.png",
    title: "Competitive Programming",
    description:
      "Algorithmic problem solving, data structures, and high-efficiency systems coding.",
    detailedDescription:
      "Strengthen your problem-solving mindset through programming challenges and algorithmic thinking. Learn to analyze complex problems, develop optimized solutions, and improve your coding skills through consistent practice and competition.",
    technologies: ["C++", "Java", "Python", "DSA", "Algorithms"],
    highlights: [
      "Data Structures",
      "Algorithm Design",
      "Problem Solving",
      "Coding Competitions",
    ],
    color: "#75e6b1",
  },
];

const statistics = [
  { label: "Total Followers", target: 1300 },
  { label: "Society Members", target: 40 },
  { label: "Events Organized", target: 30 },
];

function updateCounterRollers(element, value) {
  const target = Number(element.dataset.count);

  element.querySelectorAll("[data-digit-place]").forEach((digitWindow) => {
    const place = Number(digitWindow.dataset.digitPlace);
    const maxPosition = Math.floor(target / place);
    const position = Math.min(value / place, maxPosition);
    const digitTrack = digitWindow.firstElementChild;
    const isVisible = place === 1 || value >= place;

    digitTrack.style.transform = `translateY(-${position % 10}em)`;
    digitWindow.style.visibility = isVisible ? "visible" : "hidden";
    digitWindow.style.width = isVisible ? "1ch" : "0";
  });

  element.querySelectorAll("[data-separator-threshold]").forEach((separator) => {
    const isVisible = value >= Number(separator.dataset.separatorThreshold);

    separator.style.visibility = isVisible ? "visible" : "hidden";
    separator.style.width = isVisible ? "auto" : "0";
  });
}

function RollingCounter({ target }) {
  const formattedTarget = target.toLocaleString("en-IN");
  const digitCount = String(target).length;
  let digitIndex = 0;

  return (
    <h2 data-count={target} aria-label={`${formattedTarget}+`}>
      <span className={styles.counterNumber} aria-hidden="true">
        {Array.from(formattedTarget).map((character, index) => {
          if (character === ",") {
            const threshold = 10 ** (digitCount - digitIndex);

            return (
              <span
                key={`separator-${index}`}
                className={styles.counterSeparator}
                data-separator-threshold={threshold}
                style={{ visibility: "hidden", width: 0 }}
              >
                {character}
              </span>
            );
          }

          const place = 10 ** (digitCount - digitIndex - 1);
          const isUnits = place === 1;
          digitIndex += 1;

          return (
            <span
              key={`digit-${index}`}
              className={styles.counterDigitWindow}
              data-digit-place={place}
              style={
                isUnits
                  ? undefined
                  : { visibility: "hidden", width: 0 }
              }
            >
              <span className={styles.counterDigitTrack}>
                {Array.from({ length: 20 }, (_, row) => (
                  <span className={styles.counterDigitCell} key={row}>
                    {row % 10}
                  </span>
                ))}
              </span>
            </span>
          );
        })}
        <span className={styles.counterSuffix}>+</span>
      </span>
    </h2>
  );
}

export default function HomePage() {
  const pageRef = useRef(null);
  const statsRef = useRef(null);
  const [activeDomain, setActiveDomain] = useState(null);

  // Starfield backdrop and heading animation are independent
  // of the existing section animations.

  // Close the expanded domain panel with Escape.
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setActiveDomain(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Prevent background scrolling when the domain panel is open.
  useEffect(() => {
    if (activeDomain === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [activeDomain]);

  // Homepage entrance animations.
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const q = (className) => `.${styles[className]}`;

      const revealSection = (element, direction, headingSelector) => {
        const heading = headingSelector
          ? pageRef.current?.querySelector(headingSelector)
          : null;

        gsap.fromTo(
          element,
          {
            x: direction === "left" ? -75 : 75,
            opacity: 0,
            filter: "blur(10px)",
          },
          {
            x: 0,
            opacity: 1,
            filter: "blur(0px)",
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: heading || element,
              start: "top 78%",
              once: true,
              onEnter: () => {
                heading?.classList.add(styles.headingInView);
              },
            },
          }
        );
      };

      gsap.fromTo(
        q("heroText"),
        {
          x: -80,
          opacity: 0,
          filter: "blur(10px)",
        },
        {
          x: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 1.2,
          ease: "power3.out",
          delay: 0.2,
        }
      );

      gsap.fromTo(
        q("heroVisual"),
        {
          x: 80,
          opacity: 0,
          filter: "blur(10px)",
        },
        {
          x: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 1.3,
          ease: "power3.out",
          delay: 0.4,
        }
      );

      revealSection(
        `${q("about")} ${q("sectionContent")}`,
        "right",
        `${q("about")} ${q("animatedHeading")}`
      );
      revealSection(
        `${q("faculty")} ${q("sectionContent")}`,
        "left",
        `${q("faculty")} ${q("animatedHeading")}`
      );
      revealSection(
        `${q("mission")} ${q("sectionContent")}`,
        "right",
        `${q("mission")} ${q("animatedHeading")}`
      );

      gsap.fromTo(
        q("infoCard"),
        {
          y: 40,
          opacity: 0,
          filter: "blur(7px)",
        },
        {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: q("threeColumnGrid"),
            start: "top 82%",
            once: true,
          },
        }
      );

      revealSection(
        `${q("domains")} ${q("sectionContent")}`,
        "left",
        `${q("domains")} ${q("animatedHeading")}`
      );

      gsap.fromTo(
        q("domainCard"),
        {
          y: 35,
          opacity: 0,
          filter: "blur(7px)",
        },
        {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.8,
          stagger: 0.13,
          ease: "power3.out",
          scrollTrigger: {
            trigger: q("domainGrid"),
            start: "top 82%",
            once: true,
          },
        }
      );

      revealSection(
        `${q("statistics")} ${q("sectionContent")}`,
        "right"
      );

      gsap.fromTo(
        q("statCard"),
        {
          y: 30,
          opacity: 0,
          filter: "blur(6px)",
        },
        {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.7,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: q("statsGrid"),
            start: "top 85%",
            once: true,
          },
        }
      );
    }, pageRef);

    return () => {
      ctx.revert();
    };
  }, []);

  // Animated statistics counters.
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const elements = statsRef.current?.querySelectorAll("[data-count]");

    if (!elements?.length) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      elements.forEach((element) => updateCounterRollers(element, 0));

      if (prefersReducedMotion) {
        elements.forEach((element) =>
          updateCounterRollers(element, Number(element.dataset.count))
        );
        return;
      }

      const timeline = gsap.timeline({ paused: true });

      elements.forEach((element) => {
        const target = Number(element.dataset.count);
        const counter = { value: 0 };

        timeline.to(counter, {
          value: target,
          duration: 3.2,
          ease: "power2.out",
          onUpdate: () => {
            updateCounterRollers(element, counter.value);
          },
          onComplete: () => {
            updateCounterRollers(element, target);
          },
        }, 0);
      });

      ScrollTrigger.create({
        trigger: statsRef.current,
        start: "top 85%",
        once: true,
        onEnter: () => timeline.play(),
      });
    }, statsRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <main className={styles.page} ref={pageRef}>
      <GlobalBackground />
      {/* HERO SECTION */}
      <section className={styles.hero} id="home">
        <div className={styles.registerButtonPosition}>
          <RegisterButton />
        </div>

        <div className={styles.heroContent}>
          <div className={styles.heroText}>
            <AnimatedHeading level="h1" imageReveal>
              THINK. DEVELOP. DEPLOY.
            </AnimatedHeading>

            <p>
              The Cloud Computing Cell at Ajay Kumar Garg Engineering College, established in February 2016.

It Provides students with exposure to the latest cloud technologies, enhancing their skills for better placement and research opportunities.

It offers a platform for managing and deploying cloud services, helping students stay competitive in the job market. The Cell is coordinated by Mr. Santosh Kumar Mishra from the IT Department, who guide students in their academin and professional development.
            </p>

            <div className={styles.heroButtons}>
              <a href="#about" className={styles.primaryButton}>
                Explore Our Society
              </a>

              <Link href="/events" className={styles.secondaryButton}>
                Explore Events
              </Link>
            </div>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.visualGlow}></div>

            <div className={styles.cloudCard}>
              <img
                src="/images/HomeHero.png"
                alt="A person working on a laptop while sitting on a cloud"
              />

            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className={`${styles.section} ${styles.about}`} id="about">
        <div className={styles.sectionContent}>
          <div className={styles.aboutText}>
            <AnimatedHeading>
              About Cloud Computing Cell
            </AnimatedHeading>

            <p>
              We are a team with vibrant mix of individuals from diverse backgrounds, each bringing unique skills and a shared passion for technology. we collaborate to explore and innovate in the fields of Web Development, Machine Learning, Cloud Computing, and UI/UX Design.We believe in supporting one another, sharing knowledge, and working together on real-world projects With a strong focus on growth and collaboration, we aim to empower every member to reach their full potential in the ever-evolving tech landscape.
            </p>

            <p>
              Through hands-on technical workshops, peer-led research
              pods, hackathons, and industry sessions, members design
              scalable architectures and ship impactful solutions
              together.
            </p>
          </div>

          <FloatingImage
            src="/images/About.png"
            alt="Cloud computing network"
            className={styles.aboutImage}
          />
        </div>
      </section>

      {/* FACULTY COORDINATOR SECTION */}
      <section className={`${styles.section} ${styles.faculty}`}>
        <div className={styles.sectionContent}>
          <AnimatedHeading>Our Faculty Coordinator</AnimatedHeading>

          <div className={styles.facultyCard}>
            <FloatingImage
              src="/images/FacultyCoordinator.png"
              alt="Faculty Coordinator"
              className={styles.facultyImage}
            />

            <div className={styles.facultyDetails}>
              <span className={styles.smallLabel}>
                FACULTY MENTORSHIP
              </span>

              <h3>Mr. Santosh Kumar Mishra</h3>

              <h4>Assistant Professor, IT Dept</h4>

              <p>
                Santosh Mishra, Assistant Professor in IT department,
                having 15 years of teaching and 3 years of industry
                experience as a Java software developer.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION AND VISION SECTION */}
      <section className={`${styles.section} ${styles.mission}`}>
        <div className={styles.sectionContent}>
          <AnimatedHeading>A Community of Innovators</AnimatedHeading>

          <p className={styles.sectionDescription}>
            Our vision is to cultivate technically fearless builders who
            learn by architecting real systems and sharing knowledge openly.
          </p>

          <div className={styles.threeColumnGrid}>
            {missionCards.map((card) => (
              <div
                className={styles.infoCard}
                key={card.title}
                style={{ "--card-accent": card.color }}
              >
                <div className={styles.cardNumber}>{card.number}</div>

                <h3>{card.title}</h3>

                <p>{card.description}</p>

                <div className={styles.cardAccentLine}></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DOMAINS SECTION */}
      <section className={`${styles.section} ${styles.domains}`}>
        <div className={styles.sectionContent}>
          <AnimatedHeading>Explore Our Domains</AnimatedHeading>

          <p className={styles.sectionDescription}>
            Discover the technologies, ideas, and communities driving
            innovation. Click on a domain to explore it further.
          </p>

          <div className={styles.domainGrid}>
            {domains.map((domain, index) => (
              <button
                type="button"
                className={styles.domainCard}
                key={domain.title}
                onClick={() => setActiveDomain(index)}
                style={{ "--domain-color": domain.color }}
                aria-label={`Explore ${domain.title}`}
              >
                <div className={styles.domainCardTop}>
                  <span className={styles.domainIcon}>
                    {domain.imageSrc ? (
                      <img
                        src={domain.imageSrc}
                        alt=""
                        className={styles.domainImage}
                      />
                    ) : null}
                  </span>

                  <span className={styles.domainNumber}>
                    0{index + 1}
                  </span>
                </div>

                <h3>{domain.title}</h3>

                <p>{domain.description}</p>

                <span className={styles.domainExplore}>
                  EXPLORE DOMAIN <span>↗</span>
                </span>
              </button>
            ))}
          </div>

          <div className={styles.joinDomain}>
            <Link href="/team">Join a Domain →</Link>
          </div>
        </div>
      </section>

      {/* STATISTICS SECTION */}
      <section
        className={`${styles.section} ${styles.statistics}`}
        ref={statsRef}
      >
        <div className={styles.sectionContent}>
          <div className={styles.statsGrid}>
            {statistics.map((stat) => (
              <div className={styles.statCard} key={stat.label}>
                <RollingCounter target={stat.target} />
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPANDED DOMAIN OVERLAY */}
      {activeDomain !== null && (
        <div
          className={styles.domainOverlay}
          onClick={() => setActiveDomain(null)}
        >
          <div
            className={styles.expandedDomainCard}
            style={{
              "--domain-color": domains[activeDomain].color,
            }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="expanded-domain-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className={styles.closeDomain}
              onClick={() => setActiveDomain(null)}
              aria-label="Close domain details"
            >
              ×
            </button>

            <div className={styles.expandedDomainVisual}>
              <div className={styles.expandedOrb}></div>
              {domains[activeDomain].imageSrc ? (
                <img
                  src={domains[activeDomain].imageSrc}
                  alt=""
                  className={styles.expandedSymbolImage}
                />
              ) : null}

              <span className={styles.expandedVisualLabel}>
                {domains[activeDomain].symbol}
              </span>
            </div>

            <div className={styles.expandedDomainContent}>

              <h2 id="expanded-domain-title">
                {domains[activeDomain].title}
              </h2>

              <p className={styles.expandedDescription}>
                {domains[activeDomain].detailedDescription}
              </p>

              <div className={styles.expandedHighlights}>
                <h3>WHAT YOU CAN EXPLORE</h3>

                <div className={styles.highlightGrid}>
                  {domains[activeDomain].highlights.map((item) => (
                    <div className={styles.highlightItem} key={item}>
                      <span>✦</span>
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className={styles.expandedTechnologies}>
                <h3>TECHNOLOGIES & TOOLS</h3>

                <div className={styles.technologyTags}>
                  {domains[activeDomain].technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>

              <div className={styles.expandedFooter}>
                <span>THINK. DEVELOP. DEPLOY.</span>

                <button
                  type="button"
                  onClick={() => setActiveDomain(null)}
                >
                  BACK TO DOMAINS <span>↗</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
