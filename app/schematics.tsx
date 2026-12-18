type Station = {
  kicker: string;
  label: string;
  note: string;
  side: "above" | "below";
};

type Plate = {
  fig: string;
  caption: string;
  legend?: string;
  accent: number;
  stations: Station[];
};

const PLATES: Record<string, Plate> = {
  HALF_DOLLAR: {
    fig: "01",
    caption: "Fig. 01 — Teardown, quote, demo, then the widget",
    legend: "BEFORE COMMITMENT",
    accent: 2,
    stations: [
      { kicker: "01", label: "Teardown", note: "With the owner", side: "above" },
      { kicker: "02", label: "Fixed quote", note: "Scope in writing", side: "below" },
      { kicker: "03", label: "Local demo", note: "Their material", side: "above" },
      { kicker: "04", label: "Voice widget", note: "Retell AI", side: "below" },
    ],
  },
  SCORM_PIPELINE: {
    fig: "02",
    caption: "Fig. 02 — LEAi to Skilljar, with a worker in the middle",
    legend: "GITHUB ACTIONS",
    accent: 1,
    stations: [
      { kicker: "01", label: "LEAi export", note: "The course packet", side: "above" },
      { kicker: "02", label: "Playwright", note: "Python worker", side: "below" },
      { kicker: "03", label: "Google Drive", note: "Holds the export", side: "above" },
      { kicker: "04", label: "Skilljar", note: "Learning platform", side: "below" },
    ],
  },
  DYNAMIC_CONTRIBUTOR: {
    fig: "03",
    caption: "Fig. 03 — The page reads a record, not a hand edit",
    legend: "NO HTML EDIT",
    accent: 1,
    stations: [
      { kicker: "01", label: "Product ask", note: "A new author", side: "above" },
      { kicker: "02", label: "Rails Admin", note: "Blaze on the UI", side: "below" },
      { kicker: "03", label: "Contributor", note: "PostgreSQL", side: "above" },
      { kicker: "04", label: "Public page", note: "Reads the record", side: "below" },
    ],
  },
  CSA_TRAINING: {
    fig: "04",
    caption: "Fig. 04 — One path, repeated across the modules",
    legend: "RAILS UNDERNEATH",
    accent: 1,
    stations: [
      { kicker: "01", label: "LEAi & Canva", note: "The lesson", side: "above" },
      { kicker: "02", label: "WellSaid", note: "The voice", side: "below" },
      { kicker: "03", label: "Vimeo", note: "The picture", side: "above" },
      { kicker: "04", label: "Module", note: "CCSK · CCZT", side: "below" },
    ],
  },
  OFF_GRID_MED: {
    fig: "05",
    caption: "Fig. 05 — Drive, device, then the next device",
    legend: "NO NETWORK",
    accent: 2,
    stations: [
      { kicker: "01", label: "Encrypted drive", note: "Physical copy", side: "above" },
      { kicker: "02", label: "Android", note: "On the device", side: "below" },
      { kicker: "03", label: "Peer device", note: "Passes it on", side: "above" },
    ],
  },
  BOGARDT_PLATFORM: {
    fig: "06",
    caption: "Fig. 06 — Public catalog, private admin",
    legend: "VERCEL",
    accent: 3,
    stations: [
      { kicker: "01", label: "Catalog", note: "Shows, music, press", side: "above" },
      { kicker: "02", label: "Next.js", note: "Server components", side: "below" },
      { kicker: "03", label: "Public site", note: "The front door", side: "above" },
      { kicker: "04", label: "Member admin", note: "G-Suite access", side: "below" },
    ],
  },
};

function Crops({ w, h }: { w: number; h: number }) {
  const inset = 12;
  const len = 16;
  const d = [
    `M ${inset} ${inset + len} V ${inset} H ${inset + len}`,
    `M ${w - inset} ${inset + len} V ${inset} H ${w - inset - len}`,
    `M ${inset} ${h - inset - len} V ${h - inset} H ${inset + len}`,
    `M ${w - inset} ${h - inset - len} V ${h - inset} H ${w - inset - len}`,
  ];
  return (
    <g className="stroke-faint" fill="none" strokeWidth="1">
      {d.map((path) => (
        <path key={path} d={path} />
      ))}
    </g>
  );
}

function dotClass(accent: boolean, surface: "paper" | "sand") {
  if (accent) return "fill-ochre stroke-ochre";
  return surface === "sand" ? "fill-sand stroke-sage" : "fill-paper stroke-sage";
}

