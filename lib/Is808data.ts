// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  IS 808 — Complete Hot Rolled Steel Sections Database
//  Source: IS 808:1989 / IS 808:2021 (BIS India)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export type SectionCategory = "ISMB" | "ISLB" | "ISWB" | "ISHB" | "ISMC" | "ISLC" | "ISA";

export interface SteelSection {
  id: string;
  designation: string;    // "ISMB 200"
  category: SectionCategory;
  depth: number;          // mm — overall depth
  flangeWidth: number;    // mm
  webThickness: number;   // mm
  flangeThickness: number;// mm
  weightPerM: number;     // kg/m
  area: number;           // cm²
  Ixx: number;            // cm⁴ — moment of inertia (major)
  Iyy: number;            // cm⁴ — moment of inertia (minor)
  Zxx: number;            // cm³ — section modulus (major)
  Zyy: number;            // cm³ — section modulus (minor)
  rxx: number;            // cm  — radius of gyration (major)
  ryy: number;            // cm  — radius of gyration (minor)
}

export const CATEGORY_INFO: Record<SectionCategory, { label: string; fullName: string; shape: string; color: string }> = {
  ISMB: { label: "ISMB", fullName: "Indian Standard Medium Weight Beam", shape: "I-Beam", color: "#f97316" },
  ISLB: { label: "ISLB", fullName: "Indian Standard Light Weight Beam",  shape: "I-Beam", color: "#38bdf8" },
  ISWB: { label: "ISWB", fullName: "Indian Standard Wide Flange Beam",  shape: "I-Beam", color: "#a78bfa" },
  ISHB: { label: "ISHB", fullName: "Indian Standard Heavy Weight Beam",  shape: "H-Column", color: "#f472b6" },
  ISMC: { label: "ISMC", fullName: "Indian Standard Medium Weight Channel", shape: "C-Channel", color: "#4ade80" },
  ISLC: { label: "ISLC", fullName: "Indian Standard Light Weight Channel",  shape: "C-Channel", color: "#facc15" },
  ISA:  { label: "ISA",  fullName: "Indian Standard Equal Angle",         shape: "L-Angle", color: "#fb923c" },
};

// ── ISMB — Indian Standard Medium Beam (100–600) ──
const ISMB: SteelSection[] = [
  { id:"ismb100",  designation:"ISMB 100",  category:"ISMB", depth:100,  flangeWidth:75,  webThickness:4.0,  flangeThickness:7.2,  weightPerM:11.5,  area:14.6,  Ixx:257.5,   Iyy:40.8,   Zxx:51.5,   Zyy:10.9,  rxx:4.20, ryy:1.67 },
  { id:"ismb125",  designation:"ISMB 125",  category:"ISMB", depth:125,  flangeWidth:75,  webThickness:5.0,  flangeThickness:7.6,  weightPerM:13.2,  area:16.8,  Ixx:449.0,   Iyy:43.7,   Zxx:71.8,   Zyy:11.7,  rxx:5.17, ryy:1.61 },
  { id:"ismb150",  designation:"ISMB 150",  category:"ISMB", depth:150,  flangeWidth:80,  webThickness:4.8,  flangeThickness:7.6,  weightPerM:14.9,  area:19.0,  Ixx:726.4,   Iyy:52.6,   Zxx:96.9,   Zyy:13.2,  rxx:6.18, ryy:1.66 },
  { id:"ismb175",  designation:"ISMB 175",  category:"ISMB", depth:175,  flangeWidth:90,  webThickness:5.8,  flangeThickness:8.6,  weightPerM:19.3,  area:24.6,  Ixx:1272.0,  Iyy:85.0,   Zxx:145.4,  Zyy:18.9,  rxx:7.19, ryy:1.86 },
  { id:"ismb200",  designation:"ISMB 200",  category:"ISMB", depth:200,  flangeWidth:100, webThickness:5.7,  flangeThickness:10.8, weightPerM:25.4,  area:32.3,  Ixx:2235.4,  Iyy:150.0,  Zxx:223.5,  Zyy:30.0,  rxx:8.32, ryy:2.15 },
  { id:"ismb225",  designation:"ISMB 225",  category:"ISMB", depth:225,  flangeWidth:110, webThickness:6.5,  flangeThickness:11.8, weightPerM:31.2,  area:39.7,  Ixx:3441.8,  Iyy:218.3,  Zxx:306.0,  Zyy:39.7,  rxx:9.31, ryy:2.34 },
  { id:"ismb250",  designation:"ISMB 250",  category:"ISMB", depth:250,  flangeWidth:125, webThickness:6.9,  flangeThickness:12.5, weightPerM:37.3,  area:47.5,  Ixx:5131.6,  Iyy:334.5,  Zxx:410.5,  Zyy:53.5,  rxx:10.39,ryy:2.65 },
  { id:"ismb300",  designation:"ISMB 300",  category:"ISMB", depth:300,  flangeWidth:140, webThickness:7.7,  flangeThickness:13.1, weightPerM:44.2,  area:56.3,  Ixx:8603.6,  Iyy:453.9,  Zxx:573.6,  Zyy:64.8,  rxx:12.36,ryy:2.84 },
  { id:"ismb350",  designation:"ISMB 350",  category:"ISMB", depth:350,  flangeWidth:140, webThickness:8.1,  flangeThickness:14.2, weightPerM:52.4,  area:66.7,  Ixx:13630.3, Iyy:537.7,  Zxx:778.9,  Zyy:76.8,  rxx:14.30,ryy:2.84 },
  { id:"ismb400",  designation:"ISMB 400",  category:"ISMB", depth:400,  flangeWidth:140, webThickness:8.9,  flangeThickness:16.0, weightPerM:61.6,  area:78.5,  Ixx:20458.4, Iyy:622.1,  Zxx:1022.9, Zyy:88.9,  rxx:16.14,ryy:2.82 },
  { id:"ismb450",  designation:"ISMB 450",  category:"ISMB", depth:450,  flangeWidth:150, webThickness:9.4,  flangeThickness:17.4, weightPerM:72.4,  area:92.3,  Ixx:30390.8, Iyy:834.0,  Zxx:1350.7, Zyy:111.2, rxx:18.15,ryy:3.01 },
  { id:"ismb500",  designation:"ISMB 500",  category:"ISMB", depth:500,  flangeWidth:180, webThickness:10.2, flangeThickness:17.2, weightPerM:86.9,  area:110.7, Ixx:45218.3, Iyy:1369.8, Zxx:1808.7, Zyy:152.2, rxx:20.21,ryy:3.52 },
  { id:"ismb550",  designation:"ISMB 550",  category:"ISMB", depth:550,  flangeWidth:190, webThickness:11.2, flangeThickness:19.3, weightPerM:103.7, area:132.1, Ixx:64893.6, Iyy:1833.8, Zxx:2359.8, Zyy:193.0, rxx:22.16,ryy:3.73 },
  { id:"ismb600",  designation:"ISMB 600",  category:"ISMB", depth:600,  flangeWidth:210, webThickness:12.0, flangeThickness:20.8, weightPerM:122.6, area:156.2, Ixx:91813.0, Iyy:2649.0, Zxx:3060.4, Zyy:252.3, rxx:24.24,ryy:4.12 },
];

