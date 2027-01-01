"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, MapPin, Pause, Play, Video } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type TouchEvent } from "react";

export type HeroSlide = {
  id: string;
  /** Photo, or the poster frame for a video. */
  image: string;
  /** Compressed MP4; when set the slide plays this muted. */
  video?: string;
  alt?: string;
  projectTitle: string;
  location: string;
  /** What the photo or video shows. */
  title: string;
  date?: string;
  href: string;
  /** A project's main picture: one of these is picked at random to open the slider on each visit. */
  main?: boolean;
};

const PHOTO_MS = 6500;
const MAX_VIDEO_MS = 45000;

/**
 * Homepage header slider: full-width photos and short videos with a slow zoom,
 * story-style progress bars, swipe and keyboard control. No overlay on the
 * pictures; captions sit on the solid band below. Opens on a random project's
 * main picture each visit (picked in the browser, so cached pages still vary).
 */
export default function HeroSlider({ slides, className = "h-[52vh] min-h-[300px] md:h-[68vh]", randomStart = true, alwaysCover = false, ariaLabel = "Charismak project photos" }: { slides: HeroSlide[]; className?: string; randomStart?: boolean; alwaysCover?: boolean; ariaLabel?: string }) {
  const count = slides.length;
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(!randomStart);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [progress, setProgress] = useState(0);
  const [portrait, setPortrait] = useState<Record<string, boolean>>({});
  const videos = useRef<Record<string, HTMLVideoElement | null>>({});
  const touch = useRef<number | null>(null);

  const go = useCallback((step: number) => { setProgress(0); setActive((current) => (current + step + count) % count); }, [count]);
  const jump = (index: number) => { setProgress(0); setActive(index); };

  // Random opening slide among project main pictures, chosen after load.
  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    if (randomStart && count) {
      const mains = slides.map((s, i) => (s.main ? i : -1)).filter((i) => i >= 0);
      let pool = mains.length ? mains : slides.map((_, i) => i);
      // Avoid opening on the same picture as the last visit.
      let last: string | null = null;
      try { last = window.localStorage.getItem("cx-hero-last"); } catch { /* storage unavailable */ }
      if (pool.length > 1) pool = pool.filter((i) => slides[i].id !== last);
      const pick = pool[Math.floor(Math.random() * pool.length)];
      setActive(pick);
      try { window.localStorage.setItem("cx-hero-last", slides[pick].id); } catch { /* storage unavailable */ }
    }
    setReady(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const slide = slides[active];
  const isVideo = Boolean(slide?.video);

  // Photo timer (videos advance when they end). It also runs when the device asks for less
  // motion: only the slow zoom is dropped there, and the pause button stays available.
  useEffect(() => {
    if (!ready || count <= 1 || paused || isVideo) return;
    const started = performance.now() - progress * PHOTO_MS;
    let raf = 0;
    const tick = () => {
      const p = (performance.now() - started) / PHOTO_MS;
      if (p >= 1) { go(1); return; }
      setProgress(p);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, active, paused, isVideo, count, go]);

  // Only the active video plays; others are paused and rewound.
  useEffect(() => {
    for (const [id, el] of Object.entries(videos.current)) {
      if (!el) continue;
      if (id === slide?.id && ready && !paused) {
        void el.play().catch(() => undefined);
      } else {
        el.pause();
        if (id !== slide?.id) el.currentTime = 0;
      }
    }
  }, [slide?.id, ready, paused]);

  // Keyboard arrows when the slider has focus.
  const onKey = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowRight") go(1);
    if (event.key === "ArrowLeft") go(-1);
    if (event.key === " ") { event.preventDefault(); setPaused((v) => !v); }
  };
  const onTouchStart = (event: TouchEvent) => { touch.current = event.touches[0].clientX; };
  const onTouchEnd = (event: TouchEvent) => {
    if (touch.current === null) return;
    const dx = event.changedTouches[0].clientX - touch.current;
    touch.current = null;
    if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1);
  };

  if (!count) return null;

  return (
    <div className="relative bg-[var(--cx-void)] text-white" aria-roledescription="carousel" aria-label={ariaLabel} tabIndex={0} onKeyDown={onKey}>
      <div className={`relative w-full overflow-hidden bg-[var(--cx-deep)] ${className}`} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        {slides.map((item, index) => {
          const on = ready && index === active;
          const near = index === active || index === (active + 1) % count;
          // Header (randomStart) always fills the frame; the side slider shows upright media whole.
          const whole = !randomStart && !alwaysCover && portrait[item.id];
          const fit = whole ? "object-contain" : "object-cover";
          return (
            <div key={item.id} aria-hidden={!on} className={`absolute inset-0 transition-[opacity,transform] duration-[1100ms] ease-out ${on ? "z-10 opacity-100" : "z-0 opacity-0"}`}>
              {item.video ? (
                near ? (
                  <video
                    ref={(el) => {
                      videos.current[item.id] = el;
                      // Metadata can arrive before React attaches handlers; check once on mount.
                      if (el && el.readyState >= 1 && el.videoHeight > el.videoWidth && !portrait[item.id]) queueMicrotask(() => setPortrait((p) => ({ ...p, [item.id]: true })));
                    }}
                    src={item.video}
                    poster={item.image}
                    muted
                    playsInline
                    preload={index === active ? "auto" : "metadata"}
                    aria-label={item.alt || `${item.projectTitle}: ${item.title}`}
                    className={`h-full w-full ${fit}`}
                    onLoadedMetadata={(e) => { const v = e.currentTarget; if (v.videoHeight > v.videoWidth) setPortrait((p) => ({ ...p, [item.id]: true })); }}
                    onTimeUpdate={(e) => { if (index === active) { const v = e.currentTarget; setProgress(v.duration ? Math.min(1, v.currentTime / Math.min(v.duration, MAX_VIDEO_MS / 1000)) : 0); if (v.currentTime * 1000 >= MAX_VIDEO_MS) go(1); } }}
                    onEnded={() => { if (index === active) { if (count > 1) go(1); else { setProgress(0); void videos.current[item.id]?.play(); } } }}
                  />
                ) : null
              ) : (
                <Image
                  src={item.image}
                  alt={item.alt || `${item.projectTitle}: ${item.title}`}
                  fill
                  sizes="100vw"
                  quality={85}
                  priority={index === 0}
                  loading={index === 0 || near ? "eager" : "lazy"}
                  onLoad={(e) => { const img = e.currentTarget; if (img.naturalHeight > img.naturalWidth * 1.05) setPortrait((p) => ({ ...p, [item.id]: true })); }}
                  className={`${fit} ${on && !reduced && !whole ? "cx-kenburns" : ""}`}
                  style={on && !reduced ? { animationDuration: `${PHOTO_MS + 1500}ms` } : undefined}
                />
              )}
            </div>
          );
        })}

        {/* Story-style progress bars along the top edge */}
        {count > 1 ? (
          <div className="absolute inset-x-3 top-3 z-20 flex gap-1.5 md:inset-x-8 md:top-5">
            {slides.map((item, index) => (
              <button key={item.id} type="button" onClick={() => jump(index)} aria-label={`Show ${item.projectTitle}: ${item.title}`} className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/45 py-0">
                <span className="block h-full rounded-full bg-[var(--cx-gold-bright)]" style={{ width: `${index < active ? 100 : index === active ? Math.round(progress * 100) : 0}%`, transition: index === active ? "none" : "width 300ms" }} />
              </button>
            ))}
          </div>
        ) : null}

        {/* Side arrows (desktop) */}
        {count > 1 ? (
          <>
            <button type="button" onClick={() => go(-1)} aria-label="Previous" className="absolute left-4 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-[var(--cx-void)] text-white transition hover:scale-110 hover:bg-[var(--cx-gold)] hover:text-[var(--cx-void)] md:grid"><ArrowLeft className="h-5 w-5" /></button>
            <button type="button" onClick={() => go(1)} aria-label="Next" className="absolute right-4 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-[var(--cx-void)] text-white transition hover:scale-110 hover:bg-[var(--cx-gold)] hover:text-[var(--cx-void)] md:grid"><ArrowRight className="h-5 w-5" /></button>
          </>
        ) : null}
        {isVideo ? <span className="absolute right-3 top-7 z-20 inline-flex items-center gap-1 rounded-full bg-[var(--cx-void)] px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] md:right-8 md:top-9"><Video className="h-3.5 w-3.5 text-[var(--cx-gold-bright)]" /> Video</span> : null}
      </div>

      {/* Caption band: solid, below the picture */}
      <div className={`flex items-center gap-4 ${randomStart ? "mx-auto max-w-7xl border-b border-white/10 px-5 py-4 md:px-8" : "px-4 py-3"}`}>
        <Link key={slide.id} href={slide.href} className="cx-caption-in block min-w-0 flex-1 hover:text-[var(--cx-gold-bright)]">
          <p className="truncate text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--cx-gold-bright)]">
            {slide.projectTitle}{slide.location ? <><MapPin className="mb-0.5 ml-2 mr-1 inline h-3.5 w-3.5" />{slide.location}</> : null}
          </p>
          <p className="mt-1 truncate text-base font-semibold md:text-lg">{slide.title}{slide.date ? <span className="ml-2 text-sm font-normal text-white/65">· {slide.date}</span> : null}</p>
        </Link>
        {count > 1 ? (
          <div className="flex shrink-0 items-center gap-2">
            <span className="cx-mono hidden text-xs text-white/70 sm:inline">{String(active + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}</span>
            <button type="button" onClick={() => setPaused((v) => !v)} aria-label={paused ? "Play slideshow" : "Pause slideshow"} className="grid h-10 w-10 place-items-center rounded-full border border-white/25 transition hover:border-[var(--cx-gold)] hover:text-[var(--cx-gold-bright)]">{paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}</button>
            <button type="button" onClick={() => go(-1)} aria-label="Previous" className="grid h-10 w-10 place-items-center rounded-full border border-white/25 transition hover:border-[var(--cx-gold)] hover:text-[var(--cx-gold-bright)] md:hidden"><ArrowLeft className="h-4 w-4" /></button>
            <button type="button" onClick={() => go(1)} aria-label="Next" className="grid h-10 w-10 place-items-center rounded-full border border-white/25 transition hover:border-[var(--cx-gold)] hover:text-[var(--cx-gold-bright)] md:hidden"><ArrowRight className="h-4 w-4" /></button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
