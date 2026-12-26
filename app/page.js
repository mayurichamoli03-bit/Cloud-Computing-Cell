
"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./page.module.css";
import FloatingImage from "../components/FloatingImage";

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
  const viewWidth = Math.max(280, text.length * 48);

  return (
    <HeadingTag
      className={`${styles.animatedHeading} ${imageReveal ? styles.heroRevealHeading : ""} ${className}`}
      aria-label={text}
    >
      <svg
        className={styles.headingSvg}
        viewBox={`0 0 ${viewWidth} 100`}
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
              height="100"
            >
              <image
                className={styles.heroHeadingImage}
                href="/images/HomeHero.png"
                x="-180"
                y="-18"
                width={viewWidth + 360}
                height="136"
                preserveAspectRatio="xMidYMid slice"
              />
            </pattern>
          )}

          {imageReveal && (
            <mask
              id={`${gradientId}-hero-mask`}
              maskUnits="userSpaceOnUse"
              x="0"
              y="-10"
              width={viewWidth}
              height="120"
            >
              <rect
                className={styles.heroRevealMask}
                x="0"
                y="-10"
                width={viewWidth}
                height="120"
                fill="white"
              />
            </mask>
          )}
        </defs>

        <text
          className={styles.headingText}
          x="2"
          y="76"
          fill="transparent"
          stroke={`url(#${gradientId}-stroke)`}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {text}
        </text>

        {imageReveal && (
          <text
            className={styles.heroImageText}
            x="2"
            y="76"
            fill={`url(#${gradientId}-hero-image)`}
            stroke="rgba(83, 225, 237, 0.72)"
            strokeWidth="0.7"
            mask={`url(#${gradientId}-hero-mask)`}
            aria-hidden="true"
          >
            {text}
          </text>
        )}
      </svg>
    </HeadingTag>
  );
}

/* =========================================
   STAR / CONSTELLATION BACKGROUND
========================================= */

function StarfieldBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let animationFrame = null;
    let stars = [];

    const pointer = {
      x: -1000,
      y: -1000,
      active: false,
    };

    const createStars = () => {
      const count = Math.min(
        150,
        Math.max(55, Math.floor((width * height) / 11000))
      );

      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.35 + 0.35,
        alpha: Math.random() * 0.55 + 0.2,
        speed: Math.random() * 0.18 + 0.04,
        drift: (Math.random() - 0.5) * 0.15,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const resizeCanvas = () => {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = width * pixelRatio;
      canvas.height = height * pixelRatio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      createStars();
      drawFrame(0, true);
    };

    const drawFrame = (time = 0, staticFrame = false) => {
      context.clearRect(0, 0, width, height);

      // Subtle ambient glow behind the constellation.
      const glow = context.createRadialGradient(
        width * 0.55,
        height * 0.4,
        0,
        width * 0.55,
        height * 0.4,
        Math.max(width, height) * 0.75
      );

      glow.addColorStop(0, "rgba(35, 69, 125, 0.10)");
      glow.addColorStop(0.55, "rgba(37, 35, 91, 0.045)");
      glow.addColorStop(1, "rgba(5, 8, 18, 0)");

      context.fillStyle = glow;
      context.fillRect(0, 0, width, height);

      // Move and draw stars.
      stars.forEach((star) => {
        if (!staticFrame && !reducedMotion) {
          star.y -= star.speed;
          star.x += star.drift;

          if (star.y < -5) star.y = height + 5;
          if (star.x < -5) star.x = width + 5;
          if (star.x > width + 5) star.x = -5;
        }

        const twinkle = staticFrame
          ? 1
          : 0.75 + Math.sin(time * 0.001 + star.phase) * 0.25;

        context.beginPath();
        context.arc(
          star.x,
          star.y,
          star.radius,
          0,
          Math.PI * 2
        );

        context.fillStyle = `rgba(194, 218, 255, ${
          star.alpha * twinkle
        })`;

        context.fill();
      });

      // Connect nearby stars.
      for (let i = 0; i < stars.length; i++) {
        for (let j = i + 1; j < stars.length; j++) {
          const first = stars[i];
          const second = stars[j];

          const dx = first.x - second.x;
          const dy = first.y - second.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 125) {
            const opacity = (1 - distance / 125) * 0.19;

            context.beginPath();
            context.moveTo(first.x, first.y);
            context.lineTo(second.x, second.y);

            context.strokeStyle = `rgba(106, 164, 224, ${opacity})`;
            context.lineWidth = 0.65;
            context.stroke();
          }
        }
      }

      // Pointer-responsive constellation connections.
      if (pointer.active) {
        stars.forEach((star) => {
          const dx = star.x - pointer.x;
          const dy = star.y - pointer.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 165) {
            const opacity = (1 - distance / 165) * 0.35;

            context.beginPath();
            context.moveTo(star.x, star.y);
            context.lineTo(pointer.x, pointer.y);
            context.strokeStyle = `rgba(91, 211, 235, ${opacity})`;
            context.lineWidth = 0.8;
            context.stroke();
          }
        });
      }
    };

    const animate = (time) => {
      drawFrame(time);
      animationFrame = window.requestAnimationFrame(animate);
    };

    const handlePointerMove = (event) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    resizeCanvas();

    if (!reducedMotion) {
      animationFrame = window.requestAnimationFrame(animate);
      window.addEventListener("pointermove", handlePointerMove);
      window.addEventListener("pointerleave", handlePointerLeave);
    }

    window.addEventListener("resize", resizeCanvas);

    return () => {
      if (animationFrame) {
        window.cancelAnimationFrame(animationFrame);
      }

      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return (
    <div className={styles.starfield} aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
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
    color: "#54D5ED",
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
  { label: "Total Followers", target: 1300 },
  { label: "Society Members", target: 40 },
  { label: "Events Organized", target: 30 },
];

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

      revealSection(`${q("about")} ${q("sectionContent")}`, "right");
      revealSection(`${q("faculty")} ${q("sectionContent")}`, "left");
      revealSection(`${q("mission")} ${q("sectionContent")}`, "right");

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

      revealSection(`${q("domains")} ${q("sectionContent")}`, "left");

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
      <StarfieldBackground />

      {/* HERO SECTION */}
      <section className={styles.hero} id="home">
        <div className={styles.heroContent}>
          <div className={styles.heroText}>
            <AnimatedHeading level="h1" imageReveal>
              THINK. DEVELOP. DEPLOY.
            </AnimatedHeading>

            <p>
              A college technical society advancing cloud architecture,
              artificial intelligence, software engineering, and
              collaborative open-source innovation.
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
            <AnimatedHeading>
              About Cloud Computing Cell
            </AnimatedHeading>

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
