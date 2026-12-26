/**
 * Marimba Hypsometer — Input Manager Module
 * Captures keyboard and pointer state normalized to logical canvas coordinates.
 * No gameplay bindings are attached yet.
 */
(function (root) {
  const MH = (root.MarimbaHypsometer = root.MarimbaHypsometer || {});

  class InputManager {
    constructor(canvasManager) {
      this.canvasManager = canvasManager;
      this.keysDown = new Set();
      this.pointer = {
        x: 0,
        y: 0,
        isDown: false,
      };

      this._onKeyDown = (e) => {
        this.keysDown.add(e.code);
      };

      this._onKeyUp = (e) => {
        this.keysDown.delete(e.code);
      };

      this._onPointerMove = (e) => {
        const pos = this.canvasManager.clientToLogical(e.clientX, e.clientY);
        this.pointer.x = pos.x;
        this.pointer.y = pos.y;
      };

      this._onPointerDown = (e) => {
        const pos = this.canvasManager.clientToLogical(e.clientX, e.clientY);
        this.pointer.x = pos.x;
        this.pointer.y = pos.y;
        this.pointer.isDown = true;
      };

      this._onPointerUp = () => {
        this.pointer.isDown = false;
      };

      this._onBlur = () => {
        this.keysDown.clear();
        this.pointer.isDown = false;
      };
    }

    init() {
      const canvas = this.canvasManager.canvas;
      window.addEventListener("keydown", this._onKeyDown);
      window.addEventListener("keyup", this._onKeyUp);
      window.addEventListener("blur", this._onBlur);
      canvas.addEventListener("pointermove", this._onPointerMove);
      canvas.addEventListener("pointerdown", this._onPointerDown);
      window.addEventListener("pointerup", this._onPointerUp);
      return this;
    }

    isKeyDown(code) {
      return this.keysDown.has(code);
    }

    destroy() {
      const canvas = this.canvasManager.canvas;
      window.removeEventListener("keydown", this._onKeyDown);
      window.removeEventListener("keyup", this._onKeyUp);
      window.removeEventListener("blur", this._onBlur);
      canvas.removeEventListener("pointermove", this._onPointerMove);
      canvas.removeEventListener("pointerdown", this._onPointerDown);
      window.removeEventListener("pointerup", this._onPointerUp);
    }
  }

  MH.InputManager = InputManager;
})(window);
