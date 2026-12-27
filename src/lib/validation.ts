import { z } from "zod";
import { BUDGET_OPTIONS, FORM_SERVICE_OPTIONS } from "./content";

export const INDIAN_PHONE_REGEX = /^(?:\+91[\s-]?|91[\s-]?|0)?[6-9]\d{4}[\s-]?\d{5}$/;

export function normalizeIndianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return `+91${digits.slice(2)}`;
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return `+91${digits.slice(1)}`;
  }
  if (digits.length === 10) {
    return `+91${digits}`;
  }
  return raw.trim();
}

export const leadSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Name must be 100 characters or fewer."),
  phone: z
    .string()
    .trim()
    .min(10, "Please enter a valid 10-digit Indian mobile / WhatsApp number.")
    .refine((value) => {
      const cleaned = value.replace(/\s+/g, "").replace(/-/g, "");
      return INDIAN_PHONE_REGEX.test(cleaned);
    }, "Please enter a valid Indian mobile number starting with 6, 7, 8, or 9."),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Please enter a valid email address.")
    .max(160, "Email address is too long."),
  businessName: z
    .string()
    .trim()
    .min(2, "Please enter your business or brand name.")
    .max(140, "Business name must be 140 characters or fewer."),
  service: z.enum(FORM_SERVICE_OPTIONS, {
    errorMap: () => ({ message: "Please select the service you are looking for." }),
  }),
  budget: z
    .union([z.enum(BUDGET_OPTIONS), z.literal("")])
    .optional()
    .default(""),
  message: z
    .string()
    .trim()
    .min(10, "Please share a few details about your goals (at least 10 characters).")
    .max(2000, "Message must be 2,000 characters or fewer."),
  consent: z.literal(true, {
    errorMap: () => ({
      message: "Please confirm consent so our team can contact you about your enquiry.",
    }),
  }),
  // Honeypot spam trap — must remain empty for legitimate users
  companyWebsite: z.string().max(0, "Spam check failed.").optional().default(""),
  // Client timestamp for minimum dwell time check (bot defense)
  formStartedAt: z.number().optional(),
  // Optional submission token for idempotency / duplicate submission prevention
  submissionId: z.string().trim().min(8).max(80).optional(),
});

export type LeadInput = z.infer<typeof leadSchema>;
