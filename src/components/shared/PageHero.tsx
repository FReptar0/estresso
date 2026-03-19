import Image from "next/image";

export function PageHero({
  title,
  subtitle,
  image,
  imageAlt,
}: {
  title: string;
  subtitle?: string;
  image: string;
  imageAlt: string;
}) {
  return (
    <section className="relative flex min-h-[50vh] items-center justify-center overflow-hidden">
      <Image
        src={image}
        alt={imageAlt}
        fill
        className="object-cover"
        preload
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/20" />
      <div className="relative z-10 mx-auto max-w-4xl px-6 pt-20 text-center">
        <h1 className="font-heading text-5xl font-bold text-white md:text-6xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 text-lg text-white/80 md:text-xl">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
