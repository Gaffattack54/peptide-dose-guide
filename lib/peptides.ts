export type Evidence = "approved" | "limited-human" | "preclinical";
export type Category =
  | "Metabolic"
  | "Repair"
  | "Growth hormone"
  | "Skin & pigment"
  | "Cognitive"
  | "Sexual health"
  | "Cellular";

export type Peptide = {
  slug: string;
  name: string;
  aka: string;
  category: Category;
  summary: string;
  howItWorks: string;
  usedFor: string[];
  evidence: Evidence;
  evidenceNote: string;
  vialMg: number;
  waterMl: number;
  doseMcg: number;
  typicalMinMcg: number;
  typicalMaxMcg: number;
  doseLabel: string;
  frequency: string;
  route: string;
  syringeSize: string;
  needle: string;
  syringeWhy: string;
  mixNotes: string;
  storage: string;
  safety: string[];
  avoid: string[];
};

/** Peptides currently on the public site — each gets its own calculator page. */
export const SITE_SLUGS = [
  "semaglutide",
  "tirzepatide",
  "retatrutide",
  "liraglutide",
  "bpc-157",
  "thymosin-beta-4",
  "thymosin-alfa-1",
  "ghk-cu",
  "cjc-1295",
  "ipamorelin",
  "sermorelin",
  "tesamorelin",
  "bremelanotide",
  "melanotan-ii",
  "aod-9604",
] as const;

export const CATEGORIES: Category[] = [
  "Metabolic",
  "Repair",
  "Growth hormone",
  "Skin & pigment",
  "Cognitive",
  "Sexual health",
  "Cellular",
];

