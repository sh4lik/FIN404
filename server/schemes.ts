export type Assessment = {
  founderCategory: string;
  businessStage: string;
  sector: string;
  locationType: string;
  fundingAmount: number;
  annualTurnover: string;
  registrationStatus: string;
  primaryUse: string;
};

export type Scheme = {
  id: string;
  name: string;
  shortName: string;
  agency: string;
  limit: number;
  limitLabel: string;
  subsidy: string;
  benefits: string[];
  sectors: string[];
  founderCategories: string[];
  registration: string[];
  stages: string[];
  locations: string[];
  uses: string[];
  officialUrl: string;
  accent: "blue" | "blush" | "ink";
};

export type SchemeMatch = Scheme & {
  matchScore: number;
  matchReasons: string[];
};

const all = "all";

export const schemeCatalog: Scheme[] = [
  {
    id: "pmmy",
    name: "Pradhan Mantri MUDRA Yojana",
    shortName: "PMMY",
    agency: "Ministry of Finance · MUDRA",
    limit: 2_000_000,
    limitLabel: "Up to ₹20 lakh",
    subsidy: "Collateral-free credit; interest set by lender",
    benefits: ["Working capital and term loans", "Shishu, Kishore, Tarun and Tarun Plus categories"],
    sectors: [all],
    founderCategories: [all],
    registration: [all],
    stages: ["Idea / Concept", "Prototype / MVP", "Early Traction / Pre-Revenue", "Growth / Scaling"],
    locations: [all],
    uses: ["Equipment & Machinery Purchase", "Working Capital & Operations", "Marketing & Expansion"],
    officialUrl: "https://www.myscheme.gov.in/schemes/pmmy",
    accent: "blue",
  },
  {
    id: "sisfs",
    name: "Startup India Seed Fund Scheme",
    shortName: "SISFS",
    agency: "DPIIT · Startup India",
    limit: 5_000_000,
    limitLabel: "Up to ₹50 lakh total support",
    subsidy: "Up to ₹20 lakh grant for validation; up to ₹50 lakh for commercialization instruments",
    benefits: ["Prototype and product trials", "Incubator-led support for DPIIT-recognized startups"],
    sectors: ["IT & DeepTech", "Healthcare & Biotech", "Renewable Energy", "Agriculture & Agro-Processing"],
    founderCategories: [all],
    registration: ["DPIIT Recognized Startup"],
    stages: ["Idea / Concept", "Prototype / MVP", "Early Traction / Pre-Revenue"],
    locations: [all],
    uses: ["R&D & Product Development", "Equipment & Machinery Purchase", "Marketing & Expansion"],
    officialUrl: "https://seedfund.startupindia.gov.in/",
    accent: "blush",
  },
  {
    id: "pmegp",
    name: "Prime Minister's Employment Generation Programme",
    shortName: "PMEGP",
    agency: "Ministry of MSME · KVIC",
    limit: 2_500_000,
    limitLabel: "Project cost up to ₹25 lakh (manufacturing)",
    subsidy: "15%–35% margin money subsidy, with higher rates for rural and special categories",
    benefits: ["Bank-linked credit for new micro enterprises", "Margin money subsidy reduces effective project cost"],
    sectors: ["Agriculture & Agro-Processing", "Manufacturing & Textiles", "Retail & Services", "Renewable Energy"],
    founderCategories: [all],
    registration: ["Unregistered / Sole Proprietor", "Udyam / MSME Registered"],
    stages: ["Idea / Concept", "Prototype / MVP", "Early Traction / Pre-Revenue"],
    locations: [all],
    uses: ["Equipment & Machinery Purchase", "Working Capital & Operations", "Marketing & Expansion"],
    officialUrl: "https://www.kviconline.gov.in/pmegpeportal/pmegphome/index.jsp",
    accent: "ink",
  },
  {
    id: "standup-india",
    name: "Stand-Up India Scheme",
    shortName: "STAND-UP",
    agency: "Department of Financial Services · SIDBI",
    limit: 10_000_000,
    limitLabel: "₹10 lakh to ₹1 crore",
    subsidy: "Composite bank loan; margin money support can be combined with eligible schemes",
    benefits: ["Credit for greenfield enterprises", "Handholding through the Stand-Up Mitra ecosystem"],
    sectors: ["Agriculture & Agro-Processing", "Manufacturing & Textiles", "Retail & Services", "IT & DeepTech"],
    founderCategories: ["Women Entrepreneur", "SC/ST"],
    registration: ["Unregistered / Sole Proprietor", "Udyam / MSME Registered", "Pvt Ltd / LLP"],
    stages: ["Idea / Concept", "Prototype / MVP", "Early Traction / Pre-Revenue"],
    locations: [all],
    uses: ["Equipment & Machinery Purchase", "Working Capital & Operations", "Marketing & Expansion"],
    officialUrl: "https://www.standupmitra.in/",
    accent: "blush",
  },
  {
    id: "cgtmse",
    name: "Credit Guarantee Fund Trust for Micro and Small Enterprises",
    shortName: "CGTMSE",
    agency: "Ministry of MSME · CGTMSE",
    limit: 100_000_000,
    limitLabel: "Credit facilities up to ₹10 crore covered",
    subsidy: "Guarantee cover reduces collateral requirement; cover varies by borrower profile",
    benefits: ["Collateral-free credit guarantee through member lenders", "Term loan or working capital facilities may qualify"],
    sectors: ["Agriculture & Agro-Processing", "IT & DeepTech", "Manufacturing & Textiles", "Retail & Services", "Healthcare & Biotech", "Renewable Energy"],
    founderCategories: [all],
    registration: ["Udyam / MSME Registered", "Pvt Ltd / LLP"],
    stages: ["Prototype / MVP", "Early Traction / Pre-Revenue", "Growth / Scaling"],
    locations: [all],
    uses: ["Equipment & Machinery Purchase", "Working Capital & Operations", "R&D & Product Development", "Marketing & Expansion"],
    officialUrl: "https://www.cgtmse.in/",
    accent: "blue",
  },
  {
    id: "pm-vishwakarma",
    name: "PM Vishwakarma Scheme",
    shortName: "VISHWAKARMA",
    agency: "Ministry of MSME · DC-MSME",
    limit: 300_000,
    limitLabel: "₹3 lakh credit in two tranches",
    subsidy: "₹15,000 toolkit incentive plus concessional interest support",
    benefits: ["Toolkit incentive and skills training", "Collateral-free enterprise development loans"],
    sectors: ["Manufacturing & Textiles", "Retail & Services"],
    founderCategories: ["General", "Women Entrepreneur", "SC/ST", "OBC", "Minority / Specially-Abled"],
    registration: ["Unregistered / Sole Proprietor"],
    stages: ["Idea / Concept", "Early Traction / Pre-Revenue"],
    locations: ["Rural", "Semi-Urban", "Urban"],
    uses: ["Equipment & Machinery Purchase", "Working Capital & Operations"],
    officialUrl: "https://pmvishwakarma.gov.in/",
    accent: "ink",
  },
  {
    id: "pmfme",
    name: "PM Formalisation of Micro Food Processing Enterprises",
    shortName: "PMFME",
    agency: "Ministry of Food Processing Industries",
    limit: 1_000_000,
    limitLabel: "Credit-linked capital subsidy up to ₹10 lakh",
    subsidy: "35% credit-linked capital subsidy, subject to scheme ceilings",
    benefits: ["Formalisation support for food-processing micro units", "Branding, training and common-infrastructure pathways"],
    sectors: ["Agriculture & Agro-Processing"],
    founderCategories: [all],
    registration: ["Unregistered / Sole Proprietor", "Udyam / MSME Registered"],
    stages: ["Prototype / MVP", "Early Traction / Pre-Revenue", "Growth / Scaling"],
    locations: ["Rural", "Semi-Urban", "Urban"],
    uses: ["Equipment & Machinery Purchase", "Working Capital & Operations", "Marketing & Expansion"],
    officialUrl: "https://pmfme.mofpi.gov.in/",
    accent: "blush",
  },
];

