"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { site } from "@/content/site";
import type { FormConfig, FormField } from "@/content/forms";

type Status = "idle" | "submitting" | "success" | "error" | "not-configured";
type Errors = Record<string, string>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_FILL_MS = 2500; // submissions faster than this are almost certainly bots

export function EnquiryForm({ config, defaultTopic }: { config: FormConfig; defaultTopic?: string }) {
  const uid = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const startedAt = useRef<number>(0);
  const summaryRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const fid = (name: string) => `${uid}-${config.id}-${name}`;

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (Object.keys(errors).length) summaryRef.current?.focus();
  }, [errors]);

  useEffect(() => {
    if (status === "success" || status === "error" || status === "not-configured") resultRef.current?.focus();
  }, [status]);

  function validate(data: FormData): Errors {
    const out: Errors = {};
    for (const f of config.fields) {
      const v = String(data.get(f.name) ?? "").trim();
      if (f.required && !v) {
        out[f.name] = f.type === "radio" || f.type === "select" ? `Choose an option for “${f.label}”.` : `Enter ${f.label.toLowerCase()}.`;
      } else if (f.type === "email" && v && !EMAIL_RE.test(v)) {
        out[f.name] = "Enter an email address in the format name@example.com.";
      } else if (f.type === "tel" && v && v.replace(/[^\d]/g, "").length < 9) {
        out[f.name] = "Enter a phone number with at least 9 digits.";
      }
    }
    if (config.oneOf) {
      const anyFilled = config.oneOf.fields.some((n) => String(data.get(n) ?? "").trim());
      if (!anyFilled) out[config.oneOf.fields[0]] = config.oneOf.message;
    }
    if (!data.get("consent")) out.consent = "Tick the box to agree to how we use your details.";
    return out;
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;
    const form = e.currentTarget;
    const data = new FormData(form);

    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length) return;

    // Spam traps: hidden honeypot field, and an impossibly fast submission.
    if (String(data.get("_gotcha") ?? "") || Date.now() - startedAt.current < MIN_FILL_MS) {
      setStatus("success");
      return;
    }

    if (!site.formEndpoint) {
      setStatus("not-configured");
      return;
    }

    data.set("_subject", config.subject);
    data.set("audience", config.id);
    data.set("source_page", window.location.pathname);
    setStatus("submitting");
    try {
      const res = await fetch(site.formEndpoint, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div ref={resultRef} tabIndex={-1} role="status" className="rounded-[var(--radius-card)] border-2 border-sentry bg-white p-6 md:p-8">
        <h3 className="display-soft text-[1.4rem] text-forest">{config.successTitle}</h3>
        <p className="mt-3 text-ink">{config.successBody}</p>
      </div>
    );
  }

  const errorList = Object.entries(errors);

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-6" aria-describedby={`${fid("req")}`}>
      <p id={fid("req")} className="text-[0.95rem] text-muted">
        All questions are required unless marked optional.
      </p>

      {errorList.length > 0 && (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          className="rounded-[var(--radius-card)] border-2 border-alert bg-[#fff5f4] p-5"
        >
          <h3 className="text-[1.05rem] font-bold text-alert">Check the form</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {errorList.map(([name, msg]) => (
              <li key={name}>
                <a href={`#${fid(name)}`} className="text-alert underline">
                  {msg}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        {config.fields.map((f) => (
          <Field key={f.name} field={f} id={fid(f.name)} error={errors[f.name]} defaultTopic={defaultTopic} />
        ))}
      </div>

      {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden">
        <label htmlFor={fid("_gotcha")}>Leave this field empty</label>
        <input id={fid("_gotcha")} type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <div className="flex items-start gap-3">
          <input
            id={fid("consent")}
            name="consent"
            type="checkbox"
            value="yes"
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? `${fid("consent")}-err` : undefined}
            className="mt-1 h-5 w-5 shrink-0 accent-sentry"
          />
          <label htmlFor={fid("consent")} className="text-[0.98rem] leading-snug">
            I agree that {site.legalName} may use these details to respond to my enquiry, as described in the{" "}
            <Link href="/privacy/">privacy policy</Link>.
          </label>
        </div>
        {errors.consent && (
          <p id={`${fid("consent")}-err`} className="mt-2 text-[0.95rem] font-semibold text-alert">
            {errors.consent}
          </p>
        )}
      </div>

      {status === "error" && (
        <div ref={resultRef} tabIndex={-1} role="alert" className="rounded-[var(--radius-card)] border-2 border-alert bg-[#fff5f4] p-5">
          <p className="font-semibold text-alert">Your enquiry wasn’t sent.</p>
          <p className="mt-1">
            Check your connection and send it again, or message us on{" "}
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            .
          </p>
        </div>
      )}

      {status === "not-configured" && (
        <div ref={resultRef} tabIndex={-1} role="status" className="rounded-[var(--radius-card)] border-2 border-[#c98a12] bg-[#fff4d6] p-5 text-[#6b4300]">
          <p className="font-semibold">Online enquiries aren’t switched on yet.</p>
          <p className="mt-1">
            Please message us on{" "}
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="text-[#6b4300] underline">
              LinkedIn
            </a>{" "}
            for now.
            {site.reviewMode ? " (Team: add your Formspree endpoint in content/site.ts.)" : ""}
          </p>
        </div>
      )}

      <div>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-sentry px-7 py-3 text-[1rem] font-semibold text-white hover:bg-sentry-dark disabled:cursor-wait disabled:opacity-70"
        >
          {status === "submitting" ? "Sending…" : config.submitLabel}
        </button>
      </div>
    </form>
  );
}

function Field({
  field: f,
  id,
  error,
  defaultTopic,
}: {
  field: FormField;
  id: string;
  error?: string;
  defaultTopic?: string;
}) {
  const hintId = f.hint ? `${id}-hint` : undefined;
  const errId = error ? `${id}-err` : undefined;
  const describedBy = [hintId, errId].filter(Boolean).join(" ") || undefined;
  const span = f.half ? "" : "md:col-span-2";
  const inputCls = `mt-2 block w-full rounded-xl border-2 bg-white px-4 py-3 text-[1rem] text-ink placeholder:text-muted/70 focus:border-sentry ${
    error ? "border-alert" : "border-line"
  }`;
  const label = (
    <>
      {f.label}
      {!f.required && <span className="font-normal text-muted"> (optional)</span>}
    </>
  );
  const hint = f.hint ? (
    <p id={hintId} className="mt-1 text-[0.92rem] text-muted">
      {f.hint}
    </p>
  ) : null;
  const err = error ? (
    <p id={errId} className="mt-2 text-[0.95rem] font-semibold text-alert">
      {error}
    </p>
  ) : null;

  if (f.type === "radio") {
    return (
      <fieldset className={span} aria-describedby={describedBy}>
        <legend className="font-semibold text-forest">{label}</legend>
        {hint}
        <div className="mt-3 flex flex-wrap gap-3" id={id} tabIndex={-1}>
          {f.options?.map((opt) => (
            <label
              key={opt}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border-2 border-line bg-white px-4 py-2 has-[:checked]:border-sentry has-[:checked]:bg-[#eef6e9]"
            >
              <input type="radio" name={f.name} value={opt} className="h-4 w-4 accent-sentry" aria-invalid={error ? true : undefined} />
              {opt}
            </label>
          ))}
        </div>
        {err}
      </fieldset>
    );
  }

  return (
    <div className={span}>
      <label htmlFor={id} className="font-semibold text-forest">
        {label}
      </label>
      {hint}
      {f.type === "textarea" ? (
        <textarea id={id} name={f.name} rows={4} className={inputCls} aria-invalid={error ? true : undefined} aria-describedby={describedBy} />
      ) : f.type === "select" ? (
        <select
          id={id}
          name={f.name}
          className={inputCls}
          defaultValue={f.name === "topic" && defaultTopic ? defaultTopic : ""}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
        >
          <option value="">Choose…</option>
          {f.options?.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={id}
          name={f.name}
          type={f.type}
          autoComplete={f.autoComplete}
          inputMode={f.type === "tel" ? "tel" : f.type === "email" ? "email" : undefined}
          className={inputCls}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
        />
      )}
      {err}
    </div>
  );
}
