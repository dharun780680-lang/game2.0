/**
 * Marimba Hypsometer — Asset Loader Module
 * Prepared to load images, audio buffers, and JSON level data from /assets.
 * Currently provides a clean manifest structure with no assets required yet.
 */
(function (root) {
  const MH = (root.MarimbaHypsometer = root.MarimbaHypsometer || {});

  class AssetLoader {
    constructor() {
      this.images = new Map();
      this.audio = new Map();
      this.data = new Map();
    }

    /**
     * Load a manifest of assets.
     * @param {{ images?: Array<{key:string,src:string}>, data?: Array<{key:string,src:string}> }} manifest
     */
    async loadManifest(manifest = {}) {
      const tasks = [];

      if (Array.isArray(manifest.images)) {
        for (const item of manifest.images) {
          tasks.push(this.loadImage(item.key, item.src));
        }
      }

      if (Array.isArray(manifest.data)) {
        for (const item of manifest.data) {
          tasks.push(this.loadJSON(item.key, item.src));
        }
      }

      await Promise.all(tasks);
      return this;
    }

    loadImage(key, src) {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
          this.images.set(key, img);
          resolve(img);
        };
        img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
        img.src = src;
      });
    }

    async loadJSON(key, src) {
      const response = await fetch(src);
      if (!response.ok) {
        throw new Error(`Failed to load JSON (${response.status}): ${src}`);
      }
      const json = await response.json();
      this.data.set(key, json);
      return json;
    }

    getImage(key) {
      return this.images.get(key) || null;
    }

    getData(key) {
      return this.data.get(key) || null;
    }
  }

  MH.AssetLoader = AssetLoader;
})(window);
