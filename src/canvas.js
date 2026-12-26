/**
 * Marimba Hypsometer — Canvas Manager Module
 * Handles canvas acquisition, devicePixelRatio scaling, responsive resizing,
 * and coordinate conversion from screen/client pixels to logical game units.
 */
(function (root) {
  const MH = (root.MarimbaHypsometer = root.MarimbaHypsometer || {});

  class CanvasManager {
    constructor(canvasId, config) {
      this.canvas = document.getElementById(canvasId);
      if (!this.canvas) {
        throw new Error(`Canvas element with id "${canvasId}" not found.`);
      }

      this.ctx = this.canvas.getContext("2d");
      this.config = config;

      this.logicalWidth = config.CANVAS_WIDTH;
      this.logicalHeight = config.CANVAS_HEIGHT;
      this.displayWidth = this.logicalWidth;
      this.displayHeight = this.logicalHeight;
      this.dpr = 1;

      this._resizeHandler = this.resize.bind(this);
      this._resizeObserver = null;
    }

    init() {
      this.resize();
      window.addEventListener("resize", this._resizeHandler);
      window.addEventListener("orientationchange", this._resizeHandler);

      if (typeof ResizeObserver === "function" && this.canvas.parentElement) {
        this._resizeObserver = new ResizeObserver(() => this.resize());
        this._resizeObserver.observe(this.canvas.parentElement);
      }

      return this;
    }

    resize() {
      const parent = this.canvas.parentElement;
      const rect = parent
        ? parent.getBoundingClientRect()
        : { width: window.innerWidth, height: window.innerHeight };

      const targetW = Math.max(1, Math.floor(rect.width));
      const targetH = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, this.config.MAX_DPR);

      this.displayWidth = targetW;
      this.displayHeight = targetH;
      this.dpr = dpr;

      const backingW = Math.round(targetW * dpr);
      const backingH = Math.round(targetH * dpr);

      if (this.canvas.width !== backingW || this.canvas.height !== backingH) {
        this.canvas.width = backingW;
        this.canvas.height = backingH;
      }

      this.canvas.style.width = `${targetW}px`;
      this.canvas.style.height = `${targetH}px`;

      // Scale context so all drawing uses logical 1280x720 coordinates
      const scaleX = backingW / this.logicalWidth;
      const scaleY = backingH / this.logicalHeight;
      this.ctx.setTransform(scaleX, 0, 0, scaleY, 0, 0);
    }

    clientToLogical(clientX, clientY) {
      const rect = this.canvas.getBoundingClientRect();
      const normX = (clientX - rect.left) / Math.max(1, rect.width);
      const normY = (clientY - rect.top) / Math.max(1, rect.height);
      return {
        x: normX * this.logicalWidth,
        y: normY * this.logicalHeight,
      };
    }

    destroy() {
      window.removeEventListener("resize", this._resizeHandler);
      window.removeEventListener("orientationchange", this._resizeHandler);
      if (this._resizeObserver) {
        this._resizeObserver.disconnect();
        this._resizeObserver = null;
      }
    }
  }

  MH.CanvasManager = CanvasManager;
})(window);
