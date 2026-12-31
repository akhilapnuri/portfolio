import Link from "next/link";
import { site } from "@/content/site";

// Underline that grows from the left on hover
const linkStyle =
  "relative text-muted transition-colors hover:text-accent after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 hover:after:scale-x-100";

export function NavBar() {
  const external = [
    { label: "linkedin", href: site.links.linkedin },
    { label: "email", href: site.links.email },
  ].filter((l) => l.href);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-bg/80 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <Link href="/" className="font-display text-lg font-semibold">
          {site.name}
        </Link>

        <div className="flex items-center gap-4 text-sm sm:gap-6">
          <div className="hidden gap-6 sm:flex">
            {site.nav.map((l) => (
              <Link key={l.href} href={l.href} className={linkStyle}>
                {l.label}
              </Link>
            ))}
          </div>
          {external.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className={linkStyle}
            >
              {l.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
