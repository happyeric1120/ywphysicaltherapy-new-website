import type { Metadata } from "next";

import { Care, Opening, Questions, Close } from "@/components/Care";
import {
  breadcrumbSchema,
  faqPageSchema,
  jsonLd,
  serviceSchema,
} from "@/lib/seoSchemas";

const MOVEMENT_ANALYSIS_BOOKING_URL =
  "https://calendar.app.google/6eVxmMNoQJB1ccam7";

export const metadata: Metadata = {
  title: "Body Reset Physical Therapy NYC | YW Physical Therapy",
  description:
    "Body Reset physical therapy in Midtown Manhattan near Penn Station. Movement analysis, Human System Reset™, hands-on care, recovery technology, and strength retraining.",
  alternates: {
    canonical:
      "https://ywphysicaltherapy.com/physical-therapy-near-penn-station",
  },
  openGraph: {
    title: "Body Reset Physical Therapy NYC | YW Physical Therapy",
    description:
      "One-on-one Body Reset care for pain, posture, movement compensation, and recurring injuries near Penn Station in Midtown Manhattan.",
    url: "https://ywphysicaltherapy.com/physical-therapy-near-penn-station",
    siteName: "YW Physical Therapy",
    locale: "en_US",
    type: "website",
  },
};

const conditions = [
  { label: "Neck Pain", href: "/neck-pain-nyc" },
  { label: "Back Pain", href: "/back-pain-nyc" },
  { label: "Shoulder Pain", href: "/shoulder-pain-nyc" },
  { label: "Knee Pain", href: "/knee-pain-nyc" },
  { label: "Hip Pain", href: "/hip-pain-nyc" },
  { label: "Sports Injuries", href: "/sports-injury-nyc" },
  { label: "Desk Worker Pain", href: "/desk-worker-pain-nyc" },
  { label: "Desk Worker Body Reset", href: "/desk-worker-body-reset" },
];

const faqs = [
  {
    q: "Is Body Reset different from the Human System Reset™ method?",
    a: "Body Reset is the musculoskeletal side of Human System Reset™: movement analysis, hands-on treatment, recovery technology, and strength retraining for pain, posture, and recurring movement problems.",
  },
  {
    q: "Is movement analysis a separate service?",
    a: "Movement analysis is usually the REVEAL phase of the same process. It can be booked as a focused assessment, but the findings are meant to guide treatment, exercise, and recovery strategy.",
  },
  {
    q: "What types of pain is this for?",
    a: "Common reasons include neck pain, low back pain, shoulder pain, knee pain, hip pain, posture-related tension, desk-worker pain, sports injuries, and recurring tightness that keeps returning after temporary relief.",
  },
  {
    q: "Where is YW Physical Therapy located?",
    a: "YW Physical Therapy is located at 224 W 35th St #301-5 in Midtown Manhattan, about two blocks from Penn Station and close to Madison Square Garden and Herald Square.",
  },
  {
    q: "Do you provide one-on-one physical therapy?",
    a: "Yes. Every session is delivered directly by Dr. Yu-Kuang Wu. There are no aides, no handoffs, and no double booking.",
  },
  {
    q: "What if I already tried physical therapy?",
    a: "Many clients come in after prior care helped temporarily but did not change the underlying pattern. The first step is to reassess how the whole system is loading, compensating, and protecting.",
  },
];

const pageSchemas = [
  faqPageSchema(faqs),
  breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Body Reset", path: "/physical-therapy-near-penn-station" },
  ]),
  serviceSchema({
    name: "Body Reset Physical Therapy NYC",
    description:
      "One-on-one Body Reset physical therapy near Penn Station for pain, movement compensation, posture issues, and recurring injuries using movement analysis and Human System Reset™.",
    path: "/physical-therapy-near-penn-station",
    serviceType: "Physical therapy",
    areaServed: [
      "Penn Station",
      "Midtown Manhattan",
      "Madison Square Garden",
      "Herald Square",
      "Manhattan",
    ],
  }),
];

export default function PainAndMovementPage() {
  return (
    <>
      {pageSchemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={jsonLd(schema)}
        />
      ))}

      <Care area="pt">
        <Opening
          tag="Movement assessment · Midtown Manhattan"
          title="Physical therapy"
          accent="near Penn Station."
          film="movement_assessment"
          cta="Book a PT evaluation"
        >
          Initial evaluation · $200. Work one-on-one with Dr. Wu. Start with the
          movement that bothers you, whether it’s climbing stairs, sitting at
          work or running.
        </Opening>
        <section className="pad light pair">
          <div>
            <span className="tag">Pain & injury</span>
            <h2>What brings you in?</h2>
            <p>
              Choose a starting point to see how we assess symptoms and plan a
              visit.
            </p>
          </div>
          <div className="tools">
            {conditions.map((c) => (
              <a href={c.href + "/"} key={c.href}>
                {c.label}
                <span>↗</span>
              </a>
            ))}
          </div>
        </section>
        <section className="pad pair">
          <div>
            <span className="tag">Body Reset · Your first visit</span>
            <h2>From assessment to exercise.</h2>
            <p>
              First we check mobility, strength and how you handle load. We may
              use hands-on care or targeted technology, then practice a movement
              you can repeat at home.
            </p>
            <a className="pill" href="/insurance-pricing/">
              PT evaluation · $200 ↗
            </a>
          </div>
          <div className="tools">
            {[
              ["Movement analysis", "movement-analysis-nyc"],
              ["Shockwave therapy", "shockwave-therapy-nyc"],
              ["Class IV laser", "laser-therapy-nyc"],
              ["Compex EMS", "compex-ems-nyc"],
              ["AI movement assessment", "ai-movement-evaluation"],
            ].map(([t, u]) => (
              <a href={"/" + u + "/"} key={u}>
                {t} ↗
              </a>
            ))}
            <a href={MOVEMENT_ANALYSIS_BOOKING_URL}>
              Book movement analysis ↗
            </a>
          </div>
        </section>
        <Questions items={faqs} />
        <Close />
      </Care>
    </>
  );
}
