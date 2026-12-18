import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE_NAME, SITE_URL } from "../../site-config";
import { personalizedCourses } from "../../site-content";
import CourseDetailsClient from "./CourseDetailsClient";

export function generateStaticParams() {
  return personalizedCourses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = personalizedCourses.find((item) => item.slug === slug);

  if (!course) {
    return {
      title: "Course Not Found",
      robots: { index: false, follow: false },
    };
  }

  return {
    title: course.seoTitle,
    description: course.seoDescription,
    alternates: {
      canonical: `/courses/${course.slug}`,
    },
    openGraph: {
      title: course.seoTitle,
      description: course.seoDescription,
      url: `/courses/${course.slug}`,
      siteName: `${SITE_NAME} Daman`,
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: course.seoTitle,
      description: course.seoDescription,
    },
  };
}

export default async function CourseDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = personalizedCourses.find((item) => item.slug === slug);

  if (!course) {
    notFound();
  }

  const courseStructuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        name: `${course.title} — ${SITE_NAME} Daman`,
        description: course.seoDescription,
        provider: {
          "@type": "EducationalOrganization",
          name: SITE_NAME,
          url: SITE_URL,
        },
        url: `${SITE_URL}/courses/${course.slug}`,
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
            name: "Courses",
            item: `${SITE_URL}/#personalized-courses`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: course.title,
            item: `${SITE_URL}/courses/${course.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(courseStructuredData),
        }}
      />
      <CourseDetailsClient slug={slug} />
    </>
  );
}
