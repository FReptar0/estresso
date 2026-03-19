"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export function ContactForm() {
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    // Simulate submission - replace with Formspree or API route
    await new Promise((r) => setTimeout(r, 1000));

    toast.success("Mensaje enviado", {
      description: "Te responderemos pronto. ¡Gracias!",
    });

    setLoading(false);
    (e.target as HTMLFormElement).reset();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-8 shadow-sm"
    >
      <h3 className="font-heading text-2xl font-bold text-foreground">
        Envíanos un mensaje
      </h3>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="contact-name">Nombre</Label>
          <Input
            id="contact-name"
            name="name"
            placeholder="Tu nombre"
            required
            autoComplete="given-name"
            className="h-11"
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="contact-lastname">Apellido</Label>
          <Input
            id="contact-lastname"
            name="lastname"
            placeholder="Tu apellido"
            autoComplete="family-name"
            className="h-11"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="contact-email">Email</Label>
        <Input
          id="contact-email"
          name="email"
          type="email"
          placeholder="tu@email.com"
          required
          autoComplete="email"
          className="h-11"
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="contact-message">Mensaje</Label>
        <Textarea
          id="contact-message"
          name="message"
          placeholder="¿En que podemos ayudarte?"
          required
          rows={5}
          className="resize-none"
        />
      </div>

      <Button
        type="submit"
        disabled={loading}
        className="h-12 bg-secondary text-secondary-foreground text-sm font-semibold hover:bg-secondary/90 rounded-lg"
      >
        {loading ? "Enviando..." : "Enviar mensaje"}
      </Button>
    </form>
  );
}
