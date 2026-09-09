export type MaterialData = { density: number; color: string };
export type RouteData = { id: string; path: string; label: string; icon: string; metaTitle: string; metaDesc: string; h1?: string; subtitle?: string };

export const MATERIALS: Record<string, MaterialData> = {
  "Mild Steel (IS 2062)": { density: 7850, color: "#64748b" },
  "Stainless Steel 304": { density: 7930, color: "#94a3b8" },
  "Stainless Steel 316": { density: 8000, color: "#a1a1aa" },
  "Aluminium 6061": { density: 2710, color: "#d1d5db" },
  "Copper": { density: 8940, color: "#f59e0b" },
  "Brass": { density: 8500, color: "#eab308" },
  "Cast Iron": { density: 7200, color: "#475569" },
  "Carbon Steel": { density: 7840, color: "#6b7280" },
  "Titanium Grade 2": { density: 4500, color: "#a78bfa" },
  "Zinc": { density: 7130, color: "#9ca3af" },
  "Lead": { density: 11340, color: "#52525b" },
  "Nickel 200": { density: 8900, color: "#78716c" },
  // ── NEW: GI pipe is the most searched pipe type in India ──
  "GI (Galvanized Iron)": { density: 7850, color: "#71717a" },
  "EN8 Carbon Steel": { density: 7850, color: "#57534e" },
};

// ── TMT Bar Data (IS 1786) ──
export const TMT_SIZES: Record<string, { kgPerM: number; grade: string }> = {
  "6":  { kgPerM: 0.222, grade: "Fe 500D" },
  "8":  { kgPerM: 0.395, grade: "Fe 500D" },
  "10": { kgPerM: 0.617, grade: "Fe 500D" },
  "12": { kgPerM: 0.889, grade: "Fe 500D" },
  "16": { kgPerM: 1.580, grade: "Fe 500D" },
  "20": { kgPerM: 2.466, grade: "Fe 500D" },
  "25": { kgPerM: 3.853, grade: "Fe 500D" },
  "28": { kgPerM: 4.834, grade: "Fe 500D" },
  "32": { kgPerM: 6.313, grade: "Fe 500D" },
  "36": { kgPerM: 7.990, grade: "Fe 500D" },
  "40": { kgPerM: 9.865, grade: "Fe 500D" },
};

export const BOLT_DATA: Record<string, { weight: number; nut: number }> = {
  M6: { weight: 0.0087, nut: 0.0032 }, M8: { weight: 0.0163, nut: 0.0074 },
  M10: { weight: 0.0319, nut: 0.0125 }, M12: { weight: 0.0527, nut: 0.0195 },
  M16: { weight: 0.1003, nut: 0.0374 }, M20: { weight: 0.1539, nut: 0.072 },
  M24: { weight: 0.224, nut: 0.125 }, M30: { weight: 0.4375, nut: 0.245 },
  M36: { weight: 0.756, nut: 0.422 },
};

export const ANGLE_SIZES: Record<string, number> = {
  "25x25x3": 1.11, "25x25x5": 1.77, "30x30x3": 1.36, "40x40x5": 2.95,
  "50x50x5": 3.77, "50x50x6": 4.47, "65x65x6": 5.91, "75x75x6": 6.85,
  "75x75x8": 8.99, "100x100x8": 12.1, "100x100x10": 14.9, "150x150x12": 27.3,
};

export const CHANNEL_SIZES: Record<string, number> = {
  "ISMC 75": 6.8, "ISMC 100": 9.2, "ISMC 125": 12.7, "ISMC 150": 16.4,
  "ISMC 200": 22.1, "ISMC 250": 30.4, "ISMC 300": 35.8, "ISMC 400": 49.4,
};

export const BEAM_SIZES: Record<string, number> = {
  "ISMB 100": 11.5, "ISMB 150": 14.9, "ISMB 200": 25.4, "ISMB 250": 37.3,
  "ISMB 300": 44.2, "ISMB 350": 52.4, "ISMB 400": 61.6, "ISMB 450": 72.4,
  "ISMB 500": 86.9, "ISMB 600": 122.6,
};

