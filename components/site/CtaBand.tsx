export default function CtaBand({ title, text, children }: { title: string; text: string; children: React.ReactNode }) {
  return (
    <section className="bg-secondary">
      <div className="mx-auto max-w-3xl px-5 py-16 text-center sm:px-6 lg:py-20">
        <h2 className="text-3xl font-bold">{title}</h2>
        <p className="mt-3">{text}</p>
        <div className="mt-7 flex flex-wrap justify-center gap-4">{children}</div>
      </div>
    </section>
  );
}
