"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";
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

type TabKey = "business" | "recruitment" | "training";

interface EnquiryTabsProps {
  locale: Locale;
  tabs: Dictionary["contact"]["tabs"];
  forms: Dictionary["contact"]["forms"];
  shared: Dictionary["common"]["form"];
}

export function EnquiryTabs({ locale, tabs, forms, shared }: EnquiryTabsProps) {
  const searchParams = useSearchParams();
  const initial = (searchParams.get("tab") as TabKey | null) ?? "business";
  const [tab, setTab] = useState<TabKey>(
    ["business", "recruitment", "training"].includes(initial) ? initial : "business"
  );
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<"success" | "error" | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);
    const ok = await submitForm(e.currentTarget, { formType: tab, locale });
    setStatus(ok ? "success" : "error");
    setSubmitting(false);
  }

  const tabKeys: TabKey[] = ["business", "recruitment", "training"];

  return (
    <div>
      {/* Tabs */}
      <div className="flex flex-wrap gap-2" role="tablist">
        {tabKeys.map((key) => (
          <button
            key={key}
            role="tab"
            aria-selected={tab === key}
            onClick={() => {
              setTab(key);
              setStatus(null);
            }}
            className={cn(
              "rounded-full px-5 py-2.5 text-[0.76rem] font-semibold tracking-[0.05em] uppercase transition-all duration-300",
              tab === key
                ? "bg-forest text-cream"
                : "border border-line text-ink/60 hover:border-forest/40 hover:text-forest"
            )}
          >
            {tabs[key]}
          </button>
        ))}
      </div>

      <p className="mt-6 text-sm leading-relaxed text-mist">{forms[tab].intro}</p>

      {/* Business form */}
      {tab === "business" && (
        <form key="business" onSubmit={onSubmit} className="relative mt-8 space-y-5">
          <Honeypot />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <Label htmlFor="b-name">{forms.business.fields.name}</Label>
              <Input id="b-name" name="name" required autoComplete="name" />
            </div>
            <div>
              <Label htmlFor="b-company">{forms.business.fields.company}</Label>
              <Input id="b-company" name="company" required autoComplete="organization" />
            </div>
            <div>
              <Label htmlFor="b-email">{forms.business.fields.email}</Label>
              <Input id="b-email" name="email" type="email" required autoComplete="email" />
            </div>
            <div>
              <Label htmlFor="b-phone">{forms.business.fields.phone}</Label>
              <Input id="b-phone" name="phone" type="tel" autoComplete="tel" />
            </div>
          </div>
          <div>
            <Label htmlFor="b-service">{forms.business.fields.service}</Label>
            <Select id="b-service" name="service" required defaultValue="">
              <option value="" disabled hidden />
              {forms.business.fields.serviceOptions.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <Label htmlFor="b-message">{forms.business.fields.message}</Label>
            <Textarea
              id="b-message"
              name="message"
              required
              placeholder={forms.business.fields.messagePlaceholder}
            />
          </div>
          <FormStatus status={status} successText={shared.success} errorText={shared.error} />
          <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
            <SubmitButton submitting={submitting} submittingLabel={shared.submitting}>
              {shared.submit}
            </SubmitButton>
            <p className="text-[0.74rem] leading-relaxed text-mist/80">{shared.privacy}</p>
          </div>
        </form>
      )}

      {/* Recruitment form */}
      {tab === "recruitment" && (
        <form key="recruitment" onSubmit={onSubmit} className="relative mt-8 space-y-5">
          <Honeypot />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <Label htmlFor="r-name">{forms.recruitment.fields.name}</Label>
              <Input id="r-name" name="name" required autoComplete="name" />
            </div>
            <div>
              <Label htmlFor="r-company">{forms.recruitment.fields.company}</Label>
              <Input id="r-company" name="company" required autoComplete="organization" />
            </div>
            <div>
              <Label htmlFor="r-email">{forms.recruitment.fields.email}</Label>
              <Input id="r-email" name="email" type="email" required autoComplete="email" />
            </div>
            <div>
              <Label htmlFor="r-phone">{forms.recruitment.fields.phone}</Label>
              <Input id="r-phone" name="phone" type="tel" autoComplete="tel" />
            </div>
          </div>
          <div>
            <Label htmlFor="r-type">{forms.recruitment.fields.type}</Label>
            <Select id="r-type" name="service" required defaultValue="">
              <option value="" disabled hidden />
              {forms.recruitment.fields.typeOptions.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <Label htmlFor="r-message">{forms.recruitment.fields.message}</Label>
            <Textarea
              id="r-message"
              name="message"
              required
              placeholder={forms.recruitment.fields.messagePlaceholder}
            />
          </div>
          <FormStatus status={status} successText={shared.success} errorText={shared.error} />
          <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
            <SubmitButton submitting={submitting} submittingLabel={shared.submitting}>
              {shared.submit}
            </SubmitButton>
            <p className="text-[0.74rem] leading-relaxed text-mist/80">{shared.privacy}</p>
          </div>
        </form>
      )}

      {/* Training form */}
      {tab === "training" && (
        <form key="training" onSubmit={onSubmit} className="relative mt-8 space-y-5">
          <Honeypot />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <Label htmlFor="t-name">{forms.training.fields.name}</Label>
              <Input id="t-name" name="name" required autoComplete="name" />
            </div>
            <div>
              <Label htmlFor="t-company">{forms.training.fields.company}</Label>
              <Input id="t-company" name="company" autoComplete="organization" />
            </div>
            <div>
              <Label htmlFor="t-email">{forms.training.fields.email}</Label>
              <Input id="t-email" name="email" type="email" required autoComplete="email" />
            </div>
            <div>
              <Label htmlFor="t-phone">{forms.training.fields.phone}</Label>
              <Input id="t-phone" name="phone" type="tel" autoComplete="tel" />
            </div>
          </div>
          <div>
            <Label htmlFor="t-programme">{forms.training.fields.programme}</Label>
            <Select id="t-programme" name="service" required defaultValue="">
              <option value="" disabled hidden />
              {forms.training.fields.programmeOptions.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <Label htmlFor="t-message">{forms.training.fields.message}</Label>
            <Textarea
              id="t-message"
              name="message"
              required
              placeholder={forms.training.fields.messagePlaceholder}
            />
          </div>
          <FormStatus status={status} successText={shared.success} errorText={shared.error} />
          <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
            <SubmitButton submitting={submitting} submittingLabel={shared.submitting}>
              {shared.submit}
            </SubmitButton>
            <p className="text-[0.74rem] leading-relaxed text-mist/80">{shared.privacy}</p>
          </div>
        </form>
      )}
    </div>
  );
}
