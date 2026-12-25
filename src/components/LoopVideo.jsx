import { useEffect, useRef, useState } from "react";

// Silent looping background clip.
// - Lazy by default: nothing downloads until it scrolls near the screen,
//   and it pauses when off-screen. `eager` starts loading immediately (heroes).
// - Muting is set on the element itself before play(), because React does not
//   write the `muted` attribute and iPhones refuse to autoplay without it.
// - People who ask their device for less motion get the still poster instead.
export default function LoopVideo({ src, poster, className = "", style, eager = false, playing = true }) {
  const videoRef = useRef(null);
  const [prefersReducedMotion] = useState(
    () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false
  );

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    video.setAttribute("muted", "");

    // `playing={false}` keeps the clip paused (e.g. an inactive slide).
    const play = () => (playing ? video.play().catch(() => {}) : video.pause());

    if (!("IntersectionObserver" in window)) {
      play();
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? play() : video.pause()),
      { rootMargin: "200px 0px" }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [prefersReducedMotion, playing]);

  if (prefersReducedMotion) {
    return <img src={poster} alt="" className={className} style={style} />;
  }

  return (
    <video
      ref={videoRef}
      className={className}
      style={style}
      muted
      loop
      playsInline
      preload={eager ? "auto" : "none"}
      poster={poster}
      aria-hidden="true"
      tabIndex={-1}
      disablePictureInPicture
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
