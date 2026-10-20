import type { LabReport } from "@/types/report";

export const dyesReport: LabReport = {
  slug: "absorbance-spectra-of-food-colorings",
  course: "CHEM 250L — Organic & Biochemistry Lab",
  title: "Absorbance Spectra of Food Colorings",
  subtitle: "Finding λmax for four unlabeled dyes and building a Beer's law curve for each",
  performed: "October 2026",
  reported: "October 19, 2026",
  pdfUrl:
    "https://storage.helloreaddy.io/project_files/f68dbe54-507b-4a77-8cd7-aa2f49de1067/3e18fb51-cd2b-4fd6-ad99-af58268e5067_chem250-2.pdf",
  keywords: ["Beer's law", "λmax", "Serial dilution", "FD&C dyes", "Standard curve"],
  teaser:
    "Four mystery food colorings, five two-fold standards each, and a quality-control check that turned into a lesson about small-volume pipetting error.",
  abstract:
    "Beer's law was used to build a quantitative spectrophotometric method for four commercial food colorings (blue, green, yellow, red) of unknown composition. For each dye a diluted stock was scanned to find the wavelength of maximum absorbance, and a five-point two-fold serial dilution was measured at that wavelength. The measured λmax values were 629.5 nm for blue (two trials), 628.1 nm for green, 428.9 nm for yellow, and 522.9 nm for red. The standard curves were linear with R² between 0.9975 and 0.9996, all above the 0.97 rubric criterion. Sensitivities were 1.50, 1.72, 5.92, 0.605, and 2.39 absorbance units per µL/mL for blue 1, blue 2, green, yellow, and red. The maximum absorbance was below 1 for four of the five curves; the yellow top standard read 1.032. The two blue slopes differ by about 15 %, more than their standard errors explain, which points to stock preparation rather than to the instrument.",
  tone: "accent",
  image:
    "https://readdy.ai/api/search-image?query=Paper%20collage%20illustration%20of%20five%20glass%20cuvettes%20fanned%20out%20in%20a%20row%20filled%20with%20blue%20green%20yellow%20orange%20and%20red%20dye%20solutions%20casting%20soft%20colored%20shadows%20on%20a%20cream%20bench%2C%20mustard%20and%20teal%20paper%20cut%20shapes%2C%20flat%20editorial%20cut%20paper%20art%2C%20bright%20clean%20daylight%2C%20minimal%20colorimetry%20aesthetic%2C%20subtle%20paper%20fiber%20texture&width=900&height=610&seq=dyes-report-cover-03&orientation=landscape&nocache=true",
  imageAlt: "Paper collage illustration of four cuvettes holding colored dye solutions",
  metrics: [
    { value: "0.9975+", label: "Lowest R²", note: "all five curves pass" },
    { value: "629.5 nm", label: "Blue λmax", note: "both trials identical" },
    { value: "0.605–5.92", label: "Sensitivity range", note: "AU per µL/mL" },
    { value: "15 %", label: "Blue slope gap", note: "t ≈ 5.2, significant" },
  ],
  sections: [
    {
      id: "introduction",
      label: "01",
      title: "Introduction & Objectives",
      blocks: [
        {
          type: "paragraph",
          text: "In a quality-control setting, the color of a beverage must match its specification from batch to batch. Absorption spectrophotometry offers a fast way to check this, because the absorbance of a dye solution at a fixed wavelength is proportional to its concentration. This experiment models that task: a shipment of concentrated red, blue, green, and yellow food coloring has lost its labels.",
        },
        {
          type: "paragraph",
          text: "The analyst must choose the best wavelength to monitor each colorant from its absorbance spectrum, then build a standard curve that can later be used to determine the concentration of that colorant in an unknown sample. The experiment also trains handling of concentrated, staining solutions that stand in for a hazardous substance.",
        },
        {
          type: "numbers",
          items: [
            "Handle concentrated dye solutions without contaminating hands, clothing, equipment, or the workstation.",
            "Measure an absorbance spectrum and determine the wavelength of maximum absorbance for each coloring.",
            "Prepare a stock with maximum absorbance near 0.9–1.1 and make a two-fold serial dilution.",
            "Build a standard curve of absorbance versus concentration for each dye.",
            "Evaluate each curve for linearity (R² > 0.97), top-standard absorbance (< 1), and reproducibility.",
          ],
        },
        {
          type: "callout",
          label: "Hypotheses",
          text: "Each dye should show one dominant visible band consistent with its color, absorbance at λmax should be linear in concentration with R² > 0.97, and the two independent blue trials should give the same slope within experimental error.",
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
          text: "A colorant appears colored because it absorbs some wavelengths of visible light and transmits or reflects the others, so the observed color is related to the wavelengths that are not strongly absorbed. A blue dye absorbs orange-red light near 630 nm, a red dye absorbs green light near 500–530 nm, and a yellow dye absorbs violet-blue light near 430 nm.",
        },
        {
          type: "table",
          caption: "Table 1 — Reference values for FD&C dyes from the course reading",
          headers: ["Dye", "Common name", "Color", "M (g/mol)", "Reference λmax (nm)"],
          rows: [
            ["Blue No. 1", "Brilliant Blue FCF", "blue", "793", "625–630"],
            ["Green No. 3", "Fast Green FCF", "green", "809", "625"],
            ["Red No. 3", "Erythrosine", "pink/red", "898", "525–530"],
            ["Red No. 40", "Allura Red AC", "red", "496", "504"],
            ["Yellow No. 5", "Tartrazine", "yellow", "534", "426"],
            ["Yellow No. 6", "Sunset Yellow FCF", "orange", "452", "480"],
          ],
          align: ["left", "left", "left", "right", "right"],
        },
        {
          type: "formula",
          lines: [
            "A = ε l c",
            "c(stock) = V(dye) / V(final)",
            "c(n+1) = c(n) / 2",
            "A = m c + b",
          ],
        },
        {
          type: "paragraph",
          text: "Measuring at λmax gives the largest signal per unit concentration, so a small concentration change produces a larger absorbance change, and the effect of a small wavelength-setting error is smallest because the spectrum is flat at its peak. At high absorbance, above about 1, less light reaches the detector and the reading becomes less reliable, so concentrated samples must be diluted.",
        },
        {
          type: "paragraph",
          text: "Because the concentration of each commercial coloring is unknown, the concentration axis is expressed as the volume of undiluted dye per volume of solution, in µL/mL. The slope m is the sensitivity of the method; in terms of Beer's law it equals ε·l·c(dye) × 10^-3, where c(dye) is the molar concentration of the undiluted dye and the factor converts µL/mL to a volume fraction.",
        },
        {
          type: "formula",
          lines: [
            "s(y/x) = √[ Σ(Ai - Âi)² / (n - 2) ]",
            "s(m) = s(y/x) / √Sxx",
            "s(b) = s(y/x) √[ 1/n + c̄²/Sxx ]",
            "CI = ± t s   (t(0.975, 3) = 3.182)",
            "LOD = 3.3 s(y/x) / m ; LOQ = 10 s(y/x) / m",
          ],
        },
        {
          type: "callout",
          label: "A note on limits",
          text: "With only five points and no replicates, LOD and LOQ are rough estimates because they come from the scatter around the line only, not from repeated measurements of a low standard.",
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
            "Materials: red, blue, green, and yellow food coloring, distilled water, 1 cm glass cuvettes, SpectroVis spectrophotometer, micropipettes and tips, volumetric containers, labels.",
            "Safety (RAMP): some colorings are toxic at high concentration and with repeated use, and concentrated dye stains. Goggles and gloves were worn and absorbent paper was placed under the work area. Spills were wiped up immediately and the eyewash and hand-wash stations were located before starting.",
          ],
        },
        {
          type: "steps",
          items: [
            {
              title: "Workstation",
              text: "Goggles and gloves were put on, the bench was covered, and cuvettes, pipettes, water, labels, and notebook were gathered. Every container was labeled with dye name, trial number, dilution, and date, and glassware was inspected for cracks and residue.",
            },
            {
              title: "Absorbance spectrum",
              text: "A diluted solution of one dye was prepared so the spectrum was on scale. A clean cuvette was filled about two-thirds full with distilled water, wiped, and aligned with the light path, and the instrument was blanked in spectrum mode. The diluted dye was scanned across the visible range and λmax and its absorbance were recorded.",
            },
            {
              title: "Stock solution",
              text: "The concentrated dye was diluted so the maximum absorbance was about 0.9–1.1. If the reading was above about 1.0, a more dilute solution was prepared and the measurement repeated. Volumes used ranged from 3 µL in 20 mL to 20 µL in 12 mL.",
            },
            {
              title: "Serial standards",
              text: "A two-fold scheme was used, so each standard was half the concentration of the previous one, at relative fractions 1.00, 0.50, 0.25, 0.125, and 0.0625 of the stock. Water was added before dye where possible, each standard was mixed thoroughly with a clean tip, and exact concentrations were recorded.",
            },
            {
              title: "Measurement",
              text: "The wavelength was set to the measured λmax, cuvettes were checked for scratches and bubbles, the instrument was zeroed on the water blank, and standards were measured from most to least concentrated with clear faces wiped and the cuvette in the same orientation each time.",
            },
            {
              title: "Standard curve",
              text: "Concentration was plotted on the x-axis and absorbance on the y-axis as a scatter plot with a linear trendline, equation, and R². Steps 2–6 were repeated for each dye, and blue was repeated for a fifth trial.",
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
          caption: "Table 2 — Stock preparation and measured λmax for each trial",
          headers: ["Trial", "Dye volume / final volume", "Stock conc. (µL/mL)", "λmax (nm)", "Top standard A"],
          rows: [
            ["Blue 1", "10 µL / 20 mL", "0.500", "629.5", "0.774"],
            ["Blue 2", "5 µL / 10 mL", "0.500", "629.5", "0.885"],
            ["Green", "3 µL / 20 mL", "0.150", "628.1", "0.901"],
            ["Yellow", "20 µL / 12 mL", "1.667", "428.9", "1.032"],
            ["Red", "8 µL / 20 mL", "0.400", "522.9", "0.999"],
          ],
          align: ["left", "left", "right", "right", "right"],
        },
        {
          type: "table",
          caption: "Table 3 — Absorbance at λmax for the five standards of each trial (c in µL/mL)",
          headers: ["Standard", "Blue 1 c", "Blue 1 A", "Blue 2 c", "Blue 2 A", "Green c", "Green A"],
          rows: [
            ["1", "0.500", "0.774", "0.500", "0.885", "0.150", "0.901"],
            ["2", "0.250", "0.385", "0.250", "0.458", "0.075", "0.439"],
            ["3", "0.125", "0.226", "0.125", "0.252", "0.0375", "0.239"],
            ["4", "0.0625", "0.119", "0.0625", "0.140", "0.01875", "0.122"],
            ["5", "0.03125", "0.062", "0.03125", "0.066", "0.009375", "0.061"],
          ],
          align: ["left", "right", "right", "right", "right", "right", "right"],
        },
        {
          type: "table",
          caption: "Table 3 continued — Yellow and red standards",
          headers: ["Standard", "Yellow c", "Yellow A", "Red c", "Red A"],
          rows: [
            ["1", "1.667", "1.032", "0.400", "0.999"],
            ["2", "0.833", "0.538", "0.200", "0.560"],
            ["3", "0.417", "0.269", "0.100", "0.308"],
            ["4", "0.208", "0.160", "0.050", "0.168"],
            ["5", "0.104", "0.084", "0.025", "0.099"],
          ],
          align: ["left", "right", "right", "right", "right"],
        },
        {
          type: "table",
          caption: "Table 4 — Linear regression A = m c + b with 95 % confidence intervals (n = 5, 3 d.f.)",
          headers: ["Trial", "λmax (nm)", "Slope m", "Intercept b", "R²", "s(y/x)", "LOD", "LOQ"],
          rows: [
            ["Blue 1", "629.5", "1.497 ± 0.105", "0.023 ± 0.027", "0.9985", "0.0126", "0.028", "0.084"],
            ["Blue 2", "629.5", "1.723 ± 0.090", "0.026 ± 0.023", "0.9992", "0.0108", "0.021", "0.063"],
            ["Green", "628.1", "5.924 ± 0.273", "0.008 ± 0.021", "0.9994", "0.0098", "0.005", "0.017"],
            ["Yellow", "428.9", "0.605 ± 0.023", "0.026 ± 0.020", "0.9996", "0.0091", "0.050", "0.150"],
            ["Red", "522.9", "2.393 ± 0.221", "0.056 ± 0.046", "0.9975", "0.0212", "0.029", "0.089"],
          ],
          align: ["left", "right", "right", "right", "right", "right", "right", "right"],
        },
        {
          type: "table",
          caption: "Table 5 — Rubric criteria: top-standard absorbance and linearity",
          headers: ["Trial", "λmax (nm)", "Max A", "Max A < 1", "R²", "R² > 0.97"],
          rows: [
            ["Blue 1", "629.5", "0.774", "Pass", "0.9985", "Pass"],
            ["Blue 2", "629.5", "0.885", "Pass", "0.9992", "Pass"],
            ["Green", "628.1", "0.901", "Pass", "0.9994", "Pass"],
            ["Yellow", "428.9", "1.032", "Above 1", "0.9996", "Pass"],
            ["Red", "522.9", "0.999", "Pass", "0.9975", "Pass"],
          ],
          align: ["left", "right", "right", "left", "right", "left"],
        },
        {
          type: "paragraph",
          text: "All five curves meet R² > 0.97. Four of five have a maximum absorbance below 1; the yellow top standard at 1.032 sits just above the limit but inside the 0.9–1.1 target stated in the manual, and red at 0.999 is right at the edge. Blue 1 at 0.774 is the one stock that came out noticeably below the target window.",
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
          text: "Stock concentrations follow directly from the volumes used, and each subsequent standard is half the previous one.",
        },
        {
          type: "formula",
          lines: [
            "c(blue 1) = 10 µL / 20 mL = 0.500 µL/mL",
            "c(yellow) = 20 µL / 12 mL = 1.667 µL/mL",
            "c(yellow, std 2–5) = 0.833, 0.417, 0.208, 0.104 µL/mL",
          ],
        },
        {
          type: "paragraph",
          text: "For yellow, the mean concentration is 0.646 µL/mL and Sxx = 1.62. The least-squares fit gives a slope of 0.6051 ± 0.0228 and an intercept of 0.0258 ± 0.0196.",
        },
        {
          type: "formula",
          lines: [
            "m = Sxy / Sxx = 0.6051 AU per µL/mL",
            "b = ȳ - m c̄ = 0.0258",
            "LOD = 3.3(0.0091) / 0.6051 = 0.050 µL/mL",
            "LOQ = 10(0.0091) / 0.6051 = 0.150 µL/mL",
          ],
        },
        {
          type: "paragraph",
          text: "The fitted line can also be used to predict a better stock. For 18 µL of yellow dye in 12 mL, c = 1.50 µL/mL and A = 0.6051(1.50) + 0.0258 = 0.93, which would keep the top standard inside 0.9–1.0 instead of above 1.",
        },
        {
          type: "formula",
          lines: [
            "m = ε l c(dye) × 10^-3  →  c(dye) = 1000 m / (ε l)",
            "blue 1: c(dye) = 1000(1.4965) / 130000 = 0.0115 M ≈ 9.1 g/L",
            "yellow: ≈ 22 mM ≈ 11.8 g/L",
          ],
        },
        {
          type: "callout",
          label: "Reading the slope the right way",
          text: "The trendline equations exported from the spreadsheet, such as y = 0.6676x - 0.0153 for blue 1, are the reciprocal of the slopes in Table 4 because concentration was fitted as the dependent variable. R² is the same either way, but a standard curve must be written as A = m c + b, so the slopes in Table 4 are the ones to use for calibration.",
        },
      ],
    },
    {
      id: "discussion",
      label: "06",
      title: "Data Analysis & Error Sources",
      blocks: [
        {
          type: "table",
          caption: "Table 6 — Residuals and the intercept t-statistic (critical value 3.18 at 95 %, 3 d.f.)",
          headers: ["Trial", "Std 1", "Std 2", "Std 3", "Std 4", "Std 5", "t(b)"],
          rows: [
            ["Blue 1", "+0.0025", "-0.0124", "+0.0157", "+0.0022", "-0.0080", "2.73"],
            ["Blue 2", "-0.0029", "+0.0009", "+0.0103", "+0.0059", "-0.0142", "3.60"],
            ["Green", "+0.0043", "-0.0134", "+0.0088", "+0.0029", "-0.0026", "1.21"],
            ["Yellow", "-0.0025", "+0.0081", "-0.0092", "+0.0083", "-0.0048", "4.20"],
            ["Red", "-0.0140", "+0.0255", "+0.0128", "-0.0076", "-0.0168", "3.90"],
          ],
          align: ["left", "right", "right", "right", "right", "right", "right"],
        },
        {
          type: "paragraph",
          text: "All residuals are within ±0.026 absorbance units, at most 2.6 % of the top standard, and no curve shows a gross outlier. Red follows a curved pattern, negative then positive then negative again, which suggests slight curvature or a systematic dilution error rather than random scatter.",
        },
        {
          type: "paragraph",
          text: "Beer's law predicts a zero intercept, but all five intercepts are positive, from 0.008 to 0.056. The 95 % interval excludes zero for blue 2, yellow, and red, and includes zero for blue 1 and green. A positive intercept means the standards absorb slightly more than the blank, consistent with a small blanking offset, a slightly different cuvette position, or dye carry-over during dilution. It also explains why the ratio of adjacent two-fold standards falls below 2.",
        },
        {
          type: "table",
          caption: "Table 7 — Ratio of adjacent standards (expected 2.00 for an ideal two-fold dilution with zero intercept)",
          headers: ["Trial", "1/2", "2/3", "3/4", "4/5", "Mean"],
          rows: [
            ["Blue 1", "2.01", "1.70", "1.90", "1.92", "1.88"],
            ["Blue 2", "1.93", "1.82", "1.80", "2.12", "1.92"],
            ["Green", "2.05", "1.84", "1.96", "2.00", "1.96"],
            ["Yellow", "1.92", "2.00", "1.68", "1.90", "1.88"],
            ["Red", "1.78", "1.82", "1.83", "1.70", "1.78"],
          ],
          align: ["left", "right", "right", "right", "right", "right"],
        },
        {
          type: "paragraph",
          text: "Both blue trials gave the same λmax and linear curves, but their slopes differ: 1.497 ± 0.105 and 1.723 ± 0.090. The difference of 0.226 per µL/mL is about 15 %, and with a combined standard error of 0.044 it gives t ≈ 5.2, larger than the critical value at 3 d.f. Because both stocks were nominally 0.500 µL/mL, made as 10 µL in 20 mL and 5 µL in 10 mL, the gap points to stock preparation rather than the spectrophotometer: a half-microliter error is 10 % of a 5 µL aliquot but only 5 % of a 10 µL one.",
        },
        {
          type: "paragraph",
          text: "The slopes span a factor of about ten, from 0.605 for yellow to 5.92 for green, reflecting both the molar absorptivity and the strength of each concentrated product, which is why a different stock concentration was needed for each dye to bring the top standard near A = 1. Expressed as a fraction of the top standard, the LOD is about 3–7 % for every dye, so the lowest standard at 6.25 % of the stock sits close to the LOD and below the LOQ.",
        },
        {
          type: "table",
          caption: "Table 8 — Estimated concentration of undiluted dye, assuming one pure dye with literature ε",
          headers: ["Trial", "Assumed dye", "ε (L cm-1 mol-1)", "m", "c(dye) (mM)", "g/L"],
          rows: [
            ["Blue 1", "Blue No. 1", "130 000", "1.497", "11.5", "9.1"],
            ["Blue 2", "Blue No. 1", "130 000", "1.723", "13.3", "10.5"],
            ["Yellow", "Yellow No. 5", "27 300", "0.605", "22.2", "11.8"],
            ["Red", "Red No. 3", "31 000", "2.393", "77.2", "69.3"],
            ["Green", "Green No. 3", "43 000", "5.924", "137.8", "111.5"],
          ],
          align: ["left", "left", "right", "right", "right", "right"],
        },
        {
          type: "paragraph",
          text: "For blue, about 9–10 g/L, and yellow, about 12 g/L, the values are a plausible order of magnitude for liquid food coloring. The red and green values are far too high to be real dye contents, which is expected if those colorings are mixtures or if the dye absorptivity differs from the pure-dye reference. Those two values are treated as an order-of-magnitude check only.",
        },
        {
          type: "paragraph",
          text: "The measured λmax values identify the dyes reasonably well. Yellow at 428.9 nm is within 2.9 nm of tartrazine and far from Sunset Yellow at 480 nm. Blue at 629.5 nm falls inside the 625–630 nm window of Brilliant Blue FCF. Red at 522.9 nm is about 19 nm from Allura Red and 2–7 nm below erythrosine, so it is consistent with erythrosine or with a mixture. Green at 628.1 nm is within 3 nm of Fast Green FCF but also within 1.4 nm of the blue maximum, and because green colorings are often blended from a blue and a yellow dye, the measured band may come mainly from a blue component. A full spectrum would show whether a second yellow band is present, but the notebook records only the peak.",
        },
        {
          type: "bullets",
          items: [
            "Micropipetting 3–20 µL of viscous dye is the largest single error source; drops left in the tip bias the stock low.",
            "Imperfect mixing or carry-over in the serial dilution accumulates down the series, so the most dilute standard carries the largest relative uncertainty.",
            "Cuvette scratches, fingerprints, bubbles, and orientation all scatter light and inflate absorbance.",
            "A baseline offset after blanking explains the small positive intercepts.",
            "A 1–2 nm wavelength error is minor because the band is broad and flat at its peak.",
          ],
        },
        {
          type: "paragraph",
          text: "The positive intercepts should be fitted rather than forced through zero: forcing zero for blue 2 would raise the slope from 1.72 to about 1.80, a 4 % bias. The larger practical lesson is that a calibration curve should always be prepared from the same stock as the sample, because the blue trials show that two nominally identical stocks can differ by 15 %.",
        },
      ],
    },
  ],
  takeaways: [
    "All five curves cleared the rubric: R² between 0.9975 and 0.9996 with residuals inside 2.6 % of the top standard.",
    "Two nominally identical blue stocks produced slopes 15 % apart, so calibrate with the same stock as the sample.",
    "Yellow's top standard at 1.032 was the only one above 1; an 18 µL / 12 mL stock would have landed at 0.93.",
  ],
};