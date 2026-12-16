class VentilatorWaveformEngine {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext("2d");
    this.mode = "vc_cmv";
    this.phase = 0;
    this.animationId = null;
    this.lastTimestamp = 0;
  }

  setMode(mode) {
    this.mode = mode;
  }

  start() {
    if (this.animationId) cancelAnimationFrame(this.animationId);
    const loop = (ts) => {
      if (!this.lastTimestamp) this.lastTimestamp = ts;
      const dt = (ts - this.lastTimestamp) / 1000;
      this.lastTimestamp = ts;
      this.phase += dt;
      this.draw();
      this.animationId = requestAnimationFrame(loop);
    };
    this.animationId = requestAnimationFrame(loop);
  }

  // Returns normalized values in [-1, 1] or [0, 1] for Pressure, Flow, Volume at cycle t in [0, 1)
  sampleCurves(t) {
    if (this.mode === "vc_cmv") {
      // 3.3s cycle: Ti = 0.30, Te = 0.70
      if (t < 0.25) {
        // Constant square flow, linear rise pressure (shark fin)
        const p = 0.22 + (t / 0.25) * 0.68;
        const f = 0.75;
        const v = (t / 0.25) * 0.85;
        return { p, f, v };
      } else if (t < 0.30) {
        // Brief inspiratory pause (Pplat)
        const p = 0.65;
        const f = 0.0;
        const v = 0.85;
        return { p, f, v };
      } else {
        // Passive exponential expiration
        const te = (t - 0.30) / 0.70;
        const p = 0.22;
        const f = -0.80 * Math.exp(-te * 5.2);
        const v = 0.85 * Math.exp(-te * 5.2);
        return { p, f, v };
      }
    }

    if (this.mode === "pc_cmv") {
      // Square pressure, decelerating inspiratory flow
      if (t < 0.32) {
        const ti = t / 0.32;
        const p = 0.78;
        const f = 0.82 * Math.exp(-ti * 1.6);
        const v = 0.86 * (1 - Math.exp(-ti * 3.0)) / (1 - Math.exp(-3.0));
        return { p, f, v };
      } else {
        const te = (t - 0.32) / 0.68;
        const p = 0.28;
        const f = -0.78 * Math.exp(-te * 5.0);
        const v = 0.86 * Math.exp(-te * 5.0);
        return { p, f, v };
      }
    }

    if (this.mode === "aprv") {
      // Extended T-high (0..0.88) with spontaneous breaths, brief T-low release (0.88..1.0)
      if (t < 0.88) {
        const spont = Math.sin(t * Math.PI * 6) * 0.07;
        const p = 0.82 + spont;
        const f =
          t < 0.08
            ? 0.85 * Math.exp(-(t / 0.08) * 2.5)
            : Math.cos(t * Math.PI * 6) * 0.24;
        const v = 0.80 + Math.sin(t * Math.PI * 6) * 0.12;
        return { p, f, v };
      } else {
        // Brief release T-low (terminates at ~75% peak expiratory flow)
        const tr = (t - 0.88) / 0.12;
        const p = 0.12;
        const f = -0.90 * (1 - tr * 0.28);
        const v = 0.80 * (1 - tr * 0.55);
        return { p, f, v };
      }
    }

    // Non-vented spontaneous respiratory & SpO2 plethysmograph
    const resp = 0.5 + 0.35 * Math.sin(t * Math.PI * 2);
    const pleth =
      0.5 +
      0.38 * Math.sin(t * Math.PI * 8) +
      0.14 * Math.sin(t * Math.PI * 16 - 0.6);
    const flowSpont = 0.55 * Math.cos(t * Math.PI * 2);
    return { p: pleth, f: flowSpont, v: resp };
  }

  draw() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;

    ctx.fillStyle = "#09111e";
    ctx.fillRect(0, 0, w, h);

    // Subtle grid lines
    ctx.strokeStyle = "rgba(56, 189, 248, 0.10)";
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 30) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }

    const lanes =
      this.mode === "spontaneous_pleth"
        ? [
            { key: "p", label: "SpO₂ Pleth", color: "#38bdf8", yCenter: h * 0.20, amp: h * 0.13, zeroLine: false },
            { key: "f", label: "Canopy Flow", color: "#34d399", yCenter: h * 0.53, amp: h * 0.13, zeroLine: true },
            { key: "v", label: "Chest Excursion", color: "#fbbf24", yCenter: h * 0.84, amp: h * 0.13, zeroLine: false }
          ]
        : [
            { key: "p", label: "Paw (cmH₂O)", color: "#fbbf24", yCenter: h * 0.24, amp: h * 0.16, zeroLine: false },
            { key: "f", label: "Flow (L/min)", color: "#38bdf8", yCenter: h * 0.54, amp: h * 0.14, zeroLine: true },
            { key: "v", label: "Volume (mL)", color: "#34d399", yCenter: h * 0.86, amp: h * 0.16, zeroLine: false }
          ];

    const cycleSec = this.mode === "aprv" ? 5.0 : 3.4;
    const windowSec = 9.5;
    const sweepX = ((this.phase % windowSec) / windowSec) * w;

    lanes.forEach((lane) => {
      // Zero baseline for flow
      if (lane.zeroLine) {
        ctx.strokeStyle = "rgba(148, 163, 184, 0.25)";
        ctx.beginPath();
        ctx.moveTo(0, lane.yCenter);
        ctx.lineTo(w, lane.yCenter);
        ctx.stroke();
      }

      // Label
      ctx.fillStyle = lane.color;
      ctx.font = "600 11px system-ui, sans-serif";
      ctx.fillText(lane.label, 8, lane.yCenter - lane.amp + 4);

      // Draw trace with sweep gap
      ctx.strokeStyle = lane.color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      let started = false;

      for (let x = 0; x < w; x += 2) {
        const distAhead = (x - sweepX + w) % w;
        if (distAhead < 14) {
          started = false;
          continue;
        }
        const timeAtX = this.phase - distAhead * (windowSec / w);
        const cyc = (((timeAtX % cycleSec) + cycleSec) % cycleSec) / cycleSec;
        const sample = this.sampleCurves(cyc)[lane.key];
        const y = lane.zeroLine
          ? lane.yCenter - sample * lane.amp
          : lane.yCenter - (sample - 0.5) * lane.amp * 1.4;

        if (!started) {
          ctx.moveTo(x, y);
          started = true;
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.stroke();
    });
  }
}
