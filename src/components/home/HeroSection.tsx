"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { WaitlistModal } from "@/components/shared/WaitlistModal";

export function HeroSection() {
  const [waitlistOpen, setWaitlistOpen] = useState(false);

  return (
    <>
      <section className="grain-overlay relative flex min-h-dvh items-center justify-center overflow-hidden">
        {/* Background image */}
        <Image
          src="/images/hero/barista-hero.jpg"
          alt="Barista preparando cafe de especialidad en Estresso"
          fill
          className="object-cover"
          preload
          sizes="100vw"
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />

        {/* Content */}
        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
          <p className="mb-4 text-sm font-medium tracking-[0.2em] uppercase text-white/70 md:text-base">
            Cafe de especialidad en Guadalajara
          </p>
          <h1 className="font-heading text-5xl font-bold leading-tight text-white md:text-6xl lg:text-7xl">
            Tu reset espiritual
            <br />
            <span className="text-[#e7d4c0]">comienza aqui</span>
          </h1>
          <p className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-white/80 md:text-xl">
            Cada taza es un ritual de felicidad. Respira, disfruta y reconecta
            contigo.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button
              onClick={() => setWaitlistOpen(true)}
              className="h-13 px-8 bg-secondary text-secondary-foreground text-sm font-semibold hover:bg-secondary/90 rounded-full"
            >
              Unete a la lista de espera
            </Button>
            <Button
              asChild
              variant="ghost"
              className="h-13 px-8 text-sm font-semibold text-white border border-white/30 hover:bg-white/10 hover:text-white rounded-full"
            >
              <a href="#historia">Conoce nuestra historia</a>
            </Button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg
            className="size-6 text-white/50"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </section>

      <WaitlistModal open={waitlistOpen} onOpenChange={setWaitlistOpen} />
    </>
  );
}
