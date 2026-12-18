import ButtonLink from "@/components/ButtonLink";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-12 md:px-8 md:pt-20">
      <h1 className="text-[clamp(3.5rem,12vw,9rem)] font-semibold leading-none tracking-[-0.045em]">
        Page not found.
      </h1>
      <p className="mt-6 text-lg text-muted">That page doesn&apos;t exist, or it has moved.</p>
      <div className="mt-10">
        <ButtonLink href="/">Back home &rarr;</ButtonLink>
      </div>
    </div>
  );
}
