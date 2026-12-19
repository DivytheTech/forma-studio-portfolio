"use client";

import { useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, Check, Info } from "lucide-react";
import {
  MESSAGE_MAX,
  PROJECT_TYPES,
  TIMELINES,
  emptyEnquiry,
  validateAll,
  validateField,
  type EnquiryErrors,
  type EnquiryValues,
} from "./validation";

const fieldLabels: Record<keyof EnquiryValues, string> = {
  name: "Name",
  email: "Email",
  projectType: "Kind of project",
  location: "Project location",
  timeline: "When would you like to start?",
  message: "About the project",
};

const ease = [0.22, 1, 0.36, 1] as const;

const inputBase =
  "w-full border-0 border-b bg-transparent px-0 py-3 type-body text-ink placeholder:text-concrete focus:border-ink focus:outline-none focus-visible:outline-none transition-colors";

function FieldShell({
  id,
  label,
  optional,
  error,
  errorId,
  hint,
  hintId,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  errorId: string;
  hint?: ReactNode;
  hintId?: string;
  children: ReactNode;
}) {
  return (
    <div className="group relative">
      <label htmlFor={id} className="flex items-baseline justify-between type-small font-[500]">
        {label}
        {optional && <span className="type-meta font-normal text-graphite">Optional</span>}
      </label>
      {children}
      <div className="mt-2 min-h-[1.25rem]">
        {error ? (
          <p id={errorId} className="flex items-start gap-1.5 type-meta text-alert">
            <AlertCircle aria-hidden="true" className="mt-px h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
            {error}
          </p>
        ) : (
          hint && (
            <p id={hintId} className="type-meta text-graphite">
              {hint}
            </p>
          )
        )}
      </div>
    </div>
  );
}

