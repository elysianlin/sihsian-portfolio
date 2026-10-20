import type { LabReport } from "@/types/report";

export const grignardReport: LabReport = {
  slug: "grignard-synthesis-triphenylmethanol",
  course: "CHEM 352L — Organic Chemistry Laboratory",
  title: "Grignard Reaction with a Ketone",
  subtitle: "Two-week synthesis and characterization of triphenylmethanol",
  performed: "October 6 & 13, 2026",
  reported: "October 13, 2026",
  pdfUrl:
    "https://storage.helloreaddy.io/project_files/f68dbe54-507b-4a77-8cd7-aa2f49de1067/a4a213f3-9ea6-47ea-b043-464dc83b0fc3_chem352-2.pdf",
  keywords: ["Grignard reagent", "Triphenylmethanol", "TLC", "IR spectroscopy", "Melting point"],
  teaser:
    "An air-sensitive Grignard addition built from bromobenzene and benzophenone, then purified with ligroin washes and identified by TLC, melting point, and IR.",
  abstract:
    "Phenylmagnesium bromide was prepared from bromobenzene and magnesium in diethyl ether, allowed to react with benzophenone, and hydrolyzed with aqueous HCl to give triphenylmethanol. The crude product (0.061 g) was examined by thin-layer chromatography (TLC), which showed a major spot at Rf = 0.703 (triphenylmethanol) and a minor spot at Rf = 0.991 (biphenyl). Two ligroin (petroleum ether) washes removed the nonpolar biphenyl, leaving 0.058 g of purified solid with a single recorded Rf of 0.655. The reagent amounts were 0.720 mmol bromobenzene, 0.864 mmol magnesium, and 0.582 mmol benzophenone, so benzophenone was the limiting reagent and the theoretical yield was 0.1514 g. The percent yield of purified product was 38.3 % (± 0.8 percentage points from balance readability alone). The product melted at 161 °C (literature 164 °C), and its infrared spectrum showed an O–H stretch, aromatic C–H and C=C absorptions, and out-of-plane bending bands characteristic of a monosubstituted benzene ring, with no strong carbonyl band to indicate leftover benzophenone. The slightly low melting point and moderate yield point to a small amount of residual impurity and to losses in the Grignard formation, aqueous workup, and ligroin washes.",
  tone: "accent",
  image:
    "https://readdy.ai/api/search-image?query=Paper%20collage%20illustration%20of%20an%20oven-dried%20three-neck%20round%20bottom%20flask%20with%20a%20reflux%20condenser%20and%20a%20calcium%20chloride%20drying%20tube%2C%20pale%20yellow%20solution%20inside%20and%20white%20crystals%20on%20a%20pleated%20filter%20paper%2C%20butter%20yellow%20and%20warm%20ochre%20paper%20textures%2C%20flat%20editorial%20cut%20paper%20art%2C%20warm%20diffused%20light%2C%20minimal%20organic%20synthesis%20aesthetic%2C%20visible%20paper%20grain&width=900&height=610&seq=grignard-report-cover-01&orientation=landscape&nocache=true",
  imageAlt: "Paper collage illustration of a reflux apparatus and white crystals",
  metrics: [
    { value: "38.3 %", label: "Percent yield", note: "0.058 g purified" },
    { value: "0.1514 g", label: "Theoretical yield", note: "benzophenone limiting" },
    { value: "161 °C", label: "Melting point", note: "literature 164 °C" },
    { value: "0.703", label: "Rf, crude product", note: "biphenyl at 0.991" },
  ],
  sections: [
    {
      id: "introduction",
      label: "01",
      title: "Introduction & Objectives",
      blocks: [
        {
          type: "paragraph",
          text: "Grignard reagents are organomagnesium halides, R–MgX, formed when an organic halide reacts with magnesium metal in an ether solvent. The carbon bonded to magnesium carries a partial negative charge, so a Grignard reagent behaves as a strong carbon nucleophile and as a strong base. This dual reactivity governs both the usefulness of the reaction and the precautions that must be taken: as a nucleophile it adds to the electrophilic carbon of a carbonyl group, forming a new carbon–carbon bond; as a base it is destroyed immediately by any acidic hydrogen, including the hydrogen of water.",
        },
        {
          type: "paragraph",
          text: "In this experiment phenylmagnesium bromide was prepared from bromobenzene and then treated with benzophenone, a diaryl ketone. Addition of the phenyl nucleophile to the carbonyl carbon gives a magnesium alkoxide salt, and aqueous acid protonates this salt to give the tertiary alcohol triphenylmethanol. A competing coupling reaction produces biphenyl, a nonpolar impurity, so the crude product was assessed by TLC, purified by washing with ligroin, and characterized by melting point and infrared spectroscopy.",
        },
        {
          type: "numbers",
          items: [
            "Prepare phenylmagnesium bromide under anhydrous conditions.",
            "React the Grignard reagent with benzophenone and hydrolyze the alkoxide.",
            "Assess crude purity by TLC and remove biphenyl by washing with ligroin.",
            "Identify the limiting reagent and calculate theoretical and percent yields.",
            "Characterize the purified product by melting point and IR spectroscopy.",
          ],
        },
        {
          type: "callout",
          label: "Hypothesis",
          text: "If phenylmagnesium bromide is formed under dry conditions and reacted with benzophenone, triphenylmethanol will form as the major product with biphenyl as a minor nonpolar by-product. The product should have a lower TLC Rf than biphenyl, biphenyl should be removed by ligroin washes, and the purified solid should melt near 164 °C and show an O–H stretch but no C=O stretch in the IR.",
        },
      ],
    },
    {
      id: "theory",
      label: "02",
      title: "Background & Theory",
      blocks: [
        {
          type: "paragraph",
          text: "Magnesium metal is oxidized at its surface by insertion into the carbon–bromine bond. Magnesium ribbon is covered by a layer of magnesium oxide that blocks the reaction, so a small crystal of iodine was added to expose fresh metal. The reaction has an induction period; formation of a slightly cloudy solution indicates the reaction has started, and the purple iodine color fades as the iodine is consumed.",
        },
        {
          type: "formula",
          lines: ["C6H5Br + Mg --(Et2O)--> C6H5MgBr", "C6H5MgBr + H2O → C6H6 + Mg(OH)Br"],
        },
        {
          type: "paragraph",
          text: "Diethyl ether is the standard solvent because it does not react with the Grignard reagent, its oxygen lone pairs coordinate to magnesium and stabilize the reagent, it dissolves the organic starting materials and the organomagnesium intermediate, its low boiling point (34.6 °C) allows a gentle, controllable reflux, and it is easily removed at the end. Because ether evaporates during reflux, solvent was added as needed to keep the liquid level constant.",
        },
        {
          type: "paragraph",
          text: "Water is a far stronger acid than the benzene C–H bond, so it protonates the Grignard reagent immediately. Any moisture on the glassware therefore destroys nucleophile before it can react with the ketone and lowers the yield, with benzene as the by-product. For this reason the glassware was oven-dried and cooled in a desiccator, and a drying tube of blue (anhydrous) CaCl2 protected the apparatus from atmospheric moisture.",
        },
        {
          type: "paragraph",
          text: "The carbonyl carbon of benzophenone is electrophilic because oxygen is more electronegative than carbon. The phenyl carbon of the Grignard reagent attacks this carbon, the carbon–oxygen pi bond shifts onto oxygen, and an insoluble magnesium alkoxide forms. Aqueous acid then protonates the alkoxide and dissolves the magnesium salts in the aqueous layer.",
        },
        {
          type: "formula",
          lines: [
            "C6H5MgBr + (C6H5)2C=O → (C6H5)3C-OMgBr",
            "(C6H5)3C-OMgBr + H3O+ → (C6H5)3C-OH + Mg2+ + Br- + H2O",
          ],
        },
        {
          type: "paragraph",
          text: "Biphenyl forms when the Grignard reagent couples with unreacted bromobenzene, or when phenyl radicals formed at the metal surface combine. It is favored when bromobenzene is added too quickly or when solvent is allowed to boil away during reflux. Biphenyl is nonpolar, whereas triphenylmethanol has a polar, hydrogen-bonding O–H group. That difference explains both the TLC behavior and the purification: on a polar silica plate the nonpolar biphenyl travels with the methylene chloride (high Rf) while the alcohol is retained more strongly (lower Rf).",
        },
        {
          type: "formula",
          lines: ["Rf = distance traveled by compound / distance traveled by solvent front"],
        },
        {
          type: "paragraph",
          text: "Ligroin is a mixture of nonpolar hydrocarbons, so it dissolves biphenyl readily but dissolves little triphenylmethanol, which can therefore be washed free of biphenyl while remaining as a solid. Benzophenone is more polar and is not removed as well by ligroin, so it would be detected by its carbonyl absorption in the IR spectrum.",
        },
        {
          type: "paragraph",
          text: "A pure crystalline compound melts sharply at its literature temperature, and impurities lower and broaden the melting range. In the IR spectrum, triphenylmethanol should show a broad O–H stretch near 3200–3600 cm-1, aromatic sp2 C–H stretching near 3030 cm-1, aromatic C=C stretching near 1450–1600 cm-1, a C–O stretch of the tertiary alcohol, and strong out-of-plane C–H bending bands near 760 and 700 cm-1 for monosubstituted benzene rings. There is no carbonyl group in the product, so a strong band near 1650 cm-1 would indicate contamination.",
        },
        {
          type: "paragraph",
          text: "Triphenylmethanol has the formula C19H16O and a molar mass of 260.33 g/mol. The laboratory mass spectrum shows a base peak at m/z = 243, with the protonated molecule [M+H]+ expected at 261. The peak at 243 is explained by loss of water from the protonated alcohol, giving the triphenylmethyl (trityl) cation, which is extremely stable because its positive charge is delocalized over three phenyl rings.",
        },
      ],
    },
    {
      id: "procedure",
      label: "03",
      title: "Materials & Procedure",
      blocks: [
        {
          type: "bullets",
          items: [
            "Chemicals: bromobenzene, magnesium ribbon, iodine (one small crystal), benzophenone, anhydrous diethyl ether, 3 M HCl, anhydrous Na2SO4, methylene chloride (TLC mobile phase), ligroin (petroleum ether), blue litmus paper, silica TLC plates, and blue anhydrous CaCl2.",
            "Equipment: 5 mL and 3 mL conical vials, two screw-cap vials, Claisen adapter and head, septum with lid, drying tube, spin vane, 1.0 mL syringe, hot plate, drying oven, desiccator, milligram balance, centrifuge tube, Pasteur pipets, beaker, TLC chamber, melting-point apparatus, and an Agilent ATR-IR.",
            "Safety: goggles, lab coat, and gloves worn throughout. Diethyl ether is extremely flammable, volatile, and can form explosive peroxides, so it was kept in the hood away from ignition sources and the apparatus was never heated as a closed system. Iodine is toxic to aquatic life and was not poured down the drain.",
          ],
        },
        {
          type: "steps",
          items: [
            {
              title: "Week 1 — Anhydrous setup",
              text: "Glassware was dried in the oven for 15 min and cooled in a desiccator. A dried, tared 3 mL vial with a spin vane was attached to the Claisen adapter; one head carried a drying tube of blue CaCl2 and the other a septum. About 5 mL of diethyl ether was reserved in a dried 5 mL vial.",
            },
            {
              title: "Week 1 — Forming the Grignard reagent",
              text: "Magnesium ribbon (21 mg) cut into very small pieces, a small iodine crystal, and about 0.1 mL of ether were added to the reaction vial. Bromobenzene (113 mg, 76 µL) was dissolved in about 0.4 mL of ether and drawn into a 1.0 mL syringe inserted through the septum without depressing the plunger.",
            },
            {
              title: "Week 1 — Initiation and reflux",
              text: "With slow stirring, 6–8 drops of bromobenzene solution were added to initiate the reaction (slight cloudiness), then the rest over 3–5 minutes with an ether rinse. The mixture was heated at gentle reflux until the magnesium disappeared, for no more than 30 min, adding ether to keep the solvent level constant.",
            },
            {
              title: "Week 1 — Addition and workup",
              text: "Benzophenone (0.106 g) in about 0.3 mL of anhydrous ether was added through the septum over about 30 s so the mixture refluxed no more than gently. After 2–3 min of stirring, the alkoxide was hydrolyzed by dropwise addition of 3 M HCl until the lower aqueous layer tested acidic on blue litmus paper.",
            },
            {
              title: "Week 1 — Extraction",
              text: "The mixture was shaken and vented, the layers separated, and the aqueous layer extracted with three 0.5 mL portions of ether. The combined organic layers were dried with anhydrous Na2SO4 until clear and transferred to a tared beaker (49.547 g) to evaporate for a week.",
            },
            {
              title: "Week 2 — Purification and characterization",
              text: "The beaker with crude product was weighed and analyzed by TLC on silica with methylene chloride. Two 2 mL portions of ligroin were added, the liquid pipetted off each time, and the remaining solid was checked by TLC, air-dried, and weighed. Melting point was measured and an ATR-IR spectrum (16 scans, 4 cm-1 resolution, 650–4000 cm-1) was recorded.",
            },
          ],
        },
      ],
    },
    {
      id: "results",
      label: "04",
      title: "Results",
      blocks: [
        {
          type: "table",
          caption: "Table 1 — Masses recorded in the laboratory",
          headers: ["Quantity", "Value", "Notes"],
          rows: [
            ["Magnesium ribbon", "0.021 g", "Procedure suggests 18 mg"],
            ["Bromobenzene", "113 mg (76 µL)", "Density 1.495 g/mL"],
            ["Benzophenone", "0.106 g", "Procedure suggests 105 mg"],
            ["Tared reaction vial", "20.191 g", "Vial + spin vane 20.816 g"],
            ["Tared beaker", "49.547 g", "Before evaporation of ether"],
            ["Beaker + crude product", "49.608 g", "After ether evaporated"],
            ["Crude product", "0.061 g", "Difference of the two beaker masses"],
            ["Purified triphenylmethanol", "0.058 g", "After two ligroin washes"],
          ],
          align: ["left", "right", "left"],
        },
        {
          type: "table",
          caption: "Table 2 — Reagent and product table",
          headers: ["Compound", "MW (g/mol)", "Amount", "mmol", "Lit. m.p. (°C)", "Exp. m.p. (°C)"],
          rows: [
            ["Bromobenzene", "157.01", "113 mg", "0.720", "—", "—"],
            ["Magnesium", "24.305", "21 mg", "0.864", "—", "—"],
            ["Iodine", "253.81", "small crystal", "—", "—", "—"],
            ["Benzophenone", "182.22", "106 mg", "0.582", "48–49", "—"],
            ["Triphenylmethanol", "260.33", "58 mg", "0.223", "164", "161"],
            ["Biphenyl (by-product)", "154.21", "—", "—", "69–71", "—"],
          ],
          align: ["left", "right", "right", "right", "right", "right"],
        },
        {
          type: "table",
          caption: "Table 3 — TLC results on silica with methylene chloride as the mobile phase",
          headers: ["Plate", "Spot", "Distance (cm)", "Rf", "Lit. Rf (manual)"],
          rows: [
            ["Crude (front 5.55 cm)", "Triphenylmethanol (large)", "3.90", "0.703", "0.6"],
            ["Crude (front 5.55 cm)", "Biphenyl (small)", "5.50", "0.991", "0.9"],
            ["Purified (front 6.11 cm)", "Triphenylmethanol", "4.0", "0.655", "0.6"],
          ],
          align: ["left", "left", "right", "right", "right"],
        },
        {
          type: "paragraph",
          text: "After two ligroin washes only the triphenylmethanol spot is reported, because only one Rf was recorded for the purified solid. The measured Rf values are somewhat higher than the manual values but in the correct order and spacing, and Rf depends on the plate, chamber saturation, and spotting, so exact agreement is not expected.",
        },
        {
          type: "table",
          caption: "Table 4 — Mass and yield of product at each stage, relative to the theoretical yield",
          headers: ["Stage", "Mass (g)", "mmol Ph3COH", "Percent of theoretical"],
          rows: [
            ["Theoretical (benzophenone limiting)", "0.1514", "0.582", "100"],
            ["Crude (before ligroin)", "0.061", "0.234", "40.3"],
            ["Purified (after ligroin)", "0.058", "0.223", "38.3"],
          ],
          align: ["left", "right", "right", "right"],
        },
        {
          type: "table",
          caption: "Table 5 — Diagnostic IR absorptions of triphenylmethanol",
          headers: ["Assignment", "Approx. position (cm-1)", "Comment"],
          rows: [
            ["O–H stretch (alcohol)", "3400–3450", "Broad; expected 3200–3600"],
            ["sp2 C–H stretch (aromatic)", "~3050", "Expected near 3030"],
            ["C=C stretch (aromatic ring)", "~1600", "Weak band, circled in notebook"],
            ["C–O stretch (tertiary alcohol)", "~1000–1200", "Expected for the C–OH bond"],
            ["Out-of-plane C–H bend", "~760 and ~700", "Monosubstituted benzene pattern"],
            ["C=O stretch (benzophenone)", "none observed", "Would be strong near 1650"],
          ],
          align: ["left", "right", "left"],
        },
        {
          type: "paragraph",
          text: "The purified product melted at 161 °C, which is 3 °C below the literature value of 164 °C (1.8 % lower). Only a single temperature was recorded, not a range, so the breadth of melting cannot be judged.",
        },
      ],
    },
    {
      id: "calculations",
      label: "05",
      title: "Calculations",
      blocks: [
        {
          type: "paragraph",
          text: "Moles of each reagent were calculated from the recorded masses and molar masses. The notebook entry of 0.72 mol for bromobenzene corresponds to 0.72 mmol.",
        },
        {
          type: "formula",
          lines: [
            "n(PhBr) = 0.113 g / 157.01 g/mol = 0.720 mmol",
            "n(Mg) = 0.021 g / 24.305 g/mol = 0.864 mmol",
            "n(Ph2CO) = 0.106 g / 182.22 g/mol = 0.582 mmol",
          ],
        },
        {
          type: "paragraph",
          text: "Bromobenzene and magnesium react 1:1 to form the Grignard reagent, and bromobenzene is the smaller amount, so at most 0.720 mmol of PhMgBr can form (magnesium is in 1.20-fold excess). Because 0.720 mmol of Grignard reagent exceeds the 0.582 mmol of benzophenone, benzophenone is the limiting reagent and the Grignard reagent is in 1.24-fold excess provided it forms completely.",
        },
        {
          type: "formula",
          lines: [
            "m(theor) = 0.582 mmol × 260.33 g/mol / 1000 = 0.1514 g",
            "n(Ph3COH) = 0.058 g / 260.33 g/mol = 0.223 mmol",
            "% yield = (0.058 / 0.1514) × 100 = 38.3 %",
            "% yield (crude) = (0.061 / 0.1514) × 100 = 40.3 %",
          ],
        },
        {
          type: "formula",
          lines: [
            "u(yield)/yield = √[(0.001/0.058)^2 + (0.001/0.106)^2] = 0.020",
            "u(yield) = 0.020 × 38.3 = 0.8 percentage points",
            "m(lost) = 0.061 - 0.058 = 0.003 g (4.9 % of crude mass)",
          ],
        },
        {
          type: "table",
          caption: "Table 6 — Mole ratios of the reagents relative to benzophenone (1.00)",
          headers: ["Reagent", "mmol", "Equivalents vs. Ph2CO"],
          rows: [
            ["Benzophenone (limiting)", "0.582", "1.00"],
            ["Bromobenzene", "0.720", "1.24"],
            ["Magnesium", "0.864", "1.49"],
          ],
          align: ["left", "right", "right"],
        },
        {
          type: "paragraph",
          text: "Using 21 mg of magnesium rather than the suggested 18 mg (0.741 mmol) increased the excess of magnesium over bromobenzene from 1.03 to 1.20 equivalents. Because bromobenzene is the limiting source of phenyl groups in the Grignard step, extra magnesium cannot give more product and may remain as unreacted metal.",
        },
      ],
    },
    {
      id: "discussion",
      label: "06",
      title: "Discussion & Analysis",
      blocks: [
        {
          type: "paragraph",
          text: "The synthesis gave a white solid whose TLC behavior, melting point, and IR spectrum are consistent with triphenylmethanol. The crude mixture showed a large spot at Rf = 0.703 and a small spot at Rf = 0.991. The lower spot is triphenylmethanol and the upper spot is biphenyl, as predicted by polarity: the hydroxyl group of triphenylmethanol interacts with the polar silica gel, whereas biphenyl has no polar group and travels almost with the solvent front. After two ligroin washes only one Rf (0.655) was recorded for the product, consistent with removal of biphenyl.",
        },
        {
          type: "callout",
          label: "Where the yield went",
          text: "The 3 mg lost in the ligroin washes is only 4.9 % of the crude product, which indicates the crude material was already mostly triphenylmethanol and that purification was not the main reason for the moderate yield. The main losses therefore probably occurred earlier in the procedure.",
        },
        {
          type: "bullets",
          items: [
            "Destruction of the Grignard reagent by traces of water on the glassware, in the solvent, or from the air, which gives benzene and removes nucleophile.",
            "Biphenyl formation by coupling, which consumes phenyl groups and bromobenzene.",
            "Incomplete formation of PhMgBr if initiation was slow, reflux was shortened, or ether was lost by evaporation.",
            "Mechanical losses during transfers between vials, in the aqueous extraction, and during evaporation of ether in the beaker.",
            "Loss in the ligroin washes: 0.003 g (4.9 % of the crude) left in solution as dissolved biphenyl and a little dissolved product.",
          ],
        },
        {
          type: "paragraph",
          text: "Because the scale of the reaction is very small (58 mg of product), even a few milligrams lost in a transfer corresponds to several percent of the yield. The notebook does not record observations of reaction initiation, the pink color, or the alkoxide solid, so it is not possible to say from the record which of these effects was the largest.",
        },
        {
          type: "paragraph",
          text: "The melting point of 161 °C is 3 °C below the literature value and below the 162–165 °C range that indicates good purity. A depressed melting point is the usual sign of impurity; likely contaminants are a small amount of biphenyl or benzophenone, residual ligroin or ether, or incomplete drying. Because only a single temperature was recorded, thermometer calibration or heating rate may also contribute.",
        },
        {
          type: "paragraph",
          text: "The IR spectrum supports a largely pure product: the O–H band confirms the alcohol, the aromatic C–H and C=C bands and the strong out-of-plane bends near 760 and 700 cm-1 confirm monosubstituted benzene rings, and the absence of a strong carbonyl band near 1650 cm-1 shows that no appreciable benzophenone remains. IR is, however, not very sensitive to small amounts of biphenyl, which has no distinct functional-group bands, so the melting point and TLC are more informative about that impurity.",
        },
        {
          type: "paragraph",
          text: "The posted mass spectrum agrees with the structure: the base peak at m/z = 243 corresponds to loss of OH from the alcohol (equivalently, loss of water from [M+H]+ at 261), giving the very stable triphenylmethyl cation. The molecular ion at 260 is therefore expected to be weak or absent. The hypothesis was largely supported: triphenylmethanol was the major product, biphenyl was a minor nonpolar by-product that appeared at higher Rf and was removed by the ligroin washes, and the product showed an O–H band and no C=O band. The melting point, however, was 3 °C lower than predicted.",
        },
        {
          type: "paragraph",
          text: "To raise the yield, the glassware and ether should be kept scrupulously dry, the reagents should be weighed so that benzophenone is not limiting unless that is intended, bromobenzene should be added slowly to minimize biphenyl, and the solvent level should be maintained during reflux. Observations during the reaction should be recorded, the melting range should be recorded rather than a single value, and a second TLC of the purified product beside a biphenyl standard would confirm one-spot purity.",
        },
      ],
    },
  ],
  takeaways: [
    "Two ligroin washes removed the biphenyl impurity, leaving a single spot on the purified TLC plate.",
    "The absence of a carbonyl band near 1650 cm-1 confirmed that no appreciable benzophenone remained.",
    "The moderate 38.3 % yield is typical of a small-scale Grignard reaction where moisture and mechanical losses dominate.",
  ],
};