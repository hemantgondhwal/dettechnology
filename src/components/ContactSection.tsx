"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
} from "lucide-react";
import { BUDGET_OPTIONS, FORM_SERVICE_OPTIONS } from "@/lib/content";
import { leadSchema } from "@/lib/validation";
import { siteConfig } from "@/lib/site-config";
import { trackConversionEvent } from "@/lib/analytics";

interface ContactSectionProps {
  selectedService?: string;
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

export function ContactSection({ selectedService }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );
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

  const updateField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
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
      setServerMessage("Please review the highlighted fields before submitting.");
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
        label: "contact_form_submit",
        service: form.service,
        budget: form.budget || "Not Specified",
        dedupeKey: `lead_${data.id || payload.submissionId}`,
        dedupeWindowMs: 60000,
      });

      // Reset form & rotate submission token for future legitimate submissions
      setForm(INITIAL_STATE);
      formStartedAtRef.current = Date.now();
      submissionIdRef.current = createSubmissionId();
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
    `mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#0A192F] placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
      hasError
        ? "border-red-400 focus:border-red-500 focus:ring-red-100"
        : "border-[#E2E8F0] focus:border-[#2563EB] focus:ring-[#2563EB]/15"
    }`;

  return (
    <section
      id="contact"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="navy-grid-pattern relative overflow-hidden rounded-3xl bg-[#0A192F] p-6 shadow-[0_32px_70px_-24px_rgba(10,25,47,0.45)] sm:p-10 lg:p-12">
          {/* Subtle Ambient Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#2563EB]/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#1D4ED8]/20 blur-3xl"
          />

          <div className="relative mb-10 max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-blue-200">
              Start Your Growth Journey
            </p>
            <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Let&apos;s Build a Growth Strategy for Your Business
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-300 sm:text-base">
              Tell us about your business and marketing goals. Our team will
              connect with you to understand your requirements and discuss the
              right solutions.
            </p>
          </div>

          <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* LEFT COLUMN: Contact Form */}
            <div className="rounded-2xl bg-white p-6 shadow-xl sm:p-8 lg:col-span-7">
              {status === "success" ? (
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
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  {/* Honeypot field for spam bots */}
                  <div
                    aria-hidden="true"
                    className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
                  >
                    <label htmlFor="companyWebsite">
                      Leave this field empty
                    </label>
                    <input
                      id="companyWebsite"
                      name="companyWebsite"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.companyWebsite}
                      onChange={(e) =>
                        updateField("companyWebsite", e.target.value)
                      }
                    />
                  </div>

                  {status === "error" && serverMessage ? (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                    >
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{serverMessage}</span>
                    </div>
                  ) : null}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-xs font-semibold uppercase tracking-wide text-[#0A192F]"
                      >
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="e.g. Rajesh Sharma"
                        value={form.fullName}
                        onChange={(e) => updateField("fullName", e.target.value)}
                        aria-invalid={Boolean(fieldErrors.fullName)}
                        aria-describedby={
                          fieldErrors.fullName ? "fullName-error" : undefined
                        }
                        className={inputBaseClass(Boolean(fieldErrors.fullName))}
                      />
                      {fieldErrors.fullName ? (
                        <p
                          id="fullName-error"
                          className="mt-1 text-xs font-medium text-red-600"
                        >
                          {fieldErrors.fullName}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs font-semibold uppercase tracking-wide text-[#0A192F]"
                      >
                        Phone / WhatsApp Number{" "}
                        <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="phone"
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
                          fieldErrors.phone ? "phone-error" : undefined
                        }
                        className={inputBaseClass(Boolean(fieldErrors.phone))}
                      />
                      {fieldErrors.phone ? (
                        <p
                          id="phone-error"
                          className="mt-1 text-xs font-medium text-red-600"
                        >
                          {fieldErrors.phone}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold uppercase tracking-wide text-[#0A192F]"
                      >
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="you@company.com"
                        value={form.email}
                        onChange={(e) => updateField("email", e.target.value)}
                        aria-invalid={Boolean(fieldErrors.email)}
                        aria-describedby={
                          fieldErrors.email ? "email-error" : undefined
                        }
                        className={inputBaseClass(Boolean(fieldErrors.email))}
                      />
                      {fieldErrors.email ? (
                        <p
                          id="email-error"
                          className="mt-1 text-xs font-medium text-red-600"
                        >
                          {fieldErrors.email}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="businessName"
                        className="block text-xs font-semibold uppercase tracking-wide text-[#0A192F]"
                      >
                        Business Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="businessName"
                        name="businessName"
                        type="text"
                        required
                        autoComplete="organization"
                        placeholder="Your company or brand"
                        value={form.businessName}
                        onChange={(e) =>
                          updateField("businessName", e.target.value)
                        }
                        aria-invalid={Boolean(fieldErrors.businessName)}
                        aria-describedby={
                          fieldErrors.businessName
                            ? "businessName-error"
                            : undefined
                        }
                        className={inputBaseClass(
                          Boolean(fieldErrors.businessName),
                        )}
                      />
                      {fieldErrors.businessName ? (
                        <p
                          id="businessName-error"
                          className="mt-1 text-xs font-medium text-red-600"
                        >
                          {fieldErrors.businessName}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="service"
                        className="block text-xs font-semibold uppercase tracking-wide text-[#0A192F]"
                      >
                        Service Required <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="service"
                        name="service"
                        required
                        value={form.service}
                        onChange={(e) => updateField("service", e.target.value)}
                        aria-invalid={Boolean(fieldErrors.service)}
                        aria-describedby={
                          fieldErrors.service ? "service-error" : undefined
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
                          id="service-error"
                          className="mt-1 text-xs font-medium text-red-600"
                        >
                          {fieldErrors.service}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="budget"
                        className="block text-xs font-semibold uppercase tracking-wide text-[#0A192F]"
                      >
                        Monthly Marketing Budget{" "}
                        <span className="font-normal normal-case text-slate-400">
                          (Optional)
                        </span>
                      </label>
                      <select
                        id="budget"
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
                      htmlFor="message"
                      className="block text-xs font-semibold uppercase tracking-wide text-[#0A192F]"
                    >
                      Message / Business Requirements{" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      placeholder="Tell us about your business, target audience, website (if any), and growth goals..."
                      value={form.message}
                      onChange={(e) => updateField("message", e.target.value)}
                      aria-invalid={Boolean(fieldErrors.message)}
                      aria-describedby={
                        fieldErrors.message ? "message-error" : undefined
                      }
                      className={inputBaseClass(Boolean(fieldErrors.message))}
                    />
                    {fieldErrors.message ? (
                      <p
                        id="message-error"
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
                        id="consent"
                        name="consent"
                        type="checkbox"
                        checked={form.consent}
                        onChange={(e) =>
                          updateField("consent", e.target.checked)
                        }
                        aria-invalid={Boolean(fieldErrors.consent)}
                        aria-describedby={
                          fieldErrors.consent ? "consent-error" : undefined
                        }
                        className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#CBD5E1] text-[#2563EB] focus:ring-[#2563EB]"
                      />
                      <span>
                        I agree to be contacted by DET Technology via phone,
                        WhatsApp, or email regarding my enquiry, in accordance
                        with the{" "}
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
                        id="consent-error"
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
                        <Loader2
                          className="h-4 w-4 animate-spin"
                          aria-hidden="true"
                        />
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
                      Your details are kept confidential and protected against
                      spam.
                    </span>
                  </p>
                </form>
              )}
            </div>

            {/* RIGHT COLUMN: Direct Contact Info */}
            <div className="space-y-5 lg:col-span-5">
              <div className="rounded-2xl border border-white/10 bg-[#0F2547]/80 p-6 backdrop-blur-sm sm:p-7">
                <h3 className="font-heading text-xl font-bold text-white">
                  Direct Contact Details
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Prefer a quick call or WhatsApp conversation? Reach out
                  directly and we&apos;ll help map out your next steps.
                </p>

                <dl className="mt-6 space-y-4">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-blue-300">
                      <Phone className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        Phone
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold text-white">
                        <a
                          href={siteConfig.contact.phoneHref}
                          onClick={() =>
                            trackConversionEvent({
                              event: "phone_call_click",
                              label: "contact_card_phone",
                            })
                          }
                          className="hover:text-blue-300 transition-colors"
                        >
                          {siteConfig.contact.phoneDisplay}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#25D366]/15 text-[#25D366]">
                      <MessageCircle
                        className="h-4.5 w-4.5"
                        aria-hidden="true"
                      />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        WhatsApp
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold text-white">
                        <a
                          href={siteConfig.contact.whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() =>
                            trackConversionEvent({
                              event: "whatsapp_click",
                              label: "contact_card_whatsapp",
                            })
                          }
                          className="hover:text-[#25D366] transition-colors"
                        >
                          {siteConfig.contact.whatsappDisplay}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-blue-300">
                      <Mail className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        Email
                      </dt>
                      <dd className="mt-0.5 break-all text-sm font-semibold text-white">
                        <a
                          href={siteConfig.contact.emailHref}
                          onClick={() =>
                            trackConversionEvent({
                              event: "email_click",
                              label: "contact_card_email",
                            })
                          }
                          className="hover:text-blue-300 transition-colors"
                        >
                          {siteConfig.contact.emailDisplay}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-blue-300">
                      <MapPin className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        Location
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold text-white">
                        {siteConfig.contact.addressDisplay}
                      </dd>
                    </div>
                  </div>
                </dl>

                {/* Quick Action Buttons */}
                <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1">
                  <a
                    href={siteConfig.contact.phoneHref}
                    onClick={() =>
                      trackConversionEvent({
                        event: "phone_call_click",
                        label: "contact_btn_call_now",
                      })
                    }
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 py-3 text-sm font-semibold text-white transition-all hover:bg-[#1D4ED8]"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>Call Now</span>
                  </a>

                  <a
                    href={siteConfig.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackConversionEvent({
                        event: "whatsapp_click",
                        label: "contact_btn_whatsapp_chat",
                      })
                    }
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-sm font-semibold text-[#0A192F] transition-all hover:brightness-95"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp Chat</span>
                  </a>

                  <a
                    href={siteConfig.contact.emailHref}
                    onClick={() =>
                      trackConversionEvent({
                        event: "email_click",
                        label: "contact_btn_email_us",
                      })
                    }
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition-all hover:bg-white/10"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Email Us</span>
                  </a>
                </div>
              </div>

              {(siteConfig.contact.isPlaceholderPhone ||
                siteConfig.contact.isPlaceholderEmail ||
                siteConfig.contact.isPlaceholderAddress) && (
                <p className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-xs leading-relaxed text-slate-300">
                  Note: Replace placeholder phone, WhatsApp, email, and address
                  values via environment variables (
                  <code className="text-blue-200">.env.local</code>) or in{" "}
                  <code className="text-blue-200">src/lib/site-config.ts</code>{" "}
                  before launching live campaigns.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
