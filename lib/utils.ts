export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function formatNumber(value: number, digits = 2) {
  if (!Number.isFinite(value)) return "—";
  if (value === 0) return "0";
  if (value >= 100) return value.toFixed(0);
  if (value >= 10) return value.toFixed(Math.min(digits, 1));
  if (value >= 1) return value.toFixed(digits);
  if (value >= 0.1) return value.toFixed(2);
  return value.toFixed(3);
}

export function mcgToLabel(mcg: number) {
  if (mcg >= 1000) {
    const mg = mcg / 1000;
    return `${formatNumber(mg, 2)} mg`;
  }
  return `${formatNumber(mcg, 0)} mcg`;
}
