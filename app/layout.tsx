import type { Metadata, Viewport } from "next";
import { Noto_Sans_Devanagari, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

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
  title: "RISHI CLASSES | Better Learning, Brighter Future",
  description:
    "Quality English and Hindi medium education for Classes 1st to 10th, with a special focus on Science and Mathematics. 7 days free trial classes available in Amaliya, Dabhel.",
  applicationName: "RISHI CLASSES",

  verification: {
    google: "_nhWhnesU7VgZU7qWKy_hAZQWR__8f0fK4XXk2cQCAU"
  },

  keywords: [
    "RISHI CLASSES",
    "tuition classes Dabhel",
    "tuition classes Amaliya",
    "English medium tuition",
    "Hindi medium tuition",
    "Science and Mathematics classes",
    "7 days free trial classes",
  ],
  openGraph: {
    title: "RISHI CLASSES | Better Learning, Brighter Future",
    description:
      "Concept-based learning and personal attention for Classes 1st to 10th in Amaliya, Dabhel.",
    type: "website",
    locale: "en_IN",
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
