import Image from "next/image";

export default function ClinicDirections() {
  return (
    <div className="clinic-directions">
      <Image
        src="/clinic/entrance.webp"
        alt="Wooden door marked 5 with a black and gold YW Physical Therapy sign"
        width={800}
        height={1067}
      />
      <iframe
        title="YW Physical Therapy map"
        loading="lazy"
        src="https://www.google.com/maps?q=YW%20Physical%20Therapy%2C%20224%20W%2035th%20St%20New%20York%2C%20NY%2010001&output=embed"
      />
      <span>Look for the gold YW sign on door 5.</span>
    </div>
  );
}
