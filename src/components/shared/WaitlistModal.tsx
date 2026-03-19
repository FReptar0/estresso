"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export function WaitlistModal({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    // Simulate submission - replace with Formspree or API route
    await new Promise((r) => setTimeout(r, 800));
    setSubmitted(true);
    setLoading(false);
  }

  function handleClose(value: boolean) {
    onOpenChange(value);
    if (!value) {
      setTimeout(() => setSubmitted(false), 300);
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-md border-border bg-card p-8">
        {submitted ? (
          <div className="flex flex-col items-center gap-4 py-6 text-center">
            <div className="flex size-16 items-center justify-center rounded-full bg-muted">
              <svg
                className="size-8 text-secondary"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <DialogHeader>
              <DialogTitle className="font-heading text-2xl">
                ¡Bienvenido al ritual!
              </DialogTitle>
              <DialogDescription className="text-base text-muted-foreground">
                Te avisaremos cuando lancemos nuestra suscripcion de cafe.
                Prepara tu taza favorita.
              </DialogDescription>
            </DialogHeader>
          </div>
        ) : (
          <>
            <DialogHeader className="gap-2">
              <DialogTitle className="font-heading text-2xl">
                Se parte del ritual
              </DialogTitle>
              <DialogDescription className="text-base text-muted-foreground">
                Unete a nuestra lista de espera y se el primero en recibir cafe
                de especialidad directo a tu puerta.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="waitlist-name">Nombre</Label>
                <Input
                  id="waitlist-name"
                  name="name"
                  placeholder="Tu nombre"
                  required
                  autoComplete="given-name"
                  className="h-11"
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="waitlist-email">Email</Label>
                <Input
                  id="waitlist-email"
                  name="email"
                  type="email"
                  placeholder="tu@email.com"
                  required
                  autoComplete="email"
                  className="h-11"
                />
              </div>
              <Button
                type="submit"
                disabled={loading}
                className="mt-2 h-12 bg-accent text-accent-foreground text-sm font-semibold hover:bg-accent/90"
              >
                {loading ? "Enviando..." : "Quiero mi cafe"}
              </Button>
              <p className="text-center text-xs text-muted-foreground">
                Sin spam. Solo cafe y buenas noticias.
              </p>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