export const peptides: Peptide[] = [
  {
    slug: "semaglutide",
    name: "Semaglutide",
    aka: "Ozempic, Wegovy, Rybelsus",
    category: "Metabolic",
    summary:
      "A GLP-1 receptor agonist and the most widely used metabolic peptide. Branded pens are prefilled. The calculator is only for compounded vials that need reconstitution.",
    howItWorks:
      "Mimics GLP-1, a gut hormone that slows gastric emptying, reduces appetite, and improves insulin secretion after meals. Weekly dosing is used because the molecule is long-acting.",
    usedFor: [
      "Type 2 diabetes (approved)",
      "Chronic weight management (approved)",
      "Cardiovascular risk reduction in indicated patients",
    ],
    evidence: "approved",
    evidenceNote:
      "FDA-approved. STEP and SUSTAIN trials. Wegovy titration tops out at 2.4 mg weekly; Ozempic at 2.0 mg weekly. Oral semaglutide exists as Rybelsus and a 25 mg obesity tablet.",
    vialMg: 5,
    waterMl: 2,
    doseMcg: 250,
    typicalMinMcg: 250,
    typicalMaxMcg: 2400,
    doseLabel: "0.25 mg start → 2.4 mg weekly (Wegovy label)",
    frequency: "Once weekly, same day each week",
    route: "Subcutaneous (abdomen, thigh, or upper arm)",
    syringeSize: "0.3 mL or 0.5 mL U-100 insulin syringe",
    needle: "31G × 6–8 mm",
    syringeWhy:
      "Start doses are tiny (0.25 mg). A 30-unit syringe makes early titration readable. Move to 0.5 mL only if the draw no longer fits.",
    mixNotes:
      "Branded pens do not get mixed. For a compounded 5 mg vial, 2 mL bacteriostatic water gives 2.5 mg/mL — so 0.25 mg is 10 units on a U-100 syringe. Swirl gently. Never shake.",
    storage: "Reconstituted vials typically refrigerate at 2–8 °C. Protect from light. Follow the pharmacy label; discard if cloudy or past beyond-use date.",
    safety: [
      "Common: nausea, constipation, diarrhea, early fullness. Eat smaller meals and go slow on titration.",
      "Serious but uncommon: pancreatitis, gallbladder disease, dehydration from vomiting.",
      "Boxed warning on branded products for thyroid C-cell tumors in rodents. Do not use with a personal or family history of MTC or MEN2.",
      "Do not stack with another GLP-1 or with tirzepatide.",
    ],
    avoid: [
      "Personal or family history of medullary thyroid carcinoma or MEN2",
      "Prior pancreatitis unless a clinician has cleared it",
      "Pregnancy or trying to conceive",
      "Anyone without a prescribing clinician — this is a prescription drug",
    ],
  },
  {
    slug: "tirzepatide",
    name: "Tirzepatide",
    aka: "Mounjaro, Zepbound",
    category: "Metabolic",
    summary:
      "A dual GIP/GLP-1 agonist and currently the strongest approved weight-loss peptide in large trials. Same rule as semaglutide: pens are prefilled; the calculator is for compounded vials only.",
    howItWorks:
      "Hits both GIP and GLP-1 receptors. The dual action is why SURMOUNT-1 saw roughly 21–22.5% average weight loss at 15 mg over 72 weeks — more than single-receptor GLP-1s in head-to-heads.",
    usedFor: [
      "Type 2 diabetes (Mounjaro)",
      "Chronic weight management (Zepbound)",
      "Obstructive sleep apnea with obesity (indicated use)",
    ],
    evidence: "approved",
    evidenceNote:
      "FDA-approved. SURMOUNT and SURPASS programs. Maintenance doses are 5, 10, or 15 mg weekly after a 2.5 mg start.",
    vialMg: 10,
    waterMl: 2,
    doseMcg: 2500,
    typicalMinMcg: 2500,
    typicalMaxMcg: 15000,
    doseLabel: "2.5 mg start → 15 mg weekly (label)",
    frequency: "Once weekly",
    route: "Subcutaneous",
    syringeSize: "0.5 mL or 1 mL U-100 insulin syringe",
    needle: "31G × 6–8 mm",
    syringeWhy:
      "Even the start dose is 2.5 mg. Depending on how concentrated the vial is, draws often need a 0.5 mL or 1 mL barrel — not a 30-unit syringe.",
    mixNotes:
      "A 10 mg vial in 2 mL water is 5 mg/mL. A 2.5 mg start is then 50 units. If your pharmacy already diluted it, use their concentration, not this example.",
    storage: "Refrigerate reconstituted product. Do not freeze. Branded pens have their own in-use room-temp windows — read that label, not a forum post.",
    safety: [
      "GI effects are the main limiter. Titrate only when the current dose is tolerated.",
      "Same thyroid C-cell boxed warning class as semaglutide.",
      "Watch for gallbladder symptoms, severe abdominal pain, and persistent vomiting.",
      "Never combine with semaglutide or another incretin agonist.",
    ],
    avoid: [
      "MTC / MEN2 history",
      "Pregnancy",
      "Unsupervised high-dose jumps — 2.5 → 15 mg in one step is not a protocol",
    ],
  },
  {
    slug: "retatrutide",
    name: "Retatrutide",
    aka: "LY3437943, “triple G”",
    category: "Metabolic",
    summary:
      "An investigational triple agonist (GLP-1 / GIP / glucagon). Phase 2 data is striking. It is not FDA-approved, and research-chemical vials are not the same thing as trial product.",
    howItWorks:
      "Adds a glucagon receptor hit on top of GIP/GLP-1, which may increase energy expenditure in addition to appetite suppression. That is also why GI side effects and resting-heart-rate changes showed up in trials.",
    usedFor: [
      "Investigational obesity treatment",
      "Investigational metabolic disease",
    ],
    evidence: "limited-human",
    evidenceNote:
      "Not approved. Phase 2 NEJM data used weekly doses around 1, 4, 8, and 12 mg. Phase 3 is underway. Gray-market “reta” is unregulated.",
    vialMg: 10,
    waterMl: 2,
    doseMcg: 1000,
    typicalMinMcg: 1000,
    typicalMaxMcg: 12000,
    doseLabel: "Trial-style range ~1–12 mg weekly — not a label",
    frequency: "Once weekly in trials",
    route: "Subcutaneous",
    syringeSize: "0.3 mL start, 0.5–1 mL at higher trial doses",
    needle: "31G × 6–8 mm",
    syringeWhy:
      "Early trial-style amounts can be 1 mg. Keep the reconstitution dilute enough that 1 mg is at least 10 units, not 2.",
    mixNotes:
      "If someone is handling a 10 mg vial, 2 mL water → 5 mg/mL, so 1 mg = 20 units. This is educational math, not a recommendation to use unapproved product.",
    storage: "Lyophilized vials typically freeze or refrigerate per COA. Once mixed, refrigerate and treat the beyond-use date as short.",
    safety: [
      "Trial side effects: nausea, vomiting, diarrhea, increased resting heart rate.",
      "Unapproved sources have no identity or sterility guarantee.",
      "Do not stack with semaglutide or tirzepatide.",
    ],
    avoid: [
      "Anyone expecting this to be a legal substitute for Zepbound",
      "Pregnancy",
      "Self-experimentation without a clinician who knows you are taking it",
    ],
  },
  {
    slug: "bpc-157",
    name: "BPC-157",
    aka: "Body Protection Compound-157",
    category: "Repair",
    summary:
      "A 15-amino-acid gastric peptide and the most searched “healing” peptide. Almost all data is animal. People use it for gut and soft-tissue complaints; that is not the same as proven human efficacy.",
    howItWorks:
      "In animal models it appears to support angiogenesis, nitric-oxide signaling, and tendon/gut repair. Human randomized trials of any size are still missing.",
    usedFor: [
      "Soft-tissue recovery (anecdotal / preclinical)",
      "Gut lining support (preclinical)",
    ],
    evidence: "preclinical",
    evidenceNote:
      "Not FDA-approved. Compounding status has moved on and off FDA Category 2. Do not treat forum protocols as clinical guidelines.",
    vialMg: 5,
    waterMl: 2,
    doseMcg: 250,
    typicalMinMcg: 200,
    typicalMaxMcg: 500,
    doseLabel: "Commonly discussed: 250–500 mcg daily",
    frequency: "Once daily, sometimes split morning/evening",
    route: "Subcutaneous; some people inject near an injury (still unproven)",
    syringeSize: "0.3 mL U-100 insulin syringe",
    needle: "31G × 6–8 mm",
    syringeWhy:
      "A 250 mcg dose is a small volume. A 30-unit syringe is the difference between “about there” and an actual number.",
    mixNotes:
      "5 mg + 2 mL BAC water = 2.5 mg/mL. 250 mcg = 10 units. 500 mcg = 20 units. This is the most common reconstitution people get wrong when they use only 1 mL and then cannot read 5-unit marks.",
    storage: "Lyophilized: cool, dry, dark. Mixed: refrigerate, typically used within 4 weeks if bacteriostatic water was used.",
    safety: [
      "No large human safety database. Unknown long-term risk.",
      "Use sterile technique. Research vials are not pharmacy-compounded by default.",
      "Stop and get care for infection at the injection site, unusual swelling, or systemic symptoms.",
    ],
    avoid: [
      "Active cancer concerns — angiogenesis talk is theoretical, not a reason to experiment",
      "Dirty needles, multi-use vials shared between people",
    ],
  },
  {
    slug: "tb-500",
    name: "TB-500",
    aka: "Thymosin beta-4 fragment",
    category: "Repair",
    summary:
      "A synthetic fragment related to thymosin β4, used in the same “repair stack” conversation as BPC-157. Doses are in milligrams, so the syringe choice is different.",
    howItWorks:
      "Thymosin β4 is involved in actin regulation and cell migration. Animal work suggests a role in tissue repair. Human sports-medicine evidence is thin.",
    usedFor: [
      "Soft-tissue recovery (preclinical / anecdotal)",
      "Often paired with BPC-157 in online protocols",
    ],
    evidence: "preclinical",
    evidenceNote:
      "Not approved. FDA has flagged thymosin beta-4 related bulk substances for compounding risk in the past. Purity of research vials varies wildly.",
    vialMg: 10,
    waterMl: 2,
    doseMcg: 2000,
    typicalMinMcg: 2000,
    typicalMaxMcg: 5000,
    doseLabel: "Commonly discussed: 2–2.5 mg, 2×/week loading",
    frequency: "Often 2× weekly for several weeks, then less often",
    route: "Subcutaneous",
    syringeSize: "0.5 mL or 1 mL U-100 insulin syringe",
    needle: "29–31G × 8 mm",
    syringeWhy:
      "Two milligrams is not a 5-unit tick. People who keep a 30-unit syringe for TB-500 end up drawing past the barrel.",
    mixNotes:
      "10 mg in 2 mL = 5 mg/mL. A 2 mg dose is 40 units. If you only add 1 mL water, 2 mg is 20 units — doable, but a 0.5 mL syringe is still the right tool.",
    storage: "Refrigerate after mixing. Do not freeze a reconstituted vial repeatedly.",
    safety: [
      "Same sterility rules as any injectable.",
      "No quality human dose-finding. “Loading then cruise” is community practice, not a label.",
      "Unexplained fatigue, dizziness, or injection-site infection = stop and get evaluated.",
    ],
    avoid: ["Sharing vials", "IM “depot” experiments without a clinician"],
  },
  {
    slug: "ghk-cu",
    name: "GHK-Cu",
    aka: "Copper peptide, glycyl-L-histidyl-L-lysine-copper",
    category: "Repair",
    summary:
      "A naturally occurring copper-binding tripeptide used on skin and, more recently, as an injectable in “GLOW” blends with BPC-157 and TB-500.",
    howItWorks:
      "GHK binds copper(II) and has been studied for collagen, wound remodeling, and antioxidant gene expression. Topical cosmetic use is older than the injectable trend.",
    usedFor: [
      "Skin quality (topical evidence is stronger than injectable)",
      "Hair and tissue-repair stacks (mostly anecdotal when injected)",
    ],
    evidence: "limited-human",
    evidenceNote:
      "Topical cosmetic literature exists. Injectable anti-aging use is far ahead of good trials. Copper content matters — more is not better.",
    vialMg: 50,
    waterMl: 5,
    doseMcg: 1000,
    typicalMinMcg: 500,
    typicalMaxMcg: 2000,
    doseLabel: "Injectable talk is usually 1–2 mg daily; topical is separate",
    frequency: "Daily when injected in community protocols",
    route: "Subcutaneous, or topical for skin",
    syringeSize: "0.3–0.5 mL U-100 insulin syringe",
    needle: "31G × 6–8 mm",
    syringeWhy:
      "1 mg draws are small if the vial is concentrated. Dilute so a daily dose is 10–20 units, not 2.",
    mixNotes:
      "A 50 mg vial in 5 mL = 10 mg/mL, so 1 mg = 10 units. The solution is often blue-violet. That color is the copper complex, not contamination — but cloudiness or particles are not normal.",
    storage: "Protect from light. Refrigerate after reconstitution.",
    safety: [
      "Injectable copper peptide can irritate. Rotate sites.",
      "Do not combine mystery “GLOW” blends unless you know each milligram in the vial.",
      "Wilson’s disease or copper-handling disorders are a hard stop.",
    ],
    avoid: [
      "Wilson’s disease",
      "Using it as a substitute for wound care on an infected injury",
    ],
  },
  {
    slug: "cjc-1295",
    name: "CJC-1295",
    aka: "CJC-1295 no DAC, Mod GRF 1-29",
    category: "Growth hormone",
    summary:
      "A GHRH analog. “No DAC” (also sold as Mod GRF 1-29) is the short-acting version people pair with ipamorelin. With-DAC is a different, longer-acting drug.",
    howItWorks:
      "Mimics growth-hormone-releasing hormone, so the pituitary can release GH in pulses. No-DAC lasts minutes to a couple of hours; DAC was designed to last days.",
    usedFor: [
      "Paired GH-secretagogue protocols",
      "Sleep and recovery stacking (evidence is modest)",
    ],
    evidence: "limited-human",
    evidenceNote:
      "Mechanistically real. Long-term outcome data in healthy adults is limited. Ipamorelin + CJC-1295 left FDA Category 2 in 2024; that is not the same as approval.",
    vialMg: 2,
    waterMl: 2,
    doseMcg: 100,
    typicalMinMcg: 100,
    typicalMaxMcg: 300,
    doseLabel: "Commonly discussed: 100–300 mcg, 1–3× daily (no DAC)",
    frequency: "Often nightly, sometimes 2–3× daily on no-DAC",
    route: "Subcutaneous",
    syringeSize: "0.3 mL U-100 insulin syringe",
    needle: "31G × 6–8 mm",
    syringeWhy:
      "100 mcg is easy to overshoot on a 1 mL syringe. Use the 30-unit barrel.",
    mixNotes:
      "2 mg in 2 mL = 1 mg/mL. 100 mcg = 10 units. Confirm whether the vial is no-DAC or with-DAC before you copy someone else’s units.",
    storage: "Refrigerate mixed vials. Reconstituted GHRH analogs are considered fragile — keep cold and don’t leave them in a gym bag.",
    safety: [
      "Water retention, tingling, and increased hunger can happen if GH rises.",
      "Flushing right after a shot is reported with GHRH analogs.",
      "Do not treat this as a legal stand-in for prescribed GH.",
    ],
    avoid: [
      "Active malignancy unless an oncologist is involved",
      "Uncontrolled diabetes",
      "Mixing up DAC and no-DAC math",
    ],
  },
  {
    slug: "ipamorelin",
    name: "Ipamorelin",
    aka: "IPA",
    category: "Growth hormone",
    summary:
      "A selective ghrelin-receptor (GHS-R) agonist and the usual partner to CJC-1295. It is popular because it is relatively clean compared with older GHRPs (less cortisol/prolactin bump in early data).",
    howItWorks:
      "Signals the pituitary to release GH via the ghrelin receptor. Short-acting. Often timed before bed or around a fasted window.",
    usedFor: [
      "GH-secretagogue stacks with CJC-1295 or sermorelin",
      "Recovery / body-composition protocols (limited outcomes data)",
    ],
    evidence: "limited-human",
    evidenceNote:
      "Human pharmacologic data exists; large outcome trials in healthy adults do not. Removed from FDA Category 2 in 2024, still not an approved obesity or anti-aging drug.",
    vialMg: 5,
    waterMl: 2,
    doseMcg: 200,
    typicalMinMcg: 100,
    typicalMaxMcg: 300,
    doseLabel: "Commonly discussed: 200–300 mcg, 1–3× daily",
    frequency: "1–3× daily, often last dose at bedtime",
    route: "Subcutaneous",
    syringeSize: "0.3 mL U-100 insulin syringe",
    needle: "31G × 6–8 mm",
    syringeWhy:
      "Same logic as CJC: microgram doses, fine marks, 30-unit syringe.",
    mixNotes:
      "5 mg in 2 mL = 2.5 mg/mL. 200 mcg = 8 units. If 8 units feels too small to read, add more water next vial (e.g. 2.5–3 mL).",
    storage: "Refrigerate after mixing. Avoid freeze–thaw cycles.",
    safety: [
      "Usually better tolerated than GHRP-6 or GHRP-2, but hunger and water retention still happen.",
      "Headache and flushing are reported.",
      "Stack math: a blend vial still needs each peptide calculated separately.",
    ],
    avoid: ["Active cancer workups", "Using it to “replace sleep”"],
  },
  {
    slug: "sermorelin",
    name: "Sermorelin",
    aka: "GHRH 1-29",
    category: "Growth hormone",
    summary:
      "The original prescription GHRH analog. It was previously marketed (Geref) for diagnostic / pediatric GH testing. Still the GH peptide most likely to show up in a legitimate clinic.",
    howItWorks:
      "A 29-amino-acid fragment of GHRH. It asks the pituitary to make its own GH, rather than injecting GH itself.",
    usedFor: [
      "Clinician-directed GH-secretagogue therapy",
      "Historical diagnostic use for GH reserve",
    ],
    evidence: "limited-human",
    evidenceNote:
      "Has a real pharmaceutical history. Adult anti-aging use is off-label and evidence is modest compared with treating true GH deficiency with GH.",
    vialMg: 3,
    waterMl: 3,
    doseMcg: 200,
    typicalMinMcg: 200,
    typicalMaxMcg: 500,
    doseLabel: "Clinic protocols often 200–300 mcg nightly",
    frequency: "Typically once nightly",
    route: "Subcutaneous",
    syringeSize: "0.3 mL U-100 insulin syringe",
    needle: "31G × 6–8 mm",
    syringeWhy:
      "Nightly 200–300 mcg stays in 30-unit territory when mixed 1 mg/mL.",
    mixNotes:
      "3 mg in 3 mL = 1 mg/mL. 200 mcg = 20 units. Nice round math — that is why clinics like this reconstitution.",
    storage: "Refrigerate. Many compounded vials are labeled for 30 days refrigerated after mix.",
    safety: [
      "Injection-site irritation, flushing, and vivid dreams are reported.",
      "Not a substitute for evaluating actual hormone deficiency.",
    ],
    avoid: ["Untreated pituitary disease unless a specialist is directing care"],
  },
  {
    slug: "tesamorelin",
    name: "Tesamorelin",
    aka: "Egrifta",
    category: "Growth hormone",
    summary:
      "An FDA-approved GHRH analog for HIV-associated lipodystrophy. The daily dose is 2 mg — a much larger draw than sermorelin or ipamorelin.",
    howItWorks:
      "A stabilized GHRH analog that raises endogenous GH and IGF-1, with a labeled effect on visceral adipose tissue in the indicated population.",
    usedFor: [
      "Reduction of excess abdominal fat in HIV-associated lipodystrophy (approved)",
    ],
    evidence: "approved",
    evidenceNote:
      "FDA-approved as Egrifta. 2 mg subcutaneous once daily. Using it as a general fat-loss peptide is off-label.",
    vialMg: 2,
    waterMl: 1,
    doseMcg: 2000,
    typicalMinMcg: 2000,
    typicalMaxMcg: 2000,
    doseLabel: "Label: 2 mg once daily",
    frequency: "Once daily",
    route: "Subcutaneous abdomen",
    syringeSize: "1 mL U-100 insulin syringe or the kit syringe",
    needle: "27–30G × 8–13 mm (follow the kit)",
    syringeWhy:
      "Two milligrams after a 1 mL reconstitution is a full 100 units if the vial is 2 mg/mL. The branded kit is designed for that. Do not force it into a 30-unit syringe.",
    mixNotes:
      "Brand kits come with their own diluent and syringe. If a compounded 2 mg vial is mixed with 1 mL, the entire vial is one daily dose. If mixed with 2 mL, 2 mg = 100 units of a 1 mg/mL solution.",
    storage: "Follow Egrifta storage. Reconstituted product is typically used immediately, not stored for weeks.",
    safety: [
      "IGF-1 can rise above the reference range — this is monitored in labeled use.",
      "Fluid retention, arthralgia, and glucose changes can occur.",
      "Contraindicated in active malignancy; disruption of GH axis is not casual.",
    ],
    avoid: [
      "Active cancer",
      "Pregnancy",
      "Using leftover reconstituted product days later if the label says single-use",
    ],
  },
  {
    slug: "pt-141",
    name: "PT-141",
    aka: "Bremelanotide, Vyleesi",
    category: "Sexual health",
    summary:
      "A melanocortin receptor agonist approved as Vyleesi for hypoactive sexual desire disorder in premenopausal women. Online “PT-141” vials are not the autoinjector.",
    howItWorks:
      "Works in the brain on melanocortin receptors (mainly MC4R), not as a blood-flow drug like PDE5 inhibitors. That is why nausea and flushing are the usual first-dose experience.",
    usedFor: [
      "HSDD in premenopausal women (Vyleesi, approved)",
      "Off-label sexual-function experiments in men (not the labeled use)",
    ],
    evidence: "approved",
    evidenceNote:
      "Vyleesi label: 1.75 mg subcutaneous via autoinjector, taken as needed at least 45 minutes before sexual activity. Max 1 dose / 24 hours and 8 doses / month.",
    vialMg: 10,
    waterMl: 2,
    doseMcg: 1750,
    typicalMinMcg: 500,
    typicalMaxMcg: 1750,
    doseLabel: "Label: 1.75 mg as needed (Vyleesi)",
    frequency: "As needed — not daily. Label caps exist for a reason.",
    route: "Subcutaneous abdomen or thigh",
    syringeSize: "0.5 mL U-100 insulin syringe (if not using the autoinjector)",
    needle: "31G × 6–8 mm",
    syringeWhy:
      "1.75 mg can be a 30–50 unit draw depending on dilution. A 0.5 mL syringe is the safe default. First-timers sometimes start lower off-label — that is a clinician conversation, not a calculator default.",
    mixNotes:
      "10 mg in 2 mL = 5 mg/mL. 1.75 mg = 35 units. If nausea flattened you at a full dose, do not “take more to push through it.”",
    storage: "Refrigerate mixed research vials. Branded autoinjectors have their own storage card.",
    safety: [
      "Nausea is very common, especially dose one. Some people pre-medicate only under clinician advice.",
      "Transient blood-pressure increases and flushing occur. Check BP if you have cardiovascular disease.",
      "Prolonged or painful erection needs emergency care — rare, not theoretical.",
      "Darkening of gums or skin can happen with melanocortin drugs.",
    ],
    avoid: [
      "Uncontrolled hypertension or known cardiovascular disease unless cleared",
      "Daily “microdosing” copied from forums",
      "Combining with other blood-pressure-raising stimulants on the first try",
    ],
  },
  {
    slug: "melanotan-ii",
    name: "Melanotan II",
    aka: "MT-2",
    category: "Skin & pigment",
    summary:
      "A non-selective melanocortin agonist used for tanning. It is not approved, and the safety story is worse than the tan. Mole changes and nausea are not rare anecdotes.",
    howItWorks:
      "Stimulates melanocortin receptors, increasing melanin and also affecting appetite and sexual function (it is chemically related to PT-141).",
    usedFor: [
      "Tanning without as much UV (unapproved)",
      "Incidental libido effects (unapproved)",
    ],
    evidence: "preclinical",
    evidenceNote:
      "Not approved anywhere as a cosmetic tanning drug. Case reports include changing moles and systemic side effects. A tan is not worth missing a melanoma.",
    vialMg: 10,
    waterMl: 2,
    doseMcg: 250,
    typicalMinMcg: 100,
    typicalMaxMcg: 500,
    doseLabel: "Community start talk is 100–250 mcg — not a safe endorsement",
    frequency: "Community use is often every other day, then less. This is not a label.",
    route: "Subcutaneous",
    syringeSize: "0.3 mL U-100 insulin syringe",
    needle: "31G × 6–8 mm",
    syringeWhy:
      "First doses are 100–250 mcg. That only belongs on a 30-unit syringe.",
    mixNotes:
      "10 mg in 2 mL = 5 mg/mL. 250 mcg = 5 units — already too small. Prefer 4 mL water so 250 mcg = 10 units.",
    storage: "Refrigerate after mixing. Protect from light.",
    safety: [
      "Nausea, facial flushing, and yawning are common after a shot.",
      "New or changing moles need a dermatologist, not another vial.",
      "Blood-pressure and appetite effects overlap with PT-141.",
      "There is no quality control on underground tanning peptides.",
    ],
    avoid: [
      "Personal or family melanoma history",
      "Lots of atypical moles",
      "Anyone who will not get skin checks",
    ],
  },
  {
    slug: "aod-9604",
    name: "AOD-9604",
    aka: "hGH fragment 177–191 analog",
    category: "Metabolic",
    summary:
      "A modified fragment of the C-terminus of growth hormone, studied as a fat-loss drug and later sold as a research peptide. It is not a GLP-1 and it is not GH.",
    howItWorks:
      "Designed to keep some of GH’s lipolytic signaling without the full-length hormone’s growth effects. Human fat-loss results have been mixed and much weaker than incretins.",
    usedFor: [
      "Body-composition experiments (limited evidence)",
      "Sometimes injected near fat pads in clinic marketing — evidence is weak",
    ],
    evidence: "limited-human",
    evidenceNote:
      "Some human studies exist; they did not produce GLP-1-level outcomes. Not FDA-approved for weight loss.",
    vialMg: 5,
    waterMl: 2,
    doseMcg: 300,
    typicalMinMcg: 250,
    typicalMaxMcg: 500,
    doseLabel: "Commonly discussed: 250–500 mcg daily",
    frequency: "Usually once daily, often morning / fasted in community use",
    route: "Subcutaneous",
    syringeSize: "0.3 mL U-100 insulin syringe",
    needle: "31G × 6–8 mm",
    syringeWhy:
      "Microgram-range daily dose. 30-unit syringe, same as BPC-157.",
    mixNotes:
      "5 mg in 2 mL = 2.5 mg/mL. 300 mcg = 12 units. Easy to read on a 0.3 mL barrel.",
    storage: "Refrigerate after reconstitution.",
    safety: [
      "Generally discussed as better tolerated than full GH, but that is not the same as well-studied.",
      "Do not expect tirzepatide results from a fragment peptide.",
    ],
    avoid: ["Replacing an indicated GLP-1 with this because it is “milder”"],
  },
  {
    slug: "semax",
    name: "Semax",
    aka: "ACTH (4–10) analog",
    category: "Cognitive",
    summary:
      "A Russian ACTH-fragment analog used as a nasal peptide for focus and recovery. It is usually not an insulin-syringe drug — if a page only gives you IM math, be suspicious.",
    howItWorks:
      "An ACTH (4–10) analog studied for neurotrophic and cognitive effects. Most legitimate use is intranasal, not subcutaneous.",
    usedFor: [
      "Cognitive / focus protocols (mainly nasal, outside the US regulatory system)",
      "Stroke and optic-nerve research in Russian literature",
    ],
    evidence: "limited-human",
    evidenceNote:
      "Used clinically in Russia; not FDA-approved. Published human data exists but is not at GLP-1 scale. Prefer nasal solutions over random injectable vials.",
    vialMg: 10,
    waterMl: 5,
    doseMcg: 300,
    typicalMinMcg: 200,
    typicalMaxMcg: 600,
    doseLabel: "Nasal talk is often 200–600 mcg per day, split",
    frequency: "1–2× daily when used nasally",
    route: "Intranasal (preferred). Injectable forms are a different, weaker-justified use.",
    syringeSize: "Nasal spray bottle or a 0.3 mL syringe used as a dropper — not a shot",
    needle: "None for nasal use",
    syringeWhy:
      "If you are injecting Semax, stop and ask why. The designed route is the nose. A 1 mL oral syringe or metered spray is the tool, not a 31G needle.",
    mixNotes:
      "For a nasal solution, 10 mg in 5 mL = 2 mg/mL. 300 mcg is 0.15 mL (15 units if you insist on a U-100 as a dropper). Use sterile saline or the specified solvent, not BAC water in your nose unless a pharmacist designed it that way — benzalkonium can irritate mucosa.",
    storage: "Refrigerate solutions. Discard if the spray looks cloudy or the smell changes.",
    safety: [
      "Nasal irritation is the common complaint.",
      "Overstimulating “more is better” use can wreck sleep.",
      "Do not inject a product labeled for nasal research use.",
    ],
    avoid: ["Turning a nasal peptide into a daily IM habit"],
  },
  {
    slug: "nad",
    name: "NAD+",
    aka: "Nicotinamide adenine dinucleotide",
    category: "Cellular",
    summary:
      "Not a peptide — a dinucleotide coenzyme. It is on this list because it is sold next to peptides and people still use insulin syringes for subcutaneous NAD. The volumes are larger and the burn is real.",
    howItWorks:
      "NAD+ is required for redox metabolism and sirtuin-related pathways. Blood and tissue NAD decline with age. Whether subcutaneous NAD meaningfully restores that is still argued; IV clinic protocols are a different exposure.",
    usedFor: [
      "Clinic IV “energy” drips",
      "At-home subcutaneous protocols (limited outcome data)",
    ],
    evidence: "limited-human",
    evidenceNote:
      "NAD biology is real. High-quality trials that justify routine self-injection are not. Oral precursors (NR, NMN) are a different conversation.",
    vialMg: 500,
    waterMl: 5,
    doseMcg: 50000,
    typicalMinMcg: 25000,
    typicalMaxMcg: 100000,
    doseLabel: "SubQ talk is often 25–100 mg; IV clinic doses are higher",
    frequency: "A few times per week in community protocols; IV is clinic-only",
    route: "Subcutaneous (small doses) or intravenous (clinic)",
    syringeSize: "1 mL U-100 insulin syringe, or a 3 mL syringe for larger clinic volumes",
    needle: "29–30G × 8–13 mm for SubQ",
    syringeWhy:
      "50 mg can be 0.5–1 mL depending on concentration. That is a 1 mL syringe, and it often stings. Warming to room temp and injecting slowly helps more than a thinner needle.",
    mixNotes:
      "A 500 mg vial in 5 mL = 100 mg/mL. A 50 mg SubQ dose is 50 units (0.5 mL). If the burn is intense, some pharmacies dilute further — more water, larger volume, less sting.",
    storage: "Protect from light. Refrigerate. NAD solutions can yellow slightly; particles or heavy browning are a discard.",
    safety: [
      "SubQ NAD commonly burns or cramps at the site. Slow injection, rotate sites.",
      "IV NAD can cause chest tightness, flushing, and nausea if run too fast — that belongs in a clinic.",
      "This is not a peptide reconstitution problem hiding in a 5 mg vial. Check the label units twice (mg vs mcg).",
    ],
    avoid: [
      "Home IV",
      "Confusing 50 mcg with 50 mg in the calculator",
    ],
  },
  {
    slug: "liraglutide",
    name: "Liraglutide",
    aka: "Saxenda, Victoza",
    category: "Metabolic",
    summary:
      "A daily GLP-1 agonist. Branded pens are prefilled. The calculator is for compounded vials only.",
    howItWorks:
      "Same GLP-1 family as semaglutide, but shorter-acting, so it is taken every day rather than weekly.",
    usedFor: ["Type 2 diabetes (Victoza)", "Chronic weight management (Saxenda)"],
    evidence: "approved",
    evidenceNote:
      "FDA-approved. Saxenda titration is 0.6 mg daily, stepping up weekly to 3.0 mg.",
    vialMg: 18,
    waterMl: 3,
    doseMcg: 600,
    typicalMinMcg: 600,
    typicalMaxMcg: 3000,
    doseLabel: "0.6 mg start → 3.0 mg daily (Saxenda label)",
    frequency: "Once daily",
    route: "Subcutaneous",
    syringeSize: "0.3 mL or 0.5 mL U-100 insulin syringe",
    needle: "31G × 6–8 mm",
    syringeWhy:
      "Start dose is 0.6 mg. Keep the mix readable — a 30-unit syringe is right at the beginning.",
    mixNotes:
      "Branded pens do not get mixed. An 18 mg vial in 3 mL is 6 mg/mL, so 0.6 mg = 10 units.",
    storage: "Refrigerate reconstituted product. Follow the pharmacy label.",
    safety: [
      "Same GI and thyroid C-cell class warnings as other GLP-1s.",
      "Do not stack with semaglutide or tirzepatide.",
    ],
    avoid: ["MTC / MEN2 history", "Pregnancy", "Another GLP-1 at the same time"],
  },
  {
    slug: "thymosin-alfa-1",
    name: "Thymosin alpha-1",
    aka: "Thymalfasin, Zadaxin, Ta1",
    category: "Repair",
    summary:
      "An immune-modulating thymic peptide. Used as a prescription drug in some countries; not a general US approval for wellness use.",
    howItWorks:
      "A 28-amino-acid fragment of prothymosin alpha studied for T-cell signaling and immune reconstitution.",
    usedFor: ["Immune-support protocols (limited / regional approvals)"],
    evidence: "limited-human",
    evidenceNote:
      "Marketed as Zadaxin in some regions. Not a broad FDA wellness approval.",
    vialMg: 1.6,
    waterMl: 1,
    doseMcg: 1600,
    typicalMinMcg: 1600,
    typicalMaxMcg: 3200,
    doseLabel: "Commonly discussed: 1.6 mg, 2× weekly",
    frequency: "Often twice weekly",
    route: "Subcutaneous",
    syringeSize: "0.3 mL or 0.5 mL U-100 insulin syringe",
    needle: "31G × 6–8 mm",
    syringeWhy:
      "1.6 mg after a 1 mL mix is a full 100 units if the vial is 1.6 mg/mL. Add 2 mL water if you want a smaller unit number on a 0.5 mL syringe (1.6 mg = 50 units).",
    mixNotes:
      "1.6 mg in 1 mL = 1.6 mg/mL, so the whole vial is one 1.6 mg dose (100 units). 1.6 mg in 2 mL = 50 units.",
    storage: "Refrigerate after mixing.",
    safety: [
      "Injection-site irritation is the usual complaint.",
      "This is not a dose the app invented — confirm the vial label.",
    ],
    avoid: ["Using it as a stand-in for indicated infection care"],
  },
];

/** Slugs used on the public site that point at a calculator peptide. */
export const SLUG_ALIASES: Record<string, string> = {
  "bremelanotide": "pt-141",
  "thymosin-beta-4": "tb-500",
  "tb500": "tb-500",
};

export function getPeptide(slug: string) {
  const resolved = SLUG_ALIASES[slug] ?? slug;
  return peptides.find((p) => p.slug === resolved);
}

export function peptidesByCategory() {
  return CATEGORIES.map((category) => ({
    category,
    items: peptides.filter((p) => p.category === category),
  })).filter((group) => group.items.length > 0);
}

export const evidenceCopy: Record<
  Evidence,
  { label: string; tone: "good" | "mid" | "low" }
> = {
  approved: { label: "FDA-approved use exists", tone: "good" },
  "limited-human": { label: "Some human data, not a broad approval", tone: "mid" },
  preclinical: { label: "Mostly animal / anecdotal", tone: "low" },
};
