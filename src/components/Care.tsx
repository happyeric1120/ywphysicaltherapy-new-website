import Link from "next/link";
import Film from "./home/Film";
import { BOOKING_URL } from "./BookingButton";
import "@/app/home.css";
export const hrv = "https://calendar.app.google/1BkTPd9xWbbQi4v49";
const pt = "/physical-therapy-near-penn-station/",
  reset = "/human-system-reset/",
  bio = "/about-dr-eric-wu/",
  pricing = "/insurance-pricing/";
const menu = (
  <>
    <a className="featured-link" href="/shockwave-therapy-nyc/">Shockwave Therapy</a>
    <a href={pt}>Physical Therapy</a>
    <a href={reset}>Recovery & Wellness</a>
    <a href={bio}>About</a>
    <a href={pricing}>Pricing</a>
  </>
);

export function CareHeader() {
  return (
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
  );
}
export function Care({
  area,
  children,
}: {
  area: string;
  children: React.ReactNode;
}) {
  return (
    <div className="yw care" data-area={area}>
      <CareHeader />
      {children}
    </div>
  );
}
export function Opening({
  tag,
  title,
  accent,
  children,
  film,
  media,
  href = BOOKING_URL,
  cta,
}: {
  tag: string;
  title: string;
  accent: string;
  children: React.ReactNode;
  film?: string;
  media?: React.ReactNode;
  href?: string;
  cta: string;
}) {
  return (
    <section className="pair intro">
      <div>
        <span className="tag">{tag}</span>
        <h1>
          {title}
          <br />
          <i>{accent}</i>
        </h1>
        <p>{children}</p>
        <a className="pill" href={href}>
          {cta} ↗
        </a>
      </div>
      {film ? (
        <figure>
          <Film name={film} label={tag} />
          <figcaption>AI-generated demonstration</figcaption>
        </figure>
      ) : (
        media
      )}
    </section>
  );
}
export function Questions({ items }: { items: { q: string; a: string }[] }) {
  return (
    <section className="pad light">
      <h2>Common questions</h2>
      {items.map(({ q, a }) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </section>
  );
}
export function Close({
  href = "/book/",
  label = "Book a visit",
}: {
  href?: string;
  label?: string;
}) {
  return (
    <aside>
      <a href={pricing}>Pricing & insurance →</a>
      <a className="pill" href={href}>
        {label} ↗
      </a>
      <a href="tel:3475715717">347-571-5717</a>
    </aside>
  );
}
