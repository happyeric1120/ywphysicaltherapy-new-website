import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Recovery & Wellness | Human System Reset™ | YW Physical Therapy NYC",
  description:
    "Compare Recovery Reset and Neural Regulation visits near Penn Station in Midtown Manhattan. Explore session lengths, pricing and HRV screening.",
  alternates: { canonical: "https://ywphysicaltherapy.com/human-system-reset" },
  openGraph: {
    title: "Recovery & Wellness | Human System Reset™ | YW Physical Therapy",
    description:
      "Recovery Reset and HRV-guided wellness sessions in Midtown Manhattan.",
    url: "https://ywphysicaltherapy.com/human-system-reset",
    siteName: "YW Physical Therapy",
    locale: "en_US",
    type: "website",
  },
};

export default function HumanSystemResetLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
