// ═══════════════════════════════════════════════════════════════════
//  lib/data.ts — Reference data for the metal weight calculator
//  Last verified: 16 Sep 2026
//
//  SOURCE LEGEND (har table ke upar tag diya hai)
//  [IS808-SP6]  IS 808:1989 / SP 6(1) nominal section tables
//               (cross-checked: sectional area × 0.785 = kg/m)
//  [SAIL-MC]    SAIL Bhilai/Durgapur + JSPL mill catalogue ("MC" series)
//  [IS1239]     IS 1239 (Part 1):2004 — sachiyasteelintl.com/ms-pipe-weight-chart.html
//               (Jindal/Tata/Apollo same values; formula (OD−t)×t×0.02466 se verify)
//  [IS1786]     IS 1786:2008 — D²/162.2 nominal mass
//  [ISA-2026]   steeltube.co.in/ms-angle-weight-chart (updated Sep 2026)
//  [ISO]        ISO 4017 (hex bolt) / ISO 4032 (hex nut) nominal dimensions
//  [ASM]        ASM Handbook / MatWeb typical densities
//
//  NOTE: Sab weights THEORETICAL/NOMINAL hain. Actual supply rolling
//  tolerance ke andar alag ho sakti hai. Billing ke liye weighbridge + MTC.
// ═══════════════════════════════════════════════════════════════════

export type MaterialData = {
  density: number;        // kg/m³
  color: string;
  rateKey: string;        // metalRates.json key
  note?: string;
};

export type RouteData = {
  id: string; path: string; label: string; icon: string;
  metaTitle: string; metaDesc: string; h1?: string; subtitle?: string;
};

// ── MATERIALS ─────────────────────────────────────────────────────
// Keys (names) SAME rakhe hain taaki existing pages na tootein.
export const MATERIALS: Record<string, MaterialData> = {
  "Mild Steel (IS 2062)": { density: 7850, color: "#64748b", rateKey: "ms_plate",
    note: "IS 2062 / BIS reference density 7.85 g/cm³" },
  "Stainless Steel 304":  { density: 7930, color: "#94a3b8", rateKey: "ss_304",
    note: "ASM 7.93 g/cm³; trade mein 8.0 bhi use hota hai" },
  "Stainless Steel 316":  { density: 8000, color: "#a1a1aa", rateKey: "ss_316", note: "ASM 8.00 g/cm³" },
  "Aluminium 6061":       { density: 2700, color: "#d1d5db", rateKey: "aluminium",
    note: "ASM 2.70 g/cm³ (pehle 2710 tha — dono practically same)" },
  "Copper":               { density: 8940, color: "#f59e0b", rateKey: "copper",
    note: "ETP copper C11000 ≈ 8.89–8.94; pure Cu 8.96" },
  "Brass":                { density: 8500, color: "#eab308", rateKey: "brass",
    note: "Grade par depend: 8.4–8.73 (C36000 ≈ 8.50)" },
  "Cast Iron":            { density: 7200, color: "#94a3b8", rateKey: "ms_plate",
    note: "Grey CI 6.95–7.35 range; rate approximate" },
  "Carbon Steel":         { density: 7850, color: "#6b7280", rateKey: "ms_plate",
    note: "Consistency ke liye 7850 (pehle 7840)" },
  "Titanium Grade 2":     { density: 4510, color: "#a78bfa", rateKey: "titanium", note: "ASTM B265 Gr 2: 4.51 g/cm³" },
  "Zinc":                 { density: 7130, color: "#9ca3af", rateKey: "zinc" },
  "Lead":                 { density: 11340, color: "#52525b", rateKey: "lead" },
  "Nickel 200":           { density: 8890, color: "#78716c", rateKey: "nickel",
    note: "Special Metals datasheet 8.89 (pehle 8900)" },
  "GI (Galvanized Iron)": { density: 7850, color: "#71717a", rateKey: "gi_pipe",
    note: "Base steel density. Zinc coating ~1–3% (pipes), thin sheets mein zyada" },
  "EN8 Carbon Steel":     { density: 7850, color: "#57534e", rateKey: "ms_round_bar" },
};

