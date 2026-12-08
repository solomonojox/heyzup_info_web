import Link from "next/link";
import { site } from "@/lib/site";

export function Mark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="10" className="fill-primary" />
      <path
        d="M8 12.2c0-1.5 1.2-2.7 2.7-2.7h9.2c1.5 0 2.7 1.2 2.7 2.7v5.6c0 1.5-1.2 2.7-2.7 2.7H15l-3.6 2.8v-2.8h-1.7c-1.5 0-2.7-1.2-2.7-2.7v-5.6z"
        fill="white"
      />
      <circle cx="13.2" cy="15" r="1.15" className="fill-secondary" />
      <circle cx="16.6" cy="15" r="1.15" className="fill-secondary" />
      <circle cx="20" cy="15" r="1.15" className="fill-secondary" />
    </svg>
  );
}

const links = [
  { href: "/#features", label: "Features" },
  { href: "/#start", label: "Signup" },
  { href: "/#calls", label: "Calls" },
  { href: "/privacy", label: "Privacy" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link href="/" className="flex items-center gap-2.5 font-display text-xl tracking-tight text-ink">
          <Mark />
          {site.name}
        </Link>
        <nav className="hidden items-center gap-7 text-sm text-foreground/80 sm:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="transition-colors hover:text-primary">
              {link.label}
            </Link>
          ))}
        </nav>
        <a
          href={`mailto:${site.email}`}
          className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
        >
          Contact
        </a>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-14 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2.5 font-display text-2xl">
            <Mark />
            {site.name}
          </div>
          <p className="mt-4 max-w-md text-sm leading-6 text-paper/75">
            Messaging for the phone number you already have. Chats, groups, photos, voice notes,
            calls, and a status that lasts a day.
          </p>
        </div>
        <div className="flex flex-col gap-2 text-sm text-paper/80">
          <a className="hover:text-secondary" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          <Link className="hover:text-secondary" href="/privacy">
            Privacy notice
          </Link>
        </div>
      </div>
    </footer>
  );
}
