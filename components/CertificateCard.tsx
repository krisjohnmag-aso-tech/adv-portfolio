import Image from "next/image";
import type { Certificate } from "@/lib/certificates";

// A certificate shown as a framed picture next to its details.
// The image links to the full-size file so the signatures can be read.
export default function CertificateCard({ certificate }: { certificate: Certificate }) {
  const { image } = certificate;

  return (
    <article className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
      <a
        href={image.src}
        target="_blank"
        rel="noopener noreferrer"
        className="group block overflow-hidden rounded-lg border border-rule bg-surface p-2 print:border-0 print:p-0"
        aria-label={`Open the full-size certificate: ${certificate.title} (opens in a new tab)`}
      >
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes="(min-width: 1024px) 640px, 100vw"
          className="h-auto w-full rounded transition-transform duration-500 group-hover:scale-[1.015]"
        />
      </a>

      <div>
        <p className="label">
          {certificate.date} &middot; {certificate.place}
        </p>
        <h3 className="mt-3 text-2xl font-semibold leading-tight tracking-tight">{certificate.title}</h3>
        <p className="mt-1 text-muted">{certificate.issuer}</p>
        <p className="mt-5 leading-relaxed text-muted">{certificate.description}</p>

        {certificate.visited && (
          <>
            <h4 className="label mt-6">Companies visited</h4>
            <ul className="mt-2 space-y-1 text-sm">
              {certificate.visited.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </>
        )}

        <a
          href={image.src}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-block text-sm underline underline-offset-4 hover:text-accent print:hidden"
        >
          View full size &nearr;
        </a>
      </div>
    </article>
  );
}
