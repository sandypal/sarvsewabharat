import { registrations } from "@/lib/site";
import { cn } from "@/lib/utils";

export default function Registrations({ className }: { className?: string }) {
  return (
    <dl className={cn("space-y-2", className)}>
      {registrations.map((r) => (
        <div key={r.id}>
          <dt className="font-semibold">{r.title}</dt>
          <dd>{r.text}</dd>
        </div>
      ))}
    </dl>
  );
}
