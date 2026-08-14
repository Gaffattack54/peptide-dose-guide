import type { Peptide } from "./peptides";

const GOALS: Record<string, string> = {
  semaglutide:
    "Lower appetite and improve blood sugar so body weight and metabolic health can move in a clinically studied direction.",
  tirzepatide:
    "Stronger appetite and glucose control than a single GLP-1, aimed at weight and type 2 diabetes.",
  retatrutide:
    "Investigational weight and metabolic change via GLP-1, GIP, and glucagon together. Not an approved substitute for Zepbound.",
  liraglutide:
    "Daily GLP-1 support for blood sugar (Victoza) or weight (Saxenda).",
  "bpc-157":
    "Tissue and gut recovery support. Evidence is mostly animal; the goal is repair, not fat loss.",
  "tb-500":
    "Soft-tissue recovery. Same “repair stack” conversation as BPC-157; human data is thin.",
  "thymosin-alfa-1":
    "Immune signaling support. Used as a prescription drug in some countries, not as a general wellness shot in the US.",
  "ghk-cu":
    "Skin, hair, and remodeling support. Topical use is older; injectable use is newer and less proven.",
  "cjc-1295":
    "Ask the pituitary to release growth hormone in pulses, usually stacked with ipamorelin.",
  ipamorelin:
    "A cleaner GH pulse than older GHRPs, usually at night or with CJC-1295.",
  sermorelin:
    "The clinic-style GHRH analog: raise your own GH rather than inject GH.",
  tesamorelin:
    "Reduce visceral abdominal fat in the labeled HIV-lipodystrophy use (Egrifta, 2 mg daily).",
  "pt-141":
    "Sexual desire via the brain (melanocortin), not via blood flow like Viagra. Label is 1.75 mg as needed.",
  "melanotan-ii":
    "Darken skin with less UV. Unapproved, and mole changes are a real reason to skip it.",
  "aod-9604":
    "A GH-fragment idea for fat loss. Results are weaker than GLP-1s.",
};

const SITES: Record<string, string> = {
  semaglutide: "Abdomen, front of thigh, or back of upper arm. Rotate every week.",
  tirzepatide: "Abdomen, thigh, or upper arm. Same day each week, rotate the spot.",
  retatrutide: "Abdomen or thigh, weekly, rotating sites.",
  liraglutide: "Abdomen, thigh, or upper arm, once daily, rotating.",
  "bpc-157": "Abdominal fat. Some people inject near an injury; that is unproven.",
  "tb-500": "Abdominal subcutaneous fat.",
  "thymosin-alfa-1": "Abdominal or thigh fat.",
  "ghk-cu": "Abdominal fat. The solution is often blue — that is the copper, not dirt.",
  "cjc-1295": "Abdominal fat. Night doses are common with no-DAC.",
  ipamorelin: "Abdominal fat, often last dose at bedtime.",
  sermorelin: "Abdominal fat, typically nightly.",
  tesamorelin: "Abdomen only on the label. Rotate around the navel, not the same hole.",
  "pt-141": "Abdomen or thigh, as needed — not a daily shot.",
  "melanotan-ii": "Abdominal fat. Start low; nausea is common on dose one.",
  "aod-9604": "Abdominal fat, usually morning.",
};

export function peptideGoal(peptide: Peptide): string {
  return GOALS[peptide.slug] ?? peptide.usedFor.join(" ");
}

export function peptideSites(peptide: Peptide): string {
  return SITES[peptide.slug] ?? peptide.route;
}

export function isNasal(peptide: Peptide): boolean {
  return /nasal/i.test(peptide.route);
}

export function injectionSteps(peptide: Peptide): string[] {
  if (isNasal(peptide)) {
    return [
      "This one is a nasal solution, not a shot. Do not put it in an insulin syringe to inject.",
      "Use a metered spray or a clean oral syringe as a dropper only.",
      "Prime the spray if the bottle says to. Sit upright. One spray per nostril unless the label says otherwise.",
      "Do not share the bottle. Discard if it turns cloudy or smells off.",
    ];
  }

  return [
    "Wash hands. Wipe the vial stopper and the skin with alcohol. Let both dry.",
    `Use a ${peptide.syringeSize} with a ${peptide.needle} needle. Confirm it is a U-100 insulin syringe (orange cap), not a U-40.`,
    "Draw air equal to your dose, push that air into the vial, invert the vial, and draw the units the calculator gave you.",
    "Tap out air bubbles and recheck the unit line before the needle leaves the stopper.",
    `Pinch a fold of fat. Site: ${peptideSites(peptide)} Insert the short needle at 90°.`,
    "Push the plunger slowly. Withdraw. Do not recap. Straight into a sharps container.",
    "Rotate sites. One needle, one shot. Do not share a vial between people.",
  ];
}
