/**
 * Marimba Hypsometer — Configuration Module
 * Centralizes logical canvas dimensions, palette tokens, timing limits,
 * and game state constants.
 */
(function (root) {
  const MH = (root.MarimbaHypsometer = root.MarimbaHypsometer || {});

  MH.Config = Object.freeze({
    TITLE: "Marimba Hypsometer",
    VERSION: "0.1.0",

    // Virtual logical resolution (16:9). Scaled crisply to fit any viewport.
    CANVAS_WIDTH: 1280,
    CANVAS_HEIGHT: 720,
    ASPECT_RATIO: 16 / 9,
    MAX_DPR: 2,

    // Fixed/clamped frame timing
    MAX_DELTA_SECONDS: 0.05,
    FPS_SAMPLE_INTERVAL: 0.5,

    // High-level game states
    STATES: Object.freeze({
      BOOT: "BOOT",
      TITLE: "TITLE",
      LOADING: "LOADING",
      LEVEL_ACTIVE: "LEVEL_ACTIVE",
      PAUSED: "PAUSED",
    }),

    // Shared visual palette for placeholder rendering
    COLORS: Object.freeze({
      bgTop: "#241c17",
      bgBottom: "#14100e",
      gridLine: "rgba(217, 164, 65, 0.07)",
      frameBorder: "rgba(217, 164, 65, 0.3)",
      woodPrimary: "#8a5330",
      woodAccent: "#b97d4b",
      brass: "#d9a441",
      textPrimary: "#f6efe6",
      textMuted: "#bda994",
    }),
  });
})(window);