export const MATERIAL_COUNT = Object.keys(MATERIALS).length; // = 14 — SEO text isi se banao

// ── RATE KEY RESOLVER (Result.tsx mein use karo) ──────────────────
// Pehle material decide karta hai, phir MS/GI ke liye section type.
export function getRateKey(material: string, calcType = ""): string {
  const mat = MATERIALS[material];
  const t = calcType.toLowerCase();
  const isGI = /\b(gi|galvani[sz]ed)\b/i.test(material);

  if (isGI) return /plate|sheet/.test(t) ? "gi_sheet" : "gi_pipe";
  if (mat && !["ms_plate", "ms_round_bar"].includes(mat.rateKey)) return mat.rateKey; // SS, Al, Cu...

  if (/tmt|rebar/.test(t)) return "tmt";
  if (/pipe|tube|hollow|rhs|shs|chs/.test(t)) return "ms_pipe";
  if (/plate|sheet|circle/.test(t)) return "ms_plate";
  if (/flat|patti/.test(t)) return "ms_flat_bar";
  if (/angle|isa/.test(t)) return "ms_angle";
  if (/channel|ismc/.test(t)) return "channel";
  if (/beam|ismb/.test(t)) return "i_beam";
  if (/bolt|nut|fastener/.test(t)) return "fastener";
  if (/round|shaft|square|bar/.test(t)) return "ms_round_bar";
  return "ms_plate";
}

// ── TMT BARS — [IS1786] ───────────────────────────────────────────
// Weight grade par depend NAHI karta (Fe 415/500/500D/550D sab same).
export const TMT_SIZES: Record<string, { kgPerM: number }> = {
  "6":  { kgPerM: 0.222 },
  "8":  { kgPerM: 0.395 },
  "10": { kgPerM: 0.617 },
  "12": { kgPerM: 0.888 },   // FIX: 0.889 → 0.888 (144/162.2)
  "16": { kgPerM: 1.580 },
  "20": { kgPerM: 2.470 },
  "25": { kgPerM: 3.850 },
  "28": { kgPerM: 4.830 },
  "32": { kgPerM: 6.310 },
  "36": { kgPerM: 7.990 },
  "40": { kgPerM: 9.860 },
};
export const TMT_STANDARD_LENGTH_M = 12;
// Mass tolerance (IS 1786:2008) — commonly cited: ≤10mm ±7%, 12–16mm ±5%, ≥20mm ±3%.
// ⚠ Online sources mein conflict hai; publish se pehle standard ki copy se confirm karein.
export const TMT_TOLERANCE_NOTE = "IS 1786 rolling tolerance: approx ±7% (≤10 mm), ±5% (12–16 mm), ±3% (≥20 mm)";

// ── BOLTS & NUTS — [ISO] ──────────────────────────────────────────
// Purana BOLT_DATA hataya: usme length defined nahi thi.
// d = thread dia, s = across flats, k = head height, m = nut height (mm)
export const BOLT_DIMS: Record<string, { d: number; s: number; k: number; m: number }> = {
  M6:  { d: 6,  s: 10, k: 4,    m: 5.2 },
  M8:  { d: 8,  s: 13, k: 5.3,  m: 6.8 },
  M10: { d: 10, s: 16, k: 6.4,  m: 8.4 },   // DIN 933/934: s = 17
  M12: { d: 12, s: 18, k: 7.5,  m: 10.8 },  // DIN 933/934: s = 19
  M16: { d: 16, s: 24, k: 10,   m: 14.8 },
  M20: { d: 20, s: 30, k: 12.5, m: 18 },
  M24: { d: 24, s: 36, k: 15,   m: 21.5 },
  M30: { d: 30, s: 46, k: 18.7, m: 25.6 },
  M36: { d: 36, s: 55, k: 22.5, m: 31 },
};

