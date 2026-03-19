import Link from "next/link";
import Image from "next/image";
import { BRAND, CONTACT, SOCIAL, NAV_LINKS } from "@/lib/constants";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.34-6.34V9.4a8.16 8.16 0 004.76 1.52V7.48a4.85 4.85 0 01-1-.79z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="bg-surface-dark text-surface-dark-foreground">
      {/* Main footer */}
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <Image
              src="/images/brand/logo-header.png"
              alt="Estresso Cafe"
              width={988}
              height={172}
              className="brightness-0 invert"
              style={{ width: "auto", height: "2rem" }}
            />
            <p className="max-w-xs text-sm leading-relaxed text-surface-dark-foreground/70">
              {BRAND.description}
            </p>
            <div className="flex gap-3 pt-2">
              <a
                href={SOCIAL.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex size-10 items-center justify-center rounded-full border border-surface-dark-foreground/20 transition-colors hover:border-accent hover:text-accent"
              >
                <InstagramIcon className="size-5" />
              </a>
              <a
                href={SOCIAL.tiktok.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="flex size-10 items-center justify-center rounded-full border border-surface-dark-foreground/20 transition-colors hover:border-accent hover:text-accent"
              >
                <TikTokIcon className="size-5" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex flex-col gap-4">
            <h3 className="font-heading text-lg font-semibold text-white">
              Estresso
            </h3>
            <nav className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-surface-dark-foreground/70 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-4">
            <h3 className="font-heading text-lg font-semibold text-white">
              Contacto
            </h3>
            <div className="flex flex-col gap-2 text-sm text-surface-dark-foreground/70">
              <p>{CONTACT.address}</p>
              <p>
                {CONTACT.city} &middot; {CONTACT.country}
              </p>
              <p>{CONTACT.zip}</p>
              <a
                href={`mailto:${CONTACT.email}`}
                className="transition-colors hover:text-white"
              >
                {CONTACT.email}
              </a>
              <a
                href={`tel:${CONTACT.phone}`}
                className="transition-colors hover:text-white"
              >
                {CONTACT.phone}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-surface-dark-foreground/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-8">
          <p className="text-xs text-surface-dark-foreground/70">
            &copy; {new Date().getFullYear()} {BRAND.name}
          </p>
          <div className="flex gap-4">
            <a
              href={SOCIAL.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-surface-dark-foreground/70 transition-colors hover:text-white"
            >
              Instagram
            </a>
            <a
              href={SOCIAL.tiktok.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-surface-dark-foreground/70 transition-colors hover:text-white"
            >
              TikTok
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
