/**
 * Marimba Hypsometer — Renderer Module
 * Provides shared background/grid clearing and structural placeholder screens.
 * No gameplay visuals are rendered yet.
 */
(function (root) {
  const MH = (root.MarimbaHypsometer = root.MarimbaHypsometer || {});

  class Renderer {
    constructor(config) {
      this.config = config;
      this.environment = new MH.AmphitheaterEnvironment(config);
    }

    update(dt) {
      this.environment.update(dt);
    }

    clearAndDrawBackdrop(ctx, elapsedSeconds = 0, options = {}) {
      this.environment.render(ctx, elapsedSeconds, options);
    }

    drawTitlePlaceholder(ctx, elapsedSeconds) {
      const w = this.config.CANVAS_WIDTH;
      const h = this.config.CANVAS_HEIGHT;
      const c = this.config.COLORS;

      ctx.save();
      // Subtle translucent banner so the amphitheater shines through
      ctx.fillStyle = "rgba(24, 15, 18, 0.45)";
      ctx.strokeStyle = "rgba(217, 164, 65, 0.45)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect
        ? ctx.roundRect(w / 2 - 330, h / 2 - 145, 660, 152, 18)
        : ctx.rect(w / 2 - 330, h / 2 - 145, 660, 152);
      ctx.fill();
      ctx.stroke();

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const pulse = 0.5 + 0.5 * Math.sin(elapsedSeconds * 1.8);

      ctx.fillStyle = c.brass;
      ctx.font = '700 50px "Segoe UI", system-ui, sans-serif';
      ctx.shadowColor = "rgba(0, 0, 0, 0.55)";
      ctx.shadowBlur = 12;
      ctx.fillText(this.config.TITLE, w / 2, h / 2 - 86);
      ctx.shadowBlur = 0;

      ctx.fillStyle = `rgba(246, 239, 230, ${0.72 + pulse * 0.28})`;
      ctx.font = '500 18px "Segoe UI", system-ui, sans-serif';
      ctx.fillText(
        "Percussion Amphitheater Environment  •  Select a Level Below",
        w / 2,
        h / 2 - 32
      );
      ctx.restore();
    }

    drawLevelPlaceholder(ctx, level) {
      const w = this.config.CANVAS_WIDTH;
      const h = this.config.CANVAS_HEIGHT;
      const c = this.config.COLORS;

      ctx.save();
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      ctx.fillStyle = c.brass;
      ctx.font = '600 20px ui-monospace, SFMono-Regular, Consolas, monospace';
      ctx.fillText(`LEVEL SLOT ${level.id}`, w / 2, h / 2 - 72);

      ctx.fillStyle = c.textPrimary;
      ctx.font = '600 44px "Segoe UI", system-ui, sans-serif';
      ctx.fillText(level.title, w / 2, h / 2 - 20);

      ctx.fillStyle = c.textMuted;
      ctx.font = '400 19px "Segoe UI", system-ui, sans-serif';
      ctx.fillText(level.subtitle, w / 2, h / 2 + 30);

      ctx.fillStyle = "rgba(189, 169, 148, 0.7)";
      ctx.font = '400 15px ui-monospace, SFMono-Regular, Consolas, monospace';
      ctx.fillText(
        "Stub module ready (init / enter / update / render / exit)",
        w / 2,
        h / 2 + 76
      );
      ctx.restore();
    }
  }

  MH.Renderer = Renderer;
})(window);