const STEEL_KG_PER_MM3 = 7.85e-6;
const hexArea = (s: number) => (Math.sqrt(3) / 2) * s * s;

/** Hex bolt weight (kg), full-shank approx. ±10% vs catalogue. */
export function boltWeight(size: string, lengthMm: number, density = 7850): number {
  const b = BOLT_DIMS[size]; if (!b) return 0;
  const f = density / 7850;
  const head = hexArea(b.s) * b.k * STEEL_KG_PER_MM3 * 0.95;               // chamfer
  const shank = (Math.PI / 4) * b.d ** 2 * lengthMm * STEEL_KG_PER_MM3 * 0.97; // thread loss
  return (head + shank) * f;
}

/** Hex nut weight (kg). ±10% vs catalogue. */
export function nutWeight(size: string, density = 7850): number {
  const b = BOLT_DIMS[size]; if (!b) return 0;
  const hole = (Math.PI / 4) * (0.87 * b.d) ** 2;
  return (hexArea(b.s) - hole) * b.m * STEEL_KG_PER_MM3 * 0.93 * (density / 7850);
}

// Plain washer ISO 7089 (normal series): d1 = hole, d2 = OD, h = thickness (mm)
export const WASHER_DIMS: Record<string, { d1: number; d2: number; h: number }> = {
  M6: { d1: 6.4, d2: 12, h: 1.6 },  M8: { d1: 8.4, d2: 16, h: 1.6 },
  M10: { d1: 10.5, d2: 20, h: 2 },  M12: { d1: 13, d2: 24, h: 2.5 },
  M16: { d1: 17, d2: 30, h: 3 },    M20: { d1: 21, d2: 37, h: 3 },
  M24: { d1: 25, d2: 44, h: 4 },    M30: { d1: 31, d2: 56, h: 4 },
  M36: { d1: 37, d2: 66, h: 5 },
};
export function washerWeight(size: string, density = 7850): number {
  const w = WASHER_DIMS[size]; if (!w) return 0;
  return (Math.PI / 4) * (w.d2 ** 2 - w.d1 ** 2) * w.h * density * 1e-9;
}
export const THREAD_PITCH: Record<string, number> = {
  M6: 1, M8: 1.25, M10: 1.5, M12: 1.75, M16: 2, M20: 2.5, M24: 3, M30: 3.5, M36: 4,
};

// Backward-compatible table (reference length 50 mm) — bolt page ko boltWeight() par shift karo.
export const BOLT_REF_LENGTH_MM = 50;
export const BOLT_DATA: Record<string, { weight: number; nut: number }> = Object.fromEntries(
  Object.keys(BOLT_DIMS).map(k => [k, {
    weight: +boltWeight(k, BOLT_REF_LENGTH_MM).toFixed(4),
    nut: +nutWeight(k).toFixed(4),
  }])
);

// ── EQUAL ANGLES — [ISA-2026] cross-checked with IS 808 ────────────
export const ANGLE_SIZES: Record<string, number> = {
  "25x25x3": 1.1,  "25x25x5": 1.8,  "30x30x3": 1.4,
  "40x40x3": 1.8,  "40x40x5": 3.0,  "40x40x6": 3.5,
  "50x50x5": 3.8,  "50x50x6": 4.5,  "60x60x6": 5.4,
  "65x65x5": 4.9,  "65x65x6": 5.8,  "65x65x8": 7.7,   // FIX: 65x65x6 5.91 → 5.8
  "75x75x6": 6.8,  "75x75x8": 8.9,  "75x75x10": 11.0,
  "90x90x6": 8.2,  "90x90x8": 10.8, "90x90x10": 13.4,
  "100x100x8": 12.1, "100x100x10": 14.9, "100x100x12": 17.7,
  "150x150x12": 27.2, "150x150x16": 35.8,              // FIX: 27.3 → 27.2
  "200x200x16": 48.5, "200x200x20": 60.0,
};

