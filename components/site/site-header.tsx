import Link from "next/link";
import { site } from "@/content/site";
import { NavLinks } from "@/components/site/nav-links";

export function SiteHeader() {
  return (
    <header className="mb-12 flex shrink-0 flex-col items-start gap-2 text-[20px] md:sticky md:top-[8vh] md:mb-0 md:w-[176px] md:self-start">
      <Link
        href="/"
        className="font-bold tracking-[-0.01em] text-ink no-underline"
      >
        {site.name}
      </Link>
      <nav aria-label="Primary">
        <NavLinks items={site.nav} />
      </nav>
    </header>
  );
}
