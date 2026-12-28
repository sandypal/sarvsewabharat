"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { FormError, SelectField, TextAreaField, TextField } from "@/components/forms/Field";
import { Button } from "@/components/ui/button";
import { track } from "@/lib/analytics";
import { sendContactMessage } from "@/lib/api";
import { checks, reportErrors, type Errors } from "@/lib/validate";

const empty = { name: "", company: "", email: "", phone: "", project: "", budget: "", message: "" };
type Key = keyof typeof empty;

type Option = { value: string; label: string };
const budgetOptions = ["Under ₹5 lakh", "₹5 lakh to ₹25 lakh", "₹25 lakh to ₹1 crore", "Above ₹1 crore", "Not decided"].map(
  (label) => ({ value: label, label }),
);

/** Posts to the contact API, so the CSR details are put into the message. */
function EnquiryForm({ projects, initialProject }: { projects: Option[]; initialProject: string }) {
  const router = useRouter();
  const projectOptions = [...projects, { value: "not-sure", label: "Not sure yet" }];
  const [form, setForm] = useState({ ...empty, project: initialProject });
  const [errors, setErrors] = useState<Errors<Key>>({});
  const [failure, setFailure] = useState("");
  const [sending, setSending] = useState(false);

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
      company: form.company.trim() ? undefined : "Enter your company or foundation name.",
      email: checks.email(form.email),
      phone: checks.phone(form.phone),
      project: form.project ? undefined : "Choose a programme, or “Not sure yet”.",
    });
    setErrors(found ?? {});
    if (found) return;

    setSending(true);
    const project = projectOptions.find((p) => p.value === form.project)?.label;
    const message = [
      "CSR enquiry",
      `Company: ${form.company}`,
      `Programme: ${project}`,
      `Budget: ${form.budget || "Not given"}`,
      form.message && `Note: ${form.message}`,
    ]
      .filter(Boolean)
      .join("\n");
    const result = await sendContactMessage({ name: form.name, email: form.email, phone: form.phone, message });
    if (result.ok) {
      track("csr_enquiry", { project: form.project });
      router.push("/csr/thank-you");
      return;
    }
    setFailure(result.message);
    setSending(false);
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField {...bind("name")} label="Your name" autoComplete="name" />
        <TextField {...bind("company")} label="Company or foundation" autoComplete="organization" />
        <TextField {...bind("email")} label="Work email" type="email" autoComplete="email" />
        <TextField {...bind("phone")} label="Mobile number" type="tel" autoComplete="tel" />
        <SelectField {...bind("project")} label="Programme" placeholder="Choose one" options={projectOptions} />
        <SelectField {...bind("budget")} label="Budget range" optional placeholder="Choose one" options={budgetOptions} />
      </div>
      <TextAreaField {...bind("message")} label="Location, timeline or documents you need" optional rows={4} />
      <FormError message={failure} />
      <Button type="submit" size="lg" disabled={sending} className="w-full sm:w-auto">
        {sending ? "Sending…" : "Request a proposal"}
      </Button>
    </form>
  );
}

function EnquiryFormFromUrl({ projects }: { projects: Option[] }) {
  const requested = useSearchParams().get("project");
  const initial = projects.find((p) => p.value === requested)?.value ?? "";
  return <EnquiryForm key={initial} projects={projects} initialProject={initial} />;
}

/** Programmes come from the page, which keeps the event data out of the browser bundle. */
export default function CsrForm({ projects }: { projects: Option[] }) {
  return (
    <Suspense fallback={<EnquiryForm projects={projects} initialProject="" />}>
      <EnquiryFormFromUrl projects={projects} />
    </Suspense>
  );
}
