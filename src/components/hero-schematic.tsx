/**
 * Hero figure: a section drawing of a building drain line, from the roof vent
 * down through the house trap to the city main.
 *
 * It replaces the stock-looking van photo with something only this trade could
 * put on a page. The annotations are the actual vocabulary a managing agent
 * hears on a service call, so the drawing does double duty as a credential.
 *
 * Everything is inline SVG on a blueprint grid: no image request, no layout
 * shift, and the LCP element stays the headline text.
 */

/**
 * Centreline of the run. Every pipe is drawn twice from this one path — once
 * thick in ink for the casing, once slightly thinner in paper for the bore —
 * which yields true two-wall pipe through the bends without hand-offsetting a
 * second outline.
 */
const RUN_PATH =
  "M160 32 V284 Q160 300 176 300 H206 Q222 300 222 316 V328 Q222 344 238 344 H252 Q268 344 268 328 V316 Q268 300 284 300 H572";

const RISER_PATH = "M360 300 V214";

const GRADE_Y = 210;

/** Soil hatch below grade, broken around the depth dimension at x≈44. */
const HATCH_X = Array.from({ length: 26 }, (_, i) => 16 + i * 24).filter(
  (x) => x < 30 || x > 58,
);

/** Windows. The left bay skips the middle row to leave room for the stack label. */
const WINDOWS = [
  ...[204, 236, 268].flatMap((x) => [62, 117, 172].map((y) => ({ x, y }))),
  ...[88, 116].flatMap((x) => [62, 172].map((y) => ({ x, y }))),
];

export function HeroSchematic({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 640 440"
      className={className}
      role="img"
      aria-label="Section drawing of a New York City building's drain line: a four-inch soil stack runs from the roof vent down through the building, turns below grade into a cast iron lateral, passes through a house trap with an at-grade cleanout, and connects to the city main in the street."
    >
      {/* --- Above grade ------------------------------------------------- */}
      <g className="fill-none stroke-ink-900/55" strokeWidth={1.25}>
        <rect x={76} y={44} width={244} height={166} />
        <line x1={76} y1={100} x2={320} y2={100} />
        <line x1={76} y1={155} x2={320} y2={155} />
      </g>

      <g className="fill-none stroke-ink-900/30" strokeWidth={1}>
        {WINDOWS.map(({ x, y }) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={16} height={20} />
        ))}
      </g>

      {/* --- Grade line and soil ---------------------------------------- */}
      <line
        x1={12}
        y1={GRADE_Y}
        x2={628}
        y2={GRADE_Y}
        className="stroke-ink-900/70"
        strokeWidth={1.75}
      />
      <g className="stroke-ink-900/25" strokeWidth={1}>
        {HATCH_X.map((x) => (
          <line key={x} x1={x} y1={GRADE_Y + 1} x2={x - 7} y2={GRADE_Y + 9} />
        ))}
      </g>

      {/* --- Depth dimension -------------------------------------------- */}
      {/* The annotation layer is dropped on phones: the drawing scales with
          the column, and below ~sm the labels land around 7px, which is not
          fine print so much as grit. The linework still reads, and the SVG's
          aria-label carries the full description regardless. */}
      <g className="stroke-ink-900/45 max-sm:hidden" strokeWidth={1}>
        <line x1={44} y1={GRADE_Y} x2={44} y2={300} />
        <line x1={36} y1={GRADE_Y} x2={52} y2={GRADE_Y} />
        <line x1={36} y1={300} x2={52} y2={300} />
        <line x1={52} y1={300} x2={168} y2={300} strokeDasharray="3 4" />
      </g>

      {/* --- The run ----------------------------------------------------- */}
      {/* Vent cap, drawn before the pipe so the stack seats into it. */}
      <rect
        x={149}
        y={24}
        width={22}
        height={8}
        className="fill-paper stroke-ink-900/70"
        strokeWidth={1.25}
      />

      <g fill="none" strokeLinecap="butt">
        <path d={RUN_PATH} className="stroke-ink-900/80" strokeWidth={14} />
        <path d={RUN_PATH} className="stroke-paper" strokeWidth={12} />
        <path d={RISER_PATH} className="stroke-ink-900/80" strokeWidth={12} />
        <path d={RISER_PATH} className="stroke-paper" strokeWidth={10} />

        {/* Camera pass. A short dash travelling the bore, normalised with
            pathLength so the dash array is scale-independent. The trail runs
            the same animation on a delay, which at constant speed is what puts
            it behind the head rather than ahead of it. */}
        <path
          d={RUN_PATH}
          pathLength={1000}
          strokeDasharray="70 930"
          strokeLinecap="round"
          className="pipe-trace pipe-trace-trail stroke-oxide-300"
          strokeWidth={9}
        />
        <path
          d={RUN_PATH}
          pathLength={1000}
          strokeDasharray="24 976"
          strokeLinecap="round"
          className="pipe-trace stroke-oxide-600"
          strokeWidth={9}
        />
      </g>

      {/* Cleanout cap, straddling grade. */}
      <rect
        x={351}
        y={205}
        width={18}
        height={10}
        className="fill-paper stroke-ink-900/70"
        strokeWidth={1.25}
      />

      {/* Stationing along the lateral. */}
      <g className="stroke-ink-900/25" strokeWidth={1}>
        {Array.from({ length: 10 }, (_, i) => 300 + i * 26).map((x) => (
          <line key={x} x1={x} y1={311} x2={x} y2={316} />
        ))}
      </g>

      {/* City main, in cross-section: the street line runs into the page. */}
      <circle
        cx={598}
        cy={300}
        r={26}
        className="fill-paper stroke-ink-900/80"
        strokeWidth={1.5}
      />
      <circle
        cx={598}
        cy={300}
        r={20}
        className="fill-none stroke-ink-900/80"
        strokeWidth={1.5}
      />

      {/* --- Leaders and annotations ------------------------------------ */}
      <g className="fill-none stroke-ink-900/35 max-sm:hidden" strokeWidth={1}>
        <line x1={360} y1={250} x2={404} y2={250} />
        <line x1={598} y1={272} x2={570} y2={244} />
        <line x1={460} y1={308} x2={460} y2={372} />
        <line x1={245} y1={352} x2={245} y2={396} />
      </g>

      <g
        className="fill-ink-600 font-mono max-sm:hidden"
        fontSize={13}
        letterSpacing="0.08em"
      >
        <text x={148} y={128} textAnchor="end">
          STACK
        </text>
        <text x={332} y={202}>
          GRADE
        </text>
        <text x={410} y={255}>
          CLEANOUT
        </text>
        <text x={566} y={240} textAnchor="end">
          CITY MAIN
        </text>
        <text x={460} y={390} textAnchor="middle">
          {'4" CAST IRON LATERAL'}
        </text>
        <text x={245} y={414} textAnchor="middle">
          HOUSE TRAP
        </text>
        <text
          x={30}
          y={255}
          textAnchor="middle"
          transform="rotate(-90 30 255)"
        >
          {`8'-6"`}
        </text>
      </g>

      {/* --- Title block ------------------------------------------------- */}
      <g className="max-sm:hidden">
        <rect
          x={420}
          y={46}
          width={192}
          height={54}
          className="fill-paper stroke-ink-900/45"
          strokeWidth={1}
        />
        <g
          className="fill-ink-600 font-mono"
          fontSize={13}
          letterSpacing="0.08em"
        >
          <text x={433} y={70}>
            SECTION — LATERAL
          </text>
          <text x={433} y={89}>
            SCALE: NTS · S-01
          </text>
        </g>
      </g>
    </svg>
  );
}
