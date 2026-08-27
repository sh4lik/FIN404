import { describe, expect, it } from "vitest";
import { matchSchemes, type Assessment } from "./schemes";

const baseAssessment: Assessment = {
  founderCategory: "General",
  businessStage: "Prototype / MVP",
  sector: "IT & DeepTech",
  locationType: "Urban",
  fundingAmount: 1_500_000,
  annualTurnover: "Pre-Revenue (₹0)",
  registrationStatus: "DPIIT Recognized Startup",
  primaryUse: "R&D & Product Development",
};

describe("matchSchemes", () => {
  it("prioritizes the Startup India Seed Fund for a DPIIT prototype startup", () => {
    const matches = matchSchemes(baseAssessment);
    expect(matches.length).toBeGreaterThan(0);
    expect(matches[0]?.id).toBe("sisfs");
    expect(matches[0]?.matchScore).toBeGreaterThanOrEqual(90);
  });

  it("filters out registration-specific schemes when the registration does not fit", () => {
    const matches = matchSchemes({
      ...baseAssessment,
      registrationStatus: "Unregistered / Sole Proprietor",
      sector: "Healthcare & Biotech",
    });
    expect(matches.some((scheme) => scheme.id === "sisfs")).toBe(false);
    expect(matches.some((scheme) => scheme.id === "pmmy")).toBe(true);
  });

  it("surfaces Stand-Up India for women founders within its funding band", () => {
    const matches = matchSchemes({
      ...baseAssessment,
      founderCategory: "Women Entrepreneur",
      sector: "Manufacturing & Textiles",
      fundingAmount: 7_500_000,
      registrationStatus: "Pvt Ltd / LLP",
      primaryUse: "Equipment & Machinery Purchase",
    });
    expect(matches.some((scheme) => scheme.id === "standup-india")).toBe(true);
    expect(matches.some((scheme) => scheme.id === "pmmy")).toBe(false);
  });

  it("returns no recommendations when the funding ask exceeds every catalog limit", () => {
    const matches = matchSchemes({ ...baseAssessment, fundingAmount: 100_000_000 });
    expect(matches).toEqual([]);
  });
});
