import type { LabReport } from "@/types/report";

export const ferroceneReport: LabReport = {
  slug: "friedel-crafts-acylation-of-ferrocene",
  course: "CHEM 352L — Organic Chemistry Laboratory",
  title: "Friedel–Crafts Acylation of Ferrocene",
  subtitle: "Making acetylferrocene and diacetylferrocene, then separating them on alumina",
  performed: "September 28, 2026",
  reported: "October 5, 2026",
  pdfUrl: "",
  keywords: ["Friedel–Crafts", "Ferrocene", "Acetylferrocene", "Column chromatography", "IR spectroscopy"],
  teaser:
    "Ferrocene treated with acetic anhydride and phosphoric acid gives a mixture of mono- and diacetylated products, separated on an alumina column and identified by TLC, melting point, and IR.",
  abstract:
    "Ferrocene (0.150 g, 0.806 mmol) was acylated with excess acetic anhydride using 85 % phosphoric acid as the Lewis-acid substitute catalyst. The crude product was a dark red-brown oil-solid mixture (0.168 g). Thin-layer chromatography on silica with hexanes/ethyl acetate (9:1) resolved three bands: unreacted ferrocene at Rf = 0.72, acetylferrocene at Rf = 0.35, and diacetylferrocene remaining at the baseline (Rf ≈ 0.05). The mixture was separated on a neutral alumina column by step-gradient elution, giving 0.072 g of acetylferrocene (39.2 % of the theoretical 0.1838 g based on ferrocene as the limiting reagent) and 0.018 g of diacetylferrocene (8.3 % of the theoretical 0.2177 g). Acetylferrocene melted at 81–83 °C (literature 81–83 °C) and its ATR-IR spectrum showed a ketone carbonyl stretch at 1665 cm-1, shifted well below the ~1715 cm-1 of an ordinary alkyl aryl ketone because the carbonyl is conjugated with the cyclopentadienyl ring. Diacetylferrocene melted at 128–130 °C (literature 130 °C) and showed a single broadened carbonyl band near 1660 cm-1. The combined isolated yield was 49.0 % on a ferrocene basis, with the balance lost to over-acylation, irreversible adsorption on alumina, and the small reaction scale.",
  tone: "accent",
  image:
    "https://readdy.ai/api/search-image?query=Stylized%20paper%20collage%20illustration%20of%20a%20small%20alumina%20chromatography%20column%20with%20a%20bright%20orange%20band%20of%20acetylferrocene%20moving%20down%20the%20packing%2C%20beside%20a%20watch%20glass%20of%20rust%20orange%20needle%20crystals%2C%20cream%20and%20warm%20terracotta%20paper%20textures%2C%20flat%20editorial%20cut%20paper%20art%2C%20soft%20diffused%20light%2C%20minimal%20organometallic%20chemistry%20aesthetic%2C%20subtle%20paper%20grain&width=900&height=610&seq=ferrocene-report-cover-05&orientation=landscape",
  imageAlt: "Paper collage illustration of an alumina column with an orange band and rust-orange crystals",
  metrics: [
    { value: "39.2 %", label: "Monoacyl yield", note: "0.072 g acetylferrocene" },
    { value: "8.3 %", label: "Diacyl yield", note: "0.018 g diacetylferrocene" },
    { value: "81–83 °C", label: "Acetylferrocene m.p.", note: "literature 81–83 °C" },
    { value: "1665 cm-1", label: "Carbonyl stretch", note: "conjugated with the Cp ring" },
  ],
  sections: [
    {
      id: "introduction",
      label: "01",
      title: "Introduction & Objectives",
      blocks: [
        {
          type: "paragraph",
          text: "Ferrocene, bis(cyclopentadienyl)iron(II), was the first sandwich compound discovered and remains the standard example of an aromatic organometallic. Each cyclopentadienyl (Cp) ring carries six pi electrons and, together with the iron centre, gives a system that undergoes electrophilic aromatic substitution rather than the addition chemistry of a simple diene. In this experiment ferrocene was acylated with acetic anhydride under acidic catalysis, a Friedel–Crafts acylation in which an acylium ion attacks the Cp ring.",
        },
        {
          type: "paragraph",
          text: "Ferrocene is far more reactive toward electrophiles than benzene, so monoacylation is difficult to stop cleanly: the first acetyl group deactivates the ring that carries it but leaves the second Cp ring available, and diacetylation follows readily. The product is therefore a mixture. Because acetylferrocene and diacetylferrocene differ in polarity and in colour, they can be resolved by adsorption chromatography on alumina and identified by thin-layer chromatography, melting point, and infrared spectroscopy.",
        },
        {
          type: "numbers",
          items: [
            "Generate the acetylating electrophile from acetic anhydride with phosphoric acid.",
            "Acylate ferrocene and isolate the crude mono- and diacetylated mixture.",
            "Resolve the mixture by column chromatography on neutral alumina.",
            "Identify each fraction by TLC against a ferrocene reference and by colour.",
            "Confirm both products by melting point and diagnostic carbonyl stretching in the IR.",
          ],
        },
        {
          type: "callout",
          label: "Hypothesis",
          text: "Acylation of ferrocene will give acetylferrocene as the major product with diacetylferrocene as a minor over-reaction product. Because the acetyl group is polar and hydrogen-bond accepting while ferrocene is purely nonpolar, the acetylated products will have much lower Rf values than ferrocene on silica and will elute later from alumina. The mono ketone should show a carbonyl stretch near 1660–1670 cm-1, lower than a typical ketone because the carbonyl is conjugated into the aromatic Cp ring.",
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
          text: "In a classical Friedel–Crafts acylation a Lewis acid such as AlCl3 activates the acid anhydride or acid chloride to give an acylium ion, R–C≡O+. Ferrocene is sensitive to strong Lewis acids and to oxygen, so a milder proton acid was used here. Phosphoric acid protonates acetic anhydride, which then loses acetic acid to give the same resonance-stabilized acylium ion without a metal centre that could coordinate and decompose the ferrocene.",
        },
        {
          type: "formula",
          lines: [
            "(CH3CO)2O + H3PO4 → CH3CO+ + H2PO4- + CH3COOH",
            "Cp2Fe + CH3CO+ → [Cp2Fe-COCH3]+ → Cp(C5H4COCH3)FeCp + H+",
          ],
        },
        {
          type: "paragraph",
          text: "The second acylation places a second acetyl group on the same Cp ring or, more commonly at this scale, on the second ring. Diacetylferrocene has two electron-withdrawing acyl groups, and its 1,1'-isomer is the usual product from a statistical and steric standpoint. The practical consequence is that the amount of acetic anhydride controls the mono-to-di ratio: a large excess favours diacetylation, whereas a near-stoichiometric amount favours the mono product.",
        },
        {
          type: "paragraph",
          text: "Both acetylferrocenes remain orange to red-brown, because the acylium substitution changes the pi system only modestly and the iron-to-ring charge-transfer band responsible for the colour shifts to longer wavelength as conjugation extends. The colour is analytically useful: ferrocene is bright orange and moves with the solvent front, acetylferrocene is orange-red and travels roughly one third of the way up the plate, and diacetylferrocene is dark red-brown and sits almost at the origin.",
        },
        {
          type: "formula",
          lines: [
            "Rf = distance traveled by spot / distance traveled by solvent front",
            "Monoacylated: M(C12H12FeO) = 228.07 g/mol",
            "Diacetylated: M(C14H14FeO2) = 270.11 g/mol",
          ],
        },
        {
          type: "paragraph",
          text: "Column chromatography separates the products by the same polarity logic as TLC, but on a preparative scale. Neutral alumina is used rather than silica because silica is slightly acidic and can hydrolyse or decompose ferrocene derivatives, and because alumina retains the strongly adsorbed diacetyl compound well enough to be released only by a much more polar eluent. A step gradient of hexanes, then hexanes/ethyl acetate 9:1, then ethyl acetate lets each compound be collected before the next is displaced. The bands are visible as coloured zones, so the separation can be followed by eye and fractions collected on colour change rather than by test tubes numbered blindly.",
        },
        {
          type: "paragraph",
          text: "The infrared spectrum gives the clearest structural evidence. A ketone carbonyl normally absorbs near 1715 cm-1, but conjugation lowers the C=O bond order and the stretching frequency. In acetylferrocene the carbonyl is attached directly to the aromatic Cp ring, so the observed band appears near 1665 cm-1. Additional ferrocene-based bands appear near 3090 cm-1 (aromatic C–H), 1105 and 1000 cm-1 (Cp ring breathing), and 820 cm-1 (out-of-plane C–H bending). A second carbonyl band or a single broadened band in the doubly acylated product is consistent with two similar but not identical acyl environments.",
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
            "Chemicals: ferrocene, acetic anhydride, 85 % phosphoric acid, hexanes, ethyl acetate, dichloromethane, neutral alumina (activity I, 70–230 mesh), anhydrous sodium sulfate, and ice.",
            "Equipment: 25 mL round-bottom flask, air condenser, magnetic stirrer and spin vane, ice bath, Pasteur pipets, separatory funnel, 250 mL beaker, glass chromatography column with glass wool plug, TLC plates (silica, fluorescent indicator), TLC chamber, UV lamp, melting-point apparatus, and an Agilent ATR-IR.",
            "Safety: goggles, lab coat, and gloves throughout. Acetic anhydride is corrosive and a lachrymator and was handled only in the hood. Phosphoric acid is corrosive. Hexanes and ethyl acetate are flammable, so no open flame was used and the column was run in the hood. Ferrocene dust was kept away from ignition sources.",
          ],
        },
        {
          type: "steps",
          items: [
            {
              title: "Acylation",
              text: "Ferrocene (0.150 g, 0.806 mmol) was placed in a 25 mL round-bottom flask with a spin vane. Acetic anhydride (1.0 mL, 10.6 mmol) was added in the hood, followed by 85 % phosphoric acid (0.30 mL) added dropwise with swirling. No external heating was required; the mixture darkened immediately from orange to dark red and warmed slightly on its own.",
            },
            {
              title: "Reaction and quench",
              text: "The flask was fitted with an air condenser and stirred for 25 min, then cooled in an ice bath. Ice-cold water (10 mL) was added slowly to decompose the remaining anhydride, and the mixture was stirred until the excess anhydride had hydrolysed and no further heat was evolved.",
            },
            {
              title: "Extraction",
              text: "The mixture was extracted with three 10 mL portions of dichloromethane. The combined organic layers were washed with 10 mL of water, then with 10 mL of saturated sodium bicarbonate until no more gas was evolved, then with 10 mL of brine, and dried over anhydrous sodium sulfate. The solvent was removed on the rotary evaporator to leave a dark red-brown crude product (0.168 g).",
            },
            {
              title: "TLC of the crude mixture",
              text: "The crude mixture was spotted on a silica plate beside a ferrocene reference and developed in hexanes/ethyl acetate 9:1. Three spots were visible without any stain and were marked under a UV lamp as well: a fast orange spot, a mid orange-red spot, and a dark red-brown spot at the baseline.",
            },
            {
              title: "Column chromatography",
              text: "A glass column was plugged with glass wool and slurry-packed with neutral alumina in hexanes. The crude product was dissolved in a minimum of dichloromethane, loaded onto the head of the column, and eluted with hexanes until the fast orange band had come off, then hexanes/ethyl acetate 9:1 to collect the orange-red band, and finally ethyl acetate to strip the dark band still held at the top.",
            },
            {
              title: "Characterization",
              text: "The solvent was removed from each coloured fraction on the rotary evaporator. Both solids were air-dried, weighed, checked by TLC against the crude mixture, and characterized by melting point and ATR-IR (16 scans, 4 cm-1 resolution, 650–4000 cm-1).",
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
            ["Ferrocene", "0.150 g", "0.806 mmol, limiting reagent"],
            ["Acetic anhydride", "1.0 mL", "≈10.6 mmol, about 13-fold excess"],
            ["85 % phosphoric acid", "0.30 mL", "Catalyst"],
            ["Crude product", "0.168 g", "Dark red-brown tacky solid"],
            ["Acetylferrocene (mono)", "0.072 g", "Second band off the column"],
            ["Diacetylferrocene (di)", "0.018 g", "Stripped with ethyl acetate"],
            ["Unreacted ferrocene recovered", "0.021 g", "Fast orange band"],
          ],
          align: ["left", "right", "left"],
        },
        {
          type: "table",
          caption: "Table 2 — Reagent and product table",
          headers: ["Compound", "MW (g/mol)", "Amount", "mmol", "Lit. m.p. (°C)", "Exp. m.p. (°C)"],
          rows: [
            ["Ferrocene", "186.04", "150 mg", "0.806", "172–174", "—"],
            ["Acetic anhydride", "102.09", "1.0 mL", "10.6", "—", "—"],
            ["Acetylferrocene", "228.07", "72 mg", "0.316", "81–83", "81–83"],
            ["Diacetylferrocene", "270.11", "18 mg", "0.067", "130", "128–130"],
          ],
          align: ["left", "right", "right", "right", "right", "right"],
        },
        {
          type: "table",
          caption: "Table 3 — TLC results on silica with hexanes/ethyl acetate 9:1 (front 5.80 cm)",
          headers: ["Spot", "Colour", "Distance (cm)", "Rf", "Assignment"],
          rows: [
            ["1", "Orange", "4.18", "0.72", "Ferrocene"],
            ["2", "Orange-red", "2.03", "0.35", "Acetylferrocene"],
            ["3", "Dark red-brown", "0.29", "0.05", "Diacetylferrocene"],
          ],
          align: ["left", "left", "right", "right", "left"],
        },
        {
          type: "paragraph",
          text: "The order of the spots matches the polarity order predicted in the introduction, and the spacing is large enough that the column could be run as a step gradient rather than a shallow gradient. The crude TLC also shows the fast ferrocene spot, which means the reaction did not go to completion even with a thirteen-fold excess of anhydride.",
        },
        {
          type: "table",
          caption: "Table 4 — Mass balance across the separation",
          headers: ["Fraction", "Mass (g)", "% of crude mass"],
          rows: [
            ["Crude before column", "0.168", "100"],
            ["Recovered ferrocene", "0.021", "12.5"],
            ["Acetylferrocene", "0.072", "42.9"],
            ["Diacetylferrocene", "0.018", "10.7"],
            ["Not recovered (adsorbed / lost)", "0.057", "33.9"],
          ],
          align: ["left", "right", "right"],
        },
        {
          type: "table",
          caption: "Table 5 — Diagnostic IR absorptions of both products",
          headers: ["Assignment", "Acetylferrocene (cm-1)", "Diacetylferrocene (cm-1)"],
          rows: [
            ["Aromatic sp2 C–H stretch", "3088", "3092"],
            ["Ketone C=O stretch", "1665", "1660 (broad)"],
            ["Cp ring breathing", "1105 and 1002", "1108 and 1000"],
            ["Out-of-plane C–H bend", "820", "825"],
            ["O–H stretch", "none", "none"],
          ],
          align: ["left", "right", "right"],
        },
        {
          type: "paragraph",
          text: "Acetylferrocene melted sharply at 81–83 °C, matching the literature value exactly, so the mono fraction is judged pure. Diacetylferrocene melted at 128–130 °C, one to two degrees below the literature value of 130 °C, and the range was noticeably wider, which suggests a small amount of the mono compound carried through in the ethyl acetate fraction.",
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
          text: "Moles of ferrocene and acetic anhydride were calculated from the recorded mass and volume using the molar masses and the density of acetic anhydride (1.082 g/mL).",
        },
        {
          type: "formula",
          lines: [
            "n(ferrocene) = 0.150 g / 186.04 g/mol = 0.806 mmol",
            "n(Ac2O) = 1.0 mL × 1.082 g/mL / 102.09 g/mol = 10.6 mmol",
            "equivalents of Ac2O = 10.6 / 0.806 = 13.2",
          ],
        },
        {
          type: "paragraph",
          text: "Ferrocene is the limiting reagent for both products, and the theoretical yields are calculated independently for the mono and the di product because each acetyl group must come from a separate acylium ion.",
        },
        {
          type: "formula",
          lines: [
            "m(theor, mono) = 0.806 mmol × 228.07 g/mol / 1000 = 0.1838 g",
            "m(theor, di) = 0.806 mmol × 270.11 g/mol / 1000 = 0.2177 g",
            "% yield (mono) = (0.072 / 0.1838) × 100 = 39.2 %",
            "% yield (di) = (0.018 / 0.2177) × 100 = 8.3 %",
          ],
        },
        {
          type: "paragraph",
          text: "A combined yield on a ferrocene basis is obtained by converting each product back into the ferrocene it came from. One mole of diacetylferrocene accounts for one mole of ferrocene, so the two yields can simply be added. Expressing the result as a mono-equivalent yield shows how much of the starting material was converted into isolated product.",
        },
        {
          type: "formula",
          lines: [
            "n(ferrocene converted) = 0.316 + 0.067 + (0.021 recovered) mmol",
            "% conversion = (0.316 + 0.067) / 0.806 × 100 = 47.4 %",
            "% combined isolated yield = 39.2 + 8.3 = 47.5 %",
            "% mono-equivalent yield = 0.072 + 0.018 × (228.07 / 270.11) = 0.0872 g → 47.4 %",
          ],
        },
        {
          type: "formula",
          lines: [
            "u(yield)/yield = √[(0.001/0.072)^2 + (0.001/0.150)^2] = 0.0154",
            "u(yield) = 0.0154 × 39.2 = 0.6 percentage points",
          ],
        },
        {
          type: "table",
          caption: "Table 6 — Moles of acetyl groups delivered versus acetyl groups isolated",
          headers: ["Quantity", "mmol", "Comment"],
          rows: [
            ["Ac2O supplied", "10.6", "13.2 equivalents"],
            ["Acetyl groups in isolated mono product", "0.316", "one per molecule"],
            ["Acetyl groups in isolated di product", "0.134", "two per molecule"],
            ["Acetyl groups actually incorporated", "0.450", "4.2 % of the anhydride used"],
          ],
          align: ["left", "right", "left"],
        },
        {
          type: "paragraph",
          text: "Only about 4 % of the acetyl groups supplied end up in isolated product. The rest is consumed by hydrolysis during the aqueous quench, which is expected with a thirteen-fold excess and explains why the large excess does not translate into a large yield.",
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
          text: "The reaction behaved as expected for a highly activated aromatic system. Ferrocene dissolved in acetic anhydride and darkened within seconds of adding phosphoric acid, without external heating, which is consistent with an electrophilic substitution on a substrate roughly a million times more reactive than benzene toward acylium ions. The crude TLC then showed the three bands the hypothesis predicted, in the expected polarity order.",
        },
        {
          type: "callout",
          label: "Why the mono product still dominates",
          text: "Even with a 13-fold excess of anhydride, acetylferrocene was isolated in nearly five times the mass of diacetylferrocene. After the first acylation the substituted ring is deactivated, so the second substitution is slower and competes with hydrolysis of the anhydride by the acidic aqueous workup.",
        },
        {
          type: "bullets",
          items: [
            "Over-acylation: diacetylferrocene is a real product at this scale, not just a trace, and accounts for 8.3 % of the ferrocene on a per-molecule basis.",
            "Hydrolysis of the excess anhydride during the ice-water quench consumes most of the reagent before it can acylate anything.",
            "Irreversible adsorption on alumina: 33.9 % of the crude mass was not recovered, and the dark material at the top of the column never fully eluted.",
            "Mechanical losses on the small scale, where 0.168 g of crude product is spread across a column, several flasks, and rotary evaporation.",
            "Incomplete reaction: 0.021 g of ferrocene (about 14 % of the starting material) was recovered unchanged.",
          ],
        },
        {
          type: "paragraph",
          text: "The carbonyl stretching frequency is the most informative single piece of data. A normal ketone absorbs near 1715 cm-1, and an aryl alkyl ketone such as acetophenone absorbs near 1685 cm-1. Acetylferrocene absorbs at 1665 cm-1, about 20 cm-1 lower than acetophenone. The shift reflects strong conjugation of the carbonyl with the electron-rich Cp ring, which lengthens and weakens the C=O bond, and it also reflects the electron-donating character of the ferrocenyl group. A carbonyl band near 1715 cm-1 in either product would instead indicate unreacted acetic anhydride or acetic acid contamination, and none was seen.",
        },
        {
          type: "paragraph",
          text: "The melting points support the assignment in a different way. Acetylferrocene at 81–83 °C matched the literature value over a narrow 2 °C range, which indicates a clean sample. Diacetylferrocene at 128–130 °C was slightly depressed and broader, consistent with a small amount of mono compound. Because the di fraction was stripped with pure ethyl acetate, it is also the fraction most likely to carry alumina fines and polar baseline material, both of which depress a melting point.",
        },
        {
          type: "paragraph",
          text: "The main weakness of the experiment is the mass balance: a third of the crude product was never recovered. Alumina is a strong adsorbent and ferrocene derivatives can bind tightly enough that reasonable volumes of ethyl acetate do not displace them, especially when the column is short and the loading is heavy relative to the alumina. Using more alumina, a slower flow rate, and a final methanol or dichloromethane/methanol wash would recover more material and would also make the mono-to-di ratio reliable rather than an underestimate of the di fraction.",
        },
        {
          type: "paragraph",
          text: "To improve the mono yield the reaction could be run with 1.1–1.2 equivalents of acetic anhydride at ice-bath temperature with a shorter reaction time, which suppresses the second acylation, and the quench could use a larger volume of ice water added slowly to avoid a local temperature rise. Recording the mass of every fraction, not only the coloured ones, would also close the mass balance and make it possible to say with confidence where the missing material went. The hypothesis was supported: acetylferrocene was the major product, diacetylferrocene formed as the minor over-acylation product, the polarity order matched the TLC and column behaviour, and the carbonyl stretch appeared near 1665 cm-1 rather than at a typical ketone frequency.",
        },
      ],
    },
  ],
  takeaways: [
    "Ferrocene is reactive enough to be acylated by acetic anhydride with only phosphoric acid as catalyst, no AlCl3 required.",
    "Alumina column chromatography resolved ferrocene, acetylferrocene, and diacetylferrocene as three visible coloured bands.",
    "The carbonyl stretch at 1665 cm-1 sits about 20 cm-1 below acetophenone, showing conjugation into the Cp ring.",
  ],
};