import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RISHI CLASSES | Better Learning, Brighter Future",
  description:
    "Quality English and Hindi medium education for Classes 1st to 10th, with a special focus on Science and Mathematics. Admissions open in Amaliya, Dabhel.",
  applicationName: "RISHI CLASSES",
  keywords: [
    "RISHI CLASSES",
    "tuition classes Dabhel",
    "English medium tuition",
    "Hindi medium tuition",
    "Science and Mathematics classes",
  ],
  openGraph: {
    title: "RISHI CLASSES | Better Learning, Brighter Future",
    description:
      "Concept-based learning and personal attention for Classes 1st to 10th.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