function HorizontalPlate({
  plate,
  surface,
}: {
  plate: Plate;
  surface: "paper" | "sand";
}) {
  const w = 860;
  const h = 248;
  const spineY = 124;
  const n = plate.stations.length;
  const left = 108;
  const right = w - 108;
  const step = n === 1 ? 0 : (right - left) / (n - 1);

  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" className="block h-auto w-full text-ink">
      <title>{plate.caption}</title>
      <Crops w={w} h={h} />
      <line
        x1="48"
        y1={spineY}
        x2={w - 46}
        y2={spineY}
        className="stroke-ink"
        strokeWidth="1"
      />
      <path
        d={`M ${w - 54} ${spineY - 4} L ${w - 46} ${spineY} L ${w - 54} ${spineY + 4}`}
        fill="none"
        className="stroke-ink"
        strokeWidth="1"
      />
      {plate.stations.map((station, i) => {
        const x = left + step * i;
        const above = station.side === "above";
        const accent = i === plate.accent;
        return (
          <g key={station.kicker}>
            <line
              x1={x}
              y1={above ? spineY - 16 : spineY}
              x2={x}
              y2={above ? spineY : spineY + 16}
              className={accent ? "stroke-ochre" : "stroke-sage"}
              strokeWidth="1"
            />
            <circle
              cx={x}
              cy={spineY}
              r="4.5"
              className={dotClass(accent, surface)}
              strokeWidth="1.25"
            />
            <text
              x={x}
              y={above ? spineY - 78 : spineY + 42}
              textAnchor="middle"
              fontSize="12"
              className="fill-sage font-mono"
            >
              {station.kicker}
            </text>
            <text
              x={x}
              y={above ? spineY - 54 : spineY + 66}
              textAnchor="middle"
              fontSize="22"
              className="fill-ink font-display"
            >
              {station.label}
            </text>
            <text
              x={x}
              y={above ? spineY - 32 : spineY + 88}
              textAnchor="middle"
              fontSize="13"
              className="fill-muted font-sans"
            >
              {station.note}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function VerticalPlate({
  plate,
  surface,
}: {
  plate: Plate;
  surface: "paper" | "sand";
}) {
  const w = 400;
  const gap = 104;
  const top = 42;
  const h = top + (plate.stations.length - 1) * gap + 64;
  const spineX = 46;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" className="block h-auto w-full text-ink">
      <title>{plate.caption}</title>
      <Crops w={w} h={h} />
      <line
        x1={spineX}
        y1="28"
        x2={spineX}
        y2={h - 28}
        className="stroke-ink"
        strokeWidth="1"
      />
      <path
        d={`M ${spineX - 4} ${h - 36} L ${spineX} ${h - 28} L ${spineX + 4} ${h - 36}`}
        fill="none"
        className="stroke-ink"
        strokeWidth="1"
      />
      {plate.stations.map((station, i) => {
        const y = top + i * gap;
        const accent = i === plate.accent;
        return (
          <g key={station.kicker}>
            <circle
              cx={spineX}
              cy={y}
              r="4.5"
              className={dotClass(accent, surface)}
              strokeWidth="1.25"
            />
            <text x="72" y={y - 14} fontSize="12" className="fill-sage font-mono">
              {station.kicker}
            </text>
            <text x="72" y={y + 10} fontSize="22" className="fill-ink font-display">
              {station.label}
            </text>
            <text x="72" y={y + 32} fontSize="14" className="fill-muted font-sans">
              {station.note}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function ProjectSchematic({
  id,
  surface = "paper",
}: {
  id: string;
  surface?: "paper" | "sand";
}) {
  const plate = PLATES[id];
  if (!plate) return null;

  return (
    <figure
      className={`border border-hairline ${surface === "sand" ? "bg-sand" : "bg-paper"}`}
    >
      <div className="flex items-baseline justify-between gap-4 px-4 pt-3 md:px-5">
        <p className="font-mono text-[10px] tracking-[0.18em] text-sage">FIG. {plate.fig}</p>
        {plate.legend && (
          <p className="font-mono text-[10px] tracking-[0.16em] text-muted">{plate.legend}</p>
        )}
      </div>
      <div className="md:hidden">
        <VerticalPlate plate={plate} surface={surface} />
      </div>
      <div className="hidden md:block">
        <HorizontalPlate plate={plate} surface={surface} />
      </div>
      <figcaption className="px-4 pb-3 font-mono text-[11px] tracking-wide text-muted md:px-5">
        {plate.caption}
      </figcaption>
    </figure>
  );
}
