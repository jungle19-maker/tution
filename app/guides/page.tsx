import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, ChevronRight, Sparkles } from "lucide-react";
import { studyGuides } from "../guides-content";
import { SITE_NAME, SITE_URL } from "../site-config";

export const metadata: Metadata = {
  title: "Parent & Student Study Guides in Daman",
  description:
    "Helpful guides for parents and school students in Daman covering tuition selection, Mathematics improvement tips, regular revision, and study support.",
  alternates: {
    canonical: "/guides",
  },
  openGraph: {
    title: `Parent & Student Study Guides | ${SITE_NAME} Daman`,
    description:
      "Practical learning advice and study guides for parents and Classes 1st–10th students in Amaliya, Dabhel, Daman.",
    url: "/guides",
    siteName: `${SITE_NAME} Daman`,
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Parent & Student Study Guides | ${SITE_NAME} Daman`,
    description:
      "Practical study guides for Daman parents and students from RISHI CLASSES.",
  },
};

export default function GuidesIndexPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Study Guides",
        item: `${SITE_URL}/guides`,
      },
    ],
  };

  return (
    <div className="course-detail-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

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
          <Link href="/" className="course-back-link">
            <ArrowLeft size={15} />
            <span>Home</span>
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
              <span aria-current="page">Study Guides</span>
            </nav>
            <p className="eyebrow eyebrow-light">
              <span className="eyebrow-dot" />
              RISHI CLASSES · Daman Resources
            </p>
            <h1>Parent &amp; Student Study Guides</h1>
            <p className="course-hero-tagline">
              Practical articles for parents and Classes 1st–10th students in Amaliya, Dabhel, and
              Daman on building stronger concepts, Maths confidence, and regular revision habits.
            </p>
          </div>
        </section>

        <section className="course-detail-content">
          <div className="course-detail-shell">
            <div className="guides-index-grid">
              {studyGuides.map((guide) => (
                <article key={guide.slug} className="guide-preview-card">
                  <div className="guide-card-meta">
                    <span className="guide-category">{guide.category}</span>
                    <span>{guide.readTime}</span>
                  </div>
                  <h2>{guide.title}</h2>
                  <p>{guide.excerpt}</p>
                  <Link className="course-link" href={`/guides/${guide.slug}`}>
                    Read full guide
                    <ArrowRight size={15} />
                  </Link>
                </article>
              ))}
            </div>

            <div className="guides-bottom-cta">
              <div>
                <span className="eyebrow">
                  <BookOpen size={14} />
                  Experience Our Teaching Firsthand
                </span>
                <h2>Join 7 Days FREE Classes at RISHI CLASSES, Daman</h2>
                <p>
                  Classes 1st to 10th · English &amp; Hindi Medium · Maths &amp; Science Special ·
                  Amaliya, Dabhel.
                </p>
              </div>
              <Link href="/#free-classes" className="button button-navy">
                Register for Free Class
                <ArrowRight size={16} />
              </Link>
            </div>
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
  );
}
