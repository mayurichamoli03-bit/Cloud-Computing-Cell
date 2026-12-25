
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./page.module.css";
import FloatingImage from "../components/FloatingImage";

const missionCards = [
  {
    icon: "✦",
    title: "Innovation",
    description:
      "Exploring emerging cloud-native patterns, AI models, and modern software architectures through hands-on experimentation.",
  },
  {
    icon: "♧",
    title: "Collaboration",
    description:
      "Cross-disciplinary engineering teams uniting developers, cloud architects, security researchers, and product designers.",
  },
  {
    icon: "⬡",
    title: "Learning",
    description:
      "Structured mentorship, peer code reviews, and technical workshops designed to turn curiosity into engineering mastery.",
  },
];

const domains = [
  {
    icon: "☁",
    symbol: "CLOUD / 01",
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
    icon: "◎",
    symbol: "DEVELOPMENT / 02",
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
    icon: "▯",
    symbol: "MOBILE / 03",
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
    icon: "✺",
    symbol: "INTELLIGENCE / 04",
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
    icon: "⬡",
    symbol: "DESIGN / 05",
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
    icon: "</>",
    symbol: "ALGORITHMS / 06",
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
  {
    label: "Total Followers",
    target: 1300,
  },
  {
    label: "Society Members",
    target: 40,
  },
  {
    label: "Events Organized",
    target: 30,
  },
];

export default function HomePage() {
  const pageRef = useRef(null);
  const statsRef = useRef(null);
  const [activeDomain, setActiveDomain] = useState(null);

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

      const revealSection = (element, direction) => {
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
              trigger: element,
              start: "top 78%",
              once: true,
            },
          }
        );
      };

      // HERO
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

      // ABOUT
      revealSection(
        `${q("about")} ${q("sectionContent")}`,
        "right"
      );

      // FACULTY
      revealSection(
        `${q("faculty")} ${q("sectionContent")}`,
        "left"
      );

      // MISSION
      revealSection(
        `${q("mission")} ${q("sectionContent")}`,
        "right"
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

      // DOMAINS
      revealSection(
        `${q("domains")} ${q("sectionContent")}`,
        "left"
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

      // STATISTICS SECTION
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

    const elements = statsRef.current?.querySelectorAll(
      "[data-count]"
    );

    if (!elements?.length) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      elements.forEach((element) => {
        const target = Number(element.dataset.count);

        const counter = { value: 0 };

        if (prefersReducedMotion) {
          element.textContent = `${target.toLocaleString("en-IN")}+`;
          return;
        }

        gsap.to(counter, {
          value: target,
          duration: 2.4,
          ease: "power2.out",
          roundProps: "value",
          onUpdate: () => {
            element.textContent =
              `${Math.round(counter.value).toLocaleString("en-IN")}+`;
          },
          scrollTrigger: {
            trigger: statsRef.current,
            start: "top 85%",
            once: true,
          },
        });
      });
    }, statsRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <main className={styles.page} ref={pageRef}>
      {/* HERO SECTION */}
      <section className={styles.hero} id="home">
        <div className={styles.topBar}>
          <div className={styles.brand}>
            <img
              src="/cloud-computing-cell-logo.png"
              alt="CCC Logo"
              className={styles.logo}
            />

            <div>
              <h2>CLOUD COMPUTING CELL</h2>
              <span>THINK. DEVELOP. DEPLOY.</span>
            </div>
          </div>

          <div className={styles.systemStatus}>
            <span className={styles.statusDot}></span>
            PL-01 // HOME
          </div>
        </div>

        <div className={styles.heroContent}>
          <div className={styles.heroText}>
            <span className={styles.eyebrow}>
              ◉ CLOUD COMPUTING CELL // EST.
            </span>

            <h1>
              THINK. DEVELOP. DEPLOY.
            </h1>

            <p>
              A college technical society advancing cloud architecture,
              artificial intelligence, software engineering, and
              collaborative open-source innovation.
            </p>

            <div className={styles.heroButtons}>
              <a href="#about" className={styles.primaryButton}>
                ◉ &nbsp; Explore Our Society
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

              <div className={styles.cloudOverlay}>
                <span>NET-TOPOLOGY // ACTIVE</span>
                <span>CLOUD NODES</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className={`${styles.section} ${styles.about}`} id="about">
        <div className={styles.sectionContent}>
          <div className={styles.aboutText}>
            <span className={styles.sectionLabel}>01 // OVERVIEW</span>

            <h2>About Cloud Computing Cell</h2>

            <p>
              Cloud Computing Cell is a student-driven engineering
              collective dedicated to bridging academic fundamentals
              with production-grade cloud, AI, and software technologies.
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
          <span className={styles.sectionLabel}>02 // GUIDANCE</span>

          <h2>Our Faculty Coordinator</h2>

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
          <span className={styles.sectionLabel}>
            03 // MISSION & VISION
          </span>

          <h2>A Community of Innovators</h2>

          <p className={styles.sectionDescription}>
            Our vision is to cultivate technically fearless builders who
            learn by architecting real systems and sharing knowledge openly.
          </p>

          <div className={styles.threeColumnGrid}>
            {missionCards.map((card) => (
              <div className={styles.infoCard} key={card.title}>
                <div className={styles.cardIcon}>{card.icon}</div>

                <h3>{card.title}</h3>

                <p>{card.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DOMAINS SECTION */}
      <section className={`${styles.section} ${styles.domains}`}>
        <div className={styles.sectionContent}>
          <span className={styles.sectionLabel}>
            04 // SPECIALIZATIONS
          </span>

          <h2>Explore Our Domains</h2>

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
                    {domain.icon}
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
                <h2 data-count={stat.target}>0+</h2>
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

              <span className={styles.expandedSymbol}>
                {domains[activeDomain].icon}
              </span>

              <span className={styles.expandedVisualLabel}>
                {domains[activeDomain].symbol}
              </span>
            </div>

            <div className={styles.expandedDomainContent}>
              <span className={styles.expandedEyebrow}>
                CLOUD COMPUTING CELL / DOMAIN EXPLORER
              </span>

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
