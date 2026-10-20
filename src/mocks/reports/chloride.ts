import type { LabReport } from "@/types/report";

export const chlorideReport: LabReport = {
  slug: "gravimetric-determination-of-chloride",
  course: "CHEM 220L — Quantitative Analysis",
  title: "Gravimetric Determination of Chloride",
  subtitle: "Precipitating chloride as silver chloride in unknown soluble salt #361",
  performed: "September 16, 2026",
  reported: "September 28, 2026",
  pdfUrl:
    "https://storage.helloreaddy.io/project_files/f68dbe54-507b-4a77-8cd7-aa2f49de1067/c925288e-8b68-440d-b4ef-af2af30cfa41_chem220-1.pdf",
  keywords: ["Precipitation gravimetry", "AgCl", "Constant mass", "Buoyancy correction", "Precision"],
  teaser:
    "Three replicate precipitations, a constant-mass drying cycle, and a full uncertainty budget resolved the chloride content of an unknown salt.",
  abstract:
    "The mass percent of chloride in unknown soluble salt #361 was determined by precipitation gravimetry. Three portions of the dried unknown (about 0.5 g each) were dissolved in acidified water and treated with silver nitrate. The AgCl precipitate was digested, kept in the dark, collected in pre-weighed sintered-glass crucibles, washed with dilute nitric acid, and dried to constant mass. After buoyancy corrections and conversion with the gravimetric factor M(Cl)/M(AgCl) = 0.24735, the three results were 54.98 %, 55.02 %, and 55.08 % chloride. The mean was 55.03 % with a standard deviation of 0.050 % (0.091 % RSD), giving a 95 % confidence interval of 55.03 % ± 0.13 % for n = 3. Weighing uncertainty alone (≈ ± 0.013 to 0.023 percentage points) is smaller than the observed scatter, and the bounded systematic effects (solubility loss, buoyancy) are each at most a few hundredths of a percentage point. Because the unknown's true composition is not known, precision is well demonstrated but accuracy cannot be independently confirmed.",
  tone: "secondary",
  image:
    "https://readdy.ai/api/search-image?query=Overhead%20flat%20lay%20paper%20collage%20illustration%20of%20a%20sintered%20glass%20crucible%20filled%20with%20dry%20white%20silver%20chloride%20powder%2C%20a%20glass%20stirring%20rod%20and%20a%20folded%20weighing%20paper%2C%20pale%20sage%20green%20and%20cream%20torn%20paper%20textures%2C%20flat%20editorial%20cut%20paper%20art%2C%20soft%20overhead%20light%2C%20minimal%20analytical%20chemistry%20aesthetic%2C%20subtle%20paper%20grain&width=900&height=610&seq=chloride-report-cover-01&orientation=landscape&nocache=true",
  imageAlt: "Paper collage illustration of a crucible holding silver chloride precipitate",
  metrics: [
    { value: "55.03 %", label: "Mean chloride", note: "n = 3 replicates" },
    { value: "0.050 %", label: "Standard deviation", note: "1s" },
    { value: "0.091 %", label: "Relative standard deviation", note: "%RSD" },
    { value: "± 0.13 %", label: "95 % confidence", note: "t = 4.303, n = 3" },
  ],
  sections: [
    {
      id: "introduction",
      label: "01",
      title: "Introduction & Objectives",
      blocks: [
        {
          type: "paragraph",
          text: "Gravimetric analysis converts an analyte into a pure, stable compound of known composition that can be isolated and weighed. Because the final measurement is a mass, which an analytical balance can determine very precisely, gravimetric methods can be both accurate and precise when the precipitate is pure, completely recovered, and stoichiometric.",
        },
        {
          type: "paragraph",
          text: "In this experiment chloride was determined by precipitating it as silver chloride. Each mole of AgCl contains one mole of chloride, so the mass of chloride in the sample follows directly from the mass of precipitate. Three replicate determinations were made so precision could be evaluated using the mean, standard deviation, percent relative standard deviation, and a confidence interval, with results corrected for air buoyancy.",
        },
        {
          type: "numbers",
          items: [
            "Quantitatively precipitate chloride as AgCl and collect it in a pre-weighed sintered-glass crucible.",
            "Wash and dry the precipitate to constant mass.",
            "Correct the sample and precipitate masses for buoyancy.",
            "Use the 1:1 mole relationship between AgCl and Cl- to calculate the mass percent chloride.",
            "Evaluate precision and the main sources of uncertainty using an uncertainty budget.",
          ],
        },
      ],
    },
    {
      id: "background",
      label: "02",
      title: "Chemical Background",
      blocks: [
        {
          type: "paragraph",
          text: "Silver chloride is only slightly soluble. When the ion product exceeds Ksp, AgCl forms. A slight excess of AgNO3 is added to hold the equilibrium chloride concentration extremely low through the common-ion effect, so precipitation is effectively complete.",
        },
        {
          type: "formula",
          lines: ["Ag+(aq) + Cl-(aq) → AgCl(s)", "Ksp = [Ag+][Cl-] ≈ 1.8 × 10^-10", "n(AgCl) = n(Cl-)"],
        },
        {
          type: "paragraph",
          text: "Freshly formed AgCl is a fine colloidal suspension whose particles can pass through the pores of a sintered-glass crucible. Charged particles repel one another and stay dispersed, so three steps were used to counter this.",
        },
        {
          type: "bullets",
          items: [
            "Electrolyte: HNO3 and the small excess of AgNO3 reduce electrostatic repulsion so the particles can coagulate.",
            "Digestion: the mixture was heated to steaming without boiling or stirring for 10–20 minutes, letting small particles redissolve and redeposit on larger ones to give a more filterable solid.",
            "Acidified wash: washing with pure water removes the electrolyte and can cause peptization, in which a coagulated precipitate redisperses into colloidal particles that pass through the filter.",
          ],
        },
        {
          type: "callout",
          label: "Why the wash matters",
          text: "Peptization loses AgCl to the filtrate, so the calculated chloride would come out too low. The wash solution therefore contained dilute HNO3, and the final filtrate was tested with 1 M HCl until the test stayed clear.",
        },
        {
          type: "paragraph",
          text: "The precipitate was dried at 110 °C, cooled in a desiccator, and reweighed until consecutive masses agreed within 0.4 mg, which ensures that residual water or wash solution is not weighed as product.",
        },
        {
          type: "formula",
          lines: [
            "m(corr) = m(obs) × (1 - ρ(air)/ρ(std)) / (1 - ρ(air)/ρ(obj))",
            "ρ(air) = 0.001 g/mL    ρ(std) = 8.0 g/mL",
            "ρ(AgCl) = 5.56 g/mL    ρ(sample) = 2.17 g/mL",
            "m(Cl-) = m(AgCl, corr) × (35.45 / 143.32)",
          ],
        },
      ],
    },
    {
      id: "procedure",
      label: "03",
      title: "Experimental Procedure",
      blocks: [
        {
          type: "steps",
          items: [
            {
              title: "Crucible preparation",
              text: "Three sintered-glass crucibles (I, II, III) were cleaned with concentrated HNO3 and 6 M NH3, rinsed with purified water under vacuum, heated at 110 °C for at least 1 h, cooled in a desiccator, and weighed to constant mass within 0.4 mg.",
            },
            {
              title: "Unknown preparation",
              text: "About 1.5 g of unknown #361 (recorded 1.4999 g) was dried at 110 °C for at least 1 h. Three portions of about 0.5 g were weighed to 0.0001 g into 400 mL beakers and corrected for buoyancy, then dissolved in about 100 mL of purified water with 1 mL of 15.8 M HNO3.",
            },
            {
              title: "Precipitation and digestion",
              text: "The AgNO3 volume was calculated on a pure-NaCl basis (127.86 mL total for 0.2 M solution). The calculated volume plus 3–5 mL extra was added slowly with good stirring, then each solution was heated to steaming and digested 10–20 minutes without stirring or boiling.",
            },
            {
              title: "Completeness test",
              text: "A few drops of AgNO3 were added to the clear supernatant; any cloudiness would have been treated with about 3 mL more AgNO3 and a repeat digestion. Covered beakers were stored in the dark for at least 2 hours.",
            },
            {
              title: "Filtration, washing, drying",
              text: "Supernatants were decanted through their matched crucibles (A to I, B to III, C to II), the precipitate transferred quantitatively with acidified wash solution, and the crucibles dried at 110 °C until consecutive masses agreed within 0.4 mg.",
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
          caption: "Table 1 — Constant-mass determination for the empty crucibles",
          headers: ["Crucible", "Weighing", "Mass (g)", "Change (mg)", "Meets criterion"],
          rows: [
            ["I", "1", "16.4370", "—", "—"],
            ["I", "2", "16.4368", "0.2", "Yes"],
            ["II", "1", "20.1263", "—", "—"],
            ["II", "2", "20.1257", "0.6", "No"],
            ["II", "3", "20.1254", "0.3", "Yes"],
            ["III", "1", "16.4810", "—", "—"],
            ["III", "2", "16.4806", "0.4", "Yes"],
          ],
          align: ["left", "left", "right", "right", "left"],
        },
        {
          type: "paragraph",
          text: "The second weighing of crucible II changed by 0.6 mg, so it was heated and weighed again; the third weighing agreed within 0.3 mg. Final masses used were 16.4368 g (I), 20.1254 g (II), and 16.4806 g (III).",
        },
        {
          type: "table",
          caption: "Table 2 — Sample masses and calculated AgNO3 volumes (pure-NaCl assumption, 0.2 M AgNO3)",
          headers: ["Sample", "Crucible", "Mass (g)", "Corrected (g)", "AgNO3 (mL)"],
          rows: [
            ["A", "I", "0.4999", "0.5001", "42.79"],
            ["B", "III", "0.5003", "0.5005", "42.82"],
            ["C", "II", "0.4936", "0.4938", "42.25"],
            ["", "", "", "Total", "127.86"],
          ],
          align: ["left", "left", "right", "right", "right"],
        },
        {
          type: "table",
          caption: "Table 3 — Masses of AgCl and chloride results for unknown #361",
          headers: ["Sample", "Crucible + AgCl (g)", "AgCl obs. (g)", "AgCl corr. (g)", "Cl- (g)", "Cl- (mmol)", "% Cl-"],
          rows: [
            ["A", "17.5484", "1.1116", "1.1117", "0.2750", "7.757", "54.98"],
            ["B", "17.5938", "1.1132", "1.1133", "0.2754", "7.768", "55.02"],
            ["C", "21.2250", "1.0996", "1.0997", "0.2720", "7.673", "55.08"],
          ],
          align: ["left", "right", "right", "right", "right", "right", "right"],
        },
        {
          type: "table",
          caption: "Table 4 — Summary statistics for the three replicates",
          headers: ["Statistic", "Value"],
          rows: [
            ["Mean", "55.03 %"],
            ["Standard deviation (s)", "0.050 %"],
            ["%RSD", "0.091 %"],
            ["Range", "0.10 %"],
            ["95 % confidence interval (t = 4.303, n = 3)", "55.03 % ± 0.13 %"],
          ],
          align: ["left", "right"],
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
          text: "Calculation shown for sample A; B and C were treated identically.",
        },
        {
          type: "formula",
          lines: [
            "m(sample, corr) = 0.4999 g × (1 - 0.001/8.0) / (1 - 0.001/2.17) = 0.5001 g",
            "n(NaCl, assumed) = 0.5001 g / 58.44 g/mol = 8.557 × 10^-3 mol",
            "V(AgNO3) = 8.557 × 10^-3 mol / 0.2 mol/L = 42.79 mL",
          ],
        },
        {
          type: "formula",
          lines: [
            "m(AgCl, obs) = 17.5484 - 16.4368 = 1.1116 g",
            "m(AgCl, corr) = 1.1116 × (1 - 0.001/8.0) / (1 - 0.001/5.56) = 1.1117 g",
            "m(Cl-) = 1.1117 × (35.45 / 143.32) = 0.2750 g",
            "% Cl- = (0.2750 / 0.5001) × 100 = 54.98 %",
          ],
        },
        {
          type: "formula",
          lines: [
            "x̄ = (54.98 + 55.02 + 55.08) / 3 = 55.03 %",
            "s = 0.050 %    %RSD = (0.050 / 55.03) × 100 = 0.091 %",
            "CI(95) = 55.03 ± (4.303 × 0.050) / √3 = 55.03 ± 0.13 %",
          ],
        },
        {
          type: "callout",
          label: "Outlier check",
          text: "Dixon's Q for the most extreme replicate was 0.65, below the critical value of 0.970 at 95 % for n = 3, so no replicate is an outlier.",
        },
        {
          type: "table",
          caption: "Table 5 — AgNO3 required by the measured chloride versus the volume calculated on a pure-NaCl basis",
          headers: ["Sample", "Cl- found (mmol)", "Required (mL)", "Added, calc. (mL)", "Excess (%)"],
          rows: [
            ["A", "7.757", "38.78", "42.79", "10.3"],
            ["B", "7.768", "38.84", "42.82", "10.3"],
            ["C", "7.673", "38.36", "42.25", "10.1"],
          ],
          align: ["left", "right", "right", "right", "right"],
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
          text: "Chloride in unknown #361 was converted to a weighable form, and the three replicates agreed closely: 54.98 %, 55.02 %, and 55.08 %, a spread of only 0.10 %. The mean of 55.03 %, standard deviation of 0.050 %, and %RSD of 0.091 % indicate excellent precision, supporting the hypothesis. The constant-mass procedure contributed to this: all three crucibles satisfied the 0.4 mg criterion (crucible II after an additional heating cycle), so the empty-crucible masses were not drifting with absorbed moisture.",
        },
        {
          type: "callout",
          label: "Precision is not accuracy",
          text: "Because the unknown was an impure salt of unknown composition, there is no reference value against which to judge accuracy, and a precise but biased result would look identical in the replicate data.",
        },
        {
          type: "paragraph",
          text: "The error analysis suggests the main systematic biases are small. Solubility losses are at most about 0.03 percentage points even under the worst-case assumption that all wash solution was saturated, and the equilibrium solubility in the presence of excess Ag+ is negligible. Omitting the buoyancy corrections would change the mean by about 0.02 percentage points, so they matter only at the level of the last reported digit. The most important chemical risks are peptization, incomplete transfer, and incomplete drying or washing.",
        },
        {
          type: "paragraph",
          text: "The roughly 10 % excess AgNO3 that resulted from the pure-NaCl volume estimate makes the high-bias risks from inadequate washing more relevant than usual, which is why the HCl test of the final filtrate was performed. Washing and transfer losses bias the result low, whereas occluded AgNO3, residual moisture, and photodecomposition in the presence of excess Ag+ bias it high.",
        },
        {
          type: "table",
          caption: "Table 6 — Estimated size of individual uncertainty contributions and systematic effects",
          headers: ["Source", "Effect (percentage points)", "Direction"],
          rows: [
            ["Balance readability (random)", "~ ± 0.013", "either"],
            ["Constant-mass tolerance, 0.4 mg (bound)", "≈ ± 0.023", "either"],
            ["Observed replicate scatter (s)", "0.050", "either"],
            ["Solubility of AgCl during washing (upper bound)", "≤ 0.03", "low"],
            ["AgCl solubility with excess Ag+", "< 10^-6", "negligible"],
            ["Omitting both buoyancy corrections", "+ 0.02", "high"],
          ],
          align: ["left", "right", "left"],
        },
        {
          type: "paragraph",
          text: "The observed standard deviation (0.050) is larger than the weighing contributions (0.013–0.023), so the replicate scatter is not explained by the balance alone. The remaining scatter most likely comes from small, uncorrelated differences between samples: precipitate lost or gained during transfer and washing, incomplete drying, and real inhomogeneity of the solid unknown.",
        },
        {
          type: "paragraph",
          text: "Because only three replicates were measured, the 95 % confidence interval (± 0.13 %) is wider than the standard deviation might suggest. Additional replicates would narrow the interval and make outlier tests meaningful. The final result also shows that the unknown contains less chloride than pure NaCl (60.66 %), as expected for an impure sample, but gravimetric chloride alone cannot identify the unknown: a mixture of NaCl and KCl, for example, could produce the same chloride content.",
        },
        {
          type: "paragraph",
          text: "To improve a future determination, the AgNO3 volume should be based on a more realistic chloride estimate to avoid a large excess, successive weighings of the AgCl crucibles should be recorded for every drying cycle, and more replicates or a known standard analyzed alongside would allow accuracy to be assessed.",
        },
      ],
    },
  ],
  takeaways: [
    "Three replicates agreed within 0.10 percentage points, giving an RSD of only 0.091 %.",
    "Every crucible passed the 0.4 mg constant-mass criterion before any precipitate was weighed.",
    "The bounded systematic effects are comparable to random scatter, so the reported mean is limited mainly by precision, not bias.",
  ],
};