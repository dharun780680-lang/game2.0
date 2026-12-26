/**
 * Marimba Hypsometer — Main Entry Point & Game Loop
 * Initializes core modules, registers Level 1 & Level 2, and runs the
 * requestAnimationFrame loop with delta-time clamping and FPS sampling.
 */
(function (root) {
  const MH = (root.MarimbaHypsometer = root.MarimbaHypsometer || {});

  class Game {
    constructor() {
      this.config = MH.Config;
      this.canvasManager = new MH.CanvasManager("game-canvas", this.config);
      this.assets = new MH.AssetLoader();
      this.input = new MH.InputManager(this.canvasManager);
      this.audio = new MH.AudioSystem();
      this.state = new MH.StateManager(this.config.STATES.BOOT);
      this.levels = new MH.LevelManager();
      this.renderer = new MH.Renderer(this.config);

      // Loop timing
      this.rafId = null;
      this.isRunning = false;
      this.lastTimestamp = 0;
      this.elapsedSeconds = 0;

      // FPS readout sampling
      this.fpsAccumulator = 0;
      this.fpsFrames = 0;
      this.currentFps = 0;

      // DOM shell references
      this.stateLabel = document.getElementById("state-label");
      this.levelLabel = document.getElementById("level-label");
      this.fpsLabel = document.getElementById("fps-label");
      this.navButtons = Array.from(
        document.querySelectorAll("#scene-controls button[data-action]")
      );

      this._tick = this.loop.bind(this);
    }

    getContext() {
      return {
        config: this.config,
        canvasManager: this.canvasManager,
        assets: this.assets,
        input: this.input,
        audio: this.audio,
        state: this.state,
        levels: this.levels,
        renderer: this.renderer,
        elapsedSeconds: this.elapsedSeconds,
      };
    }

    init() {
      this.canvasManager.init();
      this.input.init();

      // Register the two prepared level modules
      this.levels.register("level1", MH.Levels.level1);
      this.levels.register("level2", MH.Levels.level2);

      this.bindUI();
      this.state.onChange(() => this.syncUI());
      this.showTitle();
      this.start();
    }

    bindUI() {
      for (const button of this.navButtons) {
        button.addEventListener("click", () => {
          this.audio.unlock();
          const action = button.dataset.action;
          if (action === "title") {
            this.showTitle();
          } else if (action === "level1" || action === "level2") {
            this.selectLevel(action);
          }
        });
      }
    }

    showTitle() {
      this.levels.exitCurrent(this.getContext());
      this.state.setState(this.config.STATES.TITLE);
      this.syncUI();
    }

    selectLevel(levelKey) {
      this.levels.enter(levelKey, this.getContext());
      this.state.setState(this.config.STATES.LEVEL_ACTIVE);
      this.syncUI();
    }

    syncUI() {
      const activeLevel = this.levels.currentLevel;
      if (this.stateLabel) {
        this.stateLabel.textContent = `State: ${this.state.current}`;
      }
      if (this.levelLabel) {
        this.levelLabel.textContent = activeLevel
          ? `Level: ${activeLevel.id}`
          : "Level: —";
      }

      for (const button of this.navButtons) {
        const action = button.dataset.action;
        const isActive =
          (action === "title" && this.state.current === this.config.STATES.TITLE) ||
          (activeLevel && action === activeLevel.key);
        button.classList.toggle("is-active", Boolean(isActive));
      }
    }

    start() {
      if (this.isRunning) return;
      this.isRunning = true;
      this.lastTimestamp = performance.now();
      this.rafId = window.requestAnimationFrame(this._tick);
    }

    stop() {
      this.isRunning = false;
      if (this.rafId !== null) {
        window.cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
    }

    loop(timestamp) {
      if (!this.isRunning) return;

      const rawDt = (timestamp - this.lastTimestamp) / 1000;
      this.lastTimestamp = timestamp;
      const dt = Math.min(Math.max(rawDt, 0), this.config.MAX_DELTA_SECONDS);

      this.update(dt);
      this.render();

      this.rafId = window.requestAnimationFrame(this._tick);
    }

    update(dt) {
      this.elapsedSeconds += dt;

      // Track approximate FPS
      this.fpsAccumulator += dt;
      this.fpsFrames += 1;
      if (this.fpsAccumulator >= this.config.FPS_SAMPLE_INTERVAL) {
        this.currentFps = Math.round(this.fpsFrames / this.fpsAccumulator);
        this.fpsAccumulator = 0;
        this.fpsFrames = 0;
        if (this.fpsLabel) {
          this.fpsLabel.textContent = `FPS: ${this.currentFps}`;
        }
      }

      this.renderer.update(dt);

      if (this.state.current === this.config.STATES.LEVEL_ACTIVE) {
        this.levels.update(dt, this.getContext());
      }
    }

    render() {
      const ctx = this.canvasManager.ctx;
      const context = this.getContext();

      this.renderer.clearAndDrawBackdrop(ctx, this.elapsedSeconds);

      if (this.state.current === this.config.STATES.LEVEL_ACTIVE) {
        this.levels.render(ctx, context);
      } else {
        this.renderer.drawTitlePlaceholder(ctx, this.elapsedSeconds);
      }
    }
  }

  MH.Game = Game;

  window.addEventListener("DOMContentLoaded", () => {
    const game = new Game();
    MH.instance = game;
    game.init();
  });
})(window);
