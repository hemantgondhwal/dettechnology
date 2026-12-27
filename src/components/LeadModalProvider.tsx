"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { Sparkles, X } from "lucide-react";
import { LeadForm } from "./LeadForm";

export interface OpenLeadModalOptions {
  service?: string;
  heading?: string;
  subheading?: string;
  source?: string;
}

interface LeadModalContextValue {
  openLeadModal: (options?: OpenLeadModalOptions) => void;
  closeLeadModal: () => void;
}

const LeadModalContext = createContext<LeadModalContextValue | null>(null);

export function useLeadModal() {
  const ctx = useContext(LeadModalContext);
  if (!ctx) {
    throw new Error("useLeadModal must be used inside LeadModalProvider");
  }
  return ctx;
}

const DEFAULT_HEADING = "Get Your Free Growth Audit";
const DEFAULT_SUBHEADING =
  "Share a few details about your business. Our team will connect with you to discuss practical growth opportunities.";

export function LeadModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [options, setOptions] = useState<OpenLeadModalOptions>({});
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const openLeadModal = useCallback((nextOptions?: OpenLeadModalOptions) => {
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    setOptions(nextOptions || {});
    setIsOpen(true);
  }, []);

  const closeLeadModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      lastFocusedRef.current?.focus?.();
    };
  }, [isOpen]);

  return (
    <LeadModalContext.Provider value={{ openLeadModal, closeLeadModal }}>
      {children}

      {isOpen ? (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center p-2.5 sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lead-modal-heading"
        >
          {/* Backdrop */}
          <div
            aria-hidden="true"
            onClick={closeLeadModal}
            className="absolute inset-0 bg-[#0A192F]/70 backdrop-blur-[3px] transition-opacity"
          />

          {/* Dialog Panel */}
          <div className="animate-modal-enter relative z-10 flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-[0_32px_80px_-20px_rgba(10,25,47,0.55)] ring-1 ring-white/20">
            {/* Dark Navy Header */}
            <div className="navy-grid-pattern relative shrink-0 bg-[#0A192F] px-5 py-5 pr-14 text-white sm:px-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#2563EB]/35 blur-2xl"
              />
              <div className="relative">
                <p className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-blue-200">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  No Obligation Consultation
                </p>
                <h2
                  id="lead-modal-heading"
                  className="mt-2 font-heading text-xl font-extrabold tracking-tight text-white sm:text-2xl"
                >
                  {options.heading || DEFAULT_HEADING}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {options.subheading || DEFAULT_SUBHEADING}
                </p>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeLeadModal}
                aria-label="Close consultation form"
                className="absolute right-3.5 top-3.5 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20 sm:h-11 sm:w-11"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Form Body */}
            <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-7 sm:py-6">
              <LeadForm
                key={options.service || options.source || "modal"}
                idPrefix="modal-"
                selectedService={options.service}
                trackingLabel={options.source || "lead_modal_submit"}
              />
            </div>
          </div>
        </div>
      ) : null}
    </LeadModalContext.Provider>
  );
}
