/**
 * Marimba Hypsometer — Audio System Module
 * Prepares Web Audio context lifecycle for future marimba notes and sound effects.
 * No sounds are synthesized yet.
 */
(function (root) {
  const MH = (root.MarimbaHypsometer = root.MarimbaHypsometer || {});

  class AudioSystem {
    constructor() {
      this.context = null;
      this.muted = false;
    }

    unlock() {
      if (!this.context) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          this.context = new AudioCtx();
        }
      }
      if (this.context && this.context.state === "suspended") {
        this.context.resume().catch(() => {});
      }
    }

    setMuted(muted) {
      this.muted = Boolean(muted);
    }

    // Placeholder hook for future audio playback
    playNote(/* frequency, duration */) {}
  }

  MH.AudioSystem = AudioSystem;
})(window);
