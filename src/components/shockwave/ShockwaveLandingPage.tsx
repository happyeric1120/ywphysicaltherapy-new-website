"use client";

import ClinicianLink from "../ClinicianLink";
import Film from "../home/Film";
import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import BookingButton from "@/components/BookingButton";
import {
  shockwaveFaqs,
  type ShockwaveLandingPageData,
} from "@/data/shockwaveLandingPages";

const googleBusinessUrl = "https://maps.app.goo.gl/o1A2ubZQXV9teScC6";

const shockwaveReviews = [
  {
    name: "MC C",
    quote:
      "YW has helped my pain and mobility issues more than any other practitioner… The focused shockwave has been the only modality to help.",
  },
  {
    name: "Shao Yun Hsu",
    quote:
      "Eric used shockwave therapy and it made a huge difference. The tension eased up after just a couple sessions.",
  },
];

const conditionPages = [
  {
    label: "Tendon Pain",
    href: "/shockwave-tendon-pain-nyc",
    note: "Achilles · elbow · patellar · selected shoulder",
  },
  {
    label: "Plantar fasciitis & heel pain",
    href: "/shockwave-plantar-fasciitis-nyc",
    note: "Plantar region · heel · calf · foot loading",
  },
  {
    label: "Low back pain",
    href: "/shockwave-low-back-pain-nyc",
    note: "Muscular and soft-tissue contributors",
  },
  {
    label: "Neck & shoulder pain",
    href: "/shockwave-neck-shoulder-pain-nyc",
    note: "Selected posterior shoulder and muscular targets",
  },
];

function TreatmentImage({
  image,
  label,
  index,
}: {
  image: NonNullable<ShockwaveLandingPageData["steps"][number]["image"]>;
  label: string;
  index: number;
}) {
  return (
    <figure className="group relative aspect-[4/3] min-h-[260px] overflow-hidden bg-[#101114] sm:min-h-[360px]">
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes="(max-width: 1024px) 100vw, 50vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
      />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent px-6 pb-6 pt-20 text-white">
        <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/70">
          YW Physical Therapy · Step 0{index + 1}
        </p>
        <figcaption className="mt-2 font-display text-xl font-bold tracking-[-0.03em] sm:text-2xl">
          {label}
        </figcaption>
      </div>
    </figure>
  );
}

