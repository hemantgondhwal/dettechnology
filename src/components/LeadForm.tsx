"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  Layers,
  Loader2,
  Lock,
  Mail,
  Phone,
  User,
} from "lucide-react";
import { FORM_SERVICE_OPTIONS } from "@/lib/content";
import { leadSchema } from "@/lib/validation";
import { trackConversionEvent } from "@/lib/analytics";

interface LeadFormProps {
  selectedService?: string;
  idPrefix?: string;
  trackingLabel?: string;
  compact?: boolean;
  onSuccess?: () => void;
}

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  businessName: string;
  service: string;
  consent: boolean;
  companyWebsite: string; // honeypot
}

const INITIAL_STATE: FormState = {
  fullName: "",
  phone: "",
  email: "",
  businessName: "",
  service: "",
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
  compact = false,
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

      let data: {
        ok?: boolean;
        id?: string;
        message?: string;
        error?: string;
        fieldErrors?: Record<string, string>;
      } = {};
      try {
        data = (await res.json()) as typeof data;
      } catch {
        setStatus("error");
        setServerMessage(
          `We could not submit your enquiry right now (server error ${res.status}). Please try again or reach us directly via Call or WhatsApp.`,
        );
        return;
      }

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

  const labelClass =
    "block text-[12px] font-medium leading-none text-[#0F2547]";

  const inputClass = (hasError: boolean, isSelect = false) =>
    `w-full rounded-lg border pl-9 ${
      isSelect ? "pr-9 appearance-none cursor-pointer" : "pr-3"
    } py-2 text-base sm:text-[13.5px] leading-snug text-[#0A192F] placeholder:text-slate-400 transition-all focus:outline-none focus:ring-3 ${
      hasError
        ? "border-red-400 bg-red-50/40 focus:border-red-500 focus:ring-red-100"
        : "border-[#CBD5E1]/90 bg-[#F8FAFC]/80 hover:border-slate-300 focus:border-[#2563EB] focus:bg-white focus:ring-[#2563EB]/12"
    }`;

  const iconClass =
    "pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-[#2563EB]";

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex flex-col items-center justify-center py-6 text-center"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 ring-8 ring-emerald-50/50">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </span>
        <h3 className="mt-4 font-heading text-lg font-bold text-[#0A192F]">
          Enquiry Received
        </h3>
        <p className="mt-2 max-w-xs text-[13px] leading-relaxed text-[#475569]">
          {serverMessage}
        </p>
        {referenceId ? (
          <p className="mt-3 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-medium text-slate-600">
            Ref:{" "}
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
          className="mt-5 inline-flex cursor-pointer items-center justify-center rounded-lg border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-semibold text-[#0A192F] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
        >
          Submit Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={compact ? "space-y-3" : "space-y-3.5"}
    >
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
          className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
        >
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{serverMessage}</span>
        </div>
      ) : null}

      <div className={compact ? "space-y-3" : "grid grid-cols-1 gap-3.5 sm:grid-cols-2"}>
        <div>
          <label htmlFor={fieldId("fullName")} className={labelClass}>
            Full name <span className="text-red-500">*</span>
          </label>
          <div className="group relative mt-1.5">
            <User className={iconClass} aria-hidden="true" />
            <input
              id={fieldId("fullName")}
              name="fullName"
              type="text"
              required
              autoComplete="name"
              placeholder="Your full name"
              value={form.fullName}
              onChange={(e) => updateField("fullName", e.target.value)}
              aria-invalid={Boolean(fieldErrors.fullName)}
              aria-describedby={
                fieldErrors.fullName ? fieldId("fullName-error") : undefined
              }
              className={inputClass(Boolean(fieldErrors.fullName))}
            />
          </div>
          {fieldErrors.fullName ? (
            <p
              id={fieldId("fullName-error")}
              className="mt-1 text-[11px] font-medium text-red-600"
            >
              {fieldErrors.fullName}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={fieldId("phone")} className={labelClass}>
            Phone / WhatsApp <span className="text-red-500">*</span>
          </label>
          <div className="group relative mt-1.5">
            <Phone className={iconClass} aria-hidden="true" />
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
              className={inputClass(Boolean(fieldErrors.phone))}
            />
          </div>
          {fieldErrors.phone ? (
            <p
              id={fieldId("phone-error")}
              className="mt-1 text-[11px] font-medium text-red-600"
            >
              {fieldErrors.phone}
            </p>
          ) : null}
        </div>
      </div>

      <div className={compact ? "space-y-3" : "grid grid-cols-1 gap-3.5 sm:grid-cols-2"}>
        <div>
          <label htmlFor={fieldId("email")} className={labelClass}>
            Email ID <span className="text-red-500">*</span>
          </label>
          <div className="group relative mt-1.5">
            <Mail className={iconClass} aria-hidden="true" />
            <input
              id={fieldId("email")}
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) => updateField("email", e.target.value)}
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={
                fieldErrors.email ? fieldId("email-error") : undefined
              }
              className={inputClass(Boolean(fieldErrors.email))}
            />
          </div>
          {fieldErrors.email ? (
            <p
              id={fieldId("email-error")}
              className="mt-1 text-[11px] font-medium text-red-600"
            >
              {fieldErrors.email}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={fieldId("businessName")} className={labelClass}>
            Business name <span className="text-red-500">*</span>
          </label>
          <div className="group relative mt-1.5">
            <Building2 className={iconClass} aria-hidden="true" />
            <input
              id={fieldId("businessName")}
              name="businessName"
              type="text"
              required
              autoComplete="organization"
              placeholder="Company or brand name"
              value={form.businessName}
              onChange={(e) => updateField("businessName", e.target.value)}
              aria-invalid={Boolean(fieldErrors.businessName)}
              aria-describedby={
                fieldErrors.businessName
                  ? fieldId("businessName-error")
                  : undefined
              }
              className={inputClass(Boolean(fieldErrors.businessName))}
            />
          </div>
          {fieldErrors.businessName ? (
            <p
              id={fieldId("businessName-error")}
              className="mt-1 text-[11px] font-medium text-red-600"
            >
              {fieldErrors.businessName}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label htmlFor={fieldId("service")} className={labelClass}>
          Service required <span className="text-red-500">*</span>
        </label>
        <div className="group relative mt-1.5">
          <Layers className={iconClass} aria-hidden="true" />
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
            style={{
              appearance: "none",
              WebkitAppearance: "none",
              MozAppearance: "none",
            }}
            className={inputClass(Boolean(fieldErrors.service), true)}
          >
            <option value="">Select a service</option>
            {FORM_SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <ChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
          />
        </div>
        {fieldErrors.service ? (
          <p
            id={fieldId("service-error")}
            className="mt-1 text-[11px] font-medium text-red-600"
          >
            {fieldErrors.service}
          </p>
        ) : null}
      </div>

      {/* Consent Checkbox */}
      <div className="pt-0.5">
        <label className="flex cursor-pointer items-start gap-2 text-[11.5px] leading-snug text-[#475569]">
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
            className="mt-0.5 h-3.5 w-3.5 shrink-0 rounded border-[#CBD5E1] text-[#2563EB] focus:ring-[#2563EB]"
          />
          <span>
            I agree to be contacted by DET Technology in line with the{" "}
            <Link
              href="/privacy-policy"
              className="font-medium text-[#2563EB] underline-offset-2 hover:underline"
            >
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {fieldErrors.consent ? (
          <p
            id={fieldId("consent-error")}
            className="mt-1 text-[11px] font-medium text-red-600"
          >
            {fieldErrors.consent}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-[13.5px] font-semibold text-white shadow-[0_8px_20px_-8px_rgba(37,99,235,0.6)] transition-all hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-75"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 shrink-0 animate-spin" aria-hidden="true" />
            <span>Submitting...</span>
          </>
        ) : (
          <>
            <span className="whitespace-nowrap">Request Free Consultation</span>
            <ArrowRight
              className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </>
        )}
      </button>

      <p className="flex items-center justify-center gap-1.5 text-center text-[11px] text-slate-500">
        <Lock className="h-3 w-3 shrink-0 text-[#2563EB]" aria-hidden="true" />
        <span>100% confidential &bull; No obligation</span>
      </p>
    </form>
  );
}
