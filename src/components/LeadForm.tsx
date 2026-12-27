"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Send,
  ShieldCheck,
} from "lucide-react";
import { BUDGET_OPTIONS, FORM_SERVICE_OPTIONS } from "@/lib/content";
import { leadSchema } from "@/lib/validation";
import { trackConversionEvent } from "@/lib/analytics";

interface LeadFormProps {
  selectedService?: string;
  idPrefix?: string;
  trackingLabel?: string;
  onSuccess?: () => void;
}

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  businessName: string;
  service: string;
  budget: string;
  message: string;
  consent: boolean;
  companyWebsite: string; // honeypot
}

const INITIAL_STATE: FormState = {
  fullName: "",
  phone: "",
  email: "",
  businessName: "",
  service: "",
  budget: "",
  message: "",
  consent: false,
  companyWebsite: "",
};

function createSubmissionId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `sub-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function LeadForm({
  selectedService,
  idPrefix = "",
  trackingLabel = "contact_form_submit",
  onSuccess,
}: LeadFormProps) {
  const [form, setForm] = useState<FormState>(() => ({
    ...INITIAL_STATE,
    service:
      selectedService &&
      (FORM_SERVICE_OPTIONS as readonly string[]).includes(selectedService)
        ? selectedService
        : "",
  }));
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [referenceId, setReferenceId] = useState("");
  const formStartedAtRef = useRef<number>(0);
  const submissionIdRef = useRef<string>("");
  const isSubmittingRef = useRef(false);

  useEffect(() => {
    formStartedAtRef.current = Date.now();
    submissionIdRef.current = createSubmissionId();
  }, []);

  useEffect(() => {
    if (
      selectedService &&
      (FORM_SERVICE_OPTIONS as readonly string[]).includes(selectedService)
    ) {
      setForm((prev) => ({ ...prev, service: selectedService }));
      setFieldErrors((prev) => {
        if (!prev.service) return prev;
        const next = { ...prev };
        delete next.service;
        return next;
      });
    }
  }, [selectedService]);

  const fieldId = (name: string) => `${idPrefix}${name}`;

  const updateField = <K extends keyof FormState>(
    key: K,
    value: FormState[K],
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (status === "error") {
      setStatus("idle");
      setServerMessage("");
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmittingRef.current) return;

    const payload = {
      ...form,
      formStartedAt: formStartedAtRef.current || Date.now() - 2000,
      submissionId: submissionIdRef.current || createSubmissionId(),
    };

    const parsed = leadSchema.safeParse(payload);
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      setStatus("error");
      setServerMessage(
        "Please review the highlighted fields before submitting.",
      );
      return;
    }

    isSubmittingRef.current = true;
    setStatus("submitting");
    setFieldErrors({});
    setServerMessage("");

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        id?: string;
        message?: string;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!res.ok || !data.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setStatus("error");
        setServerMessage(
          data.error ||
            "We could not submit your enquiry right now. Please try again or reach us via Call or WhatsApp.",
        );
        return;
      }

      setStatus("success");
      setReferenceId(data.id || "");
      setServerMessage(
        data.message ||
          "Thank you for contacting DET Technology! Your enquiry has been received. Our team will get in touch with you shortly.",
      );

      trackConversionEvent({
        event: "generate_lead",
        label: trackingLabel,
        service: form.service,
        budget: form.budget || "Not Specified",
        dedupeKey: `lead_${data.id || payload.submissionId}`,
        dedupeWindowMs: 60000,
      });

      setForm(INITIAL_STATE);
      formStartedAtRef.current = Date.now();
      submissionIdRef.current = createSubmissionId();
      if (onSuccess) onSuccess();
    } catch {
      setStatus("error");
      setServerMessage(
        "A network error prevented your enquiry from being sent. Please check your connection and try again, or contact us directly via Call or WhatsApp.",
      );
    } finally {
      isSubmittingRef.current = false;
    }
  };

  const inputBaseClass = (hasError: boolean) =>
    `mt-1.5 w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-[#0A192F] placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
      hasError
        ? "border-red-400 focus:border-red-500 focus:ring-red-100"
        : "border-[#E2E8F0] focus:border-[#2563EB] focus:ring-[#2563EB]/15"
    }`;

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex flex-col items-center justify-center py-8 text-center"
      >
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
        </span>
        <h3 className="mt-5 font-heading text-2xl font-bold text-[#0A192F]">
          Enquiry Received
        </h3>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-[#475569] sm:text-[15px]">
          {serverMessage}
        </p>
        {referenceId ? (
          <p className="mt-4 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-medium text-slate-600">
            Reference ID:{" "}
            <span className="font-mono font-semibold text-[#0A192F]">
              {referenceId}
            </span>
          </p>
        ) : null}
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setServerMessage("");
            setReferenceId("");
          }}
          className="mt-6 inline-flex items-center justify-center rounded-xl border border-[#E2E8F0] px-5 py-2.5 text-sm font-semibold text-[#0A192F] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
        >
          Submit Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {/* Honeypot field for spam bots */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
      >
        <label htmlFor={fieldId("companyWebsite")}>Leave this field empty</label>
        <input
          id={fieldId("companyWebsite")}
          name="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.companyWebsite}
          onChange={(e) => updateField("companyWebsite", e.target.value)}
        />
      </div>

      {status === "error" && serverMessage ? (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{serverMessage}</span>
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <div>
          <label
            htmlFor={fieldId("fullName")}
            className="block text-xs font-semibold uppercase tracking-wide text-[#0A192F]"
          >
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            id={fieldId("fullName")}
            name="fullName"
            type="text"
            required
            autoComplete="name"
            placeholder="e.g. Rajesh Sharma"
            value={form.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
            aria-invalid={Boolean(fieldErrors.fullName)}
            aria-describedby={
              fieldErrors.fullName ? fieldId("fullName-error") : undefined
            }
            className={inputBaseClass(Boolean(fieldErrors.fullName))}
          />
          {fieldErrors.fullName ? (
            <p
              id={fieldId("fullName-error")}
              className="mt-1 text-xs font-medium text-red-600"
            >
              {fieldErrors.fullName}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor={fieldId("phone")}
            className="block text-xs font-semibold uppercase tracking-wide text-[#0A192F]"
          >
            Phone / WhatsApp Number <span className="text-red-500">*</span>
          </label>
          <input
            id={fieldId("phone")}
            name="phone"
            type="tel"
            inputMode="tel"
            required
            autoComplete="tel"
            placeholder="+91 98XXXXXXXX"
            value={form.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            aria-invalid={Boolean(fieldErrors.phone)}
            aria-describedby={
              fieldErrors.phone ? fieldId("phone-error") : undefined
            }
            className={inputBaseClass(Boolean(fieldErrors.phone))}
          />
          {fieldErrors.phone ? (
            <p
              id={fieldId("phone-error")}
              className="mt-1 text-xs font-medium text-red-600"
            >
              {fieldErrors.phone}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <div>
          <label
            htmlFor={fieldId("email")}
            className="block text-xs font-semibold uppercase tracking-wide text-[#0A192F]"
          >
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            id={fieldId("email")}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={
              fieldErrors.email ? fieldId("email-error") : undefined
            }
            className={inputBaseClass(Boolean(fieldErrors.email))}
          />
          {fieldErrors.email ? (
            <p
              id={fieldId("email-error")}
              className="mt-1 text-xs font-medium text-red-600"
            >
              {fieldErrors.email}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor={fieldId("businessName")}
            className="block text-xs font-semibold uppercase tracking-wide text-[#0A192F]"
          >
            Business Name <span className="text-red-500">*</span>
          </label>
          <input
            id={fieldId("businessName")}
            name="businessName"
            type="text"
            required
            autoComplete="organization"
            placeholder="Your company or brand"
            value={form.businessName}
            onChange={(e) => updateField("businessName", e.target.value)}
            aria-invalid={Boolean(fieldErrors.businessName)}
            aria-describedby={
              fieldErrors.businessName
                ? fieldId("businessName-error")
                : undefined
            }
            className={inputBaseClass(Boolean(fieldErrors.businessName))}
          />
          {fieldErrors.businessName ? (
            <p
              id={fieldId("businessName-error")}
              className="mt-1 text-xs font-medium text-red-600"
            >
              {fieldErrors.businessName}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <div>
          <label
            htmlFor={fieldId("service")}
            className="block text-xs font-semibold uppercase tracking-wide text-[#0A192F]"
          >
            Service Required <span className="text-red-500">*</span>
          </label>
          <select
            id={fieldId("service")}
            name="service"
            required
            value={form.service}
            onChange={(e) => updateField("service", e.target.value)}
            aria-invalid={Boolean(fieldErrors.service)}
            aria-describedby={
              fieldErrors.service ? fieldId("service-error") : undefined
            }
            className={inputBaseClass(Boolean(fieldErrors.service))}
          >
            <option value="">Select a service</option>
            {FORM_SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {fieldErrors.service ? (
            <p
              id={fieldId("service-error")}
              className="mt-1 text-xs font-medium text-red-600"
            >
              {fieldErrors.service}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor={fieldId("budget")}
            className="block text-xs font-semibold uppercase tracking-wide text-[#0A192F]"
          >
            Monthly Marketing Budget{" "}
            <span className="font-normal normal-case text-slate-400">
              (Optional)
            </span>
          </label>
          <select
            id={fieldId("budget")}
            name="budget"
            value={form.budget}
            onChange={(e) => updateField("budget", e.target.value)}
            className={inputBaseClass(false)}
          >
            <option value="">Select budget range</option>
            {BUDGET_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor={fieldId("message")}
          className="block text-xs font-semibold uppercase tracking-wide text-[#0A192F]"
        >
          Message / Business Requirements{" "}
          <span className="text-red-500">*</span>
        </label>
        <textarea
          id={fieldId("message")}
          name="message"
          rows={3}
          required
          placeholder="Tell us about your business, target audience, website (if any), and growth goals..."
          value={form.message}
          onChange={(e) => updateField("message", e.target.value)}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={
            fieldErrors.message ? fieldId("message-error") : undefined
          }
          className={inputBaseClass(Boolean(fieldErrors.message))}
        />
        {fieldErrors.message ? (
          <p
            id={fieldId("message-error")}
            className="mt-1 text-xs font-medium text-red-600"
          >
            {fieldErrors.message}
          </p>
        ) : null}
      </div>

      {/* Consent Checkbox */}
      <div>
        <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-[#475569]">
          <input
            id={fieldId("consent")}
            name="consent"
            type="checkbox"
            checked={form.consent}
            onChange={(e) => updateField("consent", e.target.checked)}
            aria-invalid={Boolean(fieldErrors.consent)}
            aria-describedby={
              fieldErrors.consent ? fieldId("consent-error") : undefined
            }
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#CBD5E1] text-[#2563EB] focus:ring-[#2563EB]"
          />
          <span>
            I agree to be contacted by DET Technology via phone, WhatsApp, or
            email regarding my enquiry, in accordance with the{" "}
            <Link
              href="/privacy-policy"
              className="font-semibold text-[#2563EB] underline-offset-2 hover:underline"
            >
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {fieldErrors.consent ? (
          <p
            id={fieldId("consent-error")}
            className="mt-1 text-xs font-medium text-red-600"
          >
            {fieldErrors.consent}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="shadow-glow-blue inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3.5 text-[15px] font-semibold text-white transition-all hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-75"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Submitting Enquiry...</span>
          </>
        ) : (
          <>
            <span>Request Free Consultation</span>
            <Send className="h-4 w-4" aria-hidden="true" />
          </>
        )}
      </button>

      <p className="flex items-center justify-center gap-1.5 text-center text-xs text-slate-500">
        <ShieldCheck
          className="h-3.5 w-3.5 text-[#2563EB]"
          aria-hidden="true"
        />
        <span>
          Your details are kept confidential and protected against spam.
        </span>
      </p>
    </form>
  );
}
