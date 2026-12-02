"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

interface ScrollVideoProps {
  mp4?: string;
  webm?: string;
  /** Still image shown everywhere, and the only thing shown on phones and tablets. */
  image?: string;
  label: string;
  /** `sizes` for the still image. */
  sizes?: string;
}

/** Only one recording plays at a time, so scrolling never decodes several videos at once. */
let playing: HTMLVideoElement | null = null;

/**
 * Video only on desktop-class devices: a fine pointer, a wide screen, motion allowed,
 * and no data-saver. Everyone else gets the optimized still image.
 */
function canPlayVideo() {
  if (typeof window === "undefined") return false;
  const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
  return (
    window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1024px)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    !nav.connection?.saveData
  );
}

/**
 * A real scroll-through recording of a live site. Renders a responsive still image;
 * on capable devices the video is mounted once in view and fades in when it starts.
 */
export function ScrollVideo({ mp4, webm, image, label, sizes = "(min-width: 1024px) 60vw, 100vw" }: ScrollVideoProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);

  // Decide once, after hydration, whether this device gets video at all.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el || !(mp4 || webm) || !canPlayVideo()) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        const video = videoRef.current;
        if (entry && entry.intersectionRatio >= 0.5) {
          setMounted(true);
          if (video) {
            if (playing && playing !== video) playing.pause();
            playing = video;
            video.play().catch(() => {});
          }
        } else if (video) {
          video.pause();
          if (playing === video) playing = null;
        }
      },
      { threshold: [0, 0.5] },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (playing && el.contains(playing)) {
        playing.pause();
        playing = null;
      }
    };
  }, [mp4, webm]);

  // First play once the element exists.
  useEffect(() => {
    const video = videoRef.current;
    if (!mounted || !video) return;
    if (playing && playing !== video) playing.pause();
    playing = video;
    video.play().catch(() => {});
  }, [mounted]);

  return (
    <div ref={wrapRef} className="absolute inset-0">
      {image ? (
        <Image src={image} alt={label} fill sizes={sizes} className="object-cover object-top" />
      ) : null}
      {mounted ? (
        <video
          ref={videoRef}
          className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-500 ${
            visible ? "opacity-100" : "opacity-0"
          }`}
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          onPlaying={() => setVisible(true)}
        >
          {webm ? <source src={webm} type="video/webm" /> : null}
          {mp4 ? <source src={mp4} type="video/mp4" /> : null}
        </video>
      ) : null}
    </div>
  );
}
