"use client";

import { cn } from "@/lib/utils";
import { CheckCircle2, AlertCircle } from "lucide-react";
import type {
  InputHTMLAttributes,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";

const fieldBase =
  "w-full rounded-xl border border-line bg-white/70 px-4 py-3 text-[0.9rem] text-ink placeholder:text-mist/60 outline-none transition-all duration-300 focus:border-forest/50 focus:bg-white focus:ring-2 focus:ring-forest/10";

export function Label({ children, htmlFor }: { children: React.ReactNode; htmlFor?: string }) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-2 block text-[0.7rem] font-bold tracking-[0.12em] uppercase text-ink/60"
    >
      {children}
    </label>
  );
}

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(fieldBase, className)} {...props} />;
}

export function Select({
  className,
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select className={cn(fieldBase, "appearance-none", className)} {...props}>
      {children}
    </select>
  );
}

export function Textarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea rows={5} className={cn(fieldBase, "resize-y", className)} {...props} />;
}

export function SubmitButton({
  children,
  submitting,
  submittingLabel,
}: {
  children: React.ReactNode;
  submitting: boolean;
  submittingLabel: string;
}) {
  return (
    <button
      type="submit"
      disabled={submitting}
      className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-8 py-3.5 text-[0.8rem] font-semibold tracking-[0.06em] uppercase text-cream transition-all duration-300 hover:bg-forest-2 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {submitting ? submittingLabel : children}
    </button>
  );
}

export function FormStatus({
  status,
  successText,
  errorText,
}: {
  status: "success" | "error" | null;
  successText: string;
  errorText: string;
}) {
  if (!status) return null;
  const success = status === "success";
  return (
    <div
      role="status"
      className={cn(
        "flex items-start gap-3 rounded-xl border p-4 text-sm leading-relaxed",
        success
          ? "border-forest/20 bg-forest/[0.06] text-forest"
          : "border-red-800/20 bg-red-800/[0.06] text-red-900"
      )}
    >
      {success ? (
        <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
      ) : (
        <AlertCircle size={18} className="mt-0.5 shrink-0" />
      )}
      {success ? successText : errorText}
    </div>
  );
}

/** Hidden honeypot field — bots fill it, humans never see it. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
      <label>
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

export async function submitForm(
  form: HTMLFormElement,
  extra: Record<string, string>
): Promise<boolean> {
  const data = new FormData(form);
  for (const [k, v] of Object.entries(extra)) data.set(k, v);
  try {
    const res = await fetch("/api/contact", { method: "POST", body: data });
    return res.ok;
  } catch {
    return false;
  }
}
