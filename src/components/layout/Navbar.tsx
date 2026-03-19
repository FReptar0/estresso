"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { WaitlistModal } from "@/components/shared/WaitlistModal";
import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [waitlistOpen, setWaitlistOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 50);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navBg = scrolled || !isHome
    ? "bg-background/95 backdrop-blur-md border-b border-border shadow-sm"
    : "bg-transparent";

  const textColor = scrolled || !isHome
    ? "text-foreground"
    : "text-white";

  return (
    <>
      <header
        className={cn(
          "fixed top-0 right-0 left-0 z-50 transition-all duration-300",
          navBg
        )}
      >
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:h-20 md:px-8">
          {/* Logo */}
          <Link href="/" className="relative z-10 flex items-center gap-2">
            <Image
              src="/images/brand/logo-header.png"
              alt="Estresso Cafe"
              width={140}
              height={24}
              className={cn(
                "h-6 w-auto transition-all md:h-7",
                !scrolled && isHome && "brightness-0 invert"
              )}
              style={{ width: "auto" }}
            />
          </Link>

          {/* Desktop nav */}
          <div className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium tracking-wide uppercase transition-colors hover:text-accent",
                  textColor,
                  pathname === link.href && "text-accent"
                )}
              >
                {link.label}
              </Link>
            ))}
            <Button
              onClick={() => setWaitlistOpen(true)}
              className="h-10 px-5 bg-secondary text-secondary-foreground text-sm font-semibold hover:bg-secondary/90"
            >
              Lista de espera
            </Button>
          </div>

          {/* Mobile hamburger */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <button
                className={cn(
                  "flex size-10 flex-col items-center justify-center gap-1.5 md:hidden",
                  textColor
                )}
                aria-label="Abrir menu"
              >
                <span className="block h-0.5 w-6 bg-current transition-transform" />
                <span className="block h-0.5 w-6 bg-current transition-opacity" />
                <span className="block h-0.5 w-6 bg-current transition-transform" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80 bg-background p-8">
              <div className="flex flex-col gap-6 pt-8">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "font-heading text-2xl font-medium transition-colors hover:text-accent",
                      pathname === link.href
                        ? "text-accent"
                        : "text-foreground"
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
                <Button
                  onClick={() => {
                    setMobileOpen(false);
                    setWaitlistOpen(true);
                  }}
                  className="mt-4 h-12 bg-secondary text-secondary-foreground text-sm font-semibold hover:bg-secondary/90"
                >
                  Lista de espera
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </nav>
      </header>

      <WaitlistModal open={waitlistOpen} onOpenChange={setWaitlistOpen} />
    </>
  );
}
