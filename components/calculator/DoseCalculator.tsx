"use client";

import { useMemo, useState } from "react";
import { peptides } from "@/lib/peptides";
import { calculateDose, doseStatus } from "@/lib/calculator";
import { formatNumber, mcgToLabel } from "@/lib/utils";
import { SyringeVisual } from "./SyringeVisual";

type DoseUnit = "mcg" | "mg";

const CUSTOM = "custom";

export function DoseCalculator({ initialSlug }: { initialSlug?: string }) {
  const starter = peptides.find((p) => p.slug === initialSlug) ?? peptides[3]; // BPC-157
  const [slug, setSlug] = useState(starter.slug);
  const [vialMg, setVialMg] = useState(String(starter.vialMg));
  const [waterMl, setWaterMl] = useState(String(starter.waterMl));
  const [dose, setDose] = useState(
    starter.doseMcg >= 1000
      ? String(starter.doseMcg / 1000)
      : String(starter.doseMcg),
  );
  const [unit, setUnit] = useState<DoseUnit>(
    starter.doseMcg >= 1000 ? "mg" : "mcg",
  );

  const peptide = peptides.find((p) => p.slug === slug);

  function applyPeptide(nextSlug: string) {
    setSlug(nextSlug);
    if (nextSlug === CUSTOM) return;
    const next = peptides.find((p) => p.slug === nextSlug);
    if (!next) return;
    setVialMg(String(next.vialMg));
    setWaterMl(String(next.waterMl));
    const useMg = next.doseMcg >= 1000;
    setUnit(useMg ? "mg" : "mcg");
    setDose(useMg ? String(next.doseMcg / 1000) : String(next.doseMcg));
  }

  const vial = Number(vialMg);
  const water = Number(waterMl);
  const doseValue = Number(dose);
  const doseMcg = unit === "mg" ? doseValue * 1000 : doseValue;

  const result = useMemo(
    () => calculateDose({ vialMg: vial, waterMl: water, doseMcg }),
    [vial, water, doseMcg],
  );

  const status = doseStatus(
    doseMcg,
    peptide?.typicalMinMcg,
    peptide?.typicalMaxMcg,
  );

  const capacity: 30 | 50 | 100 =
    result?.recommendedSyringe === "0.3 mL"
      ? 30
      : result?.recommendedSyringe === "0.5 mL"
        ? 50
        : 100;

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      <form
        className="card p-5 md:p-6 stack"
        onSubmit={(e) => e.preventDefault()}
      >
        <div>
          <label className="label" htmlFor="peptide">
            Peptide
          </label>
          <select
            id="peptide"
            className="field"
            value={slug}
            onChange={(e) => applyPeptide(e.target.value)}
          >
            {peptides.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.name}
              </option>
            ))}
            <option value={CUSTOM}>Custom / not listed</option>
          </select>
          {peptide && (
            <p className="mt-2 text-sm text-muted">
              {peptide.doseLabel}. {peptide.frequency}.
            </p>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="vial">
              Vial amount
            </label>
            <div className="field-wrap">
              <input
                id="vial"
                className="field pr-12"
                inputMode="decimal"
                value={vialMg}
                onChange={(e) => setVialMg(e.target.value)}
              />
              <span className="suffix">mg</span>
            </div>
          </div>
          <div>
            <label className="label" htmlFor="water">
              BAC water added
            </label>
            <div className="field-wrap">
              <input
                id="water"
                className="field pr-12"
                inputMode="decimal"
                value={waterMl}
                onChange={(e) => setWaterMl(e.target.value)}
              />
              <span className="suffix">mL</span>
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between gap-3">
            <label className="label" htmlFor="dose">
              Dose you want
            </label>
            <div className="seg" role="group" aria-label="Dose unit">
              <button
                type="button"
                className={unit === "mcg" ? "seg-on" : "seg-off"}
                onClick={() => {
                  if (unit === "mg" && Number(dose) > 0) {
                    setDose(String(Number(dose) * 1000));
                  }
                  setUnit("mcg");
                }}
              >
                mcg
              </button>
              <button
                type="button"
                className={unit === "mg" ? "seg-on" : "seg-off"}
                onClick={() => {
                  if (unit === "mcg" && Number(dose) > 0) {
                    setDose(String(Number(dose) / 1000));
                  }
                  setUnit("mg");
                }}
              >
                mg
              </button>
            </div>
          </div>
          <input
            id="dose"
            className="field mt-2"
            inputMode="decimal"
            value={dose}
            onChange={(e) => setDose(e.target.value)}
          />
        </div>

        {peptide && status !== "unknown" && (
          <p
            className={
              status === "typical"
                ? "note note-ok"
                : status === "high"
                  ? "note note-bad"
                  : "note note-warn"
            }
          >
            {status === "typical" &&
              `That sits inside the usual range for ${peptide.name} (${mcgToLabel(peptide.typicalMinMcg)}–${mcgToLabel(peptide.typicalMaxMcg)}).`}
            {status === "low" &&
              `Below the usual ${peptide.name} range (${mcgToLabel(peptide.typicalMinMcg)}–${mcgToLabel(peptide.typicalMaxMcg)}). Could be a start dose — or a unit mix-up.`}
            {status === "high" &&
              `Above the usual ${peptide.name} range (${mcgToLabel(peptide.typicalMinMcg)}–${mcgToLabel(peptide.typicalMaxMcg)}). Check mg vs mcg before you draw.`}
          </p>
        )}
      </form>

      <div className="stack">
        {result ? (
          <>
            <div className="grid grid-cols-3 gap-3">
              <Stat
                label="Concentration"
                value={`${formatNumber(result.concentrationMgPerMl)} mg/mL`}
              />
              <Stat
                label="Draw volume"
                value={`${formatNumber(result.volumeMl, 3)} mL`}
              />
              <Stat
                label="Syringe units"
                value={formatNumber(result.units, result.units < 10 ? 1 : 0)}
                accent
              />
            </div>

            <SyringeVisual units={result.units} capacity={capacity} />

            <div className="card p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal">
                Use this syringe
              </p>
              <p className="mt-1 font-serif text-2xl text-ink">
                {result.recommendedSyringe === "split"
                  ? "Split the dose"
                  : `${result.recommendedSyringe} U-100`}
              </p>
              <p className="mt-2 text-sm text-muted leading-relaxed">
                {result.syringeNote}
              </p>
              {peptide && (
                <p className="mt-3 text-sm text-ink leading-relaxed">
                  {peptide.needle === "None for nasal use"
                    ? peptide.syringeWhy
                    : `Needle: ${peptide.needle}. ${peptide.syringeWhy}`}
                </p>
              )}
              {result.warnings.map((warning) => (
                <p key={warning} className="note note-warn mt-3">
                  {warning}
                </p>
              ))}
            </div>

            <details className="card p-5">
              <summary className="cursor-pointer font-medium text-ink">
                Show the math
              </summary>
              <ol className="mt-3 space-y-2 text-sm text-muted leading-relaxed">
                <li>
                  Concentration = {formatNumber(vial)} mg ÷ {formatNumber(water)} mL ={" "}
                  <strong className="text-ink">
                    {formatNumber(result.concentrationMgPerMl)} mg/mL
                  </strong>{" "}
                  ({formatNumber(result.concentrationMcgPerMl, 0)} mcg/mL).
                </li>
                <li>
                  Each unit on a U-100 syringe is 0.01 mL, so{" "}
                  <strong className="text-ink">
                    {formatNumber(result.mcgPerUnit, 1)} mcg per unit
                  </strong>
                  .
                </li>
                <li>
                  Draw = {mcgToLabel(doseMcg)} ÷ {formatNumber(result.concentrationMcgPerMl, 0)}{" "}
                  mcg/mL ={" "}
                  <strong className="text-ink">
                    {formatNumber(result.volumeMl, 3)} mL = {formatNumber(result.units, 1)} units
                  </strong>
                  .
                </li>
              </ol>
            </details>
          </>
        ) : (
          <div className="card p-6 text-muted">
            Enter a vial size, water volume, and dose greater than zero.
          </div>
        )}
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div className={`card p-4 ${accent ? "card-accent" : ""}`}>
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
        {label}
      </p>
      <p className="mt-1 text-lg font-semibold text-ink">{value}</p>
    </div>
  );
}
