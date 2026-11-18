import { research } from "../content.js";
import { Line, Reveal, Script } from "../components/ui.jsx";
import { Cherry, Floaty, Heart, Kicker, Scallop, Sparkle } from "../components/decor.jsx";

/* Animated line-art of the CDOR loop: claim -> evidence -> obstruction -> refine, ending in a verdict */
const HEX = [
  "55 48 89 e5 48 83 ec 20 89 7d ec 48 89 75 e0",
  "e8 a1 fe ff ff 85 c0 74 0c 48 8b 45 e0 48 8b",
  "00 48 89 c7 e8 3a fd ff ff 8b 45 fc c9 c3 90",
  "41 57 41 56 49 89 d7 41 55 41 54 55 53 48 83",
  "ff 15 d2 2f 00 00 48 85 c0 0f 84 9b 00 00 00",
  "8b 55 ec 89 d6 bf 00 06 40 00 b8 00 00 00 00",
  "c7 45 fc 00 00 00 00 eb 1d 8b 45 fc 48 98 48",
  "0f b6 04 02 3c 2f 75 07 83 45 f8 01 eb 01 90",
];

function CdorVisual() {
  const nodes = [
    { x: 200, y: 82, label: "claim" },
    { x: 308, y: 190, label: "evidence" },
    { x: 200, y: 298, label: "obstacle" },
    { x: 92, y: 190, label: "refine" },
  ];
  const verdicts = [
    { x: 22, label: "supported", fill: "#c1121f", text: "#fff8f1" },
    { x: 146, label: "contradicted", fill: "#5a0f1e", text: "#f8d7da" },
    { x: 270, label: "inconclusive", fill: "#fff8f1", text: "#5a0f1e", stroke: "#c1121f" },
  ];
  return (
    <Reveal delay={0.15} className="mt-10">
      <div className="relative overflow-hidden rounded-[36px] bg-gradient-to-br from-cream via-blush-soft to-blush p-3 shadow-[0_30px_60px_-40px_rgba(90,15,30,0.6)]">
        <svg viewBox="0 0 400 420" className="h-auto w-full" role="img" aria-label="Diagram of the CDOR loop: an LLM claim about a binary is checked against evidence, obstacles are refined, and the result is a verdict">
          <defs>
            <radialGradient id="cdorGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fff4de" stopOpacity="1" />
              <stop offset="100%" stopColor="#f8d7da" stopOpacity="0" />
            </radialGradient>
            <marker id="cdorArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0 0 L10 5 L0 10 z" fill="#c1121f" />
            </marker>
          </defs>

          {/* drifting machine code */}
          <g fontFamily="ui-monospace, Menlo, monospace" fontSize="10" fill="#c1121f" opacity="0.13">
            <animateTransform attributeName="transform" type="translate" from="0 0" to="0 -224" dur="22s" repeatCount="indefinite" />
            {[...HEX, ...HEX, ...HEX].map((line, k) => (
              <text key={k} x="14" y={24 + k * 28}>{line}</text>
            ))}
          </g>

          {/* the loop */}
          <circle cx="200" cy="190" r="108" fill="none" stroke="#c1121f" strokeOpacity="0.35" strokeWidth="1.2" strokeDasharray="3 6" />
          <path d="M235 88 A108 108 0 0 1 300 150" fill="none" stroke="#c1121f" strokeWidth="1.4" markerEnd="url(#cdorArrow)" />
          <path d="M300 230 A108 108 0 0 1 238 292" fill="none" stroke="#c1121f" strokeWidth="1.4" markerEnd="url(#cdorArrow)" />
          <path d="M162 292 A108 108 0 0 1 100 230" fill="none" stroke="#c1121f" strokeWidth="1.4" markerEnd="url(#cdorArrow)" />
          <path d="M100 150 Q 200 120 275 178" fill="none" stroke="#5a0f1e" strokeOpacity="0.5" strokeWidth="1" strokeDasharray="2 4" markerEnd="url(#cdorArrow)" />

          {/* travelling light */}
          <circle r="16" fill="url(#cdorGlow)">
            <animateMotion dur="7s" repeatCount="indefinite" path="M200,82 A108,108 0 1,1 199.9,82" />
          </circle>
          <circle r="3.5" fill="#c1121f">
            <animateMotion dur="7s" repeatCount="indefinite" path="M200,82 A108,108 0 1,1 199.9,82" />
          </circle>

          {/* binary chip */}
          <g>
            {[0, 1, 2, 3].map((k) => (
              <g key={k} stroke="#5a0f1e" strokeWidth="1.4">
                <line x1={176 + k * 16} y1="152" x2={176 + k * 16} y2="160" />
                <line x1={176 + k * 16} y1="220" x2={176 + k * 16} y2="228" />
                <line x1="162" y1={166 + k * 16} x2="170" y2={166 + k * 16} />
                <line x1="230" y1={166 + k * 16} x2="238" y2={166 + k * 16} />
              </g>
            ))}
            <rect x="170" y="160" width="60" height="60" rx="10" fill="#5a0f1e" />
            <rect x="176" y="166" width="48" height="48" rx="6" fill="none" stroke="#f8d7da" strokeOpacity="0.5" />
            <text x="200" y="187" textAnchor="middle" fontFamily="Jost, sans-serif" fontSize="8" letterSpacing="2" fill="#f8d7da">BINARY</text>
            <text x="200" y="203" textAnchor="middle" fontFamily="ui-monospace, Menlo, monospace" fontSize="9" fill="#fff8f1">0x4006</text>
          </g>

          {/* nodes */}
          {nodes.map((n, k) => (
            <g key={n.label}>
              <circle cx={n.x} cy={n.y} r="30" fill="#fff8f1" stroke="#c1121f" strokeWidth="1.2">
                <animate attributeName="r" values="30;32;30" dur="3.5s" begin={`${k * 0.9}s`} repeatCount="indefinite" />
              </circle>
              <text x={n.x} y={n.y + 5} textAnchor="middle" fontFamily="'Cormorant Garamond', serif" fontStyle="italic" fontSize="15" fill="#5a0f1e">{n.label}</text>
            </g>
          ))}
          <path d="M226 64 l3 -7 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 z" fill="#c1121f" opacity="0.8" />

          {/* verdict */}
          <path d="M200 328 L200 352" stroke="#c1121f" strokeWidth="1.2" markerEnd="url(#cdorArrow)" />
          {verdicts.map((v) => (
            <g key={v.label}>
              <rect x={v.x} y="362" width="108" height="30" rx="15" fill={v.fill} stroke={v.stroke || "none"} />
              <text x={v.x + 54} y="381" textAnchor="middle" fontFamily="Jost, sans-serif" fontSize="9.5" letterSpacing="1.5" fill={v.text}>{v.label.toUpperCase()}</text>
            </g>
          ))}
        </svg>
      </div>
      <p className="mt-3 text-center font-script text-3xl text-cherry">how CDOR thinks</p>
    </Reveal>
  );
}

