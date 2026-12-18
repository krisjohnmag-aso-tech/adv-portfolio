"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import Image from "next/image";
import type { Journal } from "@/lib/journals";

/*
  A journal opens as a book.
  Desktop: a 3D two-page spread. Two sheets flip:
    cover (front) / photo (back)   -> spread 1 left
    learned (front) / words (back) -> spread 1 right, spread 2 left
    details is the last, fixed page -> spread 2 right
  Mobile: the same content as one scrolling sheet (a flipping book is too cramped).
*/

const SPREADS = 2; // open spreads; 0 = closed cover

const wideQuery = "(min-width: 768px)";
function useIsWide() {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(wideQuery);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia(wideQuery).matches,
    () => true,
  );
}

/* ---------- page contents (shared by book + mobile sheet) ---------- */

function PageTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <header className="mb-5">
      <p className="label uppercase">{eyebrow}</p>
      <h3 className="mt-1 text-2xl font-semibold tracking-[-0.03em] md:text-3xl">{title}</h3>
    </header>
  );
}

function PhotoPage({ j }: { j: Journal }) {
  return (
    <>
      <PageTitle eyebrow={`${j.day} · ${j.shortDate}`} title="The day" />
      {j.photo && (
        <figure>
          <div className="overflow-hidden rounded-2xl border border-rule bg-bg p-2 shadow-sm">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
              <Image
                src={j.photo.src}
                alt={j.photo.alt}
                fill
                sizes="(min-width: 768px) 440px, 90vw"
                className="object-cover"
                style={{ objectPosition: j.photo.position }}
              />
            </div>
          </div>
          {j.photo.caption && <figcaption className="mt-3 text-sm text-muted">{j.photo.caption}</figcaption>}
        </figure>
      )}
    </>
  );
}

function LearnedPage({ j }: { j: Journal }) {
  return (
    <>
      <PageTitle eyebrow="Takeaways" title={j.learnedTitle ?? "What we learned"} />
      <ol className="space-y-4">
        {j.learned.map((item, i) => (
          <li key={item} className="grid grid-cols-[2rem_1fr] gap-2 leading-relaxed">
            <span className="label pt-1 text-accent">{String(i + 1).padStart(2, "0")}</span>
            <span>{item}</span>
          </li>
        ))}
      </ol>
    </>
  );
}

