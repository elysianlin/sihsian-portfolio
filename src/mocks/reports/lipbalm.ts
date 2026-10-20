import type { LabReport } from "@/types/report";

export const lipBalmReport: LabReport = {
  slug: "anhydrous-lip-balm",
  course: "CHEM 290R — Cosmetic Chemistry Lab",
  title: "Preparation and Evaluation of an Anhydrous Lip Balm",
  subtitle: "Weighing, melting and pouring a 20-g beeswax–shea balm, and why the third tin went grainy",
  performed: "October 2, 2026",
  reported: "October 9, 2026",
  pdfUrl:
    "https://storage.helloreaddy.io/project_files/f68dbe54-507b-4a77-8cd7-aa2f49de1067/3ccf32fd-ab4b-450a-9aac-826efaaf51d1_lipbalm.pdf",
  keywords: [
    "Anhydrous formulation",
    "Beeswax",
    "Shea butter",
    "Crystallization",
    "Cosmetic chemistry",
  ],
  teaser:
    "Five ingredients, a 75 °C melt and three tins poured in sequence. The composition came out within 0.06 percentage points of design — the graininess in tin three was processing, not weighing.",
  abstract:
    "A 20.00-g anhydrous lip balm was formulated from beeswax (30 %), shea butter (35 %), petroleum jelly (15 %), jojoba oil (19 %) and vitamin E oil (1 % w/w). The ingredients were weighed to within 0.06 g of target, giving a charged mass of 20.135 g (+0.68 %), melted at 75 °C, mixed, and poured into three containers. The product was pale yellow, uniform, matte, silky and easy to spread. The first two containers felt very smooth and similar to each other, whereas the third felt slightly grainy because the melt had begun to solidify during pouring. No ingredient fraction changed by more than 0.06 percentage points, so the graininess is attributed to processing — late pouring and crystal growth — rather than to weighing error. The final product mass was not measured, so no yield is reported.",
  tone: "secondary",
  image:
    "https://readdy.ai/api/search-image?query=Stylized%20paper%20collage%20illustration%20of%20three%20small%20open%20round%20lip%20balm%20tins%20filled%20with%20pale%20yellow%20balm%20arranged%20in%20a%20row%20on%20cream%20paper%2C%20beside%20scattered%20beeswax%20pellets%20and%20a%20small%20amber%20dropper%20bottle%2C%20warm%20honey%20and%20soft%20butter%20tones%20with%20light%20beige%20paper%20textures%2C%20flat%20editorial%20cut%20paper%20art%2C%20soft%20diffused%20daylight%2C%20minimal%20cosmetic%20laboratory%20aesthetic%2C%20subtle%20paper%20grain%20and%20gentle%20shadows&width=900&height=610&seq=lipbalm-report-cover-06&orientation=landscape",
  imageAlt:
    "Paper collage illustration of three pale yellow lip balm tins with beeswax pellets",
  metrics: [
    { value: "+0.68 %", label: "Batch mass", note: "20.135 g against 20.00 g" },
    { value: "80.0 %", label: "Structurant fraction", note: "beeswax, shea butter, petroleum jelly" },
    { value: "≤ 0.06 pp", label: "Composition shift", note: "largest was shea butter" },
    { value: "3 tins", label: "Poured", note: "third one grainy" },
  ],
  sections: [
    {
      id: "introduction",
      label: "01",
      title: "Introduction & Objectives",
      blocks: [
        {
          type: "paragraph",
          text: "Lip balm is an anhydrous cosmetic: it forms a protective, emollient film on the lips with no water in the formula. Because there is no aqueous phase, pH is irrelevant and microbial risk is far lower than in a lotion, so the whole behaviour of the product is set by the ratio and compatibility of its waxes, butters and oils. Beeswax is the main structuring agent and gives firmness and heat resistance. Shea butter provides body and emollience, and petroleum jelly adds occlusivity, slip and adhesion. Jojoba oil is a liquid wax ester that improves glide, and vitamin E (tocopherol) is added at a low level as an antioxidant for the oils — it is not a preservative.",
        },
        {
          type: "paragraph",
          text: "Texture depends on the balance between solid and liquid components, and just as much on how the melt is processed. Incomplete melting, poor mixing, or pouring after crystallization has already started can produce graininess, poor homogeneity or oil separation. The melt must be fully liquid and uniform when it is poured, then cooled without disturbance so the solids crystallize into a fine, even network.",
        },
        {
          type: "numbers",
          items: [
            "Prepare a 20.00-g anhydrous lip balm from the proposed formulation.",
            "Weigh each ingredient accurately and quantify the deviation from target.",
            "Evaluate the product for appearance, texture, spreadability, gloss and homogeneity.",
            "Calculate the actual batch mass and actual composition.",
            "Identify processing errors and propose concrete improvements.",
          ],
        },
        {
          type: "callout",
          label: "Hypothesis",
          text: "If the five ingredients are combined in the proposed proportions and processed with controlled heating, thorough mixing and undisturbed cooling, then the lip balm will be firm, smooth, homogeneous and low in gloss, with good spreadability. Beeswax and shea butter are expected to provide structure, jojoba oil to improve glide, and petroleum jelly to improve adhesion.",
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
          text: "An anhydrous formulation contains little or no water. Without an aqueous phase there is no pH to measure and microbial growth is much less of a concern than in a lotion, although oxidation of the unsaturated oils — rancidity — remains the main shelf-life problem. That is the entire justification for the vitamin E: it is a radical-chain terminator, not a preservative.",
        },
        {
          type: "table",
          caption: "Table 1 — Formulation of the 20.00-g lip balm",
          headers: ["Ingredient", "Function", "Approx. melting", "% w/w", "Target mass (g)"],
          rows: [
            ["Beeswax pellets", "Structuring agent", "62–65 °C", "30.0", "6.00"],
            ["Shea butter", "Emollient, bodying agent", "30–45 °C", "35.0", "7.00"],
            ["Petroleum jelly", "Occlusive, adhesion, slip", "40–60 °C", "15.0", "3.00"],
            ["Jojoba oil", "Liquid emollient, glide", "liquid (~10 °C)", "19.0", "3.80"],
            ["Vitamin E oil", "Antioxidant", "liquid", "1.0", "0.20"],
            ["Total", "—", "—", "100.0", "20.00"],
          ],
          align: ["left", "left", "left", "right", "right"],
        },
        {
          type: "paragraph",
          text: "Two substitutions were made against the original formulation. Mango butter was not available in the laboratory on the day of the experiment, so shea butter was used in its place, and the instructor advised against lanolin because of its strong odour, so petroleum jelly replaced it. All percentages were kept unchanged, which means the substitution is a variable that was never controlled — shea is softer and has a broader melting range than mango butter, and petroleum jelly is a hydrocarbon rather than a wax ester.",
        },
        {
          type: "paragraph",
          text: "Shea butter and beeswax both contain high-melting triglycerides and esters that crystallize on cooling. A melt that cools slowly, or that is stirred and poured while crystals are already forming, grows large crystals that are felt as grains on the lips. A melt that is fully liquid and then cools quickly forms many small crystals, which feel smooth. The ratio of structurants to liquid oil sets the other half of the texture: more beeswax gives a harder balm, more oil gives a softer one with better glide.",
        },
        {
          type: "formula",
          lines: [
            "m(i) = m(batch) × w(i) / 100",
            "w(i, actual) = m(i, actual) / Σm(actual) × 100",
            "δ(i) = (m(i, actual) − m(i, target)) / m(i, target) × 100",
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
            "Materials: beeswax pellets, shea butter, petroleum jelly, jojoba oil, vitamin E oil.",
            "Equipment: analytical balance, heat-resistant container, water bath or hot plate, thermometer, stirring tool or spatula, weighing boats, labels, three product containers.",
            "Safety: the main hazard is contact with hot melt or hot containers, since melted waxes and oils cause burns. Lab coat, safety glasses, gloves and heat-resistant handling were used throughout. The product was not applied to the lips. Wax and oil residues were not poured down the sink; waste was disposed of as directed by the instructor.",
          ],
        },
        {
          type: "steps",
          items: [
            {
              title: "Calculate the charge",
              text: "Each ingredient mass was calculated from the batch mass and its percentage in the formulation (Eq. 1) and written into the notebook as a weighing sheet before anything was opened.",
            },
            {
              title: "Weigh the ingredients",
              text: "Every ingredient was weighed separately into a tared weighing boat and the reading recorded to the full resolution of the balance — 0.01 g for most ingredients and 0.001 g for jojoba oil.",
            },
            {
              title: "Melt the structurants",
              text: "Beeswax, shea butter and petroleum jelly were combined in a heat-resistant container and heated in a water bath to 75 °C, roughly 10 °C above the top of the beeswax melting range, until the mixture was completely liquid and clear.",
            },
            {
              title: "Add the liquid oils",
              text: "Jojoba oil was added and stirred until the melt was uniform. The container was then removed from the heat and allowed to cool slightly before vitamin E oil was added and mixed through, so the antioxidant was not held at a needlessly high temperature.",
            },
            {
              title: "Pour",
              text: "The melt was poured into three containers in sequence. The pot was not held at temperature during pouring, so the melt cooled as the containers were filled.",
            },
            {
              title: "Cool and evaluate",
              text: "The containers cooled undisturbed until firm, then the product was examined for colour, gloss, homogeneity, spreadability and graininess. Hardness, odour, sweating and the final product mass were not recorded.",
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
          caption: "Table 2 — Observations on the finished product",
          headers: ["Property", "Observation"],
          rows: [
            ["Colour", "Pale (light) yellow"],
            ["Appearance", "Uniform; matte surface rather than glossy"],
            ["Texture", "Very silky and smooth overall; see pour sequence"],
            ["Spreadability", "Very easy to spread — glides on application"],
            ["Gloss level", "Low (matte)"],
            ["Homogeneity", "Uniform in colour and appearance"],
            ["Graininess", "None in containers 1 and 2; slight graininess in container 3"],
            ["Pour sequence", "1 and 2 similar and very silky; the melt began to solidify during pouring, so 3 felt grainy"],
            ["Hardness / stickiness", "Not recorded"],
            ["Odour / flavour", "Not recorded"],
            ["Oil separation or sweating", "Not recorded"],
            ["Final product mass", "Not measured"],
          ],
          align: ["left", "left"],
        },
        {
          type: "table",
          caption: "Table 3 — Processing conditions",
          headers: ["Variable", "Recorded value"],
          rows: [
            ["Heating temperature", "75 °C"],
            ["Heating start time", "2:20 pm"],
            ["Mixing and cooling time", "Not recorded"],
            ["Containers filled", "3"],
          ],
          align: ["left", "left"],
        },
        {
          type: "table",
          caption: "Table 4 — Theoretical versus actual ingredient masses",
          headers: ["Ingredient", "Target (%)", "Target (g)", "Actual (g)", "Δm (g)", "δ (%)", "Actual (%)"],
          rows: [
            ["Beeswax", "30.0", "6.00", "6.03", "+0.030", "0.50", "29.95"],
            ["Shea butter", "35.0", "7.00", "7.06", "+0.060", "0.86", "35.06"],
            ["Petroleum jelly", "15.0", "3.00", "3.03", "+0.030", "1.00", "15.05"],
            ["Jojoba oil", "19.0", "3.80", "3.815", "+0.015", "0.39", "18.95"],
            ["Vitamin E oil", "1.0", "0.20", "0.200", "0.000", "0.00", "0.99"],
            ["Total", "100.0", "20.00", "20.135", "+0.135", "+0.68", "100.00"],
          ],
          align: ["left", "right", "right", "right", "right", "right", "right"],
        },
        {
          type: "paragraph",
          text: "Every ingredient came out slightly above target, by between 0.015 g and 0.06 g. Because all five drift in the same direction, this looks like a systematic bias in the weighing step rather than random scatter — most likely a balance that was zeroed once at the start and never re-tared, or over-pouring on the last few pellets of each ingredient.",
        },
        {
          type: "table",
          caption: "Table 5 — Structurant and liquid fractions, target versus actual",
          headers: ["Quantity", "Target", "Actual"],
          rows: [
            ["Beeswax + shea + petroleum jelly (g)", "16.00", "16.12"],
            ["Jojoba + vitamin E (g)", "4.00", "4.015"],
            ["Structurant fraction (%)", "80.0", "80.06"],
            ["Beeswax : liquid oil", "1.500", "1.502"],
          ],
          align: ["left", "right", "right"],
        },
        {
          type: "paragraph",
          text: "The single most informative observation was not a number but a sequence: texture changed with the order of pouring. Containers 1 and 2 were silky and effectively identical, and by container 3 the melt had thickened enough to carry crystals into the tin.",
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
          text: "The total actual batch mass is the sum of the five measured masses, and the excess over target follows directly.",
        },
        {
          type: "formula",
          lines: [
            "m(batch, actual) = 6.03 + 7.06 + 3.03 + 3.815 + 0.200 = 20.135 g",
            "excess over target = 20.135 − 20.00 = +0.135 g (+0.68 %)",
          ],
        },
        {
          type: "paragraph",
          text: "Actual composition is each measured mass divided by the measured total, and the deviation δ is the difference from the design percentage relative to the design value.",
        },
        {
          type: "formula",
          lines: [
            "w(beeswax) = 6.03 / 20.135 × 100 = 29.95 %",
            "w(shea butter) = 7.06 / 20.135 × 100 = 35.06 %",
            "w(vitamin E) = 0.200 / 20.135 × 100 = 0.99 %",
            "δ(shea butter) = (7.06 − 7.00) / 7.00 × 100 = +0.86 %",
            "Σ w(actual) = 100.00 % ✓",
          ],
        },
        {
          type: "paragraph",
          text: "The readings carry two or three decimals, so reading uncertainty is taken as the last recorded digit. Added in quadrature across four 0.01 g readings and one 0.001 g reading, the uncertainty on the total is about 0.02 g.",
        },
        {
          type: "formula",
          lines: [
            "u(m(batch)) = √[4(0.01)² + (0.001)²] ≈ 0.02 g",
            "excess 0.135 g >> 0.02 g  →  real, but only +0.68 %",
          ],
        },
        {
          type: "paragraph",
          text: "So the 0.135 g excess is larger than the resolution of the balance — it is a genuine overshoot, not rounding — yet at 0.68 % it is small in formulation terms. The largest shift in any ingredient fraction is 0.06 percentage points (shea butter, 35.06 % against 35.0 %), which is far too small to change texture noticeably. Product yield could not be calculated because the filled containers were never weighed; the maximum possible product mass equals the charged mass, 20.135 g.",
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
          text: "The product was pale yellow, uniform, matte and very easy to spread, and containers 1 and 2 were genuinely silky. Those results support the hypothesis for the firmness-related and surface properties: the matte look is consistent with 30 % beeswax and 35 % shea butter, and the glide is consistent with the jojoba oil. The hypothesis was only mostly supported, because container 3 was slightly grainy, and hardness, stickiness and oil sweating were never recorded, so nothing can be said about them.",
        },
        {
          type: "callout",
          label: "The graininess was processing, not chemistry",
          text: "The formulation was reproduced to within 0.06 percentage points, so composition cannot explain the difference between tins. As the melt cooled in the pot, beeswax and the high-melting fractions of shea butter began to crystallize. The first pours carried a fully liquid melt that then cooled quickly in the container, giving many small crystals. By the third pour the melt already contained crystals, and those grew into a noticeably rougher texture.",
        },
        {
          type: "paragraph",
          text: "Incomplete melting is unlikely to be the cause: 75 °C is about 10 °C above the top of the beeswax melting range, and the melt was clear before pouring. The graininess therefore points to timing and cooling rate rather than to temperature or to weighing.",
        },
        {
          type: "bullets",
          items: [
            "Late pouring — the main error. Pouring continued while the melt was solidifying, producing the grainy third container.",
            "Weighing — all masses were slightly above target, with the largest single deviation +1.00 % for petroleum jelly, and vitamin E was only recorded to 0.1 g resolution.",
            "Incomplete record — hardness, odour, sweating and cooling time were not noted, and the finished product was never weighed, which rules out a yield and a mass balance.",
            "Uncontrolled substitution — shea for mango butter and petroleum jelly for lanolin change the solid-to-liquid balance and the polarity of the oil phase, so the result describes this formula, not the original.",
          ],
        },
        {
          type: "paragraph",
          text: "Several improvements are straightforward. Keep the melt at 70–75 °C on the water bath throughout pouring and fill all containers quickly, ideally through a pipette or a pouring spout, into pre-warmed and pre-labelled tins. Cool the filled containers rapidly on a cold surface or in a refrigerator so many small crystals form rather than a few large ones. A grainy tin can simply be re-melted and re-poured, since the defect comes from crystal size rather than composition. Record the cooling time, hardness by a simple penetration or scratch test, the final mass, and sweating after 24 hours, and if a softer balm is wanted, run a second batch with a slightly lower beeswax-to-oil ratio.",
        },
        {
          type: "paragraph",
          text: "A 20.00-g anhydrous lip balm containing beeswax, shea butter, petroleum jelly, jojoba oil and vitamin E oil was prepared. Every ingredient landed within 1.0 % of target, the batch came out at 20.135 g (+0.68 %), and all composition fractions stayed within 0.06 percentage points of design. The product was pale yellow, uniform, matte, silky and easy to spread. The hypothesis held for appearance, glide and gloss, and failed only for the third container, which was grainy because the mixture began to solidify while it was being poured.",
        },
      ],
    },
  ],
  takeaways: [
    "The formula was reproduced to within 0.06 percentage points — the grainy tin was caused by pouring late, not by bad weighing.",
    "All five masses drifted high, which points to a systematic weighing bias rather than random error.",
    "Rapid, undisturbed cooling gives small crystals and a silky balm; slow or disturbed cooling gives grain.",
  ],
};