import type { Metadata } from "next";
import CertificateCard from "@/components/CertificateCard";
import StatStrip from "@/components/StatStrip";
import JournalShelf from "@/components/JournalShelf";
import { certificates } from "@/lib/certificates";
import { days, journals } from "@/lib/journals";

export const metadata: Metadata = {
  title: "Field journal",
  description: "Notes and reflections from company visits and field exposure.",
};

export default function JournalPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-12 md:px-8 md:pt-20">
      <h1 className="text-[clamp(3.5rem,12vw,9rem)] font-semibold leading-none tracking-[-0.045em]">Journal</h1>
      <p className="mt-6 max-w-xl text-lg text-muted">
        What I learned from each company visit, written up after the day. Three days, seven visits. Open a card to read it as a book.
      </p>

      <StatStrip
        className="mt-10"
        stats={[
          { value: String(days.length), label: "Days" },
          { value: String(journals.length), label: "Visits" },
          { value: String(journals.filter((j) => j.kind !== "Leisure stop").length), label: "Companies & institutions" },
          { value: String(journals.filter((j) => !j.draft).length), label: "Journals written" },
        ]}
      />

      <ol aria-label="Trip route" className="glass mt-6 grid gap-6 p-6 md:grid-cols-3">
        {days.map((d) => (
          <li key={d.number}>
            <p className="label !text-accent">
              Day {d.number} &middot; {d.date}
            </p>
            <ol className="relative mt-4 space-y-3 border-l border-rule pl-5">
              {journals
                .filter((j) => j.dayNumber === d.number)
                .map((j) => (
                  <li key={j.slug} className="relative text-sm">
                    <span aria-hidden="true" className="absolute -left-[1.62rem] top-1.5 h-2 w-2 rounded-full bg-accent" />
                    <span className="label">{j.time}</span>
                    <span className="block">{j.company}</span>
                  </li>
                ))}
            </ol>
          </li>
        ))}
      </ol>

      <JournalShelf days={days} journals={journals} />

      <section className="mt-24" aria-labelledby="certificate-heading">
        <h2 id="certificate-heading" className="text-3xl font-semibold tracking-tight">
          Certificate
        </h2>
        <p className="mt-3 max-w-xl text-muted">Awarded at the end of the tour, signed by the companies we visited.</p>
        <div className="mt-8 space-y-12">
          {certificates.map((c) => (
            <CertificateCard key={c.slug} certificate={c} />
          ))}
        </div>
      </section>
    </div>
  );
}
