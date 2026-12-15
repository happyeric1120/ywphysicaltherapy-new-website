"use client";

import { motion } from "framer-motion";
import BookingButton from "@/components/BookingButton";
import Link from "next/link";

const physicalTherapyPricing = [
  {
    service: "PT Evaluation",
    price: "$200",
    tag: "Insurance-eligible",
    desc: "Full-body movement screening + AI scan + personalized treatment roadmap. First step in the Human System Reset™ protocol.",
  },
  {
    service: "Follow-Up PT Session (60 min)",
    price: "$150",
    tag: "Insurance-eligible",
    desc: "Manual therapy, mobility training, neuromuscular retraining, and technology application. Always one-on-one with Dr. Wu.",
  },
  {
    service: "Shockwave Care — One Treatment Area",
    price: "$150",
    tag: "Self-pay only",
    desc: "Focused shockwave with radial shockwave when indicated, Class IV laser post-shockwave care, Rapid Release, and guided exercise included when clinically appropriate. The required first evaluation and treatment visit is $200.",
  },
  {
    service: "Laser + Radial Shockwave — Standalone Session",
    price: "$60",
    tag: "Self-pay only",
    desc: "A 30-minute combination session with Class IV laser and radial shockwave. This option does not include focused shockwave and is separate from the $150 focused shockwave care service.",
  },
  {
    service: "AI Movement Assessment Only",
    price: "$100",
    tag: "Self-pay only",
    desc: "10-movement AI scan + auto-generated corrective exercise plan. Great for injury prevention and movement baselines.",
  },
];

const recoveryWellnessPricing = [
  {
    service: "Movement Analysis (ClassPass · 30 min)",
    price: "$100",
    tag: "Self-pay only",
    desc: "Explore your movement patterns, balance, and mobility with an AI-assisted movement scan.",
  },
  {
    service: "Neural Regulation (60 min)",
    price: "$150",
    tag: "Self-pay only",
    desc: "HRV-based Human System Profile™, guided recovery-focused support session, and post-session reassessment. Wellness-focused and self-pay.",
  },
];

const recoverySessions = [
  { name: "Recovery Reset", minutes: 30, price: 100, desc: "Theragun percussion across the major muscle groups, with pressure adjusted to your comfort." },
  { name: "Recovery Reset + Scraping", minutes: 45, price: 125, desc: "Theragun percussion followed by heated scraping (IASTM) on tight areas. Scraping may leave temporary marks." },
  { name: "Recovery Reset Complete", minutes: 60, price: 150, desc: "Theragun percussion, heated scraping, and smart cupping. Scraping and cupping may leave temporary marks." },
];

const coverageOptions = [
  {
    title: "Out-of-Network Benefits",
    icon: "◎",
    body: "If your plan includes out-of-network benefits (most PPO plans do), you can still use your insurance. You pay at the time of your visit, and I'll either provide a Superbill for you to submit yourself, or I can help submit the claim on your behalf — whichever is easier for you.",
  },
  {
    title: "HSA / FSA",
    icon: "◎",
    body: "Physical therapy is an approved HSA and FSA expense. You can use your HSA or FSA card directly at checkout — no extra paperwork needed.",
  },
  {
    title: "Aetna, Anthem, UnitedHealthcare, or Oscar",
    icon: "◎",
    body: "Some plans under these carriers may be covered through my third-party billing partner. Just reach out and share your plan details — I'll look into it and let you know within a few business days.",
  },
];

const faqs = [
  {
    q: "Do I need a referral?",
    a: "Most patients in New York State can see a physical therapist directly without a referral — this is called Direct Access. Some insurance plans require a referral for coverage; Dr. Wu will let you know if yours does.",
  },
  {
    q: "How do I know if my plan has out-of-network benefits?",
    a: "The easiest way is to call the member services number on the back of your insurance card and ask: \"Do I have out-of-network physical therapy benefits?\" If yes, ask about your out-of-network deductible and reimbursement percentage. I'll provide a Superbill after each visit so you can submit for reimbursement.",
  },
  {
    q: "Can I use HSA/FSA?",
    a: "Yes — physical therapy is an approved HSA/FSA expense. Both self-pay sessions and insurance copays are eligible.",
  },
  {
    q: "Are the advanced technologies (shockwave, TECAR, laser) covered?",
    a: "Shockwave and TECAR are self-pay services. If your plan includes applicable physical therapy benefits, evaluations and other eligible PT services may be covered or reimbursable after your deductible is met. Coverage depends on your individual plan.",
  },
  {
    q: "What if I have Aetna, Anthem, UnitedHealthcare, or Oscar?",
    a: "Some plans under these carriers may be covered through my third-party billing partner. Reach out and share your plan details — I'll check and get back to you within a few business days.",
  },
];