// ── ISLB — Indian Standard Light Beam (75–600) ──
const ISLB: SteelSection[] = [
  { id:"islb75",   designation:"ISLB 75",   category:"ISLB", depth:75,   flangeWidth:50,  webThickness:3.7, flangeThickness:5.0,  weightPerM:5.8,  area:7.4,   Ixx:72.7,    Iyy:10.0,   Zxx:19.4,   Zyy:4.0,   rxx:3.14, ryy:1.17 },
  { id:"islb100",  designation:"ISLB 100",  category:"ISLB", depth:100,  flangeWidth:50,  webThickness:4.0, flangeThickness:6.4,  weightPerM:8.0,  area:10.2,  Ixx:168.4,   Iyy:14.2,   Zxx:33.7,   Zyy:5.7,   rxx:4.07, ryy:1.18 },
  { id:"islb150",  designation:"ISLB 150",  category:"ISLB", depth:150,  flangeWidth:75,  webThickness:4.8, flangeThickness:6.8,  weightPerM:12.1, area:15.4,  Ixx:572.2,   Iyy:41.0,   Zxx:76.3,   Zyy:10.9,  rxx:6.09, ryy:1.63 },
  { id:"islb200",  designation:"ISLB 200",  category:"ISLB", depth:200,  flangeWidth:100, webThickness:5.4, flangeThickness:7.3,  weightPerM:19.8, area:25.3,  Ixx:1696.6,  Iyy:115.4,  Zxx:169.7,  Zyy:23.1,  rxx:8.19, ryy:2.14 },
  { id:"islb250",  designation:"ISLB 250",  category:"ISLB", depth:250,  flangeWidth:125, webThickness:6.1, flangeThickness:8.2,  weightPerM:27.9, area:35.5,  Ixx:3717.8,  Iyy:247.4,  Zxx:297.4,  Zyy:39.6,  rxx:10.23,ryy:2.64 },
  { id:"islb300",  designation:"ISLB 300",  category:"ISLB", depth:300,  flangeWidth:150, webThickness:6.7, flangeThickness:9.4,  weightPerM:37.7, area:48.1,  Ixx:7332.9,  Iyy:454.0,  Zxx:488.9,  Zyy:60.5,  rxx:12.35,ryy:3.07 },
  { id:"islb350",  designation:"ISLB 350",  category:"ISLB", depth:350,  flangeWidth:165, webThickness:7.4, flangeThickness:11.4, weightPerM:49.5, area:63.0,  Ixx:13158.3, Iyy:631.9,  Zxx:751.9,  Zyy:76.6,  rxx:14.45,ryy:3.17 },
  { id:"islb400",  designation:"ISLB 400",  category:"ISLB", depth:400,  flangeWidth:165, webThickness:8.0, flangeThickness:12.5, weightPerM:56.9, area:72.4,  Ixx:19306.2, Iyy:716.4,  Zxx:965.3,  Zyy:86.8,  rxx:16.33,ryy:3.14 },
  { id:"islb450",  designation:"ISLB 450",  category:"ISLB", depth:450,  flangeWidth:170, webThickness:8.4, flangeThickness:13.4, weightPerM:65.3, area:83.2,  Ixx:27536.1, Iyy:822.5,  Zxx:1223.8, Zyy:96.8,  rxx:18.19,ryy:3.14 },
  { id:"islb500",  designation:"ISLB 500",  category:"ISLB", depth:500,  flangeWidth:180, webThickness:9.2, flangeThickness:14.1, weightPerM:75.0, area:95.5,  Ixx:38579.0, Iyy:1065.0, Zxx:1543.2, Zyy:118.3, rxx:20.10,ryy:3.34 },
  { id:"islb600",  designation:"ISLB 600",  category:"ISLB", depth:600,  flangeWidth:210, webThickness:10.5,flangeThickness:15.5, weightPerM:99.5, area:126.8, Ixx:72868.0, Iyy:2193.0, Zxx:2428.9, Zyy:208.9, rxx:23.97,ryy:4.16 },
];

