import type { Metadata, Viewport } from "next";
import { Noto_Sans_Devanagari, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import {
  GOOGLE_SITE_VERIFICATION,
  SITE_NAME,
  SITE_URL,
} from "./site-config";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hindi",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#102449",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Rishi Classes Daman | Best Tuition & Coaching Classes",
    template: `%s | ${SITE_NAME} Daman`,
  },
  description:
    "Quality English and Hindi medium education for Classes 1st to 10th, with a special focus on Science and Mathematics. 7 days free trial classes available in Amaliya, Dabhel.",
  applicationName: "RISHI CLASSES",

  verification: {
    google:
      GOOGLE_SITE_VERIFICATION ||
      "_nhWhnesU7VgZU7qWKy_hAZQWR__8f0fK4XXk2cQCAU",
  },

  keywords: [
    "Tuition Classes in Daman",
    "Best Tuition Classes in Daman",
    "Best Coaching Classes in Daman",
    "Class 1 to 10 Tuition in Daman",
    "Primary School Tuition in Daman",
    "English Medium Tuition in Daman",
    "Maths and Science Tuition in Daman",
    "After School Coaching in Daman",
    "RISHI CLASSES Dabhel Amaliya",
    "7 Days Free Classes Daman",
  ],
  openGraph: {
    title: "Rishi Classes Daman | Best Tuition & Coaching Classes",
    description:
      "Tuition classes in Daman (Amaliya, Dabhel) for Classes 1st to 10th in English & Hindi Medium, featuring Maths & Science focus, weekly Saturday tests, and 7 days of free classes.",
    url: "/",
    siteName: `${SITE_NAME} Daman`,
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rishi Classes Daman | Best Tuition & Coaching Classes",
    description:
      "Classes 1st to 10th English & Hindi Medium tuition in Amaliya, Dabhel, Daman with Maths & Science special focus and 7 days of free classes.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${notoDevanagari.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
