"use client";

import Image from "next/image";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, MessageCircle, Phone, Sparkles } from "lucide-react";
import { personalizedCourses } from "../../site-content";

const PHONE_NUMBER = "6355857469";

export default function CourseDetailsClient({ slug }: { slug: string }) {
  const course = personalizedCourses.find((item) => item.slug === slug);

  if (!course) {
    return (
      <main className="course-detail-page">
        <header className="course-detail-nav">
          <Link href="/" className="brand-link" aria-label="RISHI CLASSES homepage">
            <Image
              src="/rishi-logo-horizontal.jpg"
              alt="RISHI CLASSES"
              width={1344}
              height={768}
              className="brand-logo-horizontal"
            />
          </Link>
          <div className="course-detail-actions">
            <Link href="/#personalized-courses">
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

  const whatsappMessage = `Hello, I would like to know more about the ${course.title} course at RISHI CLASSES.`;

  return (
    <MotionConfig reducedMotion="user">
      <div className="course-detail-page">
        <header className="course-detail-nav">
          <Link href="/" className="brand-link" aria-label="RISHI CLASSES homepage">
            <Image
              src="/rishi-logo-horizontal.jpg"
              alt="RISHI CLASSES"
              width={1344}
              height={768}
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
              <span>7-Day Free Trial</span>
            </Link>
          </div>
        </header>

        <main>
          <section className="course-detail-hero">
            <div className="course-detail-shell">
              <motion.p
                className="eyebrow eyebrow-light"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
              >
                <span className="eyebrow-dot" />
                Personalized Skill Course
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
              </motion.article>

              <motion.aside
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.2 }}
              >
                <span>Admission Enquiry</span>
                <h3>Ask about batches &amp; availability</h3>
                <p>
                  Connect with RISHI CLASSES directly on WhatsApp or call us to confirm batch
                  timings and book a trial session.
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
                  Call +91 {PHONE_NUMBER}
                </a>
              </motion.aside>
            </div>
          </section>
        </main>

        <footer className="course-detail-footer">
          <div className="course-detail-shell course-detail-footer-inner">
            <span>© 2026 RISHI CLASSES · Amaliya, Dabhel</span>
            <Link href="/">Return to Homepage</Link>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
