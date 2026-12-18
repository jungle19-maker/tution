"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Atom,
  Award,
  BookOpen,
  Calculator,
  Check,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  FlaskConical,
  GraduationCap,
  Heart,
  Languages,
  Lightbulb,
  Loader2,
  MapPin,
  Medal,
  Menu,
  MessageCircle,
  Microscope,
  Monitor,
  Pencil,
  Phone,
  Play,
  Quote,
  Sparkles,
  Star,
  Trophy,
  UserRound,
  X,
} from "lucide-react";
import { studyGuides } from "./guides-content";
import {
  FORMATTED_PHONE,
  GOOGLE_BUSINESS_PROFILE_URL,
  GOOGLE_MAPS_URL,
  INSTITUTE_ADDRESS,
  PHONE_NUMBER,
} from "./site-config";
import {
  achievementPlaceholders,
  faqs,
  personalizedCourses,
  testimonials,
} from "./site-content";

type IconType = typeof BookOpen;

const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About Us" },
  { id: "courses", label: "Courses" },
  { id: "features", label: "Features" },
  { id: "testimonials", label: "Feedback" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
] as const;

const courseContent: {
  icon: IconType;
  title: string;
  range: string;
  detail: string;
  tone: string;
}[] = [
  {
    icon: BookOpen,
    title: "Primary Classes",
    range: "Classes 1st–5th · Primary Tuition",
    detail: "Strong primary school tuition foundations in reading, writing, and core subjects.",
    tone: "peach",
  },
  {
    icon: Pencil,
    title: "Middle Classes",
    range: "Classes 6th–8th · Concept Clarity",
    detail: "Build steady confidence and clarity across subjects as school topics expand.",
    tone: "mint",
  },
  {
    icon: GraduationCap,
    title: "Secondary Classes",
    range: "Classes 9th–10th · Board Readiness",
    detail: "Focused preparation, written revision, and guided practice for crucial school years.",
    tone: "lavender",
  },
  {
    icon: Atom,
    title: "Mathematics Special",
    range: "Concepts · Practice · Confidence",
    detail: "Step-by-step Maths tuition in Daman that removes fear and builds speed.",
    tone: "yellow",
  },
  {
    icon: FlaskConical,
    title: "Science Special",
    range: "Explore · Understand · Apply",
    detail: "Clear conceptual Science tuition connecting textbook ideas to everyday logic.",
    tone: "blue",
  },
];

const featuresList = [
  {
    icon: Heart,
    title: "Personal Attention",
    detail: "Guidance shaped around every student's pace, doubts, and learning needs.",
    tag: "Our Priority",
  },
  {
    icon: Check,
    title: "Weekly Progress Tracking",
    detail: "Short, structured Saturday tests to practice, evaluate, and improve consistently.",
    tag: "Every Saturday",
  },
  {
    icon: Microscope,
    title: "Maths & Science Tuition",
    detail: "Extra focus on building deep, lasting foundations in core Maths and Science topics.",
  },
  {
    icon: Languages,
    title: "English & Hindi Medium",
    detail: "Comfortable medium-specific instruction tailored to each student in Daman.",
  },
  {
    icon: Lightbulb,
    title: "Concept-Based Learning",
    detail: "Understand the logic and why behind every answer—not rote memorization.",
  },
  {
    icon: Sparkles,
    title: "Supportive Coaching Space",
    detail: "A welcoming after-school classroom where asking questions is always encouraged.",
  },
];

const statsList = [
  { value: "1st–10th", label: "Classes Covered" },
  { value: "2 Mediums", label: "English & Hindi" },
  { value: "Every Saturday", label: "Weekly Progress Tests" },
  { value: "7 Days Free", label: "Free Classes for New Students" },
];

const resultsCards = [
  { title: "Student Achievements", icon: Award, tone: 0 },
  { title: "Examination Results", icon: Star, tone: 1 },
  { title: "Student Stories", icon: Quote, tone: 2 },
];

const galleryItems = [
  { label: "Our Classroom", tone: "gallery-gold", icon: BookOpen },
  { label: "Learning in Action", tone: "gallery-blue", icon: Lightbulb },
  { label: "Student Activities", tone: "gallery-pink", icon: Sparkles },
  { label: "Celebrations", tone: "gallery-green", icon: Heart },
  { label: "Practice Sessions", tone: "gallery-orange", icon: Pencil },
  { label: "School Events", tone: "gallery-lilac", icon: GraduationCap },
];

const mediaItems = [
  {
    type: "photo" as const,
    title: "Classroom Environment",
    subtitle: "Photos updating soon",
    icon: BookOpen,
  },
  {
    type: "photo" as const,
    title: "Interactive Teaching Session",
    subtitle: "Photos updating soon",
    icon: GraduationCap,
  },
  {
    type: "video" as const,
    title: "Classroom Concept Demo",
    subtitle: "Video showcase updating soon",
    icon: Play,
  },
  {
    type: "photo" as const,
    title: "Student Activity & Doubt Clearing",
    subtitle: "Photos updating soon",
    icon: Sparkles,
  },
  {
    type: "photo" as const,
    title: "Academic Celebrations",
    subtitle: "Photos updating soon",
    icon: Heart,
  },
];

const competitiveExams = [
  {
    title: "JEE Preparation",
    detail: "Engineering entrance exam pathway",
    eligibility: "Batch & eligibility details to be confirmed",
    icon: Atom,
  },
  {
    title: "NEET Preparation",
    detail: "Medical entrance exam pathway",
    eligibility: "Batch & eligibility details to be confirmed",
    icon: Microscope,
  },
  {
    title: "Other Competitive Exams",
    detail: "Additional foundation & entrance programmes",
    eligibility: "Course schedule details to be confirmed",
    icon: Award,
  },
];

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduced ? 0 : 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: reduced ? 0.01 : 0.42,
        delay: Math.min(delay, 0.16),
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

function buildWhatsAppUrl(message: string) {
  return `https://wa.me/91${PHONE_NUMBER}?text=${encodeURIComponent(message)}`;
}

