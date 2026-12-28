import CopyButton from "@/components/site/CopyButton";
import { bank } from "@/lib/site";

const rows = [
  { label: "Account name", value: bank.accountName, copy: true },
  { label: "Account number", value: bank.accountNumber, copy: true },
  { label: "IFSC code", value: bank.ifsc, copy: true },
  { label: "Bank", value: bank.bankName, copy: false },
];

export default function BankInfoCard({ heading = "Donate by bank transfer" }: { heading?: string }) {
  return (
    <section className="rounded-lg border border-border p-5 sm:p-6">
      <h3 className="text-xl font-bold">{heading}</h3>
      <dl className="mt-3 divide-y divide-border">
        {rows.map((row) => (
          <div key={row.label} className="py-3">
            <dt className="text-sm text-muted-foreground">{row.label}</dt>
            <dd className="flex min-h-11 items-center justify-between gap-3 font-semibold tabular-nums">
              <span className="min-w-0 break-words">{row.value}</span>
              {row.copy && <CopyButton value={row.value} label={row.label.toLowerCase()} />}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
