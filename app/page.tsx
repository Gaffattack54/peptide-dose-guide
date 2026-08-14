import Link from "next/link";
import { SITE_SLUGS, getPeptide } from "@/lib/peptides";
import { mcgToLabel } from "@/lib/utils";

export default function Home() {
  const items = [];
  for (const slug of SITE_SLUGS) {
    const peptide = getPeptide(slug);
    if (peptide) items.push({ slug, peptide });
  }

  return (
    <main className="shell py-10 md:py-14">
      <header className="max-w-2xl">
        <p className="kicker">Dose converter</p>
        <h1 className="mt-2 font-serif text-4xl md:text-5xl text-ink text-balance">
          Pick a peptide. Get the syringe math.
        </h1>
        <p className="mt-4 text-muted leading-relaxed">
          Each page converts vial mg + water into U-100 units and shows the
          usual dose range for that compound. Not medical advice.
        </p>
      </header>

      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(({ slug, peptide }) => (
          <li key={slug}>
            <Link href={`/peptides/${slug}`} className="card block p-5 h-full hover:border-teal">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal">
                {peptide.category}
              </p>
              <h2 className="mt-1 font-serif text-2xl text-ink">{peptide.name}</h2>
              <p className="mt-2 text-sm text-ink">{peptide.doseLabel}</p>
              <p className="mt-2 text-sm text-muted">
                {mcgToLabel(peptide.typicalMinMcg)}–{mcgToLabel(peptide.typicalMaxMcg)} ·{" "}
                {peptide.syringeSize}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
