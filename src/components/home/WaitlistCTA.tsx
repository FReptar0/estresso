"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { WaitlistModal } from "@/components/shared/WaitlistModal";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function WaitlistCTA() {
  const [waitlistOpen, setWaitlistOpen] = useState(false);

  return (
    <>
      <section className="grain-overlay relative overflow-hidden bg-primary py-24 md:py-32">
        <div className="relative z-10 mx-auto max-w-3xl px-6 text-center md:px-8">
          <ScrollReveal>
            <p className="mb-3 text-sm font-semibold tracking-[0.15em] uppercase text-primary-foreground/70">
              Proximamente
            </p>
            <h2 className="font-heading text-4xl font-bold leading-tight text-primary-foreground md:text-5xl">
              Cafe de especialidad directo a tu puerta
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-primary-foreground/80">
              Estamos preparando nuestra suscripcion mensual de cafe. Se el
              primero en recibir granos recien tostados, ediciones limitadas y
              sorpresas de temporada.
            </p>
            <Button
              onClick={() => setWaitlistOpen(true)}
              className="mt-10 h-13 px-8 bg-accent text-accent-foreground text-sm font-semibold hover:bg-accent/90 rounded-full"
            >
              Quiero ser el primero
            </Button>
          </ScrollReveal>
        </div>
      </section>

      <WaitlistModal open={waitlistOpen} onOpenChange={setWaitlistOpen} />
    </>
  );
}
