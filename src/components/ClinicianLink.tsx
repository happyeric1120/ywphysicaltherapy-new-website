import Image from "next/image";

export default function ClinicianLink() {
  return (
    <a className="clinician-link" href="/about-dr-eric-wu/">
      <Image src="/assets/me.jpg" width={64} height={64} alt="" />
      <span>
        <strong>Dr. Yu-Kuang Wu, PT, PhD ↗</strong>
        <br />
        One-on-one care · Meet Dr. Wu
      </span>
    </a>
  );
}
