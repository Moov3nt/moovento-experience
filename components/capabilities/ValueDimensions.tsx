type Dimension = Readonly<{ id: string; label: string; angle: number }>;
type Tie = Readonly<{
  from: string;
  to: string;
  kind: "complementary" | "contrasting" | "interdependent";
}>;

const dimensions: readonly Dimension[] = [
  { id: "economica", label: "Economica", angle: -90 },
  { id: "operativa", label: "Operativa", angle: -30 },
  { id: "ambientale", label: "Ambientale", angle: 30 },
  { id: "esperienziale", label: "Esperienziale", angle: 90 },
  { id: "reputazionale", label: "Reputazionale", angle: 150 },
  { id: "strategica", label: "Strategica", angle: 210 },
];

// Original conceptual illustration: examples of how effects can be read
// together. They are not results, scores or findings of any analysis.
const ties: readonly Tie[] = [
  { from: "economica", to: "operativa", kind: "complementary" },
  { from: "operativa", to: "ambientale", kind: "contrasting" },
  { from: "ambientale", to: "esperienziale", kind: "interdependent" },
  { from: "esperienziale", to: "reputazionale", kind: "complementary" },
  { from: "reputazionale", to: "strategica", kind: "interdependent" },
  { from: "strategica", to: "economica", kind: "complementary" },
  { from: "economica", to: "ambientale", kind: "contrasting" },
  { from: "operativa", to: "esperienziale", kind: "interdependent" },
];

const CX = 260;
const CY = 215;
const R = 140;

const point = (angle: number, radius = R) => ({
  x: CX + radius * Math.cos((angle * Math.PI) / 180),
  y: CY + radius * Math.sin((angle * Math.PI) / 180),
});

const strokeFor: Record<Tie["kind"], { className: string; dash?: string; width: number }> = {
  complementary: { className: "text-revealue-ivory", width: 1.6 },
  contrasting: { className: "text-revealue-copper", dash: "7 6", width: 1.6 },
  interdependent: { className: "text-revealue-mineral", dash: "1.5 6", width: 2.2 },
};

export const valueTieLegend = [
  {
    kind: "complementary",
    label: "Complementari",
    description: "Effetti che possono rafforzarsi a vicenda.",
  },
  {
    kind: "contrasting",
    label: "Contrastanti",
    description: "Effetti che possono ostacolarsi o richiedere un compromesso.",
  },
  {
    kind: "interdependent",
    label: "Interdipendenti",
    description: "Effetti che cambiano se cambia un’altra dimensione.",
  },
] as const;

export default function ValueDimensions() {
  const byId = new Map(dimensions.map((d) => [d.id, d]));

  return (
    <figure className="m-0">
      <svg
        viewBox="0 0 520 430"
        role="img"
        aria-label="Illustrazione concettuale: sei dimensioni del valore collegate da relazioni complementari, contrastanti e interdipendenti."
        className="h-auto w-full max-w-[34rem] font-sans"
      >
        <circle
          cx={CX}
          cy={CY}
          r={R}
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.14"
          className="text-revealue-mineral"
        />
        {ties.map((tie) => {
          const a = point(byId.get(tie.from)!.angle);
          const b = point(byId.get(tie.to)!.angle);
          const s = strokeFor[tie.kind];
          const qx = (a.x + b.x) / 2 + (CX - (a.x + b.x) / 2) * 0.45;
          const qy = (a.y + b.y) / 2 + (CY - (a.y + b.y) / 2) * 0.45;
          return (
            <path
              key={`${tie.from}-${tie.to}`}
              d={`M${a.x} ${a.y} Q${qx} ${qy} ${b.x} ${b.y}`}
              fill="none"
              stroke="currentColor"
              strokeWidth={s.width}
              strokeDasharray={s.dash}
              strokeLinecap="round"
              className={s.className}
              opacity="0.85"
            />
          );
        })}
        {dimensions.map((d) => {
          const p = point(d.angle);
          const l = point(d.angle, R + 22);
          const anchor =
            Math.abs(Math.cos((d.angle * Math.PI) / 180)) < 0.2
              ? "middle"
              : Math.cos((d.angle * Math.PI) / 180) > 0
                ? "start"
                : "end";
          const dy = Math.sin((d.angle * Math.PI) / 180) > 0.5 ? 14 : Math.sin((d.angle * Math.PI) / 180) < -0.5 ? -4 : 5;
          return (
            <g key={d.id}>
              <circle cx={p.x} cy={p.y} r="6" className="fill-[#080a0b] stroke-revealue-ivory" strokeWidth="1.5" />
              <text
                x={l.x}
                y={l.y + dy}
                textAnchor={anchor}
                className="fill-revealue-ivory text-[17px] font-light tracking-[-0.01em]"
              >
                {d.label}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-4 max-w-[34rem] text-sm leading-relaxed text-revealue-mineral">
        Illustrazione concettuale. Le relazioni mostrate sono esempi di lettura,
        non risultati e non derivano da un’analisi.
      </figcaption>
    </figure>
  );
}
