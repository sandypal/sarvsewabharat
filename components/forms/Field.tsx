import * as React from "react";
import { cn } from "@/lib/utils";

const control =
  "block w-full rounded-md border border-input bg-background px-4 text-base text-foreground placeholder:text-muted-foreground aria-[invalid=true]:border-destructive";

type Shared = {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  optional?: boolean;
  className?: string;
};

function describedBy(id: string, hint?: string, error?: string) {
  return [error && `${id}-error`, hint && `${id}-hint`].filter(Boolean).join(" ") || undefined;
}

function Wrapper({ id, label, hint, error, optional, className, children }: Shared & { children: React.ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block font-semibold">
        {label}
        {optional && <span className="font-normal text-muted-foreground"> (optional)</span>}
      </label>
      {children}
      {hint && (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-muted-foreground">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-semibold text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

export function TextField({
  id, label, hint, error, optional, className, ...props
}: Shared & Omit<React.InputHTMLAttributes<HTMLInputElement>, "id">) {
  return (
    <Wrapper {...{ id, label, hint, error, optional, className }}>
      <input
        id={id}
        name={id}
        aria-invalid={!!error}
        aria-describedby={describedBy(id, hint, error)}
        aria-required={!optional}
        className={cn(control, "h-12")}
        {...props}
      />
    </Wrapper>
  );
}

export function TextAreaField({
  id, label, hint, error, optional, className, ...props
}: Shared & Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "id">) {
  return (
    <Wrapper {...{ id, label, hint, error, optional, className }}>
      <textarea
        id={id}
        name={id}
        rows={4}
        aria-invalid={!!error}
        aria-describedby={describedBy(id, hint, error)}
        aria-required={!optional}
        className={cn(control, "py-3")}
        {...props}
      />
    </Wrapper>
  );
}

export function SelectField({
  id, label, hint, error, optional, className, placeholder, options, ...props
}: Shared & {
  placeholder: string;
  options: { value: string; label: string }[];
} & Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "id">) {
  return (
    <Wrapper {...{ id, label, hint, error, optional, className }}>
      <select
        id={id}
        name={id}
        aria-invalid={!!error}
        aria-describedby={describedBy(id, hint, error)}
        aria-required={!optional}
        className={cn(control, "h-12")}
        {...props}
      >
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </Wrapper>
  );
}

export function FormError({ message }: { message: string }) {
  return (
    <div role="alert">
      {message && (
        <p className="rounded-md border border-destructive p-4 font-semibold text-destructive">{message}</p>
      )}
    </div>
  );
}
