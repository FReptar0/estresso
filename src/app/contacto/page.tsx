import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { ContactForm } from "@/components/contact/ContactForm";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { CONTACT, SOCIAL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Visitanos en Milan 2816, Col. Providencia, Guadalajara. Contacta a Estresso Cafe.",
};

export default function ContactoPage() {
  return (
    <>
      <PageHero
        title="Contacto"
        subtitle="Nos encantaria saber de ti"
        image="/images/about/coffee-closeup.jpg"
        imageAlt="Cafe de especialidad en Estresso"
      />

      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <div className="grid gap-16 md:grid-cols-5">
            {/* Contact info */}
            <ScrollReveal className="md:col-span-2">
              <div className="flex flex-col gap-8">
                <div>
                  <h2 className="font-heading text-3xl font-bold text-foreground">
                    Pasate a tomar algo
                  </h2>
                  <p className="mt-3 text-muted-foreground">
                    Estamos en el corazon de Providencia. Ven a conocernos y
                    descubre tu nuevo cafe favorito.
                  </p>
                </div>

                <div className="flex flex-col gap-5">
                  {/* Address */}
                  <div className="flex gap-4">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted text-primary">
                      <svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Direccion</p>
                      <p className="text-sm text-muted-foreground">
                        {CONTACT.address}
                        <br />
                        {CONTACT.city} &middot; {CONTACT.country}
                        <br />
                        {CONTACT.zip}
                      </p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex gap-4">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted text-primary">
                      <svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Telefono</p>
                      <a
                        href={`tel:${CONTACT.phone}`}
                        className="text-sm text-muted-foreground hover:text-accent"
                      >
                        {CONTACT.phone}
                      </a>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex gap-4">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted text-primary">
                      <svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Email</p>
                      <a
                        href={`mailto:${CONTACT.email}`}
                        className="text-sm text-muted-foreground hover:text-accent"
                      >
                        {CONTACT.email}
                      </a>
                    </div>
                  </div>

                  {/* Social */}
                  <div className="flex gap-4">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted text-primary">
                      <svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Redes</p>
                      <div className="flex gap-3 pt-1">
                        <a
                          href={SOCIAL.instagram.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-muted-foreground hover:text-accent"
                        >
                          Instagram
                        </a>
                        <a
                          href={SOCIAL.tiktok.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-muted-foreground hover:text-accent"
                        >
                          TikTok
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Contact form */}
            <ScrollReveal className="md:col-span-3" delay={100}>
              <ContactForm />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="h-[400px] w-full md:h-[500px]">
        <iframe
          src={CONTACT.mapsUrl}
          className="h-full w-full border-0 grayscale-[30%]"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Ubicacion de Estresso Cafe"
        />
      </section>
    </>
  );
}
