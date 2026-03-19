import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function StorySection() {
  return (
    <section id="historia" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="grid items-center gap-12 md:grid-cols-5 md:gap-16">
          {/* Text */}
          <div className="md:col-span-3">
            <ScrollReveal>
              <p className="mb-3 text-sm font-semibold tracking-[0.15em] uppercase text-secondary">
                Nuestra historia
              </p>
              <h2 className="font-heading text-4xl font-bold leading-tight text-foreground md:text-5xl">
                Donde el estres
                <br />
                se convierte en <span className="text-primary">espresso</span>
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                <strong className="text-foreground">Estresso</strong> surge de
                un juego de palabras:{" "}
                <em>&ldquo;estres&rdquo; + &ldquo;espresso&rdquo;</em>.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                Comenzamos con una idea simple: ofrecer cafe de alta calidad que
                no solo despierte tu mente, sino tambien tu espiritu. Queriamos
                romper la rutina del &ldquo;cafe rapido para sobrevivir el
                dia&rdquo; y convertir cada taza en un{" "}
                <strong className="text-foreground">ritual de felicidad</strong>.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                Asi fuimos disenando cada detalle: desde la seleccion de granos
                y el tueste perfecto, hasta la creacion de nuestro personaje
                unico: el{" "}
                <strong className="text-foreground">Buda feliz</strong>, que nos
                guia e inspira a disfrutar el presente.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <Button
                asChild
                className="mt-8 h-12 px-6 bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 rounded-full"
              >
                <Link href="/nosotros">Conoce mas</Link>
              </Button>
            </ScrollReveal>
          </div>

          {/* Image */}
          <ScrollReveal className="md:col-span-2" delay={150}>
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
              <Image
                src="/images/about/cafe-interior.jpg"
                alt="Interior de Estresso Cafe"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 40vw"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
