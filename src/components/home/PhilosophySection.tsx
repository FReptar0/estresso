import { ScrollReveal } from "@/components/shared/ScrollReveal";

const pillars = [
  {
    icon: (
      <svg className="size-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Mindfulness",
    description:
      "Cada taza es una invitacion a pausar, respirar y reconectar con el momento presente.",
  },
  {
    icon: (
      <svg className="size-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
      </svg>
    ),
    title: "Comunidad",
    description:
      "Un refugio urbano donde el estres se queda en la puerta y las conexiones florecen.",
  },
  {
    icon: (
      <svg className="size-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
      </svg>
    ),
    title: "Calidad",
    description:
      "Granos 100% arabica, cultivados en las mejores regiones cafetaleras de Mexico.",
  },
];

export function PhilosophySection() {
  return (
    <section className="grain-overlay relative bg-muted py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        {/* Quote */}
        <ScrollReveal>
          <blockquote className="mx-auto max-w-4xl">
            {/* Main quote line */}
            <p className="font-heading text-2xl font-medium leading-[1.6] text-foreground italic md:text-3xl lg:text-4xl text-center">
              &ldquo;El dolor es inevitable, el{" "}
              <span className="relative inline-block">
                <span className="text-muted-foreground/30">sufrimiento</span>
                {/* Monte-Valle-Monte-Linea recta marker stroke */}
                <svg
                  className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
                  viewBox="0 0 200 50"
                  preserveAspectRatio="none"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M-4 28 C5 28, 10 6, 22 6 C34 6, 34 44, 48 44 C62 44, 62 6, 76 6 C90 6, 90 44, 104 44 C118 44, 118 6, 130 6 C138 6, 142 20, 148 22 L205 22"
                    stroke="#c53030"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity="0.7"
                  />
                  <path
                    d="M-2 26 C6 26, 12 8, 24 8 C36 8, 36 42, 50 42 C64 42, 64 8, 78 8 C92 8, 92 42, 106 42 C120 42, 120 8, 132 8 C140 8, 144 22, 150 24 L203 24"
                    stroke="#c53030"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity="0.2"
                  />
                </svg>
                {/* "CAFE NO" written over "sufrimiento", offset after "su" */}
                <span
                  className="absolute -top-[0.9em] right-[-0.8em] whitespace-nowrap font-stamp text-xl font-bold tracking-wider text-accent uppercase not-italic md:text-2xl lg:text-3xl -rotate-1"
                >
                  cafe no
                </span>
              </span>{" "}
              es opcional&rdquo;
            </p>
            {/* Attribution */}
            <footer className="mt-4 text-center text-sm tracking-wide uppercase text-muted-foreground md:mt-5">
              &mdash; Buda
            </footer>
          </blockquote>
        </ScrollReveal>

        {/* Pillars */}
        <div className="mt-20 grid gap-8 md:grid-cols-3">
          {pillars.map((pillar, i) => (
            <ScrollReveal key={pillar.title} delay={i * 100}>
              <div className="flex flex-col items-center gap-4 rounded-2xl bg-card p-8 text-center shadow-sm">
                <div className="flex size-16 items-center justify-center rounded-full bg-muted text-primary">
                  {pillar.icon}
                </div>
                <h3 className="font-heading text-xl font-semibold text-foreground">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {pillar.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
