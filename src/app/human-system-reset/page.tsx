import { Care, Opening, Close, hrv } from "@/components/Care";
import { recoverySessions, recoveryWellnessPricing } from "@/data/visits";
import Film from "@/components/home/Film";
export default function Reset() {
  return (
    <Care area="recovery">
      <Opening
        tag="Human System Reset™ · Midtown Manhattan"
        title="Recovery"
        accent="& Wellness."
        film="compression_redlight"
        href="#method"
        cta="Compare sessions"
      >
        Choose a recovery session for tired legs, a demanding training week or
        time to unwind. All wellness visits are self-pay.
      </Opening>
      <section id="method" className="pad pair light">
        <div>
          <span className="tag">01 / Muscle recovery</span>
          <h2>Recovery Reset</h2>
          <p>Choose your time and preferred combination of tools.</p>
          <a className="pill" href="/book/">
            Book a Reset visit ↗
          </a>
        </div>
        <div>
          {recoverySessions.map((r) => (
            <article key={r.name}>
              <h3>{r.name}</h3>
              <p>
                {r.minutes} minutes · ${r.price}
                <br />
                {r.desc}
              </p>
            </article>
          ))}
        </div>
      </section>
      <section className="pair pad">
        <figure>
          <Film name="redlight_bed" label="Red-light bed" />
          <figcaption>AI-generated demonstration</figcaption>
        </figure>
        <div>
          <span className="tag">02 / Recovery readiness</span>
          <h2>Neural Regulation</h2>
          <p>60 minutes · {recoveryWellnessPricing[0].price}</p>
          <p>
            Compare heart rate variability before and after guided relaxation.
            Review your Human System Profile™ with Dr. Wu.
          </p>
          <a className="pill" href={hrv}>
            Book Neural Regulation ↗
          </a>
          <p>
            <a href="/neural-regulation/">Explore the session →</a>
          </p>
          <a href="/human-system-reset-assessment/">
            Take the recovery screening →
          </a>
        </div>
      </section>
      <section className="pad light">
        <h2>Dealing with pain or an injury?</h2>
        <a href="/physical-therapy-near-penn-station/">
          Start with physical therapy →
        </a>
      </section>
      <Close />
    </Care>
  );
}