const includes = (values: string[], value: string) => values.includes(all) || values.includes(value);

export function matchSchemes(assessment: Assessment): SchemeMatch[] {
  const eligible = schemeCatalog.filter((scheme) => {
    const fundingFits = assessment.fundingAmount <= scheme.limit;
    const founderFits = includes(scheme.founderCategories, assessment.founderCategory);
    const sectorFits = includes(scheme.sectors, assessment.sector);
    const registrationFits = includes(scheme.registration, assessment.registrationStatus);
    return fundingFits && founderFits && sectorFits && registrationFits;
  });

  return eligible
    .map((scheme) => {
      const matchReasons: string[] = ["Founder category", "Funding need", "Sector", "Registration"];
      let score = 50;
      score += includes(scheme.founderCategories, assessment.founderCategory) ? 12 : 0;
      score += includes(scheme.sectors, assessment.sector) ? 10 : 0;
      score += includes(scheme.registration, assessment.registrationStatus) ? 10 : 0;
      score += assessment.fundingAmount <= scheme.limit * 0.6 ? 10 : 6;
      score += includes(scheme.stages, assessment.businessStage) ? 4 : 0;
      score += includes(scheme.locations, assessment.locationType) ? 2 : 0;
      score += includes(scheme.uses, assessment.primaryUse) ? 2 : 0;

      if (scheme.id === "pmegp" && assessment.locationType === "Rural") {
        score += 3;
        matchReasons.push("Rural subsidy uplift");
      }
      if (scheme.id === "sisfs" && assessment.businessStage === "Prototype / MVP") {
        score += 3;
        matchReasons.push("Prototype stage");
      }

      return {
        ...scheme,
        matchScore: Math.min(score, 99),
        matchReasons,
      };
    })
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 4);
}
