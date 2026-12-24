import type { Metadata } from "next";
import { Care, Opening, Close } from "@/components/Care";
import Image from "next/image";

const researchBio =
  "Dr. Wu is a former researcher at the Bronx VA Medical Center and Mount Sinai. He has served as an NIH-funded investigator.";

export const metadata: Metadata = {
  title: "Dr. Yu-Kuang Wu, PT, PhD | Founder of YW Physical Therapy",
  description:
    "Meet Dr. Yu-Kuang Wu, PT, PhD, founder of YW Physical Therapy and Human System Reset™. Licensed physical therapist and movement system specialist in Midtown Manhattan.",
  alternates: { canonical: "https://ywphysicaltherapy.com/about-dr-eric-wu" },
  openGraph: {
    title: "Dr. Yu-Kuang Wu, PT, PhD | YW Physical Therapy",
    description:
      "Founder of YW Physical Therapy and Human System Reset™. One-on-one physical therapy and movement optimization in Midtown Manhattan.",
    url: "https://ywphysicaltherapy.com/about-dr-eric-wu",
    siteName: "YW Physical Therapy",
    locale: "en_US",
    type: "profile",
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Dr. Yu-Kuang Wu, PT, PhD",
  alternateName: "Dr. Eric Wu",
  jobTitle: "Physical Therapist",
  description: researchBio,
  url: "https://ywphysicaltherapy.com/about-dr-eric-wu",
  image: "https://ywphysicaltherapy.com/assets/me.jpg",
  sameAs: [
    "https://maps.app.goo.gl/o1A2ubZQXV9teScC6",
    "https://www.instagram.com/ywphysicaltherapy",
    "https://www.facebook.com/profile.php?id=61557323549208",
    "https://www.zocdoc.com/practice/yw-physical-therapy-124032",
    "https://www.researchgate.net/profile/Yu-Kuang-Wu",
    "https://orcid.org/0000-0002-6145-5696",
  ],
  worksFor: {
    "@type": "MedicalBusiness",
    name: "YW Physical Therapy",
    url: "https://ywphysicaltherapy.com",
  },
  knowsAbout: [
    "Physical Therapy",
    "Movement Analysis",
    "Shockwave Therapy",
    "AI-assisted movement evaluation",
    "Neuroplasticity",
    "Corrective Exercise",
    "Human System Reset",
  ],
};

export default function AboutDrEricWuPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <Care area="bio">
        <Opening
          tag="Physical therapist · Researcher"
          title="Dr. Yu-Kuang Wu"
          accent="PT, PhD"
          cta="Book an evaluation"
          media={
            <Image
              src="/assets/me.jpg"
              width={600}
              height={600}
              alt="Dr. Eric Wu"
            />
          }
        >
          I’m Eric, founder of YW Physical Therapy in Midtown Manhattan. I work
          with you one-on-one from your first evaluation through discharge.
        </Opening>
        <section id="research" className="pad light pair">
          <div>
            <span className="tag">In practice since 2016</span>
            <h2>What do you want to get back to?</h2>
            <p>
              We start with a movement that matters to you. We look at what
              changes with load, choose exercises together and check the same
              movement again.
            </p>
            <a href="/physical-therapy-near-penn-station/">
              See how a visit works →
            </a>
          </div>
          <div>
            <h3>Research & clinical care</h3>
            <p>
              My doctoral work focused on neuroplasticity and mobility recovery.
              I’m a former researcher at the Bronx VA Medical Center and Mount Sinai.
              I’ve also served as an NIH-funded investigator.
            </p>
            <a href="https://orcid.org/0000-0002-6145-5696">
              Research profile ↗
            </a>
          </div>
        </section>
        <section className="pad studio" id="clinic">
          <span className="tag">Midtown Manhattan</span>
          <h2>Inside the clinic</h2>
          <div className="studio-photos">
            <figure>
              <Image src="/clinic/room.webp" width={960} height={1280}
                alt="Treatment table with a red light mat and overhead panel" />
              <figcaption>Red light setup</figcaption>
            </figure>
            <figure>
              <Image src="/clinic/soft-tissue.webp" width={640} height={480}
                alt="Contoured instruments for soft tissue work" />
              <figcaption>Soft tissue tools</figcaption>
            </figure>
            <figure>
              <Image src="/clinic/strength.webp" width={640} height={853}
                alt="Kettlebell, dumbbells and foam roller" />
              <figcaption>Strength training</figcaption>
            </figure>
          </div>
          <a href="/book/#directions">Find the clinic →</a>
        </section>
        <Close />
      </Care>
    </>
  );
}