// ── ISWB — Indian Standard Wide Flange Beam (150–600) ──
const ISWB: SteelSection[] = [
  { id:"iswb150",  designation:"ISWB 150",  category:"ISWB", depth:150,  flangeWidth:100, webThickness:5.4,  flangeThickness:8.0,  weightPerM:17.0,  area:21.7,  Ixx:839.0,   Iyy:94.8,   Zxx:111.9,  Zyy:19.0,  rxx:6.22, ryy:2.09 },
  { id:"iswb175",  designation:"ISWB 175",  category:"ISWB", depth:175,  flangeWidth:125, webThickness:5.8,  flangeThickness:8.0,  weightPerM:21.3,  area:27.2,  Ixx:1428.9,  Iyy:189.0,  Zxx:163.3,  Zyy:30.2,  rxx:7.25, ryy:2.64 },
  { id:"iswb200",  designation:"ISWB 200",  category:"ISWB", depth:200,  flangeWidth:140, webThickness:6.1,  flangeThickness:9.0,  weightPerM:28.8,  area:36.7,  Ixx:2618.4,  Iyy:329.0,  Zxx:261.8,  Zyy:47.0,  rxx:8.44, ryy:2.99 },
  { id:"iswb225",  designation:"ISWB 225",  category:"ISWB", depth:225,  flangeWidth:150, webThickness:6.4,  flangeThickness:9.9,  weightPerM:33.9,  area:43.2,  Ixx:3926.0,  Iyy:447.0,  Zxx:348.9,  Zyy:59.6,  rxx:9.53, ryy:3.22 },
  { id:"iswb250",  designation:"ISWB 250",  category:"ISWB", depth:250,  flangeWidth:200, webThickness:6.7,  flangeThickness:9.0,  weightPerM:40.9,  area:52.1,  Ixx:5943.0,  Iyy:795.0,  Zxx:475.4,  Zyy:79.5,  rxx:10.68,ryy:3.91 },
  { id:"iswb300",  designation:"ISWB 300",  category:"ISWB", depth:300,  flangeWidth:200, webThickness:7.4,  flangeThickness:10.0, weightPerM:48.1,  area:61.3,  Ixx:9821.6,  Iyy:990.0,  Zxx:654.8,  Zyy:99.0,  rxx:12.66,ryy:4.02 },
  { id:"iswb350",  designation:"ISWB 350",  category:"ISWB", depth:350,  flangeWidth:200, webThickness:8.0,  flangeThickness:11.4, weightPerM:56.9,  area:72.5,  Ixx:15521.7, Iyy:1176.0, Zxx:887.0,  Zyy:117.6, rxx:14.63,ryy:4.03 },
  { id:"iswb400",  designation:"ISWB 400",  category:"ISWB", depth:400,  flangeWidth:200, webThickness:8.6,  flangeThickness:13.0, weightPerM:66.7,  area:85.0,  Ixx:23426.7, Iyy:1388.0, Zxx:1171.3, Zyy:138.8, rxx:16.60,ryy:4.04 },
  { id:"iswb450",  designation:"ISWB 450",  category:"ISWB", depth:450,  flangeWidth:200, webThickness:9.2,  flangeThickness:15.4, weightPerM:79.4,  area:101.2, Ixx:35057.6, Iyy:1707.0, Zxx:1558.1, Zyy:170.7, rxx:18.61,ryy:4.11 },
  { id:"iswb500",  designation:"ISWB 500",  category:"ISWB", depth:500,  flangeWidth:250, webThickness:9.9,  flangeThickness:14.7, weightPerM:95.2,  area:121.2, Ixx:52290.9, Iyy:2987.8, Zxx:2091.6, Zyy:239.0, rxx:20.77,ryy:4.96 },
  { id:"iswb550",  designation:"ISWB 550",  category:"ISWB", depth:550,  flangeWidth:250, webThickness:10.5, flangeThickness:17.6, weightPerM:112.5, area:143.3, Ixx:74907.8, Iyy:3741.0, Zxx:2723.9, Zyy:299.3, rxx:22.86,ryy:5.11 },
  { id:"iswb600",  designation:"ISWB 600",  category:"ISWB", depth:600,  flangeWidth:250, webThickness:11.2, flangeThickness:21.3, weightPerM:133.7, area:170.4, Ixx:106198.5,Iyy:4702.0, Zxx:3540.0, Zyy:376.2, rxx:24.96,ryy:5.25 },
];

