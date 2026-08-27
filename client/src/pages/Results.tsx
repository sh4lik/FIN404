import { useEffect, useRef, useState } from "react";
import { AlertTriangle, ArrowRight, ArrowUpRight, Check, ChevronDown, ExternalLink, Loader2, RotateCcw, Sparkles } from "lucide-react";
import { useLocation } from "wouter";
import Fin404Nav from "@/components/Fin404Nav";
import { getLocalProfile } from "@/pages/Home";
import type { AssessmentValues } from "@/pages/Assessment";
import { trpc } from "@/lib/trpc";

type SchemeMatch = {
  id: string;
  name: string;
  shortName: string;
  agency: string;
  limitLabel: string;
  subsidy: string;
  benefits: string[];
  officialUrl: string;
  accent: "blue" | "blush" | "ink";
  matchScore: number;
  matchReasons: string[];
};

function readAssessment(): AssessmentValues | null {
  try {
    const raw = sessionStorage.getItem("fin404-assessment");
    return raw ? (JSON.parse(raw) as AssessmentValues) : null;
  } catch {
    return null;
  }
}

export default function Results() {
  const [, setLocation] = useLocation();
  const profile = getLocalProfile();
  const [assessment] = useState<AssessmentValues | null>(() => readAssessment());
  const [expanded, setExpanded] = useState<string | null>(null);
  const matchMutation = trpc.schemes.match.useMutation();
  const hasRequested = useRef(false);

  useEffect(() => {
    if (!profile || !assessment) {
      setLocation("/");
      return;
    }
    if (hasRequested.current) return;
    hasRequested.current = true;
    matchMutation.mutate(assessment);
  }, [assessment, matchMutation.mutate, profile, setLocation]);

  const firstName = "founder";
  const matches = (matchMutation.data ?? []) as SchemeMatch[];

  const restart = () => {
    sessionStorage.removeItem("fin404-assessment");
    setLocation("/assessment");
  };

  if (!profile || !assessment || matchMutation.isPending) {
    return (
      <div className="app-shell results-shell">
        <Fin404Nav />
        <main className="results-loading"><Loader2 className="spin" size={28} /><p>Reading your founder snapshot…</p></main>
      </div>
    );
  }

  if (matchMutation.isError) {
    return (
      <div className="app-shell results-shell">
        <Fin404Nav />
        <main className="results-main">
          <section className="empty-results error-results">
            <div className="empty-icon error-icon"><AlertTriangle size={22} /></div>
            <h2>The signal dropped.</h2>
            <p>We couldn’t read your shortlist right now. Your assessment is still saved, so you can retry without entering it again.</p>
            <button type="button" className="primary-action" onClick={() => { matchMutation.reset(); matchMutation.mutate(assessment); }}>Retry matching <RotateCcw size={16} /></button>
          </section>
        </main>
      </div>
    );
  }

  return (
    <div className="app-shell results-shell">
      <Fin404Nav />
      <main className="results-main">
        <div className="results-hero">
          <div>
            <div className="eyebrow"><span className="eyebrow-line" /> STEP 03 / YOUR SHORTLIST</div>
            <h1>A sharper path forward, {firstName}.</h1>
            <p className="hero-copy">We found <strong>{matches.length || "no"} {matches.length === 1 ? "route" : "routes"}</strong> aligned to your snapshot. Start with the highest-signal option, then compare the details.</p>
          </div>
          <div className="results-summary">
            <span className="summary-label">Your focus</span>
            <strong>{assessment.sector}</strong>
            <span>{assessment.businessStage} · ₹{assessment.fundingAmount.toLocaleString("en-IN")}</span>
          </div>
        </div>

        <div className="results-toolbar">
          <div className="toolbar-status"><span className="status-dot" /> {matches.length ? "Personalized matches" : "No exact matches yet"}<span className="toolbar-divider" /> Sorted by fit</div>
          <button type="button" className="text-action" onClick={restart}><RotateCcw size={15} /> Edit snapshot</button>
        </div>

        {matches.length > 0 ? (
          <section className="scheme-list" aria-label="Matched government schemes">
            {matches.map((scheme, index) => {
              const isExpanded = expanded === scheme.id;
              return (
                <article key={scheme.id} className={`scheme-card accent-${scheme.accent} ${isExpanded ? "expanded" : ""}`} style={{ "--delay": `${index * 60}ms` } as React.CSSProperties}>
                  <div className="scheme-index">0{index + 1}</div>
                  <div className="scheme-main">
                    <div className="scheme-topline"><span className="scheme-shortname">{scheme.shortName}</span><span className="match-badge"><Check size={13} /> {scheme.matchScore}% match</span></div>
                    <h2>{scheme.name}</h2>
                    <p className="scheme-agency">{scheme.agency}</p>
                    <div className="scheme-metrics">
                      <div><span className="metric-label">Funding ceiling</span><strong>{scheme.limitLabel}</strong></div>
                      <div><span className="metric-label">Support detail</span><strong>{scheme.subsidy}</strong></div>
                    </div>
                    {isExpanded && (
                      <div className="scheme-details">
                        <div><span className="metric-label">Why it surfaced</span><div className="reason-row">{scheme.matchReasons.map((reason) => <span key={reason} className="reason-pill">{reason}</span>)}</div></div>
                        <div><span className="metric-label">Key benefits</span><ul>{scheme.benefits.map((benefit) => <li key={benefit}><Check size={14} /> {benefit}</li>)}</ul></div>
                      </div>
                    )}
                  </div>
                  <div className="scheme-actions">
                    <button type="button" className="details-action" onClick={() => setExpanded(isExpanded ? null : scheme.id)}>{isExpanded ? "Hide details" : "View details"}<ChevronDown size={15} className={isExpanded ? "rotate" : ""} /></button>
                    <a className="apply-action" href={scheme.officialUrl} target="_blank" rel="noreferrer">Apply / official page <ArrowUpRight size={16} /></a>
                  </div>
                </article>
              );
            })}
          </section>
        ) : (
          <section className="empty-results">
            <div className="empty-icon"><Sparkles size={22} /></div>
            <h2>Let’s widen the lens.</h2>
            <p>Nothing in the mock catalog fits every signal at once. Try a lower funding ask, a broader registration status, or a different fund use.</p>
            <button type="button" className="primary-action" onClick={restart}>Edit my snapshot <ArrowRightIcon /></button>
          </section>
        )}

        <footer className="results-footer">
          <div><span className="tiny-spark" /> FIN404 is a discovery layer, not an approval decision.</div>
          <a href="https://www.myscheme.gov.in/" target="_blank" rel="noreferrer">Confirm current terms on official portals <ExternalLink size={14} /></a>
        </footer>
      </main>
    </div>
  );
}

function ArrowRightIcon() {
  return <ArrowRight size={17} />;
}
