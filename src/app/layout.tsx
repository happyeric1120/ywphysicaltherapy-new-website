import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";
import SiteChrome from "@/components/SiteChrome";
import { entityIds, siteFacts } from "@/data/siteFacts";

const GA_ID = "G-3YEWLJK86Q";
const SITE_URL = siteFacts.url;
const GOOGLE_BUSINESS_URL = "https://maps.app.goo.gl/o1A2ubZQXV9teScC6";

const siteIdentitySchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": entityIds.website,
      url: `${SITE_URL}/`,
      name: "YW Physical Therapy",
      publisher: { "@id": entityIds.clinic },
    },
    {
      "@type": ["MedicalClinic", "LocalBusiness"],
      "@id": entityIds.clinic,
      name: "YW Physical Therapy",
      legalName: "YW Physical Therapy PLLC",
      url: `${SITE_URL}/`,
      medicalSpecialty: "Physiotherapy",
      telephone: "+1-347-571-5717",
      email: "info@ywphysicaltherapy.com",
      image: `${SITE_URL}/assets/human-system-reset-studio-equipment-midtown-manhattan.png`,
      priceRange: "$$$",
      paymentAccepted: "Cash, Credit Card, HSA, FSA, Insurance",
      hasMap: GOOGLE_BUSINESS_URL,
      sameAs: [
        GOOGLE_BUSINESS_URL,
        "https://www.instagram.com/ywphysicaltherapy",
        "https://www.facebook.com/profile.php?id=61557323549208",
        "https://www.zocdoc.com/practice/yw-physical-therapy-124032",
      ],
      address: {
        "@type": "PostalAddress",
        streetAddress: "224 W 35th St #301-5",
        addressLocality: "New York",
        addressRegion: "NY",
        postalCode: "10001",
        addressCountry: "US",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: "40.7516",
        longitude: "-73.9905",
      },
      areaServed: { "@type": "City", name: "New York" },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Wednesday", "Friday"],
          opens: "10:00",
          closes: "16:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Thursday",
          opens: "10:00",
          closes: "19:00",
        },
      ],
      founder: { "@id": entityIds.clinician },
      employee: { "@id": entityIds.clinician },
    },
    {
      "@type": "Person",
      "@id": entityIds.clinician,
      name: "Yu-Kuang Wu",
      honorificPrefix: "Dr.",
      jobTitle: "Doctor of Physical Therapy, PhD",
      worksFor: { "@id": `${SITE_URL}/#clinic` },
      url: `${SITE_URL}/about-dr-eric-wu/`,
      image: `${SITE_URL}/assets/me.jpg`,
      sameAs: [
        GOOGLE_BUSINESS_URL,
        "https://www.instagram.com/ywphysicaltherapy",
        "https://www.facebook.com/profile.php?id=61557323549208",
        "https://www.zocdoc.com/practice/yw-physical-therapy-124032",
        "https://www.researchgate.net/profile/Yu-Kuang-Wu",
        "https://orcid.org/0000-0002-6145-5696",
      ],
      knowsLanguage: ["en", "zh", "yue"],
      knowsAbout: [
        "Movement analysis",
        "Neuroplasticity and mobility recovery",
        "Motor control",
        "Spinal cord injury rehabilitation",
        "Non-invasive rehabilitation technology",
      ],
    },
  ],
};

const inter = localFont({
  variable: "--font-inter",
  src: [
    { path: "../../node_modules/@fontsource/inter/files/inter-latin-400-normal.woff2", weight: "400" },
    { path: "../../node_modules/@fontsource/inter/files/inter-latin-500-normal.woff2", weight: "500" },
    { path: "../../node_modules/@fontsource/inter/files/inter-latin-700-normal.woff2", weight: "700" },
  ],
});

const ibmPlexSans = localFont({
  variable: "--font-ibm-plex",
  src: [
    { path: "../../node_modules/@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-300-normal.woff2", weight: "300" },
    { path: "../../node_modules/@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-400-normal.woff2", weight: "400" },
    { path: "../../node_modules/@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-500-normal.woff2", weight: "500" },
  ],
});