export default function InsurancePricingPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-24 bg-brand-black text-center">
        <div className="max-w-4xl mx-auto px-6">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            className="type-label text-brand-gold mb-5"
          >
            Transparent Pricing · YW Physical Therapy
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="type-display-l text-brand-white mb-6"
          >
            Insurance & Pricing
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="type-body-l text-brand-muted max-w-2xl mx-auto"
          >
            Whether you&apos;re using insurance or paying out of pocket, you receive the same
            one-on-one care from Dr. Wu — no compromise on quality based on payment method.
          </motion.p>
        </div>
      </section>

      {/* Insurance */}
      <section className="py-24 bg-brand-surface border-y border-brand-border">
        <div className="max-w-5xl mx-auto px-6">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="type-label text-brand-gold mb-4"
          >
            Insurance Coverage
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="type-display-m text-brand-white mb-6"
          >
            How Insurance Works Here
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.14 }}
            className="type-body-l text-brand-muted mb-10 max-w-2xl"
          >
            I&apos;m an out-of-network provider — which sounds complicated, but for most people
            it&apos;s actually pretty straightforward. Here&apos;s how you can still get coverage:
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.18 }}
            className="type-body-m text-brand-white mb-10 max-w-3xl p-5 border border-brand-gold/20 bg-brand-black"
            style={{ borderRadius: "2px" }}
          >
            Standard physical therapy can be billed to insurance (out-of-network) or paid out of pocket.
            Recovery & Wellness services are self-pay only.
          </motion.p>

          <div className="space-y-4 mb-10">
            {coverageOptions.map((opt, i) => (
              <motion.div
                key={opt.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="p-7 border border-brand-border bg-brand-black"
                style={{ borderRadius: "2px" }}
              >
                <h3 className="font-body font-medium text-brand-white text-base mb-2">{opt.title}</h3>
                <p className="font-body text-brand-muted text-sm leading-relaxed">{opt.body}</p>
              </motion.div>
            ))}
          </div>

          <div className="p-8 border border-brand-gold/20 bg-brand-black max-w-2xl" style={{ borderRadius: "2px" }}>
            <p className="type-label text-brand-gold mb-3">Not Sure What You Have?</p>
            <p className="type-body-m text-brand-muted mb-5">
              No worries — just reach out and share your insurance card info. I&apos;ll take a
              look and let you know what your options are.
            </p>
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLScqejyOiePPbtYuqYxp8nyU72RRFlQv6encnne7-noMVKlexA/viewform?usp=header"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block font-body text-sm font-medium px-6 py-2.5 border border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-brand-black transition-all duration-200"
              style={{ borderRadius: "2px" }}
            >
              Contact Us About Coverage →
            </a>
          </div>
        </div>
      </section>

      {/* Physical Therapy Pricing */}
      <section className="py-24 bg-brand-black">
        <div className="max-w-5xl mx-auto px-6">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="type-label text-brand-gold mb-4"
          >
            Physical Therapy
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="type-display-m text-brand-white mb-4"
          >
            Physical Therapy — Pricing
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.14 }}
            className="type-body-l text-brand-muted mb-10 max-w-2xl"
          >
            PT evaluations and follow-up PT sessions may be billed through out-of-network benefits.
            Shockwave care, other standalone technology services, and AI Movement Assessment Only are self-pay.
          </motion.p>

          <div className="space-y-3">
            {physicalTherapyPricing.map((row, i) => (
              <motion.div
                key={row.service}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="grid md:grid-cols-[1fr_auto_2fr] gap-6 items-start p-7 border border-brand-border bg-brand-surface hover:border-brand-gold/20 transition-colors"
                style={{ borderRadius: "2px" }}
              >
                <div>
                  <h3 className="font-body font-medium text-brand-white text-sm mb-1">{row.service}</h3>
                  <span
                    className="type-tag text-brand-muted px-2.5 py-1 border border-brand-border bg-brand-black inline-block"
                    style={{ borderRadius: "999px" }}
                  >
                    {row.tag}
                  </span>
                </div>
                <div className="md:text-right">
                  <span className="font-display font-bold text-brand-gold text-2xl">{row.price}</span>
                </div>
                <p className="type-body-m text-brand-muted">{row.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Shockwave pricing note */}
          <div className="mt-8 p-7 border border-brand-gold/20 bg-brand-surface" style={{ borderRadius: "2px" }}>
            <p className="type-label text-brand-gold mb-3">Shockwave: What the Price Includes</p>
            <p className="type-body-m text-brand-muted mb-3">
              The first shockwave visit is <strong className="text-brand-white">$200</strong> because a clinical evaluation is required. Follow-up shockwave care is <strong className="text-brand-white">$150 per treatment area</strong>.
            </p>
            <ul className="space-y-2 font-body font-light text-brand-muted text-sm">
              <li className="flex gap-2"><span className="text-brand-gold shrink-0">—</span>
                <span>Focused shockwave, with radial shockwave added when clinically indicated</span>
              </li>
              <li className="flex gap-2"><span className="text-brand-gold shrink-0">—</span>
                <span>Class IV laser post-shockwave care, Rapid Release, and guided exercise included when appropriate</span>
              </li>
            </ul>
            <p className="type-body-m text-brand-muted mt-4">
              Shockwave remains self-pay. Depending on your plan, the evaluation and other eligible PT services may be covered or reimbursable after your deductible is met.
            </p>
            <p className="type-body-m text-brand-muted mt-4 border-t border-brand-border pt-4">
              The separate <strong className="text-brand-white">$60 Laser + Radial Shockwave session</strong> does not include focused shockwave. It is not the same service as the $150 focused shockwave care visit.
            </p>
          </div>
        </div>
      </section>

      {/* Recovery & Wellness Pricing */}
      <section className="py-24 bg-brand-surface border-y border-brand-border">
        <div className="max-w-5xl mx-auto px-6">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="type-label text-brand-gold mb-4"
          >
            Recovery & Wellness
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="type-display-m text-brand-white mb-4"
          >
            Recovery & Wellness — Pricing
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.14 }}
            className="type-body-l text-brand-muted mb-10 max-w-2xl"
          >
            Wellness-focused services. Self-pay only — not billed to insurance.
          </motion.p>

          <div className="space-y-3">
            {recoveryWellnessPricing.map((row, i) => (
              <motion.div
                key={row.service}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="grid md:grid-cols-[1fr_auto_2fr] gap-6 items-start p-7 border border-brand-border bg-brand-black hover:border-brand-gold/20 transition-colors"
                style={{ borderRadius: "2px" }}
              >
                <div>
                  <h3 className="font-body font-medium text-brand-white text-sm mb-1">{row.service}</h3>
                  <span
                    className="type-tag text-brand-muted px-2.5 py-1 border border-brand-border bg-brand-surface inline-block"
                    style={{ borderRadius: "999px" }}
                  >
                    {row.tag}
                  </span>
                </div>
                <div className="md:text-right">
                  <span className="font-display font-bold text-brand-gold text-2xl">{row.price}</span>
                </div>
                <p className="type-body-m text-brand-muted">{row.desc}</p>
              </motion.div>
            ))}
          </div>
          <h3 className="type-display-m text-brand-white mt-14 mb-4">Recovery Sessions (wellness)</h3>
          <p className="type-body-l text-brand-muted max-w-3xl mb-7">
            Your therapist works with you hands-on in a private room for the entire session.
            A mat provides PEMF, heat, and red and near-infrared light throughout all three options.
          </p>
          <div className="grid md:grid-cols-3 gap-3">
            {recoverySessions.map(({ name, minutes, price, desc }) => (
              <article key={name} className="p-7 border border-brand-border bg-brand-black">
                <p className="type-tag text-brand-muted">{minutes} min · Self-pay only</p>
                <h4 className="font-body font-medium text-brand-white mt-4">{name}</h4>
                <p className="font-display font-bold text-brand-gold text-2xl my-3">${price}</p>
                <p className="type-body-m text-brand-muted">{desc}</p>
              </article>
            ))}
          </div>
          <p className="type-body-m text-brand-muted mt-6 max-w-3xl">
            These sessions are for wellness and comfort. They are not medical treatment and do not include a physical therapy evaluation.
            If you have an injury or ongoing pain, please <Link href="/book" className="text-brand-gold underline">book a physical therapy visit</Link> so we can evaluate it properly.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-brand-surface border-t border-brand-border">
        <div className="max-w-3xl mx-auto px-6">
          <p className="type-label text-brand-gold mb-4">Questions</p>
          <h2 className="type-display-m text-brand-white mb-10">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <details
                key={i}
                className="group border border-brand-border bg-brand-black open:border-brand-gold/25 transition-colors"
                style={{ borderRadius: "2px" }}
              >
                <summary className="cursor-pointer px-6 py-4 font-body text-brand-white font-light text-sm flex items-center justify-between gap-4 list-none select-none">
                  <span>{faq.q}</span>
                  <span className="shrink-0 text-brand-gold text-lg leading-none group-open:rotate-45 transition-transform duration-200">+</span>
                </summary>
                <p className="px-6 pb-5 font-body font-light text-brand-muted text-sm leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-brand-black text-center">
        <div className="max-w-3xl mx-auto px-6">
          <p className="type-label text-brand-gold mb-5">Get Started</p>
          <h2 className="type-display-m text-brand-white mb-6">
            Have Questions? I&apos;ll Help You Figure It Out.
          </h2>
          <p className="type-body-l text-brand-muted mb-4">
            <a href="tel:3475715717" className="text-brand-white hover:text-brand-gold transition-colors">347-571-5717</a>
          </p>
          <p className="type-body-l text-brand-muted mb-10">
            <a href="mailto:info@ywphysicaltherapy.com" className="text-brand-white hover:text-brand-gold transition-colors">info@ywphysicaltherapy.com</a>
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <BookingButton variant="primary" label="Book Your Session" />
            <Link
              href="/about-dr-eric-wu"
              className="inline-block font-body font-medium text-sm tracking-wide px-7 py-3 border border-brand-white/20 text-brand-white hover:border-brand-gold hover:text-brand-gold transition-all duration-300"
              style={{ borderRadius: "2px" }}
            >
              About Dr. Wu →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