export default function HomeContent() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const [formOpen, setFormOpen] = useState(false);
  const [selectedInterest, setSelectedInterest] = useState("All subjects");
  const [modalNote, setModalNote] = useState("");

  const [galleryOpen, setGalleryOpen] = useState<{
    title: string;
    subtitle: string;
    tone: string;
    isVideo?: boolean;
    icon: IconType;
  } | null>(null);

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const [modalError, setModalError] = useState("");
  const [modalSubmitting, setModalSubmitting] = useState(false);
  const [modalSuccessUrl, setModalSuccessUrl] = useState("");

  const [freeClassError, setFreeClassError] = useState("");
  const [freeClassSubmitting, setFreeClassSubmitting] = useState(false);
  const [freeClassSuccessUrl, setFreeClassSuccessUrl] = useState("");

  const [feedbackSubmitting, setFeedbackSubmitting] = useState(false);
  const [feedbackSuccessUrl, setFeedbackSuccessUrl] = useState("");

  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    document.documentElement.lang = "en";
  }, []);

  useEffect(() => {
    const updateScrollState = () => {
      setScrolled(window.scrollY > 20);

      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        setActiveSection("contact");
        return;
      }

      const threshold = 150;
      let current: string = navItems[0].id;
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= threshold) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.to(".hero-orbit", {
        rotate: 18,
        y: -14,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.8,
        },
      });
      gsap.to(".hero-sparkle", {
        y: -26,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, heroRef);
    return () => ctx.revert();
  }, [prefersReducedMotion]);

  useEffect(() => {
    const hasOverlay = menuOpen || formOpen || galleryOpen !== null;
    if (!hasOverlay) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setFormOpen(false);
        setGalleryOpen(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen, formOpen, galleryOpen]);

  const openEnquiryModal = (interest = "All subjects", note = "") => {
    setMenuOpen(false);
    setModalError("");
    setModalSuccessUrl("");
    setSelectedInterest(interest);
    setModalNote(note);
    setFormOpen(true);
  };

  const navigateToSection = (id: string) => {
    setMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    }
  };

  const handleEnquirySubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const mobile = String(data.get("mobile") ?? "").replace(/\D/g, "");

    if (mobile.length !== 10) {
      setModalError("Please enter a valid 10-digit mobile number.");
      return;
    }

    setModalError("");
    setModalSubmitting(true);

    const values: Record<string, string> = {
      ...(Object.fromEntries(data.entries()) as Record<string, string>),
      mobile,
    };

    const fields: [string, string][] = [
      ["Student", "student"],
      ["Parent/Guardian", "parent"],
      ["Mobile", "mobile"],
      ["Class", "className"],
      ["Medium", "medium"],
      ["Interest", "subjects"],
      ["Message", "message"],
    ];

    const message = [
      "New Admission Enquiry — RISHI CLASSES Daman",
      ...fields.map(([label, key]) => `${label}: ${values[key] || "—"}`),
    ].join("\n");

    const url = buildWhatsAppUrl(message);
    window.open(url, "_blank", "noopener,noreferrer");
    setModalSuccessUrl(url);
    form.reset();
    window.setTimeout(() => {
      setModalSubmitting(false);
    }, 350);
  };

  const handleFreeClassSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const mobile = String(data.get("mobile") ?? "").replace(/\D/g, "");

    if (mobile.length !== 10) {
      setFreeClassError("Please enter a valid 10-digit parent mobile number.");
      return;
    }

    setFreeClassError("");
    setFreeClassSubmitting(true);

    const values = Object.fromEntries(data.entries()) as Record<string, string>;
    const message = [
      "7 Days FREE Class Registration — RISHI CLASSES Daman",
      `Student: ${values.student || "—"}`,
      `Parent Mobile: ${mobile}`,
      `Class: ${values.className ? `Class ${values.className}` : "—"}`,
      `Preferred Medium: ${values.medium || "—"}`,
    ].join("\n");

    const url = buildWhatsAppUrl(message);
    window.open(url, "_blank", "noopener,noreferrer");
    setFreeClassSuccessUrl(url);
    form.reset();
    window.setTimeout(() => {
      setFreeClassSubmitting(false);
    }, 350);
  };

  const handleFeedbackSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const parent = String(data.get("parent") ?? "").trim();
    const studentClass = String(data.get("className") ?? "").trim();
    const feedback = String(data.get("feedback") ?? "").trim();

    setFeedbackSubmitting(true);
    const message = [
      "Parent Feedback — RISHI CLASSES Daman",
      `Parent Name: ${parent || "—"}`,
      `Student Class: ${studentClass || "—"}`,
      `Feedback: ${feedback || "—"}`,
    ].join("\n");

    const url = buildWhatsAppUrl(message);
    window.open(url, "_blank", "noopener,noreferrer");
    setFeedbackSuccessUrl(url);
    form.reset();
    window.setTimeout(() => {
      setFeedbackSubmitting(false);
    }, 350);
  };

  const modalSubjectOptions = [
    "All subjects",
    "Mathematics",
    "Science",
    "Primary Classes (1st–5th)",
    "Middle Classes (6th–8th)",
    "Secondary Classes (9th–10th)",
    "Mathematics Special",
    "Science Special",
    "JEE Preparation",
    "NEET Preparation",
    "Other Competitive Exams",
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div className="site">
        <header className={`site-header ${scrolled ? "header-scrolled" : ""}`}>
          <div className="header-inner">
            <a
              className="brand-link"
              href="#home"
              aria-label="RISHI CLASSES Daman home"
              onClick={(event) => {
                event.preventDefault();
                navigateToSection("home");
              }}
            >
              <span className="brand-mark">
                <Image
                  className="brand-logo-horizontal"
                  src="/rishi-classes-daman-logo.webp"
                  alt="RISHI CLASSES — Tuition Classes in Daman logo"
                  width={1257}
                  height={492}
                  preload
                />
              </span>
            </a>

            <nav className="main-nav" aria-label="Main navigation">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={activeSection === item.id ? "nav-active" : ""}
                  onClick={(event) => {
                    event.preventDefault();
                    navigateToSection(item.id);
                  }}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="header-actions">
              <button
                type="button"
                className="button button-yellow header-admission"
                onClick={() => openEnquiryModal()}
              >
                <span>7-Day Free Class</span>
                <ArrowRight size={15} />
              </button>
              <button
                type="button"
                className="menu-toggle"
                aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={menuOpen}
                aria-controls="mobile-navigation-drawer"
                onClick={() => setMenuOpen((prev) => !prev)}
              >
                {menuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </header>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              className="mobile-nav-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMenuOpen(false)}
            >
              <motion.nav
                id="mobile-navigation-drawer"
                className="mobile-nav-drawer"
                aria-label="Mobile navigation"
                initial={{ opacity: 0, y: -14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                onClick={(event) => event.stopPropagation()}
              >
                <div className="mobile-nav-links">
                  {navItems.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className={activeSection === item.id ? "nav-active" : ""}
                      onClick={(event) => {
                        event.preventDefault();
                        navigateToSection(item.id);
                      }}
                    >
                      <span>{item.label}</span>
                      <ArrowRight size={15} />
                    </a>
                  ))}
                  <Link href="/guides" onClick={() => setMenuOpen(false)}>
                    <span>Study Guides</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
                <div className="mobile-nav-footer">
                  <button
                    type="button"
                    className="button button-yellow mobile-nav-cta"
                    onClick={() => navigateToSection("free-classes")}
                  >
                    <Sparkles size={16} />
                    7 Days FREE Classes – Join Now!
                  </button>
                  <div className="mobile-nav-quick">
                    <a className="button button-navy" href={`tel:+91${PHONE_NUMBER}`}>
                      <Phone size={15} />
                      Call Now
                    </a>
                    <a
                      className="button button-whatsapp"
                      href={buildWhatsAppUrl(
                        "Hello, I would like to enquire about tuition classes in Daman at RISHI CLASSES."
                      )}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <MessageCircle size={15} />
                      WhatsApp
                    </a>
                  </div>
                </div>
              </motion.nav>
            </motion.div>
          )}
        </AnimatePresence>

        <main>
          <section className="hero" id="home" ref={heroRef}>
            <div className="hero-grain" aria-hidden="true" />
            <div className="hero-inner page-shell">
              <div className="hero-copy">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="eyebrow eyebrow-light"
                >
                  <span className="eyebrow-dot" />
                  Admissions Open · Amaliya, Dabhel, Daman
                </motion.div>

                <motion.a
                  className="trial-hero-badge"
                  href="#free-classes"
                  onClick={(event) => {
                    event.preventDefault();
                    navigateToSection("free-classes");
                  }}
                  initial={{ opacity: 0, scale: 0.95, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.12 }}
                >
                  <span className="trial-badge-icon" aria-hidden="true">
                    <Sparkles size={15} />
                  </span>
                  <span className="trial-badge-copy">
                    <strong>7 Days FREE Classes</strong>
                    <span className="trial-badge-sep">–</span>
                    <span className="trial-badge-cta">Join Now!</span>
                  </span>
                  <ArrowRight size={16} className="trial-badge-arrow" />
                </motion.a>

                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.18 }}
                >
                  Tuition Classes in Daman <span>With RISHI CLASSES</span>
                </motion.h1>

                <motion.p
                  className="hero-description"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.28 }}
                >
                  After-school coaching in Amaliya, Dabhel, Daman for Classes 1st to 10th (English
                  &amp; Hindi Medium), with Maths &amp; Science focus, personal attention, weekly
                  progress tracking, and 7 days of free classes.
                </motion.p>

                <motion.div
                  className="hero-actions"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.38 }}
                >
                  <button
                    type="button"
                    className="button button-yellow"
                    onClick={() => openEnquiryModal()}
                  >
                    Enroll Now
                    <ArrowRight size={17} />
                  </button>
                  <a
                    className="button button-outline-light"
                    href="#courses"
                    onClick={(event) => {
                      event.preventDefault();
                      navigateToSection("courses");
                    }}
                  >
                    Explore Courses
                    <span className="button-play" aria-hidden="true">
                      <ArrowUpRight size={14} />
                    </span>
                  </a>
                </motion.div>

                <motion.div
                  className="hero-social-proof"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.48 }}
                >
                  <span className="proof-icon" aria-hidden="true">
                    <Heart size={15} fill="currentColor" />
                  </span>
                  <span>Learning that feels personal · Trusted by Daman families</span>
                  <span className="proof-stars" role="img" aria-label="Rated 5 out of 5">
                    <Star aria-hidden="true" />
                    <Star aria-hidden="true" />
                    <Star aria-hidden="true" />
                    <Star aria-hidden="true" />
                    <Star aria-hidden="true" />
                  </span>
                </motion.div>
              </div>

              <motion.div
                className="hero-art"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="hero-orbit" aria-hidden="true" />
                <div className="hero-sparkle sparkle-one" aria-hidden="true">
                  <Sparkles size={20} />
                </div>
                <div className="hero-sparkle sparkle-two" aria-hidden="true">
                  <Star size={14} fill="currentColor" />
                </div>

                <div className="hero-emblem-card">
                  <Image
                    src="/rishi-classes-daman-emblem.webp"
                    alt="RISHI CLASSES Daman emblem featuring Pi and R symbol for Maths and Science coaching"
                    width={768}
                    height={768}
                    preload
                    className="hero-emblem-img"
                  />
                </div>

                <div className="hero-floating-chip chip-top">
                  <span className="chip-icon">
                    <GraduationCap size={16} />
                  </span>
                  <div>
                    <strong>Classes 1st–10th</strong>
                    <small>English &amp; Hindi Medium</small>
                  </div>
                </div>

                <div className="hero-floating-chip chip-bottom-left">
                  <span className="chip-icon">
                    <Atom size={16} />
                  </span>
                  <div>
                    <strong>Maths &amp; Science</strong>
                    <small>Strong Foundation Focus</small>
                  </div>
                </div>

                <div className="hero-floating-chip chip-bottom-right">
                  <span className="chip-icon">
                    <CheckCircle2 size={16} />
                  </span>
                  <div>
                    <strong>Every Saturday</strong>
                    <small>Weekly Progress Tests</small>
                  </div>
                </div>
              </motion.div>
            </div>

            <a
              href="#about"
              className="scroll-hint"
              aria-label="Scroll down to learn more"
              onClick={(event) => {
                event.preventDefault();
                navigateToSection("about");
              }}
            >
              <span aria-hidden="true">
                <ArrowDown size={15} />
              </span>
              Scroll to explore
            </a>
            <div className="hero-bottom-wave" aria-hidden="true" />
          </section>

          <section className="intro-strip" aria-label="Institute highlights">
            <div className="page-shell intro-inner">
              <span>
                <GraduationCap aria-hidden="true" />
                Class 1 to 10 Tuition
              </span>
              <i aria-hidden="true" />
              <span>
                <Languages aria-hidden="true" />
                English &amp; Hindi Medium
              </span>
              <i aria-hidden="true" />
              <span>
                <Microscope aria-hidden="true" />
                Maths &amp; Science Focus
              </span>
              <i aria-hidden="true" />
              <span>
                <Check aria-hidden="true" />
                Weekly Saturday Tests
              </span>
            </div>
          </section>

          <section className="section about-section" id="about">
            <div className="page-shell about-grid">
              <Reveal className="about-visual">
                <div className="about-art">
                  <div className="about-art-circle">
                    <BookOpen size={104} strokeWidth={1.3} aria-hidden="true" />
                  </div>
                  <div className="about-sticker sticker-yellow">
                    <Star size={16} fill="currentColor" aria-hidden="true" />
                    Learn &amp; Grow
                  </div>
                  <div className="about-sticker sticker-white">
                    <Quote size={16} aria-hidden="true" />
                    Stay Curious
                  </div>
                  <div className="art-doodle doodle-plus" aria-hidden="true">
                    +
                  </div>
                  <div className="art-doodle doodle-dot" aria-hidden="true" />
                </div>
              </Reveal>

              <Reveal className="about-copy" delay={0.08}>
                <p className="eyebrow">
                  <span className="eyebrow-dot" />
                  About Us · Amaliya, Dabhel, Daman
                </p>
                <h2>Good learning starts with the right foundation.</h2>
                <p className="section-description">
                  At RISHI CLASSES, we offer thoughtful after-school coaching in Daman that makes
                  learning clear, encouraging, and meaningful. Every student in Classes 1st to 10th
                  receives personal attention to ask questions freely, understand core concepts, and
                  grow steadily with weekly student progress tracking.
                </p>
                <ul className="check-list">
                  {[
                    "Structured Class 1 to 10 tuition in Daman",
                    "English & Hindi Medium tuition support",
                    "Concept-based learning rather than rote memorization",
                    "Individual attention & steady progress tracking",
                    "Strong foundations in Maths and Science",
                  ].map((point) => (
                    <li key={point}>
                      <span aria-hidden="true">
                        <Check size={14} />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
                <a
                  href="#features"
                  className="text-link"
                  onClick={(event) => {
                    event.preventDefault();
                    navigateToSection("features");
                  }}
                >
                  Discover what makes us different
                  <ArrowRight size={17} />
                </a>
              </Reveal>
            </div>
          </section>

          <section className="section courses-section" id="courses">
            <div className="page-shell">
              <Reveal className="section-heading">
                <p className="eyebrow">
                  <span className="eyebrow-dot" />
                  Learning Pathways
                </p>
                <h2>The right coaching support for every step.</h2>
                <p className="section-description">
                  Focused classroom tuition in Daman that meets students at their level—from
                  primary school tuition to Class 10 board readiness—and helps them move forward
                  with confidence.
                </p>
              </Reveal>

              <div className="course-grid">
                {courseContent.map((course, index) => {
                  const Icon = course.icon;
                  const interestLabel =
                    course.title === "Primary Classes"
                      ? "Primary Classes (1st–5th)"
                      : course.title === "Middle Classes"
                      ? "Middle Classes (6th–8th)"
                      : course.title === "Secondary Classes"
                      ? "Secondary Classes (9th–10th)"
                      : course.title;

                  return (
                    <Reveal key={course.title} delay={index * 0.06} className="course-grid-item">
                      <article
                        className="course-card"
                        style={{ "--card-tone": `var(--${course.tone})` } as React.CSSProperties}
                      >
                        <div className="course-illustration">
                          <Icon size={32} strokeWidth={1.7} aria-hidden="true" />
                          <span className="course-spark" aria-hidden="true">
                            ✦
                          </span>
                        </div>
                        <p className="course-range">{course.range}</p>
                        <h3>{course.title}</h3>
                        <p className="course-detail">{course.detail}</p>
                        <button
                          type="button"
                          className="course-link"
                          onClick={() =>
                            openEnquiryModal(
                              interestLabel,
                              `I would like to know more about ${course.title} at RISHI CLASSES Daman.`
                            )
                          }
                        >
                          Learn more
                          <ArrowRight size={15} />
                        </button>
                      </article>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </section>

          <section className="section features-section" id="features">
            <div className="page-shell">
              <Reveal className="section-heading section-heading-light">
                <p className="eyebrow eyebrow-light">
                  <span className="eyebrow-dot" />
                  The RISHI Difference
                </p>
                <h2>Small things that make a big difference.</h2>
                <p className="section-description">
                  A caring, consistent coaching approach helps students in Daman feel confident
                  inside and outside the school classroom.
                </p>
              </Reveal>

              <div className="feature-grid">
                {featuresList.map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <Reveal key={feature.title} delay={index * 0.05}>
                      <article
                        className={`feature-card ${feature.tag ? "feature-highlight" : ""}`}
                      >
                        <div className="feature-icon" aria-hidden="true">
                          <Icon size={22} />
                        </div>
                        <div className="feature-body">
                          <div className="feature-title-row">
                            <h3>{feature.title}</h3>
                            {feature.tag && <span className="feature-tag">{feature.tag}</span>}
                          </div>
                          <p>{feature.detail}</p>
                        </div>
                      </article>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </section>

          <section className="stats-section" aria-label="Key academic highlights">
            <div className="page-shell stats-grid">
              {statsList.map((stat, index) => (
                <Reveal key={stat.label} delay={index * 0.06}>
                  <div className="stat-item">
                    <span className="stat-number">{stat.value}</span>
                    <span className="stat-label">{stat.label}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          <section className="section results-section" id="results">
            <div className="page-shell">
              <Reveal className="section-heading">
                <p className="eyebrow">
                  <span className="eyebrow-dot" />
                  Progress Worth Celebrating
                </p>
                <h2>Every student&apos;s growth matters.</h2>
                <p className="section-description">
                  Success looks different for every learner. Verified student achievements and
                  examination milestones will be celebrated here as results are published.
                </p>
              </Reveal>

              <div className="results-grid">
                {resultsCards.map((card, index) => {
                  const Icon = card.icon;
                  return (
                    <Reveal key={card.title} delay={index * 0.07}>
                      <article className="result-card">
                        <div className={`result-art result-art-${card.tone}`}>
                          <span className="result-art-icon" aria-hidden="true">
                            <Icon />
                          </span>
                          <span className="result-placeholder-copy">
                            Verified milestones updating soon
                          </span>
                        </div>
                        <div className="result-card-copy">
                          <span className="placeholder-label">
                            <Sparkles size={13} aria-hidden="true" />
                            Upcoming Showcase
                          </span>
                          <h3>{card.title}</h3>
                        </div>
                      </article>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </section>

          <section className="section feedback-section" id="testimonials">
            <div className="page-shell">
              <Reveal className="section-heading">
                <p className="eyebrow">
                  <span className="eyebrow-dot" />
                  Parent Testimonials
                </p>
                <h2>Parent Feedback</h2>
                <p className="section-description">
                  Read what parents across Amaliya, Dabhel, and Daman share about our concept
                  clarity, personal attention, and regular weekly progress updates.
                </p>
              </Reveal>

              <div className="testimonial-grid">
                {testimonials.map((item, index) => (
                  <Reveal key={item.parent} delay={index * 0.07}>
                    <article className="testimonial-card">
                      <div className="testimonial-top">
                        <div className="testimonial-stars" role="img" aria-label="5 out of 5 stars">
                          <Star aria-hidden="true" />
                          <Star aria-hidden="true" />
                          <Star aria-hidden="true" />
                          <Star aria-hidden="true" />
                          <Star aria-hidden="true" />
                        </div>
                        <span className="testimonial-badge">Verified Parent</span>
                      </div>
                      <Quote className="testimonial-quote" aria-hidden="true" />
                      <blockquote className="hindi-content">{item.feedback}</blockquote>
                      <div className="testimonial-person">
                        <span className="testimonial-avatar" aria-hidden="true">
                          <UserRound size={20} />
                        </span>
                        <div>
                          <strong className="hindi-content">{item.parent}</strong>
                          <small>
                            {item.studentClass} · {item.medium}
                          </small>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>

              <Reveal className="feedback-form-wrap" delay={0.1}>
                <div className="feedback-form-intro">
                  <p className="eyebrow eyebrow-light">
                    <span className="eyebrow-dot" />
                    Share Your Experience
                  </p>
                  <h3>Submit Parent Feedback</h3>
                  <p>
                    Are you a parent at RISHI CLASSES? Share your experience directly with us via
                    WhatsApp or leave a genuine Google review.
                  </p>
                </div>

                <form className="feedback-form" onSubmit={handleFeedbackSubmit}>
                  <label>
                    Parent Name
                    <input name="parent" required placeholder="Enter parent name" />
                  </label>
                  <label>
                    Student Class
                    <input name="className" placeholder="e.g. Class 8 (English Medium)" />
                  </label>
                  <label className="feedback-textarea-label">
                    Your Feedback
                    <textarea
                      name="feedback"
                      required
                      rows={3}
                      placeholder="Write your feedback about teaching, tests, or student progress..."
                    />
                  </label>
                  <div className="feedback-form-actions">
                    <button
                      className="button button-whatsapp"
                      type="submit"
                      disabled={feedbackSubmitting}
                    >
                      {feedbackSubmitting ? (
                        <Loader2 size={16} className="spin" />
                      ) : (
                        <MessageCircle size={16} />
                      )}
                      {feedbackSubmitting ? "Opening WhatsApp..." : "Send Feedback on WhatsApp"}
                    </button>
                    {feedbackSuccessUrl && (
                      <p className="form-success form-success-light" role="status">
                        <CheckCircle2 size={15} />
                        WhatsApp is ready.{" "}
                        <a href={feedbackSuccessUrl} target="_blank" rel="noreferrer">
                          Click here if it didn&apos;t open
                        </a>
                      </p>
                    )}
                  </div>
                </form>
              </Reveal>
            </div>
          </section>

          <section className="trial-section free-trial-section" id="free-classes">
            <div className="page-shell free-trial-grid">
              <Reveal className="free-trial-copy">
                <span className="trial-eyebrow">
                  <Sparkles size={16} />
                  Special Welcome Offer
                </span>
                <h2>Build a Better Learning Journey</h2>
                <div className="free-trial-highlight">
                  7 Days FREE Classes – Join Now!
                </div>
                <p>
                  Let your child experience our classroom environment, teaching clarity, and personal
                  guidance for a full week before making an admission decision in Daman.
                </p>
                <div className="free-trial-points">
                  <span>
                    <Check size={15} />
                    Classes 1st–10th
                  </span>
                  <span>
                    <Check size={15} />
                    English &amp; Hindi Medium
                  </span>
                  <span>
                    <Check size={15} />
                    Direct WhatsApp Registration
                  </span>
                </div>
              </Reveal>

              <Reveal className="free-trial-form-card" delay={0.08}>
                <div className="trial-form-header">
                  <h3>Book Your 7-Day Free Class</h3>
                  <p>Fill in quick details to confirm your slot on WhatsApp.</p>
                </div>

                <form onSubmit={handleFreeClassSubmit}>
                  <label>
                    Student Name
                    <input
                      name="student"
                      required
                      placeholder="Enter student full name"
                      autoComplete="name"
                    />
                  </label>
                  <label>
                    Parent Mobile Number
                    <input
                      name="mobile"
                      required
                      type="tel"
                      inputMode="tel"
                      maxLength={16}
                      placeholder="10-digit mobile number"
                    />
                  </label>
                  <div className="form-row">
                    <label>
                      Select Class
                      <select name="className" required defaultValue="">
                        <option value="" disabled>
                          Choose class
                        </option>
                        {Array.from({ length: 10 }, (_, i) => (
                          <option key={i + 1} value={`${i + 1}`}>
                            {`Class ${i + 1}`}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label>
                      Preferred Medium
                      <select name="medium" required defaultValue="">
                        <option value="" disabled>
                          Choose medium
                        </option>
                        <option value="English Medium">English Medium</option>
                        <option value="Hindi Medium">Hindi Medium</option>
                      </select>
                    </label>
                  </div>

                  {freeClassError && (
                    <p className="form-error" role="alert">
                      {freeClassError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="button button-navy trial-submit-btn"
                    disabled={freeClassSubmitting}
                  >
                    {freeClassSubmitting ? (
                      <Loader2 size={16} className="spin" />
                    ) : (
                      <MessageCircle size={16} />
                    )}
                    {freeClassSubmitting ? "Preparing WhatsApp..." : "Register for Free Class"}
                    {!freeClassSubmitting && <ArrowRight size={15} />}
                  </button>

                  {freeClassSuccessUrl && (
                    <p className="form-success" role="status">
                      <CheckCircle2 size={15} />
                      Free class enquiry ready!{" "}
                      <a href={freeClassSuccessUrl} target="_blank" rel="noreferrer">
                        Open WhatsApp now
                      </a>
                    </p>
                  )}
                </form>
              </Reveal>
            </div>
          </section>

          <section className="section competitive-section" id="competitive-exams">
            <div className="page-shell">
              <Reveal className="section-heading">
                <p className="eyebrow">
                  <span className="eyebrow-dot" />
                  Higher Education
                </p>
                <h2>Competitive Exam Preparation</h2>
                <p className="section-description">
                  Future entrance pathways below are clearly marked while batch timings and
                  availability are finalized by the institute.
                </p>
              </Reveal>

              <div className="competitive-grid">
                {competitiveExams.map((exam, index) => {
                  const Icon = exam.icon;
                  return (
                    <Reveal key={exam.title} delay={index * 0.06}>
                      <article className="competitive-card">
                        <span className="competitive-status">Confirmation pending</span>
                        <div className="competitive-icon" aria-hidden="true">
                          <Icon size={24} />
                        </div>
                        <h3>{exam.title}</h3>
                        <p>{exam.detail}</p>
                        <small>{exam.eligibility}</small>
                        <button
                          type="button"
                          className="course-link"
                          onClick={() =>
                            openEnquiryModal(
                              exam.title,
                              `Please share upcoming batch & eligibility updates for ${exam.title}.`
                            )
                          }
                        >
                          Enquire for details
                          <ArrowRight size={15} />
                        </button>
                      </article>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </section>

          <section className="section personalized-section" id="personalized-courses">
            <div className="page-shell">
              <Reveal className="section-heading">
                <p className="eyebrow">
                  <span className="eyebrow-dot" />
                  Personalized Courses
                </p>
                <h2>Special Courses for New Skills</h2>
                <p className="section-description">
                  Practical skill-building programs alongside regular school academics in Daman to
                  help students speak better, compute faster, and master essential computer tools.
                </p>
              </Reveal>

              <div className="personalized-grid">
                {personalizedCourses.map((course, index) => (
                  <Reveal key={course.slug} delay={index * 0.07}>
                    <article className="personalized-card">
                      <div className={`personalized-icon personalized-icon-${index}`}>
                        {index === 0 ? (
                          <MessageCircle size={24} />
                        ) : index === 1 ? (
                          <Monitor size={24} />
                        ) : (
                          <Calculator size={24} />
                        )}
                      </div>
                      <h3>{course.title}</h3>
                      <p>{course.tagline}</p>
                      <ul>
                        {course.highlights.map((point) => (
                          <li key={point}>
                            <Check aria-hidden="true" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                      <Link className="course-link" href={`/courses/${course.slug}`}>
                        View course details
                        <ArrowRight size={15} />
                      </Link>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section className="section gallery-section" id="gallery">
            <div className="page-shell">
              <Reveal className="section-heading gallery-heading">
                <div>
                  <p className="eyebrow">
                    <span className="eyebrow-dot" />
                    A Glimpse Inside
                  </p>
                  <h2>Learning, together.</h2>
                </div>
                <p className="section-description">
                  A look at the moments, student activities, and classroom atmosphere that make
                  learning enjoyable in Dabhel, Daman.
                </p>
              </Reveal>

              <div className="gallery-grid">
                {galleryItems.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <Reveal key={item.label} delay={index * 0.04}>
                      <button
                        type="button"
                        className={`gallery-tile ${item.tone}`}
                        onClick={() =>
                          setGalleryOpen({
                            title: item.label,
                            subtitle:
                              "Verified classroom photos are being curated and will be uploaded soon. Visit our center or book a 7-day free class to experience it in person.",
                            tone: item.tone,
                            icon: Icon,
                          })
                        }
                      >
                        <span className="gallery-decor" aria-hidden="true">
                          <Icon />
                        </span>
                        <span className="gallery-tile-label">
                          {item.label}
                          <span>Preview updating soon</span>
                        </span>
                        <span className="gallery-plus" aria-hidden="true">
                          +
                        </span>
                      </button>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </section>

          <section className="section media-section" id="multimedia">
            <div className="page-shell">
              <Reveal className="section-heading media-heading">
                <div>
                  <p className="eyebrow">
                    <span className="eyebrow-dot" />
                    Life at RISHI
                  </p>
                  <h2>Class Photos &amp; Learning Videos</h2>
                </div>
                <p className="section-description">
                  Verified classroom photography and concept demo videos will be showcased here as
                  new media is published.
                </p>
              </Reveal>

              <div className="media-bento-grid">
                {mediaItems.map((item, index) => {
                  const Icon = item.icon;
                  const isVideo = item.type === "video";
                  return (
                    <Reveal
                      key={item.title}
                      delay={index * 0.05}
                      className={`media-bento-item media-bento-${index}`}
                    >
                      <button
                        type="button"
                        className={`media-tile media-tile-${index}`}
                        onClick={() =>
                          setGalleryOpen({
                            title: item.title,
                            subtitle: isVideo
                              ? "Classroom demo videos will be added soon. Join our 7-day free class to attend a live session!"
                              : "Verified classroom photos will appear here soon. Contact us on WhatsApp to visit the institute.",
                            tone: isVideo ? "gallery-blue" : "gallery-gold",
                            isVideo,
                            icon: Icon,
                          })
                        }
                      >
                        <span className="media-placeholder-icon" aria-hidden="true">
                          <Icon />
                        </span>
                        <strong>{item.title}</strong>
                        <small>{item.subtitle}</small>
                        {isVideo && (
                          <span className="media-play" aria-hidden="true">
                            <Play fill="currentColor" size={22} />
                          </span>
                        )}
                      </button>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </section>

          <section className="section achievers-section" id="achievers">
            <div className="page-shell">
              <Reveal className="section-heading section-heading-light">
                <p className="eyebrow eyebrow-light">
                  <span className="eyebrow-dot" />
                  Our Achievers
                </p>
                <h2>Celebrating Student Progress</h2>
                <p className="section-description">
                  This showcase is prepared for verified student names, marks, and certificates as
                  school and board results are announced.
                </p>
              </Reveal>

              <div className="achiever-grid">
                {achievementPlaceholders.map((student, index) => (
                  <Reveal key={student.rank} delay={index * 0.07}>
                    <article className="achiever-card">
                      <div className="rank-ribbon">
                        <Trophy aria-hidden="true" />
                        Milestone {student.rank}
                      </div>
                      <div className="achiever-avatar" aria-hidden="true">
                        <UserRound />
                        <span className="celebration-stars">✦ · ✦</span>
                      </div>
                      <h3>{student.name}</h3>
                      <p>{student.detail}</p>
                      <div className="achievement-result">
                        <Medal aria-hidden="true" />
                        <span>{student.result}</span>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section className="section guides-preview-section" id="study-guides">
            <div className="page-shell">
              <Reveal className="section-heading gallery-heading">
                <div>
                  <p className="eyebrow">
                    <span className="eyebrow-dot" />
                    Parent &amp; Student Resources
                  </p>
                  <h2>Helpful Study Guides for Daman Families</h2>
                </div>
                <Link className="text-link" href="/guides">
                  View all study guides
                  <ArrowRight size={17} />
                </Link>
              </Reveal>

              <div className="guides-preview-grid">
                {studyGuides.slice(0, 3).map((guide, index) => (
                  <Reveal key={guide.slug} delay={index * 0.06}>
                    <article className="guide-preview-card">
                      <div className="guide-card-meta">
                        <span className="guide-category">{guide.category}</span>
                        <span>{guide.readTime}</span>
                      </div>
                      <h3>{guide.title}</h3>
                      <p>{guide.excerpt}</p>
                      <Link className="course-link" href={`/guides/${guide.slug}`}>
                        Read guide
                        <ArrowRight size={15} />
                      </Link>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section className="trial-section trial-banner-section">
            <div className="page-shell trial-inner">
              <div className="trial-spark trial-spark-a" aria-hidden="true">
                ✳
              </div>
              <div className="trial-spark trial-spark-b" aria-hidden="true">
                ✦
              </div>
              <div className="trial-copy">
                <span className="trial-eyebrow">
                  <Sparkles size={16} />
                  A Little Extra Welcome
                </span>
                <h2>7 Days FREE Classes – Join Now!</h2>
                <p>
                  Come meet our teachers in Amaliya, Dabhel, explore our teaching style, and find
                  the right learning fit for your child.
                </p>
              </div>
              <button
                type="button"
                className="button button-navy"
                onClick={() => navigateToSection("free-classes")}
              >
                Claim Free Class
                <ArrowRight size={17} />
              </button>
            </div>
          </section>

          <section className="section faq-section" id="faq">
            <div className="page-shell faq-grid">
              <Reveal className="faq-heading">
                <p className="eyebrow">
                  <span className="eyebrow-dot" />
                  FAQ
                </p>
                <h2>Frequently Asked Questions</h2>
                <p className="section-description">
                  Find quick answers in Hindi to common parent and student questions about classes,
                  mediums, weekly tests, and our 7 days of free classes in Daman.
                </p>
                <button
                  type="button"
                  className="button button-navy"
                  onClick={() => openEnquiryModal()}
                >
                  <MessageCircle size={16} />
                  Ask a Question
                </button>
              </Reveal>

              <Reveal className="faq-list" delay={0.08}>
                {faqs.map((faq, index) => {
                  const isOpen = openFaqIndex === index;
                  const panelId = `faq-panel-${faq.id}`;
                  const buttonId = `faq-button-${faq.id}`;
                  return (
                    <div
                      key={faq.id}
                      className={`faq-item ${isOpen ? "faq-item-open" : ""}`}
                    >
                      <button
                        type="button"
                        id={buttonId}
                        className="faq-trigger"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                      >
                        <span className="faq-question-wrap">
                          <span className="faq-index">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <strong className="faq-hi hindi-content">{faq.question}</strong>
                        </span>
                        <span className="faq-chevron" aria-hidden="true">
                          <ChevronDown size={18} />
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={panelId}
                            role="region"
                            aria-labelledby={buttonId}
                            className="faq-panel"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                          >
                            <div className="faq-answer-inner hindi-content">
                              <p>{faq.answer}</p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </Reveal>
            </div>
          </section>

          <section className="section contact-section" id="contact">
            <div className="page-shell contact-grid">
              <Reveal className="contact-copy">
                <p className="eyebrow">
                  <span className="eyebrow-dot" />
                  Come Say Hello
                </p>
                <h2>Let&apos;s talk about their next step.</h2>
                <p className="section-description">
                  Looking for tuition classes in Daman? Visit our center in Amaliya, Dabhel or reach
                  out for batches, subjects, and our 7 days of free classes.
                </p>

                <div className="contact-details">
                  <a href={`tel:+91${PHONE_NUMBER}`}>
                    <span aria-hidden="true">
                      <Phone size={19} />
                    </span>
                    <div>
                      <small>Call Us</small>
                      <strong>{FORMATTED_PHONE}</strong>
                    </div>
                  </a>
                  <div className="contact-address">
                    <span aria-hidden="true">
                      <MapPin size={19} />
                    </span>
                    <div>
                      <small>Visit Our Institute</small>
                      <strong>{INSTITUTE_ADDRESS}</strong>
                    </div>
                  </div>
                </div>

                <div className="contact-buttons">
                  <a className="button button-navy" href={`tel:+91${PHONE_NUMBER}`}>
                    <Phone size={16} />
                    Call Now
                  </a>
                  <a
                    className="button button-whatsapp"
                    href={buildWhatsAppUrl(
                      "Hello, I would like to enquire about tuition classes in Daman at RISHI CLASSES."
                    )}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle size={17} />
                    WhatsApp Us
                  </a>
                  <a
                    className="button button-outline-dark"
                    href={GOOGLE_BUSINESS_PROFILE_URL}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MapPin size={16} />
                    Google Profile &amp; Reviews
                  </a>
                </div>
              </Reveal>

              <Reveal className="map-placeholder" delay={0.1}>
                <div className="map-paper">
                  <div className="map-road road-one" />
                  <div className="map-road road-two" />
                  <div className="map-road road-three" />
                  <div className="map-block block-one" />
                  <div className="map-block block-two" />
                  <div className="map-block block-three" />
                  <div className="map-pin" aria-hidden="true">
                    <MapPin size={24} fill="currentColor" />
                  </div>
                  <div className="map-card">
                    <span className="map-card-icon" aria-hidden="true">
                      <MapPin size={17} />
                    </span>
                    <div>
                      <strong>RISHI CLASSES</strong>
                      <small>{INSTITUTE_ADDRESS}</small>
                    </div>
                  </div>
                  <div className="map-bottom-bar">
                    <span className="map-caption">Stylized Location Map · Amaliya, Dabhel, Daman</span>
                    <a
                      className="map-directions-link"
                      href={GOOGLE_MAPS_URL}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Open in Maps
                      <ExternalLink size={12} />
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>
        </main>

        <footer className="site-footer">
          <div className="page-shell">
            <div className="footer-main">
              <div className="footer-brand">
                <a
                  href="#home"
                  className="brand-link footer-logo-card"
                  aria-label="RISHI CLASSES top"
                  onClick={(event) => {
                    event.preventDefault();
                    navigateToSection("home");
                  }}
                >
                  <Image
                    className="brand-logo-stacked"
                    src="/rishi-classes-daman-stacked-logo.webp"
                    alt="RISHI CLASSES Amaliya Dabhel Daman official logo"
                    width={768}
                    height={768}
                  />
                </a>
                <p>Better Learning, Brighter Future</p>
                <span>
                  Trusted tuition classes in Amaliya, Dabhel, Daman helping students in Classes 1st
                  to 10th grow with strong concepts and personal attention.
                </span>
              </div>

              <div className="footer-links">
                <h3>Quick Links</h3>
                <div>
                  <a
                    href="#home"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToSection("home");
                    }}
                  >
                    Home
                  </a>
                  <a
                    href="#about"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToSection("about");
                    }}
                  >
                    About Us
                  </a>
                  <a
                    href="#courses"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToSection("courses");
                    }}
                  >
                    Courses
                  </a>
                  <a
                    href="#features"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToSection("features");
                    }}
                  >
                    Features
                  </a>
                  <a
                    href="#testimonials"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToSection("testimonials");
                    }}
                  >
                    Parent Feedback
                  </a>
                  <a
                    href="#free-classes"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToSection("free-classes");
                    }}
                  >
                    7-Day Free Class
                  </a>
                  <Link href="/guides">Study Guides</Link>
                  <a
                    href="#faq"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToSection("faq");
                    }}
                  >
                    FAQ
                  </a>
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToSection("contact");
                    }}
                  >
                    Contact Us
                  </a>
                </div>
              </div>

              <div className="footer-contact">
                <h3>Contact</h3>
                <a href={`tel:+91${PHONE_NUMBER}`}>{FORMATTED_PHONE}</a>
                <span>{INSTITUTE_ADDRESS}</span>
                <a
                  className="footer-wa"
                  href={buildWhatsAppUrl(
                    "Hello, I would like to connect with RISHI CLASSES in Daman."
                  )}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle size={15} />
                  Enquire on WhatsApp
                </a>
                <a
                  className="footer-maps-link"
                  href={GOOGLE_BUSINESS_PROFILE_URL}
                  target="_blank"
                  rel="noreferrer"
                >
                  <ExternalLink size={14} />
                  Find &amp; Review Us on Google
                </a>
              </div>
            </div>

            <div className="footer-bottom">
              <span>© 2026 RISHI CLASSES, Daman. All rights reserved.</span>
              <span>Classes 1st–10th · English &amp; Hindi Medium</span>
            </div>
          </div>
        </footer>

        <div className="floating-actions" aria-label="Quick contact actions">
          <a className="floating-call" href={`tel:+91${PHONE_NUMBER}`} aria-label="Call RISHI CLASSES">
            <Phone size={20} />
            <span className="floating-tooltip">Call Now</span>
          </a>
          <a
            className="floating-whatsapp"
            href={buildWhatsAppUrl(
              "Hello, I would like to know about admission and the 7-day free class at RISHI CLASSES."
            )}
            target="_blank"
            rel="noreferrer"
            aria-label="Enquire on WhatsApp"
          >
            <MessageCircle size={21} />
            <span className="floating-tooltip">WhatsApp Enquiry</span>
          </a>
        </div>

        <AnimatePresence>
          {formOpen && (
            <motion.div
              className="modal-backdrop"
              role="presentation"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onMouseDown={(event) => {
                if (event.target === event.currentTarget) setFormOpen(false);
              }}
            >
              <motion.section
                className="enquiry-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="form-title"
                initial={{ opacity: 0, y: 20, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.98 }}
                transition={{ duration: 0.24 }}
              >
                <button
                  type="button"
                  className="modal-close"
                  aria-label="Close enquiry form"
                  onClick={() => setFormOpen(false)}
                >
                  <X size={20} />
                </button>

                <div className="modal-heading">
                  <span className="modal-icon" aria-hidden="true">
                    <MessageCircle size={21} />
                  </span>
                  <p className="eyebrow">RISHI CLASSES · DAMAN</p>
                  <h2 id="form-title">Start a Conversation</h2>
                  <p>Share a few details and continue your enquiry directly on WhatsApp.</p>
                </div>

                <form onSubmit={handleEnquirySubmit} className="enquiry-form">
                  <label>
                    Student Name
                    <input
                      required
                      name="student"
                      autoComplete="name"
                      placeholder="Enter student name"
                    />
                  </label>
                  <label>
                    Parent Name
                    <input
                      required
                      name="parent"
                      autoComplete="off"
                      placeholder="Enter parent or guardian name"
                    />
                  </label>

                  <div className="form-row">
                    <label>
                      Mobile Number
                      <input
                        required
                        name="mobile"
                        type="tel"
                        inputMode="numeric"
                        maxLength={16}
                        placeholder="10-digit mobile number"
                      />
                    </label>
                    <label>
                      Select Class
                      <select required name="className" defaultValue="">
                        <option value="" disabled>
                          Choose class
                        </option>
                        {Array.from({ length: 10 }, (_, index) => (
                          <option key={index + 1} value={`Class ${index + 1}`}>
                            {`Class ${index + 1}`}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <div className="form-row">
                    <label>
                      Preferred Medium
                      <select required name="medium" defaultValue="">
                        <option value="" disabled>
                          Choose medium
                        </option>
                        <option value="English Medium">English Medium</option>
                        <option value="Hindi Medium">Hindi Medium</option>
                      </select>
                    </label>
                    <label>
                      Course / Subject Interest
                      <select
                        name="subjects"
                        value={selectedInterest}
                        onChange={(e) => setSelectedInterest(e.target.value)}
                      >
                        {modalSubjectOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <label>
                    Anything else you&apos;d like us to know?
                    <textarea
                      name="message"
                      rows={3}
                      value={modalNote}
                      onChange={(e) => setModalNote(e.target.value)}
                      placeholder="Preferred batch timing, free class enquiry, or questions..."
                    />
                  </label>

                  {modalError && (
                    <p className="form-error" role="alert">
                      {modalError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="button button-whatsapp form-submit"
                    disabled={modalSubmitting}
                  >
                    {modalSubmitting ? (
                      <Loader2 size={17} className="spin" />
                    ) : (
                      <MessageCircle size={17} />
                    )}
                    {modalSubmitting ? "Opening WhatsApp..." : "Continue on WhatsApp"}
                    {!modalSubmitting && <ArrowRight size={16} />}
                  </button>

                  {modalSuccessUrl && (
                    <p className="form-success" role="status">
                      <CheckCircle2 size={15} />
                      Message ready!{" "}
                      <a href={modalSuccessUrl} target="_blank" rel="noreferrer">
                        Open WhatsApp manually
                      </a>
                    </p>
                  )}

                  <p className="form-note">
                    Your details are formatted into a WhatsApp message for RISHI CLASSES (
                    <span className="nowrap">+91 {PHONE_NUMBER}</span>) and are not stored on a
                    server.
                  </p>
                </form>
              </motion.section>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {galleryOpen && (
            <motion.div
              className="lightbox-backdrop"
              role="presentation"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setGalleryOpen(null)}
            >
              <motion.div
                className={`lightbox-content ${galleryOpen.tone}`}
                role="dialog"
                aria-modal="true"
                aria-label={galleryOpen.title}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                onClick={(event) => event.stopPropagation()}
              >
                <button
                  type="button"
                  className="modal-close"
                  aria-label="Close preview"
                  onClick={() => setGalleryOpen(null)}
                >
                  <X size={20} />
                </button>
                <span className="lightbox-illustration" aria-hidden="true">
                  <galleryOpen.icon />
                </span>
                <h2>{galleryOpen.title}</h2>
                <p>{galleryOpen.subtitle}</p>
                <button
                  type="button"
                  className="button button-navy lightbox-cta"
                  onClick={() => {
                    const title = galleryOpen.title;
                    setGalleryOpen(null);
                    openEnquiryModal(
                      "All subjects",
                      `I saw "${title}" on your website and would like to book a 7-day free class.`
                    );
                  }}
                >
                  <Sparkles size={15} />
                  Book 7-Day Free Class
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
