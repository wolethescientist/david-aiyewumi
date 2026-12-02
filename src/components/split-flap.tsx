"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const CHARSET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789&,.-";
const FLIP_MS = 55;
const STEP_MS = FLIP_MS * 2 + 10;
const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReduced(onChange: () => void) {
  const mq = window.matchMedia(REDUCED_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCED_QUERY).matches,
    () => false,
  );
}

function randomChar() {
  return CHARSET.charAt(Math.floor(Math.random() * CHARSET.length));
}

interface TileProps {
  target: string;
  delay: number;
  steps: number;
  reduced: boolean;
  tone: "paper" | "signal";
}

function FlapTile({ target, delay, steps, reduced, tone }: TileProps) {
  const [current, setCurrent] = useState(" ");
  const [previous, setPrevious] = useState(" ");
  const [tick, setTick] = useState(0);
  const currentRef = useRef(" ");

  useEffect(() => {
    if (currentRef.current === target) return;

    // A real flap cycles through characters before landing; blanks settle faster.
    // With reduced motion, land on the target in one step with no stagger.
    const count = reduced || target === " " ? 1 : steps;
    const wait = reduced ? 0 : delay;
    const sequence = Array.from({ length: count - 1 }, randomChar).concat(target);
    const timers: number[] = [];
    let i = 0;

    const advance = () => {
      const next = sequence[i] ?? target;
      setPrevious(currentRef.current);
      currentRef.current = next;
      setCurrent(next);
      setTick((t) => t + 1);
      i += 1;
      if (i < sequence.length) timers.push(window.setTimeout(advance, STEP_MS));
    };

    timers.push(window.setTimeout(advance, wait));
    return () => timers.forEach(clearTimeout);
  }, [target, delay, steps, reduced]);

  const animating = !reduced && tick > 0 && previous !== current;

  return (
    <span
      className={`flap ${tone === "signal" ? "flap--signal" : ""}`}
      style={{ ["--flip" as string]: `${FLIP_MS}ms` }}
    >
      <span className="flap-half flap-top">
        <span>{current}</span>
      </span>
      <span className="flap-half flap-bottom">
        <span>{animating ? previous : current}</span>
      </span>
      {animating ? (
        <>
          <span key={`f${tick}`} className="flap-half flap-top flap-fold">
            <span>{previous}</span>
          </span>
          <span key={`u${tick}`} className="flap-half flap-bottom flap-unfold">
            <span>{current}</span>
          </span>
        </>
      ) : null}
    </span>
  );
}

interface SplitFlapProps {
  /** Text to display. Words wrap as units. */
  text: string;
  /** Pad to a fixed number of tiles (single-word boards like a rotating destination). */
  length?: number;
  tone?: "paper" | "signal";
  /** Delay before the first tile starts flipping. */
  startDelay?: number;
  /** Stagger between tiles. */
  stagger?: number;
  steps?: number;
  /** When false, the board shows blank tiles in the text's shape (used to flip in on view). */
  revealed?: boolean;
  /** Tile width, e.g. "24px". Omit to inherit --tile from a parent. */
  tile?: string;
  className?: string;
}

export function SplitFlap({
  text,
  length,
  tone = "paper",
  startDelay = 0,
  stagger = 45,
  steps = 7,
  revealed = true,
  tile,
  className = "",
}: SplitFlapProps) {
  const reduced = usePrefersReducedMotion();
  const upper = text.toUpperCase();

  // Either fixed-length single row or word groups.
  const words = length ? [upper.padEnd(length, " ").slice(0, length)] : upper.split(" ");

  let index = 0;
  return (
    <span
      className={`flapboard ${className}`}
      style={tile ? { ["--tile" as string]: tile } : undefined}
      aria-hidden="true"
    >
      {words.map((word, w) => (
        <span className="flap-word" key={w}>
          {Array.from(word).map((char, c) => {
            const i = index++;
            return (
              <FlapTile
                key={c}
                target={revealed ? char : " "}
                delay={startDelay + i * stagger}
                steps={steps + (i % 3)}
                reduced={reduced}
                tone={tone}
              />
            );
          })}
        </span>
      ))}
    </span>
  );
}

/** A fixed-length flap row that cycles through phrases. */
export function RotatingFlap({
  phrases,
  length,
  interval = 3600,
  startDelay = 0,
  tone = "signal",
}: {
  phrases: string[];
  length: number;
  interval?: number;
  startDelay?: number;
  tone?: "paper" | "signal";
}) {
  const [index, setIndex] = useState(0);
  const [started, setStarted] = useState(false);
  const rootRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const t = window.setTimeout(() => setStarted(true), startDelay);
    return () => clearTimeout(t);
  }, [startDelay]);

  useEffect(() => {
    if (!started) return;
    let visible = true;
    const el = rootRef.current;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
    });
    if (el) io.observe(el);

    const id = window.setInterval(() => {
      if (visible && document.visibilityState === "visible") {
        setIndex((i) => (i + 1) % phrases.length);
      }
    }, interval);
    return () => {
      clearInterval(id);
      io.disconnect();
    };
  }, [started, interval, phrases.length]);

  return (
    <span ref={rootRef}>
      <SplitFlap
        text={started ? (phrases[index] ?? "") : ""}
        length={length}
        tone={tone}
        stagger={30}
        steps={5}
      />
      <span className="sr-only" aria-live="off">
        {phrases.join(", ")}
      </span>
    </span>
  );
}

/** Blank tiles that flip to `text` the first time they scroll into view. */
export function FlapOnView({
  text,
  label,
  tone = "paper",
  tile,
  className = "",
  stagger = 60,
  steps = 6,
}: {
  text: string;
  /** Accessible text; defaults to `text`. */
  label?: string;
  tone?: "paper" | "signal";
  tile?: string;
  className?: string;
  stagger?: number;
  steps?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setRevealed(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <span ref={ref} className={`inline-block ${className}`}>
      <SplitFlap text={text} revealed={revealed} tone={tone} tile={tile} stagger={stagger} steps={steps} />
      <span className="sr-only">{label ?? text}</span>
    </span>
  );
}
