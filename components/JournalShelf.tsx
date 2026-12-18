"use client";

import { useState } from "react";
import Image from "next/image";
import Reveal from "./Reveal";
import JournalBook from "./JournalBook";
import type { Day, Journal } from "@/lib/journals";

const number = (j: Journal) => j.journey.split("/")[0].padStart(2, "0");

function Badge({ j }: { j: Journal }) {
  return (
    <span className="label absolute left-3 top-3 rounded-full bg-bg px-3 py-1 !text-ink">{number(j)}</span>
  );
}

// A written journal: photo card that opens the book.
function OpenCard({ j, onOpen }: { j: Journal; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      className="group block h-full w-full overflow-hidden rounded-3xl border border-rule bg-surface p-3 text-left transition-transform duration-300 hover:-translate-y-1"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-bg">
        {j.photo && (
          <Image
            src={j.photo.src}
            alt={j.photo.alt}
            fill
            sizes="(min-width: 1152px) 560px, (min-width: 768px) 45vw, 92vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            style={{ objectPosition: j.photo.position }}
          />
        )}
        <Badge j={j} />
      </div>

      <div className="px-2 pb-3 pt-5">
        <p className="label uppercase !text-accent">{[j.time, j.kind].filter(Boolean).join(" · ")}</p>
        <h3 className="mt-2 text-3xl font-semibold leading-tight tracking-[-0.03em] md:text-4xl">{j.company}</h3>
        <p className="mt-1 text-sm text-muted">{j.location}</p>
        <p className="mt-4 text-muted">{j.summary}</p>
        <p className="mt-5 flex items-center gap-2 text-sm font-medium">
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 6.5C10 5 7 4.5 4 5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V5c-3-.5-6 0-8 1.5Z" />
            <path d="M12 6.5V19.5" />
          </svg>
          Open journal
          <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </p>
      </div>
    </button>
  );
}

// A journal that is not written yet: same shape, dashed, not clickable.
function SoonCard({ j }: { j: Journal }) {
  const named = j.company !== "Company to be added";
  return (
    <div className="h-full rounded-3xl border border-dashed border-rule p-3">
      <div className="relative flex aspect-[4/3] items-center justify-center rounded-2xl bg-surface/60">
        <Badge j={j} />
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-9 w-9 text-muted/60" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 6.5C10 5 7 4.5 4 5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V5c-3-.5-6 0-8 1.5Z" />
          <path d="M12 6.5V19.5" />
        </svg>
      </div>
      <div className="px-2 pb-3 pt-5">
        <p className="label uppercase">{[j.time, j.kind].filter(Boolean).join(" · ")}</p>
        <h3 className={`mt-2 text-3xl font-semibold leading-tight tracking-[-0.03em] md:text-4xl ${named ? "" : "text-muted"}`}>
          {j.company}
        </h3>
        {j.location && <p className="mt-1 text-sm text-muted">{j.location}</p>}
        <p className="mt-4 text-sm text-muted">Journal coming soon</p>
      </div>
    </div>
  );
}

// The page body: one section per day, each with its journals as cards.
// Clicking a written card opens that journal as a book.
export default function JournalShelf({ days, journals }: { days: Day[]; journals: Journal[] }) {
  const [open, setOpen] = useState<Journal | null>(null);

  return (
    <>
      {days.map((day) => {
        const items = journals.filter((j) => j.dayNumber === day.number);
        const written = items.filter((j) => !j.draft).length;
        return (
          <section key={day.number} aria-labelledby={`day-${day.number}`} className="mt-20 first:mt-16">
            <div className="flex flex-col gap-4 border-b border-rule pb-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="label uppercase !text-accent">
                  Day {day.number} · {day.date}
                </p>
                <h2 id={`day-${day.number}`} className="mt-2 text-[clamp(2.5rem,7vw,5rem)] font-semibold leading-none tracking-[-0.04em]">
                  {day.weekday}
                </h2>
              </div>
              <div className="md:max-w-xs md:text-right">
                {day.note && <p className="text-muted">{day.note}</p>}
                <p className="label mt-2">
                  {items.length} {items.length === 1 ? "journey" : "journeys"} · {written} written
                </p>
              </div>
            </div>

            <Reveal className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {items.map((j) => (
                <li key={j.slug} data-reveal>
                  {j.draft ? <SoonCard j={j} /> : <OpenCard j={j} onOpen={() => setOpen(j)} />}
                </li>
              ))}
            </Reveal>
          </section>
        );
      })}

      {open && <JournalBook journal={open} onClose={() => setOpen(null)} />}
    </>
  );
}