export function ContactForm() {
  const uid = useId();
  const id = (f: string) => `${uid}-${f}`;
  const [values, setValues] = useState<EnquiryValues>(emptyEnquiry);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof EnquiryValues, boolean>>>({});
  const [submitted, setSubmitted] = useState<EnquiryValues | null>(null);
  const [showSummary, setShowSummary] = useState(false);
  const summaryRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const update = (field: keyof EnquiryValues, value: string) => {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);
    // Once a field has been visited, re-check it as the visitor types so errors clear promptly.
    if (touched[field] || showSummary) {
      setErrors((prev) => ({ ...prev, [field]: validateField(field, nextValues) }));
    }
  };

  const blur = (field: keyof EnquiryValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: validateField(field, values) }));
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const all = validateAll(values);
    setErrors(all);
    setTouched({ name: true, email: true, projectType: true, message: true });
    if (Object.keys(all).length > 0) {
      setShowSummary(true);
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setShowSummary(false);
    setSubmitted(values);
  };

  const reset = () => {
    setValues(emptyEnquiry);
    setErrors({});
    setTouched({});
    setSubmitted(null);
    setShowSummary(false);
    requestAnimationFrame(() => formRef.current?.querySelector<HTMLInputElement>("input")?.focus());
  };

  const describedBy = (field: keyof EnquiryValues, hint = false) =>
    errors[field] ? id(`${field}-error`) : hint ? id(`${field}-hint`) : undefined;

  const borderFor = (field: keyof EnquiryValues) => (errors[field] ? "border-alert" : "border-concrete");
  const errorList = (Object.keys(errors) as (keyof EnquiryValues)[]).filter((f) => errors[f]);

  return (
    <div>
      {/* Honest disclosure, placed before the form so nobody is misled */}
      <div className="mb-10 flex gap-3 border border-ink/80 bg-stone/60 p-4 type-small" id={id("demo-note")}>
        <Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.5} />
        <p>
          <strong className="font-[600]">Demonstration form.</strong> FORMA Studio is a fictional practice. This form
          checks your entries in your browser only. Nothing is sent, stored or shared.
        </p>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {submitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease }}
            role="status"
            aria-live="polite"
          >
            <div className="flex h-11 w-11 items-center justify-center bg-ink text-paper">
              <Check aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
            </div>
            <h2
              ref={(el) => {
                // Move focus to the confirmation as soon as it mounts (after the form's exit animation).
                if (el && document.activeElement !== el) el.focus({ preventScroll: false });
              }}
              tabIndex={-1}
              className="mt-6 scroll-mt-28 type-display-m outline-none"
            >
              Thank you, {submitted.name.trim().split(" ")[0]}
            </h2>
            <p className="mt-5 max-w-[52ch] type-body">
              Your enquiry passed every check. On a live studio website it would now be sent to the team, who usually
              reply within three working days. Because this is a demonstration,{" "}
              <strong className="font-[600]">no message was sent</strong> and nothing was saved.
            </p>
            <dl className="mt-8 border-t border-rule type-small">
              {(["projectType", "location", "timeline", "email"] as const)
                .filter((f) => submitted[f])
                .map((f) => (
                  <div key={f} className="grid grid-cols-[minmax(8rem,35%)_1fr] gap-4 border-b border-rule py-2.5">
                    <dt className="text-graphite">{fieldLabels[f]}</dt>
                    <dd className="break-words">{submitted[f]}</dd>
                  </div>
                ))}
            </dl>
            <button
              type="button"
              onClick={reset}
              className="mt-10 inline-flex h-12 items-center border border-ink px-7 type-small font-[500] transition-colors duration-300 hover:bg-ink hover:text-paper"
            >
              Write another enquiry
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            ref={formRef}
            noValidate
            onSubmit={onSubmit}
            aria-describedby={id("demo-note")}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {showSummary && errorList.length > 0 && (
              <div
                ref={summaryRef}
                tabIndex={-1}
                role="alert"
                className="mb-10 border-l-2 border-alert bg-alert/[0.06] p-4 outline-none"
              >
                <h2 className="type-small font-[600]">
                  {errorList.length === 1 ? "One field needs attention" : `${errorList.length} fields need attention`}
                </h2>
                <ul className="mt-2 space-y-1 type-small">
                  {errorList.map((f) => (
                    <li key={f}>
                      <a
                        href={`#${id(f)}`}
                        className="link-rule"
                        onClick={(e) => {
                          e.preventDefault();
                          document.getElementById(id(f === "projectType" ? `projectType-0` : f))?.focus();
                        }}
                      >
                        {errors[f]}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="grid gap-x-8 gap-y-6 md:grid-cols-2">
              <FieldShell id={id("name")} label={fieldLabels.name} error={errors.name} errorId={id("name-error")}>
                <input
                  id={id("name")}
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={values.name}
                  onChange={(e) => update("name", e.target.value)}
                  onBlur={() => blur("name")}
                  aria-invalid={errors.name ? true : undefined}
                  aria-describedby={describedBy("name")}
                  className={`${inputBase} ${borderFor("name")}`}
                />
              </FieldShell>

              <FieldShell id={id("email")} label={fieldLabels.email} error={errors.email} errorId={id("email-error")}>
                <input
                  id={id("email")}
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  required
                  value={values.email}
                  onChange={(e) => update("email", e.target.value)}
                  onBlur={() => blur("email")}
                  aria-invalid={errors.email ? true : undefined}
                  aria-describedby={describedBy("email")}
                  className={`${inputBase} ${borderFor("email")}`}
                />
              </FieldShell>
            </div>

            <fieldset
              className="mt-6"
              aria-describedby={errors.projectType ? id("projectType-error") : undefined}
            >
              <legend className="type-small font-[500]">{fieldLabels.projectType}</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {PROJECT_TYPES.map((type, i) => {
                  const checked = values.projectType === type;
                  return (
                    <label
                      key={type}
                      className={`relative flex h-11 cursor-pointer items-center border px-4 type-small transition-colors duration-200 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-oxide ${
                        checked ? "border-ink bg-ink text-paper" : "border-concrete hover:border-ink"
                      }`}
                    >
                      <input
                        id={id(`projectType-${i}`)}
                        type="radio"
                        name="projectType"
                        value={type}
                        checked={checked}
                        onChange={() => {
                          update("projectType", type);
                          setTouched((prev) => ({ ...prev, projectType: true }));
                          setErrors((prev) => ({ ...prev, projectType: undefined }));
                        }}
                        className="sr-only"
                      />
                      {type}
                    </label>
                  );
                })}
              </div>
              <div className="mt-2 min-h-[1.25rem]">
                {errors.projectType && (
                  <p id={id("projectType-error")} className="flex items-start gap-1.5 type-meta text-alert">
                    <AlertCircle aria-hidden="true" className="mt-px h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                    {errors.projectType}
                  </p>
                )}
              </div>
            </fieldset>

            <div className="mt-4 grid gap-x-8 gap-y-6 md:grid-cols-2">
              <FieldShell
                id={id("location")}
                label={fieldLabels.location}
                optional
                errorId={id("location-error")}
                hint="Town or region is enough."
                hintId={id("location-hint")}
              >
                <input
                  id={id("location")}
                  name="location"
                  type="text"
                  autoComplete="address-level2"
                  value={values.location}
                  onChange={(e) => update("location", e.target.value)}
                  aria-describedby={describedBy("location", true)}
                  className={`${inputBase} border-concrete`}
                />
              </FieldShell>

              <FieldShell id={id("timeline")} label={fieldLabels.timeline} optional errorId={id("timeline-error")}>
                <select
                  id={id("timeline")}
                  name="timeline"
                  value={values.timeline}
                  onChange={(e) => update("timeline", e.target.value)}
                  className={`${inputBase} cursor-pointer appearance-none border-concrete bg-[length:12px] bg-[right_0.25rem_center] bg-no-repeat bg-[url("data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2012%208'%3E%3Cpath%20d='M1%201.5l5%205%205-5'%20fill='none'%20stroke='%231e1d1b'%20stroke-width='1.25'/%3E%3C/svg%3E")] pr-8 ${
                    values.timeline ? "" : "text-graphite"
                  }`}
                >
                  <option value="">Select a timeframe</option>
                  {TIMELINES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </FieldShell>
            </div>

            <div className="mt-4">
              <FieldShell
                id={id("message")}
                label={fieldLabels.message}
                error={errors.message}
                errorId={id("message-error")}
                hint={`What is the site or building, and what would you like to change? ${values.message.length} / ${MESSAGE_MAX}`}
                hintId={id("message-hint")}
              >
                <textarea
                  id={id("message")}
                  name="message"
                  rows={6}
                  required
                  maxLength={MESSAGE_MAX + 200}
                  value={values.message}
                  onChange={(e) => update("message", e.target.value)}
                  onBlur={() => blur("message")}
                  aria-invalid={errors.message ? true : undefined}
                  aria-describedby={describedBy("message", true)}
                  className={`${inputBase} ${borderFor("message")} resize-y`}
                />
              </FieldShell>
            </div>

            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-8">
              <button
                type="submit"
                className="inline-flex h-12 items-center bg-ink px-8 type-small font-[500] text-paper transition-colors duration-300 hover:bg-oxide"
              >
                Check and send enquiry
              </button>
              <p className="type-meta text-graphite">Demonstration only: nothing will be sent.</p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
