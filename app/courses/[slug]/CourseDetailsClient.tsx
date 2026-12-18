"use client";

import Image from "next/image";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";
import { FORMATTED_PHONE, PHONE_NUMBER } from "../../site-config";
import { personalizedCourses } from "../../site-content";

export default function CourseDetailsClient({ slug }: { slug: string }) {
  const course = personalizedCourses.find((item) => item.slug === slug);

  if (!course) {
    return (
      <main className="course-detail-page">
        <header className="course-detail-nav">
          <Link href="/" className="brand-link" aria-label="RISHI CLASSES Daman homepage">
            <Image
              src="/rishi-classes-daman-logo.webp"
              alt="RISHI CLASSES — Tuition Classes in Daman logo"
              width={1257}
              height={492}
              className="brand-logo-horizontal"
            />
          </Link>
          <div className="course-detail-actions">
            <Link href="/#personalized-courses" className="course-back-link">
              <ArrowLeft size={15} />
              <span>Back to Courses</span>
            </Link>
          </div>
        </header>
        <div className="course-detail-shell course-not-found">
          <h1>Course not found</h1>
          <p>The requested course could not be found. Explore all our programs on the homepage.</p>
          <Link className="button button-navy" href="/#personalized-courses">
            <ArrowLeft size={16} />
            Back to Courses
          </Link>
        </div>
      </main>
    );
  }

  const whatsappMessage = `Hello, I would like to know more about the ${course.title} course at RISHI CLASSES in Daman.`;
  const relatedCourses = personalizedCourses.filter((c) => c.slug !== course.slug);

  return (
    <MotionConfig reducedMotion="user">
      <div className="course-detail-page">
        <header className="course-detail-nav">
          <Link href="/" className="brand-link" aria-label="RISHI CLASSES Daman homepage">
            <Image
              src="/rishi-classes-daman-logo.webp"
              alt="RISHI CLASSES — Tuition Classes in Daman logo"
              width={1257}
              height={492}
              className="brand-logo-horizontal"
              preload
            />
          </Link>
          <div className="course-detail-actions">
            <Link href="/#personalized-courses" className="course-back-link">
              <ArrowLeft size={15} />
              <span>All Courses</span>
            </Link>
            <Link href="/#free-classes" className="button button-yellow course-nav-cta">
              <Sparkles size={14} />
              <span>7-Day Free Class</span>
            </Link>
          </div>
        </header>

        <main>
          <section className="course-detail-hero">
            <div className="course-detail-shell">
              <nav className="breadcrumb-nav breadcrumb-light" aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                <ChevronRight size={14} aria-hidden="true" />
                <Link href="/#personalized-courses">Courses</Link>
                <ChevronRight size={14} aria-hidden="true" />
                <span aria-current="page">{course.title}</span>
              </nav>

              <motion.p
                className="eyebrow eyebrow-light"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
              >
                <span className="eyebrow-dot" />
                Personalized Skill Course · Daman
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08 }}
              >
                {course.title}
              </motion.h1>
              <motion.p
                className="course-hero-tagline"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16 }}
              >
                {course.tagline}
              </motion.p>
            </div>
          </section>

          <section className="course-detail-content">
            <div className="course-detail-shell course-detail-grid">
              <motion.article
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.12 }}
              >
                <p className="eyebrow">
                  <span className="eyebrow-dot" />
                  Course Overview
                </p>
                <h2>What students will learn</h2>
                <p>{course.overview}</p>
                <p className="course-audience-note">{course.audience}</p>
                <ul className="course-detail-list">
                  {course.highlights.map((point) => (
                    <li key={point}>
                      <span aria-hidden="true">
                        <Check />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="related-links-box">
                  <h3>Explore Other Skill Courses &amp; Parent Guides</h3>
                  <div className="related-links-list">
                    {relatedCourses.map((other) => (
                      <Link key={other.slug} href={`/courses/${other.slug}`}>
                        {other.title}
                        <ArrowRight size={14} />
                      </Link>
                    ))}
                    <Link href="/guides">
                      Parent &amp; Student Study Guides
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </motion.article>

              <motion.aside
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.2 }}
              >
                <span>Admission Enquiry</span>
                <h3>Ask about batches &amp; availability</h3>
                <p>
                  Connect with RISHI CLASSES in Amaliya, Dabhel, Daman directly on WhatsApp or call us
                  to confirm batch timings and join 7 days of free classes.
                </p>
                <a
                  className="button button-whatsapp"
                  href={`https://wa.me/91${PHONE_NUMBER}?text=${encodeURIComponent(
                    whatsappMessage
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle size={16} />
                  Enquire on WhatsApp
                  <ArrowRight size={15} />
                </a>
                <a className="button button-outline-light" href={`tel:+91${PHONE_NUMBER}`}>
                  <Phone size={15} />
                  Call {FORMATTED_PHONE}
                </a>
              </motion.aside>
            </div>
          </section>
        </main>

        <footer className="course-detail-footer">
          <div className="course-detail-shell course-detail-footer-inner">
            <span>© 2026 RISHI CLASSES · Amaliya, Dabhel, Daman</span>
            <Link href="/">Return to Homepage</Link>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
