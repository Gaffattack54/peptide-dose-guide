import { calculateDose } from "./calculator.ts";

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

// BPC-157: 5 mg in 2 mL, 250 mcg → 10 units
const bpc = calculateDose({ vialMg: 5, waterMl: 2, doseMcg: 250 });
assert(bpc, "bpc should calculate");
assert(Math.abs(bpc.concentrationMgPerMl - 2.5) < 1e-9, "2.5 mg/mL");
assert(Math.abs(bpc.units - 10) < 1e-9, "10 units");
assert(bpc.recommendedSyringe === "0.3 mL", "0.3 mL syringe");

// TB-500: 10 mg in 2 mL, 2 mg → 40 units
const tb = calculateDose({ vialMg: 10, waterMl: 2, doseMcg: 2000 });
assert(Math.abs(tb.units - 40) < 1e-9, "40 units");
assert(tb.recommendedSyringe === "0.5 mL", "0.5 mL syringe");

// Tesamorelin-style: 2 mg in 1 mL, 2 mg → 100 units
const tesa = calculateDose({ vialMg: 2, waterMl: 1, doseMcg: 2000 });
assert(Math.abs(tesa.units - 100) < 1e-9, "100 units");
assert(tesa.recommendedSyringe === "1 mL", "1 mL syringe");

// Over 1 mL
const big = calculateDose({ vialMg: 10, waterMl: 5, doseMcg: 12000 });
assert(big.units > 100, "over 100 units");
assert(big.recommendedSyringe === "split", "split");

assert(calculateDose({ vialMg: 0, waterMl: 2, doseMcg: 250 }) === null, "reject zero");

console.log("calculator tests passed");
