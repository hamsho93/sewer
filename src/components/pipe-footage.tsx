"use client";

import { useEffect, useRef } from "react";

/** Below this width we assume cellular and leave the poster in place. */
const MOBILE_MAX_WIDTH = 640;

/**
 * Looping inspection footage for the documentation section.
 *
 * The section sits well below the fold, so the clip is never part of the
 * critical path: `preload="none"` keeps it off the network until it approaches
 * the viewport, and the `play()` call is what actually triggers the fetch.
 * Playback is tied to visibility so a visitor down at the contact form is not
 * paying to decode a video above them.
 *
 * Three cases never download it at all — reduced-motion users, narrow
 * viewports, and browsers that refuse muted autoplay. All three fall back to
 * the poster, which is the still this section shipped with originally, so none
 * of them look broken.
 */
export function PipeFootage({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia(`(max-width: ${MOBILE_MAX_WIDTH}px)`).matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) void video.play().catch(() => {});
          else video.pause();
        }
      },
      { rootMargin: "200px" },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className={className}
      poster="/images/camera-inspection.webp"
      width={1024}
      height={682}
      preload="none"
      muted
      loop
      playsInline
      disablePictureInPicture
      aria-label="Looping camera inspection footage travelling down the inside of a cast iron building drain line, showing heavy scale on the pipe walls."
    >
      <source src="/video/pipe-crawl.webm" type="video/webm" />
      <source src="/video/pipe-crawl.mp4" type="video/mp4" />
    </video>
  );
}
