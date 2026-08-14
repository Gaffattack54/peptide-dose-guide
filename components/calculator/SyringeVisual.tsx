type Props = {
  units: number;
  capacity: 30 | 50 | 100;
};

export function SyringeVisual({ units, capacity }: Props) {
  const clamped = Math.max(0, Math.min(units, capacity * 1.08));
  const fill = Math.min(clamped / capacity, 1);
  const overflow = units > capacity;

  const marks =
    capacity === 30
      ? [0, 5, 10, 15, 20, 25, 30]
      : capacity === 50
        ? [0, 10, 20, 30, 40, 50]
        : [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100];

  return (
    <div className="syringe-card">
      <div className="flex items-end justify-between gap-3 mb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-800/70">
            U-100 insulin syringe
          </p>
          <p className="mt-1 text-lg font-semibold text-ink">
            Draw to{" "}
            <span className={overflow ? "text-coral" : "text-teal"}>
              {Number.isFinite(units) ? units.toFixed(units < 10 ? 1 : 0) : "—"} units
            </span>
          </p>
        </div>
        <span className="chip">{capacity} unit / {capacity === 100 ? "1" : capacity === 50 ? "0.5" : "0.3"} mL</span>
      </div>

      <div className="relative overflow-x-auto pb-2">
        <svg
          viewBox="0 0 640 160"
          className="w-full min-w-[320px] h-auto"
          role="img"
          aria-label={`${capacity} unit insulin syringe filled to ${units.toFixed(1)} units`}
        >
          <defs>
            <linearGradient id="fluid" x1="0" x2="1">
              <stop offset="0%" stopColor="#7ee0c3" />
              <stop offset="100%" stopColor="#1aa37a" />
            </linearGradient>
            <linearGradient id="glass" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#e7f3ee" stopOpacity="0.4" />
            </linearGradient>
          </defs>

          {/* plunger */}
          <rect x="8" y="62" width="70" height="16" rx="3" fill="#d7c4b0" />
          <rect x="4" y="50" width="14" height="40" rx="3" fill="#c4ad96" />

          {/* barrel */}
          <rect x="78" y="44" width="430" height="52" rx="8" fill="#f7fbf9" stroke="#1a2330" strokeWidth="2.2" />
          <rect
            x="80"
            y="46"
            width={Math.max(8, 410 * fill)}
            height="48"
            rx="6"
            fill="url(#fluid)"
            opacity="0.92"
          />
          <rect x="80" y="46" width="410" height="18" rx="6" fill="url(#glass)" />

          {/* hub + needle */}
          <rect x="508" y="54" width="28" height="32" rx="3" fill="#f28a2e" />
          <rect x="536" y="64" width="18" height="12" rx="2" fill="#e07018" />
          <line x1="554" y1="70" x2="628" y2="70" stroke="#8a93a0" strokeWidth="2.4" />
          <polygon points="628,70 640,66 640,74" fill="#8a93a0" />

          {/* tick marks */}
          {marks.map((mark) => {
            const x = 88 + (mark / capacity) * 394;
            return (
              <g key={mark}>
                <line
                  x1={x}
                  y1="44"
                  x2={x}
                  y2={mark % (capacity === 100 ? 20 : 10) === 0 ? 66 : 58}
                  stroke="#1a2330"
                  strokeWidth="1.4"
                />
                <text
                  x={x}
                  y="118"
                  textAnchor="middle"
                  fontSize="13"
                  fontFamily="ui-sans-serif, system-ui"
                  fill="#1a2330"
                  fontWeight={mark === 0 ? 500 : 600}
                >
                  {mark}
                </text>
              </g>
            );
          })}

          {/* plunger seal */}
          <rect
            x={80 + Math.max(8, 410 * fill) - 8}
            y="46"
            width="10"
            height="48"
            rx="2"
            fill="#2c2118"
            opacity="0.55"
          />
        </svg>
      </div>

      <p className="mt-2 text-sm text-muted">
        On a U-100 syringe, <strong className="text-ink">100 units = 1 mL</strong>.
        {overflow
          ? " This dose does not fit this barrel — switch size or split the shot."
          : ` ${units.toFixed(1)} units is ${(units / 100).toFixed(3)} mL.`}
      </p>
    </div>
  );
}
