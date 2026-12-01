"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import type { RecapPhoto } from "@/content/govware-recap";

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Reveals `[data-reveal]` children on scroll and counts up `[data-count]` numbers once. */
export function RecapMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = root.current;
    if (!node) return;
    node.classList.add("gw-motion");

    const reveals = node.querySelectorAll<HTMLElement>("[data-reveal]");
    const counters = node.querySelectorAll<HTMLElement>("[data-count]");

    if (prefersReducedMotion()) {
      reveals.forEach((el) => el.classList.add("is-in"));
      return;
    }

    const countUp = (el: HTMLElement) => {
      const target = Number(el.dataset.count);
      const start = performance.now();
      const duration = 1400;
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / duration);
        el.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      el.textContent = "0";
      requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          if (el.dataset.count !== undefined) countUp(el);
          else el.classList.add("is-in");
          observer.unobserve(el);
        });
      },
      { rootMargin: "0px 0px -12% 0px" },
    );

    reveals.forEach((el) => observer.observe(el));
    counters.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return <div ref={root}>{children}</div>;
}

function Lightbox({
  photos,
  index,
  onClose,
  onIndex,
}: {
  photos: RecapPhoto[];
  index: number | null;
  onClose: () => void;
  onIndex: (next: number) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const open = index !== null;

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") onIndex((index + 1) % photos.length);
      if (event.key === "ArrowLeft") onIndex((index - 1 + photos.length) % photos.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, photos.length, onIndex]);

  const current = index !== null ? photos[index] : null;

  return (
    <dialog
      ref={dialog}
      className="gw-lightbox"
      aria-label="Photo viewer"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {current ? (
        <>
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img key={current.srcLarge} src={current.srcLarge} alt={current.alt} />
            <figcaption>
              <span>{current.alt}</span>
              <span>
                {index! + 1} / {photos.length}
              </span>
            </figcaption>
          </figure>
          <button type="button" className="gw-lightbox__close" onClick={onClose} aria-label="Close">
            <X size={20} />
          </button>
          {photos.length > 1 ? (
            <>
              <button
                type="button"
                className="gw-lightbox__nav gw-lightbox__nav--prev"
                onClick={() => onIndex((index! - 1 + photos.length) % photos.length)}
                aria-label="Previous photo"
              >
                <ArrowLeft size={20} />
              </button>
              <button
                type="button"
                className="gw-lightbox__nav gw-lightbox__nav--next"
                onClick={() => onIndex((index! + 1) % photos.length)}
                aria-label="Next photo"
              >
                <ArrowRight size={20} />
              </button>
            </>
          ) : null}
        </>
      ) : null}
    </dialog>
  );
}

function useLightbox() {
  const [index, setIndex] = useState<number | null>(null);
  const close = useCallback(() => setIndex(null), []);
  return { index, open: setIndex, close, setIndex };
}

/** Copies of the photo set; the middle one is "real", the outer two let the strip loop. */
const REEL_SETS = 3;

