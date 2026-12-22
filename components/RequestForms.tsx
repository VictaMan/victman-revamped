"use client";

import {
  useEffect,
  useId,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import {
  submitPartnerLead,
  submitPilotLead,
  type FormFields,
  type FormState,
} from "@/lib/leads";
import {
  partnerCaptureOptions,
  partnerDevices,
  pilotDataTypes,
  pilotTimelines,
  pilotVolumes,
} from "@/lib/forms";
import { mediaPlaceholderStripeStyle } from "@/components/MediaPlaceholder";
import { PhoneField } from "@/components/PhoneField";
import { mediaUrl } from "@/lib/media";

type Tab = "data" | "partner";

const initialState: FormState = { success: false };

const inputClass =
  "mt-1.5 w-full rounded-xl border border-line bg-white px-3 text-ink shadow-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/40 disabled:opacity-60";
const inputH = "h-12";
const labelClass = "block text-sm font-medium text-ink";
const errorClass = "mt-1.5 text-sm text-[#9f1239]";

function fieldValue(fields: FormFields | undefined, key: string): string {
  const value = fields?.[key];
  return typeof value === "string" ? value : "";
}

function fieldList(fields: FormFields | undefined, key: string): string[] {
  const value = fields?.[key];
  return Array.isArray(value) ? value : [];
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className={errorClass} role="alert">
      {message}
    </p>
  );
}

function ChoiceChips({
  name,
  label,
  options,
  required,
  defaultValue,
  error,
  errorId,
}: {
  name: string;
  label: ReactNode;
  options: readonly string[];
  required?: boolean;
  defaultValue?: string;
  error?: string;
  errorId?: string;
}) {
  return (
    <fieldset
      aria-required={required || undefined}
      aria-invalid={error ? true : undefined}
      aria-describedby={error && errorId ? errorId : undefined}
    >
      <legend className={labelClass}>{label}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((opt) => (
          <label key={opt} className="cursor-pointer">
            <input
              type="radio"
              name={name}
              value={opt}
              required={required}
              defaultChecked={defaultValue === opt}
              className="peer sr-only"
            />
            <span className="inline-flex items-center rounded-full border border-line bg-surface px-3.5 py-2 text-sm font-medium text-ink transition-colors peer-checked:border-accent peer-checked:bg-accent peer-checked:text-ink peer-focus-visible:ring-2 peer-focus-visible:ring-accent/40 peer-hover:bg-sand">
              {opt}
            </span>
          </label>
        ))}
      </div>
      {errorId ? <FieldError id={errorId} message={error} /> : null}
    </fieldset>
  );
}

function SubmitButton({ label, pending }: { label: string; pending: boolean }) {
  return (
    <button
      type="submit"
      disabled={pending}
      className="mt-2 inline-flex h-12 w-full items-center justify-center rounded-full bg-accent px-6 font-semibold text-ink hover:bg-accent-deep disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
    >
      {pending ? "Sending..." : label}
    </button>
  );
}

