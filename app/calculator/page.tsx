import { DoseCalculator } from "@/components/calculator/DoseCalculator";
import { SyringeGuide } from "@/components/calculator/SyringeGuide";

export default function CalculatorPage({
  searchParams,
}: {
  searchParams?: { peptide?: string };
}) {
  return (
    <main className="shell py-10 md:py-14">
      <header className="max-w-2xl">
        <p className="kicker">Drop-in module</p>
        <h1 className="mt-2 font-serif text-4xl md:text-5xl text-ink text-balance">
          Dosage calculator + syringe guide
        </h1>
        <p className="mt-4 text-muted leading-relaxed">
          Enter the vial, how much bacteriostatic water you added, and the dose.
          This gives concentration, mL to draw, U-100 units, and which insulin
          syringe actually fits. Not medical advice — check the label and a clinician.
        </p>
      </header>

      <div className="mt-8">
        <DoseCalculator initialSlug={searchParams?.peptide} />
      </div>

      <div className="mt-14">
        <SyringeGuide />
      </div>

      <p className="mt-12 text-xs text-muted max-w-2xl leading-relaxed">
        Educational math only. Many peptides here are not FDA-approved for the
        uses people talk about. Branded pens (Ozempic, Wegovy, Mounjaro, Zepbound,
        Vyleesi, Egrifta) are prefilled — do not reconstitute those. Ranges shown
        are labels or commonly discussed protocols, not a prescription.
      </p>
    </main>
  );
}
