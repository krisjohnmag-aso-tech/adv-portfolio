// Small tag shown on placeholder projects so nobody mistakes them for real work.
// It disappears when you remove `sample: true` from the project in lib/projects.ts.
export default function SampleBadge() {
  return (
    <span className="inline-block rounded-full border border-rule px-2.5 py-0.5 align-middle font-mono text-[0.7rem] text-muted">
      Sample
    </span>
  );
}
