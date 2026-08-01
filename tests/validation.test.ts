import { describe, it, expect } from "vitest";
import { contactSchema, rfpSchema } from "@/lib/validation";

describe("contactSchema", () => {
  it("accepts a valid submission", () => {
    const result = contactSchema.safeParse({
      name: "Jane Smith",
      email: "jane@example.com",
      company: "Acme Events",
      message: "We'd like to discuss a 40-person incentive program.",
      consent: true,
      companyWebsite: "",
    });
    expect(result.success).toBe(true);
  });

  it("rejects a missing consent checkbox", () => {
    const result = contactSchema.safeParse({
      name: "Jane Smith",
      email: "jane@example.com",
      message: "We'd like to discuss a program.",
      consent: false,
    });
    expect(result.success).toBe(false);
  });

  it("rejects an invalid email", () => {
    const result = contactSchema.safeParse({
      name: "Jane Smith",
      email: "not-an-email",
      message: "We'd like to discuss a program.",
      consent: true,
    });
    expect(result.success).toBe(false);
  });

  it("passes schema validation even with the honeypot filled (route handler rejects it, not the schema)", () => {
    // The schema intentionally accepts this — see the comment in lib/validation.ts.
    // Rejecting bot traffic happens in the API route, which checks companyWebsite
    // after parsing and silently no-ops rather than returning a revealing 400.
    const result = contactSchema.safeParse({
      name: "Bot",
      email: "bot@example.com",
      message: "This is a spam message longer than ten chars.",
      consent: true,
      companyWebsite: "http://spam.example.com",
    });
    expect(result.success).toBe(true);
  });
});

describe("rfpSchema", () => {
  const validBase = {
    contactName: "Jane Smith",
    company: "Acme Incentives",
    email: "jane@example.com",
    country: "United States",
    preferredContact: "email" as const,
    plannerType: "incentive_agency" as const,
    eventType: "meetings_incentives" as const,
    destinations: ["marrakech"],
    dateFlexibility: "not_determined" as const,
    attendeeCount: "75",
    accommodationLevel: "five_star" as const,
    budgetRange: "150k_350k" as const,
    budgetCurrency: "usd" as const,
    newsletterOptIn: false,
    consent: true as const,
  };

  it("accepts a minimally valid RFP", () => {
    const result = rfpSchema.safeParse(validBase);
    expect(result.success).toBe(true);
  });

  it("requires at least one destination", () => {
    const result = rfpSchema.safeParse({ ...validBase, destinations: [] });
    expect(result.success).toBe(false);
  });

  it("requires consent to be explicitly true", () => {
    const { consent, ...rest } = validBase;
    const result = rfpSchema.safeParse({ ...rest, consent: false });
    expect(result.success).toBe(false);
  });

  it("supports zod .pick() for per-step validation without throwing", () => {
    const stepSchema = rfpSchema.pick({ contactName: true, email: true, company: true } as const);
    const result = stepSchema.safeParse({
      contactName: "Jane Smith",
      email: "jane@example.com",
      company: "Acme Incentives",
    });
    expect(result.success).toBe(true);
  });
});
