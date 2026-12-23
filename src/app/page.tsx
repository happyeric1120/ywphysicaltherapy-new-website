import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Physical Therapy, Movement Analysis & Recovery NYC | YW Physical Therapy",
  description:
    "One-on-one physical therapy, AI Movement Analysis, shockwave therapy, and recovery-focused Human System Reset™ services in Midtown Manhattan.",
  keywords:
    "physical therapy NYC, movement analysis NYC, shockwave therapy NYC, Human System Reset, recovery assessment NYC, physical therapy Midtown Manhattan",
  alternates: {
    canonical: "https://ywphysicaltherapy.com",
  },
  openGraph: {
    title: "Human System Reset™ | YW Physical Therapy NYC",
    description:
      "A Midtown Manhattan clinic for pain, recovery, movement analysis, shockwave therapy, and progress tracking.",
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
const menu = (
  <>
    <a href={pt}>Physical Therapy</a>
    <a href={reset}>Recovery & Wellness</a>
    <a href={bio}>About</a>
    <a href={pricing}>Pricing</a>
  </>
);
const steps = [
  ["Reveal", "movement_assessment", "Measure how you move."],
  ["Release", "shockwave_with_pt", "Address barriers to movement."],
  ["Restore", "exercise", "Practice control under load."],
  ["Reinforce", "running_recovered", "Build strength for everyday life."],
];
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
      <header data-area="nav">
        <Link className="mark" href="/">
          YW{" "}
          <small>
            Physical
            <br />
            Therapy
          </small>
        </Link>
        <nav>{menu}</nav>
        <a className="pill" href="/book/">
          Book ↗
        </a>
        <details>
          <summary>Menu</summary>
          <div>{menu}</div>
        </details>
      </header>
      <section className="hero" data-area="hero">
        <Film label="Knee assessment, laser and exercise demonstration" />
        <div className="lead">
          <span className="tag">Midtown Manhattan · Near Penn Station</span>
          <h1>
            Start with
            <br />
            <i>measurement.</i>
          </h1>
          <p>
            One-on-one physical therapy and recovery, guided by clinical
            assessment and AI movement analysis.
          </p>
          <div className="actions">
            <a className="pill" href={BOOKING_URL}>
              Book an assessment ↗
            </a>
            <a href="#session">See how a session works ↓</a>
          </div>
        </div>
      </section>
      <aside>
        <a data-review href={maps}>
          ★ 5.0 on Google
        </a>
        <span>One clinician, start to finish</span>
        <span>No packages, nothing à la carte</span>
      </aside>
      <section className="pad light" data-area="paths">
        <span className="tag">Choose your care</span>
        <div className="pair paths">
          {[
            [
              pt,
              "shockwave_with_pt",
              "Physical Therapy",
              "For pain and injury in your neck, back, shoulder, knee or tendons.",
            ],
            [
              reset,
              "compression_redlight",
              "Recovery & Wellness",
              "For training load, stress and fatigue.",
            ],
          ].map(([href, img, title, copy]) => (
            <a key={title} href={href}>
              <Image
                src={"/home/" + img + ".jpg"}
                width={720}
                height={900}
                alt=""
              />
              <h2>{title} ↗</h2>
              <p>{copy}</p>
            </a>
          ))}
        </div>
        <small>
          Demonstrations feature AI-generated people in clinic settings.
        </small>
      </section>
      <section className="pair feature" id="session" data-area="session">
        <Film name="redlight_bed" label="Red-light mat demonstration" />
        <div className="pad">
          <span className="tag">Human System Reset™</span>
          <h2>
            One session.
            <br />
            <i>Full stack.</i>
          </h2>
          <p>
            We start with assessment. In physical therapy, your plan may include
            hands-on care, shockwave, TECAR or laser.
          </p>
          <p>
            Full sessions close with a guided reset. Compression boots, red
            light and taVNS can also be part of a standalone recovery visit.
          </p>
          <a href={BOOKING_URL} className="pill">
            Book a Reset session ↗
          </a>
        </div>
      </section>
      <section className="pad light" data-area="method">
        <h2>The 4R Framework</h2>
        <div className="quad">
          {steps.map(([title, img, copy], i) => (
            <div key={img}>
              <Image
                src={"/home/" + img + ".jpg"}
                width={720}
                height={900}
                alt=""
              />
              <h3>
                0{i + 1} / {title}
              </h3>
              <p>{copy}</p>
            </div>
          ))}
        </div>
        <a href={pt}>Explore physical therapy →</a>
      </section>
      <section className="pair pad" data-area="tools">
        <div>
          <span className="tag">Treatment technology</span>
          <h2>
            The full toolbox.
            <br />
            <i>One price.</i>
          </h2>
          <p>Your assessment guides tool selection. No per-item charges.</p>
          <a href={pricing}>View pricing →</a>
        </div>
        <div className="tools">
          {[
            ["Focused & radial shockwave", "shockwave-therapy-nyc"],
            ["TECAR therapy", "tecar-therapy-nyc"],
            ["Class IV laser", "laser-therapy-nyc"],
            ["Compex EMS", "compex-ems-nyc"],
            ["Compression boots & red light", "human-system-reset"],
            ["PEMF mat", "neural-regulation"],
          ].map(([t, url]) => (
            <a key={t} href={"/" + url + "/"}>
              {t}
              <span>↗</span>
            </a>
          ))}
        </div>
      </section>
      <section className="pair pad light" data-area="measure">
        <Image
          width={1000}
          height={700}
          src="/home/report.webp"
          alt="Example movement analysis report"
        />
        <div>
          <span className="tag">Progress tracking</span>
          <h2>Technology supports the plan.</h2>
          <p>
            Compare your baseline with follow-up visits. We track movement
            quality with clinical evaluation and AI movement analysis, and
            recovery readiness with Polar H10 heart rate variability
            measurements.
          </p>
          <a href="/ai-movement-evaluation/">Explore movement analysis →</a>
          <br />
          <a href="https://calendar.app.google/1BkTPd9xWbbQi4v49">
            Book an HRV assessment ↗
          </a>
        </div>
      </section>
      <section className="pad" data-area="films">
        <h2>Inside YW Physical Therapy</h2>
        <div className="quad">
          {[
            ["knee_runner", "Running"],
            ["neck_desk", "Desk work"],
            ["exercise", "Strength"],
            ["compression_redlight", "Recovery"],
          ].map(([name, title]) => (
            <div key={name}>
              <Film name={name} label={title} />
              <h3>{title}</h3>
            </div>
          ))}
        </div>
        <small>AI-generated demonstrations. No patients shown.</small>
      </section>
      <section className="pad light" data-area="reviews">
        <a className="tag" data-review href={maps}>
          ★ 5.0 on Google ↗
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
      <section className="pair pad" data-area="about">
        <Image
          src="/assets/me.jpg"
          width={600}
          height={650}
          alt="Dr. Yu-Kuang Wu"
        />
        <div>
          <span className="tag">Your physical therapist</span>
          <h2>
            Dr. Yu-Kuang Wu,
            <br />
            <i>PT, PhD</i>
          </h2>
          <p>
            Dr. Wu studies neuroplasticity and mobility recovery and conducts
            research at Mount Sinai and the Bronx VA. At YW, he works with you
            from assessment through discharge.
          </p>
          <a href={bio}>Full bio →</a>
        </div>
      </section>
      <section className="pair pad light" data-area="visit">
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
              Book your assessment ↗
            </a>
          </p>
        </div>
        <iframe
          title="YW Physical Therapy map"
          loading="lazy"
          src="https://www.google.com/maps?q=YW%20Physical%20Therapy%2C%20224%20W%2035th%20St%20New%20York%2C%20NY%2010001&output=embed"
        />
      </section>
    </div>
  );
}