export default function ShockwaveLandingPage({
  page,
}: {
  page: ShockwaveLandingPageData;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [showDock, setShowDock] = useState(false);
  useEffect(() => {
    const action = rootRef.current?.querySelector(".intro .pill");
    if (!action) return;
    const observer = new IntersectionObserver(([entry]) => {
      setShowDock(entry.boundingClientRect.bottom <= 0);
    });
    observer.observe(action);
    return () => observer.disconnect();
  }, []);
  const treatmentImages = page.steps.flatMap((step) =>
    step.image
      ? [{ ...step.image, label: step.label, number: step.number }]
      : [],
  );

  return (
    <div
      ref={rootRef}
      data-area="shockwave-content"
      className="overflow-clip bg-white text-[#101114]"
    >
      <div className="yw care service" data-area="shockwave-hero">
        <section className="pair intro">
          <div>
            <span className="tag">Midtown Manhattan · Near Penn Station</span>
            <h1>{page.h1}</h1>
            <ClinicianLink />
            <p>
              <strong>$200 first visit</strong> · Evaluation and one area
              <br />
              $150 per area for follow-ups · Self-pay
            </p>
            <div className="actions">
              <BookingButton label="Check availability ↗" className="pill" />
              <a href="#shockwave-pricing-heading">What’s included? ↓</a>
            </div>
            <p className="calendar-note">
              Google Calendar lists this as physical therapy. Dr. Wu checks
              whether shockwave is right for you before treatment.
            </p>
            <div className="visit-links">
              <a href="#shockwave-reviews-heading">★ Google reviews</a>
              <a href="#questions">Visit FAQ</a>
              <a href="tel:3475715717">347-571-5717</a>
            </div>
          </div>
          {page.key === "general" || !treatmentImages[2] ? (
            <figure>
              <Film name="shockwave_with_pt" label="Shockwave therapy" />
              <figcaption>AI-generated demonstration</figcaption>
            </figure>
          ) : (
            <figure>
              <Image
                src={treatmentImages[2].src}
                width={800}
                height={800}
                priority
                alt={treatmentImages[2].alt}
              />
              <figcaption>Treatment illustration</figcaption>
            </figure>
          )}
        </section>
      </div>
      <section className="yw light sw-guide" data-area="shockwave-guide">
        <div>
          <h2>Your first visit</h2>
          <p>
            Start with a one-on-one evaluation. Discuss your symptoms, how you
            move and whether focused or radial shockwave fits your goals.
          </p>
          <a href="#approach">See the assessment and treatment steps ↓</a>
          <br />
          <Link href="/focused-shockwave-vs-radial-shockwave/">
            Compare focused and radial shockwave →
          </Link>
        </div>
        <div>
          <h3>
            {page.key === "general"
              ? "Where does it hurt?"
              : "Other areas of care"}
          </h3>
          {conditionPages
            .filter((c) => c.href !== page.path)
            .map((c) => (
              <a className="sw-location" key={c.href} href={c.href + "/"}>
                {c.label} ↗
              </a>
            ))}
          {page.key !== "general" && (
            <a className="sw-location" href="/shockwave-therapy-nyc/">
              All shockwave care ↗
            </a>
          )}
        </div>
      </section>
      <section
        className="border-b border-white/10 bg-[#101114] py-20 text-white sm:py-28"
        aria-labelledby="shockwave-reviews-heading"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#ff9865]">
                Google Reviews
              </p>
              <h2
                id="shockwave-reviews-heading"
                className="mt-5 max-w-[12ch] text-balance font-display text-[clamp(2.7rem,5vw,5rem)] font-bold leading-[0.95] tracking-[-0.06em]"
              >
                What patients noticed.
              </h2>
            </div>
            <a
              data-review
              href={googleBusinessUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-white/70 hover:text-white"
            >
              View all reviews on Google →
            </a>
          </div>
          <div className="mt-12 grid gap-4 lg:grid-cols-2">
            {shockwaveReviews.map((review) => (
              <blockquote
                key={review.name}
                className="border border-white/15 bg-white/[0.035] p-7 sm:p-9"
              >
                <p
                  className="text-lg tracking-[0.08em] text-[#ff9865]"
                  aria-label="5 out of 5 stars"
                >
                  ★★★★★
                </p>
                <p className="mt-6 text-pretty font-display text-2xl font-bold leading-9 tracking-[-0.035em]">
                  “{review.quote}”
                </p>
                <footer className="mt-7 border-t border-white/15 pt-5">
                  <cite className="not-italic text-sm font-medium">
                    {review.name}
                  </cite>
                  <span className="ml-2 font-mono text-[9px] uppercase tracking-[0.14em] text-white/75">
                    Google Review
                  </span>
                </footer>
              </blockquote>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-xs leading-6 text-white/75">
            Individual experiences and results may vary. Reviews reflect
            personal experiences and are not a guarantee of future outcomes.
          </p>
        </div>
      </section>

      <section
        id="questions"
        className="border-b border-black/10 bg-white py-10 sm:py-16"
      >
        <div className="mx-auto max-w-4xl px-6">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#a6441d]">
              Questions
            </p>
            <h2 className="mt-5 font-display text-[clamp(2.7rem,5vw,5rem)] font-bold leading-[0.95] tracking-[-0.06em]">
              Shockwave FAQ
            </h2>
          </div>
          <div className="mt-10 divide-y divide-black/10 border-y border-black/10">
            {shockwaveFaqs.map((faq) => (
              <details key={faq.question} className="group py-1">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-5 py-4 font-display text-lg font-bold tracking-[-0.025em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a6441d]">
                  {faq.question}
                  <span
                    className="text-2xl font-light text-[#a6441d] transition-transform group-open:rotate-45"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-3xl pb-6 pr-10 text-base leading-7 text-[#61666e]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section
        className="border-b border-black/10 bg-white py-10 sm:py-20"
        aria-labelledby="shockwave-pricing-heading"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#a6441d]">
                Transparent pricing
              </p>
              <h2
                id="shockwave-pricing-heading"
                className="mt-5 max-w-[11ch] text-balance font-display text-[clamp(2.8rem,5.5vw,5.8rem)] font-bold leading-[0.92] tracking-[-0.065em]"
              >
                Shockwave pricing
              </h2>
            </div>
            <p className="max-w-2xl text-pretty text-lg leading-8 text-[#61666e]">
              Focused shockwave care is self-pay. The treatment plan may include
              several tools, but there is no separate add-on fee for the
              supporting services listed below when they are clinically
              appropriate.
            </p>
          </div>

          <div className="mt-12 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
            <article className="border border-black/10 bg-[#101114] p-7 text-white sm:p-10">
              <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#ff9865]">
                    Follow-up shockwave care
                  </p>
                  <h3 className="mt-3 font-display text-3xl font-bold tracking-[-0.045em]">
                    One treatment area
                  </h3>
                </div>
                <p className="font-display text-6xl font-bold tracking-[-0.07em]">
                  $150
                </p>
              </div>
              <div className="mt-9 grid gap-px bg-white/15 sm:grid-cols-2">
                {[
                  "Focused shockwave",
                  "Radial shockwave when indicated",
                  "Class IV laser post-shockwave care",
                  "Rapid Release and guided exercise",
                ].map((item) => (
                  <div
                    key={item}
                    className="bg-[#101114] px-4 py-4 text-sm text-white/75"
                  >
                    <span className="mr-2 text-[#ff9865]" aria-hidden="true">
                      ✓
                    </span>
                    {item}
                  </div>
                ))}
              </div>
            </article>

            <div className="grid gap-4">
              <article className="border border-[#a6441d]/25 bg-[#fff1e7] p-7 sm:p-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#a6441d]">
                  Your first visit
                </p>
                <div className="mt-3 flex items-baseline justify-between gap-5">
                  <h3 className="font-display text-2xl font-bold tracking-[-0.04em]">
                    Evaluation + one area
                  </h3>
                  <span className="font-display text-4xl font-bold tracking-[-0.055em]">
                    $200
                  </span>
                </div>
                <p className="mt-4 text-sm leading-6 text-[#61666e]">
                  A clinical evaluation is required before your first shockwave
                  treatment.
                </p>
              </article>
              <article className="border border-black/10 bg-[#f6f2eb] p-7 sm:p-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#a6441d]">
                  Using insurance
                </p>
                <p className="mt-4 text-sm leading-6 text-[#61666e]">
                  Shockwave remains self-pay. If your plan includes applicable
                  physical therapy benefits, the evaluation and other eligible
                  PT services may be covered or reimbursable after your
                  deductible is met. Coverage depends on your individual plan.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section
        id="approach"
        className="scroll-mt-24 border-b border-black/10 bg-white py-10 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:items-end">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#a6441d]">
                {page.concernLabel}
              </p>
              <h2 className="mt-5 text-balance font-display text-[clamp(2.7rem,5.5vw,5.8rem)] font-bold leading-[0.92] tracking-[-0.065em]">
                {page.conditionHeading}
              </h2>
            </div>
            <div>
              <p className="max-w-2xl text-pretty text-lg leading-8 text-[#61666e]">
                {page.conditionIntro}
              </p>
              <ul className="mt-7 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {page.assessmentPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 border-t border-black/10 pt-3 text-sm text-[#61666e]"
                  >
                    <span className="mt-1 text-[#a6441d]" aria-hidden="true">
                      ↗
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 divide-y divide-black/15 border-y border-black/15">
            {page.steps.map((step, index) => (
              <details key={step.number} className="group">
                <summary className="flex cursor-pointer list-none items-center gap-4 py-5 text-lg font-medium">
                  <span className="font-mono text-sm text-[#963c17]">
                    {step.number}
                  </span>
                  {step.title}
                  <span
                    className="ml-auto text-2xl group-open:rotate-45"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>
                <div className="grid items-center gap-6 pb-8 md:grid-cols-2">
                  <p className="max-w-xl leading-7">{step.description}</p>
                  {step.image && (
                    <TreatmentImage
                      image={step.image}
                      label={step.visualNote}
                      index={index}
                    />
                  )}
                </div>
              </details>
            ))}
          </div>
          {page.steps.length < 6 && (
            <div className="mt-20 border-l-2 border-[#a6441d] bg-[#f6f2eb] p-7 sm:p-10">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#a6441d]">
                06 · Rebuild
              </p>
              <h3 className="mt-3 font-display text-3xl font-bold tracking-[-0.045em]">
                What comes next?
              </h3>
              <p className="mt-4 max-w-3xl text-base leading-7 text-[#61666e] sm:text-lg sm:leading-8">
                {page.rehabCopy}
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="border-b border-black/10 bg-[#f6f2eb] py-10 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#a6441d]">
              How it works
            </p>
            <h2 className="mt-5 max-w-[12ch] text-balance font-display text-[clamp(2.6rem,5vw,5rem)] font-bold leading-[0.95] tracking-[-0.06em]">
              Mechanical energy. Clinical context.
            </h2>
          </div>
          <div>
            <p className="max-w-2xl text-pretty text-lg leading-8 text-[#61666e]">
              Shockwave therapy delivers acoustic mechanical energy into
              musculoskeletal tissue. The stimulus may influence processes
              involved in pain modulation, cellular signaling,
              circulation-related responses, and tissue remodeling.
            </p>
            <p className="mt-5 max-w-2xl text-pretty text-base leading-7 text-[#61666e]">
              It is not appropriate for every condition or every patient.
              Treatment begins with an assessment to determine whether shockwave
              is appropriate and which tissues or regions should be addressed.
            </p>
            <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                "Mechanical stimulus",
                "Biological response",
                "Pain modulation",
                "Tissue remodeling",
              ].map((item, index) => (
                <div key={item} className="border-t border-black/15 pt-3">
                  <span className="font-mono text-[9px] text-[#a6441d]">
                    0{index + 1}
                  </span>
                  <p className="mt-1 text-sm font-medium leading-5">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-black/10 bg-white py-10 sm:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#a6441d]">
              Two technologies · Different roles
            </p>
            <h2 className="mt-5 text-balance font-display text-[clamp(2.6rem,5vw,5rem)] font-bold leading-[0.95] tracking-[-0.06em]">
              Broad when the region matters. Focused when precision matters.
            </h2>
          </div>
          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            <article className="group overflow-hidden border border-black/10 bg-[#f6f2eb]">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src="/assets/radial-shockwave-therapy-nyc.png"
                  alt="Radial shockwave equipment used at YW Physical Therapy"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.025]"
                />
              </div>
              <div className="p-7 sm:p-9">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#a6441d]">
                  Radial shockwave · Treat the region
                </p>
                <h3 className="mt-4 font-display text-3xl font-bold tracking-[-0.045em]">
                  Broader regional treatment.
                </h3>
                <p className="mt-4 text-base leading-7 text-[#61666e]">
                  Radial shockwave distributes mechanical energy across a
                  broader treatment area. It may be considered when surrounding
                  muscle, fascia, or a larger symptomatic region is relevant.
                </p>
              </div>
            </article>
            <article className="group overflow-hidden border border-black/10 bg-[#101114] text-white">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src="/assets/focused-shockwave-therapy-nyc.png"
                  alt="Focused shockwave equipment used at YW Physical Therapy"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.025]"
                />
              </div>
              <div className="p-7 sm:p-9">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#ff9865]">
                  Focused shockwave · Target the area
                </p>
                <h3 className="mt-4 font-display text-3xl font-bold tracking-[-0.045em]">
                  More localized targeting.
                </h3>
                <p className="mt-4 text-base leading-7 text-white/65">
                  Focused shockwave allows treatment to be directed toward a
                  more localized and potentially deeper target when the
                  assessment identifies a specific treatment site.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="border-b border-black/10 bg-[#101114] py-20 text-white sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#ff9865]">
              Why YW Physical Therapy
            </p>
            <h2 className="mt-5 max-w-[11ch] text-balance font-display text-[clamp(2.7rem,5.4vw,5.6rem)] font-bold leading-[0.94] tracking-[-0.065em]">
              Technology is only part of the treatment.
            </h2>
          </div>
          <div>
            <p className="text-lg leading-8 text-white/65">
              Devices do not determine where treatment should be applied, which
              type of shockwave should be used, or what should happen afterward.
              Clinical reasoning matters.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-px bg-white/15 sm:grid-cols-3">
              {[
                "Symptomatic tissue",
                "Surrounding region",
                "Movement",
                "Functional loading",
                "Activity demands",
                "Rehab progression",
              ].map((item) => (
                <div
                  key={item}
                  className="bg-[#101114] p-4 text-sm text-white/70"
                >
                  {item}
                </div>
              ))}
            </div>
            <div className="mt-9 border-t border-white/15 pt-6">
              <p className="font-display text-xl font-bold">
                Yu-Kuang (Eric) Wu, PT, PhD
              </p>
              <p className="mt-1 text-sm text-white/55">
                Doctor of Physical Therapy-led care with a rehabilitation
                science background.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-black/10 bg-[#f6f2eb] py-10 sm:py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#a6441d]">
            Clinical fit comes first
          </p>
          <h2 className="mt-5 text-balance font-display text-[clamp(2.7rem,5vw,5rem)] font-bold leading-[0.95] tracking-[-0.06em]">
            Is shockwave right for you?
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-8 text-[#61666e]">
            {page.candidateCopy}
          </p>
        </div>
      </section>

      <section className="bg-[#a6441d] py-20 text-white sm:py-28">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/70">
            Assessment before technology
          </p>
          <h2 className="mx-auto mt-5 max-w-[15ch] text-balance font-display text-[clamp(2.8rem,6vw,6rem)] font-bold leading-[0.92] tracking-[-0.065em]">
            Find out whether shockwave fits your condition.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-8 text-white/75">
            Treatment begins with understanding the presentation—not simply
            applying a device to the painful area.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <BookingButton
              label="Check availability"
              className="w-full !bg-white !px-7 !py-3.5 !text-[#101114] hover:!bg-[#e9edf2] sm:w-auto"
            />
            <Link
              href="/insurance-pricing"
              className="inline-flex min-h-11 w-full items-center justify-center rounded-full border border-white/40 px-7 py-3 text-sm font-medium transition-colors hover:bg-white/10 sm:w-auto"
            >
              Review Pricing
            </Link>
          </div>
          <p className="mt-9 font-mono text-[10px] uppercase leading-6 tracking-[0.15em] text-white/65">
            YW Physical Therapy · 224 W 35th St #301-5 · New York, NY · Near
            Penn Station
          </p>
        </div>
      </section>

      <div
        hidden={!showDock}
        data-area="shockwave-mobile"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-black/10 bg-white/95 p-3 shadow-[0_-10px_35px_rgba(0,0,0,0.08)] backdrop-blur-md md:hidden"
      >
        <BookingButton
          label="Check availability"
          className="flex w-full justify-center !bg-[#a6441d] !py-3 !text-white hover:!bg-[#803212]"
        />
      </div>
    </div>
  );
}