// ── UNEQUAL ANGLES — [ISA-2026] (NEW) ─────────────────────────────
export const UNEQUAL_ANGLE_SIZES: Record<string, number> = {
  "40x25x3": 1.5, "40x25x5": 2.4, "50x30x5": 3.0, "60x40x6": 4.4,
  "65x45x6": 4.9, "75x50x6": 5.6, "75x50x8": 7.4, "90x60x6": 6.8,
  "90x60x8": 8.9, "100x65x8": 9.9, "100x75x8": 10.5, "100x75x10": 13.0,
  "125x75x8": 12.1, "125x75x10": 14.9, "150x75x10": 16.9,
  "150x115x10": 20.0, "200x100x10": 22.8, "200x150x12": 31.8,
};

// ── CHANNELS ──────────────────────────────────────────────────────
// Market mein DO series chalti hain — dono dikhao, user confuse na ho.
// (1) ISMC nominal [IS808-SP6] — design books / textbooks / purane drawings
export const CHANNEL_SIZES: Record<string, number> = {
  "ISMC 75": 6.8,   "ISMC 100": 9.2,  "ISMC 125": 12.7, "ISMC 150": 16.4,
  "ISMC 175": 19.1, "ISMC 200": 22.1, "ISMC 225": 25.9, "ISMC 250": 30.4,
  "ISMC 300": 35.8, "ISMC 350": 42.1, "ISMC 400": 49.4,
};
// (2) MC series as rolled by SAIL / JSPL today [SAIL-MC] — purchase / billing
export const MC_CHANNEL_SIZES: Record<string, { dims: string; kgPerM: number }> = {
  "MC 75":  { dims: "75×40×4.8",  kgPerM: 7.14 },
  "MC 100": { dims: "100×50×5",   kgPerM: 9.56 },
  "MC 125": { dims: "125×65×5.3", kgPerM: 13.1 },
  "MC 150": { dims: "150×75×5.7", kgPerM: 16.8 },
  "MC 175": { dims: "175×75×6",   kgPerM: 19.6 },
  "MC 200": { dims: "200×75×6.2", kgPerM: 22.3 },
  "MC 250": { dims: "250×80×7.2", kgPerM: 30.6 },
  "MC 300": { dims: "300×90×7.8", kgPerM: 36.3 },
  "MC 400": { dims: "400×100×8.8", kgPerM: 50.1 },
};
export const CHANNEL_NOTE =
  "ISMC table = IS 808 nominal (design). MC series = SAIL/JSPL mill supply. Order karte waqt dimensions (depth×flange×web) likhein.";

// ── BEAMS — [IS808-SP6] ───────────────────────────────────────────
export const BEAM_SIZES: Record<string, number> = {
  "ISMB 100": 11.5, "ISMB 125": 13.0, "ISMB 150": 14.9, "ISMB 175": 19.3,
  "ISMB 200": 25.4, "ISMB 225": 31.2, "ISMB 250": 37.3, "ISMB 300": 44.2,
  "ISMB 350": 52.4, "ISMB 400": 61.6, "ISMB 450": 72.4, "ISMB 500": 86.9,
  "ISMB 550": 103.7, "ISMB 600": 122.6,
};