export const ROUTES: RouteData[] = [
  {
    id: "home", path: "", label: "Home", icon: "🏠",
    metaTitle: "Metal Weight Calculator Online — MS, SS Pipe, Plate, Bar, Angle | Free",
    metaDesc: "India's free metal weight calculator for MS pipe, SS plate, round bar, angle, channel, I-beam & bolt. Supports 12 materials with IS 808 standard weights. Instant results in kg.",
  },
  {
    id: "pipe", path: "pipe-weight-calculator", label: "Pipe / Tube", icon: "⊘",
    metaTitle: "Pipe Weight Calculator — MS, GI, SS Round & Box Pipe Weight per Meter/Foot in Kg",
    metaDesc: "Calculate pipe weight per meter and per foot for round MS, GI & SS pipes, box pipe, square & rectangular hollow tubes. Enter OD, wall thickness & length — get instant weight in kg. Free online tool.",
    h1: "Pipe & Tube Weight Calculator",
    subtitle: "Calculate weight of round pipes, square tubes, box pipes and rectangular hollow sections in MS, SS & GI",
  },
  {
    id: "plate", path: "plate-weight-calculator", label: "Plate / Sheet", icon: "▭",
    metaTitle: "MS Plate Weight Calculator — Steel Sheet & Circle Plate Weight in Kg",
    metaDesc: "Calculate MS plate, steel sheet & circle plate weight by entering dimensions & thickness in mm. Supports SS 304, SS 316, aluminium, copper. Rectangular & circular plate calculator included.",
    h1: "Metal Plate & Sheet Weight Calculator",
    subtitle: "Calculate weight of rectangular & circular plates, MS sheets and shims — any size, any material",
  },
  {
    id: "bar", path: "round-bar-weight-calculator", label: "Round Bar", icon: "●",
    metaTitle: "Round Bar Weight Calculator — MS Rod, Shaft & TMT Bar Weight per Meter in Kg",
    metaDesc: "Calculate round bar & shaft weight in kg using diameter & length. Uses D²/162 formula for MS bars. Supports TMT rebar, SS rod, copper & brass. Weight per meter chart included.",
    h1: "Round Bar & Shaft Weight Calculator",
    subtitle: "Calculate weight of solid round bars, shafts, TMT rebars & rods — D²/162 formula built in",
  },
  {
    id: "flatbar", path: "flat-bar-weight-calculator", label: "Flat Bar", icon: "▬",
    metaTitle: "Flat Bar Weight Calculator — MS Patti Weight per Meter in Kg",
    metaDesc: "Calculate MS flat bar (patti) weight per meter by entering width, thickness & length in mm. Supports 12+ materials including SS 304, aluminium, GI & brass. Free tool.",
    h1: "Flat Bar Weight Calculator",
    subtitle: "Calculate weight of MS patti & rectangular flat bars — width × thickness × length × density",
  },
  {
    id: "angle", path: "angle-weight-calculator", label: "Angle", icon: "∟",
    metaTitle: "Angle Weight Calculator — MS Angle Weight per Meter IS 808 Chart",
    metaDesc: "Calculate MS angle weight per meter using IS 808 standard sizes from 25×25 to 150×150. Select size, enter length & get instant weight in kg. Full IS 808 weight chart.",
    h1: "Angle Weight Calculator (IS 808)",
    subtitle: "Standard equal angle weight per meter — IS 808 certified unit weights, 25×25 to 150×150",
  },
  {
    id: "bolt", path: "bolt-weight-calculator", label: "Bolt & Nut", icon: "🔩",
    metaTitle: "Bolt Weight Calculator — M6 to M36 Bolt, Nut & U Bolt Weight in Kg Chart",
    metaDesc: "Calculate weight of metric bolts M6 to M36 with nut, washer & U bolt. Enter bolt size, length & quantity — get total weight in kg. ISO standard fastener weight chart included.",
    h1: "Bolt & Nut Weight Calculator",
    subtitle: "Metric bolt weight from M6 to M36 with optional nut & washer — ISO standard weights",
  },
  {
    id: "channel", path: "channel-weight-calculator", label: "Channel", icon: "⊏",
    metaTitle: "ISMC Channel Weight Calculator — Channel Weight per Meter in Kg IS 808",
    metaDesc: "Calculate ISMC channel weight per meter from ISMC 75 to ISMC 400. IS 808 standard unit weights. Enter size & length — get instant weight in kg. Full weight chart included.",
    h1: "Channel Weight Calculator (ISMC)",
    subtitle: "ISMC channel weight per meter — IS 808 standard sizes from ISMC 75 to ISMC 400",
  },
  {
    id: "beam", path: "beam-weight-calculator", label: "I-Beam", icon: "Ⅱ",
    metaTitle: "ISMB Beam Weight Calculator — I-Beam Weight per Meter in Kg IS 808",
    metaDesc: "Calculate ISMB I-beam weight per meter from ISMB 100 to ISMB 600. IS 808 standard weights. Enter beam size & length — get weight in kg. Full ISMB weight chart included.",
    h1: "I-Beam Weight Calculator (ISMB)",
    subtitle: "ISMB beam weight per meter — IS 808 standard sizes from ISMB 100 to ISMB 600",
  },
  {
    id: "density", path: "metal-density-chart", label: "Density Chart", icon: "📊",
    metaTitle: "Metal Density Chart — Steel, SS, Aluminium, Copper, GI Density in kg/m³",
    metaDesc: "Density of 14 metals in kg/m³ & g/cm³ — MS (7850), SS 304 (7930), aluminium (2710), copper (8940), GI, brass, titanium & more. Free reference table for weight calculations.",
    h1: "Metal Density Chart & Reference Table",
    subtitle: "Density of 14 engineering metals in kg/m³ and g/cm³ — with relative comparison to MS",
  },
  {
    id: "is808", path: "is-808-steel-table", label: "IS 808 Table", icon: "📋",
    metaTitle: "IS 808 Steel Table — ISMB, ISMC, ISA Section Weight & Properties",
    metaDesc: "Searchable IS 808 steel table with 100+ sections — ISMB, ISLB, ISWB, ISHB beams, ISMC, ISLC channels & ISA angles. Weight per metre, Ixx, Zxx, dimensions. Free lookup.",
    h1: "IS 808 Steel Section Table — Searchable",
    subtitle: "Search 100+ structural steel sections — ISMB, ISMC, ISA, ISLB, ISWB, ISHB — with full dimensions & properties",
  },
  {
    id: "tmt", path: "tmt-bar-weight-calculator", label: "TMT Bar", icon: "⦿",
    metaTitle: "TMT Bar Weight Calculator — 8mm to 40mm Rebar Weight per Meter & per Piece",
    metaDesc: "Calculate TMT bar weight per meter and per 12m piece. Standard sizes 8mm to 40mm with D²/162 formula. Find how many TMT bars in 1 ton. IS 1786 weight chart included.",
    h1: "TMT Bar Weight Calculator (IS 1786)",
    subtitle: "Calculate TMT rebar weight per meter — standard sizes 8mm to 40mm with D²/162 formula",
  },
  {
    id: "squarebar", path: "square-bar-weight-calculator", label: "Square Bar", icon: "◼",
    metaTitle: "Square Bar Weight Calculator — MS Square Bar Weight per Meter in Kg",
    metaDesc: "Calculate MS square bar weight per meter by entering side dimension & length in mm. Supports 12 materials. Side² × 0.00785 shortcut formula. Weight chart for 8mm to 50mm.",
    h1: "Square Bar Weight Calculator",
    subtitle: "Calculate weight of solid square bars — Side² × Length × Density formula with 12 material options",
  },
  {
    id: "pipechart", path: "ms-pipe-weight-chart", label: "Pipe Chart", icon: "📏",
    metaTitle: "MS Pipe Weight Chart — ½″ to 12″ Pipe Weight per Meter & per Foot SCH 40/80/160",
    metaDesc: "Complete MS pipe weight chart from ½ inch to 12 inch in SCH 10, SCH 40, SCH 80 & SCH 160. Weight per meter, per foot and per 6m/12m length. Free reference table for engineers.",
    h1: "MS Pipe Weight Chart — All Schedules",
    subtitle: "Complete pipe weight reference from ½″ to 12″ — SCH 10, SCH 40, SCH 80 & SCH 160 with NB, OD & wall thickness",
  },
  // ── NEW PAGES — based on search query demand ──
  {
    id: "circleplate", path: "circle-plate-weight-calculator", label: "Circle Plate", icon: "⬤",
    metaTitle: "Circle Plate Weight Calculator — Round Plate & Disc Weight in Kg Online",
    metaDesc: "Calculate circular plate weight by entering diameter & thickness in mm. Supports MS, SS 304, aluminium, copper, GI. Uses π/4 × D² × T × density formula. Free online tool.",
    h1: "Circle Plate Weight Calculator",
    subtitle: "Calculate weight of circular plates, round discs & flanges — π/4 × D² × Thickness × Density",
  },
  {
    id: "hollowsection", path: "hollow-section-weight-calculator", label: "Hollow Section", icon: "□",
    metaTitle: "Hollow Section Weight Calculator — RHS, SHS, CHS Weight per Meter in Kg",
    metaDesc: "Calculate weight of rectangular (RHS), square (SHS) & circular (CHS) hollow sections per meter. Enter dimensions & wall thickness. MS, SS & GI hollow section weight chart included.",
    h1: "Hollow Section Weight Calculator (RHS / SHS / CHS)",
    subtitle: "Calculate weight per meter for rectangular, square & circular hollow sections — with IS 4923 reference",
  },
];