/** Endless horizontal photo strip with arrows, drag-to-scroll, gentle autoplay and a lightbox. */
export function PhotoReel({ photos, label }: { photos: RecapPhoto[]; label: string }) {
  const track = useRef<HTMLDivElement>(null);
  const paused = useRef(false);
  const dragging = useRef(false);
  const lightbox = useLightbox();
  const loop = Array.from({ length: REEL_SETS }, () => photos).flat();

  const setWidth = useCallback(() => {
    const items = track.current?.querySelectorAll<HTMLElement>(".gw-reel__item");
    if (!items || items.length <= photos.length) return 0;
    return items[photos.length].offsetLeft - items[0].offsetLeft;
  }, [photos.length]);

  /** Jumps by one full set (invisible, since the sets are identical) to stay in the middle copy. */
  const recenter = useCallback(() => {
    const el = track.current;
    const set = setWidth();
    if (!el || !set || dragging.current) return;
    let shift = 0;
    if (el.scrollLeft < set * 0.5) shift = set;
    else if (el.scrollLeft > set * 1.5) shift = -set;
    if (!shift) return;
    el.style.scrollSnapType = "none";
    el.scrollLeft += shift;
    requestAnimationFrame(() => {
      el.style.scrollSnapType = "";
    });
  }, [setWidth]);

  const step = useCallback(
    (dir: 1 | -1) => {
      const el = track.current;
      if (!el) return;
      recenter();
      const card = el.querySelector<HTMLElement>(".gw-reel__item");
      const amount = card ? card.offsetWidth + 20 : el.clientWidth * 0.8;
      el.scrollBy({ left: dir * amount, behavior: "smooth" });
    },
    [recenter],
  );

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    el.style.scrollSnapType = "none";
    el.scrollLeft = setWidth();
    requestAnimationFrame(() => {
      el.style.scrollSnapType = "";
    });

    let idle = 0;
    const onScroll = () => {
      window.clearTimeout(idle);
      idle = window.setTimeout(recenter, 140);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", recenter);
    return () => {
      window.clearTimeout(idle);
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", recenter);
    };
  }, [recenter, setWidth]);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const id = window.setInterval(() => {
      if (!paused.current && lightbox.index === null) step(1);
    }, 4200);
    return () => window.clearInterval(id);
  }, [step, lightbox.index]);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let startX = 0;
    let startLeft = 0;
    let moved = false;

    const down = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      dragging.current = true;
      moved = false;
      startX = event.clientX;
      startLeft = el.scrollLeft;
      el.classList.add("is-dragging");
    };
    const move = (event: PointerEvent) => {
      if (!dragging.current) return;
      const dx = event.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      el.scrollLeft = startLeft - dx;
    };
    const up = () => {
      if (!dragging.current) return;
      dragging.current = false;
      el.classList.remove("is-dragging");
      recenter();
    };
    const click = (event: MouseEvent) => {
      if (moved) {
        event.preventDefault();
        event.stopPropagation();
        moved = false;
      }
    };

    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    el.addEventListener("click", click, true);
    return () => {
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      el.removeEventListener("click", click, true);
    };
  }, [recenter]);

  return (
    <div
      className="gw-reel"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      onFocus={() => (paused.current = true)}
      onBlur={() => (paused.current = false)}
      onTouchStart={() => (paused.current = true)}
    >
      <div className="gw-reel__track" ref={track} role="list" aria-label={label}>
        {loop.map((item, i) => {
          const clone = Math.floor(i / photos.length) !== 1;
          return (
            <div className="gw-reel__item" role="listitem" key={i} aria-hidden={clone || undefined}>
              <button
                type="button"
                tabIndex={clone ? -1 : undefined}
                onClick={() => lightbox.open(i % photos.length)}
                aria-label={`View photo: ${item.alt}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  style={item.focus ? { objectPosition: item.focus } : undefined}
                />
                <span className="gw-reel__zoom" aria-hidden>
                  <Expand size={16} />
                </span>
              </button>
            </div>
          );
        })}
      </div>
      <div className="gw-reel__controls">
        <button type="button" onClick={() => step(-1)} aria-label="Previous photos">
          <ArrowLeft size={20} />
        </button>
        <button type="button" onClick={() => step(1)} aria-label="Next photos">
          <ArrowRight size={20} />
        </button>
      </div>
      <Lightbox photos={photos} index={lightbox.index} onClose={lightbox.close} onIndex={lightbox.setIndex} />
    </div>
  );
}

/** A grid of photos that open in the shared lightbox; the first one spans wide. */
export function PhotoGrid({
  photos,
  className,
  sizes,
}: {
  photos: RecapPhoto[];
  className: string;
  sizes: string;
}) {
  const lightbox = useLightbox();
  return (
    <>
      <div className={className}>
        {photos.map((item, i) => (
          <button
            type="button"
            key={item.src}
            className="gw-photo"
            data-reveal
            onClick={() => lightbox.open(i)}
            aria-label={`View photo: ${item.alt}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.srcLarge}
              srcSet={`${item.src} 800w, ${item.srcLarge} ${item.width}w`}
              sizes={sizes}
              alt={item.alt}
              width={item.width}
              height={item.height}
              loading="lazy"
              decoding="async"
              style={item.focus ? { objectPosition: item.focus } : undefined}
            />
            <span className="gw-reel__zoom" aria-hidden>
              <Expand size={16} />
            </span>
          </button>
        ))}
      </div>
      <Lightbox photos={photos} index={lightbox.index} onClose={lightbox.close} onIndex={lightbox.setIndex} />
    </>
  );
}

/** Crossfading slideshow with dot controls. */
export function Slideshow({ photos }: { photos: RecapPhoto[] }) {
  const [active, setActive] = useState(0);
  const paused = useRef(false);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const id = window.setInterval(() => {
      if (!paused.current) setActive((i) => (i + 1) % photos.length);
    }, 3600);
    return () => window.clearInterval(id);
  }, [photos.length]);

  return (
    <div
      className="gw-slides"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
    >
      {photos.map((item, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={item.src}
          src={item.src}
          alt={item.alt}
          width={item.width}
          height={item.height}
          loading="lazy"
          decoding="async"
          className={i === active ? "is-active" : undefined}
          aria-hidden={i !== active}
          style={item.focus ? { objectPosition: item.focus } : undefined}
        />
      ))}
      <div className="gw-slides__dots" role="tablist" aria-label="Giveaway photos">
        {photos.map((item, i) => (
          <button
            key={item.src}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-label={`Show photo ${i + 1}`}
            onClick={() => setActive(i)}
          />
        ))}
      </div>
    </div>
  );
}
