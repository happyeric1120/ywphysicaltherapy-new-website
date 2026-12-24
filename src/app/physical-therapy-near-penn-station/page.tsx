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
  title: "Physical Therapy Near Penn Station NYC | YW Physical Therapy",
  description:
    "Get 50 minutes of one-on-one physical therapy with Dr. Wu in Midtown Manhattan. See first visit fees, what to expect and how to book near Penn Station.",
  alternates: {
    canonical:
      "https://ywphysicaltherapy.com/physical-therapy-near-penn-station",
  },
  openGraph: {
    title: "Physical Therapy Near Penn Station NYC | YW Physical Therapy",
    description:
      "One-on-one physical therapy for pain and recurring injuries near Penn Station in Midtown Manhattan.",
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
];

const faqs = [
  {
    q: "Do I need to choose a treatment before I book?",
    a: "No. Book a PT evaluation. Dr. Wu will ask about your goals, check how you move and explain your options. If you use insurance for PT, shockwave is a separate self-pay charge.",
  },
  {
    q: "Do I need a separate movement assessment?",
    a: "Dr. Wu checks how you move during your PT evaluation. You can also book movement analysis on its own.",
  },
  {
    q: "What types of pain is this for?",
    a: "Common reasons include neck pain, low back pain, shoulder pain, knee pain, hip pain, posture-related tension, sports injuries, and recurring tightness that keeps returning after temporary relief.",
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
    a: "Tell Dr. Wu which exercises helped and when your symptoms came back. Together you’ll test the movement that still bothers you and decide what to change.",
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
          Work directly with Dr. Wu for 50 minutes. Start with what hurts
          when you climb stairs, sit at work or run.
          <br />
          <strong>First visit · $200 self-pay</strong>
        </Opening>
        <section id="conditions" className="pad light pair">
          <div>
            <span className="tag">Pain & injury</span>
            <h2>What brings you in?</h2>
            <p>
              Choose the area that bothers you most, whether you notice pain
              at your desk, during a workout or on your commute.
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
            <span className="tag">Your first visit</span>
            <h2>What happens in 50 minutes?</h2>
            <p>
              Show Dr. Wu a movement that hurts. He’ll check your strength
              and mobility, explain what he sees and work with you on an
              exercise you can repeat at home.
            </p>
            <p>
              At your next visit, you’ll try the same movement again and
              adjust your plan based on what feels easier or still hurts.
            </p>
            <a className="pill" href="/insurance-pricing/">
              Check fees &amp; insurance →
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
