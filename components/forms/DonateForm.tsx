"use client";

import { Suspense, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { FormError, SelectField, TextAreaField, TextField } from "@/components/forms/Field";
import Registrations from "@/components/site/Registrations";
import { Button } from "@/components/ui/button";
import { track } from "@/lib/analytics";
import { startDonation } from "@/lib/api";
import { causes, isCause } from "@/lib/causes";
import { cleanFundraiser } from "@/lib/fundraiser";
import { rememberDonation } from "@/lib/last-donation";
import { indianStates } from "@/lib/states";
import { rupees } from "@/lib/utils";
import { checks, reportErrors, type Errors } from "@/lib/validate";

const presets = [500, 1000, 2500, 5000, 10000];

/** What an amount pays for, by cause. Only causes with a published campaign have entries. */
export type Impacts = Record<string, { amount: number; impact: string }[]>;

const empty = { name: "", email: "", phone: "", pan: "", city: "", state: "", message: "" };
type Key = keyof typeof empty | "cause" | "amount";

function DonateForm({ impacts, initialCause, initialAmount = 1000, fundraiser = "" }: { impacts: Impacts; initialCause: string; initialAmount?: number; fundraiser?: string }) {
  const [amount, setAmount] = useState(String(initialAmount));
  const [other, setOther] = useState(!presets.includes(initialAmount));
  const [cause, setCause] = useState(initialCause);
  const [wantsReceipt, setWantsReceipt] = useState(false);
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState<Errors<Key>>({});
  const [failure, setFailure] = useState("");
  const [sending, setSending] = useState(false);
  const started = useRef(false);

  const value = Number(amount);
  const impact = impacts[cause]?.find((g) => g.amount === value)?.impact;
  const validAmount = Number.isInteger(value) && value >= 1;
  const bind = (key: keyof typeof empty) => ({
    id: key,
    value: form[key],
    error: errors[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setForm({ ...form, [key]: key === "pan" ? e.target.value.toUpperCase().trim() : e.target.value });
      setErrors({ ...errors, [key]: undefined });
    },
  });

  /** Counts a visitor once, when they first change anything in the form. */
  const trackStart = () => {
    if (started.current) return;
    started.current = true;
    track("donate_start");
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFailure("");
    const found = reportErrors<Key>({
      amount: validAmount ? undefined : "Enter an amount in whole rupees, ₹1 or more.",
      cause: isCause(cause) ? undefined : "Choose what your donation should support.",
      name: checks.name(form.name),
      phone: checks.phone(form.phone),
      email: checks.email(form.email),
      pan: wantsReceipt ? checks.pan(form.pan) : undefined,
    });
    setErrors(found ?? {});
    if (found) return;

    setSending(true);
    const result = await startDonation({
      ...form,
      message: [fundraiser && `Fundraiser: ${fundraiser}`, form.message].filter(Boolean).join("\n"),
      pan: wantsReceipt ? form.pan : "",
      city: wantsReceipt ? form.city : "",
      state: wantsReceipt ? form.state : "",
      cause,
      amount: value,
    });
    if (result.ok && result.data.payment_url) {
      rememberDonation(cause, value, fundraiser);
      track("payment_redirect", { cause, value, currency: "INR" });
      window.location.href = result.data.payment_url;
      return;
    }
    setFailure(
      result.ok
        ? "The payment page didn't open and you haven't been charged. Try again, or use UPI or bank transfer."
        : result.message,
    );
    setSending(false);
  };

  return (
    <form onSubmit={submit} onChange={trackStart} noValidate className="space-y-7">
      {fundraiser && (
        <p className="rounded-md bg-secondary px-4 py-3 text-secondary-foreground!">
          You&apos;re giving through a supporter&apos;s fundraiser: <strong>{fundraiser}</strong>
        </p>
      )}
      <fieldset>
        <legend className="text-2xl font-bold">Choose an amount</legend>
        <div className="mt-3 grid grid-cols-3 gap-2 sm:gap-3">
          {[...presets, null].map((p) => {
            const checked = p === null ? other : !other && value === p;
            return (
              <label
                key={p ?? "other"}
                className="flex min-h-14 cursor-pointer items-center justify-center rounded-md border border-input font-semibold tabular-nums has-checked:border-primary has-checked:bg-primary has-checked:text-primary-foreground has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring"
              >
                <input
                  type="radio"
                  name="preset"
                  className="sr-only"
                  checked={checked}
                  onChange={() => {
                    setOther(p === null);
                    setAmount(p === null ? "" : String(p));
                    setErrors({ ...errors, amount: undefined });
                  }}
                />
                {p === null ? "Other" : rupees(p)}
              </label>
            );
          })}
        </div>
        {other && (
          <TextField
            id="amount"
            label="Amount in rupees"
            inputMode="numeric"
            autoComplete="off"
            className="mt-4"
            value={amount}
            error={errors.amount}
            onChange={(e) => {
              setAmount(e.target.value.replace(/\D/g, ""));
              setErrors({ ...errors, amount: undefined });
            }}
          />
        )}
      </fieldset>

      <SelectField
        id="cause"
        label="What should it support?"
        placeholder="Choose a cause"
        options={causes}
        value={cause}
        error={errors.cause}
        hint={causes.find((c) => c.value === cause)?.supports}
        onChange={(e) => {
          setCause(e.target.value);
          setErrors({ ...errors, cause: undefined });
        }}
      />

      <fieldset className="space-y-5">
        <legend className="text-2xl font-bold">Your details</legend>
        <TextField {...bind("name")} label="Full name" autoComplete="name" className="mt-3" />
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField {...bind("phone")} label="Mobile number" type="tel" autoComplete="tel" />
          <TextField {...bind("email")} label="Email" type="email" autoComplete="email" />
        </div>
        <label className="flex min-h-11 cursor-pointer items-start gap-3 font-semibold">
          <input
            type="checkbox"
            checked={wantsReceipt}
            onChange={(e) => setWantsReceipt(e.target.checked)}
            className="mt-0.5 size-6 shrink-0 accent-primary"
          />
          I want an 80G tax receipt
        </label>
        {wantsReceipt && (
          <div className="space-y-5 border-l-4 border-primary pl-4 sm:pl-5">
            <TextField {...bind("pan")} label="PAN" hint="Needed to issue the 80G receipt." autoComplete="off" maxLength={10} />
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField {...bind("city")} label="City" optional autoComplete="address-level2" />
              <SelectField
                {...bind("state")}
                label="State"
                optional
                placeholder="Choose a state"
                options={indianStates.map((s) => ({ value: s, label: s }))}
              />
            </div>
          </div>
        )}
        <TextAreaField {...bind("message")} label="Message to the team" optional rows={2} />
      </fieldset>

      <p aria-live="polite" className="rounded-md bg-secondary px-4 py-3 font-semibold text-secondary-foreground! empty:hidden">
        {impact && `${rupees(value)}: ${impact}`}
      </p>
      <FormError message={failure} />
      <div>
        <Button type="submit" size="lg" disabled={sending} className="w-full text-xl">
          {sending ? "Opening payment page…" : validAmount ? `Donate ${rupees(value)}` : "Donate"}
        </Button>
        <p className="mt-3 flex items-start gap-2 text-base">
          <ShieldCheck className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden />
          You&apos;ll pay on Easebuzz, our payment gateway.
        </p>
        <p className="mt-2 text-base">
          <Link href="/transparency" className="font-semibold text-primary underline underline-offset-4">Check our registrations</Link>
        </p>
        <Registrations className="mt-2 text-base" />
      </div>
    </form>
  );
}

function DonateFormFromUrl({ impacts }: { impacts: Impacts }) {
  const params = useSearchParams();
  const requested = params.get("cause");
  const initial = isCause(requested) ? requested! : "";
  const linked = params.get("amount") ?? "";
  const amount = /^[1-9]\d{0,6}$/.test(linked) ? Number(linked) : undefined;
  const fundraiser = cleanFundraiser(params.get("fundraiser"));
  return <DonateForm key={`${initial}-${amount}`} impacts={impacts} initialCause={initial} initialAmount={amount} fundraiser={fundraiser} />;
}

export default function DonateFormLoader({ impacts }: { impacts: Impacts }) {
  return (
    <Suspense fallback={<DonateForm impacts={impacts} initialCause="" />}>
      <DonateFormFromUrl impacts={impacts} />
    </Suspense>
  );
}
