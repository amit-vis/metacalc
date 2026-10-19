"use client";
import React, { useState, useMemo } from "react";
import { RouteData } from "@/lib/data";
import { ALL_SECTIONS, ALL_CATEGORIES, CATEGORY_INFO, SectionCategory, SteelSection } from "@/lib/Is808data";
import { Breadcrumb,  SEOBlock, RelatedCalcs, FAQ } from "@/components/ui";
import { BuyCta } from "@/components/buyctx";

export default function IS808Client({ route }: { route: RouteData }) {
  const [category, setCategory] = useState<SectionCategory | "ALL">("ALL");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    let sections = category === "ALL" ? ALL_SECTIONS : ALL_SECTIONS.filter(s => s.category === category);
    if (search.trim()) {
      const q = search.toLowerCase();
      sections = sections.filter(s => s.designation.toLowerCase().includes(q));
    }
    return sections;
  }, [category, search]);

  return (
    <div>
      <Breadcrumb page={route} />
      <h1 className="text-[22px] font-extrabold text-slate-100 mb-1">{route.h1}</h1>
      <p className="text-slate-400 text-[13px] mb-4">{route.subtitle}</p>

      {/* ── Filters ── */}
      <div className="rounded-xl p-4 bg-gray-900 border border-slate-800 mb-4">
        <div className="flex flex-wrap gap-2 mb-3">
          <button
            onClick={() => setCategory("ALL")}
            className={`px-3 py-1.5 rounded-lg text-[12px] font-bold transition-colors ${
              category === "ALL" ? "bg-orange-600 text-white" : "bg-slate-800 text-slate-400 hover:bg-slate-700"
            }`}
          >
            All ({ALL_SECTIONS.length})
          </button>
          {ALL_CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-[12px] font-bold transition-colors ${
                category === cat ? "text-white" : "bg-slate-800 text-slate-400 hover:bg-slate-700"
              }`}
              style={category === cat ? { backgroundColor: CATEGORY_INFO[cat].color } : {}}
            >
              {cat} ({ALL_SECTIONS.filter(s => s.category === cat).length})
            </button>
          ))}
        </div>
        <input
          type="text"
          placeholder="Search section… e.g. ISMB 200, ISA 100"
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-200 text-[13px] placeholder:text-slate-400 focus:outline-none focus:border-orange-500"
        />
      </div>

      {/* ── Results Table ── */}
      <div className="rounded-xl bg-gray-900 border border-slate-800 overflow-x-auto">
        <table className="w-full text-[11px]">
          <thead>
            <tr className="bg-slate-900/80">
              {["Section", "Type", "Depth", "Flange W", "Web t", "Flange t", "Wt/m (kg)", "Area (cm²)", "Ixx (cm⁴)", "Iyy (cm⁴)", "Zxx (cm³)", "Zyy (cm³)", "rxx (cm)", "ryy (cm)", "r min (cm)", "Cz (cm)"].map(h => (
                <th key={h} className="px-2 py-2 text-left text-slate-400 border-b border-slate-800 whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(s => (
              <tr key={s.id} className="border-b border-slate-800/50 hover:bg-slate-800/30">
                <td className="px-2 py-1.5 font-mono font-bold whitespace-nowrap" style={{ color: CATEGORY_INFO[s.category].color }}>
                  {s.designation}
                  {s.note && <span title={s.note} className="ml-1 cursor-help text-yellow-400">⚠</span>}
                </td>
                <td className="px-2 py-1.5 text-slate-400">{CATEGORY_INFO[s.category].shape}</td>
                <td className="px-2 py-1.5 text-slate-300 font-mono">{s.depth}</td>
                <td className="px-2 py-1.5 text-slate-300 font-mono">{s.flangeWidth}</td>
                <td className="px-2 py-1.5 text-slate-300 font-mono">{s.webThickness}</td>
                <td className="px-2 py-1.5 text-slate-300 font-mono">{s.flangeThickness}</td>
                <td className="px-2 py-1.5 text-green-400 font-mono font-bold">{s.weightPerM}</td>
                <td className="px-2 py-1.5 text-slate-300 font-mono">{s.area}</td>
                <td className="px-2 py-1.5 text-slate-300 font-mono">{s.Ixx}</td>
                <td className="px-2 py-1.5 text-slate-300 font-mono">{s.Iyy}</td>
                <td className="px-2 py-1.5 text-slate-300 font-mono">{s.Zxx}</td>
                <td className="px-2 py-1.5 text-slate-300 font-mono">{s.Zyy}</td>
                <td className="px-2 py-1.5 text-slate-300 font-mono">{s.rxx}</td>
                <td className="px-2 py-1.5 text-slate-300 font-mono">{s.ryy}</td>
                <td className="px-2 py-1.5 text-slate-300 font-mono">{s.rvv ?? "—"}</td>
                <td className="px-2 py-1.5 text-slate-300 font-mono">{s.cz ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <p className="text-center text-slate-400 py-8 text-[13px]">No sections found. Try a different search term.</p>
        )}
        <p className="text-slate-400 text-[11px] px-3 py-2 border-t border-slate-800">
          Showing {filtered.length} of {ALL_SECTIONS.length} sections • Source: IS 808:1989 / SP 6(1) section tables (BIS); IS 808:2021 (fourth revision) is the current edition. Angle properties (I, Z, r, r min, Cz) are calculated from leg size and thickness (±3%). ⚠ = value corrected or still to be verified — hover for details. Always confirm design values from the printed standard.
        </p>
      </div>
        <BuyCta requirement="Other / Custom Requirement"/>

      {/* <AD position="Below IS808 Table" size="incontent" /> */}

      {/* ── SEO BLOCK 1: What is IS 808 ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">What is IS 808?</h2>
        <p className="mb-3">
          IS 808 is the Bureau of Indian Standards (BIS) specification that defines the dimensions, weight, and 
          sectional properties of hot-rolled steel beam, channel, and angle sections used in structural construction 
          across India. The third revision (IS 808:1989) introduced the ISMB/ISMC/ISA-style tables still used in most 
          handbooks; the current fourth revision, IS 808:2021, also covers parallel-flange sections and bearing piles 
          and uses a revised axis convention (z-z / y-y). This page lists the seven most-used sloping-flange series.
        </p>
        <p className="mb-3">
          Every structural engineer, civil contractor, and steel fabricator works with IS 808 section tables daily — 
          for design calculations, material estimation, and procurement. The standard provides weight per metre, 
          cross-sectional area, moment of inertia, section modulus and radius of gyration for each section — 
          essential inputs for design under IS 800:2007.
        </p>
        <p className="mb-4">
          This interactive table contains {ALL_SECTIONS.length} commonly used sections, searchable and filterable 
          by category. Use it as a quick reference during design, estimation, or shop drawing preparation.
        </p>
      </SEOBlock>

      {/* ── SEO BLOCK 2: Category descriptions ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">Steel Section Categories in IS 808</h2>

        <h3 className="text-orange-500 text-[14px] font-bold mt-4 mb-2">ISMB — Indian Standard Medium Weight Beam</h3>
        <p className="mb-3">
          The most commonly used I-beam section in Indian construction. Available from ISMB 100 (11.5 kg/m) to 
          ISMB 600 (122.6 kg/m), these beams are the standard choice for floor beams, roof purlins, crane girders, 
          and general structural framing. ISMB sections have a medium flange width relative to their depth, making 
          them efficient for bending resistance. ISMB 200, ISMB 250, and ISMB 300 are the most frequently specified 
          sizes.
        </p>

        <h3 className="text-sky-400 text-[14px] font-bold mt-4 mb-2">ISLB — Indian Standard Light Weight Beam</h3>
        <p className="mb-3">
          Lighter I-beams with narrower flanges compared to ISMB. Available from ISLB 75 (5.8 kg/m) to ISLB 600 
          (99.5 kg/m), they are used where loads are moderate and self-weight needs to be minimized — secondary 
          beams, light roof structures, and mezzanine floors. ISLB is preferred over ISMB when deflection is not 
          the governing criterion and strength-to-weight ratio matters more.
        </p>

        <h3 className="text-violet-400 text-[14px] font-bold mt-4 mb-2">ISWB — Indian Standard Wide Flange Beam</h3>
        <p className="mb-3">
          ISWB sections have wider flanges relative to their depth, providing better lateral stability and higher 
          minor-axis moment of inertia (Iyy). Available from ISWB 150 to ISWB 600, they are specified when 
          lateral-torsional buckling is a concern or when the beam needs to resist biaxial bending. ISWB 600 at 
          133.7 kg/m has the highest minor-axis stiffness among standard Indian beam sections.
        </p>

        <h3 className="text-pink-400 text-[14px] font-bold mt-4 mb-2">ISHB — Indian Standard Heavy Weight Beam</h3>
        <p className="mb-3">
          Heavy H-shaped sections with nearly equal depth and flange width, making them ideal as compression 
          members (columns). Available from ISHB 150 to ISHB 450, their near-square cross-section provides 
          similar radius of gyration about both axes — desirable for columns that can buckle in any direction. 
          ISHB 200 and ISHB 250 are commonly used as building columns in multi-storey steel frames.
        </p>

        <h3 className="text-green-400 text-[14px] font-bold mt-4 mb-2">ISMC — Indian Standard Medium Weight Channel</h3>
        <p className="mb-3">
          The standard C-channel section used extensively for purlins, girts, bracings, stair stringers, and 
          built-up sections. Available from ISMC 75 (6.8 kg/m) to ISMC 400 (49.4 kg/m). Channels are asymmetric — 
          their shear centre does not coincide with the centroid, causing twisting under transverse loads unless 
          braced. ISMC 150 and ISMC 200 are the most popular sizes for roof purlins in industrial sheds.
        </p>

        <h3 className="text-yellow-400 text-[14px] font-bold mt-4 mb-2">ISLC — Indian Standard Light Weight Channel</h3>
        <p className="mb-3">
          Lighter channels with thinner flanges and web compared to ISMC. Available from ISLC 75 to ISLC 400, 
          they offer weight savings where loads are moderate. ISLC is less commonly stocked and is used for 
          secondary framing, light bracings, and non-structural applications.
        </p>

        <h3 className="text-orange-400 text-[14px] font-bold mt-4 mb-2">ISA — Indian Standard Equal Angle</h3>
        <p className="mb-3">
          L-shaped members with two legs of equal length. Available from ISA 20×20×3 (0.9 kg/m) to ISA 200×200×24 
          (70.2 kg/m). Angles are used for bracings, truss members, lintels, frame connections, and tower legs. 
          ISA 50×50×5, ISA 65×65×6, and ISA 75×75×6 are the most commonly used sizes. Equal angles have identical 
          Ixx and Iyy values since both legs are the same.
        </p>
      </SEOBlock>

      {/* ── SEO BLOCK 3: How to use ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">How to Use This IS 808 Steel Table</h2>
        <p className="mb-3">
          Filter by category using the buttons above, or type a designation directly in the search box (e.g. 
          "ISMB 200" or "ISA 100"). The table displays all key section properties needed for structural design:
        </p>
        <ul className="list-disc list-inside text-slate-400 text-[13px] mb-4 space-y-1">
          <li><strong className="text-slate-300">Wt/m (kg)</strong> — Weight per metre for material estimation and procurement</li>
          <li><strong className="text-slate-300">Area (cm²)</strong> — Cross-sectional area for axial stress calculations (σ = P/A)</li>
          <li><strong className="text-slate-300">Ixx (cm⁴)</strong> — Moment of inertia about the major axis, used in deflection and bending checks</li>
          <li><strong className="text-slate-300">Iyy (cm⁴)</strong> — Moment of inertia about the minor axis, governs lateral buckling</li>
          <li><strong className="text-slate-300">Zxx (cm³)</strong> — Section modulus — higher Zxx means greater bending moment capacity (M = σ × Zxx)</li>
          <li><strong className="text-slate-300">Zyy (cm³)</strong> — Minor axis section modulus for biaxial bending checks</li>
          <li><strong className="text-slate-300">rxx, ryy, r min (cm)</strong> — Radius of gyration r = √(I/A), used for slenderness (KL/r) in compression design</li>
        </ul>
        <p className="text-slate-400 text-[13px]">
          For column design, compare the radius of gyration (rxx, ryy) — a higher minimum value means better 
          buckling resistance. For single-angle struts, use the <strong className="text-slate-300">r min</strong> (v-v axis) 
          column, which is always smaller than rxx. Cz is the distance of the centroid from the back of the angle leg. For beam design, focus on Zxx for strength and Ixx for stiffness (deflection control).
        </p>
      </SEOBlock>

      {/* ── SEO BLOCK 4: Quick reference ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">Most Used Section Weights — Quick Reference</h2>
        <p className="mb-3">
          The most commonly searched IS 808 section weights with pre-calculated values for standard 6m and 12m 
          supply lengths.
        </p>
        <table className="w-full border-collapse text-[12px]">
          <thead>
            <tr className="bg-slate-900">
              {["Section", "Weight (kg/m)", "6m Piece (kg)", "12m Piece (kg)"].map(h => (
                <th key={h} className="px-3 py-2 text-left text-slate-400 border-b border-slate-800">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              { d: "ISMB 100", w: 11.5 }, { d: "ISMB 150", w: 14.9 }, { d: "ISMB 200", w: 25.4 },
              { d: "ISMB 250", w: 37.3 }, { d: "ISMB 300", w: 44.2 }, { d: "ISMB 400", w: 61.6 },
              { d: "ISMC 100 (nominal)", w: 9.2 }, { d: "MC 100×50×5 (mill)", w: 9.56 }, { d: "ISMC 150 (nominal)", w: 16.4 }, { d: "ISMC 200 (nominal)", w: 22.1 },
              { d: "ISA 50×50×5", w: 3.8 }, { d: "ISA 50×50×6", w: 4.5 }, { d: "ISA 75×75×6", w: 6.8 }, { d: "ISA 100×100×8", w: 12.1 },
            ].map(item => (
              <tr key={item.d} className="border-b border-slate-800">
                <td className="px-3 py-2 text-orange-500 font-mono font-bold">{item.d}</td>
                <td className="px-3 py-2 text-green-400 font-mono">{item.w}</td>
                <td className="px-3 py-2 text-slate-300 font-mono">{(item.w * 6).toFixed(1)}</td>
                <td className="px-3 py-2 text-slate-300 font-mono">{(item.w * 12).toFixed(1)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-3 text-slate-400 text-[12px]">
          ISMC values are IS 808 nominal weights; channels rolled today by SAIL/JSPL (MC series) can be slightly heavier — see the Channel calculator.
        </p>
      </SEOBlock>

      {/* ── FAQ ── */}
      <FAQ
        items={[
          { 
            q: "What is the weight of ISMB 200 per metre?", 
            a: "ISMB 200 weighs 25.4 kg/m as per IS 808. A 12m piece weighs 304.8 kg. ISMB 200 has a depth of 200mm, flange width of 100mm, and is the most commonly used beam size in building construction." 
          },
          {
            q: "What is the difference between ISMB and ISLB?",
            a: "Both are I-beams, but ISMB (Medium Beam) has wider, thicker flanges than ISLB (Light Beam) at the same depth. ISMB 200 weighs 25.4 kg/m while ISLB 200 weighs 19.8 kg/m — about 22% lighter. ISLB is used when loads are moderate and weight savings are needed. ISMB offers higher bending capacity and is more commonly stocked."
          },
          {
            q: "What is the difference between IS 808 and IS 2062?",
            a: "IS 808 defines section dimensions and properties — depth, flange width, Ixx, weight per metre, etc. IS 2062 defines the material grade — yield strength, tensile strength, and chemical composition. When ordering structural steel, you choose the section from IS 808 (e.g. ISMB 300) and specify the material grade from IS 2062 (e.g. E250 or E350)."
          },
          {
            q: "What is the weight of ISMC 150 per metre?",
            a: "ISMC 150 weighs 16.4 kg/m as per IS 808. It has a depth of 150mm, flange width of 75mm, web thickness of 5.4mm, and flange thickness of 9.0mm. ISMC 150 is the most popular channel size for roof purlins in industrial sheds."
          },
          {
            q: "Which beam size is most commonly used in building construction?",
            a: "ISMB 200, ISMB 250, and ISMB 300 are the most common beam sizes for floor beams. ISMC 125 to ISMC 200 are standard for purlins. ISHB 200 to ISHB 300 are common column sections. ISA angles from 50×50 to 100×100 are used for truss members. Selection always depends on load calculations — these are general industry patterns."
          },
          {
            q: "What is moment of inertia (Ixx) and why does it matter?",
            a: "Moment of inertia (Ixx) measures a section's resistance to bending deflection, expressed in cm⁴. Higher Ixx means less deflection under the same load. IS 800:2007 Table 6 sets deflection limits by member type (for example span/300 under live load for typical floor beams). The deflection formula δ = WL³/(48EI) shows that doubling Ixx halves the deflection — making it the key parameter for serviceability checks."
          },
          {
            q: "How many ISMB 200 beams fit in one tonne?",
            a: "ISMB 200 weighs 25.4 × 12 = 304.8 kg per 12m piece, so one tonne is about 3.3 pieces — i.e. 3 full pieces (914.4 kg) per tonne. Mills commonly supply around 12m lengths; stockists cut 6m and custom lengths."
          },
          {
            q: "What is radius of gyration (rxx, ryy)?",
            a: "Radius of gyration r = √(I/A) — it is used in column design for buckling checks. The slenderness ratio λ = Effective Length / r determines the design compressive stress from IS 800:2007 Table 9 (buckling classes a–d). For I-sections used as columns, the minor-axis ryy is usually the governing value because the section is more slender about that axis. Lower ryy means the column will buckle at a lower load unless bracing is provided."
          },
        ]}
      />
      
      <RelatedCalcs currentId="is808" />
    </div>
  );
}