// ── ISHB — Indian Standard Heavy Weight Beam (150–450) ──
const ISHB: SteelSection[] = [
  { id:"ishb150",  designation:"ISHB 150",  category:"ISHB", depth:150,  flangeWidth:150, webThickness:5.4,  flangeThickness:9.0,  weightPerM:27.1,  area:34.5,  Ixx:1455.6,  Iyy:431.7,  Zxx:194.1,  Zyy:57.6,  rxx:6.50, ryy:3.54 },
  { id:"ishb200",  designation:"ISHB 200",  category:"ISHB", depth:200,  flangeWidth:200, webThickness:6.1,  flangeThickness:9.0,  weightPerM:37.3,  area:47.5,  Ixx:3608.4,  Iyy:967.0,  Zxx:360.8,  Zyy:96.7,  rxx:8.72, ryy:4.51 },
  { id:"ishb225",  designation:"ISHB 225",  category:"ISHB", depth:225,  flangeWidth:225, webThickness:6.5,  flangeThickness:9.1,  weightPerM:43.1,  area:54.9,  Ixx:5279.6,  Iyy:1353.0, Zxx:469.3,  Zyy:120.3, rxx:9.80, ryy:4.96 },
  { id:"ishb250",  designation:"ISHB 250",  category:"ISHB", depth:250,  flangeWidth:250, webThickness:6.9,  flangeThickness:9.7,  weightPerM:51.0,  area:65.0,  Ixx:7983.9,  Iyy:2011.7, Zxx:638.7,  Zyy:160.9, rxx:11.08,ryy:5.56 },
  { id:"ishb300",  designation:"ISHB 300",  category:"ISHB", depth:300,  flangeWidth:250, webThickness:7.6,  flangeThickness:10.6, weightPerM:58.8,  area:74.9,  Ixx:12545.2, Iyy:2193.0, Zxx:836.3,  Zyy:175.4, rxx:12.94,ryy:5.41 },
  { id:"ishb350",  designation:"ISHB 350",  category:"ISHB", depth:350,  flangeWidth:250, webThickness:8.3,  flangeThickness:11.6, weightPerM:67.4,  area:85.9,  Ixx:19158.7, Iyy:2451.6, Zxx:1094.8, Zyy:196.1, rxx:14.93,ryy:5.34 },
  { id:"ishb400",  designation:"ISHB 400",  category:"ISHB", depth:400,  flangeWidth:250, webThickness:9.1,  flangeThickness:12.7, weightPerM:77.4,  area:98.7,  Ixx:28083.1, Iyy:2728.0, Zxx:1404.2, Zyy:218.2, rxx:16.87,ryy:5.26 },
  { id:"ishb450",  designation:"ISHB 450",  category:"ISHB", depth:450,  flangeWidth:250, webThickness:9.8,  flangeThickness:13.7, weightPerM:87.2,  area:111.1, Ixx:39212.7, Iyy:3045.0, Zxx:1742.8, Zyy:243.6, rxx:18.79,ryy:5.24 },
];

