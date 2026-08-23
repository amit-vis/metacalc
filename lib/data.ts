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
  { id: "home", path: "", label: "Home", icon: "🏠", metaTitle: "Metal Weight Calculator Online — Free Tool for Pipes, Plates, Bars", metaDesc: "Free online metal weight calculator..." },
  { id: "pipe", path: "pipe-weight-calculator", label: "Pipe / Tube", icon: "⊘", metaTitle: "Pipe Weight Calculator — Round & Rectangular Tube Weight", metaDesc: "Calculate pipe weight per meter...", h1: "Pipe & Tube Weight Calculator", subtitle: "Calculate weight of round pipes, square tubes, and rectangular hollow sections" },
  { id: "plate", path: "plate-weight-calculator", label: "Plate / Sheet", icon: "▭", metaTitle: "Plate Weight Calculator — MS, SS, Aluminium Sheet Weight", metaDesc: "Calculate metal plate and sheet weight...", h1: "Metal Plate & Sheet Weight Calculator", subtitle: "Calculate weight of flat plates, sheets, and shims in any material" },
  { id: "bar", path: "round-bar-weight-calculator", label: "Round Bar", icon: "●", metaTitle: "Round Bar Weight Calculator — Solid Rod Weight in kg", metaDesc: "Calculate round bar weight per meter...", h1: "Round Bar Weight Calculator", subtitle: "Calculate weight of solid round bars and rods" },
  { id: "flatbar", path: "flat-bar-weight-calculator", label: "Flat Bar", icon: "▬", metaTitle: "Flat Bar Weight Calculator — MS & SS Flat Weight per Meter", metaDesc: "Calculate flat bar weight...", h1: "Flat Bar Weight Calculator", subtitle: "Calculate weight of rectangular cross-section flat bars" },
  { id: "angle", path: "angle-weight-calculator", label: "Angle", icon: "∟", metaTitle: "Angle Weight Calculator — Equal Angle Weight Chart IS 808", metaDesc: "Calculate angle weight per meter...", h1: "Angle Weight Calculator (IS 808)", subtitle: "Standard equal angle sections as per IS 808" },
  { id: "bolt", path: "bolt-weight-calculator", label: "Bolt & Nut", icon: "🔩", metaTitle: "Bolt Weight Calculator — M6 to M36 Bolt & Nut Weight Chart", metaDesc: "Calculate bolt weight for M6 to M36...", h1: "Bolt & Nut Weight Calculator", subtitle: "Metric bolt weight from M6 to M36 with nut & washer" },
  { id: "channel", path: "channel-weight-calculator", label: "Channel", icon: "⊏", metaTitle: "Channel Weight Calculator — ISMC Channel Weight per Meter", metaDesc: "Calculate ISMC channel weight per meter...", h1: "Channel Weight Calculator (ISMC)", subtitle: "Standard ISMC channel sections as per IS 808" },
  { id: "beam", path: "beam-weight-calculator", label: "I-Beam", icon: "Ⅱ", metaTitle: "I-Beam Weight Calculator — ISMB Beam Weight per Meter", metaDesc: "Calculate ISMB I-beam weight per meter...", h1: "I-Beam Weight Calculator (ISMB)", subtitle: "Standard ISMB beam sections as per IS 808" },
  { id: "density", path: "metal-density-chart", label: "Density Chart", icon: "📊", metaTitle: "Metal Density Chart — Density of Steel, Aluminium, Copper in kg/m³", metaDesc: "Complete metal density chart...", h1: "Metal Density Chart & Reference Table", subtitle: "Density values of 12 commonly used engineering metals" },
  { id: "is808", path: "is-808-steel-table", label: "IS 808 Table", icon: "📋", metaTitle: "IS 808 Steel Table — ISMB, ISMC, ISA Weight & Section Properties", metaDesc: "Searchable IS 808 steel section table with weight per metre, dimensions, Ixx, Zxx for all ISMB, ISLB, ISWB, ISHB, ISMC, ISLC, ISA sections. Free reference.", h1: "IS 808 Steel Section Table — Searchable", subtitle: "Search 100+ structural steel sections — ISMB, ISMC, ISA, ISLB, ISWB, ISHB — with full dimensions & properties" },
];