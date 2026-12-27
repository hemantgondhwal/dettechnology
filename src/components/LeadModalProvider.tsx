"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { X } from "lucide-react";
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
  "Share your details and our team will reach out shortly.";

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
          className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lead-modal-heading"
        >
          {/* Backdrop */}
          <div
            aria-hidden="true"
            onClick={closeLeadModal}
            className="absolute inset-0 bg-[#0A192F]/65 backdrop-blur-[3px] transition-opacity"
          />

          {/* Compact Executive Dialog Panel */}
          <div className="animate-modal-enter relative z-10 flex max-h-[92dvh] w-full max-w-[430px] flex-col overflow-hidden rounded-2xl bg-white shadow-[0_28px_72px_-16px_rgba(10,25,47,0.55)] ring-1 ring-slate-900/10">
            {/* Slim Navy Accent Header */}
            <div className="navy-grid-pattern relative shrink-0 border-b border-white/10 bg-[#0A192F] px-5 py-4 pr-14 text-white sm:px-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#2563EB]/35 blur-2xl"
              />
              <div className="relative">
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-blue-300">
                  DET Technology
                </p>
                <h2
                  id="lead-modal-heading"
                  className="mt-1 font-heading text-lg font-bold leading-snug tracking-tight text-white sm:text-[19px]"
                >
                  {options.heading || DEFAULT_HEADING}
                </h2>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-300">
                  {options.subheading || DEFAULT_SUBHEADING}
                </p>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeLeadModal}
                aria-label="Close consultation form"
                className="absolute right-3.5 top-3.5 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Compact Scrollable Form Body */}
            <div className="flex-1 overflow-y-auto px-5 py-4 sm:px-6 sm:py-5">
              <LeadForm
                key={options.service || options.source || "modal"}
                idPrefix="modal-"
                compact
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
