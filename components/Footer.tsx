import UnderlineLink from "./UnderlineLink";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-32 border-t border-rule print:hidden">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 text-sm md:flex-row md:items-center md:justify-between md:px-8">
        <p className="text-muted">
          &copy; {site.name}
          <span className="block">{site.course}, Holy Cross of Davao College</span>
        </p>
        <ul className="flex flex-wrap gap-6">
          {site.socials.map((social) => (
            <li key={social.label}>
              <UnderlineLink href={social.href}>{social.label}</UnderlineLink>
            </li>
          ))}
        </ul>
        <UnderlineLink href="#main">Back to top &uarr;</UnderlineLink>
      </div>
    </footer>
  );
}