function WordsPage({ j }: { j: Journal }) {
  return (
    <>
      <PageTitle eyebrow="Journal entry" title="In my words" />
      <div className="space-y-4 leading-relaxed">
        {j.entry.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </>
  );
}

function DetailsPage({ j }: { j: Journal }) {
  return (
    <>
      <PageTitle eyebrow={`Journey ${j.journey}`} title="Visit details" />
      {j.details && (
        <dl className="divide-y divide-rule border-y border-rule text-sm">
          {j.details.map((d) => (
            <div key={d.label} className="grid grid-cols-[4.5rem_1fr] gap-3 py-2.5">
              <dt className="label pt-0.5 uppercase">{d.label}</dt>
              <dd>{d.value}</dd>
            </div>
          ))}
        </dl>
      )}
      {j.tags && (
        <>
          <p className="label mt-6 uppercase">{j.tagsTitle ?? "Topics and tools"}</p>
          <ul className="mt-2 flex flex-wrap gap-2" aria-label={j.tagsTitle ?? "Topics and tools"}>
            {j.tags.map((t) => (
              <li key={t} className="rounded-full border border-rule px-2.5 py-0.5 text-xs text-muted">
                {t}
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}

/* ---------- the book ---------- */

function Page({ children, side }: { children: ReactNode; side: "left" | "right" }) {
  return (
    <div
      className={`relative h-full overflow-y-auto bg-surface px-8 py-9 ${
        side === "left" ? "rounded-l-lg pr-10" : "rounded-r-lg pl-10"
      }`}
      style={{
        backgroundImage:
          side === "left"
            ? "linear-gradient(to left, rgb(0 0 0 / 0.14), transparent 9%)"
            : "linear-gradient(to right, rgb(0 0 0 / 0.14), transparent 9%)",
      }}
    >
      {children}
    </div>
  );
}

function Sheet({
  index,
  flipped,
  total,
  front,
  back,
}: {
  index: number;
  flipped: boolean;
  total: number;
  front: ReactNode;
  back: ReactNode;
}) {
  return (
    <div
      className="absolute left-1/2 top-0 h-full w-1/2 [transform-style:preserve-3d] [transform-origin:left_center]"
      style={{
        transform: flipped ? "rotateY(-180deg)" : "rotateY(0deg)",
        zIndex: flipped ? index + 1 : total - index,
        transition: "transform 900ms cubic-bezier(0.645, 0.045, 0.355, 1), z-index 0s 450ms",
      }}
    >
      <div className="absolute inset-0 [backface-visibility:hidden]">{front}</div>
      <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)]">{back}</div>
    </div>
  );
}

function Cover({ j }: { j: Journal }) {
  return (
    <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-r-lg bg-ink p-9 text-bg">
      <div aria-hidden="true" className="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/40 to-transparent" />
      <div aria-hidden="true" className="absolute inset-4 rounded-md border border-bg/25" />
      <div className="relative">
        <p className="font-mono text-xs uppercase tracking-[0.12em] opacity-70">Field journal · {j.journey}</p>
      </div>
      <div className="relative">
        <h2 className="text-[clamp(2rem,4.2vw,3.25rem)] font-semibold leading-[1.02] tracking-[-0.04em]">{j.company}</h2>
        <p className="mt-4 max-w-[22ch] opacity-80">{j.summary}</p>
      </div>
      <div className="relative font-mono text-xs uppercase tracking-[0.12em] opacity-70">
        <p>{j.day} · {j.date}</p>
        <p className="mt-1">{j.location}</p>
      </div>
    </div>
  );
}

function FlipBook({ j, spread, onSpread, onClose }: { j: Journal; spread: number; onSpread: (n: number) => void; onClose: () => void }) {
  const closed = spread === 0;
  return (
    <div className="flex flex-col items-center gap-5">
      <div className="[perspective:2400px]">
        <div
          className="book-in relative [transform-style:preserve-3d]"
          style={{
            width: "min(92vw, 980px)",
            height: "min(74vh, 620px)",
            transform: `translateX(${closed ? "-25%" : "0%"})`,
            transition: "transform 900ms cubic-bezier(0.645, 0.045, 0.355, 1)",
          }}
        >
          {/* back cover / shadow under the whole open book */}
          <div aria-hidden="true" className="absolute inset-0 rounded-xl bg-ink/90 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.55)]" style={{ opacity: closed ? 0 : 1, transition: "opacity 600ms" }} />
          <div className="absolute inset-y-2 left-2 right-2">
            <div className="absolute left-1/2 top-0 h-full w-1/2" style={{ zIndex: 0 }}>
              <Page side="right">
                <DetailsPage j={j} />
              </Page>
            </div>
            <Sheet
              index={0}
              total={2}
              flipped={spread >= 1}
              front={
                <button
                  type="button"
                  onClick={() => onSpread(1)}
                  disabled={!closed}
                  aria-label={closed ? "Open the journal" : undefined}
                  tabIndex={closed ? 0 : -1}
                  className="block h-full w-full cursor-pointer text-left disabled:cursor-default"
                >
                  <Cover j={j} />
                </button>
              }
              back={
                <Page side="left">
                  <PhotoPage j={j} />
                </Page>
              }
            />
            <Sheet
              index={1}
              total={2}
              flipped={spread >= 2}
              front={
                <Page side="right">
                  <LearnedPage j={j} />
                </Page>
              }
              back={
                <Page side="left">
                  <WordsPage j={j} />
                </Page>
              }
            />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3 text-sm text-white">
        <button
          type="button"
          onClick={() => onSpread(spread - 1)}
          disabled={spread <= 1}
          className="rounded-full border border-white/40 px-4 py-2 transition-colors hover:bg-white/15 disabled:opacity-30 disabled:hover:bg-transparent"
        >
          ← Previous
        </button>
        <span className="label min-w-24 text-center !text-white/80" aria-live="polite">
          {closed ? "Cover" : `Spread ${spread} of ${SPREADS}`}
        </span>
        <button
          type="button"
          onClick={() => onSpread(spread + 1)}
          disabled={spread >= SPREADS}
          className="rounded-full border border-white/40 px-4 py-2 transition-colors hover:bg-white/15 disabled:opacity-30 disabled:hover:bg-transparent"
        >
          Next →
        </button>
        <button
          type="button"
          onClick={onClose}
          className="ml-2 rounded-full bg-white px-4 py-2 font-medium text-black transition-opacity hover:opacity-85"
        >
          Close
        </button>
      </div>
    </div>
  );
}

function MobileSheet({ j }: { j: Journal }) {
  return (
    <div className="mx-auto w-full max-w-xl overflow-hidden rounded-3xl bg-surface">
      <div className="bg-ink p-6 text-bg">
        <p className="font-mono text-xs uppercase tracking-[0.12em] opacity-70">Field journal · {j.journey}</p>
        <h2 className="mt-8 text-4xl font-semibold leading-[1.02] tracking-[-0.04em]">{j.company}</h2>
        <p className="mt-3 opacity-80">{j.summary}</p>
        <p className="mt-6 font-mono text-xs uppercase tracking-[0.12em] opacity-70">
          {j.day} · {j.date}
          <br />
          {j.location}
        </p>
      </div>
      <div className="space-y-10 p-6">
        <section><PhotoPage j={j} /></section>
        <section><LearnedPage j={j} /></section>
        <section><WordsPage j={j} /></section>
        <section><DetailsPage j={j} /></section>
      </div>
    </div>
  );
}

export default function JournalBook({ journal, onClose }: { journal: Journal; onClose: () => void }) {
  const wide = useIsWide();
  const [spread, setSpread] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const go = useCallback((n: number) => setSpread(Math.max(0, Math.min(SPREADS, n))), []);

  // The book appears closed, then opens itself.
  useEffect(() => {
    const t = setTimeout(() => setSpread(1), 750);
    return () => clearTimeout(t);
  }, []);

  // Lock page scroll, focus the dialog, hand focus back on close.
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, []);

  // Esc closes, arrows turn pages, Tab stays inside.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight" && wide) setSpread((s) => Math.min(SPREADS, s + 1));
      else if (e.key === "ArrowLeft" && wide) setSpread((s) => Math.max(1, s - 1));
      else if (e.key === "Tab" && dialogRef.current) {
        const items = dialogRef.current.querySelectorAll<HTMLElement>("button:not([disabled]):not([tabindex='-1'])");
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, wide]);

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${journal.company} journal`}
      data-lenis-prevent
      className="journal-backdrop fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/75 px-4 py-14 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {!wide && (
        <button
          type="button"
          ref={closeRef}
          onClick={onClose}
          className="fixed right-4 top-4 z-10 rounded-full bg-white px-4 py-2 text-sm font-medium text-black"
        >
          Close
        </button>
      )}
      {wide ? (
        <>
          {/* Top-right close; also where focus starts. */}
          <button type="button" ref={closeRef} onClick={onClose} className="absolute right-5 top-5 rounded-full border border-white/40 px-3 py-1.5 text-sm text-white hover:bg-white/15" aria-label="Close journal">
            ✕
          </button>
          <FlipBook j={journal} spread={spread} onSpread={go} onClose={onClose} />
        </>
      ) : (
        <div className="self-start">
          <MobileSheet j={journal} />
        </div>
      )}
    </div>
  );
}
