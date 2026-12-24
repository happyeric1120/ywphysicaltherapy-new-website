import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dr. Yu-Kuang Wu, PT, PhD | YW Physical Therapy NYC",
  description:
    "Meet Dr. Yu-Kuang Wu — physical therapist, researcher, and founder of the Human System Reset™ method. PhD in neuroplasticity. Former researcher at the Bronx VA and Mount Sinai. NIH-funded investigator. Midtown Manhattan.",
  alternates: { canonical: "https://ywphysicaltherapy.com/about-dr-eric-wu/" },
  robots: { index: false, follow: true },
  openGraph: {
    title: "Dr. Yu-Kuang Wu, PT, PhD | YW Physical Therapy",
    description:
      "Physical therapist and researcher in Midtown Manhattan. Founder of the Human System Reset™ method.",
    url: "https://ywphysicaltherapy.com/about",
    siteName: "YW Physical Therapy",
    locale: "en_US",
    type: "website",
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
