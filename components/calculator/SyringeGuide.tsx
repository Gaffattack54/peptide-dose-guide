const sizes = [
  {
    size: "0.3 mL",
    units: "30 units",
    use: "Small draws — BPC-157, ipamorelin, CJC, start-dose semaglutide, MT-2.",
    why: "Hash marks are far enough apart that 5–10 units is actually readable.",
  },
  {
    size: "0.5 mL",
    units: "50 units",
    use: "Mid draws — GHK-Cu, PT-141, some compounded tirzepatide starts.",
    why: "Everyday barrel when 0.3 mL is too short and 1 mL is too coarse.",
  },
  {
    size: "1 mL",
    units: "100 units",
    use: "Larger volumes — TB-500, tesamorelin, NAD+, higher tirzepatide.",
    why: "Don't cram a 60–100 unit draw into a 30-unit syringe.",
  },
];

export function SyringeGuide() {
  return (
    <section className="stack-lg">
      <div>
        <p className="kicker">Syringe guide</p>
        <h2 className="mt-2 font-serif text-3xl text-ink">What to draw with</h2>
        <p className="mt-3 max-w-2xl text-muted leading-relaxed">
          Use a <strong className="text-ink">U-100 insulin syringe</strong> for almost every
          subcutaneous peptide. U-100 means 100 units per milliliter. A 30G or 31G needle,
          6–8 mm long, is the usual sub-q setup. Semax is the exception — that one is nasal.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {sizes.map((item) => (
          <article key={item.size} className="card p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal">
              {item.units}
            </p>
            <h3 className="mt-1 font-serif text-2xl text-ink">{item.size}</h3>
            <p className="mt-3 text-sm text-ink leading-relaxed">{item.use}</p>
            <p className="mt-3 text-sm text-muted leading-relaxed">{item.why}</p>
          </article>
        ))}
      </div>

      <div className="card p-5 md:p-6">
        <h3 className="font-serif text-xl text-ink">Needle, not just barrel</h3>
        <ul className="mt-3 grid gap-2 text-sm text-muted md:grid-cols-2">
          <li className="flex gap-2">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
            <span>
              <strong className="text-ink">Gauge:</strong> 29–31G for sub-q. Higher number =
              thinner needle = less sting.
            </span>
          </li>
          <li className="flex gap-2">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
            <span>
              <strong className="text-ink">Length:</strong> 6–8 mm (about 5/16&quot;) into
              pinched abdominal or thigh fat. You do not need a 1&quot; IM needle for these.
            </span>
          </li>
          <li className="flex gap-2">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
            <span>
              <strong className="text-ink">One syringe, one shot.</strong> Do not recap and
              reuse. Do not share a vial needle between people.
            </span>
          </li>
          <li className="flex gap-2">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
            <span>
              <strong className="text-ink">Orange cap = U-100.</strong> U-40 syringes exist
              for some veterinary insulin and will 2.5× your dose if you mix them up.
            </span>
          </li>
        </ul>
      </div>
    </section>
  );
}
