"use client";

import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import Film from "./home/Film";
import BookingButton from "@/components/BookingButton";
import Link from "next/link";

const phaseLabel: Record<string, string> = {
  RELEASE: "Release Phase",
  RESTORE: "Restore Phase",
  REINFORCE: "Reinforce Phase",
  REVEAL: "Reveal Phase",
};

interface Props {
  eyebrow: string;
  h1: string;
  heroTagline?: string;
  lead: string;
  phase?: "RELEASE" | "RESTORE" | "REINFORCE" | "REVEAL";
  children: React.ReactNode;
  faqs?: { q: string; a: string }[];
  ctaHeading?: string;
  bookingUrl?: string;
  showPainMovementLink?: boolean;
}

export default function ServicePageShell({
  eyebrow,
  h1,
  lead,
  phase,
  children,
  faqs,
  ctaHeading = "Book Your Reset Session",
  bookingUrl,
  showPainMovementLink = true,
}: Props) {
  const path = usePathname().replace(/[/]$/, "");
  const isInitialPT =
    path.endsWith("-pain-nyc") || path === "/sports-injury-nyc";
  const clips: Record<string, string> = {
    "/ai-movement-evaluation": "motionlens",
    "/back-pain-nyc": "back_pain",
    "/shoulder-pain-nyc": "shoulder_pain",
    "/knee-pain-nyc": "knee_pain",
    "/sports-injury-nyc": "sports_badminton",
    "/laser-therapy-nyc": "laser",
    "/focused-shockwave-vs-radial-shockwave": "shockwave_with_pt",
    "/desk-worker-pain-nyc": "neck_desk",
    "/desk-worker-body-reset": "neck_desk",
    "/neck-pain-nyc": "neck_desk",
    "/hip-pain-nyc": "hip_pain",
    "/compex-ems-nyc": "exercise",
  };
  const film = clips[path] || "movement_assessment";
  return (
    <>
      <div className="yw care service" data-area="service">
        <section className="pair intro">
          <div>
            <span className="tag">{phase ? phaseLabel[phase] : eyebrow}</span>
            <h1>{h1}</h1>
            <p>{lead}</p>
            {isInitialPT && (
              <p>
                <strong>$200 initial PT evaluation</strong>
                <br />
                <a className="fee-link" href="/insurance-pricing/#insurance">
                  Check insurance benefits →
                </a>
              </p>
            )}
            <BookingButton
              label={
                isInitialPT
                  ? "Book a PT evaluation ↗"
                  : "Book a consultation ↗"
              }
              className="pill"
              href={bookingUrl}
            />
            {showPainMovementLink && (
              <p>
                <Link href="/physical-therapy-near-penn-station/">
                  Explore physical therapy →
                </Link>
              </p>
            )}
          </div>
          <figure
            className={
              film === "sports_badminton" || film === "hip_pain"
                ? "vertical-demo"
                : film === "motionlens" ? "lens-demo" : undefined
            }
          >
            <Film name={film} label={film.replaceAll("_", " ")} />
            <figcaption>{film === "motionlens" ? "MotionLens · 3D movement analysis by Dr. Wu" : "AI-generated demonstration"}</figcaption>
          </figure>
        </section>
      </div>
      {/* Page-specific content */}
      {children}

      {/* FAQ */}
      {faqs && faqs.length > 0 && (
        <section className="py-24 bg-brand-surface border-t border-brand-border">
          <div className="max-w-3xl mx-auto px-6">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="type-label text-brand-gold mb-4"
            >
              Common Questions
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 }}
              className="type-display-m text-brand-white mb-10"
            >
              Frequently Asked Questions
            </motion.h2>
            <div className="space-y-3">
              {faqs.map((faq, i) => (
                <details
                  key={i}
                  className="group border border-brand-border bg-brand-black open:border-brand-gold/25 transition-colors duration-300"
                  style={{ borderRadius: "2px" }}
                >
                  <summary className="cursor-pointer px-6 py-4 font-body text-brand-white font-light text-sm flex items-center justify-between gap-4 list-none select-none">
                    <span>{faq.q}</span>
                    <span className="shrink-0 text-brand-gold text-lg leading-none group-open:rotate-45 transition-transform duration-200">
                      +
                    </span>
                  </summary>
                  <p className="px-6 pb-5 font-body font-light text-brand-muted text-sm leading-relaxed">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Final CTA */}
      <section className="py-24 bg-brand-black text-center">
        <div className="max-w-3xl mx-auto px-6">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="type-label text-brand-gold mb-5"
          >
            Ready to Start?
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="type-display-m text-brand-white mb-6"
          >
            {ctaHeading}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.14 }}
            className="type-body-l text-brand-muted mb-10 max-w-xl mx-auto"
          >
            One-on-one care at 224 W 35th St, Midtown Manhattan — two blocks
            from Penn Station. No aides, no handoffs — just Dr. Wu from
            assessment to discharge.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <BookingButton
              variant="primary"
              label="Book Your Session"
              href={bookingUrl}
            />
            <Link
              href="/insurance-pricing"
              className="inline-block font-body font-medium text-sm tracking-wide px-7 py-3 border border-brand-white/20 text-brand-white hover:border-brand-gold hover:text-brand-gold transition-all duration-300"
              style={{ borderRadius: "2px" }}
            >
              Insurance & Pricing →
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
