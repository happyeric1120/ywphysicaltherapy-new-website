import type { Metadata } from "next";
import ServicePageShell from "@/components/ServicePageShell";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Class IV Laser Therapy NYC | Pain & Mobility | YW Physical Therapy",
  description:
    "Explore Class IV laser therapy near Penn Station in Midtown Manhattan. Learn how Dr. Wu assesses pain and mobility, what a visit involves and what it costs.",
  alternates: { canonical: "https://ywphysicaltherapy.com/laser-therapy-nyc" },
};

const faqs = [
  {
    q: "Does laser therapy hurt?",
    a: "You wear protective eyewear and may feel warmth. Tell Dr. Wu if you feel discomfort during your session.",
  },
  {
    q: "How soon will I feel results?",
    a: "Responses vary. Dr. Wu checks how you feel and how you move after treatment and at follow-up visits.",
  },
  {
    q: "How will we track progress?",
    a: "Choose a movement you want to improve, like reaching overhead. You and Dr. Wu can compare how far you reach and how it feels over time.",
  },
  {
    q: "Can laser therapy be used for nerve pain?",
    a: "Dr. Wu evaluates your symptoms first and discusses whether laser therapy fits your care plan.",
  },
  {
    q: "Is laser covered by insurance?",
    a: "Class IV laser is available as a self-pay service. A standalone session combining laser and radial shockwave is $60 and does not include focused shockwave. Focused shockwave care is a separate service with separate pricing. See the Insurance & Pricing page for details.",
  },
];

export default function LaserTherapyNYCPage() {
  return (
    <ServicePageShell
      eyebrow="Release Phase · Human System Reset™"
      h1="Class IV Laser Therapy in Manhattan, NYC"
      lead="Dr. Wu may include laser therapy in your physical therapy plan. The goals are pain relief and more comfortable movement."
      phase="RELEASE"
      faqs={faqs}
      ctaHeading="Book a Laser Therapy Session"
    >
      {/* What is it */}
      <section className="py-24 bg-brand-black">
        <div className="max-w-5xl mx-auto px-6">
          <p className="type-label text-brand-gold mb-4">The Technology</p>
          <h2 className="type-display-m text-brand-white mb-6">What Is Class IV Laser Therapy?</h2>
          <div className="grid md:grid-cols-2 gap-8 font-body font-light text-brand-muted text-base leading-relaxed mb-10">
            <p>
              Class IV laser therapy uses a handheld device to deliver light
              to a specific area. You may also hear the term photobiomodulation (PBM).
            </p>
            <p>
              At YW, Dr. Wu starts by asking which activities hurt and checking how you move.
              Together, you decide whether to include laser therapy alongside exercise or hands-on care.
            </p>
          </div>
          <p className="type-body-m text-brand-muted">
            If you have tendon pain, plantar heel pain, shoulder stiffness or
            nerve symptoms, bring a specific example of what feels difficult
            to your evaluation.
          </p>
        </div>
      </section>

      {/* Combo with shockwave */}
      <section className="py-24 bg-brand-surface border-y border-brand-border">
        <div className="max-w-5xl mx-auto px-6">
          <p className="type-label text-brand-gold mb-4">Combination Therapy</p>
          <h2 className="type-display-m text-brand-white mb-3">Laser + Radial Shockwave: $60</h2>
          <p className="type-body-m text-brand-gold mb-8">
            Standalone combination session · Focused shockwave is not included
          </p>
          <div className="grid md:grid-cols-2 gap-8 items-start">
            <div className="space-y-4 font-body font-light text-brand-muted text-base leading-relaxed">
              <p>
                This self-pay option combines Class IV laser with radial shockwave in a single
                30-minute session. It is a separate service for people who are not receiving focused
                shockwave during that visit.
              </p>
              <p>
                Whether this combination is appropriate depends on the treatment area, your symptoms,
                and the clinical assessment. Focused shockwave care is priced separately and may
                include radial shockwave and post-shockwave laser when clinically appropriate.
              </p>
            </div>
            <div className="p-8 border border-brand-gold/25 bg-brand-black" style={{ borderRadius: "2px" }}>
              <p className="type-label text-brand-gold mb-3">What&apos;s included</p>
              <ul className="space-y-3 font-body font-light text-brand-muted text-sm">
                {[
                  "Class IV laser — targeted to inflamed area",
                  "Radial shockwave — mid-depth tissue",
                  "Post-treatment movement assessment",
                  "Guidance on home care and activity modification",
                  "Integration with your ongoing PT plan",
                ].map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-brand-gold shrink-0">—</span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6 pt-5 border-t border-brand-border">
                <span className="font-display font-bold text-brand-white text-3xl">$60</span>
                <span className="type-body-m text-brand-muted ml-2">per session</span>
                <p className="mt-3 font-body text-xs leading-relaxed text-brand-muted">
                  Does not include focused shockwave.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-12 bg-brand-black">
        <div className="max-w-5xl mx-auto px-6">
          <p className="type-body-m text-brand-muted max-w-3xl">
            Class IV laser is often paired with{" "}
            <Link href="/shockwave-therapy-nyc" className="text-brand-gold hover:text-brand-gold-light transition-colors">
              shockwave therapy
            </Link>{" "}
            as part of the{" "}
            <Link href="/physical-therapy-near-penn-station" className="text-brand-gold hover:text-brand-gold-light transition-colors">
              Human System Reset™ method
            </Link>
            . Commonly used for{" "}
            <Link href="/back-pain-nyc" className="text-brand-gold hover:text-brand-gold-light transition-colors">
              back pain
            </Link>{" "}
            and{" "}
            <Link href="/neck-pain-nyc" className="text-brand-gold hover:text-brand-gold-light transition-colors">
              neck pain
            </Link>{" "}
            in NYC office workers.
          </p>
        </div>
      </section>
    </ServicePageShell>
  );
}
