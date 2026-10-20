import type { LabReport } from "@/types/report";

export const turbidityReport: LabReport = {
  slug: "protein-turbidity-standard-curve",
  course: "CHEM 250L — Organic & Biochemistry Lab",
  title: "A Protein-Powder Turbidity Curve",
  subtitle: "Using optical density at 595 nm as a safe model for bacterial growth",
  performed: "September 29, 2026",
  reported: "September 29, 2026",
  pdfUrl:
    "https://storage.helloreaddy.io/project_files/f68dbe54-507b-4a77-8cd7-aa2f49de1067/c2dd9a89-4f65-46a2-8b1e-0b52a6e218e1_chem250-1.pdf",
  keywords: ["Turbidity", "Optical density", "Serial dilution", "Regression", "Residual analysis"],
  teaser:
    "Five replicate trials, five two-fold standards each, and a curve that looks linear until you actually plot the residuals.",
  abstract:
    "A protein-powder suspension was prepared, diluted serially by factors of two, and measured at 595 nm with a SpectroVis Plus spectrophotometer to build a turbidity standard curve. Five independent trials each gave five standards from 0.005 g/mL to 0.0003125 g/mL. The mean optical densities were 0.9654, 0.5664, 0.3348, 0.1838, and 0.0962, with relative standard deviations of 3–9 %. A least-squares fit of the mean values gave OD595 = 182.19C + 0.0763 with R² = 0.9917 for C in g/mL, and the five individual-trial slopes agreed to within 2.7 % RSD. Although R² is high, a residual analysis shows systematic curvature: OD rises as C^0.83 rather than in direct proportion to C, the intercept is significantly nonzero, and the linear equation recovers the lowest standard with only 35 % accuracy. The curve is reliable for estimating concentrations between about 0.0006 and 0.005 g/mL but not below that. No unknown sample was measured, so no unknown concentration is reported.",
  tone: "secondary",
  image:
    "https://readdy.ai/api/search-image?query=Paper%20collage%20illustration%20of%20a%20rack%20of%20five%20test%20tubes%20with%20progressively%20paler%20milky%20white%20protein%20suspensions%2C%20a%20micropipette%20resting%20beside%20them%20and%20a%20compact%20spectrophotometer%20at%20the%20edge%20of%20the%20frame%2C%20cool%20soft%20grey%20and%20cream%20layered%20paper%20textures%2C%20flat%20editorial%20cut%20paper%20art%2C%20even%20diffused%20light%2C%20minimal%20biochemistry%20aesthetic%2C%20gentle%20paper%20grain&width=900&height=610&seq=turbidity-report-cover-04&orientation=landscape&nocache=true",
  imageAlt: "Paper collage illustration of a dilution series of cloudy protein suspensions",
  metrics: [
    { value: "182.19", label: "Slope", note: "mL/g, five-trial means" },
    { value: "0.9917", label: "R²", note: "high but misleading" },
    { value: "2.7 %", label: "Slope agreement", note: "RSD across trials" },
    { value: "0.826", label: "Power-law exponent", note: "C^0.83, R² 0.9979" },
  ],
  sections: [
    {
      id: "introduction",
      label: "01",
      title: "Introduction & Objectives",
      blocks: [
        {
          type: "paragraph",
          text: "Spectrophotometry measures how a sample interacts with light of a chosen wavelength. A spectrophotometer sends light through a blank or a sample, measures the transmitted intensity, and compares it with the blank. In this experiment a SpectroVis Plus instrument was used at 595 nm to measure the optical density of protein-powder suspensions that served as a safe model for a growing bacterial culture.",
        },
        {
          type: "paragraph",
          text: "As particle concentration increases, the suspension becomes cloudier and fewer photons reach the detector, so the OD reading increases. This is how culture growth is commonly monitored. Unlike a clear solution of one absorbing species, a suspension attenuates light mainly by scattering, so OD measures turbidity and relative particle concentration rather than a molar quantity.",
        },
        {
          type: "numbers",
          items: [
            "Work with a fine powder while maintaining a clean working area.",
            "Weigh accurately and prepare a protein-powder suspension of known concentration.",
            "Practice pipetting and a 1:2 serial dilution.",
            "Quantify turbidity as OD595 with a SpectroVis Plus spectrophotometer.",
            "Construct, analyze, and critically evaluate a standard curve from five replicate trials.",
          ],
        },
        {
          type: "callout",
          label: "Hypothesis",
          text: "If protein-powder concentration increases, then OD595 will increase because more suspended particles scatter light away from the detector. The relationship should be approximately linear over the tested range, so a linear regression could be used to estimate an unknown concentration.",
        },
      ],
    },
    {
      id: "theory",
      label: "02",
      title: "Background & Theory",
      blocks: [
        {
          type: "formula",
          lines: ["OD = -log10(I / I0)", "A = ε b c  (Beer's law, for a clear solution of one absorber)", "Cn = C0 (1/2)^n, n = 0, 1, 2, 3, 4"],
        },
        {
          type: "paragraph",
          text: "For a clear solution of a single absorber, Beer's law predicts absorbance proportional to concentration with a zero intercept. In a suspension, scattering also removes light, and at higher particle densities multiple scattering and particle shadowing mean the response need not stay exactly proportional to concentration. A measured OD of 1.0 corresponds to only 10 % of the incident light being transmitted, which is one reason the manual recommends keeping readings below about 1.0–1.1.",
        },
        {
          type: "paragraph",
          text: "The blank, distilled water, corrects for light lost to the solvent and cuvette, so the instrument reads approximately zero before any sample is measured. Cuvettes have a defined 1 cm path length; the clear faces must face the light beam and the frosted faces are for handling. Fingerprints, scratches, droplets, and bubbles scatter light and falsely increase OD.",
        },
        {
          type: "paragraph",
          text: "In a serial 1:2 dilution each tube receives equal volumes of the previous solution and solvent, so every step halves the concentration. Because each tube is made from the previous one, any pipetting error propagates and accumulates down the series, so the most dilute standard carries the largest relative uncertainty.",
        },
        {
          type: "formula",
          lines: [
            "m = Sxy / Sxx ; b = ȳ - m x̄",
            "s(y/x) = √[ Σ(yi - ŷi)² / (n - 2) ]",
            "s(m) = s(y/x) / √Sxx ; s(b) = s(y/x) √[1/n + x̄²/Sxx]",
            "C(unknown) = (y - b) / m",
            "LOD = 3.3 s(y/x) / m ; LOQ = 10 s(y/x) / m",
          ],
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
            "Materials: protein powder, distilled water, clean 1 cm cuvettes and Kimwipes, milligram balance with weighing vessel and spatula, beaker or centrifuge tube for the stock, four labeled dilution tubes, micropipettes and tips, SpectroVis Plus spectrophotometer (about 380–950 nm).",
            "Safety: goggles throughout, gloves and lab coat as directed. The main hazard was inhalation of fine powder, so the container was kept closed except during transfer and powder was added gradually, never directly onto the balance pan. Spills were removed promptly and liquids kept away from the instrument.",
          ],
        },
        {
          type: "steps",
          items: [
            {
              title: "Stock suspension",
              text: "A clean weighing vessel was tared on a milligram balance and protein powder was added with a clean spatula, with the actual mass recorded immediately. The powder was transferred to a clean container, distilled water was added to the recorded volume, and the mixture was stirred until the powder was dispersed and homogeneous.",
            },
            {
              title: "Blanking",
              text: "The SpectroVis Plus was turned on and allowed to initialize, absorbance/OD mode was selected, and the wavelength was set to 595 nm and verified. A clean unscratched cuvette was held by its frosted sides, filled two-thirds to three-quarters with distilled water, wiped, and placed with clear faces in the light path. After closing the lid the instrument was zeroed and the baseline confirmed to be near zero.",
            },
            {
              title: "Serial dilution",
              text: "Four labeled tubes (1:2, 1:4, 1:8, 1:16) were each pre-filled with 2.00 mL of distilled water. Exactly 2.00 mL of stock was added to the 1:2 tube and mixed, then 2.00 mL was transferred from each tube into the next with a clean tip each time, mixing before the following transfer.",
            },
            {
              title: "Measurement",
              text: "Every sample was mixed gently immediately before measurement, inspected for bubbles, and measured with the same blank, wavelength, cuvette type, fill level, and orientation. The undiluted stock and the four dilutions gave five standards per trial, and the whole experiment was repeated for five trials.",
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
          caption: "Table 1 — Stock-suspension masses, volumes, and calculated concentrations",
          headers: ["Trial", "Powder (g)", "Water (mL)", "Stock conc. (g/mL)", "Stock OD595"],
          rows: [
            ["1", "0.300", "60", "0.005000", "0.984"],
            ["2", "0.300", "60", "0.005000", "0.980"],
            ["3", "0.300", "60", "0.005000", "0.980"],
            ["4", "0.299", "60", "0.004983", "0.912"],
            ["5", "0.150", "30", "0.005000", "0.971"],
          ],
          align: ["left", "right", "right", "right", "right"],
        },
        {
          type: "paragraph",
          text: "All five stocks fell within or just outside the 0.90–1.10 target range, so no adjustment was needed. Trial 4 used 0.299 g, a 0.3 % concentration difference that is negligible, so nominal concentrations of 0.005 g/mL were used throughout, as in the spreadsheet.",
        },
        {
          type: "table",
          caption: "Table 2 — OD595 of the five standards in each trial, with mean, standard deviation, and RSD",
          headers: ["Trial", "0.005", "0.0025", "0.00125", "0.000625", "0.0003125"],
          rows: [
            ["1", "0.984", "0.581", "0.350", "0.189", "0.101"],
            ["2", "0.980", "0.563", "0.347", "0.189", "0.093"],
            ["3", "0.980", "0.586", "0.328", "0.183", "0.093"],
            ["4", "0.912", "0.555", "0.304", "0.171", "0.086"],
            ["5", "0.971", "0.547", "0.345", "0.187", "0.108"],
            ["Mean", "0.9654", "0.5664", "0.3348", "0.1838", "0.0962"],
            ["SD (n = 5)", "0.0302", "0.0167", "0.0192", "0.0076", "0.0085"],
            ["RSD (%)", "3.1", "2.9", "5.7", "4.1", "8.8"],
          ],
          align: ["left", "right", "right", "right", "right", "right"],
        },
        {
          type: "table",
          caption: "Table 3 — Linear regression of OD595 on concentration for each trial (n = 5 points, standard errors)",
          headers: ["Trial", "Slope m (mL/g)", "Intercept b", "s(y/x)", "R²"],
          rows: [
            ["1", "184.9 ± 10.5", "0.083 ± 0.027", "0.0400", "0.9905"],
            ["2", "184.4 ± 9.9", "0.077 ± 0.026", "0.0378", "0.9914"],
            ["3", "186.8 ± 10.5", "0.072 ± 0.027", "0.0401", "0.9906"],
            ["4", "174.2 ± 10.8", "0.068 ± 0.028", "0.0411", "0.9886"],
            ["5", "180.5 ± 7.9", "0.082 ± 0.021", "0.0303", "0.9942"],
            ["Mean ± SD", "182.2 ± 5.0", "0.0765 ± 0.0058", "—", "0.9911"],
          ],
          align: ["left", "right", "right", "right", "right"],
        },
        {
          type: "paragraph",
          text: "The five slopes average 182.2 mL/g with a standard deviation of 5.0, a 2.7 % RSD, and the intercepts agree to within about 0.015 OD units, so the calibration is reproducible from trial to trial.",
        },
        {
          type: "formula",
          lines: [
            "OD595 = (182.19 ± 9.62) C + (0.0763 ± 0.0248)",
            "R² = 0.9917 ; s(y/x) = 0.0367",
            "LOD ≈ 0.00066 g/mL ; LOQ ≈ 0.0020 g/mL",
          ],
        },
        {
          type: "table",
          caption: "Table 4 — Residuals and back-calculated concentrations from the fitted line",
          headers: ["C (g/mL)", "Mean OD", "Fitted OD", "Residual", "C calc (g/mL)", "Recovery (%)"],
          rows: [
            ["0.005000", "0.9654", "0.9873", "-0.0219", "0.004880", "97.6"],
            ["0.002500", "0.5664", "0.5318", "+0.0346", "0.002690", "107.6"],
            ["0.001250", "0.3348", "0.3041", "+0.0307", "0.001419", "113.5"],
            ["0.000625", "0.1838", "0.1902", "-0.0064", "0.000590", "94.4"],
            ["0.0003125", "0.0962", "0.1333", "-0.0371", "0.000109", "34.9"],
          ],
          align: ["right", "right", "right", "right", "right", "right"],
        },
      ],
    },
    {
      id: "calculations",
      label: "05",
      title: "Calculations",
      blocks: [
        {
          type: "formula",
          lines: [
            "C0 = 0.300 g / 60 mL = 0.00500 g/mL (trials 1–3)",
            "C0 = 0.299 g / 60 mL = 0.004983 g/mL (trial 4)",
            "C0 = 0.150 g / 30 mL = 0.00500 g/mL (trial 5)",
            "C(1:2) = 0.00500 (2.00 / 4.00) = 0.00250 g/mL",
            "C(1:4) = 0.00125 ; C(1:8) = 0.000625 ; C(1:16) = 0.0003125 g/mL",
          ],
        },
        {
          type: "paragraph",
          text: "For the highest standard (0.984, 0.980, 0.980, 0.912, 0.971) the mean is 0.9654 and the standard deviation is 0.0302, giving an RSD of 3.1 %.",
        },
        {
          type: "formula",
          lines: [
            "c̄ = 0.0019375 g/mL ; ȳ(OD) = 0.42932",
            "Sxx = 1.4531 × 10^-5 ; Sxy = 2.6474 × 10^-3",
            "m = Sxy / Sxx = 182.19 mL/g",
            "b = 0.42932 - (182.19)(0.0019375) = 0.0763",
          ],
        },
        {
          type: "formula",
          lines: [
            "s(y/x) = 0.0367",
            "s(m) = 0.0367 / √(1.4531 × 10^-5) = 9.62",
            "s(b) = 0.0248",
            "LOD = 3.3(0.0367) / 182.19 = 0.00066 g/mL",
            "LOQ = 10(0.0367) / 182.19 = 0.0020 g/mL",
          ],
        },
        {
          type: "formula",
          lines: [
            "Lowest standard: C calc = (0.0962 - 0.0763) / 182.19 = 0.000109 g/mL",
            "Recovery = (0.000109 / 0.0003125) × 100 = 34.9 %",
            "Illustrative unknown with OD = 0.500: C = (0.500 - 0.0763) / 182.19 = 0.00233 g/mL",
          ],
        },
        {
          type: "paragraph",
          text: "No unknown suspension was measured, so the last calculation is illustrative only and no unknown concentration is reported.",
        },
        {
          type: "callout",
          label: "Outlier check on the highest standard",
          text: "The lowest value, 0.912 in trial 4, lies 0.053 below the mean of 0.9654. Grubbs' statistic is 1.77 against a critical value of 1.715, and Dixon's ratio is 0.82 against 0.710 at 95 % confidence. The value is statistically flagged but was retained, because no procedural error was documented and the manual says to record every replicate.",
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
          text: "OD595 increased steadily with concentration in every trial, from 0.0962 at the lowest standard to 0.9654 at the stock, supporting the hypothesis. In the bacterial-growth analogy used in the lab, the concentrated stock resembles a dense stationary-phase culture, the 1:2 and 1:4 standards resemble mid- and early-log growth, and the most dilute standards resemble the lag phase.",
        },
        {
          type: "paragraph",
          text: "The five trials agreed well: slopes had a 2.7 % RSD and individual OD readings had 3–6 % RSD for the four more concentrated standards. Precision worsened to 8.8 % at the lowest concentration, which is expected because each dilution compounds the pipetting error of the previous one and because the same absolute noise of about 0.01 OD is a larger fraction of a small signal.",
        },
        {
          type: "table",
          caption: "Table 5 — Effect of data-handling choices on the regression of OD on C",
          headers: ["Data set", "Slope (mL/g)", "Intercept", "R²"],
          rows: [
            ["Five trial means (reported curve)", "182.19", "0.0763", "0.9917"],
            ["All 25 individual points pooled", "182.19 ± 4.02", "0.0763 ± 0.0104", "0.9890"],
            ["Trial 4 omitted", "184.17", "0.0784", "0.9921"],
            ["Highest standard omitted", "212.00", "0.0469", "0.9926"],
            ["Trial 4 with actual concentrations", "174.83", "0.0680", "0.9886"],
            ["Log-log power-law fit of means", "OD = 80.4 C^0.828", "—", "0.9979"],
          ],
          align: ["left", "right", "right", "right"],
        },
        {
          type: "callout",
          label: "R² can lie",
          text: "The high R² values (0.989–0.994) are misleading. The residuals of the mean fit are negative at both ends and positive in the middle, which is the signature of curvature rather than random scatter.",
        },
        {
          type: "bullets",
          items: [
            "Each halving of concentration lowers OD by a factor of only 1.70–1.91 instead of 2, so OD is not strictly proportional to C.",
            "A log-log fit gives OD proportional to C^0.83 with R² = 0.9979, and the linear fit visibly bends away from the data at low C.",
            "The positive intercept, significantly different from zero at t ≈ 7.4, cannot be real signal because the blank was zeroed and the response at C = 0 must be zero. It is an artifact of fitting a curved response with a straight line.",
            "Back-calculation recovers the upper standards within 6–14 % but the lowest standard at only 35 %, and the estimated LOQ of 0.0020 g/mL is higher than two of the standards used.",
          ],
        },
        {
          type: "paragraph",
          text: "The sub-linear response is plausible for a scattering suspension: at higher particle density, particles shadow one another and multiple scattering becomes important, so each added particle contributes slightly less additional attenuation. Removing the highest standard raises the slope to 212 and lowers the intercept to 0.047, confirming that the fit parameters depend on which part of the range is used. The straight-line curve should therefore be applied only to the middle of the range, roughly 0.0006–0.005 g/mL, and never extrapolated. A sample with OD above about 1.0 should be diluted and remeasured, and a power-law calibration would be more appropriate if the lowest standards matter.",
        },
        {
          type: "paragraph",
          text: "Trial 4 gave the lowest OD at every concentration and the lowest slope, 174 versus 180–187, and its stock reading of 0.912 was flagged by both outlier tests. Possible causes include a bubble, a smudged cuvette face, incomplete mixing, or particle settling before the sample was drawn. Omitting it changes the slope by only about 1 %, which is why it was kept.",
        },
        {
          type: "bullets",
          items: [
            "Systematic: a smudged or scratched cuvette face, or a bubble in the light path, present in every reading of a series, biases OD upward. A consistently biased pipette shifts all concentrations in the same direction and the error compounds down the series.",
            "Random: particle settling or incomplete mixing from sample to sample makes readings fluctuate unpredictably, and settling before sampling tends to lower the OD of that sample.",
            "Technique: blanking with the same solvent and cuvette type removes solvent and cuvette effects; wavelength must stay at 595 nm; mixing immediately before measurement matters because the particles settle.",
          ],
        },
        {
          type: "paragraph",
          text: "To improve the next run, each standard should be mixed immediately before it is read, the cuvette rewiped and checked for bubbles at every reading, and duplicate readings taken for each standard. Adding lower-concentration standards and fitting a power law would improve accuracy at low turbidity.",
        },
      ],
    },
  ],
  takeaways: [
    "Five independent trials reproduced the slope to 2.7 % RSD, so the measurement itself is reliable.",
    "The residuals form a clear negative-positive-negative pattern, so the response is slightly sub-linear, not truly linear.",
    "The curve is usable between about 0.0006 and 0.005 g/mL, but back-calculation of the lowest standard recovers only 35 %.",
  ],
};