function WhatHappensNext({
  steps,
}: {
  steps: { title: string; body: string }[];
}) {
  return (
    <div className="lg:pt-2">
      <h3 className="text-lg font-semibold text-ink">What happens next</h3>
      <ol className="mt-5 space-y-5">
        {steps.map((step, i) => (
          <li key={step.title} className="flex gap-4">
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-tint text-sm font-bold text-ink"
              aria-hidden="true"
            >
              {i + 1}
            </span>
            <div>
              <p className="font-semibold text-ink">{step.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function SuccessPanel({ message }: { message: string }) {
  return (
    <div role="status" aria-live="polite">
      <p className="text-xl font-semibold text-ink">{message}</p>
      {/* TODO(victaman): confirm response times */}
      <p className="mt-3 text-muted">We&apos;ll follow up from hello@victaman.com.</p>
    </div>
  );
}

function PilotForm() {
  const [state, setState] = useState<FormState>(initialState);
  const [pending, setPending] = useState(false);
  const baseId = useId();
  const fields = state.fields;
  const errors = state.errors;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setPending(true);
    try {
      const next = await submitPilotLead(new FormData(event.currentTarget));
      setState(next);
    } finally {
      setPending(false);
    }
  }

  if (state.success) {
    return (
      <SuccessPanel message="Thanks, we'll get back within 2 working days" />
    );
  }

  return (
    <form
      key={state.stamp ?? "pilot-new"}
      onSubmit={onSubmit}
      noValidate
      className="relative"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-1">
          <label htmlFor={`${baseId}-fullName`} className={labelClass}>
            Full name <span className="text-[#9f1239]">*</span>
          </label>
          <input
            id={`${baseId}-fullName`}
            name="fullName"
            type="text"
            required
            autoComplete="name"
            defaultValue={fieldValue(fields, "fullName")}
            aria-invalid={errors?.fullName ? true : undefined}
            aria-describedby={errors?.fullName ? `${baseId}-fullName-error` : undefined}
            className={`${inputClass} ${inputH}`}
          />
          <FieldError id={`${baseId}-fullName-error`} message={errors?.fullName} />
        </div>

        <div>
          <label htmlFor={`${baseId}-email`} className={labelClass}>
            Work email <span className="text-[#9f1239]">*</span>
          </label>
          <input
            id={`${baseId}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            defaultValue={fieldValue(fields, "email")}
            aria-invalid={errors?.email ? true : undefined}
            aria-describedby={errors?.email ? `${baseId}-email-error` : undefined}
            className={`${inputClass} ${inputH}`}
          />
          <FieldError id={`${baseId}-email-error`} message={errors?.email} />
        </div>

        <div>
          <PhoneField
            id={`${baseId}-phone`}
            name="phone"
            label="Phone / WhatsApp"
            defaultValue={fieldValue(fields, "phone")}
            error={errors?.phone}
            errorId={`${baseId}-phone-error`}
          />
          <FieldError id={`${baseId}-phone-error`} message={errors?.phone} />
        </div>

        <div>
          <label htmlFor={`${baseId}-company`} className={labelClass}>
            Company <span className="text-[#9f1239]">*</span>
          </label>
          <input
            id={`${baseId}-company`}
            name="company"
            type="text"
            required
            autoComplete="organization"
            defaultValue={fieldValue(fields, "company")}
            aria-invalid={errors?.company ? true : undefined}
            aria-describedby={errors?.company ? `${baseId}-company-error` : undefined}
            className={`${inputClass} ${inputH}`}
          />
          <FieldError id={`${baseId}-company-error`} message={errors?.company} />
        </div>

        <div className="sm:col-span-2">
          <ChoiceChips
            name="dataType"
            label={
              <>
                Data type <span className="text-[#9f1239]">*</span>
              </>
            }
            options={pilotDataTypes}
            required
            defaultValue={fieldValue(fields, "dataType")}
            error={errors?.dataType}
            errorId={`${baseId}-dataType-error`}
          />
        </div>

        <div className="sm:col-span-2">
          <ChoiceChips
            name="volume"
            label="Volume"
            options={pilotVolumes}
            defaultValue={fieldValue(fields, "volume")}
            error={errors?.volume}
            errorId={`${baseId}-volume-error`}
          />
        </div>

        <div className="sm:col-span-2">
          <ChoiceChips
            name="timeline"
            label="Timeline"
            options={pilotTimelines}
            defaultValue={fieldValue(fields, "timeline")}
            error={errors?.timeline}
            errorId={`${baseId}-timeline-error`}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={`${baseId}-about`} className={labelClass}>
            Tell us about the data <span className="text-[#9f1239]">*</span>
          </label>
          <textarea
            id={`${baseId}-about`}
            name="about"
            required
            minLength={20}
            rows={4}
            defaultValue={fieldValue(fields, "about")}
            aria-invalid={errors?.about ? true : undefined}
            aria-describedby={errors?.about ? `${baseId}-about-error` : undefined}
            className={`${inputClass} min-h-[7.5rem] py-3`}
          />
          <FieldError id={`${baseId}-about-error`} message={errors?.about} />
        </div>

        <div className="sm:col-span-2">
          <label className="flex items-start gap-3 text-sm text-ink">
            <input
              type="checkbox"
              name="contactConsent"
              required
              defaultChecked={fieldValue(fields, "contactConsent") === "on"}
              aria-invalid={errors?.contactConsent ? true : undefined}
              aria-describedby={
                errors?.contactConsent ? `${baseId}-contactConsent-error` : undefined
              }
              className="mt-1 h-4 w-4 rounded border-line text-accent focus:ring-accent"
            />
            <span>
              Victaman may contact me about this request{" "}
              <span className="text-[#9f1239]">*</span>
            </span>
          </label>
          <FieldError
            id={`${baseId}-contactConsent-error`}
            message={errors?.contactConsent}
          />
        </div>
      </div>

      {state.formError ? (
        <p className={`mt-4 ${errorClass}`} role="alert">
          {state.formError}
        </p>
      ) : null}

      <div className="mt-6">
        <SubmitButton label="Request Data Collection" pending={pending} />
      </div>
    </form>
  );
}

function PartnerForm() {
  const [state, setState] = useState<FormState>(initialState);
  const [pending, setPending] = useState(false);
  const baseId = useId();
  const fields = state.fields;
  const errors = state.errors;
  const selectedCapture = fieldList(fields, "capture");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setPending(true);
    try {
      const next = await submitPartnerLead(new FormData(event.currentTarget));
      setState(next);
    } finally {
      setPending(false);
    }
  }

  if (state.success) {
    return <SuccessPanel message="Thanks, we'll reach out on WhatsApp" />;
  }

  return (
    <form
      key={state.stamp ?? "partner-new"}
      onSubmit={onSubmit}
      noValidate
      className="relative"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${baseId}-fullName`} className={labelClass}>
            Full name <span className="text-[#9f1239]">*</span>
          </label>
          <input
            id={`${baseId}-fullName`}
            name="fullName"
            type="text"
            required
            autoComplete="name"
            defaultValue={fieldValue(fields, "fullName")}
            aria-invalid={errors?.fullName ? true : undefined}
            aria-describedby={errors?.fullName ? `${baseId}-fullName-error` : undefined}
            className={`${inputClass} ${inputH}`}
          />
          <FieldError id={`${baseId}-fullName-error`} message={errors?.fullName} />
        </div>

        <div>
          <PhoneField
            id={`${baseId}-phone`}
            name="phone"
            label="Phone / WhatsApp"
            required
            defaultValue={fieldValue(fields, "phone")}
            error={errors?.phone}
            errorId={`${baseId}-phone-error`}
          />
          <FieldError id={`${baseId}-phone-error`} message={errors?.phone} />
        </div>

        <div>
          <label htmlFor={`${baseId}-email`} className={labelClass}>
            Email
          </label>
          <input
            id={`${baseId}-email`}
            name="email"
            type="email"
            autoComplete="email"
            defaultValue={fieldValue(fields, "email")}
            aria-invalid={errors?.email ? true : undefined}
            aria-describedby={errors?.email ? `${baseId}-email-error` : undefined}
            className={`${inputClass} ${inputH}`}
          />
          <FieldError id={`${baseId}-email-error`} message={errors?.email} />
        </div>

        <div>
          <label htmlFor={`${baseId}-city`} className={labelClass}>
            City <span className="text-[#9f1239]">*</span>
          </label>
          <input
            id={`${baseId}-city`}
            name="city"
            type="text"
            required
            autoComplete="address-level2"
            defaultValue={fieldValue(fields, "city")}
            aria-invalid={errors?.city ? true : undefined}
            aria-describedby={errors?.city ? `${baseId}-city-error` : undefined}
            className={`${inputClass} ${inputH}`}
          />
          <FieldError id={`${baseId}-city-error`} message={errors?.city} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={`${baseId}-languages`} className={labelClass}>
            Languages you speak <span className="text-[#9f1239]">*</span>
          </label>
          <input
            id={`${baseId}-languages`}
            name="languages"
            type="text"
            required
            defaultValue={fieldValue(fields, "languages")}
            aria-invalid={errors?.languages ? true : undefined}
            aria-describedby={errors?.languages ? `${baseId}-languages-error` : undefined}
            className={`${inputClass} ${inputH}`}
          />
          <FieldError id={`${baseId}-languages-error`} message={errors?.languages} />
        </div>

        <fieldset
          className="sm:col-span-2"
          aria-invalid={errors?.capture ? true : undefined}
          aria-describedby={errors?.capture ? `${baseId}-capture-error` : undefined}
        >
          <legend className={labelClass}>What can you capture</legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {partnerCaptureOptions.map((opt) => (
              <label key={opt} className="flex items-center gap-3 text-sm text-ink">
                <input
                  type="checkbox"
                  name="capture"
                  value={opt}
                  defaultChecked={selectedCapture.includes(opt)}
                  className="h-4 w-4 rounded border-line text-accent focus:ring-accent"
                />
                <span>{opt}</span>
              </label>
            ))}
          </div>
          <FieldError id={`${baseId}-capture-error`} message={errors?.capture} />
        </fieldset>

        <div className="sm:col-span-2">
          <ChoiceChips
            name="device"
            label="Device"
            options={partnerDevices}
            defaultValue={fieldValue(fields, "device")}
            error={errors?.device}
            errorId={`${baseId}-device-error`}
          />
        </div>

        <div className="sm:col-span-2">
          <label className="flex items-start gap-3 text-sm text-ink">
            <input
              type="checkbox"
              name="contactConsent"
              required
              defaultChecked={fieldValue(fields, "contactConsent") === "on"}
              aria-invalid={errors?.contactConsent ? true : undefined}
              aria-describedby={
                errors?.contactConsent ? `${baseId}-contactConsent-error` : undefined
              }
              className="mt-1 h-4 w-4 rounded border-line text-accent focus:ring-accent"
            />
            <span>
              I agree to be contacted about collection work{" "}
              <span className="text-[#9f1239]">*</span>
            </span>
          </label>
          <FieldError
            id={`${baseId}-contactConsent-error`}
            message={errors?.contactConsent}
          />
        </div>
      </div>

      {state.formError ? (
        <p className={`mt-4 ${errorClass}`} role="alert">
          {state.formError}
        </p>
      ) : null}

      <div className="mt-6">
        <SubmitButton label="Become a Collection Partner" pending={pending} />
      </div>
    </form>
  );
}

function tabFromHash(hash: string): Tab {
  return hash === "#partner" ? "partner" : "data";
}

const headings = {
  data: "Tell us what you need",
  partner: "Register as a partner",
  both: "What do you need to train on?",
} as const;

export function RequestForms({
  only,
  image = "/hero/07.jpg",
  id = "request",
}: {
  only?: Tab;
  /** Pass `null` for a sand stripe backdrop with no photo. */
  image?: string | null;
  id?: string;
} = {}) {
  const [tab, setTab] = useState<Tab>("data");
  const locked = only !== undefined;
  const active = only ?? tab;

  useEffect(() => {
    if (locked) return;
    const sync = () => setTab(tabFromHash(window.location.hash));
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [locked]);

  function selectTab(next: Tab) {
    if (locked) return;
    setTab(next);
    const hash = next === "partner" ? "#partner" : "#request";
    if (window.location.hash !== hash) {
      window.history.replaceState(null, "", hash);
    }
  }

  const dataSteps = [
    { title: "We reply with questions", body: "A short note clarifying scope, languages and delivery." },
    { title: "We run a small pilot", body: "A bounded batch so you can check quality before scale." },
    { title: "You approve before scale", body: "Nothing larger ships until you say the pilot is right." },
  ];

  const partnerSteps = [
    { title: "We call you", body: "A quick WhatsApp or phone chat about where and what you can capture." },
    { title: "Short training", body: "Clear task briefs, consent steps and quality checks." },
    { title: "Start capturing and get paid", body: "Complete approved tasks and get paid for accepted work." },
  ];

  const heading = only ? headings[only] : headings.both;

  return (
    <section id={id} className="scroll-mt-24 border-t border-line text-ink">
      {/* Mobile: short photo banner above the card */}
      <div className="relative h-48 overflow-hidden lg:hidden">
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={mediaUrl(image)}
            alt=""
            className="media-vivid h-full w-full object-cover"
          />
        ) : (
          <div className="h-full w-full bg-sand" style={mediaPlaceholderStripeStyle} />
        )}
      </div>

      <div className="relative lg:py-24">
        {/* Desktop: full-bleed place photo behind the floating card */}
        <div className="absolute inset-0 hidden overflow-hidden lg:block" aria-hidden="true">
          {image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={mediaUrl(image)}
              alt=""
              className="media-vivid h-full w-full object-cover"
            />
          ) : (
            <div className="h-full w-full bg-sand" style={mediaPlaceholderStripeStyle} />
          )}
        </div>

        <div className="relative mx-auto max-w-6xl bg-paper px-4 py-10 sm:px-6 lg:bg-transparent lg:px-6 lg:py-0">
          <div className="rounded-3xl bg-white p-6 shadow-2xl sm:p-8 lg:p-10">
            <h2 className="text-balance text-center text-4xl font-bold tracking-tight text-ink sm:text-5xl">
              {heading}
            </h2>

            {!locked ? (
              <div
                role="tablist"
                aria-label="Request type"
                className="mx-auto mt-8 flex w-full max-w-xl flex-col gap-1 rounded-3xl bg-sand p-1 sm:max-w-2xl sm:flex-row"
              >
                <button
                  type="button"
                  role="tab"
                  id="tab-data"
                  aria-selected={active === "data"}
                  aria-controls="panel-data"
                  onClick={() => selectTab("data")}
                  className={`flex w-full flex-col items-center justify-center rounded-2xl px-3 py-2.5 text-center transition-colors motion-reduce:transition-none sm:flex-1 sm:px-4 ${
                    active === "data" ? "bg-accent text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  <span
                    className={`text-sm font-semibold uppercase tracking-wider ${
                      active === "data" ? "text-ink" : "text-peach-ink"
                    }`}
                  >
                    Buyers
                  </span>
                  <span className="text-base font-bold leading-snug sm:text-lg">
                    Request Data Collection
                  </span>
                </button>
                <button
                  type="button"
                  role="tab"
                  id="partner"
                  aria-selected={active === "partner"}
                  aria-controls="panel-partner"
                  onClick={() => selectTab("partner")}
                  className={`flex w-full scroll-mt-24 flex-col items-center justify-center rounded-2xl px-3 py-2.5 text-center transition-colors motion-reduce:transition-none sm:flex-1 sm:px-4 ${
                    active === "partner" ? "bg-accent text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  <span
                    className={`text-sm font-semibold uppercase tracking-wider ${
                      active === "partner" ? "text-ink" : "text-peach-ink"
                    }`}
                  >
                    Supply
                  </span>
                  <span className="text-base font-bold leading-snug sm:text-lg">
                    Become a Collection Partner
                  </span>
                </button>
              </div>
            ) : null}

            <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.8fr)] lg:items-start lg:gap-12">
              <div className="order-2 lg:order-1">
                {active === "data" ? (
                  locked ? (
                    <PilotForm />
                  ) : (
                    <div id="panel-data" role="tabpanel" aria-labelledby="tab-data">
                      <PilotForm />
                    </div>
                  )
                ) : locked ? (
                  <PartnerForm />
                ) : (
                  <div id="panel-partner" role="tabpanel" aria-labelledby="partner">
                    <PartnerForm />
                  </div>
                )}
              </div>

              <div className="order-1 lg:order-2">
                {active === "data" ? (
                  <WhatHappensNext steps={dataSteps} />
                ) : (
                  <WhatHappensNext steps={partnerSteps} />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
