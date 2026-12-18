import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";
import { studyGuides } from "../../guides-content";
import {
  FORMATTED_PHONE,
  INSTITUTE_ADDRESS,
  PHONE_NUMBER,
  SITE_NAME,
  SITE_URL,
} from "../../site-config";

export function generateStaticParams() {
  return studyGuides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = studyGuides.find((item) => item.slug === slug);

  if (!guide) {
    return {
      title: "Guide Not Found",
      robots: { index: false, follow: false },
    };
  }

  return {
    title: guide.metaTitle,
    description: guide.metaDescription,
    alternates: {
      canonical: `/guides/${guide.slug}`,
    },
    openGraph: {
      title: `${guide.metaTitle} | ${SITE_NAME} Daman`,
      description: guide.metaDescription,
      url: `/guides/${guide.slug}`,
      siteName: `${SITE_NAME} Daman`,
      locale: "en_IN",
      type: "article",
      publishedTime: guide.publishedDate,
    },
    twitter: {
      card: "summary_large_image",
      title: guide.metaTitle,
      description: guide.metaDescription,
    },
  };
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = studyGuides.find((item) => item.slug === slug);

  if (!guide) {
    notFound();
  }

  const otherGuides = studyGuides.filter((item) => item.slug !== guide.slug).slice(0, 3);
  const whatsappText = `Hello, I read "${guide.title}" and would like to enquire about 7 days of free classes at RISHI CLASSES, Daman.`;

  const articleStructuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: guide.title,
        description: guide.metaDescription,
        datePublished: guide.publishedDate,
        author: {
          "@type": "Organization",
          name: SITE_NAME,
          url: SITE_URL,
        },
        publisher: {
          "@type": "EducationalOrganization",
          name: SITE_NAME,
          url: SITE_URL,
        },
        mainEntityOfPage: `${SITE_URL}/guides/${guide.slug}`,
      },
      {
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
          {
            "@type": "ListItem",
            position: 3,
            name: guide.title,
            item: `${SITE_URL}/guides/${guide.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <div className="course-detail-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleStructuredData),
        }}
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
          <Link href="/guides" className="course-back-link">
            <ArrowLeft size={15} />
            <span>All Guides</span>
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
              <Link href="/guides">Study Guides</Link>
              <ChevronRight size={14} aria-hidden="true" />
              <span aria-current="page">{guide.category}</span>
            </nav>

            <p className="eyebrow eyebrow-light">
              <span className="eyebrow-dot" />
              {guide.category} · {guide.readTime}
            </p>
            <h1>{guide.title}</h1>
            <p className="course-hero-tagline">{guide.excerpt}</p>
          </div>
        </section>

        <section className="course-detail-content">
          <div className="course-detail-shell course-detail-grid">
            <article className="guide-article-body">
              {guide.sections.map((section) => (
                <section key={section.heading} className="guide-article-section">
                  <h2>{section.heading}</h2>
                  {section.paragraphs.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                  {section.bullets && (
                    <ul className="course-detail-list">
                      {section.bullets.map((bullet) => (
                        <li key={bullet}>
                          <span aria-hidden="true">
                            <Check />
                          </span>
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              <div className="related-links-box">
                <h3>Continue Reading</h3>
                <div className="related-links-list">
                  {guide.relatedCourseSlug && guide.relatedCourseLabel && (
                    <Link href={`/courses/${guide.relatedCourseSlug}`}>
                      {guide.relatedCourseLabel}
                      <ArrowRight size={14} />
                    </Link>
                  )}
                  {otherGuides.map((other) => (
                    <Link key={other.slug} href={`/guides/${other.slug}`}>
                      {other.title}
                      <ArrowRight size={14} />
                    </Link>
                  ))}
                </div>
              </div>
            </article>

            <aside>
              <span>7 Days Free Classes</span>
              <h3>Experience RISHI CLASSES in Daman</h3>
              <p>
                Visit {INSTITUTE_ADDRESS} or enquire via WhatsApp to join 7 days of free classes
                for Classes 1st to 10th.
              </p>
              <a
                className="button button-whatsapp"
                href={`https://wa.me/91${PHONE_NUMBER}?text=${encodeURIComponent(whatsappText)}`}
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
              <Link className="button button-yellow" href="/#free-classes">
                <Sparkles size={15} />
                Book 7-Day Free Class
              </Link>
            </aside>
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
