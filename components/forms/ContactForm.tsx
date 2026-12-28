"use client";

import { useEffect, useRef, useState } from "react";
import { FormError, SelectField, TextAreaField, TextField } from "@/components/forms/Field";
import { Button } from "@/components/ui/button";
import { track } from "@/lib/analytics";
import { sendContactMessage } from "@/lib/api";
import { checks, reportErrors, type Errors } from "@/lib/validate";

const empty = { name: "", email: "", phone: "", city: "", interest: "", message: "" };
type Key = keyof typeof empty;

const interests = [
  "Shiksha Sankalp: education",
  "Life Savers: blood donation",
  "Shakti Sankalp: women's skills",
  "Runs and sports events",
  "Social work internship",
  "Wherever I'm needed",
].map((label) => ({ value: label, label }));

/** Both forms post to the contact API; volunteer details are put into the message. */
export default function ContactForm({ kind }: { kind: "contact" | "volunteer" }) {
  const volunteer = kind === "volunteer";
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState<Errors<Key>>({});
  const [failure, setFailure] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const done = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (status === "sent") done.current?.focus();
  }, [status]);

  const bind = (key: Key) => ({
    id: key,
    value: form[key],
    error: errors[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setForm({ ...form, [key]: e.target.value });
      setErrors({ ...errors, [key]: undefined });
    },
  });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFailure("");
    const found = reportErrors<Key>({
      name: checks.name(form.name),
      phone: volunteer || form.phone ? checks.phone(form.phone) : undefined,
      email: checks.email(form.email),
      city: volunteer && !form.city.trim() ? "Enter your city or town." : undefined,
      interest: volunteer && !form.interest ? "Choose where you'd like to help." : undefined,
      message: !volunteer && !form.message.trim() ? "Write your message." : undefined,
    });
    setErrors(found ?? {});
    if (found) return;

    setStatus("sending");
    const { name, email, phone } = form;
    const message = volunteer
      ? [`Volunteer sign-up`, `City: ${form.city}`, `Interest: ${form.interest}`, form.message && `Note: ${form.message}`]
          .filter(Boolean)
          .join("\n")
      : form.message;
    const result = await sendContactMessage({ name, email, phone, message });
    if (result.ok) {
      track(volunteer ? "volunteer_signup" : "contact_message");
      setStatus("sent");
      setForm(empty);
    } else {
      setFailure(result.message);
      setStatus("idle");
    }
  };

  if (status === "sent") {
    return (
      <div className="rounded-lg bg-secondary p-6 sm:p-8">
        <h2 ref={done} tabIndex={-1} className="text-2xl font-bold outline-none">
          {volunteer ? "You're signed up" : "Message sent"}
        </h2>
        <p className="mt-2 text-lg">
          {volunteer
            ? "Thank you. A coordinator will contact you about how you can help."
            : "Thank you. We'll reply by phone or email."}
        </p>
        <Button variant="outline" className="mt-5" onClick={() => setStatus("idle")}>
          {volunteer ? "Sign up someone else" : "Send another message"}
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <TextField {...bind("name")} label="Full name" autoComplete="name" />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField {...bind("phone")} label="Mobile number" type="tel" autoComplete="tel" optional={!volunteer} />
        <TextField {...bind("email")} label="Email" type="email" autoComplete="email" />
      </div>
      {volunteer && (
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField {...bind("city")} label="City or town" autoComplete="address-level2" />
          <SelectField {...bind("interest")} label="Where would you like to help?" placeholder="Choose one" options={interests} />
        </div>
      )}
      <TextAreaField
        {...bind("message")}
        label={volunteer ? "Anything we should know?" : "Message"}
        optional={volunteer}
        rows={volunteer ? 3 : 5}
      />
      <FormError message={failure} />
      <Button type="submit" size="lg" disabled={status === "sending"} className="w-full sm:w-auto">
        {status === "sending" ? "Sending…" : volunteer ? "Sign up to volunteer" : "Send message"}
      </Button>
    </form>
  );
}
