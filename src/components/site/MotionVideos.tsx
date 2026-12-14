import { useEffect, useRef } from "react";

export interface MotionClip {
  src: string;
  poster: string;
  /** Describes the clip for screen readers. */
  label: string;
}

/**
 * Silent, looping vertical clips side by side (two across on every screen size).
 * Nothing downloads until the row is near the screen; each clip plays only while
 * it is visible. Visitors who ask for reduced motion or data saving see the stills.
 */
const MotionVideos = ({ clips }: { clips: MotionClip[] }) => {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = box.current;
    if (!root) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (reduced || conn?.saveData || !("IntersectionObserver" in window)) return;
    const videos = [...root.querySelectorAll("video")];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const v = e.target as HTMLVideoElement;
          if (e.isIntersecting) {
            if (!v.src && v.dataset.src) v.src = v.dataset.src;
            v.muted = true;
            v.play().catch(() => {});
          } else if (v.src) {
            v.pause();
          }
        }
      },
      { rootMargin: "200px 0px" },
    );
    videos.forEach((v) => io.observe(v));
    return () => io.disconnect();
  }, []);

  return (
    <div ref={box} className="motion">
      {clips.map((c) => (
        <figure key={c.src} className="motion__item">
          <video
            data-src={c.src}
            poster={c.poster}
            muted
            loop
            playsInline
            preload="none"
            aria-label={c.label}
            width={576}
            height={1024}
          />
        </figure>
      ))}
    </div>
  );
};

export default MotionVideos;