// ── ISMC — Indian Standard Medium Channel (75–400) ──
const ISMC: SteelSection[] = [
  { id:"ismc75",   designation:"ISMC 75",   category:"ISMC", depth:75,   flangeWidth:40,  webThickness:4.4,  flangeThickness:7.3,  weightPerM:6.8,   area:8.7,   Ixx:76.0,    Iyy:12.6,   Zxx:20.3,   Zyy:4.6,   rxx:2.96, ryy:1.20 },
  { id:"ismc100",  designation:"ISMC 100",  category:"ISMC", depth:100,  flangeWidth:50,  webThickness:5.0,  flangeThickness:7.5,  weightPerM:9.2,   area:11.7,  Ixx:186.7,   Iyy:25.4,   Zxx:37.3,   Zyy:7.4,   rxx:3.99, ryy:1.47 },
  { id:"ismc125",  designation:"ISMC 125",  category:"ISMC", depth:125,  flangeWidth:65,  webThickness:5.3,  flangeThickness:8.2,  weightPerM:13.1,  area:16.7,  Ixx:416.4,   Iyy:60.2,   Zxx:66.6,   Zyy:13.4,  rxx:4.99, ryy:1.90 },
  { id:"ismc150",  designation:"ISMC 150",  category:"ISMC", depth:150,  flangeWidth:75,  webThickness:5.4,  flangeThickness:9.0,  weightPerM:16.4,  area:20.9,  Ixx:779.0,   Iyy:103.0,  Zxx:103.9,  Zyy:19.4,  rxx:6.11, ryy:2.22 },
  { id:"ismc175",  designation:"ISMC 175",  category:"ISMC", depth:175,  flangeWidth:75,  webThickness:5.7,  flangeThickness:10.2, weightPerM:19.1,  area:24.4,  Ixx:1223.3,  Iyy:121.2,  Zxx:139.8,  Zyy:22.4,  rxx:7.08, ryy:2.23 },
  { id:"ismc200",  designation:"ISMC 200",  category:"ISMC", depth:200,  flangeWidth:75,  webThickness:6.2,  flangeThickness:11.4, weightPerM:22.1,  area:28.2,  Ixx:1819.3,  Iyy:141.0,  Zxx:181.9,  Zyy:26.0,  rxx:8.04, ryy:2.24 },
  { id:"ismc225",  designation:"ISMC 225",  category:"ISMC", depth:225,  flangeWidth:80,  webThickness:6.4,  flangeThickness:12.4, weightPerM:25.9,  area:33.0,  Ixx:2694.4,  Iyy:186.0,  Zxx:239.5,  Zyy:32.0,  rxx:9.04, ryy:2.37 },
  { id:"ismc250",  designation:"ISMC 250",  category:"ISMC", depth:250,  flangeWidth:80,  webThickness:7.1,  flangeThickness:14.1, weightPerM:30.4,  area:38.7,  Ixx:3816.8,  Iyy:211.0,  Zxx:305.3,  Zyy:36.0,  rxx:9.93, ryy:2.33 },
  { id:"ismc300",  designation:"ISMC 300",  category:"ISMC", depth:300,  flangeWidth:90,  webThickness:7.8,  flangeThickness:13.6, weightPerM:36.3,  area:46.3,  Ixx:6362.6,  Iyy:310.8,  Zxx:424.2,  Zyy:46.9,  rxx:11.72,ryy:2.59 },
  { id:"ismc350",  designation:"ISMC 350",  category:"ISMC", depth:350,  flangeWidth:100, webThickness:8.1,  flangeThickness:13.5, weightPerM:42.1,  area:53.7,  Ixx:10008.0, Iyy:430.6,  Zxx:571.9,  Zyy:58.8,  rxx:13.65,ryy:2.83 },
  { id:"ismc400",  designation:"ISMC 400",  category:"ISMC", depth:400,  flangeWidth:100, webThickness:8.6,  flangeThickness:15.3, weightPerM:49.4,  area:63.0,  Ixx:15082.8, Iyy:504.8,  Zxx:754.1,  Zyy:69.0,  rxx:15.47,ryy:2.83 },
];

// ── ISLC — Indian Standard Light Channel (75–400) ──
const ISLC: SteelSection[] = [
  { id:"islc75",   designation:"ISLC 75",   category:"ISLC", depth:75,   flangeWidth:40,  webThickness:3.7,  flangeThickness:6.0,  weightPerM:5.7,   area:7.3,   Ixx:63.3,    Iyy:10.9,   Zxx:16.9,   Zyy:3.9,   rxx:2.95, ryy:1.22 },
  { id:"islc100",  designation:"ISLC 100",  category:"ISLC", depth:100,  flangeWidth:50,  webThickness:4.0,  flangeThickness:6.4,  weightPerM:7.9,   area:10.0,  Ixx:164.2,   Iyy:21.5,   Zxx:32.8,   Zyy:6.3,   rxx:4.05, ryy:1.47 },
  { id:"islc125",  designation:"ISLC 125",  category:"ISLC", depth:125,  flangeWidth:65,  webThickness:4.4,  flangeThickness:6.6,  weightPerM:10.7,  area:13.7,  Ixx:356.2,   Iyy:47.5,   Zxx:57.0,   Zyy:10.6,  rxx:5.10, ryy:1.86 },
  { id:"islc150",  designation:"ISLC 150",  category:"ISLC", depth:150,  flangeWidth:75,  webThickness:4.8,  flangeThickness:7.8,  weightPerM:14.4,  area:18.4,  Ixx:697.2,   Iyy:82.0,   Zxx:93.0,   Zyy:15.4,  rxx:6.16, ryy:2.11 },
  { id:"islc200",  designation:"ISLC 200",  category:"ISLC", depth:200,  flangeWidth:75,  webThickness:5.5,  flangeThickness:9.2,  weightPerM:18.2,  area:23.2,  Ixx:1383.8,  Iyy:104.4,  Zxx:138.4,  Zyy:19.4,  rxx:7.73, ryy:2.12 },
  { id:"islc250",  designation:"ISLC 250",  category:"ISLC", depth:250,  flangeWidth:80,  webThickness:6.0,  flangeThickness:10.7, weightPerM:23.7,  area:30.2,  Ixx:2694.7,  Iyy:149.7,  Zxx:215.6,  Zyy:25.6,  rxx:9.44, ryy:2.23 },
  { id:"islc300",  designation:"ISLC 300",  category:"ISLC", depth:300,  flangeWidth:90,  webThickness:6.7,  flangeThickness:11.6, weightPerM:31.0,  area:39.5,  Ixx:4964.0,  Iyy:235.0,  Zxx:330.9,  Zyy:36.1,  rxx:11.21,ryy:2.44 },
  { id:"islc350",  designation:"ISLC 350",  category:"ISLC", depth:350,  flangeWidth:100, webThickness:7.4,  flangeThickness:12.5, weightPerM:38.8,  area:49.5,  Ixx:8214.0,  Iyy:356.0,  Zxx:469.4,  Zyy:48.6,  rxx:12.88,ryy:2.68 },
  { id:"islc400",  designation:"ISLC 400",  category:"ISLC", depth:400,  flangeWidth:100, webThickness:8.0,  flangeThickness:14.0, weightPerM:45.7,  area:58.3,  Ixx:12749.7, Iyy:424.0,  Zxx:637.5,  Zyy:58.2,  rxx:14.78,ryy:2.70 },
];

