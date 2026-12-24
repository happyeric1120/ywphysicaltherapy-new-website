"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const portraitQuery = "(max-width: 760px), (orientation: portrait)";

export default function Film({
  name,
  label,
}: {
  name?: string;
  label: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const control = useRef<HTMLButtonElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current!;
    const button = control.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const portrait = matchMedia(portraitQuery);
    const connection = (
      navigator as Navigator & {
        connection?: EventTarget & { saveData?: boolean };
      }
    ).connection;
    let visible = false;
    let manual: boolean | undefined;
    let attempt = 0;

    // Keep the independent poster visible until a frame actually plays.
    function reset() {
      ++attempt;
      v.style.opacity = "0";
      v.pause();
      v.removeAttribute("src");
      v.load();
      setPlaying(false);
    }
    function failed() {
      if (!v.hasAttribute("src")) return;
      manual = false;
      reset();
    }
    function sync() {
      const src =
        "/home/" +
        (name || (portrait.matches ? "YW-mobile" : "YW-desktop")) +
        ".mp4";
      if (v.hasAttribute("src") && v.getAttribute("src") !== src) reset();
      if (
        !visible ||
        document.hidden ||
        !(manual ?? (!motion.matches && !connection?.saveData))
      ) {
        ++attempt;
        v.pause();
        return;
      }
      v.defaultMuted = true;
      v.muted = true;
      if (!v.hasAttribute("src")) v.src = src;
      const id = ++attempt;
      v.play().catch(() => {
        if (id === attempt) failed();
      });
    }
    function toggle() {
      manual = v.paused;
      sync();
    }
    let saving = !!connection?.saveData;
    function preferencesChanged() {
      if (manual === false) return;
      manual = undefined;
      if (motion.matches || connection?.saveData) reset();
      sync();
    }
    function connectionChanged() {
      if (saving === !!connection?.saveData) return;
      saving = !!connection?.saveData;
      preferencesChanged();
    }
    const observer =
      typeof IntersectionObserver === "function"
        ? new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            sync();
          })
        : null;
    if (observer) observer.observe(v);
    else {
      visible = true;
      manual = false;
    }
    button.hidden = false;
    button.addEventListener("click", toggle);
    v.addEventListener("error", failed);
    document.addEventListener("visibilitychange", sync);
    connection?.addEventListener?.("change", connectionChanged);
    motion.addEventListener("change", preferencesChanged);
    if (!name) portrait.addEventListener("change", sync);
    return () => {
      ++attempt;
      observer?.disconnect();
      button.removeEventListener("click", toggle);
      v.removeEventListener("error", failed);
      document.removeEventListener("visibilitychange", sync);
      connection?.removeEventListener?.("change", connectionChanged);
      motion.removeEventListener("change", preferencesChanged);
      portrait.removeEventListener("change", sync);
    };
  }, [name]);

  return (
    <div className="film">
      <picture>
        {!name && <source media={portraitQuery} srcSet="/home/YW-mobile.jpg" />}
        <Image
          alt=""
          fill
          unoptimized
          src={"/home/" + (name || "YW-desktop") + ".jpg"}
          loading={name ? "lazy" : "eager"}
          fetchPriority={name ? "auto" : "high"}
        />
      </picture>
      <video
        ref={ref}
        aria-label={label}
        muted
        playsInline
        loop
        preload="none"
        onPlaying={(e) => {
          if (e.currentTarget.paused) return;
          e.currentTarget.style.opacity = "1";
          setPlaying(true);
        }}
        onPause={() => setPlaying(false)}
      />
      <button
        hidden
        ref={control}
        aria-label={(playing ? "Pause " : "Play ") + label}
        aria-pressed={playing}
        data-film={name || "hero"}
      >
        {playing ? "Ⅱ" : "▶"}
      </button>
    </div>
  );
}
