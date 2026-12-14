/* ==========================================================================
   Green Hub — Modular Impact Data Config (Easily Replaceable)
   --------------------------------------------------------------------------
   HOW TO REPLACE WITH REAL UNIPD DATA LATER:
   Update `IMPACT_CONFIG.metrics` below or swap `fetchRealImpactData()` to
   pull live JSON from your backend/CMS while keeping the exact same schema.
   ========================================================================== */

window.GREENHUB_IMPACT_CONFIG = {
  isPlaceholder: true,
  sourceNote: {
    en: "Illustrative baseline: assumes 0.42 tCO₂e saved/year per active student (e.g., modal shift + campus energy habits + project multiplier). Replace with verified UniPd survey & sustainability office data.",
    it: "Modello illustrativo: ipotizza 0,42 tCO₂e risparmiate/anno per studente attivo (es. mobilità sostenibile + risparmio energetico + effetto progetto). Sostituibile con dati reali dell'Ateneo."
  },
  university: {
    totalStudents: 70000, // Approximate University of Padova student body
    defaultParticipationPct: 100,
    kgCo2PerStudentPerYear: 420 // 0.42 tonnes CO2e/year illustrative unit impact
  },
  // Density of CO2 gas at 1 atm, 15°C ≈ 1.87 kg/m³
  co2KgPerCubicMeter: 1.87,
  comparisons: [
    {
      id: "prato",
      label: { en: "Prato della Valle", it: "Prato della Valle" },
      referenceVolumeM3: 900000, // 90,000 m² area × 10 m height layer ≈ 900,000 m³
      unitName: { en: "layers of 10 m over Prato della Valle", it: "strati alti 10 m su Prato della Valle" },
      description: {
        en: "Prato della Valle covers ~90,000 m². Filling the whole square 10 meters high equals 900,000 m³.",
        it: "Prato della Valle misura circa 90.000 m². Riempire l'intera piazza fino a 10 metri di altezza equivale a 900.000 m³."
      }
    },
    {
      id: "buses",
      label: { en: "Padova City Buses", it: "Autobus Urbani Padova" },
      referenceVolumeM3: 75, // ~12m × 2.5m × 2.5m ≈ 75 m³
      unitName: { en: "city buses filled with CO₂ gas", it: "autobus urbani colmi di CO₂" },
      description: {
        en: "A standard 12-meter Padova urban bus has an internal/exterior box volume of about 75 m³.",
        it: "Un autobus urbano standard da 12 metri occupa un volume di circa 75 m³."
      }
    },
    {
      id: "pools",
      label: { en: "Olympic Pools", it: "Piscine Olimpiche" },
      referenceVolumeM3: 2500, // 50m × 25m × 2m
      unitName: { en: "Olympic swimming pools", it: "piscine olimpioniche" },
      description: {
        en: "An Olympic swimming pool (50 m × 25 m × 2 m) holds 2,500 m³ of volume.",
        it: "Una piscina olimpionica (50 m × 25 m × 2 m) ha un volume di 2.500 m³."
      }
    },
    {
      id: "balloons",
      label: { en: "Hot Air Balloons", it: "Mongolfiere" },
      referenceVolumeM3: 2800,
      unitName: { en: "standard hot air balloons", it: "mongolfiere standard" },
      description: {
        en: "A typical sport hot air balloon envelope has a volume of roughly 2,800 m³.",
        it: "L'involucro di una tipica mongolfiera sportiva ha un volume di circa 2.800 m³."
      }
    }
  ]
};
