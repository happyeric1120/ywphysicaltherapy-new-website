import ClinicDirections from "@/components/ClinicDirections";
import { Care, Opening, hrv } from "@/components/Care";
import { BOOKING_URL } from "@/components/BookingButton";
export default function Book() {
  return (
    <Care area="book">
      <Opening
        title="Book your"
        accent="visit."
        tag="01 / Choose a time"
        href={BOOKING_URL}
        cta="Open booking calendar"
        media={
          <div className="info">
            <h3>Need a different time?</h3>
            <p>
              Choose “Jump to the next bookable date” in the calendar or call{" "}
              <a href="tel:3475715717">347-571-5717</a>.
            </p>
            <p>
              <a href="/shockwave-therapy-nyc/">Shockwave visit details →</a>
              <br />
              <a href="/insurance-pricing/#insurance">
                Check insurance benefits →
              </a>
            </p>
            <h3>Recovery &amp; wellness</h3>
            <p>For a heart rate variability (HRV) assessment, use the separate calendar.</p>
            <a href={hrv}>Open HRV calendar ↗</a>
            <p><a href="/human-system-reset/">Compare recovery visits →</a></p>
            <a href="tel:3475715717">Call to book Recovery Reset ↗</a>
          </div>
        }
      >
        <strong>New to the clinic? Start with a PT evaluation.</strong>
        <br />
        Self-pay evaluation · $200. If Dr. Wu recommends focused shockwave
        for one area at that visit, the total stays $200.
        <br /><br />
        Focused shockwave alone · $150 per area. If you use insurance for
        PT, shockwave is a separate self-pay charge.
        <br /><br />
        For either visit, choose “60-Minute Physical Therapy Session.”
        You’ll spend 50 minutes with Dr. Wu. The clinic reserves 10 minutes
        between visits.
      </Opening>
      <section className="pad pair light">
        <div>
          <span className="tag">02 / Before you arrive</span>
          <h2>First visit?</h2>
          <p>
            After booking, complete your intake form so Dr. Wu can review it
            before you arrive.
          </p>
          <a
            className="pill"
            href="https://fill.boloforms.com/signature/form/ywpt_intakeform"
          >
            Complete intake form ↗
          </a>
        </div>
        <div>
          <h3>Planning your visit</h3>
          <p>
            Bring comfortable clothes you can move in. Check fees and insurance
            options before your visit.
          </p>
          <a href="/insurance-pricing/">Pricing & insurance →</a>
        </div>
      </section>
      <section className="pad pair" id="directions">
        <div>
          <span className="tag">03 / Two blocks from Penn Station</span>
          <h2>Find the clinic</h2>
          <a href="https://maps.app.goo.gl/o1A2ubZQXV9teScC6">
            224 W 35th St #301-5, New York, NY 10001 ↗
          </a>
          <p>
            Mon, Wed, Fri 10am–4pm · Thu 10am–7pm
            <br />1 / 2 / 3 · A / C / E · B / D / F / M · N / Q / R / W
          </p>
          <a href="tel:3475715717">347-571-5717</a> ·{" "}
          <a href="mailto:info@ywphysicaltherapy.com">Email us</a>
        </div>
        <ClinicDirections />
      </section>
    </Care>
  );
}
