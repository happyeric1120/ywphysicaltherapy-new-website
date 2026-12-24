import ClinicDirections from "@/components/ClinicDirections";
import { CareHeader } from "@/components/Care";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Physical Therapy & Shockwave Therapy in Midtown NYC | YW Physical Therapy",
  description:
    "Spend 50 minutes one-on-one with Dr. Wu near Penn Station. Explore physical therapy, focused shockwave, visit fees and insurance options in Midtown Manhattan.",
  keywords:
    "physical therapy NYC, movement analysis NYC, shockwave therapy NYC, Human System Reset, recovery assessment NYC, physical therapy Midtown Manhattan",
  alternates: {
    canonical: "https://ywphysicaltherapy.com",
  },
  openGraph: {
    title: "Physical Therapy & Shockwave Therapy | YW Physical Therapy NYC",
    description:
      "One-on-one care with Dr. Wu near Penn Station. See what happens at your first visit, compare prices and book a time.",
    url: "https://ywphysicaltherapy.com",
    siteName: "YW Physical Therapy",
    type: "website",
  },
};

import Film from "@/components/home/Film";
import { BOOKING_URL } from "@/components/BookingButton";
import Image from "next/image";
import "./home.css";

const pt = "/physical-therapy-near-penn-station/",
  reset = "/human-system-reset/",
  bio = "/about-dr-eric-wu/",
  pricing = "/insurance-pricing/";
