"use client";

import { useEffect, useRef, useState } from "react";
import { SelectField, TextField } from "@/components/forms/Field";
import CopyButton from "@/components/site/CopyButton";
import { Button } from "@/components/ui/button";
import { track } from "@/lib/analytics";
import { causes, isCause } from "@/lib/causes";
import { cleanFundraiser } from "@/lib/fundraiser";
import { site } from "@/lib/site";
import { reportErrors, type Errors } from "@/lib/validate";

/** Makes a donation link that carries the fundraiser's name. Nothing is sent or stored. */
export default function FundraiserForm() {
  const [name, setName] = useState("");
  const [cause, setCause] = useState("");
  const [errors, setErrors] = useState<Errors<"fundraiser" | "cause">>({});
  const [made, setMade] = useState<{ name: string; url: string } | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (made) heading.current?.focus();
  }, [made]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = cleanFundraiser(name);
    const found = reportErrors<"fundraiser" | "cause">({
      fundraiser: clean ? undefined : "Use 2 to 40 letters or numbers, for example “Asha's birthday”.",
      cause: isCause(cause) ? undefined : "Choose a cause.",
    });
    setErrors(found ?? {});
    if (found) return setMade(null);
    setMade({ name: clean, url: `${site.url}/donate/?${new URLSearchParams({ cause, fundraiser: clean, utm_campaign: "supporter-fundraiser" })}` });
    track("fundraiser_link_created", { cause });
  };

  return (
    <div>
      <form onSubmit={submit} noValidate className="space-y-5">
        <TextField
          id="fundraiser"
          label="Name of your fundraiser"
          hint="Everyone who opens the link sees this. Use a first name, team or event, not private details."
          autoComplete="off"
          maxLength={40}
          value={name}
          error={errors.fundraiser}
          onChange={(e) => {
            setName(e.target.value);
            setErrors({ ...errors, fundraiser: undefined });
          }}
        />
        <SelectField
          id="cause"
          label="What are you raising money for?"
          placeholder="Choose a cause"
          options={causes}
          value={cause}
          error={errors.cause}
          onChange={(e) => {
            setCause(e.target.value);
            setErrors({ ...errors, cause: undefined });
          }}
        />
        <Button type="submit" size="lg" className="w-full sm:w-auto">Create my link</Button>
      </form>
      {made && (
        <div className="mt-8 rounded-xl bg-secondary p-5 sm:p-6">
          <h3 ref={heading} tabIndex={-1} className="text-xl font-bold outline-none">Your link is ready</h3>
          <p className="mt-2 break-all text-foreground!">{made.url}</p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Button asChild>
              <a
                href={`https://wa.me/?text=${encodeURIComponent(`${made.name}: I'm raising money for ${site.name}. Please give here: ${made.url}`)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Share on WhatsApp
              </a>
            </Button>
            <CopyButton value={made.url} label="fundraiser link" event="copy_fundraiser_link" />
          </div>
        </div>
      )}
    </div>
  );
}
