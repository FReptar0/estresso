import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { CONTACT } from "@/lib/constants";

export function LocationSection() {
  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="grid items-center gap-12 md:grid-cols-2">
          {/* Image */}
          <ScrollReveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src="/images/hero/cafe-ambiance.jpg"
                alt="Ambiente de Estresso Cafe"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </ScrollReveal>

          {/* Info */}
          <ScrollReveal delay={100}>
            <div className="flex flex-col gap-6">
              <p className="text-sm font-semibold tracking-[0.15em] uppercase text-secondary">
                Visitanos
              </p>
              <h2 className="font-heading text-4xl font-bold leading-tight text-foreground md:text-5xl">
                Pasate a tomar algo
              </h2>
              <div className="flex flex-col gap-3 text-lg text-muted-foreground">
                <p>{CONTACT.address}</p>
                <p>
                  {CONTACT.city} &middot; {CONTACT.country}
                </p>
                <p>{CONTACT.zip}</p>
              </div>
              <div className="flex flex-col gap-2 pt-2">
                <a
                  href={`tel:${CONTACT.phone}`}
                  className="flex items-center gap-3 text-foreground transition-colors hover:text-accent"
                >
                  <svg className="size-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                  {CONTACT.phone}
                </a>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="flex items-center gap-3 text-foreground transition-colors hover:text-accent"
                >
                  <svg className="size-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                  {CONTACT.email}
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