// ── MS / GI PIPE — [IS1239] (NEW) ─────────────────────────────────
// India mein "MS pipe" = IS 1239 Light (A) / Medium (B) / Heavy (C).
// Same NB ke liye OD teeno class mein same; sirf wall thickness alag.
export type PipeClass = { t: number; kgPerM: number } | null;
export const IS1239_PIPES: Record<string, {
  inch: string; od: number; light: PipeClass; medium: PipeClass; heavy: PipeClass;
}> = {
  "15":  { inch: "½",  od: 21.3,  light: { t: 2.0, kgPerM: 0.947 }, medium: { t: 2.6, kgPerM: 1.21 }, heavy: { t: 3.2, kgPerM: 1.44 } },
  "20":  { inch: "¾",  od: 26.9,  light: { t: 2.3, kgPerM: 1.38 },  medium: { t: 2.6, kgPerM: 1.56 }, heavy: { t: 3.2, kgPerM: 1.87 } },
  "25":  { inch: "1",  od: 33.7,  light: { t: 2.6, kgPerM: 1.98 },  medium: { t: 3.2, kgPerM: 2.41 }, heavy: { t: 4.0, kgPerM: 2.93 } },
  "32":  { inch: "1¼", od: 42.4,  light: { t: 2.6, kgPerM: 2.54 },  medium: { t: 3.2, kgPerM: 3.10 }, heavy: { t: 4.0, kgPerM: 3.79 } },
  "40":  { inch: "1½", od: 48.3,  light: { t: 2.9, kgPerM: 3.23 },  medium: { t: 3.2, kgPerM: 3.56 }, heavy: { t: 4.0, kgPerM: 4.37 } },
  "50":  { inch: "2",  od: 60.3,  light: { t: 2.9, kgPerM: 4.08 },  medium: { t: 3.6, kgPerM: 5.03 }, heavy: { t: 4.5, kgPerM: 6.19 } },
  "65":  { inch: "2½", od: 76.1,  light: { t: 3.2, kgPerM: 5.71 },  medium: { t: 3.6, kgPerM: 6.42 }, heavy: { t: 4.5, kgPerM: 7.93 } },
  "80":  { inch: "3",  od: 88.9,  light: { t: 3.2, kgPerM: 6.72 },  medium: { t: 4.0, kgPerM: 8.36 }, heavy: { t: 4.8, kgPerM: 9.90 } },
  "100": { inch: "4",  od: 114.3, light: { t: 3.6, kgPerM: 9.75 },  medium: { t: 4.5, kgPerM: 12.1 }, heavy: { t: 5.4, kgPerM: 14.4 } },
  // ⚠ Light class 125/150 NB: kuch sources 4.5 mm dete hain, par IS 1239 Light series
  //   aam taur par 100 NB tak hai — verify hone tak null rakha hai.
  "125": { inch: "5",  od: 139.7, light: null, medium: { t: 4.8, kgPerM: 15.9 }, heavy: { t: 5.4, kgPerM: 17.8 } },
  "150": { inch: "6",  od: 165.1, light: null, medium: { t: 4.8, kgPerM: 19.0 }, heavy: { t: 5.4, kgPerM: 21.2 } },
};
export const IS1239_NOTE =
  "Standard length 6 m. Weight tolerance: Light −8%, Medium/Heavy −10%. 150 NB se bade pipe IS 3589 mein aate hain. GI pipe = same dimensions + ~1–3% zinc.";

// ASME B36.10 (Sch 40/80) — export / oil & gas drawings ke liye
export const SCHEDULE_PIPES: Record<string, { od: number; sch40: [number, number]; sch80: [number, number] }> = {
  // NPS: [wall mm, kg/m]
  "½":  { od: 21.3,  sch40: [2.77, 1.27],  sch80: [3.73, 1.62] },
  "¾":  { od: 26.7,  sch40: [2.87, 1.69],  sch80: [3.91, 2.20] },
  "1":  { od: 33.4,  sch40: [3.38, 2.50],  sch80: [4.55, 3.24] },
  "1¼": { od: 42.2,  sch40: [3.56, 3.39],  sch80: [4.85, 4.47] },
  "1½": { od: 48.3,  sch40: [3.68, 4.05],  sch80: [5.08, 5.41] },
  "2":  { od: 60.3,  sch40: [3.91, 5.44],  sch80: [5.54, 7.48] },
  "2½": { od: 73.0,  sch40: [5.16, 8.63],  sch80: [7.01, 11.41] },
  "3":  { od: 88.9,  sch40: [5.49, 11.29], sch80: [7.62, 15.27] },
  "4":  { od: 114.3, sch40: [6.02, 16.07], sch80: [8.56, 22.32] },
  "6":  { od: 168.3, sch40: [7.11, 28.26], sch80: [10.97, 42.56] },
  "8":  { od: 219.1, sch40: [8.18, 42.55], sch80: [12.70, 64.64] },
  "10": { od: 273.0, sch40: [9.27, 60.31], sch80: [15.09, 96.01] },
  "12": { od: 323.9, sch40: [10.31, 79.73], sch80: [17.48, 132.06] },
};

