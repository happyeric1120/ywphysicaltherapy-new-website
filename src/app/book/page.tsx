import { Care, Opening, hrv } from "@/components/Care";
import { BOOKING_URL } from "@/components/BookingButton";
export default function Book() {
  return (
    <Care area="book">
      <Opening
        title="Book"
        accent="a visit."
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
            <h3>Neural Regulation</h3>
            <p>For an HRV and recovery visit, use the dedicated schedule.</p>
            <a href={hrv}>Open HRV calendar ↗</a>
          </div>
        }
      >
        PT and shockwave evaluations share one calendar. Look for “Physical
        Therapy Session.” New visits start with an evaluation.
        <br />
        <br />
        <strong>Initial PT evaluation · $200</strong>
        <br />
        Shockwave · $200 first visit for one area, $150 per area for follow-ups.
        Shockwave is self-pay.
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
      <section className="pad pair">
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
        <iframe
          title="Clinic map"
          loading="lazy"
          src="https://www.google.com/maps?q=YW%20Physical%20Therapy%2C%20224%20W%2035th%20St%20New%20York%2C%20NY%2010001&output=embed"
        />
      </section>
    </Care>
  );
}