function Feature({ r }) {
  return (
    <article className="relative grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="relative lg:col-span-5">
        <span className="outline-text pointer-events-none absolute -left-2 -top-24 select-none font-display text-[40vw] italic leading-none text-cherry/15 lg:-top-32 lg:text-[16vw]" aria-hidden="true">
          01
        </span>
        <Reveal className="relative">
          <span className="eyebrow inline-block rounded-full bg-cherry px-4 py-2 text-ivory">{r.kind} · {r.year}</span>
          <h3 className="mt-6 flex items-baseline gap-4 font-serif text-[clamp(2.8rem,5vw,4.2rem)] font-medium leading-none tracking-[0.12em] text-ink">
            <span className="h-px w-10 shrink-0 translate-y-[-0.3em] bg-cherry/60" />
            {r.title}
          </h3>
          <p className="mt-3 font-serif text-2xl italic leading-snug text-cherry md:text-[1.7rem]">{r.fullName}</p>

          {/* McGill badge */}
          <div className="mt-10 flex items-center gap-5 rounded-[28px] border border-cherry/15 bg-cream/80 p-5 shadow-[0_20px_40px_-30px_rgba(90,15,30,0.5)]">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-blush-soft">
              <img src={r.logo} alt="McGill University logo" className="h-10 w-10 object-contain" />
            </span>
            <span>
              <span className="block font-display text-xl text-ink">{r.institution}</span>
              <span className="mt-1 block font-serif text-lg italic text-burgundy">{r.supervisor}</span>
            </span>
          </div>
          <CdorVisual />
        </Reveal>
      </div>
      <div className="relative lg:col-span-6 lg:col-start-7 lg:pt-16">
        <Reveal delay={0.1}>
          <div className="relative rounded-[40px] rounded-tl-none bg-blush-soft px-8 py-9 md:px-11 md:py-11">
            <Sparkle className="animate-twinkle absolute -right-3 -top-3 h-7 w-7 text-cherry" />
            <p className="font-script text-4xl text-cherry">the idea</p>
            <p className="mt-2 font-serif text-xl leading-relaxed text-ink/85 md:text-[1.35rem]">{r.description}</p>
          </div>
        </Reveal>
      </div>
    </article>
  );
}

export default function Research() {
  return (
    <section id="work" className="relative bg-ivory pb-24 pt-32 md:pb-36 md:pt-44">
      <Scallop color="var(--color-ivory)" />
      <Floaty className="right-[8%] top-[6%] w-16" duration={9}><Cherry className="w-full" /></Floaty>
      <Floaty className="left-[45%] top-[22%] w-5 text-cherry" duration={6}><Sparkle className="w-full" /></Floaty>
      <Floaty className="bottom-[10%] left-[6%] w-5 text-pink" duration={7}><Heart className="w-full" /></Floaty>

      <div className="container-x">
        <header className="relative">
          <Reveal>
            <Kicker n="03" text="the lab" />
          </Reveal>
          <h2 className="mt-4 font-display text-[clamp(3.6rem,13vw,12rem)] uppercase leading-[0.82] tracking-[-0.04em] text-ink">
            <Line>Research</Line>
          </h2>
          <div className="-mt-3 flex flex-wrap items-end justify-between gap-6 md:-mt-10 md:pl-[24vw]">
            <Script delay={0.3} className="text-[clamp(3rem,8vw,7rem)] leading-none text-cherry">&amp; curiosity</Script>
          </div>
        </header>

        <div className="mt-32 space-y-40 md:mt-44 md:space-y-52">
          {research.map((r, i) => (
            <Feature key={r.title} r={r} />
          ))}
        </div>
      </div>
    </section>
  );
}
