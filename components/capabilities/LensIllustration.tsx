"use client";

import { useState } from "react";

type Tone = "pos" | "neg" | "mix";
type Filter = "all" | Tone;

type Node = Readonly<{ id: string; x: number; y: number }>;
type Relation = Readonly<{ id: string; a: string; b: string; tone: Tone }>;

// Generic, invented elements. They do not come from the REVEALUE engine,
// from any study or from any real case.
const nodes: readonly Node[] = [
  { id: "A", x: 260, y: 40 },
  { id: "B", x: 430, y: 120 },
  { id: "C", x: 430, y: 270 },
  { id: "D", x: 260, y: 350 },
  { id: "E", x: 90, y: 270 },
  { id: "F", x: 90, y: 120 },
];

const relations: readonly Relation[] = [
  { id: "r1", a: "A", b: "B", tone: "pos" },
  { id: "r2", a: "B", b: "C", tone: "neg" },
  { id: "r3", a: "A", b: "D", tone: "mix" },
  { id: "r4", a: "C", b: "D", tone: "pos" },
  { id: "r5", a: "D", b: "E", tone: "mix" },
  { id: "r6", a: "E", b: "F", tone: "neg" },
  { id: "r7", a: "F", b: "A", tone: "pos" },
  { id: "r8", a: "B", b: "E", tone: "mix" },
];

const toneName: Record<Tone, string> = {
  pos: "si rafforzano",
  neg: "si ostacolano",
  mix: "dipendono o trasferiscono",
};

const toneStyle: Record<Tone, { className: string; dash?: string; width: number }> = {
  pos: { className: "text-revealue-ivory", width: 1.8 },
  neg: { className: "text-revealue-copper", dash: "7 6", width: 1.8 },
  mix: { className: "text-revealue-mineral", dash: "1.5 6", width: 2.4 },
};

const filters: readonly (readonly [Filter, string])[] = [
  ["all", "Tutte"],
  ["pos", "Si rafforzano"],
  ["neg", "Si ostacolano"],
  ["mix", "Dipendono o trasferiscono"],
];

const focusRing =
  "focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-revealue-copper";

export default function LensIllustration() {
  const [filter, setFilter] = useState<Filter>("all");
  const [selected, setSelected] = useState<string | null>(null);

  const byId = new Map(nodes.map((n) => [n.id, n]));
  const visible = relations.filter((r) => filter === "all" || r.tone === filter);
  const involvesSelected = (r: Relation) =>
    selected === null || r.a === selected || r.b === selected;
  const selectedRelations = selected
    ? visible.filter((r) => r.a === selected || r.b === selected)
    : [];

  const toggleNode = (id: string) =>
    setSelected((current) => (current === id ? null : id));

  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <div
          role="group"
          aria-label="Filtra per tipo di relazione"
          className="flex flex-wrap gap-x-6 gap-y-2"
        >
          {filters.map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={filter === id}
              onClick={() => setFilter(id)}
              className={`min-h-11 border-b py-2 text-xs font-medium uppercase tracking-[0.18em] transition-colors motion-reduce:transition-none ${
                filter === id
                  ? "border-revealue-copper text-revealue-ivory"
                  : "border-transparent text-revealue-mineral hover:text-revealue-ivory"
              } ${focusRing}`}
            >
              {label}
            </button>
          ))}
        </div>

        <svg
          viewBox="0 0 520 390"
          role="group"
          aria-label="Illustrazione concettuale: sei elementi generici collegati da relazioni di tre tipi. L’elenco testuale seguente contiene le stesse relazioni."
          className="mt-6 h-auto w-full max-w-[36rem] font-sans"
        >
          {relations.map((r) => {
            const a = byId.get(r.a)!;
            const b = byId.get(r.b)!;
            const s = toneStyle[r.tone];
            const shown = visible.includes(r);
            const emphasised = involvesSelected(r);
            return (
              <line
                key={r.id}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke="currentColor"
                strokeWidth={s.width}
                strokeDasharray={s.dash}
                strokeLinecap="round"
                className={`${s.className} transition-opacity duration-300 motion-reduce:transition-none`}
                opacity={shown ? (emphasised ? 0.95 : 0.22) : 0.06}
              />
            );
          })}
          {nodes.map((n) => {
            const isSelected = selected === n.id;
            return (
              <g
                key={n.id}
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                aria-label={`Elemento ${n.id}`}
                onClick={() => toggleNode(n.id)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    toggleNode(n.id);
                  }
                }}
                className="cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-revealue-copper"
              >
                <circle cx={n.x} cy={n.y} r="26" fill="transparent" />
                <circle
                  cx={n.x}
                  cy={n.y}
                  r="16"
                  className={
                    isSelected
                      ? "fill-revealue-copper stroke-revealue-copper"
                      : "fill-[#080a0b] stroke-revealue-ivory"
                  }
                  strokeWidth="1.5"
                />
                <text
                  x={n.x}
                  y={n.y + 5}
                  textAnchor="middle"
                  className={`text-[15px] font-medium ${
                    isSelected ? "fill-[#080a0b]" : "fill-revealue-ivory"
                  }`}
                >
                  {n.id}
                </text>
              </g>
            );
          })}
        </svg>

        <p className="mt-4 max-w-[34rem] text-sm leading-relaxed text-revealue-mineral">
          Illustrazione concettuale con elementi generici. Non è un output del
          motore, né un caso reale. Seleziona un elemento per evidenziarne le
          relazioni.
        </p>
      </div>

      <div className="lg:col-span-5">
        <ul
          className="space-y-2 text-sm text-revealue-mineral"
          aria-label="Come leggere le linee"
        >
          {(["pos", "neg", "mix"] as const).map((tone) => (
            <li key={tone} className="flex items-center gap-4">
              <svg width="38" height="8" aria-hidden="true">
                <line
                  x1="2"
                  y1="4"
                  x2="36"
                  y2="4"
                  stroke="currentColor"
                  strokeWidth={toneStyle[tone].width}
                  strokeDasharray={toneStyle[tone].dash}
                  strokeLinecap="round"
                  className={toneStyle[tone].className}
                />
              </svg>
              <span className="first-letter:uppercase">{toneName[tone]}</span>
            </li>
          ))}
        </ul>

        <h3 className="mt-12 text-xs font-medium uppercase tracking-[0.22em] text-revealue-copper">
          Le relazioni, in forma testuale
        </h3>
        <ul className="mt-5 border-t border-revealue-mineral/25">
          {visible.map((r) => (
            <li
              key={r.id}
              className={`border-b border-revealue-mineral/15 py-3 text-sm leading-relaxed ${
                involvesSelected(r) ? "text-revealue-ivory" : "text-revealue-mineral/70"
              }`}
            >
              Elemento {r.a} ↔ Elemento {r.b}{" "}
              <span className="text-revealue-mineral">· {toneName[r.tone]}</span>
            </li>
          ))}
        </ul>

        <p
          className="mt-8 min-h-[3.5rem] text-base leading-relaxed text-revealue-ivory/80"
          aria-live="polite"
        >
          {selected
            ? selectedRelations.length > 0
              ? `L’elemento ${selected} ha ${selectedRelations.length} ${
                  selectedRelations.length === 1 ? "relazione" : "relazioni"
                } nella vista corrente.`
              : `L’elemento ${selected} non ha relazioni di questo tipo.`
            : "Nessun elemento selezionato."}
        </p>
      </div>
    </div>
  );
}
