import { ArrowUpRight } from "lucide-react";
import { Link, useLocation } from "wouter";

type Step = {
  number: string;
  label: string;
  path: string;
};

const steps: Step[] = [
  { number: "01", label: "Start", path: "/" },
  { number: "02", label: "Assess", path: "/assessment" },
  { number: "03", label: "Discover", path: "/results" },
];

export default function Fin404Nav() {
  const [location] = useLocation();

  return (
    <header className="fin-nav">
      <div className="nav-inner">
        <Link href="/" className="brand-lockup" aria-label="FIN404 home">
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
          </span>
          <span className="brand-name">FIN404</span>
        </Link>

        <nav className="step-nav" aria-label="Application steps">
          {steps.map((step) => {
            const isActive = location === step.path;
            return (
              <Link
                key={step.path}
                href={step.path}
                className={`step-link ${isActive ? "is-active" : ""}`}
              >
                <span className="step-number">{step.number}</span>
                <span>{step.label}</span>
              </Link>
            );
          })}
        </nav>

        <a className="nav-help" href="https://www.myscheme.gov.in/" target="_blank" rel="noreferrer">
          Official scheme directory <ArrowUpRight size={15} strokeWidth={1.7} />
        </a>
      </div>
    </header>
  );
}
