import Image from "next/image";
import { Care, Opening, Close, hrv } from "@/components/Care";
import { recoverySessions, recoveryWellnessPricing } from "@/data/visits";
import Film from "@/components/home/Film";
const sessionPhotos: Record<string, string> = {
  "Recovery Reset": "percussion",
  "Recovery Reset + Scraping": "soft-tissue",
  "Recovery Reset Complete": "cupping",
};

export default function Reset() {
  return (
    <Care area="recovery">
      <Opening
        tag="Human System Reset™ · Midtown Manhattan"
        title="Recovery"
        accent="& Wellness."
        media={
          <figure className="vertical-demo">
            <Film name="recovery_menu" label="Recovery Menu, clinic overview" />
            <figcaption>AI-generated demonstrations · Clinic overview</figcaption>
            <p>Shockwave and laser are offered through <a href="/physical-therapy-near-penn-station/">Physical Therapy</a> only.</p>
          </figure>
        }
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
          <p>Choose a session below, then call Dr. Wu to arrange a time.</p>
          <a className="pill" href="tel:3475715717">
            Call 347-571-5717 to book
          </a>
        </div>
        <div>
          {recoverySessions.map((r) => (
            <article key={r.name}>
              <div className="session-heading">
                {sessionPhotos[r.name] && (
                  <Image src={`/clinic/${sessionPhotos[r.name]}.webp`}
                    alt="" width={112} height={112} />
                )}
                <h3>{r.name}</h3>
              </div>
              <p>
                {r.minutes} minutes · ${r.price}
                <br />
                {r.desc}
              </p>
            </article>
          ))}
        </div>
      </section>
      <section id="neural-reset" className="pair pad" data-area="neural-reset">
        <figure className="vertical-demo">
          <Film name="neural_reset" label="Neural Reset session" />
          <figcaption>Neural Reset · AI-generated demonstration</figcaption>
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
      <Close href="tel:3475715717" label="Call to book a recovery visit" />
    </Care>
  );
}
