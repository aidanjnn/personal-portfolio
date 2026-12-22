import Link from "next/link";
import { site } from "@/content/site";
import { NavLinks } from "@/components/site/nav-links";

export function SiteHeader() {
  return (
    <header className="mb-12 flex flex-col items-start gap-2 text-[15px] lg:fixed lg:top-[8vh] lg:left-8 lg:mb-0">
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
