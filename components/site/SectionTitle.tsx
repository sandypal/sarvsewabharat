export default function SectionTitle({ title, text }: { title: string; text?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <h2 className="text-3xl font-bold lg:text-4xl">{title}</h2>
      {text && <p className="mt-3">{text}</p>}
    </div>
  );
}
