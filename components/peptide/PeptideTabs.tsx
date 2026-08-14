"use client";

import { useState } from "react";
import type { Peptide } from "@/lib/peptides";
import {
  injectionSteps,
  isNasal,
  peptideGoal,
  peptideSites,
} from "@/lib/injection";
import { DoseCalculator } from "@/components/calculator/DoseCalculator";
import { mcgToLabel } from "@/lib/utils";

const TABS = [
  { id: "calculator", label: "Calculator" },
  { id: "about", label: "What it is" },
  { id: "works", label: "How it works" },
  { id: "goal", label: "Goal" },
  { id: "inject", label: "How to inject" },
] as const;

type TabId = (typeof TABS)[number]["id"];

export function PeptideTabs({ peptide }: { peptide: Peptide }) {
  const [tab, setTab] = useState<TabId>("calculator");
  const steps = injectionSteps(peptide);

  return (
    <div className="mt-8">
      <div
        className="flex flex-wrap gap-1 rounded-2xl bg-white border border-line p-1"
        role="tablist"
        aria-label={`${peptide.name} sections`}
      >
        {TABS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            className={tab === item.id ? "tab tab-on" : "tab"}
            onClick={() => setTab(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-6" role="tabpanel">
        {tab === "calculator" && (
          <div className="stack-lg">
            <div className="grid gap-4 md:grid-cols-3">
              <Stat
                kicker="Usual dose"
                title={peptide.doseLabel}
                body={`${mcgToLabel(peptide.typicalMinMcg)}–${mcgToLabel(peptide.typicalMaxMcg)}. ${peptide.frequency}.`}
              />
              <Stat
                kicker="Syringe"
                title={peptide.syringeSize}
                body={`${peptide.needle}. ${peptide.syringeWhy}`}
              />
              <Stat
                kicker="Common mix"
                title={`${peptide.vialMg} mg / ${peptide.waterMl} mL`}
                body={peptide.mixNotes}
              />
            </div>
            <DoseCalculator initialSlug={peptide.slug} />
          </div>
        )}

        {tab === "about" && (
          <article className="card p-6 md:p-8 max-w-3xl">
            <p className="kicker">What it is</p>
            <h2 className="mt-2 font-serif text-3xl text-ink">{peptide.name}</h2>
            {peptide.aka && (
              <p className="mt-1 text-sm text-muted">Also called {peptide.aka}.</p>
            )}
            <p className="mt-4 text-ink leading-relaxed">{peptide.summary}</p>
            <p className="mt-4 text-sm text-muted leading-relaxed">
              {peptide.evidenceNote}
            </p>
          </article>
        )}

        {tab === "works" && (
          <article className="card p-6 md:p-8 max-w-3xl">
            <p className="kicker">How it works</p>
            <h2 className="mt-2 font-serif text-3xl text-ink">The mechanism</h2>
            <p className="mt-4 text-ink leading-relaxed">{peptide.howItWorks}</p>
            <ul className="mt-5 space-y-2">
              {peptide.usedFor.map((item) => (
                <li key={item} className="flex gap-2 text-sm text-muted">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                  {item}
                </li>
              ))}
            </ul>
          </article>
        )}

        {tab === "goal" && (
          <article className="card p-6 md:p-8 max-w-3xl">
            <p className="kicker">Goal</p>
            <h2 className="mt-2 font-serif text-3xl text-ink">
              What people use it for
            </h2>
            <p className="mt-4 text-ink leading-relaxed text-lg">
              {peptideGoal(peptide)}
            </p>
            <p className="mt-4 text-sm text-muted leading-relaxed">
              Route: {peptide.route}. Frequency: {peptide.frequency}.
            </p>
          </article>
        )}

        {tab === "inject" && (
          <article className="card p-6 md:p-8 max-w-3xl">
            <p className="kicker">How to inject</p>
            <h2 className="mt-2 font-serif text-3xl text-ink">
              {isNasal(peptide) ? "How to use it" : "Injection steps"}
            </h2>
            <p className="mt-3 text-muted leading-relaxed">{peptideSites(peptide)}</p>
            <ol className="mt-6 space-y-3">
              {steps.map((step, index) => (
                <li key={step} className="flex gap-3">
                  <span className="step-num">{index + 1}</span>
                  <p className="text-ink leading-relaxed pt-0.5">{step}</p>
                </li>
              ))}
            </ol>
            <div className="mt-6 space-y-2">
              {peptide.safety.map((item) => (
                <p key={item} className="note note-warn">
                  {item}
                </p>
              ))}
            </div>
            <p className="mt-4 text-sm text-muted">Storage: {peptide.storage}</p>
          </article>
        )}
      </div>
    </div>
  );
}

function Stat({
  kicker,
  title,
  body,
}: {
  kicker: string;
  title: string;
  body: string;
}) {
  return (
    <article className="card p-5">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal">
        {kicker}
      </p>
      <p className="mt-2 font-serif text-2xl text-ink">{title}</p>
      <p className="mt-2 text-sm text-muted leading-relaxed">{body}</p>
    </article>
  );
}
