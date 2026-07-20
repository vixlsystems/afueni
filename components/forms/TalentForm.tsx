"use client";

import { useRef, useState, type FormEvent } from "react";
import { Paperclip } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/en";
import type { Locale } from "@/lib/i18n/config";
import {
  Input,
  Select,
  Textarea,
  Label,
  SubmitButton,
  FormStatus,
  Honeypot,
  submitForm,
} from "./primitives";

const MAX_CV_BYTES = 4 * 1024 * 1024;

interface TalentFormProps {
  locale: Locale;
  fields: Dictionary["careers"]["form"]["fields"];
  shared: Dictionary["common"]["form"];
}

export function TalentForm({ locale, fields, shared }: TalentFormProps) {
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<"success" | "error" | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [fileError, setFileError] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (fileError) return;
    setSubmitting(true);
    setStatus(null);
    const ok = await submitForm(e.currentTarget, { formType: "talent", locale });
    setStatus(ok ? "success" : "error");
    setSubmitting(false);
  }

  return (
    <form onSubmit={onSubmit} className="relative space-y-5">
      <Honeypot />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="tn-name">{fields.fullName}</Label>
          <Input id="tn-name" name="name" required autoComplete="name" />
        </div>
        <div>
          <Label htmlFor="tn-email">{fields.email}</Label>
          <Input id="tn-email" name="email" type="email" required autoComplete="email" />
        </div>
        <div>
          <Label htmlFor="tn-phone">{fields.phone}</Label>
          <Input id="tn-phone" name="phone" type="tel" required autoComplete="tel" />
        </div>
        <div>
          <Label htmlFor="tn-location">{fields.location}</Label>
          <Input id="tn-location" name="location" required />
        </div>
        <div>
          <Label htmlFor="tn-profession">{fields.profession}</Label>
          <Input id="tn-profession" name="profession" required />
        </div>
        <div>
          <Label htmlFor="tn-experience">{fields.experience}</Label>
          <Select id="tn-experience" name="experience" required defaultValue="">
            <option value="" disabled hidden />
            {fields.experienceOptions.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </Select>
        </div>
      </div>
      <div>
        <Label htmlFor="tn-languages">{fields.languages}</Label>
        <Input
          id="tn-languages"
          name="languages"
          required
          placeholder={fields.languagesPlaceholder}
        />
      </div>
      <div>
        <Label htmlFor="tn-summary">{fields.summary}</Label>
        <Textarea
          id="tn-summary"
          name="message"
          required
          placeholder={fields.summaryPlaceholder}
        />
      </div>

      {/* CV upload */}
      <div>
        <Label htmlFor="tn-cv">{fields.cv}</Label>
        <input
          ref={fileRef}
          id="tn-cv"
          name="cv"
          type="file"
          accept=".pdf,.doc,.docx"
          className="sr-only"
          onChange={(e) => {
            const f = e.target.files?.[0] ?? null;
            setFileName(f ? f.name : null);
            setFileError(!!f && f.size > MAX_CV_BYTES);
          }}
        />
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className={
            "flex w-full items-center gap-3 rounded-xl border border-dashed px-4 py-4 text-[0.85rem] transition-all duration-300 " +
            (fileError
              ? "border-red-800/40 bg-red-800/[0.04] text-red-900"
              : "border-forest/30 bg-white/50 text-ink/70 hover:border-forest/60 hover:bg-white")
          }
        >
          <Paperclip size={16} className={fileError ? "text-red-900" : "text-gold-2"} />
          {fileName ?? fields.cvButton}
        </button>
        {fileError && <p className="mt-2 text-[0.78rem] text-red-900">{fields.cv}</p>}
      </div>

      <FormStatus status={status} successText={fields.success} errorText={shared.error} />
      <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <SubmitButton submitting={submitting} submittingLabel={shared.submitting}>
          {fields.submit}
        </SubmitButton>
        <p className="text-[0.74rem] leading-relaxed text-mist/80">{shared.privacy}</p>
      </div>
    </form>
  );
}