// ── HOLLOW SECTIONS (IS 4923 SHS/RHS, IS 1161 CHS) ────────────────
// Cold-formed tubes ke corners gol hote hain. Corner radius convention
// EN 10219-2 wala liya hai: t ≤ 6 → ro = 2t, ri = t; 6 < t ≤ 10 → 2.5t / 1.5t;
// t > 10 → 3t / 2t. Sharp-corner formula isse ~2–4% zyada deta hai.
export function rhsAreaMm2(A: number, B: number, t: number, rounded = true): number {
  if (t <= 0 || 2 * t >= Math.min(A, B)) return 0;
  const sharp = 2 * t * (A + B - 2 * t);
  if (!rounded) return sharp;
  const k = t <= 6 ? 3 : t <= 10 ? 4 : 5;          // (ro² − ri²) / t²
  return sharp - (4 - Math.PI) * k * t * t;
}
export const rhsKgPerM = (A: number, B: number, t: number, density = 7850, rounded = true) =>
  rhsAreaMm2(A, B, t, rounded) * density / 1e6;
export const shsKgPerM = (a: number, t: number, density = 7850, rounded = true) =>
  rhsKgPerM(a, a, t, density, rounded);
export const chsKgPerM = (od: number, t: number, density = 7850) =>
  Math.PI * (od - t) * t * density / 1e6;   // MS: (OD−t)×t×0.02466

// ── GENERAL FORMULAS (mm input) ───────────────────────────────────
export const FORMULAS = {
  plate:   "L × W × T × ρ / 10⁹  (kg)",
  circle:  "π/4 × D² × T × ρ / 10⁹  (kg)",
  round:   "D² / 162.2  (kg/m, MS)",
  square:  "a² × 0.00785  (kg/m, MS)",
  flat:    "W × T × 0.00785  (kg/m, MS)",
  pipe:    "(OD − t) × t × 0.02466  (kg/m, MS)",
  angle:   "(A + B − t) × t × 0.00785  (kg/m, approx — table value prefer karein)",
  otherMaterial: "MS weight × (ρ material / 7850)",
};

