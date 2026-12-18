
export const SITE_NAME = "RISHI CLASSES";
export const SITE_TAGLINE = "Better Learning, Brighter Future";

// Production website URL
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "https://www.rishiclasses.in");

// Contact information
export const PHONE_NUMBER = "6355857469";
export const FORMATTED_PHONE = "+91 6355857469";
export const INTERNATIONAL_PHONE = "+91-6355857469";

// Institute address
export const INSTITUTE_ADDRESS =
  "2nd Floor, Sagar B Building, Amaliya, Dabhel, Daman";

// Google Maps
export const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Rishi+Classes+Sagar+B+Building+Amaliya+Dabhel+Daman";

// Google Business Profile
export const GOOGLE_BUSINESS_PROFILE_URL =
  process.env.NEXT_PUBLIC_GBP_URL?.trim() || GOOGLE_MAPS_URL;

// Google Search Console verification
export const GOOGLE_SITE_VERIFICATION =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() || undefined;