// ── ISA — Indian Standard Equal Angle (20×20 – 200×200) ──
const ISA: SteelSection[] = [
  { id:"isa20x20x3",    designation:"ISA 20×20×3",    category:"ISA", depth:20,  flangeWidth:20,  webThickness:3,   flangeThickness:3,   weightPerM:0.9,   area:1.12,  Ixx:0.58,   Iyy:0.58,   Zxx:0.41,  Zyy:0.41,  rxx:0.72, ryy:0.72 },
  { id:"isa25x25x3",    designation:"ISA 25×25×3",    category:"ISA", depth:25,  flangeWidth:25,  webThickness:3,   flangeThickness:3,   weightPerM:1.1,   area:1.42,  Ixx:1.16,   Iyy:1.16,   Zxx:0.65,  Zyy:0.65,  rxx:0.90, ryy:0.90 },
  { id:"isa25x25x5",    designation:"ISA 25×25×5",    category:"ISA", depth:25,  flangeWidth:25,  webThickness:5,   flangeThickness:5,   weightPerM:1.8,   area:2.26,  Ixx:1.73,   Iyy:1.73,   Zxx:0.98,  Zyy:0.98,  rxx:0.88, ryy:0.88 },
  { id:"isa30x30x3",    designation:"ISA 30×30×3",    category:"ISA", depth:30,  flangeWidth:30,  webThickness:3,   flangeThickness:3,   weightPerM:1.4,   area:1.72,  Ixx:2.00,   Iyy:2.00,   Zxx:0.94,  Zyy:0.94,  rxx:1.08, ryy:1.08 },
  { id:"isa30x30x5",    designation:"ISA 30×30×5",    category:"ISA", depth:30,  flangeWidth:30,  webThickness:5,   flangeThickness:5,   weightPerM:2.2,   area:2.76,  Ixx:2.97,   Iyy:2.97,   Zxx:1.40,  Zyy:1.40,  rxx:1.04, ryy:1.04 },
  { id:"isa35x35x5",    designation:"ISA 35×35×5",    category:"ISA", depth:35,  flangeWidth:35,  webThickness:5,   flangeThickness:5,   weightPerM:2.6,   area:3.26,  Ixx:4.84,   Iyy:4.84,   Zxx:1.96,  Zyy:1.96,  rxx:1.22, ryy:1.22 },
  { id:"isa40x40x5",    designation:"ISA 40×40×5",    category:"ISA", depth:40,  flangeWidth:40,  webThickness:5,   flangeThickness:5,   weightPerM:3.0,   area:3.76,  Ixx:7.24,   Iyy:7.24,   Zxx:2.56,  Zyy:2.56,  rxx:1.39, ryy:1.39 },
  { id:"isa40x40x6",    designation:"ISA 40×40×6",    category:"ISA", depth:40,  flangeWidth:40,  webThickness:6,   flangeThickness:6,   weightPerM:3.5,   area:4.48,  Ixx:8.41,   Iyy:8.41,   Zxx:2.98,  Zyy:2.98,  rxx:1.37, ryy:1.37 },
  { id:"isa45x45x5",    designation:"ISA 45×45×5",    category:"ISA", depth:45,  flangeWidth:45,  webThickness:5,   flangeThickness:5,   weightPerM:3.4,   area:4.26,  Ixx:10.4,   Iyy:10.4,   Zxx:3.27,  Zyy:3.27,  rxx:1.56, ryy:1.56 },
  { id:"isa50x50x5",    designation:"ISA 50×50×5",    category:"ISA", depth:50,  flangeWidth:50,  webThickness:5,   flangeThickness:5,   weightPerM:3.8,   area:4.76,  Ixx:14.5,   Iyy:14.5,   Zxx:4.08,  Zyy:4.08,  rxx:1.74, ryy:1.74 },
  { id:"isa50x50x6",    designation:"ISA 50×50×6",    category:"ISA", depth:50,  flangeWidth:50,  webThickness:6,   flangeThickness:6,   weightPerM:4.5,   area:5.68,  Ixx:16.8,   Iyy:16.8,   Zxx:4.76,  Zyy:4.76,  rxx:1.72, ryy:1.72 },
  { id:"isa55x55x5",    designation:"ISA 55×55×5",    category:"ISA", depth:55,  flangeWidth:55,  webThickness:5,   flangeThickness:5,   weightPerM:4.2,   area:5.26,  Ixx:19.4,   Iyy:19.4,   Zxx:4.97,  Zyy:4.97,  rxx:1.92, ryy:1.92 },
  { id:"isa60x60x5",    designation:"ISA 60×60×5",    category:"ISA", depth:60,  flangeWidth:60,  webThickness:5,   flangeThickness:5,   weightPerM:4.5,   area:5.76,  Ixx:25.1,   Iyy:25.1,   Zxx:5.88,  Zyy:5.88,  rxx:2.09, ryy:2.09 },
  { id:"isa60x60x6",    designation:"ISA 60×60×6",    category:"ISA", depth:60,  flangeWidth:60,  webThickness:6,   flangeThickness:6,   weightPerM:5.4,   area:6.88,  Ixx:29.2,   Iyy:29.2,   Zxx:6.88,  Zyy:6.88,  rxx:2.06, ryy:2.06 },
  { id:"isa60x60x8",    designation:"ISA 60×60×8",    category:"ISA", depth:60,  flangeWidth:60,  webThickness:8,   flangeThickness:8,   weightPerM:7.0,   area:8.96,  Ixx:36.6,   Iyy:36.6,   Zxx:8.68,  Zyy:8.68,  rxx:2.02, ryy:2.02 },
  { id:"isa65x65x5",    designation:"ISA 65×65×5",    category:"ISA", depth:65,  flangeWidth:65,  webThickness:5,   flangeThickness:5,   weightPerM:4.9,   area:6.26,  Ixx:32.0,   Iyy:32.0,   Zxx:6.92,  Zyy:6.92,  rxx:2.26, ryy:2.26 },
  { id:"isa65x65x6",    designation:"ISA 65×65×6",    category:"ISA", depth:65,  flangeWidth:65,  webThickness:6,   flangeThickness:6,   weightPerM:5.8,   area:7.48,  Ixx:37.3,   Iyy:37.3,   Zxx:8.09,  Zyy:8.09,  rxx:2.23, ryy:2.23 },
  { id:"isa70x70x5",    designation:"ISA 70×70×5",    category:"ISA", depth:70,  flangeWidth:70,  webThickness:5,   flangeThickness:5,   weightPerM:5.3,   area:6.76,  Ixx:39.8,   Iyy:39.8,   Zxx:8.01,  Zyy:8.01,  rxx:2.43, ryy:2.43 },
  { id:"isa70x70x6",    designation:"ISA 70×70×6",    category:"ISA", depth:70,  flangeWidth:70,  webThickness:6,   flangeThickness:6,   weightPerM:6.3,   area:8.08,  Ixx:46.6,   Iyy:46.6,   Zxx:9.40,  Zyy:9.40,  rxx:2.40, ryy:2.40 },
  { id:"isa75x75x5",    designation:"ISA 75×75×5",    category:"ISA", depth:75,  flangeWidth:75,  webThickness:5,   flangeThickness:5,   weightPerM:5.7,   area:7.26,  Ixx:49.1,   Iyy:49.1,   Zxx:9.21,  Zyy:9.21,  rxx:2.60, ryy:2.60 },
  { id:"isa75x75x6",    designation:"ISA 75×75×6",    category:"ISA", depth:75,  flangeWidth:75,  webThickness:6,   flangeThickness:6,   weightPerM:6.8,   area:8.68,  Ixx:57.4,   Iyy:57.4,   Zxx:10.8,  Zyy:10.8,  rxx:2.57, ryy:2.57 },
  { id:"isa75x75x8",    designation:"ISA 75×75×8",    category:"ISA", depth:75,  flangeWidth:75,  webThickness:8,   flangeThickness:8,   weightPerM:8.9,   area:11.4,  Ixx:72.5,   Iyy:72.5,   Zxx:13.7,  Zyy:13.7,  rxx:2.52, ryy:2.52 },
  { id:"isa80x80x6",    designation:"ISA 80×80×6",    category:"ISA", depth:80,  flangeWidth:80,  webThickness:6,   flangeThickness:6,   weightPerM:7.3,   area:9.28,  Ixx:69.9,   Iyy:69.9,   Zxx:12.3,  Zyy:12.3,  rxx:2.74, ryy:2.74 },
  { id:"isa80x80x8",    designation:"ISA 80×80×8",    category:"ISA", depth:80,  flangeWidth:80,  webThickness:8,   flangeThickness:8,   weightPerM:9.6,   area:12.2,  Ixx:88.8,   Iyy:88.8,   Zxx:15.7,  Zyy:15.7,  rxx:2.70, ryy:2.70 },
  { id:"isa90x90x6",    designation:"ISA 90×90×6",    category:"ISA", depth:90,  flangeWidth:90,  webThickness:6,   flangeThickness:6,   weightPerM:8.2,   area:10.5,  Ixx:101.0,  Iyy:101.0,  Zxx:15.8,  Zyy:15.8,  rxx:3.10, ryy:3.10 },
  { id:"isa90x90x8",    designation:"ISA 90×90×8",    category:"ISA", depth:90,  flangeWidth:90,  webThickness:8,   flangeThickness:8,   weightPerM:10.8,  area:13.8,  Ixx:129.0,  Iyy:129.0,  Zxx:20.3,  Zyy:20.3,  rxx:3.06, ryy:3.06 },
  { id:"isa100x100x6",  designation:"ISA 100×100×6",  category:"ISA", depth:100, flangeWidth:100, webThickness:6,   flangeThickness:6,   weightPerM:9.2,   area:11.7,  Ixx:140.0,  Iyy:140.0,  Zxx:19.6,  Zyy:19.6,  rxx:3.46, ryy:3.46 },
  { id:"isa100x100x8",  designation:"ISA 100×100×8",  category:"ISA", depth:100, flangeWidth:100, webThickness:8,   flangeThickness:8,   weightPerM:12.1,  area:15.4,  Ixx:180.0,  Iyy:180.0,  Zxx:25.4,  Zyy:25.4,  rxx:3.42, ryy:3.42 },
  { id:"isa100x100x10", designation:"ISA 100×100×10", category:"ISA", depth:100, flangeWidth:100, webThickness:10,  flangeThickness:10,  weightPerM:14.9,  area:19.0,  Ixx:215.0,  Iyy:215.0,  Zxx:30.5,  Zyy:30.5,  rxx:3.36, ryy:3.36 },
  { id:"isa110x110x8",  designation:"ISA 110×110×8",  category:"ISA", depth:110, flangeWidth:110, webThickness:8,   flangeThickness:8,   weightPerM:13.4,  area:17.1,  Ixx:242.0,  Iyy:242.0,  Zxx:31.0,  Zyy:31.0,  rxx:3.76, ryy:3.76 },
  { id:"isa110x110x10", designation:"ISA 110×110×10", category:"ISA", depth:110, flangeWidth:110, webThickness:10,  flangeThickness:10,  weightPerM:16.6,  area:21.1,  Ixx:293.0,  Iyy:293.0,  Zxx:37.7,  Zyy:37.7,  rxx:3.72, ryy:3.72 },
  { id:"isa130x130x8",  designation:"ISA 130×130×8",  category:"ISA", depth:130, flangeWidth:130, webThickness:8,   flangeThickness:8,   weightPerM:15.8,  area:20.2,  Ixx:401.0,  Iyy:401.0,  Zxx:43.6,  Zyy:43.6,  rxx:4.46, ryy:4.46 },
  { id:"isa130x130x10", designation:"ISA 130×130×10", category:"ISA", depth:130, flangeWidth:130, webThickness:10,  flangeThickness:10,  weightPerM:19.7,  area:25.1,  Ixx:489.0,  Iyy:489.0,  Zxx:53.3,  Zyy:53.3,  rxx:4.41, ryy:4.41 },
  { id:"isa150x150x10", designation:"ISA 150×150×10", category:"ISA", depth:150, flangeWidth:150, webThickness:10,  flangeThickness:10,  weightPerM:22.8,  area:29.1,  Ixx:761.0,  Iyy:761.0,  Zxx:71.7,  Zyy:71.7,  rxx:5.11, ryy:5.11 },
  { id:"isa150x150x12", designation:"ISA 150×150×12", category:"ISA", depth:150, flangeWidth:150, webThickness:12,  flangeThickness:12,  weightPerM:27.2,  area:34.6,  Ixx:889.0,  Iyy:889.0,  Zxx:84.0,  Zyy:84.0,  rxx:5.07, ryy:5.07 },
  { id:"isa150x150x16", designation:"ISA 150×150×16", category:"ISA", depth:150, flangeWidth:150, webThickness:16,  flangeThickness:16,  weightPerM:35.8,  area:45.6,  Ixx:1127.0, Iyy:1127.0, Zxx:107.0, Zyy:107.0, rxx:4.97, ryy:4.97 },
  { id:"isa200x200x12", designation:"ISA 200×200×12", category:"ISA", depth:200, flangeWidth:200, webThickness:12,  flangeThickness:12,  weightPerM:36.6,  area:46.6,  Ixx:2168.0, Iyy:2168.0, Zxx:152.8, Zyy:152.8, rxx:6.82, ryy:6.82 },
  { id:"isa200x200x16", designation:"ISA 200×200×16", category:"ISA", depth:200, flangeWidth:200, webThickness:16,  flangeThickness:16,  weightPerM:48.2,  area:61.4,  Ixx:2773.0, Iyy:2773.0, Zxx:196.2, Zyy:196.2, rxx:6.72, ryy:6.72 },
  { id:"isa200x200x24", designation:"ISA 200×200×24", category:"ISA", depth:200, flangeWidth:200, webThickness:24,  flangeThickness:24,  weightPerM:70.2,  area:89.4,  Ixx:3814.0, Iyy:3814.0, Zxx:272.6, Zyy:272.6, rxx:6.53, ryy:6.53 },
];

// ── EXPORT — All Sections Combined ──
export const ALL_SECTIONS: SteelSection[] = [
  ...ISMB,
  ...ISLB,
  ...ISWB,
  ...ISHB,
  ...ISMC,
  ...ISLC,
  ...ISA,
];

export const ALL_CATEGORIES: SectionCategory[] = ["ISMB", "ISLB", "ISWB", "ISHB", "ISMC", "ISLC", "ISA"];