// ── ROUTES (SEO text ab actual data se match karta hai) ───────────
export const ROUTES: RouteData[] = [
  {
  id: "home", path: "", label: "Home", icon: "🏠",
  metaTitle: "Metal Weight Calculator Online — MS Pipe, Plate, Bar, Angle | Metacalc",
  metaDesc: `Free metal weight calculator — MS pipe, plate, round bar, angle, channel, beam & bolt weight in kg. ${MATERIAL_COUNT} materials with IS 808 / IS 1239 / IS 1786 reference. Instant results.`,
},
  {
    id: "pipe", path: "pipe-weight-calculator", label: "Pipe / Tube", icon: "⊘",
    metaTitle: "Pipe Weight Calculator — MS, GI, SS Round & Box Pipe Weight per Meter/Foot in Kg",
    metaDesc: "Calculate pipe weight per meter and per foot for round MS, GI & SS pipes, box pipe, square & rectangular hollow tubes. Enter OD, wall thickness & length — instant weight in kg. IS 1239 classes included.",
    h1: "Pipe & Tube Weight Calculator",
    subtitle: "Calculate weight of round pipes, square tubes, box pipes and rectangular hollow sections in MS, SS & GI",
  },
  {
    id: "plate", path: "plate-weight-calculator", label: "Plate / Sheet", icon: "▭",
    metaTitle: "MS Plate Weight Calculator — Steel Sheet & Circle Plate Weight in Kg",
    metaDesc: "Calculate MS plate, steel sheet & circle plate weight from dimensions & thickness in mm. Supports SS 304, SS 316, aluminium, copper & more. Rectangular & circular plate calculator included.",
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
    metaDesc: `Calculate MS flat bar (patti) weight per meter from width, thickness & length in mm. ${MATERIAL_COUNT} materials including SS 304, aluminium, GI & brass. Free tool.`,
    h1: "Flat Bar Weight Calculator",
    subtitle: "Calculate weight of MS patti & rectangular flat bars — width × thickness × length × density",
  },
  {
    id: "angle", path: "angle-weight-calculator", label: "Angle", icon: "∟",
    metaTitle: "Angle Weight Calculator — MS Angle Weight per Meter as per IS 808",
    metaDesc: "Calculate MS equal & unequal angle weight per meter as per IS 808 — 25×25 to 200×200 mm. Select size, enter length & get instant weight in kg. Full angle weight chart.",
    h1: "Angle Weight Calculator (IS 808)",
    subtitle: "Equal & unequal angle weight per meter as per IS 808 — 25×25 to 200×200 mm",
  },
  {
    id: "bolt", path: "bolt-weight-calculator", label: "Bolt & Nut", icon: "🔩",
    metaTitle: "Bolt Weight Calculator — M6 to M36 Hex Bolt & Nut Weight in Kg",
    metaDesc: "Calculate weight of metric hex bolts M6 to M36 for any length, with optional nut. Based on ISO 4017 / ISO 4032 dimensions. Enter size, length & quantity — total weight in kg.",
    h1: "Bolt & Nut Weight Calculator",
    subtitle: "Metric hex bolt weight M6–M36 for any length, with optional nut — ISO 4017 / 4032 dimensions",
  },
  {
    id: "channel", path: "channel-weight-calculator", label: "Channel", icon: "⊏",
    metaTitle: "ISMC Channel Weight Calculator — Channel Weight per Meter in Kg IS 808",
    metaDesc: "ISMC channel weight per meter from ISMC 75 to ISMC 400 (IS 808) plus SAIL/JSPL MC series mill weights. Enter size & length — instant weight in kg. Full chart included.",
    h1: "Channel Weight Calculator (ISMC / MC)",
    subtitle: "ISMC (IS 808) and SAIL/JSPL MC series channel weights — ISMC 75 to ISMC 400",
  },
  {
    id: "beam", path: "beam-weight-calculator", label: "I-Beam", icon: "Ⅱ",
    metaTitle: "ISMB Beam Weight Calculator — I-Beam Weight per Meter in Kg IS 808",
    metaDesc: "Calculate ISMB I-beam weight per meter from ISMB 100 to ISMB 600 as per IS 808. Enter beam size & length — weight in kg. Full ISMB weight chart included.",
    h1: "I-Beam Weight Calculator (ISMB)",
    subtitle: "ISMB beam weight per meter — IS 808 sizes from ISMB 100 to ISMB 600",
  },
  {
    id: "density", path: "metal-density-chart", label: "Density Chart", icon: "📊",
    metaTitle: "Metal Density Chart — Steel, SS, Aluminium, Copper, GI Density in kg/m³",
    metaDesc: `Density of ${MATERIAL_COUNT} metals in kg/m³ & g/cm³ — MS (7850), SS 304 (7930), aluminium (2700), copper (8940), GI, brass, titanium & more. Free reference table.`,
    h1: "Metal Density Chart & Reference Table",
    subtitle: `Density of ${MATERIAL_COUNT} engineering metals in kg/m³ and g/cm³ — with relative comparison to MS`,
  },
  {
    id: "is808", path: "is-808-steel-table", label: "IS 808 Table", icon: "📋",
    metaTitle: "IS 808 Steel Table — ISMB, ISMC, ISA Section Weights",
    metaDesc: "Searchable IS 808 steel table with 100+ sections — ISMB, ISLB, ISWB, ISHB beams, ISMC, ISLC channels & ISA angles. Weight per metre, area, Ixx, Iyy, Zxx, radius of gyration. Free lookup.",
    h1: "IS 808 Steel Section Table — Searchable",
    subtitle: "Search 100+ ISMB, ISLB, ISWB, ISHB, ISMC, ISLC and ISA sections — weight, area, I, Z and r",
  },
  {
    id: "tmt", path: "tmt-bar-weight-calculator", label: "TMT Bar", icon: "⦿",
    metaTitle: "TMT Bar Weight Calculator — 6mm to 40mm Rebar Weight per Meter & per Piece",
    metaDesc: "Calculate TMT bar weight per meter and per 12 m piece. Sizes 6 mm to 40 mm with D²/162 formula. Find how many TMT bars in 1 ton. IS 1786 weight chart included.",
    h1: "TMT Bar Weight Calculator (IS 1786)",
    subtitle: "TMT rebar weight per meter — sizes 6 mm to 40 mm with D²/162 formula",
  },
  {
    id: "squarebar", path: "square-bar-weight-calculator", label: "Square Bar", icon: "◼",
    metaTitle: "Square Bar Weight Calculator — MS Square Bar Weight per Meter in Kg",
    metaDesc: `Calculate MS square bar weight per meter from side & length in mm. ${MATERIAL_COUNT} materials. Side² × 0.00785 shortcut formula. Weight chart for 8 mm to 50 mm.`,
    h1: "Square Bar Weight Calculator",
    subtitle: `Solid square bar weight — Side² × Length × Density with ${MATERIAL_COUNT} material options`,
  },
 {
  id: "pipechart", path: "ms-pipe-weight-chart", label: "Pipe Chart", icon: "📏",
  metaTitle: "MS Pipe Weight Chart in Kg — IS 1239 Light/Medium/Heavy & SCH 40/80",
  metaDesc: "MS pipe weight chart in kg per meter — IS 1239 Light, Medium, Heavy class (½″–6″) & ASME SCH 40/80. Round & ERW MS pipe weight per foot & per 6 m with OD & wall thickness.",
  h1: "MS Pipe Weight Chart (Kg per Meter) — IS 1239 & ASME",
  subtitle: "IS 1239 A/B/C class (15–150 NB) and ASME SCH 40/80 — MS & ERW round pipe weight with OD & wall thickness",
},
 {
    id: "circleplate", path: "circle-plate-weight-calculator", label: "Round Plate", icon: "⬤",
    // Title mein exact top 2 keywords dale hain + "in Kg" hook
    metaTitle: "Round Plate Weight Calculator in Kg | Circular Plate Weight", 
    // Description mein MS, formula aur baki high volume keywords dale hain
    metaDesc: "Calculate round plate & circular plate weight from diameter & thickness. Free MS round plate weight calculator formula. Supports SS 304, aluminium & GI.",
    h1: "Round Plate Weight Calculator",
    subtitle: "Calculate weight of round plates, circular discs & blank flanges — π/4 × D² × Thickness × Density",
  },
  {
    id: "hollowsection", path: "hollow-section-weight-calculator", label: "Hollow Section", icon: "□",
    metaTitle: "Hollow Section Weight Calculator — RHS, SHS, CHS Weight per Meter in Kg",
    metaDesc: "Calculate weight of rectangular (RHS), square (SHS) & circular (CHS) hollow sections per meter. Enter dimensions & wall thickness. MS, SS & GI supported. IS 4923 / IS 1161 reference.",
    h1: "Hollow Section Weight Calculator (RHS / SHS / CHS)",
    subtitle: "Weight per meter for rectangular, square & circular hollow sections — IS 4923 (SHS/RHS), IS 1161 (CHS)",
  },
];