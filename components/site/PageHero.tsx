export default function PageHero({ title, intro, lang }: { title: string; intro?: string; lang?: string }) {
  return (
    <section className="bg-secondary">
      <div className="mx-auto max-w-3xl px-5 py-14 text-center sm:px-6 lg:py-20">
        <h1 lang={lang} className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        {intro && <p className="mt-4 text-base sm:text-lg">{intro}</p>}
      </div>
    </section>
  );
}
