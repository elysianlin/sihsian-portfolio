import type { LabReport } from "@/types/report";

export const manganeseReport: LabReport = {
  slug: "manganese-in-steel-standard-addition",
  course: "CHEM 220L — Quantitative Analysis",
  title: "Manganese in Steel by Standard Addition",
  subtitle:
    "Dissolving three steel portions, oxidizing Mn2+ to permanganate, and calibrating in the matrix itself",
  performed: "September 30 & October 5–7, 2026",
  reported: "October 10, 2026",
  pdfUrl:
    "https://storage.helloreaddy.io/project_files/f68dbe54-507b-4a77-8cd7-aa2f49de1067/55d00111-7ca3-43a7-84b5-6b662ddcd2e5_chem220-5.pdf",
  keywords: ["Standard addition", "Spectrophotometry", "Permanganate", "Steel analysis", "Monte Carlo"],
  teaser:
    "A matrix-heavy steel digest, a permanganate color reaction at 525 nm, and a standard-addition calibration that turned out to disagree with itself by 18 %.",
  abstract:
    "The manganese content of an unknown steel sample was determined by visible spectrophotometry using the method of standard addition. Three portions of about 0.6 g of steel were dissolved in hot 3 M HNO3, treated with ammonium persulfate to oxidize carbon, filtered, and diluted to 250 mL. A 25.00 mL aliquot of each solution was treated with H3PO4 to mask Fe3+ and with KIO4 to oxidize Mn2+ to violet MnO4-, while a second aliquot also received 0.500 mg of standard Mn2+. Absorbances were measured at 525 nm against a reagent blank. The concentration of added manganese in the 50 mL measurement flask was 10.00 µg/mL (1.820 × 10^-4 M), and the permanganate concentrations in the unknown flasks were 7.148 × 10^-5, 8.566 × 10^-5, and 7.764 × 10^-5 M. These correspond to 0.3258 %, 0.3902 %, and 0.3585 % manganese by mass (mean 0.3582 %, s = 0.0322 %; percent relative range 18.0 %). An uncertainty analysis shows that measurement uncertainty (about 1 % relative) is far too small to explain the replicate spread, so the disagreement most likely originates in sample dissolution, sampling, or handling. One known error was not captured in that estimate: the standard-addition flask for replicate B was filled above the volumetric mark, which biases that result high, so 0.3902 % should be read as an upper limit.",
  tone: "secondary",
  image:
    "https://readdy.ai/api/search-image?query=Tall%20vertical%20paper%20collage%20illustration%20of%20a%20single%20volumetric%20flask%20holding%20a%20deep%20violet%20permanganate%20solution%20beside%20a%20small%20pile%20of%20steel%20turnings%20on%20a%20cream%20lab%20bench%2C%20rich%20aubergine%20purple%20and%20warm%20ivory%20paper%20textures%2C%20cut%20paper%20flat%20editorial%20art%2C%20soft%20side%20light%2C%20minimal%20spectrophotometry%20aesthetic%2C%20visible%20fiber%20grain&width=900&height=610&seq=manganese-report-cover-02&orientation=landscape&nocache=true",
  imageAlt: "Paper collage illustration of a steel sample and violet permanganate solution",
  metrics: [
    { value: "0.3582 %", label: "Mean manganese", note: "n = 3 replicates" },
    { value: "0.0322 %", label: "Standard deviation", note: "8.99 % RSD" },
    { value: "± 0.080 %", label: "95 % confidence", note: "t = 4.303, n = 3" },
    { value: "2.41 × 10³", label: "Molar absorptivity", note: "M-1 cm-1, replicate A" },
  ],
  sections: [
    {
      id: "introduction",
      label: "01",
      title: "Introduction & Objectives",
      blocks: [
        {
          type: "paragraph",
          text: "Steel is an alloy of iron that typically contains about 0.5 % manganese by mass, together with carbon and many other elements. Manganese is added deliberately for several reasons. Most importantly, it combines with sulfur, an unavoidable impurity from iron ore and coke, to form manganese sulfide rather than iron sulfide. Iron sulfide forms a low-melting film along grain boundaries; when the steel is hot-rolled or forged this film melts and the metal cracks, a failure known as hot shortness. Manganese sulfide has a much higher melting point and forms discrete inclusions, so the steel remains workable at forging temperatures.",
        },
        {
          type: "paragraph",
          text: "Manganese also acts as a deoxidizer during steelmaking by combining with dissolved oxygen, and it dissolves in the iron lattice, increasing strength, hardness, and hardenability. Because the amount of manganese controls these properties, its concentration is a routine specification in steel quality control.",
        },
        {
          type: "numbers",
          items: [
            "Dissolve three weighed portions of an unknown steel in hot nitric acid.",
            "Oxidize Mn2+ to permanganate with periodate so the analyte can be measured by visible absorbance.",
            "Mask iron(III) with phosphoric acid and correct every reading with a reagent blank.",
            "Calibrate by standard addition so the steel matrix is present in both the sample and the spiked solution.",
            "Calculate weight percent manganese and evaluate the precision with a full uncertainty budget.",
          ],
        },
        {
          type: "callout",
          label: "Why standard addition",
          text: "An external calibration curve is made from standards in clean solvent and gives the wrong answer when the matrix changes the instrument response. Steel digests contain a large excess of iron and many other elements, so a known amount of manganese was added directly to a portion of each sample instead.",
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
          text: "A UV–visible spectrophotometer measures how much light a sample removes from a beam of known wavelength. A tungsten-halogen lamp provides broadband visible light, a grating monochromator with a narrow slit selects a band at 525 nm, and the beam passes through a 1.000 cm cuvette to a detector that measures transmitted power P. Because the cuvette walls, the solvent, and the colored reagents also absorb and reflect light, the instrument first measures the power P0 through a blank and sets this to zero absorbance.",
        },
        {
          type: "formula",
          lines: [
            "A = -log10(P / P0) = ε b c",
            "Mn2+ is nearly colorless, so it must be converted to a colored species",
            "2 Mn2+ + 5 IO4- + 3 H2O → 2 MnO4- + 5 IO3- + 6 H+",
          ],
        },
        {
          type: "paragraph",
          text: "The logarithmic scale is why absorbance is the useful quantity: it is directly proportional to concentration, whereas transmittance is not. The second equality is the Beer–Lambert law, which holds for dilute solutions of a single absorber measured with nearly monochromatic light, and fails at high concentration, when the absorber chemically changes, or when stray light or scattering is significant.",
        },
        {
          type: "paragraph",
          text: "Permanganate has an intense violet color with a strong absorption band near 525 nm, so a very small amount of manganese produces a measurable signal. Phosphoric acid is added to mask the yellow-brown iron(III) that would otherwise absorb across the visible region and swamp the permanganate band.",
        },
        {
          type: "paragraph",
          text: "In the method of standard addition the unknown is measured twice: once as prepared, giving signal I(X), and once after a known amount of standard has been added, giving I(S+X). The increase in signal is produced by a known quantity of analyte, which calibrates the response in the real matrix. Because the unknown aliquot is diluted to the same final volume in both flasks, the two concentrations are in the same ratio as the two signals.",
        },
        {
          type: "formula",
          lines: [
            "[X]f / ([S]f + [X]f) = I(X) / I(S+X)",
            "[X]f = [S]f × I(X) / (I(S+X) - I(X))",
            "Graphed, the line through the two points crosses zero signal at an added concentration of -[X]f",
          ],
        },
        {
          type: "callout",
          label: "Two assumptions",
          text: "The technique assumes a linear response and a signal of zero when no analyte is present, which is why the reagent blank is subtracted. It also assumes both flasks were filled to exactly the same mark, and that assumption fails whenever a flask is overfilled.",
        },
      ],
    },
    {
      id: "procedure",
      label: "03",
      title: "Experimental Procedure",
      blocks: [
        {
          type: "bullets",
          items: [
            "Safety: goggles, lab coat, and gloves throughout. Boiling nitric acid releases nitrogen oxides, so digestions were done in the hood under watch glasses. Acetone was kept away from the hot plate.",
            "Waste: acetone rinses went to the organic waste container, permanganate solutions to the permanganate container, and nitric acid solutions to the acid waste container.",
          ],
        },
        {
          type: "steps",
          items: [
            {
              title: "Sample dissolution (September 30)",
              text: "About 1.8 g of steel (recorded 1.8002 g) was rinsed with about 5 mL of acetone to remove oil and grease, dried at 110 °C for 5 min, and cooled in a desiccator. Three portions of about 0.6 g were weighed to 0.1 mg into separate 250 mL beakers labelled A, B, and C. Each was dissolved in 50 mL of 3 M HNO3 by gentle boiling under a watch glass in the hood, replacing evaporated acid without letting the solution go dry.",
            },
            {
              title: "Carbon oxidation",
              text: "After cooling at least 5 min, about 1 g of ammonium persulfate was added to each beaker and the solution was boiled 15 min to oxidize carbon to CO2. No pink permanganate or brown MnO2 persisted afterwards, so the ammonium hydrogen sulfite reduction step was not needed.",
            },
            {
              title: "Filtration (October 5)",
              text: "Each solution was cooled and filtered quantitatively through #41 paper into a 250 mL volumetric flask. The beaker was washed repeatedly with small portions of hot 0.05 M HNO3 passed through the filter, then each flask was diluted to the mark and mixed. About 100 mL of each solution was set aside for a later lab.",
            },
            {
              title: "Pipet calibration",
              text: "A clean, dry, stoppered 125 mL Erlenmeyer flask was weighed, water was delivered from the 25.00 mL pipet, and the flask was reweighed; this was repeated four times without re-drying. Delivered masses were converted to volume with the density table in Harris, giving a mean of 25.014 mL.",
            },
            {
              title: "Spectrophotometric samples (October 7)",
              text: "For each replicate, 25.00 mL was transferred into three 100 mL beakers labelled blank, unknown, and standard addition, and 5 mL of 85 wt% H3PO4 was added to each. Exactly 5.00 mL of 100.0 µg/mL standard Mn2+ was added to the standard-addition beaker, and about 0.4 g of KIO4 was added to the unknown and standard-addition beakers. These six beakers were boiled gently for 5 min, then all nine were transferred quantitatively into 50 mL volumetric flasks, diluted to the mark, and mixed.",
            },
            {
              title: "Measurement",
              text: "The nine solutions were measured at 525 nm in matched 1.000 cm cuvettes, rinsing each cuvette with the solution to be measured. The instrument was zeroed with the blank, and the blank reading for each replicate was also subtracted from the unknown and standard-addition absorbances.",
            },
          ],
        },
        {
          type: "callout",
          label: "Known deviation",
          text: "For replicate B, distilled water was added past the mark of the standard-addition flask. The overfilled volume was not measured and the solution was not remade. Its effect is analyzed quantitatively in the discussion.",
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
          caption: "Table 1 — Recorded masses and absorbances at 525 nm for each replicate",
          headers: ["Entry", "Mass (g)", "Blank (A)", "Unknown (A)", "Standard addition (A)"],
          rows: [
            ["A", "0.6023", "0.002", "0.174", "0.612"],
            ["B", "0.6026", "0.002", "0.210", "0.652"],
            ["C", "0.5945", "0.004", "0.213", "0.703"],
          ],
          align: ["left", "right", "right", "right", "right"],
        },
        {
          type: "paragraph",
          text: "Standard addition raised the absorbance of each solution by about 0.44–0.49 absorbance units, close to the 0.45 that the lab manual predicts for 0.50 mg of added manganese.",
        },
        {
          type: "table",
          caption: "Table 2 — Calibration of the 25.00 mL pipet (masses converted with 1.0033 mL/g at about 22 °C)",
          headers: ["Trial", "Flask + water (g)", "Water delivered (g)", "Volume (mL)"],
          rows: [
            ["Empty flask + stopper", "94.5841", "—", "—"],
            ["1", "119.4863", "24.9022", "24.984"],
            ["2", "144.4155", "24.9292", "25.012"],
            ["3", "169.3558", "24.9403", "25.023"],
            ["4", "194.3126", "24.9568", "25.039"],
            ["Mean", "", "", "25.014"],
          ],
          align: ["left", "right", "right", "right"],
        },
        {
          type: "paragraph",
          text: "The delivered volume rose steadily from the first to the fourth delivery, suggesting the pipet was draining more completely as the technique settled. The mean of 25.014 mL is 0.06 % above the nominal value and was used in all later calculations.",
        },
        {
          type: "table",
          caption: "Table 3 — Blank-corrected absorbances, permanganate concentrations, and manganese content",
          headers: ["Entry", "A(X)", "A(S+X)", "ΔA", "[X]f (M)", "[X]f (µg/mL)", "Mn (mg, 250 mL)", "wt % Mn"],
          rows: [
            ["A", "0.172", "0.610", "0.438", "7.148 × 10^-5", "3.927", "1.962", "0.3258"],
            ["B", "0.208", "0.650", "0.442", "8.566 × 10^-5", "4.706", "2.352", "0.3902"],
            ["C", "0.209", "0.699", "0.490", "7.764 × 10^-5", "4.265", "2.131", "0.3585"],
          ],
          align: ["left", "right", "right", "right", "right", "right", "right", "right"],
        },
        {
          type: "table",
          caption: "Table 4 — Summary statistics for the three replicates",
          headers: ["Statistic", "Value"],
          rows: [
            ["Mean", "0.3582 %"],
            ["Standard deviation (s)", "0.0322 %"],
            ["%RSD", "8.99 %"],
            ["Percent relative range", "18.0 %"],
            ["95 % confidence interval (t = 4.303, n = 3)", "0.3582 % ± 0.0800 %"],
            ["Dixon's Q (extreme values)", "0.51, below Qcrit 0.970"],
          ],
          align: ["left", "right"],
        },
        {
          type: "paragraph",
          text: "The concentration of added manganese in each 50 mL measurement flask was 10.00 µg/mL, or 1.820 × 10^-4 M. The three replicates span 0.3258 % to 0.3902 %, a range of 18 %, which is the central anomaly of this experiment.",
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
          text: "Calculations are shown for replicate A; B and C were treated identically.",
        },
        {
          type: "formula",
          lines: [
            "m(water) = 119.4863 g - 94.5841 g = 24.9022 g",
            "V(pipet) = 24.9022 g × 1.0033 mL/g = 24.984 mL",
            "mean V(pipet) = 25.014 mL (s = 0.023 mL, 0.09 %)",
            "[S]f = (100.0 µg/mL)(5.00 mL) / 50.00 mL = 10.00 µg/mL = 1.820 × 10^-4 M",
          ],
        },
        {
          type: "formula",
          lines: [
            "A(X) = 0.174 - 0.002 = 0.172",
            "A(S+X) = 0.612 - 0.002 = 0.610",
            "[X]f = (1.820 × 10^-4 M) × 0.172 / (0.610 - 0.172) = 7.148 × 10^-5 M",
          ],
        },
        {
          type: "formula",
          lines: [
            "m(Mn, 50 mL) = (3.927 µg/mL)(50.00 mL) = 196.3 µg",
            "m(Mn, 250 mL) = 196.3 µg × 250 / 25.014 = 1962 µg = 1.962 mg",
            "wt % Mn = (1.962 × 10^-3 g / 0.6023 g) × 100 = 0.3258 %",
          ],
        },
        {
          type: "formula",
          lines: [
            "x̄ = (0.3258 + 0.3902 + 0.3585) / 3 = 0.3582 %",
            "s = 0.0322 % ; %RSD = 8.99 %",
            "% relative range = 100 × (0.3902 - 0.3258) / 0.3582 = 18.0 %",
            "CI(95) = 0.3582 ± (4.303)(0.0322) / √3 = 0.3582 ± 0.0800 %",
          ],
        },
        {
          type: "paragraph",
          text: "The spike alone raises the absorbance by ΔA, so the apparent molar absorptivity follows from the added concentration and the 1.000 cm path length. For A the result is 2.41 × 10^3 M-1 cm-1; B and C give 2.43 × 10^3 and 2.69 × 10^3 M-1 cm-1. Literature values for permanganate near 525 nm are roughly 2.3 × 10^3 to 2.5 × 10^3, which supports the assumption that essentially all of the added manganese was oxidized.",
        },
      ],
    },
    {
      id: "discussion",
      label: "06",
      title: "Discussion & Error Analysis",
      blocks: [
        {
          type: "paragraph",
          text: "A Monte Carlo propagation of the measurement uncertainties gives a relative uncertainty of only about 1 % (0.004 percentage points) in each result. The assumptions were ±0.001 in each absorbance reading including the blank, 0.5 % in the standard concentration, 0.2 % in the 5.00 mL pipet, 0.1 mg in each steel mass, the observed 0.09 % scatter of the calibrated pipet, and 0.05 % for the 250 mL flask. The observed standard deviation is about eight times larger, so the spread cannot be explained by the balance, pipets, standard, or spectrophotometer.",
        },
        {
          type: "table",
          caption: "Table 5 — Sensitivity of the results to data-handling choices (wt % Mn)",
          headers: ["Treatment", "A", "B", "C", "Mean"],
          rows: [
            ["Reported (blank-corrected, V = 25.014 mL)", "0.3258", "0.3902", "0.3585", "0.3582"],
            ["No blank subtraction", "0.3296", "0.3940", "0.3654", "0.3630"],
            ["Nominal pipet volume (25.00 mL)", "0.3260", "0.3905", "0.3587", "0.3584"],
            ["Each ΔA replaced by the manual's 0.450", "0.3171", "0.3833", "0.3904", "0.3636"],
            ["C calculated with mean ΔA of A and B", "0.3258", "0.3902", "0.3993", "0.3718"],
            ["B flask taken as 51 mL", "0.3258", "0.3791", "0.3585", "0.3545"],
            ["B flask taken as 52 mL", "0.3258", "0.3686", "0.3585", "0.3510"],
            ["B flask taken as 53 mL", "0.3258", "0.3586", "0.3585", "0.3476"],
            ["Monte Carlo estimate (1 s.d.)", "±0.0038", "±0.0040", "±0.0036", "—"],
          ],
          align: ["left", "right", "right", "right", "right"],
        },
        {
          type: "paragraph",
          text: "None of the alternative treatments in the first five rows removes the disagreement: the relative range stays between 18 % and 20 % in every case and the mean changes by at most 0.014 percentage points. The conclusion is therefore not sensitive to the blank, the pipet calibration, or the temperature assumptions. A sharper clue comes from the unknown absorbances alone: for nearly identical steel masses (0.6023 g, 0.6026 g, 0.5945 g) the corrected absorbances were 0.172, 0.208, and 0.209, so the absorbance per gram of steel differs by about 20 % between replicates. That difference is present before any standard is added.",
        },
        {
          type: "callout",
          label: "Effect of the overfilled flask",
          text: "In an overfilled flask both the added manganese and the manganese from the steel are diluted by 50.00/V'. The measured increase from the spike therefore looks too small, and because [X]f is inversely related to ΔA, the calculated concentration comes out too large. Using V' = 51, 52, or 53 mL would correct B to 0.379 %, 0.369 %, or 0.359 % and shrink the relative range to 15.0 %, 12.2 %, or 9.4 %.",
        },
        {
          type: "paragraph",
          text: "Two observations limit how much of the spread this error can explain. First, ΔA for B (0.442) is not smaller than for A (0.438), which is what a much too dilute flask would require; only a large overfill can be excluded, so a dilution of 1–3 mL remains possible. Second, an overfill of about 4.8 mL would be needed for B to equal the mean of A and C, which is far more than a 50 mL flask can hold above the mark. Replicate A remains low regardless: the absorbance per gram of steel for A, B, and C is 0.286, 0.345, and 0.352, and B and C agree within 2 % while A is about 18 % lower.",
        },
        {
          type: "bullets",
          items: [
            "Sample inhomogeneity: 0.6 g pieces of metal, with manganese partly present as MnS inclusions that may not be evenly distributed between portions.",
            "Incomplete dissolution or retention on the filter: a small amount of residual MnO2 would bias a result low, and the recorded brown color on heating is consistent with iron(III) species or MnO2.",
            "Incomplete oxidation of Mn2+: present in both the unknown and the spiked flask, so it partly cancels in the ratio, but differences in boiling time between beakers do not cancel.",
            "Anomalous spike response in C: ΔA of 0.490 is about 11 % larger than for A and B, which raises the apparent molar absorptivity and pushes the C result low.",
            "Notebook transcription: the mass of A was written as 0.5992 g and corrected to 0.6023 g, and the blank for B was corrected from 0.018 to 0.002. The mass change shifts A by only 0.002 percentage points.",
          ],
        },
        {
          type: "paragraph",
          text: "The most useful improvements would be to dissolve larger or more finely divided portions, check the filter and any residue for retained manganese, add the ammonium hydrogen sulfite step whenever a brown color remains, duplicate the standard-addition measurement of each flask, and measure the spiked and unspiked solutions in the same cuvette. Any flask filled past the mark should be remade, or its volume measured and recorded immediately.",
        },
        {
          type: "paragraph",
          text: "The mean of 0.358 % is lower than the roughly 0.5 % said to be typical of steel, but that is only a typical value and cannot be used to judge the accuracy of this unknown. The result should be read as a mean with a wide confidence interval rather than a single trustworthy number.",
        },
      ],
    },
  ],
  takeaways: [
    "The standard-addition response itself behaved as expected: about 0.45 absorbance units per 0.500 mg spike, matching the manual.",
    "Replicate scatter (18 % relative range) is roughly eight times the propagated measurement uncertainty, so it comes from the samples, not the instrument.",
    "The overfilled flask makes replicate B an upper limit, yet correcting it still leaves about a 10 % spread that points at dissolution and sampling.",
  ],
};