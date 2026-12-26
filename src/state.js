/**
 * Marimba Hypsometer — State & Level Registry Module
 * Manages high-level game state transitions and registered level modules.
 */
(function (root) {
  const MH = (root.MarimbaHypsometer = root.MarimbaHypsometer || {});

  class LevelManager {
    constructor() {
      this.registry = new Map();
      this.currentKey = null;
      this.currentLevel = null;
    }

    register(key, levelModule) {
      this.registry.set(key, levelModule);
    }

    get(key) {
      return this.registry.get(key) || null;
    }

    list() {
      return Array.from(this.registry.entries()).map(([key, mod]) => ({
        key,
        id: mod.id,
        title: mod.title,
      }));
    }

    enter(key, context) {
      const next = this.registry.get(key);
      if (!next) {
        throw new Error(`Level "${key}" is not registered.`);
      }

      if (this.currentLevel && typeof this.currentLevel.exit === "function") {
        this.currentLevel.exit(context);
      }

      this.currentKey = key;
      this.currentLevel = next;

      if (typeof this.currentLevel.enter === "function") {
        this.currentLevel.enter(context);
      }

      return this.currentLevel;
    }

    exitCurrent(context) {
      if (this.currentLevel && typeof this.currentLevel.exit === "function") {
        this.currentLevel.exit(context);
      }
      this.currentKey = null;
      this.currentLevel = null;
    }

    update(dt, context) {
      if (this.currentLevel && typeof this.currentLevel.update === "function") {
        this.currentLevel.update(dt, context);
      }
    }

    render(ctx, context) {
      if (this.currentLevel && typeof this.currentLevel.render === "function") {
        this.currentLevel.render(ctx, context);
      }
    }
  }

  class StateManager {
    constructor(initialState) {
      this.current = initialState;
      this.listeners = new Set();
    }

    setState(nextState) {
      if (this.current === nextState) return;
      const previous = this.current;
      this.current = nextState;
      for (const listener of this.listeners) {
        listener(nextState, previous);
      }
    }

    onChange(listener) {
      this.listeners.add(listener);
      return () => this.listeners.delete(listener);
    }
  }

  MH.LevelManager = LevelManager;
  MH.StateManager = StateManager;
})(window);
