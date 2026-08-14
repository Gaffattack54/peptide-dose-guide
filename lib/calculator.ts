export type CalcInput = {
  vialMg: number;
  waterMl: number;
  doseMcg: number;
};

export type CalcResult = {
  concentrationMcgPerMl: number;
  concentrationMgPerMl: number;
  mcgPerUnit: number;
  volumeMl: number;
  units: number;
  recommendedSyringe: "0.3 mL" | "0.5 mL" | "1 mL" | "split";
  syringeNote: string;
  warnings: string[];
};

export function calculateDose(input: CalcInput): CalcResult | null {
  const { vialMg, waterMl, doseMcg } = input;
  if (!(vialMg > 0 && waterMl > 0 && doseMcg > 0)) return null;

  const concentrationMgPerMl = vialMg / waterMl;
  const concentrationMcgPerMl = concentrationMgPerMl * 1000;
  const volumeMl = doseMcg / concentrationMcgPerMl;
  const units = volumeMl * 100; // U-100 insulin syringe
  const mcgPerUnit = concentrationMcgPerMl / 100;

  const warnings: string[] = [];

  if (waterMl < 0.5) {
    warnings.push(
      "Very small water volumes make tiny doses harder to measure accurately.",
    );
  }
  if (units < 2) {
    warnings.push(
      "This draw is under 2 units. Add more bacteriostatic water so the same dose takes a larger, easier-to-read volume.",
    );
  }
  if (units > 100) {
    warnings.push(
      "This draw is over 100 units (1 mL). Split across two injections or use more than one 1 mL syringe.",
    );
  }
  if (volumeMl > waterMl) {
    warnings.push(
      "The requested dose is larger than the entire reconstituted vial.",
    );
  }

  let recommendedSyringe: CalcResult["recommendedSyringe"];
  let syringeNote: string;

  if (units <= 30) {
    recommendedSyringe = "0.3 mL";
    syringeNote =
      "A 30-unit (0.3 mL) U-100 insulin syringe has the finest marks — best for small draws.";
  } else if (units <= 50) {
    recommendedSyringe = "0.5 mL";
    syringeNote =
      "A 50-unit (0.5 mL) U-100 insulin syringe is the everyday size for mid-range draws.";
  } else if (units <= 100) {
    recommendedSyringe = "1 mL";
    syringeNote =
      "A 100-unit (1 mL) U-100 insulin syringe is the right barrel for this volume.";
  } else {
    recommendedSyringe = "split";
    syringeNote =
      "Over 1 mL. Do not force this into a 1 mL insulin syringe — split the dose.";
  }

  return {
    concentrationMcgPerMl,
    concentrationMgPerMl,
    mcgPerUnit,
    volumeMl,
    units,
    recommendedSyringe,
    syringeNote,
    warnings,
  };
}

export function doseStatus(
  doseMcg: number,
  minMcg?: number,
  maxMcg?: number,
): "low" | "typical" | "high" | "unknown" {
  if (!minMcg || !maxMcg) return "unknown";
  if (doseMcg < minMcg) return "low";
  if (doseMcg > maxMcg) return "high";
  return "typical";
}
