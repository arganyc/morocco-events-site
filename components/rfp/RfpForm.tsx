"use client";

import { useEffect, useMemo, useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { rfpSchema, rfpSteps, RfpInput } from "@/lib/validation";
import { destinations } from "@/content/destinations";

const DRAFT_KEY = "moroccoevents_rfp_draft_v1";

const defaultValues: Partial<RfpInput> = {
  preferredContact: "email",
  destinations: [],
  dateFlexibility: "not_determined",
  accommodationLevel: "not_determined",
  budgetRange: "not_determined",
  budgetCurrency: "usd",
  newsletterOptIn: false,
  companyWebsite: "",
};

const plannerTypeOptions: { value: string; label: string }[] = [
  { value: "incentive_agency", label: "Incentive travel / corporate event agency" },
  { value: "independent_planner", label: "Independent planner" },
  { value: "meeting_management_company", label: "Meeting sourcing / management company" },
  { value: "corporate_in_house", label: "Corporate in-house planner" },
  { value: "association", label: "Association / professional society" },
  { value: "luxury_travel_advisor", label: "Luxury travel advisor" },
  { value: "wedding_planner", label: "Wedding / celebration planner" },
  { value: "university_nonprofit", label: "University / nonprofit / educational" },
  { value: "sports_special_interest", label: "Sports / special-interest group" },
  { value: "private_traveler", label: "Private traveler" },
  { value: "other", label: "Other" },
];

const eventTypeOptions: { value: string; label: string }[] = [
  { value: "meetings_incentives", label: "Meeting / incentive program" },
  { value: "conference_congress", label: "Conference / congress" },
  { value: "corporate_event_production", label: "Corporate event / product launch" },
  { value: "executive_retreat_team_building", label: "Executive retreat / team building" },
  { value: "destination_wedding", label: "Destination wedding / celebration" },
  { value: "luxury_group_travel", label: "Luxury group travel" },
  { value: "tailor_made_tour", label: "Tailor-made tour" },
  { value: "other", label: "Other" },
];

function TextField({
  label, name, value, onChange, error, type = "text", required = false, placeholder,
}: {
  label: string; name: string; value: string; onChange: (v: string) => void;
  error?: string; type?: string; required?: boolean; placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-ink">
        {label} {required && <span className="text-terracotta">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1.5 w-full rounded border border-ink/20 px-3 py-2.5 text-sm"
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
      />
      {error && <p id={`${name}-error`} className="mt-1 text-xs text-terracotta">{error}</p>}
    </div>
  );
}

function TextAreaField({
  label, name, value, onChange, placeholder,
}: { label: string; name: string; value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-ink">{label}</label>
      <textarea
        id={name}
        name={name}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        rows={3}
        className="mt-1.5 w-full rounded border border-ink/20 px-3 py-2.5 text-sm"
      />
    </div>
  );
}

function SelectField({
  label, name, value, onChange, options, error, required = false,
}: {
  label: string; name: string; value: string; onChange: (v: string) => void;
  options: { value: string; label: string }[]; error?: string; required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-ink">
        {label} {required && <span className="text-terracotta">*</span>}
      </label>
      <select
        id={name}
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1.5 w-full rounded border border-ink/20 bg-white px-3 py-2.5 text-sm"
        aria-invalid={!!error}
      >
        <option value="">Select...</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
      {error && <p className="mt-1 text-xs text-terracotta">{error}</p>}
    </div>
  );
}

export default function RfpForm({ prefill }: { prefill?: Partial<RfpInput> }) {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<Partial<RfpInput>>({ ...defaultValues, ...prefill });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [file, setFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Restore/save a draft in the browser so an interrupted session isn't lost.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(DRAFT_KEY);
      if (saved) setValues((v) => ({ ...v, ...JSON.parse(saved) }));
    } catch {
      /* ignore corrupt draft */
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(values));
    } catch {
      /* storage unavailable — draft save is a convenience, not a requirement */
    }
  }, [values]);

  function set<K extends keyof RfpInput>(key: K, val: RfpInput[K]) {
    setValues((v) => ({ ...v, [key]: val }));
  }

  const currentStep = rfpSteps[step];
  const isLastStep = step === rfpSteps.length - 1;

  function validateStep(): boolean {
    const partialSchema = rfpSchema.pick(
      Object.fromEntries(currentStep.fields.map((f) => [f, true])) as Partial<Record<keyof RfpInput, true>>
    );
    const result = partialSchema.safeParse(values);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of result.error.issues) {
        fieldErrors[issue.path[0]?.toString() ?? "form"] = issue.message;
      }
      setErrors(fieldErrors);
      return false;
    }
    setErrors({});
    return true;
  }

  function next() {
    if (validateStep()) setStep((s) => Math.min(s + 1, rfpSteps.length - 1));
  }
  function back() {
    setErrors({});
    setStep((s) => Math.max(s - 1, 0));
  }

  function toggleDestination(slug: string) {
    const current = values.destinations || [];
    set(
      "destinations",
      current.includes(slug) ? current.filter((d) => d !== slug) : [...current, slug]
    );
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validateStep()) return;

    const attribution = {
      referrer: typeof document !== "undefined" ? document.referrer : "",
      landingPage: typeof window !== "undefined" ? window.location.pathname : "",
    };

    const full = rfpSchema.safeParse({ ...values, ...attribution });
    if (!full.success) {
      setSubmitError("Please review the form for errors before submitting.");
      return;
    }

    setSubmitting(true);
    setSubmitError(null);

    try {
      const fd = new FormData();
      fd.append("data", JSON.stringify(full.data));
      if (file) fd.append("brief", file);

      const res = await fetch("/api/rfp", { method: "POST", body: fd });
      const json = await res.json();

      if (!res.ok) {
        if (json.fieldErrors) setErrors(json.fieldErrors);
        setSubmitError(json.error || "Something went wrong. Please try again.");
        setSubmitting(false);
        return;
      }

      localStorage.removeItem(DRAFT_KEY);
      router.push(`/request-proposal/confirmation?ref=${json.reference}`);
    } catch {
      setSubmitError("Network error — please check your connection and try again.");
      setSubmitting(false);
    }
  }

  const progressPct = useMemo(() => Math.round(((step + 1) / rfpSteps.length) * 100), [step]);

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-8">
      {/* Progress */}
      <div>
        <div className="flex justify-between text-xs text-ink-soft">
          <span>Step {step + 1} of {rfpSteps.length}: {currentStep.title}</span>
          <span>{progressPct}%</span>
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-ink/10" role="progressbar" aria-valuenow={progressPct} aria-valuemin={0} aria-valuemax={100}>
          <div className="h-full bg-terracotta transition-all" style={{ width: `${progressPct}%` }} />
        </div>
      </div>

      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="companyWebsite">Leave this field empty</label>
        <input
          id="companyWebsite" name="companyWebsite" tabIndex={-1} autoComplete="off"
          value={values.companyWebsite || ""} onChange={(e) => set("companyWebsite", e.target.value)}
        />
      </div>

      {currentStep.id === "contact" && (
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField label="Full name" name="contactName" required value={values.contactName || ""} onChange={(v) => set("contactName", v)} error={errors.contactName} />
          <TextField label="Job title" name="jobTitle" value={values.jobTitle || ""} onChange={(v) => set("jobTitle", v)} />
          <TextField label="Company / organization" name="company" required value={values.company || ""} onChange={(v) => set("company", v)} error={errors.company} />
          <TextField label="Email" name="email" type="email" required value={values.email || ""} onChange={(v) => set("email", v)} error={errors.email} />
          <TextField label="Phone" name="phone" type="tel" value={values.phone || ""} onChange={(v) => set("phone", v)} />
          <TextField label="Country" name="country" required value={values.country || ""} onChange={(v) => set("country", v)} error={errors.country} />
          <SelectField
            label="Preferred contact method" name="preferredContact" required
            value={values.preferredContact || ""} onChange={(v) => set("preferredContact", v as RfpInput["preferredContact"])}
            options={[{ value: "email", label: "Email" }, { value: "phone", label: "Phone" }, { value: "either", label: "Either" }]}
            error={errors.preferredContact}
          />
        </div>
      )}

      {currentStep.id === "program" && (
        <div className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <SelectField label="Planner / client type" name="plannerType" required value={values.plannerType || ""} onChange={(v) => set("plannerType", v as RfpInput["plannerType"])} options={plannerTypeOptions} error={errors.plannerType} />
            <SelectField label="Event / travel type" name="eventType" required value={values.eventType || ""} onChange={(v) => set("eventType", v as RfpInput["eventType"])} options={eventTypeOptions} error={errors.eventType} />
          </div>

          <fieldset>
            <legend className="block text-sm font-medium text-ink">
              Destination(s) under consideration <span className="text-terracotta">*</span>
            </legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {destinations.map((d) => {
                const active = (values.destinations || []).includes(d.slug);
                return (
                  <button
                    type="button"
                    key={d.slug}
                    onClick={() => toggleDestination(d.slug)}
                    aria-pressed={active}
                    className={`rounded-full border px-4 py-2 text-sm ${
                      active ? "border-terracotta bg-terracotta text-white" : "border-ink/20 text-ink"
                    }`}
                  >
                    {d.name}
                  </button>
                );
              })}
            </div>
            {errors.destinations && <p className="mt-1 text-xs text-terracotta">{errors.destinations}</p>}
          </fieldset>

          <div className="grid gap-5 sm:grid-cols-2">
            <TextField label="Preferred dates" name="preferredDates" placeholder="e.g. April 2027" value={values.preferredDates || ""} onChange={(v) => set("preferredDates", v)} />
            <SelectField
              label="Date flexibility" name="dateFlexibility" required
              value={values.dateFlexibility || ""} onChange={(v) => set("dateFlexibility", v as RfpInput["dateFlexibility"])}
              options={[
                { value: "fixed", label: "Fixed dates" },
                { value: "flexible_within_month", label: "Flexible within a month" },
                { value: "flexible_within_quarter", label: "Flexible within a quarter" },
                { value: "not_determined", label: "Not yet determined" },
              ]}
              error={errors.dateFlexibility}
            />
            <TextField label="Number of nights" name="nights" value={values.nights || ""} onChange={(v) => set("nights", v)} />
            <TextField label="Estimated attendee / guest count" name="attendeeCount" required value={values.attendeeCount || ""} onChange={(v) => set("attendeeCount", v)} error={errors.attendeeCount} />
          </div>

          <TextAreaField label="Origin markets (where are attendees traveling from?)" name="originMarkets" value={values.originMarkets || ""} onChange={(v) => set("originMarkets", v)} />
          <TextAreaField label="Airport / arrival needs" name="airportNeeds" value={values.airportNeeds || ""} onChange={(v) => set("airportNeeds", v)} />
        </div>
      )}

      {currentStep.id === "requirements" && (
        <div className="space-y-5">
          <SelectField
            label="Accommodation level" name="accommodationLevel" required
            value={values.accommodationLevel || ""} onChange={(v) => set("accommodationLevel", v as RfpInput["accommodationLevel"])}
            options={[
              { value: "boutique", label: "Boutique / riad" },
              { value: "four_star", label: "4-star" },
              { value: "five_star", label: "5-star / luxury" },
              { value: "mixed", label: "Mixed by traveler tier" },
              { value: "not_determined", label: "Not yet determined" },
            ]}
            error={errors.accommodationLevel}
          />
          <TextAreaField label="Room block needs" name="roomBlockNeeds" value={values.roomBlockNeeds || ""} onChange={(v) => set("roomBlockNeeds", v)} />
          <TextAreaField label="Meeting / venue requirements" name="meetingRequirements" value={values.meetingRequirements || ""} onChange={(v) => set("meetingRequirements", v)} />
          <TextAreaField label="Production requirements (AV, staging, entertainment)" name="productionRequirements" value={values.productionRequirements || ""} onChange={(v) => set("productionRequirements", v)} />
          <TextAreaField label="Registration needs" name="registrationNeeds" value={values.registrationNeeds || ""} onChange={(v) => set("registrationNeeds", v)} />
          <TextAreaField label="Transportation requirements" name="transportRequirements" value={values.transportRequirements || ""} onChange={(v) => set("transportRequirements", v)} />
          <TextAreaField label="Dining requirements" name="diningRequirements" value={values.diningRequirements || ""} onChange={(v) => set("diningRequirements", v)} />
          <TextAreaField label="Activity requirements" name="activityRequirements" value={values.activityRequirements || ""} onChange={(v) => set("activityRequirements", v)} />
          <TextAreaField label="Accessibility requirements" name="accessibilityRequirements" value={values.accessibilityRequirements || ""} onChange={(v) => set("accessibilityRequirements", v)} />
          <TextAreaField label="Dietary requirements" name="dietaryRequirements" value={values.dietaryRequirements || ""} onChange={(v) => set("dietaryRequirements", v)} />
          <TextAreaField label="Security requirements" name="securityRequirements" value={values.securityRequirements || ""} onChange={(v) => set("securityRequirements", v)} />
          <TextField label="Language requirements" name="languageRequirements" value={values.languageRequirements || ""} onChange={(v) => set("languageRequirements", v)} />
        </div>
      )}

      {currentStep.id === "budget" && (
        <div className="grid gap-5 sm:grid-cols-2">
          <SelectField
            label="Budget range" name="budgetRange" required
            value={values.budgetRange || ""} onChange={(v) => set("budgetRange", v as RfpInput["budgetRange"])}
            options={[
              { value: "under_50k", label: "Under $50,000" },
              { value: "50k_150k", label: "$50,000–$150,000" },
              { value: "150k_350k", label: "$150,000–$350,000" },
              { value: "350k_750k", label: "$350,000–$750,000" },
              { value: "750k_plus", label: "$750,000+" },
              { value: "not_determined", label: "Not yet determined" },
            ]}
            error={errors.budgetRange}
          />
          <SelectField
            label="Currency" name="budgetCurrency" required
            value={values.budgetCurrency || ""} onChange={(v) => set("budgetCurrency", v as RfpInput["budgetCurrency"])}
            options={[
              { value: "usd", label: "USD" }, { value: "eur", label: "EUR" },
              { value: "gbp", label: "GBP" }, { value: "other", label: "Other" },
            ]}
            error={errors.budgetCurrency}
          />
          <TextField label="Decision timeline" name="decisionTimeline" placeholder="e.g. deciding by end of Q3" value={values.decisionTimeline || ""} onChange={(v) => set("decisionTimeline", v)} />
          <TextField label="Proposal deadline" name="proposalDeadline" value={values.proposalDeadline || ""} onChange={(v) => set("proposalDeadline", v)} />
          <TextField label="How did you hear about us?" name="howHeard" value={values.howHeard || ""} onChange={(v) => set("howHeard", v)} />
        </div>
      )}

      {currentStep.id === "review" && (
        <div className="space-y-6">
          <div>
            <label htmlFor="brief" className="block text-sm font-medium text-ink">
              Upload a brief or existing RFP (optional)
            </label>
            <input
              id="brief" name="brief" type="file"
              accept=".pdf,.doc,.docx,.xls,.xlsx"
              onChange={(e) => setFile(e.target.files?.[0] ?? null)}
              className="mt-1.5 block w-full text-sm"
            />
            <p className="mt-1 text-xs text-ink-soft">PDF, Word, or Excel. Max 10MB.</p>
          </div>

          <div className="flex items-start gap-2">
            <input
              id="newsletterOptIn" type="checkbox" checked={values.newsletterOptIn || false}
              onChange={(e) => set("newsletterOptIn", e.target.checked)} className="mt-1"
            />
            <label htmlFor="newsletterOptIn" className="text-sm text-ink-soft">
              Send me occasional Morocco planning updates (separate from this RFP; you can unsubscribe anytime).
            </label>
          </div>

          <div className="flex items-start gap-2">
            <input
              id="consent" type="checkbox" checked={values.consent === true}
              onChange={(e) => set("consent", e.target.checked as true)} className="mt-1"
            />
            <label htmlFor="consent" className="text-sm text-ink-soft">
              I agree to be contacted about this request and have read the{" "}
              <a href="/privacy" className="text-terracotta underline">Privacy Policy</a>.{" "}
              <span className="text-terracotta">*</span>
            </label>
          </div>
          {errors.consent && <p className="text-xs text-terracotta">{errors.consent}</p>}

          <div className="rounded border border-ink/10 bg-sand-dim p-5 text-sm text-ink-soft">
            <p className="font-medium text-ink">Review</p>
            <p className="mt-2">
              {values.contactName} · {values.company} · {values.email}
            </p>
            <p className="mt-1">
              {values.eventType} for {values.attendeeCount || "an unspecified number of"} guests in{" "}
              {(values.destinations || []).join(", ") || "an unspecified destination"}.
            </p>
          </div>
        </div>
      )}

      {submitError && (
        <p role="alert" className="text-sm text-terracotta">{submitError}</p>
      )}

      <div className="flex items-center justify-between border-t border-ink/10 pt-6">
        <button
          type="button" onClick={back} disabled={step === 0}
          className="rounded border border-ink/20 px-5 py-2.5 text-sm font-semibold text-ink disabled:opacity-40"
        >
          Back
        </button>

        {isLastStep ? (
          <button
            type="submit" disabled={submitting}
            className="rounded bg-terracotta px-6 py-3 text-sm font-semibold text-white disabled:opacity-60"
          >
            {submitting ? "Submitting..." : "Submit RFP"}
          </button>
        ) : (
          <button
            type="button" onClick={next}
            className="rounded bg-terracotta px-6 py-3 text-sm font-semibold text-white"
          >
            Continue
          </button>
        )}
      </div>
    </form>
  );
}