const maps = "https://maps.app.goo.gl/o1A2ubZQXV9teScC6";
const reviews = [
  [
    "MC C",
    "The focused shockwave has been the only modality to help, and YW knows what he is doing.",
  ],
  [
    "Shao Yun Hsu",
    "I had shoulder and arm pain from sitting at my desk too much, and nothing was helping. Eric used shockwave therapy and it made a huge difference.",
  ],
  [
    "Chieh Hsiung",
    "Eric helped me get back on my feet after a sprained ankle.",
  ],
];
export default function HomePage() {
  return (
    <div className="yw">
      <CareHeader />
      <section className="hero" data-area="hero">
        <Film label="Knee assessment, laser and exercise demonstration" />
        <div className="lead">
          <span className="tag">Midtown Manhattan · Near Penn Station</span>
          <h1>
            One-on-one
            <br />
            <i>physical therapy.</i>
          </h1>
          <p>
            Every PT visit is 50 minutes with Dr. Wu. Together, you’ll work
            on the movements that hurt and track what gets easier.
          </p>
          <div className="actions">
            <a className="pill" href={BOOKING_URL}>Book a PT evaluation ↗</a>
            <a href="/shockwave-therapy-nyc/">Shockwave &amp; pricing →</a>
          </div>
        </div>
      </section>
      <aside>
        <a data-review href={maps}>
          ★ Google reviews
        </a>
        <span>PT evaluation · $200</span>
        <a href={pricing}>Fees &amp; insurance →</a>
      </aside>
      <section data-area="concerns" className="light concerns">
        <div>
          <h2>What brings you in?</h2>
          <p>Unsure where to start? Book a PT evaluation. Dr. Wu will help
            you decide which treatment fits.</p>
          <a href={pt}>What to expect at your first visit →</a>
        </div>
        <div className="concern-links">
          {[
            ["Heel pain", "shockwave-plantar-fasciitis-nyc"],
            ["Tendon pain", "shockwave-tendon-pain-nyc"],
            ["Knee pain", "knee-pain-nyc"],
            ["Shoulder pain", "shoulder-pain-nyc"],
            ["Back pain", "back-pain-nyc"],
            ["Neck pain", "neck-pain-nyc"],
            ["Hip pain", "hip-pain-nyc"],
            ["Sports injury", "sports-injury-nyc"],
            ["Recovery", "human-system-reset"],
          ].map(([label, path]) => (
            <a key={path} href={"/" + path + "/"}>
              {label}
              <span>↗</span>
            </a>
          ))}
        </div>
      </section>
      <section className="pair pad" id="about" data-area="about">
        <Image
          src="/clinic/dr-wu.webp"
          width={960}
          height={1280}
          alt="Dr. Yu-Kuang Wu in the Midtown treatment room"
        />
        <div>
          <span className="tag">Your physical therapist</span>
          <h2>Dr. Yu-Kuang Wu,<br /><i>PT, PhD</i></h2>
          <p>
            I’m Eric. I see one patient at a time, from the first evaluation
            through the last visit. My research focused on how people regain
            movement.
          </p>
          <p>
            If your knee hurts on the stairs, we’ll start with a step.
            I’ll watch how you move, guide you through an exercise and
            check that same step again to see what’s changed.
          </p>
          <a href={bio}>Meet Dr. Wu →</a>
        </div>
      </section>
      <section className="pair feature" data-area="shockwave-feature">
        <figure className="sw-demo">
          <Film name="shockwave_with_pt" label="Shockwave therapy" />
          <figcaption>AI-generated demonstration</figcaption>
        </figure>
        <div className="pad">
          <span className="tag">Focused &amp; radial shockwave</span>
          <h2>
            Shockwave
            <br />
            <i>therapy.</i>
          </h2>
          <p>
            If heel or tendon pain keeps coming back, Dr. Wu can check
            whether shockwave makes sense for you.
          </p>
          <p>
            Focused shockwave alone · $150 per area
            <br />
            Evaluation + focused shockwave for one area · $200 total
          </p>
          <p>Using insurance for PT? Shockwave is a separate self-pay charge.</p>
          <a className="pill" href="/shockwave-therapy-nyc/">
            See how shockwave works →
          </a>
        </div>
      </section>
      <section className="pad" data-area="reviews">
        <a className="tag" data-review href={maps}>
          ★ Google reviews ↗
        </a>
        <div className="quotes">
          {reviews.map(([author, text]) => (
            <blockquote key={author}>
              “{text}”<strong>{author}</strong>
            </blockquote>
          ))}
        </div>
        <small>
          Individual experiences and results may vary. Testimonials reflect
          personal experiences and are not a guarantee of future outcomes.
        </small>
      </section>
      <section className="pair pad light" id="session" data-area="session">
        <div>
          <span className="tag">Your first visit</span>
          <h2>What should I book?</h2>
          <p>
            For pain or an injury, start with a 50-minute PT evaluation.
            Dr. Wu will help you choose the next step. For muscle recovery
            after training, explore recovery and wellness visits.
          </p>
          <a className="pill" href="/book/">Book a visit →</a>
        </div>
        <div className="tools">
          <a href={pt}>Physical therapy <span>→</span></a>
          <a href="/shockwave-therapy-nyc/">Shockwave therapy <span>→</span></a>
          <a href="/ai-movement-evaluation/">AI movement assessment <span>→</span></a>
          <a href={reset}>Recovery &amp; wellness <span>→</span></a>
          <a href={pricing}>Fees &amp; insurance <span>→</span></a>
        </div>
      </section>
      <section className="pair pad" id="visit" data-area="visit">
        <div>
          <span className="tag">Two blocks from Penn Station</span>
          <h2>Visit Midtown</h2>
          <a href={maps}>224 W 35th St #301-5, New York, NY 10001 ↗</a>
          <p>
            Mon, Wed, Fri 10am–4pm · Thu 10am–7pm
            <br />1 / 2 / 3 · A / C / E · B / D / F / M · N / Q / R / W
          </p>
          <a href="tel:3475715717">347-571-5717</a> ·{" "}
          <a href="mailto:info@ywphysicaltherapy.com">Email us</a>
          <p>
            <a className="pill" href={BOOKING_URL}>
              Book a PT evaluation ↗
            </a>
          </p>
        </div>
        <ClinicDirections />
      </section>
    </div>
  );
}
