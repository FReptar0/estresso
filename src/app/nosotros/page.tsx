import type { Metadata } from "next";
import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { PageHero } from "@/components/shared/PageHero";
import { FOUNDER, SOCIAL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "Conoce la historia detras de Estresso Cafe. Cafe de especialidad, mindfulness y comunidad en Guadalajara.",
};

const values = [
  {
    title: "Ritual",
    description:
      "Cada taza es una pausa sagrada. No servimos cafe rapido, servimos momentos de reconexion.",
    icon: (
      <svg className="size-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.047 8.287 8.287 0 009 9.601a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18a3.75 3.75 0 00.495-7.468 5.99 5.99 0 00-1.925 3.547 5.975 5.975 0 01-2.133-1.001A3.75 3.75 0 0012 18z" />
      </svg>
    ),
  },
  {
    title: "Origen",
    description:
      "Granos 100% arabica de las mejores regiones cafetaleras de Mexico, tostados con precision.",
    icon: (
      <svg className="size-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12.75 3.03v.568c0 .334.148.65.405.864l1.068.89c.442.369.535 1.01.216 1.49l-.51.766a2.25 2.25 0 01-1.161.886l-.143.048a1.107 1.107 0 00-.57 1.664c.369.555.169 1.307-.427 1.605L9 13.125l.423 1.059a.956.956 0 01-1.652.928l-.679-.906a1.125 1.125 0 00-1.906.172L4.5 15.75l-.612.153M12.75 3.031a9 9 0 00-8.862 12.872M12.75 3.031a9 9 0 016.69 14.036m0 0l-.177-.529A2.25 2.25 0 0017.128 15H16.5l-.324-.324a1.453 1.453 0 00-2.328.377l-.036.073a1.586 1.586 0 01-.982.816l-.99.282c-.55.157-.894.702-.8 1.267l.073.438c.08.474.49.821.97.821.846 0 1.598.542 1.865 1.345l.215.643m5.276-3.67a9.012 9.012 0 01-5.276 3.67" />
      </svg>
    ),
  },
  {
    title: "Comunidad",
    description:
      "Un espacio donde el estres se queda en la puerta y las conversaciones fluyen como el cafe.",
    icon: (
      <svg className="size-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
    ),
  },
  {
    title: "Calidad",
    description:
      "Desde la seleccion del grano hasta la extraccion final, cada paso busca la excelencia.",
    icon: (
      <svg className="size-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
      </svg>
    ),
  },
];

export default function NosotrosPage() {
  return (
    <>
      <PageHero
        title="Nosotros"
        subtitle="La historia detras de cada taza"
        image="/images/hero/barista-hero.jpg"
        imageAlt="Barista de Estresso Cafe preparando cafe"
      />

      {/* Brand Story */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
            <ScrollReveal>
              <p className="mb-3 text-sm font-semibold tracking-[0.15em] uppercase text-secondary">
                Nuestra historia
              </p>
              <h2 className="font-heading text-4xl font-bold leading-tight text-foreground md:text-5xl">
                Antes del primer sorbo, el mundo puede sentirse caotico
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                Pero despues de un buen cafe, todo cambia: el dia se ilumina, el
                corazon sonrie y el espiritu encuentra calma.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                <strong className="text-foreground">Estresso</strong> nacio para
                recordarte eso: que la vida se saborea mejor cuando te das un
                momento para respirar, disfrutar y reconectar contigo.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={150}>
              <div className="relative aspect-square overflow-hidden rounded-2xl">
                <Image
                  src="/images/about/coffee-closeup.jpg"
                  alt="Cafe de especialidad preparado en Estresso"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Coffee Philosophy */}
      <section className="bg-muted py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <ScrollReveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-3 text-sm font-semibold tracking-[0.15em] uppercase text-secondary">
                Nuestro cafe
              </p>
              <h2 className="font-heading text-4xl font-bold leading-tight text-foreground md:text-5xl">
                Este no es solo cafe, es tu reset espiritual
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                Seleccionamos granos 100% arabica, cultivados en las mejores
                regiones cafetaleras de Mexico. Nuestro proceso de tueste busca
                resaltar notas dulces y acarameladas. Queremos que cada sorbo te
                haga cerrar los ojos y decir:{" "}
                <em>&ldquo;esto es diferente&rdquo;</em>.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                Mas que un cafe, Estresso es una invitacion al presente: respira
                y disfruta el momento.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Barista Profile */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
            <ScrollReveal>
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                <Image
                  src="/images/about/erick-portrait.jpg"
                  alt={FOUNDER.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <p className="mb-3 text-sm font-semibold tracking-[0.15em] uppercase text-secondary">
                El barista
              </p>
              <h2 className="font-heading text-4xl font-bold leading-tight text-foreground md:text-5xl">
                {FOUNDER.name}
              </h2>
              <blockquote className="mt-6 border-l-4 border-accent pl-4">
                <p className="font-heading text-xl font-medium leading-relaxed text-foreground italic">
                  &ldquo;{FOUNDER.quote}&rdquo;
                </p>
              </blockquote>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                Erick es el alma detras de Estresso. Su pasion por el cafe de
                especialidad y su filosofia de vida centrada en la felicidad y el
                mindfulness son el motor de cada taza que servimos.
              </p>
              <div className="mt-6 flex gap-3">
                <a
                  href={FOUNDER.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
                >
                  Instagram
                </a>
                <a
                  href={SOCIAL.tiktok.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
                >
                  TikTok
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="bg-muted py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <ScrollReveal>
            <div className="mx-auto mb-16 max-w-2xl text-center">
              <p className="mb-3 text-sm font-semibold tracking-[0.15em] uppercase text-secondary">
                Lo que nos mueve
              </p>
              <h2 className="font-heading text-4xl font-bold leading-tight text-foreground md:text-5xl">
                Nuestros valores
              </h2>
            </div>
          </ScrollReveal>
          <div className="grid gap-6 sm:grid-cols-2">
            {values.map((value, i) => (
              <ScrollReveal key={value.title} delay={i * 80}>
                <div className="flex gap-5 rounded-2xl bg-card p-8 shadow-sm">
                  <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-muted text-primary">
                    {value.icon}
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-foreground">
                      {value.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {value.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
