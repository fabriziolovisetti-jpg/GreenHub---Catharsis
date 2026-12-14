/* ==========================================================================
   Green Hub — Modular CO2 Cube Impact Visualization Component
   Reads data exclusively from window.GREENHUB_IMPACT_CONFIG so real datasets
   can replace placeholder values without touching rendering logic.
   ========================================================================== */

(function () {
  function formatNum(num, decimals) {
    const lang = window.GreenHubI18n.getLang();
    return Number(num).toLocaleString(lang === "it" ? "it-IT" : "en-US", {
      maximumFractionDigits: decimals ?? 0,
      minimumFractionDigits: decimals ?? 0
    });
  }

  function mountImpactWidget(containerId) {
    const root = document.getElementById(containerId);
    const cfg = window.GREENHUB_IMPACT_CONFIG;
    if (!root || !cfg) return;

    let participationPct = cfg.university.defaultParticipationPct;
    let activeComparisonId = cfg.comparisons[0].id;

    function compute() {
      const students = Math.round((cfg.university.totalStudents * participationPct) / 100);
      const totalKg = students * cfg.university.kgCo2PerStudentPerYear;
      const totalTonnes = totalKg / 1000;
      const volumeM3 = totalKg / cfg.co2KgPerCubicMeter;
      const edgeMeters = Math.cbrt(volumeM3);
      const comp = cfg.comparisons.find((c) => c.id === activeComparisonId) || cfg.comparisons[0];
      const equivCount = volumeM3 / comp.referenceVolumeM3;
      return { students, totalTonnes, volumeM3, edgeMeters, comp, equivCount };
    }

    function render() {
      const { t, pick } = window.GreenHubI18n;
      const data = compute();

      // Scale SVG cube cleanly between 90px and 185px based on participation %
      const scale = 0.55 + (participationPct / 100) * 0.45;
      const svgSize = Math.round(190 * scale);

      root.innerHTML = `
        <div class="impact-panel">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:14px;">
            <span style="font-weight:700; font-size:0.95rem; color:#ffffff;">${t("impact.cubeHeader")}</span>
          </div>

          <div class="cube-stage">
            <div class="cube-viewport">
              <div class="iso-cube-wrap">
                <svg class="iso-cube-svg" width="${svgSize}" height="${svgSize}" viewBox="0 0 200 200" aria-label="CO2 volume cube">
                  <defs>
                    <linearGradient id="cubeTop" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stop-color="#a5e6a1"/>
                      <stop offset="100%" stop-color="#6dc466"/>
                    </linearGradient>
                    <linearGradient id="cubeLeft" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stop-color="#4eaf47"/>
                      <stop offset="100%" stop-color="#2e7d32"/>
                    </linearGradient>
                    <linearGradient id="cubeRight" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stop-color="#24723f"/>
                      <stop offset="100%" stop-color="#133b22"/>
                    </linearGradient>
                  </defs>
                  <!-- Top Face -->
                  <polygon points="100,18 178,60 100,102 22,60" fill="url(#cubeTop)" stroke="#e3f5e2" stroke-width="1.5"/>
                  <!-- Left Face -->
                  <polygon points="22,60 100,102 100,184 22,142" fill="url(#cubeLeft)" stroke="#bce6b9" stroke-width="1.2"/>
                  <!-- Right Face -->
                  <polygon points="178,60 178,142 100,184 100,102" fill="url(#cubeRight)" stroke="#bce6b9" stroke-width="1.2"/>
                  <!-- Dimension label inside cube -->
                  <text x="100" y="64" text-anchor="middle" fill="#0b2615" font-size="13" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">CO₂</text>
                </svg>
                <span class="cube-dimension-pill">
                  ${formatNum(data.edgeMeters, 1)} m × ${formatNum(data.edgeMeters, 1)} m × ${formatNum(data.edgeMeters, 1)} m
                </span>
              </div>

              <div style="max-width: 220px; text-align:left;">
                <div style="font-size:0.8rem; text-transform:uppercase; letter-spacing:0.06em; color:#bce6b9; font-weight:700; margin-bottom:4px;">
                  ${t("impact.cubeEdgeLabel")}
                </div>
                <div style="font-size:1.7rem; font-weight:800; color:#ffffff; line-height:1.15; margin-bottom:8px;">
                  ${formatNum(data.volumeM3, 0)} m³
                </div>
                <div style="font-size:0.86rem; color:#d2ebd6; line-height:1.45;">
                  ${pick(cfg.sourceNote)}
                </div>
              </div>
            </div>

            <div class="comparison-card">
              <div style="font-size:0.85rem; color:#bce6b9; font-weight:700; margin-bottom:10px;">
                ${t("impact.comparePrompt")}
              </div>
              <div class="comparison-tabs">
                ${cfg.comparisons
                  .map(
                    (c) => `
                  <button type="button" class="comparison-tab ${c.id === activeComparisonId ? "is-active" : ""}" data-comp="${c.id}">
                    ${pick(c.label)}
                  </button>
                `
                  )
                  .join("")}
              </div>
              <div style="font-size:1.18rem; font-weight:800; color:#ffffff; margin-bottom:4px;">
                ≈ ${formatNum(data.equivCount, data.equivCount < 10 ? 1 : 0)} ${pick(data.comp.unitName)}
              </div>
              <p style="margin:0; font-size:0.86rem; color:#cde5d1;">${pick(data.comp.description)}</p>
            </div>
          </div>

          <div class="impact-controls">
            <div class="impact-slider-row">
              <span>${t("impact.participationLabel")}</span>
              <strong>${participationPct}% (${formatNum(data.students, 0)} ${t("impact.studentsUnit")})</strong>
            </div>
            <input
              type="range"
              min="10"
              max="100"
              step="5"
              value="${participationPct}"
              class="impact-range"
              id="impact-participation-slider"
              aria-label="${t("impact.participationLabel")}"
            />

            <div class="impact-metrics">
              <div class="impact-metric-box">
                <div class="impact-metric-val">${formatNum(data.totalTonnes, 0)}</div>
                <div class="impact-metric-lbl">${t("impact.co2SavedLabel")} (${t("impact.tonnesUnit")})</div>
              </div>
              <div class="impact-metric-box">
                <div class="impact-metric-val">${formatNum(data.edgeMeters, 1)} m</div>
                <div class="impact-metric-lbl">${t("impact.cubeEdgeLabel")}</div>
              </div>
            </div>

            <div class="placeholder-badge">
              <span>●</span>
              <span>${t("impact.placeholderTag")}</span>
            </div>
          </div>
        </div>
      `;

      const slider = root.querySelector("#impact-participation-slider");
      if (slider) {
        slider.addEventListener("input", (e) => {
          participationPct = Number(e.target.value);
          render();
        });
      }

      root.querySelectorAll("[data-comp]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeComparisonId = btn.getAttribute("data-comp");
          render();
        });
      });
    }

    render();
    window.addEventListener("greenhub:langchange", render);
  }

  window.GreenHubImpact = {
    mountImpactWidget
  };
})();
