import { notFound } from "next/navigation";
import { PeptideTabs } from "@/components/peptide/PeptideTabs";
import { SITE_SLUGS, getPeptide } from "@/lib/peptides";

export function generateStaticParams() {
  return SITE_SLUGS.map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const peptide = getPeptide(params.slug);
  if (!peptide) return { title: "Calculator" };
  return {
    title: `${peptide.name} dose calculator`,
    description: `${peptide.name}: dose converter, what it is, how it works, and injection steps.`,
  };
}

export default function PeptideCalculatorPage({
  params,
}: {
  params: { slug: string };
}) {
  const peptide = getPeptide(params.slug);
  if (!peptide) notFound();

  return (
    <main className="shell py-10 md:py-14">
      <p className="kicker">{peptide.category}</p>
      <h1 className="mt-2 font-serif text-4xl md:text-5xl text-ink">
        {peptide.name}
      </h1>
      <p className="mt-3 max-w-2xl text-muted leading-relaxed">
        Calculator first. Then what it is, how it works, the goal, and how to
        inject. Usual ranges — not a prescription.
      </p>

      <PeptideTabs peptide={peptide} />

      <p className="mt-10 text-xs text-muted max-w-2xl leading-relaxed">
        Educational only. Confirm the vial label and a clinician before drawing
        anything. {peptide.evidenceNote}
      </p>
    </main>
  );
}
