import { personalizedCourses } from "../../site-content";
import CourseDetailsClient from "./CourseDetailsClient";

export function generateStaticParams() {
  return personalizedCourses.map((course) => ({ slug: course.slug }));
}

export default async function CourseDetailsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <CourseDetailsClient slug={slug} />;
}
