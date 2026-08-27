import { FormEvent, useState } from "react";
import { ArrowRight, ChevronDown, MapPin, ShieldCheck } from "lucide-react";
import { useLocation } from "wouter";
import Fin404Nav from "@/components/Fin404Nav";

export type AssessmentValues = {
  founderCategory: string;
  businessStage: string;
  sector: string;
  locationType: string;
  fundingAmount: number;
  annualTurnover: string;
  registrationStatus: string;
  primaryUse: string;
};

const options = {
  founderCategory: ["General", "Women Entrepreneur", "SC/ST", "OBC", "Minority / Specially-Abled"],
  businessStage: ["Idea / Concept", "Prototype / MVP", "Early Traction / Pre-Revenue", "Growth / Scaling"],
  sector: ["Agriculture & Agro-Processing", "IT & DeepTech", "Manufacturing & Textiles", "Retail & Services", "Healthcare & Biotech", "Renewable Energy"],
  annualTurnover: ["Pre-Revenue (₹0)", "Under ₹40 Lakhs", "₹40 Lakhs - ₹5 Crores", "Above ₹5 Crores"],
  registrationStatus: ["Unregistered / Sole Proprietor", "Udyam / MSME Registered", "DPIIT Recognized Startup", "Pvt Ltd / LLP"],
  primaryUse: ["Equipment & Machinery Purchase", "Working Capital & Operations", "R&D & Product Development", "Marketing & Expansion"],
};

const defaultValues: AssessmentValues = {
  founderCategory: "General",
  businessStage: "Prototype / MVP",
  sector: "IT & DeepTech",
  locationType: "Urban",
  fundingAmount: 1500000,
  annualTurnover: "Pre-Revenue (₹0)",
  registrationStatus: "DPIIT Recognized Startup",
  primaryUse: "R&D & Product Development",
};

function SelectField({ id, label, value, onChange, items, hint }: { id: string; label: string; value: string; onChange: (value: string) => void; items: string[]; hint?: string }) {
  return (
    <div className="field-group">
      <div className="field-label-row">
        <label className="field-label" htmlFor={id}>{label}</label>
        {hint && <span className="field-hint">{hint}</span>}
      </div>
      <div className="select-wrap">
        <select id={id} className="field-control select-control" value={value} onChange={(event) => onChange(event.target.value)}>
          {items.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
        <ChevronDown size={16} aria-hidden="true" />
      </div>
    </div>
  );
}

export default function Assessment() {
  const [, setLocation] = useLocation();
  const [values, setValues] = useState<AssessmentValues>(() => {
    try {
      const saved = sessionStorage.getItem("fin404-assessment");
      return saved ? { ...defaultValues, ...(JSON.parse(saved) as Partial<AssessmentValues>) } : defaultValues;
    } catch {
      return defaultValues;
    }
  });
  const [error, setError] = useState("");

  const displayName = "founder";
  const update = <K extends keyof AssessmentValues>(key: K, value: AssessmentValues[K]) => setValues((current) => ({ ...current, [key]: value }));

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (values.fundingAmount <= 0) {
      setError("Add the funding amount you need so we can filter out-of-range schemes.");
      return;
    }
    setError("");
    sessionStorage.setItem("fin404-assessment", JSON.stringify(values));
    setLocation("/results");
  };

  return (
    <div className="app-shell assessment-shell">
      <Fin404Nav />
      <main className="assessment-main">
        <div className="assessment-heading">
          <div>
            <div className="eyebrow"><span className="eyebrow-line" /> STEP 02 / FOUNDER SNAPSHOT</div>
            <h1>Let’s find your <span>fit</span>, {displayName}.</h1>
            <p className="hero-copy">A few signals help us surface the schemes that are most useful for your next move.</p>
          </div>
          <div className="assessment-meta"><ShieldCheck size={17} /> Private by design</div>
        </div>

        <form className="assessment-grid" onSubmit={submit}>
          <section className="assessment-card card-profile">
            <div className="section-number">01</div>
            <div className="section-copy"><h2>Founder & venture</h2><p>Tell us who is building and where the business is today.</p></div>
            <div className="field-stack">
              <SelectField id="founder-category" label="Social / Founder Category" value={values.founderCategory} onChange={(value) => update("founderCategory", value)} items={options.founderCategory} />
              <SelectField id="business-stage" label="Stage of Business" value={values.businessStage} onChange={(value) => update("businessStage", value)} items={options.businessStage} />
              <SelectField id="sector" label="Sector / Industry" value={values.sector} onChange={(value) => update("sector", value)} items={options.sector} />
            </div>
          </section>

          <section className="assessment-card card-location">
            <div className="section-number">02</div>
            <div className="section-copy"><h2>Context matters</h2><p>Location can unlock different support levels.</p></div>
            <div className="location-callout"><MapPin size={18} /><span>We use this only to understand your support context.</span></div>
            <fieldset className="location-options">
              <legend className="field-label">Location Type</legend>
              <div className="radio-row">
                {["Rural", "Semi-Urban", "Urban"].map((location) => (
                  <label key={location} className={`radio-card ${values.locationType === location ? "selected" : ""}`}>
                    <input type="radio" name="location" value={location} checked={values.locationType === location} onChange={() => update("locationType", location)} />
                    <span className="radio-dot" />
                    <span>{location}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </section>

          <section className="assessment-card card-finance">
            <div className="section-number">03</div>
            <div className="section-copy"><h2>Financial picture</h2><p>Match your ask to the right lending or grant pathway.</p></div>
            <div className="finance-fields">
              <div className="field-group funding-field">
                <div className="field-label-row"><label className="field-label" htmlFor="funding-amount">Funding Amount Required</label><span className="field-hint">Approximate</span></div>
                <div className="currency-input"><span>₹</span><input id="funding-amount" className="field-control" type="number" min="0" step="1000" value={values.fundingAmount || ""} onChange={(event) => update("fundingAmount", Number(event.target.value))} placeholder="15,00,000" /></div>
              </div>
              <SelectField id="annual-turnover" label="Annual Turnover" value={values.annualTurnover} onChange={(value) => update("annualTurnover", value)} items={options.annualTurnover} />
            </div>
          </section>

          <section className="assessment-card card-eligibility" style={{display: 'none'}}>
            <div className="section-number">04</div>
            <div className="section-copy"><h2>Eligibility signals</h2><p>Small details make the recommendations more actionable.</p></div>
            <div className="eligibility-fields">
              <SelectField id="registration-status" label="Business Registration Status" value={values.registrationStatus} onChange={(value) => update("registrationStatus", value)} items={options.registrationStatus} />
              <SelectField id="primary-use" label="Primary Use of Funds" value={values.primaryUse} onChange={(value) => update("primaryUse", value)} items={options.primaryUse} />
            </div>
          </section>

          <div className="assessment-submit-row">
            <div className="assessment-footnote"><span className="tiny-spark" /> Your answers shape a short list, not a permanent profile.</div>
            <div className="submit-wrap">
              {error && <p className="form-error" role="alert">{error}</p>}
              <button type="submit" className="primary-action large-action">Find matching schemes <ArrowRight size={18} /></button>
            </div>
          </div>
        </form>
      </main>
    </div>
  );
}
