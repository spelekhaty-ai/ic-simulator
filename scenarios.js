const SCENARIOS = [
  {
    id: "case1",
    tabTitle: "Case 1: Older Adult (Acid-Base)",
    title: "78F Post-Op Ischemic Bowel — Mild Respiratory Alkalosis",
    badge: "Ventilated • VC-CMV",
    patientVisual: {
      vented: true,
      chestTube: false,
      crrt: "none",
      ageGroup: "older",
      note: "Intubated • Enteral feed running at 55% goal"
    },
    vignette: {
      demographics: "78-year-old female (58 kg, BMI 21.5 kg/m²), ICU Day 4 s/p emergency laparotomy for ischemic bowel; PMH of COPD and CKD Stage 3.",
      clinicalStatus: "Hemodynamically stable off vasopressors. Temp 37.1°C. Continuous enteral nutrition running steadily at 55% of estimated goal for the past 14 hours. Ventilator rate was increased 45 minutes ago.",
      labs: "Recent ABG: pH 7.47 | PaCO₂ 34 mmHg | HCO₃⁻ 25 mEq/L | Lactate 1.1 mmol/L",
      equipmentNote: "Endotracheal tube cuff intact; no audible or measured circuit leak."
    },
    vent: {
      mode: "VC-CMV",
      waveformType: "vc_cmv",
      params: [
        { label: "VT (Set/Exp)", value: "420 / 418 mL" },
        { label: "RR (Total)", value: "18 / 18 bpm" },
        { label: "PEEP", value: "6 cmH₂O" },
        { label: "FiO₂", value: "0.35" },
        { label: "Ppeak / Pplat", value: "27 / 19 cmH₂O" },
        { label: "VE", value: "7.5 L/min" }
      ]
    },
    decision: {
      shouldRunIC: true,
      prompt: "Based on the clinical status, ABG, and ventilator parameters, should you initiate Indirect Calorimetry now?",
      options: [
        {
          id: "run",
          label: "Yes — Initiate Indirect Calorimetry",
          correct: true,
          feedback: "Correct. FiO₂ is 0.35, the circuit is leak-free, and the patient is hemodynamically stable. The mild respiratory alkalosis is an important factor to account for during RQ interpretation rather than a reason to withhold testing."
        },
        {
          id: "defer_alkalosis",
          label: "Defer — Mild respiratory alkalosis invalidates REE",
          correct: false,
          feedback: "Not quite. While acute hyperventilation transiently elevates VCO₂ and RQ as CO₂ stores wash out, VO₂ remains stable and carries ~80% of the Weir equation weight—making measured REE clinically valid."
        },
        {
          id: "defer_feeds",
          label: "Defer — Must hold enteral nutrition for 4 hours first",
          correct: false,
          feedback: "Continuous enteral nutrition running at a steady rate for >12 hours reflects true fed-state energy expenditure and should not be interrupted for ICU indirect calorimetry."
        }
      ]
    },
    icData: {
      modeLabel: "Ventilator Circuit Mode",
      vo2: 168,
      vco2: 163,
      rq: 0.97,
      ree: 1210,
      cvVo2: 4.2,
      cvVco2: 4.8,
      fiO2Measured: 0.35,
      statusText: "Steady State Achieved (%CV < 10%)"
    },
    postQuestions: [
      {
        question: "The IC study completes with REE 1,210 kcal/day and RQ 0.97 while receiving 55% of estimated caloric goals. How do you interpret the RQ of 0.97?",
        options: [
          {
            text: "Acute respiratory alkalosis (PaCO₂ 34 mmHg) from the recent rate increase is washing out non-metabolic CO₂ stores, elevating VCO₂ and RQ.",
            correct: true,
            rationale: "Correct. Increasing minute ventilation lowers PaCO₂ and pulls CO₂ out of bicarbonate/tissue pools until a new equilibrium is reached. An elevated RQ in the ICU is multifactorial and frequently driven by ventilation and acid-base shifts rather than carbohydrate overfeeding."
          },
          {
            text: "The patient is experiencing carbohydrate overfeeding and lipogenesis; reduce total calories by 20%.",
            correct: false,
            rationale: "Incorrect. The patient is only receiving 55% of estimated caloric needs—true overfeeding is not occurring. Treating an elevated RQ as automatic proof of overfeeding is an outdated misconception."
          },
          {
            text: "The Weir equation is invalid when RQ exceeds 0.95; discard the REE and use 25 kcal/kg.",
            correct: false,
            rationale: "Incorrect. The RQ (0.97) falls well within the physiological range (0.67–1.30), and VO₂ drives ~80% of the Weir equation calculation, keeping the 1,210 kcal/day REE reliable."
          }
        ]
      }
    ]
  },

  {
    id: "case2",
    tabTitle: "Case 2: Lung Transplant (Chest Tube)",
    title: "54M POD #3 Bilateral Lung Transplant — Pleural Chest Tube",
    badge: "Ventilated • PC-CMV",
    patientVisual: {
      vented: true,
      chestTube: true,
      chestTubeBubbling: false,
      crrt: "none",
      ageGroup: "adult",
      note: "Right pleural chest tube (fluid drainage only • zero bubbling)"
    },
    vignette: {
      demographics: "54-year-old male (76 kg, BMI 24.8 kg/m²), POD #3 s/p bilateral orthotopic lung transplantation for idiopathic pulmonary fibrosis.",
      clinicalStatus: "Weaning sedation, afebrile, stable hemodynamics on low-dose norepinephrine (0.03 mcg/kg/min). Receiving high-dose post-transplant methylprednisolone and tacrolimus.",
      labs: "ABG: pH 7.40 | PaCO₂ 41 mmHg | HCO₃⁻ 25 mEq/L",
      equipmentNote: "Right-sided chest tube connected to water-seal drainage for serosanguinous fluid output; fluid column tidals gently with zero air bubbling in the water-seal chamber."
    },
    vent: {
      mode: "PC-CMV",
      waveformType: "pc_cmv",
      params: [
        { label: "ΔP (Set)", value: "14 cmH₂O" },
        { label: "VTi / VTe", value: "510 / 508 mL" },
        { label: "RR (Total)", value: "14 / 14 bpm" },
        { label: "PEEP", value: "8 cmH₂O" },
        { label: "FiO₂", value: "0.40" },
        { label: "VE", value: "7.1 L/min" }
      ]
    },
    decision: {
      shouldRunIC: true,
      prompt: "Does the presence of the post-transplant chest tube prevent performing Indirect Calorimetry?",
      options: [
        {
          id: "run",
          label: "Yes — Initiate Indirect Calorimetry",
          correct: true,
          feedback: "Correct. A chest tube placed for fluid drainage without a bronchopleural air leak (confirmed by zero water-seal bubbling and matched VTi/VTe of 510 vs. 508 mL) does not lose respiratory gases."
        },
        {
          id: "reject_tube",
          label: "Reject — All chest tubes invalidate gas collection",
          correct: false,
          feedback: "Incorrect. Only an active parenchymal/bronchopleural air leak allows respiratory gas to escape through the chest tube rather than the expiratory limb of the ventilator."
        }
      ]
    },
    icData: {
      modeLabel: "Ventilator Circuit Mode",
      vo2: 275,
      vco2: 228,
      rq: 0.83,
      ree: 1925,
      cvVo2: 3.1,
      cvVco2: 3.4,
      fiO2Measured: 0.40,
      statusText: "Steady State Achieved (%CV < 10%)"
    },
    postQuestions: [
      {
        question: "How did you verify at the bedside that the chest tube would not compromise gas-exchange accuracy?",
        options: [
          {
            text: "Confirmed absence of bubbling in the water-seal chamber and verified inspired vs. expired tidal volumes (510 vs. 508 mL) were matched.",
            correct: true,
            rationale: "Correct. Combining visual inspection of the drainage atrium (no air leak) with ventilator volume comparison (VTi ≈ VTe) confirms complete expiratory gas capture."
          },
          {
            text: "Clamped the chest tube during the 15-minute indirect calorimetry measurement.",
            correct: false,
            rationale: "Incorrect and unsafe. Chest tubes should never be clamped solely to perform indirect calorimetry."
          }
        ]
      }
    ]
  },

  {
    id: "case3",
    tabTitle: "Case 3: Adolescent on APRV",
    title: "16F Severe Influenza Pneumonia/ARDS — APRV Mode",
    badge: "Ventilated • APRV",
    patientVisual: {
      vented: true,
      chestTube: false,
      crrt: "none",
      ageGroup: "adolescent",
      note: "Spontaneously breathing atop P-high on dexmedetomidine"
    },
    vignette: {
      demographics: "16-year-old female (62 kg, 168 cm), ICU Day 5 with severe influenza-associated pneumonia/ARDS, transitioning toward spontaneous breathing on APRV.",
      clinicalStatus: "Calm on low-dose dexmedetomidine, taking regular spontaneous breaths atop P-high. Vent settings and FiO₂ unchanged for 6 hours.",
      labs: "ABG: pH 7.39 | PaCO₂ 43 mmHg | HCO₃⁻ 26 mEq/L",
      equipmentNote: "Endotracheal tube cuff leak-free; steady spontaneous breathing pattern."
    },
    vent: {
      mode: "APRV",
      waveformType: "aprv",
      params: [
        { label: "P-high / P-low", value: "24 / 0 cmH₂O" },
        { label: "T-high / T-low", value: "4.5 / 0.5 sec" },
        { label: "Spont RR", value: "14 bpm" },
        { label: "FiO₂", value: "0.45" },
        { label: "Mean Paw", value: "21 cmH₂O" },
        { label: "VE (Total)", value: "8.2 L/min" }
      ]
    },
    decision: {
      shouldRunIC: true,
      prompt: "Can Indirect Calorimetry be performed on this 16-year-old patient ventilated on APRV?",
      options: [
        {
          id: "run",
          label: "Yes — Initiate Indirect Calorimetry",
          correct: true,
          feedback: "Correct. With stable FiO₂ (0.45), leak-free cuff, and calm spontaneous breathing atop P-high, a mixing-chamber indirect calorimeter can achieve steady state across multiple T-low release cycles."
        },
        {
          id: "reject_aprv",
          label: "Reject — APRV releases prevent valid gas sampling",
          correct: false,
          feedback: "Incorrect. Although APRV has brief expiratory releases and continuous bias flow, steady-state gas exchange can be measured accurately when spontaneous work of breathing is stable and %CV remains <10%."
        }
      ]
    },
    icData: {
      modeLabel: "Ventilator Circuit Mode (APRV)",
      vo2: 248,
      vco2: 211,
      rq: 0.85,
      ree: 1745,
      cvVo2: 6.4,
      cvVco2: 6.8,
      fiO2Measured: 0.45,
      statusText: "Steady State Achieved (%CV 6.8% < 10%)"
    },
    postQuestions: [
      {
        question: "Why is %CV slightly higher (6.8%) in this APRV scenario compared to controlled ventilation, and what does the measured REE (1,745 kcal/day) highlight?",
        options: [
          {
            text: "Spontaneous breaths atop P-high and intermittent T-low releases create breath-to-breath volume variation (still valid at <10% CV), and predictive equations often misestimate adolescent basal + critical illness needs.",
            correct: true,
            rationale: "Correct. Adolescent metabolism reflects both residual growth/developmental energy demand and acute inflammatory stress, making measured REE far more reliable than adult weight-based formulas."
          },
          {
            text: "A %CV of 6.8% exceeds the 5% ICU cutoff, so the test must be repeated under neuromuscular blockade.",
            correct: false,
            rationale: "Incorrect. The standard clinical steady-state threshold in critically ill patients is %CV < 10% over at least 5 consecutive minutes; paralysis is never indicated to obtain IC."
          }
        ]
      }
    ]
  },

  {
    id: "case4a",
    tabTitle: "Case 4A: Active Stable CRRT",
    title: "61M Septic Shock & AKI — Active Steady-State CVVHDF",
    badge: "Ventilated • Active CRRT",
    patientVisual: {
      vented: true,
      chestTube: false,
      crrt: "running",
      ageGroup: "adult",
      note: "CVVHDF running smoothly x 18h (Heparin anticoagulation)"
    },
    vignette: {
      demographics: "61-year-old male (82 kg, BMI 26.8 kg/m²), ICU Day 6 with septic shock and acute kidney injury on CVVHDF.",
      clinicalStatus: "CRRT blood flow (200 mL/min), dialysate/replacement rates, and systemic heparin anticoagulation have been unchanged for 18 hours. Acid-base status is completely compensated.",
      labs: "ABG: pH 7.38 | PaCO₂ 40 mmHg | HCO₃⁻ 23 mEq/L | Lactate 1.4 mmol/L",
      equipmentNote: "Ventilator settings stable for >12 hours; no circuit leak."
    },
    vent: {
      mode: "VC-CMV",
      waveformType: "vc_cmv",
      params: [
        { label: "VT (Set/Exp)", value: "460 / 460 mL" },
        { label: "RR (Total)", value: "16 / 16 bpm" },
        { label: "PEEP", value: "8 cmH₂O" },
        { label: "FiO₂", value: "0.40" },
        { label: "Ppeak / Pplat", value: "24 / 18 cmH₂O" },
        { label: "VE", value: "7.4 L/min" }
      ]
    },
    decision: {
      shouldRunIC: true,
      prompt: "The patient is actively receiving CVVHDF with heparin anticoagulation. Should you perform Indirect Calorimetry?",
      options: [
        {
          id: "run",
          label: "Yes — Initiate Indirect Calorimetry",
          correct: true,
          feedback: "Correct. Active CRRT is NOT a contraindication when circuit parameters and acid-base balance are at steady state."
        },
        {
          id: "reject_crrt",
          label: "Reject — CRRT always invalidates VCO₂ via filter CO₂ clearance",
          correct: false,
          feedback: "Incorrect. When CRRT flow rates and acid-base balance are stable, non-pulmonary CO₂ flux across the hemofilter is minimal and constant, allowing accurate REE measurement."
        }
      ]
    },
    icData: {
      modeLabel: "Ventilator Circuit Mode",
      vo2: 260,
      vco2: 216,
      rq: 0.83,
      ree: 1820,
      cvVo2: 3.6,
      cvVco2: 3.9,
      fiO2Measured: 0.40,
      statusText: "Steady State Achieved (%CV < 10%)"
    },
    postQuestions: [
      {
        question: "The IC monitor reports an REE of 1,820 kcal/day (RQ 0.83) during steady-state CVVHDF on heparin. How should this guide your nutrition prescription?",
        options: [
          {
            text: "Use the measured 1,820 kcal/day as the energy target, recognizing that steady-state CRRT does not require deferring IC or applying arbitrary calorie deductions.",
            correct: true,
            rationale: "Correct. Measured REE during stable CRRT reflects true resting metabolic demand and can be applied directly to the enteral/parenteral nutrition prescription."
          },
          {
            text: "Automatically subtract 200 kcal/day from the enteral goal because the patient is on CRRT.",
            correct: false,
            rationale: "Incorrect. Defaulting to a rote 200 kcal deduction regardless of CRRT anticoagulation and fluid settings is an unsupported habit—especially here, where heparin anticoagulation is used."
          }
        ]
      }
    ]
  },

  {
    id: "case4b",
    tabTitle: "Case 4B: CRRT Initiation (Reject)",
    title: "49F Acute Liver Failure — Imminent CRRT Start for Acidosis",
    badge: "Ventilated • Reject / Defer",
    patientVisual: {
      vented: true,
      chestTube: false,
      crrt: "priming",
      ageGroup: "adult",
      note: "CRRT priming at bedside • Acute severe metabolic acidosis"
    },
    vignette: {
      demographics: "49-year-old female (68 kg), ICU Day 1 with acute liver failure and worsening lactic acidosis.",
      clinicalStatus: "Nephrology and ICU nursing are priming a CRRT machine at the bedside to initiate high-bicarbonate CVVHDF within 10 minutes to correct severe metabolic acidosis. Patient is tachypneic to compensate.",
      labs: "ABG: pH 7.19 | PaCO₂ 26 mmHg | HCO₃⁻ 10 mEq/L | Lactate 9.4 mmol/L",
      equipmentNote: "Ventilator PRVC mode; high minute ventilation compensating for severe acidemia."
    },
    vent: {
      mode: "PRVC",
      waveformType: "pc_cmv",
      params: [
        { label: "VT (Target)", value: "450 mL" },
        { label: "RR (Total)", value: "26 bpm" },
        { label: "PEEP", value: "6 cmH₂O" },
        { label: "FiO₂", value: "0.45" },
        { label: "Ppeak", value: "23 cmH₂O" },
        { label: "VE", value: "11.7 L/min" }
      ]
    },
    decision: {
      shouldRunIC: false,
      prompt: "CRRT is about to start for severe metabolic acidosis (pH 7.19, HCO₃⁻ 10 mEq/L). Should you perform Indirect Calorimetry right now?",
      options: [
        {
          id: "defer",
          label: "Reject / Defer — Uncompensated acid-base disturbance & imminent CRRT initiation",
          correct: true,
          feedback: "Correct! The contraindication is not CRRT itself (as seen in Case 4A), but the acute acid-base disequilibrium and rapid bicarbonate/CO₂ shifts that occur as CRRT is initiated."
        },
        {
          id: "run_anyway",
          label: "Yes — Initiate Indirect Calorimetry before CRRT starts",
          correct: false,
          feedback: "Incorrect. Severe uncompensated acidosis (pH 7.19) and active bicarbonate buffering/hyperventilation violate steady-state gas exchange assumptions, and starting CRRT mid-window will rapidly shift systemic CO₂ stores."
        }
      ]
    },
    icData: null,
    postQuestions: [
      {
        question: "Comparing Case 4A and Case 4B, why is Indirect Calorimetry appropriate in 4A but deferred in 4B?",
        options: [
          {
            text: "It is the indication and timing—not the CRRT machine itself. Case 4B has severe uncompensated acidosis and imminent bicarbonate shifts upon CRRT initiation, violating steady state.",
            correct: true,
            rationale: "Correct. During acute lactic acidosis and CRRT initiation, endogenous bicarbonate buffering and dialysate bicarbonate loading cause large non-metabolic shifts in CO₂ excretion. Defer IC until acid-base balance and CRRT parameters stabilize."
          },
          {
            text: "PRVC ventilator mode cannot be used with indirect calorimetry, whereas VC-CMV in Case 4A can.",
            correct: false,
            rationale: "Incorrect. PRVC is compatible with indirect calorimetry; the barrier here is acute metabolic and acid-base instability."
          }
        ]
      }
    ]
  },

  {
    id: "case5",
    tabTitle: "Case 5: Non-Vented (Canopy)",
    title: "67M Necrotizing Pancreatitis — Spontaneously Breathing",
    badge: "Non-Vented • Canopy Mode",
    patientVisual: {
      vented: false,
      chestTube: false,
      crrt: "none",
      ageGroup: "older",
      note: "Spontaneously breathing on room air • Step-down unit"
    },
    vignette: {
      demographics: "67-year-old male (68 kg, BMI 22.1 kg/m²), recovering from severe necrotizing pancreatitis on the step-down unit with ongoing weight loss and early satiety.",
      clinicalStatus: "Alert, calm, resting supine for 25 minutes. Breathing room air comfortably (SpO₂ 97%, RR 16 bpm, HR 78 bpm). Receiving continuous nocturnal nasojejunal feeds (held 2 hours ago; fasting resting measurement).",
      labs: "VBG/BMP: HCO₃⁻ 24 mEq/L | Afebrile (36.8°C)",
      equipmentNote: "No mechanical ventilator. Clear ventilated canopy hood available for diluted-flow indirect calorimetry."
    },
    vent: {
      mode: "ROOM AIR (NON-VENTED)",
      waveformType: "spontaneous_pleth",
      params: [
        { label: "Interface", value: "Spontaneous" },
        { label: "SpO₂", value: "97% (RA)" },
        { label: "Resp Rate", value: "16 bpm" },
        { label: "Heart Rate", value: "78 bpm" },
        { label: "Canopy Flow", value: "36 L/min" },
        { label: "Target FeCO₂", value: "0.75%" }
      ]
    },
    decision: {
      shouldRunIC: true,
      prompt: "This patient is not mechanically ventilated. How should you proceed?",
      options: [
        {
          id: "run_canopy",
          label: "Initiate Indirect Calorimetry using Canopy / Hood Mode",
          correct: true,
          feedback: "Correct. Spontaneously breathing patients on room air (or low supplemental O₂ within canopy dilution limits) are ideal candidates for diluted-flow canopy hood indirect calorimetry."
        },
        {
          id: "reject_novent",
          label: "Reject — Indirect calorimetry requires an endotracheal tube",
          correct: false,
          feedback: "Incorrect. Indirect calorimetry is routinely performed in spontaneously breathing patients using a ventilated canopy hood (or facemask/mouthpiece)."
        }
      ]
    },
    icData: {
      modeLabel: "Canopy Hood (Diluted Flow)",
      vo2: 235,
      vco2: 195,
      rq: 0.83,
      ree: 1645,
      cvVo2: 4.1,
      cvVco2: 4.5,
      fiO2Measured: 0.21,
      statusText: "Canopy Seal Verified • Steady State (%CV < 10%)"
    },
    postQuestions: [
      {
        question: "Which quality-control check is specific to Canopy Hood indirect calorimetry compared to ventilator circuit testing?",
        options: [
          {
            text: "Verifying a leak-free plastic drape seal and adjusting canopy blower flow (~30–40 L/min) so diluted expiratory FeCO₂ stays within the analyzer's optimal range (~0.7–1.0%).",
            correct: true,
            rationale: "Correct. If canopy flow is set too high, CO₂ is overly diluted; if set too low, CO₂ accumulates inside the hood and stimulates hyperventilation."
          },
          {
            text: "Ensuring PEEP is set below 10 cmH₂O and checking endotracheal cuff pressure.",
            correct: false,
            rationale: "Incorrect. Those checks apply to mechanically ventilated patients rather than non-vented canopy measurements."
          }
        ]
      }
    ]
  }
];