const ibmPlexMono = localFont({
  variable: "--font-ibm-mono",
  src: [
    { path: "../../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2", weight: "400" },
    { path: "../../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2", weight: "500" },
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Physical Therapy in Midtown Manhattan Near Penn Station | YW Physical Therapy",
  description:
    "One-on-one physical therapy in Midtown Manhattan using the Human System Reset™ method. Shockwave, Class IV Laser, and AI-guided assessment near Penn Station.",
  alternates: {
    canonical: "https://ywphysicaltherapy.com",
  },
  openGraph: {
    title: "YW Physical Therapy — Human System Reset™",
    description:
      "Premium one-on-one physical therapy in Midtown Manhattan using the Human System Reset™ method.",
    url: "https://ywphysicaltherapy.com",
    siteName: "YW Physical Therapy",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "YW Physical Therapy — Human System Reset™",
    description:
      "Premium one-on-one physical therapy, shockwave therapy, and AI movement analysis near Penn Station in Midtown Manhattan.",
    images: ["https://ywphysicaltherapy.com/assets/human-system-reset-studio-equipment-midtown-manhattan.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <meta property="og:image" content={`${SITE_URL}${siteFacts.defaultSocialImagePath}`} />
        <meta property="og:image:alt" content="YW Physical Therapy treatment studio in Midtown Manhattan" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(siteIdentitySchema),
          }}
        />
        <Script
          id="ga-loader"
          strategy="afterInteractive">
          {`
            if (['ywphysicaltherapy.com','www.ywphysicaltherapy.com'].includes(location.hostname)) {
              const script = document.createElement('script');
              script.src = 'https://www.googletagmanager.com/gtag/js?id=${GA_ID}';
              document.head.appendChild(script);
            }
          `}
        </Script>
        <Script id="ga-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_ID}');
          `}
        </Script>
        <Script id="ga-click-events" strategy="afterInteractive">
          {`
            document.addEventListener('click', function(e) {
              const link = e.target.closest('a,button[data-film]');
              if (!link || link.hasAttribute('data-review') || typeof gtag !== 'function') return;
              const area = link.closest('[data-area]')?.dataset.area || 'site';
              if (link.dataset.film) {
                gtag('event','video_engagement',{cta_location:area,action:link.getAttribute('aria-pressed')==='true'?'pause':'play'});
                return;
              }
              const path = link.pathname.replace(/[/]$/, '');
              const local = link.origin === location.origin;
              if (local && link.pathname === location.pathname && link.hash && link.hash !== '#shockwave-pricing-heading') return;
              const shockwave = path.startsWith('/shockwave-');
              const events = {
                '/book':'booking_page_click',
                '/insurance-pricing':'pricing_click',
                '/human-system-reset':'service_select',
                '/physical-therapy-near-penn-station':'service_select'
              };
              const event = {
                'calendar.google.com':'book_assessment_click',
                'calendar.app.google':'book_assessment_click',
                'maps.app.goo.gl':'directions_click',
                'docs.google.com':'insurance_form_click'
              }[link.hostname]
                || {'tel:':'phone_click','mailto:':'email_click'}[link.protocol]
                || (local && (link.hash === '#shockwave-pricing-heading' ? 'pricing_click'
                    : area === 'concerns' || shockwave ? 'service_select' : events[path]));
              if (!event) return;
              const service = local && event === 'service_select'
                ? shockwave ? 'shockwave' : path === '/human-system-reset' ? 'wellness' : 'pt'
                : location.pathname.startsWith('/shockwave-') ? 'shockwave' : undefined;
              const destination = event === 'service_select' ? service
                : local ? (link.hash === '#shockwave-pricing-heading' ? 'pricing' : path) : link.hostname || link.protocol;
              gtag('event',event,{cta_location:area,service,event_label:destination});
            });
          `}
        </Script>
      </head>
      <body className="min-h-full flex flex-col bg-brand-black text-brand-white" suppressHydrationWarning>
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
