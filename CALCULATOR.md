# Calculator + syringe module

This is the piece to drop into the site Claude is building. It is not the full marketing/education site.

## What it does

- Reconstitution math: vial mg + BAC water mL + desired dose → concentration, mL, **U-100 syringe units**
- Visual insulin syringe that fills to the draw
- Recommends **0.3 / 0.5 / 1 mL** barrel
- Per-peptide needle + why
- Warns if the dose is outside the usual range, or if the draw is too small / too big to read
- Syringe education block (U-100 vs U-40, gauge, length)

## Files Claude should keep

```
lib/calculator.ts          # pure math — unit-test this
lib/peptides.ts            # presets (vial, water, typical dose, syringe notes)
lib/utils.ts
components/calculator/DoseCalculator.tsx
components/calculator/SyringeVisual.tsx
components/calculator/SyringeGuide.tsx
app/calculator/page.tsx    # or re-export the two components on any route
app/globals.css            # .card / .field / .note / syringe styles
```

## Wire-up

```tsx
import { DoseCalculator } from "@/components/calculator/DoseCalculator";
import { SyringeGuide } from "@/components/calculator/SyringeGuide";

<DoseCalculator initialSlug="bpc-157" />
<SyringeGuide />
```

Deep link: `/calculator?peptide=tirzepatide`

## Math (U-100)

```
mg/mL     = vial_mg / water_ml
mcg/mL    = mg/mL × 1000
volume_ml = dose_mcg / mcg/mL
units     = volume_ml × 100
```

## Run just this feature

```
cd C:\Users\admin\peptide-guide
npm run dev
```

Open `http://localhost:3000/calculator`
