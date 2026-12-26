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
    }

    clearAndDrawBackdrop(ctx) {
      const w = this.config.CANVAS_WIDTH;
      const h = this.config.CANVAS_HEIGHT;
      const c = this.config.COLORS;

      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, c.bgTop);
      grad.addColorStop(1, c.bgBottom);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Subtle logical coordinate grid (80px spacing)
      ctx.save();
      ctx.strokeStyle = c.gridLine;
      ctx.lineWidth = 1;
      const step = 80;

      ctx.beginPath();
      for (let x = step; x < w; x += step) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
      }
      for (let y = step; y < h; y += step) {
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
      }
      ctx.stroke();

      // Safe-area guide border
      ctx.strokeStyle = c.frameBorder;
      ctx.strokeRect(24, 24, w - 48, h - 48);
      ctx.restore();
    }

    drawTitlePlaceholder(ctx, elapsedSeconds) {
      const w = this.config.CANVAS_WIDTH;
      const h = this.config.CANVAS_HEIGHT;
      const c = this.config.COLORS;

      ctx.save();
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      // Gentle ambient pulse to visually confirm the rAF loop is alive
      const pulse = 0.5 + 0.5 * Math.sin(elapsedSeconds * 1.8);

      ctx.fillStyle = c.brass;
      ctx.font = '600 54px "Segoe UI", system-ui, sans-serif';
      ctx.fillText(this.config.TITLE, w / 2, h / 2 - 48);

      ctx.fillStyle = c.textMuted;
      ctx.font = '400 20px "Segoe UI", system-ui, sans-serif';
      ctx.fillText(
        "Project Structure Ready — Gameplay Not Implemented",
        w / 2,
        h / 2 + 12
      );

      ctx.fillStyle = `rgba(217, 164, 65, ${0.45 + pulse * 0.45})`;
      ctx.font = '500 16px ui-monospace, SFMono-Regular, Consolas, monospace';
      ctx.fillText(
        "Canvas 1280x720 (Responsive)  •  Levels Prepared: 2",
        w / 2,
        h / 2 + 56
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
