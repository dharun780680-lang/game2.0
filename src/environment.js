/**
 * Marimba Hypsometer — Percussion Amphitheater Environment
 * Polished 2D cartoon fantasy illustration rendered on the 1280x720 logical canvas.
 *
 * Includes:
 * - Warm twilight sky & atmospheric radial glow
 * - Background pillars & arched stone colonnade
 * - Large circular amphitheater tiers (curved stone & wood seating)
 * - Central walkway with inlaid brass compass/note motifs
 * - Giant vertical barometric tubes with animated liquid levels & bubbles
 * - Wooden marimba platforms (beveled rosewood keys, brass pins, resonators)
 * - Musical instrument decorations (timpani, wind chimes, brass horns, gongs)
 * - Decorative lighting (swaying lanterns, stage uplights, floating dust motes)
 */
(function (root) {
  const MH = (root.MarimbaHypsometer = root.MarimbaHypsometer || {});

  class AmphitheaterEnvironment {
    constructor(config) {
      this.config = config;
      this.width = config.CANVAS_WIDTH;
      this.height = config.CANVAS_HEIGHT;

      // Ambient floating dust/musical motes
      this.motes = [];
      for (let i = 0; i < 36; i++) {
        this.motes.push({
          x: Math.random() * this.width,
          y: 80 + Math.random() * 520,
          radius: 1.5 + Math.random() * 2.8,
          speedY: 8 + Math.random() * 14,
          driftAmp: 10 + Math.random() * 20,
          driftSpeed: 0.6 + Math.random() * 1.2,
          phase: Math.random() * Math.PI * 2,
          alpha: 0.25 + Math.random() * 0.5,
          isNote: i % 9 === 0,
        });
      }

      // Rising bubbles inside the giant barometric tubes
      this.tubes = [
        { x: 142, y: 120, w: 46, h: 310, baseLevel: 0.62, amp: 0.08, speed: 0.75, color: "#4ed1b8", glow: "rgba(78, 209, 184, 0.35)", phase: 0.2 },
        { x: 204, y: 165, w: 34, h: 255, baseLevel: 0.48, amp: 0.11, speed: 1.05, color: "#f2b84b", glow: "rgba(242, 184, 75, 0.32)", phase: 1.4 },
        { x: 1042, y: 165, w: 34, h: 255, baseLevel: 0.55, amp: 0.1, speed: 0.92, color: "#f2b84b", glow: "rgba(242, 184, 75, 0.32)", phase: 2.3 },
        { x: 1092, y: 120, w: 46, h: 310, baseLevel: 0.68, amp: 0.09, speed: 0.68, color: "#e86f51", glow: "rgba(232, 111, 81, 0.35)", phase: 3.1 },
      ];

      this.bubbles = [];
      for (let t = 0; t < this.tubes.length; t++) {
        for (let b = 0; b < 6; b++) {
          this.bubbles.push({
            tubeIndex: t,
            relX: 0.2 + Math.random() * 0.6,
            progress: Math.random(),
            speed: 0.18 + Math.random() * 0.22,
            radius: 2 + Math.random() * 3.5,
          });
        }
      }

      // Decorative hanging lanterns
      this.lanterns = [
        { x: 112, y: 84, ropeLen: 42, scale: 0.9, phase: 0.0 },
        { x: 300, y: 60, ropeLen: 56, scale: 1.05, phase: 1.1 },
        { x: 470, y: 42, ropeLen: 48, scale: 0.88, phase: 2.2 },
        { x: 640, y: 34, ropeLen: 46, scale: 1.15, phase: 0.6 },
        { x: 810, y: 42, ropeLen: 48, scale: 0.88, phase: 1.8 },
        { x: 980, y: 60, ropeLen: 56, scale: 1.05, phase: 2.9 },
        { x: 1168, y: 84, ropeLen: 42, scale: 0.9, phase: 0.9 },
      ];

      // Ambient wind chime sway
      this.chimes = [
        { x: 266, y: 200, count: 5, phase: 0.3 },
        { x: 966, y: 200, count: 5, phase: 1.7 },
      ];
    }

    update(dt) {
      // Animate floating dust / musical motes
      for (const m of this.motes) {
        m.y -= m.speedY * dt;
        m.phase += m.driftSpeed * dt;
        if (m.y < 60) {
          m.y = 620 + Math.random() * 60;
          m.x = Math.random() * this.width;
        }
      }

      // Animate bubbles in barometric tubes
      for (const b of this.bubbles) {
        b.progress += b.speed * dt;
        if (b.progress > 1) {
          b.progress = 0;
          b.relX = 0.2 + Math.random() * 0.6;
        }
      }
    }

    render(ctx, elapsedSeconds, options = {}) {
      const tint = options.tint || null;

      ctx.save();
      this.drawSkyAndHorizon(ctx, elapsedSeconds);
      this.drawBackgroundPillars(ctx);
      this.drawAmphitheaterTiers(ctx);
      this.drawStageAndWalkway(ctx, elapsedSeconds);
      this.drawBarometricTubes(ctx, elapsedSeconds);
      this.drawMusicalDecorations(ctx, elapsedSeconds);
      this.drawMarimbaPlatforms(ctx, elapsedSeconds);
      this.drawDecorativeLighting(ctx, elapsedSeconds);
      this.drawFloatingMotes(ctx, elapsedSeconds);

      if (tint) {
        ctx.fillStyle = tint;
        ctx.fillRect(0, 0, this.width, this.height);
      }
      ctx.restore();
    }

    /* ------------------------------------------------------------------
     * 1. Sky & Warm Fantasy Sunset/Twilight Atmosphere
     * ------------------------------------------------------------------ */
    drawSkyAndHorizon(ctx, t) {
      const w = this.width;
      const h = this.height;

      const sky = ctx.createLinearGradient(0, 0, 0, h * 0.72);
      sky.addColorStop(0, "#1d2238");
      sky.addColorStop(0.38, "#3e2d54");
      sky.addColorStop(0.72, "#8f4f5c");
      sky.addColorStop(1, "#e59f63");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      // Soft twinkling stars in upper sky
      ctx.save();
      for (let i = 0; i < 28; i++) {
        const sx = ((i * 197) % 1220) + 30;
        const sy = ((i * 83) % 175) + 18;
        const twinkle = 0.3 + 0.7 * Math.abs(Math.sin(t * (0.9 + (i % 5) * 0.25) + i));
        ctx.fillStyle = `rgba(255, 244, 214, ${twinkle * 0.75})`;
        ctx.beginPath();
        ctx.arc(sx, sy, i % 4 === 0 ? 2 : 1.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Warm central horizon sun/halo glow behind the amphitheater arch
      const halo = ctx.createRadialGradient(w / 2, 310, 20, w / 2, 310, 420);
      halo.addColorStop(0, "rgba(255, 224, 150, 0.55)");
      halo.addColorStop(0.45, "rgba(242, 160, 92, 0.22)");
      halo.addColorStop(1, "rgba(242, 160, 92, 0)");
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, w, h);
    }

    /* ------------------------------------------------------------------
     * 2. Background Pillars & Fantasy Colonnade
     * ------------------------------------------------------------------ */
    drawBackgroundPillars(ctx) {
      const w = this.width;
      const pillars = [
        { x: 64, w: 58, top: 75, h: 350 },
        { x: 248, w: 46, top: 108, h: 280 },
        { x: 392, w: 40, top: 132, h: 235 },
        { x: 516, w: 34, top: 148, h: 205 },
        { x: 730, w: 34, top: 148, h: 205 },
        { x: 848, w: 40, top: 132, h: 235 },
        { x: 986, w: 46, top: 108, h: 280 },
        { x: 1158, w: 58, top: 75, h: 350 },
      ];

      // Distant stone arch curve connecting the colonnade
      ctx.save();
      ctx.strokeStyle = "#5c434f";
      ctx.lineWidth = 18;
      ctx.beginPath();
      ctx.ellipse(w / 2, 360, 560, 225, 0, Math.PI, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = "#8a686e";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(w / 2, 353, 560, 225, 0, Math.PI, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      for (const p of pillars) {
        this.drawCartoonPillar(ctx, p.x, p.top, p.w, p.h);
      }

      // Central acoustic shell arch behind stage center
      ctx.save();
      const shellGrad = ctx.createRadialGradient(w / 2, 305, 16, w / 2, 305, 190);
      shellGrad.addColorStop(0, "#f5cc86");
      shellGrad.addColorStop(0.55, "#b36f45");
      shellGrad.addColorStop(1, "#57322c");

      ctx.fillStyle = shellGrad;
      ctx.strokeStyle = "#2b1917";
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(w / 2, 355, 155, Math.PI, Math.PI * 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Shell ribbing lines
      ctx.strokeStyle = "rgba(43, 25, 23, 0.45)";
      ctx.lineWidth = 2;
      for (let i = 1; i < 8; i++) {
        const angle = Math.PI + (Math.PI / 8) * i;
        ctx.beginPath();
        ctx.moveTo(w / 2, 355);
        ctx.lineTo(w / 2 + Math.cos(angle) * 155, 355 + Math.sin(angle) * 155);
        ctx.stroke();
      }
      ctx.restore();
    }

    drawCartoonPillar(ctx, x, y, w, h) {
      ctx.save();
      const grad = ctx.createLinearGradient(x, y, x + w, y);
      grad.addColorStop(0, "#5a434c");
      grad.addColorStop(0.35, "#9c7d7c");
      grad.addColorStop(0.72, "#73585e");
      grad.addColorStop(1, "#433038");

      // Shaft
      ctx.fillStyle = grad;
      ctx.strokeStyle = "#2a1b20";
      ctx.lineWidth = 3;
      this.roundRect(ctx, x, y + 18, w, h - 34, 6);
      ctx.fill();
      ctx.stroke();

      // Fluting highlights
      ctx.strokeStyle = "rgba(255, 228, 196, 0.22)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x + w * 0.28, y + 26);
      ctx.lineTo(x + w * 0.28, y + h - 24);
      ctx.moveTo(x + w * 0.56, y + 26);
      ctx.lineTo(x + w * 0.56, y + h - 24);
      ctx.stroke();

      // Capital (top brass/stone trim)
      ctx.fillStyle = "#c9964a";
      this.roundRect(ctx, x - 7, y, w + 14, 20, 6);
      ctx.fill();
      ctx.stroke();

      // Base
      ctx.fillStyle = "#6e5255";
      this.roundRect(ctx, x - 8, y + h - 20, w + 16, 20, 5);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    /* ------------------------------------------------------------------
     * 3. Large Circular Amphitheater Seating Tiers
     * ------------------------------------------------------------------ */
    drawAmphitheaterTiers(ctx) {
      const cx = this.width / 2;
      const cy = 445;

      // Ground bowl fill
      ctx.save();
      const bowlGrad = ctx.createRadialGradient(cx, cy - 40, 120, cx, cy, 740);
      bowlGrad.addColorStop(0, "#75483a");
      bowlGrad.addColorStop(0.55, "#4a2c2b");
      bowlGrad.addColorStop(1, "#24171a");
      ctx.fillStyle = bowlGrad;
      ctx.fillRect(0, 325, this.width, this.height - 325);

      // Curved amphitheater seating arcs (back to front)
      const tiers = [
        { rx: 690, ry: 235, width: 28, top: "#6f4a45", side: "#3a2224" },
        { rx: 620, ry: 205, width: 24, top: "#82564a", side: "#422728" },
        { rx: 550, ry: 175, width: 22, top: "#96634f", side: "#4b2d2b" },
        { rx: 482, ry: 146, width: 20, top: "#ab7256", side: "#54332d" },
      ];

      for (const tier of tiers) {
        // Side riser
        ctx.strokeStyle = tier.side;
        ctx.lineWidth = tier.width + 10;
        ctx.beginPath();
        ctx.ellipse(cx, cy, tier.rx, tier.ry, 0, Math.PI * 0.96, Math.PI * 2.04);
        ctx.stroke();

        // Top stone/wood bench
        ctx.strokeStyle = tier.top;
        ctx.lineWidth = tier.width - 4;
        ctx.beginPath();
        ctx.ellipse(cx, cy - 6, tier.rx, tier.ry, 0, Math.PI * 0.96, Math.PI * 2.04);
        ctx.stroke();

        // Crisp cartoon outline rim
        ctx.strokeStyle = "#261617";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.ellipse(cx, cy - 6 - (tier.width - 4) / 2, tier.rx, tier.ry, 0, Math.PI * 0.96, Math.PI * 2.04);
        ctx.stroke();

        // Subtle brass rim accent on inner seating tier
        ctx.strokeStyle = "rgba(232, 184, 92, 0.35)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(cx, cy - 6, tier.rx - tier.width / 2 + 3, tier.ry - 4, 0, Math.PI * 1.05, Math.PI * 1.95);
        ctx.stroke();
      }
      ctx.restore();
    }

    /* ------------------------------------------------------------------
     * 4. Main Circular Stage & Central Walkway
     * ------------------------------------------------------------------ */
    drawStageAndWalkway(ctx, t) {
      const cx = this.width / 2;
      const stageY = 478;

      ctx.save();
      // Main circular wooden stage
      const stageBase = ctx.createRadialGradient(cx, stageY - 25, 30, cx, stageY, 440);
      stageBase.addColorStop(0, "#c88751");
      stageBase.addColorStop(0.55, "#925734");
      stageBase.addColorStop(1, "#512c1d");

      ctx.fillStyle = "#351c16";
      ctx.strokeStyle = "#1f100e";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(cx, stageY + 18, 425, 118, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = stageBase;
      ctx.beginPath();
      ctx.ellipse(cx, stageY, 420, 112, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Concentric inlaid brass ring
      ctx.strokeStyle = "rgba(237, 190, 92, 0.55)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(cx, stageY, 375, 96, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Central Walkway running from foreground bottom to the stage center
      const walkGrad = ctx.createLinearGradient(0, stageY - 60, 0, this.height);
      walkGrad.addColorStop(0, "#f2d29b");
      walkGrad.addColorStop(0.45, "#d8a468");
      walkGrad.addColorStop(1, "#9c673b");

      ctx.fillStyle = walkGrad;
      ctx.strokeStyle = "#2b1914";
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(cx - 56, 365);
      ctx.lineTo(cx + 56, 365);
      ctx.lineTo(cx + 150, this.height + 10);
      ctx.lineTo(cx - 150, this.height + 10);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Walkway stone tile dividers
      ctx.strokeStyle = "rgba(64, 37, 24, 0.35)";
      ctx.lineWidth = 2;
      const rows = [405, 452, 508, 574, 650];
      for (const ry of rows) {
        const ratio = (ry - 365) / (this.height - 365);
        const halfW = 56 + ratio * 94;
        ctx.beginPath();
        ctx.moveTo(cx - halfW + 6, ry);
        ctx.lineTo(cx + halfW - 6, ry);
        ctx.stroke();
      }

      // Brass center runner trim
      ctx.strokeStyle = "#e8b44c";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx - 46, 365);
      ctx.lineTo(cx - 128, this.height + 10);
      ctx.moveTo(cx + 46, 365);
      ctx.lineTo(cx + 128, this.height + 10);
      ctx.stroke();

      // Glowing inlaid medallion on stage center
      const pulse = 0.5 + 0.5 * Math.sin(t * 1.4);
      ctx.fillStyle = `rgba(255, 218, 128, ${0.22 + pulse * 0.14})`;
      ctx.strokeStyle = "#e8b44c";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(cx, stageY, 72, 24, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.restore();
    }

    /* ------------------------------------------------------------------
     * 5. Giant Vertical Barometric Tubes (Hypsometer Motif)
     * ------------------------------------------------------------------ */
    drawBarometricTubes(ctx, t) {
      for (let i = 0; i < this.tubes.length; i++) {
        const tube = this.tubes[i];
        const level =
          tube.baseLevel + Math.sin(t * tube.speed + tube.phase) * tube.amp;
        const fluidH = Math.max(24, (tube.h - 24) * level);
        const fluidY = tube.y + tube.h - 12 - fluidH;

        ctx.save();
        // Outer ambient glow
        ctx.fillStyle = tube.glow;
        this.roundRect(ctx, tube.x - 10, fluidY - 8, tube.w + 20, fluidH + 18, 26);
        ctx.fill();

        // Glass tube body
        const glassGrad = ctx.createLinearGradient(tube.x, tube.y, tube.x + tube.w, tube.y);
        glassGrad.addColorStop(0, "rgba(210, 240, 255, 0.25)");
        glassGrad.addColorStop(0.3, "rgba(255, 255, 255, 0.35)");
        glassGrad.addColorStop(0.75, "rgba(160, 200, 225, 0.18)");
        glassGrad.addColorStop(1, "rgba(100, 130, 165, 0.3)");

        ctx.fillStyle = glassGrad;
        ctx.strokeStyle = "#2b1c19";
        ctx.lineWidth = 3;
        this.roundRect(ctx, tube.x, tube.y, tube.w, tube.h, tube.w / 2);
        ctx.fill();
        ctx.stroke();

        // Clip to tube interior for liquid & rising bubbles
        ctx.save();
        this.roundRect(ctx, tube.x + 3, tube.y + 3, tube.w - 6, tube.h - 6, tube.w / 2 - 2);
        ctx.clip();

        // Animated liquid column
        ctx.fillStyle = tube.color;
        ctx.fillRect(tube.x, fluidY, tube.w, fluidH + 14);

        // Bright meniscus top highlight
        ctx.fillStyle = "rgba(255, 255, 255, 0.65)";
        ctx.beginPath();
        ctx.ellipse(tube.x + tube.w / 2, fluidY, tube.w / 2, 5, 0, 0, Math.PI * 2);
        ctx.fill();

        // Rising bubbles inside liquid
        ctx.fillStyle = "rgba(255, 255, 255, 0.55)";
        for (const b of this.bubbles) {
          if (b.tubeIndex !== i) continue;
          const bx = tube.x + tube.w * b.relX + Math.sin(t * 2 + b.progress * 6) * 2.5;
          const by = tube.y + tube.h - 14 - b.progress * (fluidH - 12);
          if (by > fluidY + 4) {
            ctx.beginPath();
            ctx.arc(bx, by, b.radius, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.restore();

        // Measurement tick marks on glass
        ctx.strokeStyle = "rgba(255, 245, 224, 0.65)";
        ctx.lineWidth = 1.6;
        for (let tick = 1; tick <= 9; tick++) {
          const ty = tube.y + (tube.h / 10) * tick;
          const len = tick % 2 === 0 ? 12 : 7;
          ctx.beginPath();
          ctx.moveTo(tube.x + 6, ty);
          ctx.lineTo(tube.x + 6 + len, ty);
          ctx.stroke();
        }

        // Specular glass highlight strip
        ctx.fillStyle = "rgba(255, 255, 255, 0.3)";
        this.roundRect(ctx, tube.x + tube.w * 0.66, tube.y + 18, 5, tube.h - 42, 3);
        ctx.fill();

        // Brass top cap & bottom pedestal
        ctx.fillStyle = "#d9a441";
        ctx.strokeStyle = "#2b1c19";
        ctx.lineWidth = 3;
        this.roundRect(ctx, tube.x - 6, tube.y - 8, tube.w + 12, 22, 7);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#b58130";
        this.roundRect(ctx, tube.x - 8, tube.y + tube.h - 14, tube.w + 16, 26, 7);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    }

    /* ------------------------------------------------------------------
     * 6. Musical Instrument Decorations (Timpani, Chimes, Horns, Gong)
     * ------------------------------------------------------------------ */
    drawMusicalDecorations(ctx, t) {
      // Two stylized timpani / kettle drums flanking the central arch
      this.drawTimpani(ctx, 430, 412, 42);
      this.drawTimpani(ctx, 850, 412, 42);

      // Smaller decorative drums forward on edges
      this.drawTimpani(ctx, 315, 515, 34);
      this.drawTimpani(ctx, 965, 515, 34);

      // Hanging brass wind chimes
      for (const ch of this.chimes) {
        this.drawWindChimes(ctx, ch.x, ch.y, ch.count, t, ch.phase);
      }

      // Stylized decorative brass horn banners on mid-background columns
      this.drawBanner(ctx, 412, 165, "#c94f4c", "#e8b44c", t, 0.4);
      this.drawBanner(ctx, 868, 165, "#3d8287", "#e8b44c", t, 1.5);
    }

    drawTimpani(ctx, x, y, r) {
      ctx.save();
      // Shadow
      ctx.fillStyle = "rgba(0, 0, 0, 0.35)";
      ctx.beginPath();
      ctx.ellipse(x, y + r * 0.85, r * 0.9, r * 0.25, 0, 0, Math.PI * 2);
      ctx.fill();

      // Copper bowl
      const bowl = ctx.createRadialGradient(x - r * 0.3, y + r * 0.1, 4, x, y + r * 0.2, r);
      bowl.addColorStop(0, "#f0a065");
      bowl.addColorStop(0.6, "#b85f30");
      bowl.addColorStop(1, "#5c2a18");
      ctx.fillStyle = bowl;
      ctx.strokeStyle = "#241310";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Drumhead
      ctx.fillStyle = "#f5e6cc";
      ctx.beginPath();
      ctx.ellipse(x, y, r, r * 0.3, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Inner rim highlight
      ctx.strokeStyle = "#d9a441";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.ellipse(x, y, r * 0.92, r * 0.25, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    drawWindChimes(ctx, x, y, count, t, phase) {
      ctx.save();
      // Crossbar
      ctx.fillStyle = "#6e4026";
      ctx.strokeStyle = "#24140e";
      ctx.lineWidth = 2.5;
      this.roundRect(ctx, x - 6, y, count * 11 + 12, 8, 4);
      ctx.fill();
      ctx.stroke();

      for (let i = 0; i < count; i++) {
        const len = 34 + i * 11;
        const sway = Math.sin(t * 1.6 + phase + i * 0.5) * 3;
        const cx = x + 6 + i * 11;
        ctx.save();
        ctx.translate(cx, y + 8);
        ctx.rotate((sway * Math.PI) / 180);
        ctx.fillStyle = "#e8bc5c";
        ctx.strokeStyle = "#2b1c12";
        ctx.lineWidth = 1.6;
        this.roundRect(ctx, -3, 0, 6, len, 3);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    }

    drawBanner(ctx, x, y, mainColor, trimColor, t, phase) {
      const sway = Math.sin(t * 1.3 + phase) * 5;
      ctx.save();
      ctx.fillStyle = mainColor;
      ctx.strokeStyle = "#261414";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(x - 18, y);
      ctx.lineTo(x + 18, y);
      ctx.lineTo(x + 18 + sway * 0.5, y + 76);
      ctx.lineTo(x + sway, y + 60);
      ctx.lineTo(x - 18 + sway * 0.5, y + 76);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Gold diamond emblem
      ctx.fillStyle = trimColor;
      ctx.beginPath();
      ctx.moveTo(x + sway * 0.25, y + 20);
      ctx.lineTo(x + 9 + sway * 0.25, y + 32);
      ctx.lineTo(x + sway * 0.25, y + 44);
      ctx.lineTo(x - 9 + sway * 0.25, y + 32);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    /* ------------------------------------------------------------------
     * 7. Wooden Marimba Platforms (Foreground Left & Right + Center Deck)
     * ------------------------------------------------------------------ */
    drawMarimbaPlatforms(ctx, t) {
      // Subtle floating/breathing bob on decorative elevated side platforms? Keep grounded & solid!
      this.drawMarimbaRack(ctx, 136, 560, 290, 6, -0.05, t, 0);
      this.drawMarimbaRack(ctx, 854, 560, 290, 6, 0.05, t, 1.8);

      // Center stage mini showcase marimba arc behind the walkway crest
      this.drawMarimbaRack(ctx, 495, 378, 290, 7, 0, t, 0.9);
    }

    drawMarimbaRack(ctx, x, y, width, keyCount, tiltRad, t, phase) {
      ctx.save();
      ctx.translate(x + width / 2, y);
      ctx.rotate(tiltRad);
      ctx.translate(-width / 2, 0);

      // Platform ground shadow
      ctx.fillStyle = "rgba(0, 0, 0, 0.38)";
      this.roundRect(ctx, -8, 34, width + 16, 20, 10);
      ctx.fill();

      // Support legs / brass resonator pipes underneath
      const gap = 8;
      const keyW = (width - gap * (keyCount - 1)) / keyCount;
      for (let i = 0; i < keyCount; i++) {
        const kx = i * (keyW + gap);
        const pipeH = 22 + (keyCount - i) * 4;
        ctx.fillStyle = "#b88235";
        ctx.strokeStyle = "#2b1912";
        ctx.lineWidth = 2;
        this.roundRect(ctx, kx + keyW * 0.28, 18, keyW * 0.44, pipeH, 5);
        ctx.fill();
        ctx.stroke();
      }

      // Wooden rail frame
      ctx.fillStyle = "#4d2a1b";
      ctx.strokeStyle = "#1f100b";
      ctx.lineWidth = 3;
      this.roundRect(ctx, -10, 4, width + 20, 22, 7);
      ctx.fill();
      ctx.stroke();

      // Individual beveled wooden marimba keys
      for (let i = 0; i < keyCount; i++) {
        const kx = i * (keyW + gap);
        const keyH = 30 - i * 1.4;
        const glow = Math.max(0, Math.sin(t * 1.1 + phase + i * 0.7)) * 0.14;

        const keyGrad = ctx.createLinearGradient(kx, -10, kx, keyH);
        keyGrad.addColorStop(0, "#d99252");
        keyGrad.addColorStop(0.45, "#a65f30");
        keyGrad.addColorStop(1, "#6b381b");

        ctx.fillStyle = keyGrad;
        ctx.strokeStyle = "#24120c";
        ctx.lineWidth = 2.8;
        this.roundRect(ctx, kx, -10, keyW, keyH, 6);
        ctx.fill();
        ctx.stroke();

        // Warm shimmer highlight
        if (glow > 0.01) {
          ctx.fillStyle = `rgba(255, 228, 158, ${glow})`;
          this.roundRect(ctx, kx + 2, -8, keyW - 4, keyH - 4, 4);
          ctx.fill();
        }

        // Brass mounting pins
        ctx.fillStyle = "#f2c65e";
        ctx.beginPath();
        ctx.arc(kx + keyW / 2, -2, 2.3, 0, Math.PI * 2);
        ctx.arc(kx + keyW / 2, keyH - 18, 2.3, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }

    /* ------------------------------------------------------------------
     * 8. Decorative Lighting (Swaying Lanterns & Stage Uplights)
     * ------------------------------------------------------------------ */
    drawDecorativeLighting(ctx, t) {
      // Soft stage uplight cones
      const uplights = [340, 640, 940];
      for (const ux of uplights) {
        const cone = ctx.createLinearGradient(ux, 520, ux, 180);
        cone.addColorStop(0, "rgba(255, 214, 130, 0.2)");
        cone.addColorStop(1, "rgba(255, 214, 130, 0)");
        ctx.fillStyle = cone;
        ctx.beginPath();
        ctx.moveTo(ux - 28, 520);
        ctx.lineTo(ux + 28, 520);
        ctx.lineTo(ux + 125, 160);
        ctx.lineTo(ux - 125, 160);
        ctx.closePath();
        ctx.fill();
      }

      // Curved festoon string connecting lanterns
      ctx.save();
      ctx.strokeStyle = "#2b1b18";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(0, 72);
      for (const l of this.lanterns) {
        ctx.lineTo(l.x, l.y);
      }
      ctx.lineTo(this.width, 72);
      ctx.stroke();
      ctx.restore();

      // Swaying glowing lanterns
      for (const l of this.lanterns) {
        const sway = Math.sin(t * 1.35 + l.phase) * 0.08;
        const flicker = 0.85 + 0.15 * Math.sin(t * 4.5 + l.phase * 2);

        ctx.save();
        ctx.translate(l.x, l.y);
        ctx.rotate(sway);

        // Rope
        ctx.strokeStyle = "#2b1c17";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, l.ropeLen);
        ctx.stroke();

        ctx.translate(0, l.ropeLen + 14 * l.scale);
        ctx.scale(l.scale, l.scale);

        // Halo glow
        const halo = ctx.createRadialGradient(0, 0, 4, 0, 0, 52);
        halo.addColorStop(0, `rgba(255, 224, 130, ${0.42 * flicker})`);
        halo.addColorStop(1, "rgba(255, 180, 80, 0)");
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(0, 0, 52, 0, Math.PI * 2);
        ctx.fill();

        // Lantern glass body
        ctx.fillStyle = `rgba(255, 220, 128, ${0.95 * flicker})`;
        ctx.strokeStyle = "#2b1a14";
        ctx.lineWidth = 2.5;
        this.roundRect(ctx, -11, -13, 22, 26, 7);
        ctx.fill();
        ctx.stroke();

        // Inner bright core
        ctx.fillStyle = "#fff8dc";
        ctx.beginPath();
        ctx.arc(0, 0, 6, 0, Math.PI * 2);
        ctx.fill();

        // Top & bottom brass caps
        ctx.fillStyle = "#9c6c2d";
        this.roundRect(ctx, -13, -17, 26, 6, 3);
        ctx.fill();
        ctx.stroke();
        this.roundRect(ctx, -9, 12, 18, 5, 2);
        ctx.fill();
        ctx.stroke();

        ctx.restore();
      }
    }

    /* ------------------------------------------------------------------
     * 9. Floating Dust Motes & Ambient Musical Notes
     * ------------------------------------------------------------------ */
    drawFloatingMotes(ctx) {
      ctx.save();
      for (const m of this.motes) {
        const mx = m.x + Math.sin(m.phase) * m.driftAmp;
        ctx.fillStyle = `rgba(255, 232, 172, ${m.alpha})`;
        if (m.isNote) {
          ctx.font = "16px serif";
          ctx.fillText("♪", mx, m.y);
        } else {
          ctx.beginPath();
          ctx.arc(mx, m.y, m.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    }

    roundRect(ctx, x, y, w, h, r) {
      const radius = Math.min(r, w / 2, h / 2);
      ctx.beginPath();
      ctx.moveTo(x + radius, y);
      ctx.lineTo(x + w - radius, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
      ctx.lineTo(x + w, y + h - radius);
      ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
      ctx.lineTo(x + radius, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
      ctx.lineTo(x, y + radius);
      ctx.quadraticCurveTo(x, y, x + radius, y);
      ctx.closePath();
    }
  }

  MH.AmphitheaterEnvironment = AmphitheaterEnvironment;
})(window);
