"use client";

import { usePathname } from "next/navigation";
import { CareHeader } from "./Care";
import Footer from "./Footer";

export default function SiteChrome({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isLandingPage = pathname.startsWith("/lp");

  if (isLandingPage) {
    return <>{children}</>;
  }

  return (
    <>
      <a
        href="#main-content"
        className="fixed left-4 top-4 z-[100] -translate-y-24 bg-brand-black px-4 py-3 text-sm text-brand-white transition-transform focus:translate-y-0 focus:outline-none focus:ring-2 focus:ring-brand-gold"
      >
        Skip to main content
      </a>
      {![
        "",
        "/physical-therapy-near-penn-station",
        "/human-system-reset",
        "/insurance-pricing",
        "/book",
        "/about-dr-eric-wu",
      ].includes(pathname.replace(/\/$/, "")) && (
        <div className="yw" key={pathname}>
          <CareHeader />
        </div>
      )}
      <main id="main-content" tabIndex={-1} className="flex-1 interior">
        {children}
      </main>
      <Footer />
    </>
  );
}
