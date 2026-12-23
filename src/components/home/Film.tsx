"use client";
import { useEffect, useRef, useState } from "react";

export default function Film({
  name,
  label,
}: {
  name?: string;
  label: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, set] = useState(false);
  useEffect(() => {
    const v = ref.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const phone = matchMedia("(max-width: 760px), (orientation: portrait)");
    const save = (
      navigator as Navigator & { connection?: { saveData: boolean } }
    ).connection?.saveData;
    let visible = false;
    let manual: boolean | undefined;
    function sync() {
      const path =
        "/home/" + (name || (phone.matches ? "YW-mobile" : "YW-desktop"));
      if (!name || visible) v.poster = path + ".jpg";
      if (
        !visible ||
        document.hidden ||
        !(manual ?? (!motion.matches && !save))
      ) {
        v.pause();
        return;
      }
      if (v.getAttribute("src") !== path + ".mp4") v.src = path + ".mp4";
      v.play().catch(() => set(false));
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      sync();
    });
    io.observe(v);
    const button = v.parentElement!.querySelector("button")!;
    function toggle() {
      manual = v.paused;
      sync();
    }
    button.addEventListener("click", toggle);
    document.addEventListener("visibilitychange", sync);
    for (const m of [motion, phone]) m.addEventListener("change", sync);
    sync();
    return () => {
      io.disconnect();
      button.removeEventListener("click", toggle);
      document.removeEventListener("visibilitychange", sync);
      for (const m of [motion, phone]) m.removeEventListener("change", sync);
    };
  }, [name]);
  return (
    <div className="film">
      <video
        ref={ref}
        aria-label={label}
        muted
        playsInline
        loop
        preload="none"
        poster={name ? undefined : "/home/YW-mobile.jpg"}
        onPlaying={() => set(true)}
        onPause={() => set(false)}
      />
      <button
        aria-label={(playing ? "Pause " : "Play ") + label}
        aria-pressed={playing}
        data-film={name || "hero"}
      >
        {playing ? "Ⅱ" : "▶"}
      </button>
    </div>
  );
}
