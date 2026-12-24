import { Care, Opening, Questions, Close } from "@/components/Care";
import {
  physicalTherapyPricing,
  recoveryWellnessPricing,
  recoverySessions,
} from "@/data/visits";
const faqs = [
  {
    q: "Do I need a referral?",
    a: "Most patients in New York State can see a physical therapist directly without a referral — this is called Direct Access. Some insurance plans require a referral for coverage; Dr. Wu will let you know if yours does.",
  },
  {
    q: "How do I know if my plan has out-of-network benefits?",
    a: 'The easiest way is to call the member services number on the back of your insurance card and ask: "Do I have out-of-network physical therapy benefits?" If yes, ask about your out-of-network deductible and reimbursement percentage. I\'ll provide a Superbill after each visit so you can submit for reimbursement.',
  },
  {
    q: "Can I use HSA/FSA?",
    a: "Yes — physical therapy is an approved HSA/FSA expense. Both self-pay sessions and insurance copays are eligible.",
  },
  {
    q: "Are the advanced technologies (shockwave, laser) covered?",
    a: "Shockwave is a self-pay service. If your plan includes applicable physical therapy benefits, evaluations and other eligible PT services may be covered or reimbursable after your deductible is met. Coverage depends on your individual plan.",
  },
  {
    q: "What if I have Aetna, Anthem, UnitedHealthcare, or Oscar?",
    a: "Some plans under these carriers may be covered through my third-party billing partner. Reach out and share your plan details — I'll check and get back to you within a few business days.",
  },
];

export default function Pricing() {
  return (
    <Care area="pricing">
      <Opening
        tag="Midtown Manhattan · YW Physical Therapy"
        title="Pricing &"
        accent="insurance."
        href="/book/"
        cta="Book a visit"
        media={
          <div className="tools">
            <a href="/shockwave-therapy-nyc/">Shockwave visit details →</a>
            <a href="#pt">Physical Therapy ↓</a>
            <a href="#recovery">Recovery & Wellness ↓</a>
            <a href="#insurance">Check insurance benefits ↓</a>
          </div>
        }
      >
        PT evaluation · $200. Follow-up PT · $150.
        <br />
        <br />
        <strong>Shockwave · Self-pay</strong>
        <br />
        Focused shockwave only · $150 per area.
        <br />
        Initial evaluation + shockwave for one area · $200 total.
      </Opening>
      <section className="pad light" id="pt">
        <h2>Physical Therapy</h2>
        <p>
          If you use insurance for PT,{" "}
          <a href="/shockwave-therapy-nyc/">focused shockwave</a> is a
          separate self-pay charge. The $60 laser and radial shockwave
          session does not include focused shockwave.
        </p>
        {physicalTherapyPricing.map((r) => (
          <details key={r.service}>
            <summary>
              <span className="rate">{r.price}</span>
              {r.service}
            </summary>
            <p>
              {r.tag} · {r.desc}
            </p>
          </details>
        ))}
      </section>
      <section className="pad light" id="recovery">
        <span className="tag">Self-pay</span>
        <h2>Recovery & Wellness</h2>
        {recoverySessions.map((r) => (
          <details key={r.name}>
            <summary>
              <span className="rate">${r.price}</span>
              {r.name} · {r.minutes} min
            </summary>
            <p>{r.desc}</p>
          </details>
        ))}
        {recoveryWellnessPricing.map((r) => (
          <details key={r.service}>
            <summary>
              <span className="rate">{r.price}</span>
              {r.service}
            </summary>
            <p>{r.desc}</p>
          </details>
        ))}
        <p>
          <a href="/human-system-reset/">Compare recovery visits →</a>
        </p>
      </section>
      <section id="insurance" className="pad">
        <h2>Check your benefits</h2>
        <p>
          Coverage depends on your plan. Ask about out-of-network reimbursement,
          a superbill or help submitting your claim.
        </p>
        <a
          className="pill"
          href="https://docs.google.com/forms/d/e/1FAIpQLScqejyOiePPbtYuqYxp8nyU72RRFlQv6encnne7-noMVKlexA/viewform?usp=header"
        >
          Request insurance verification ↗
        </a>
      </section>
      <Questions items={faqs} />
      <Close />
    </Care>
  );
}
