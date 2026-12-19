/**
 * Pure interaction logic helpers (no DOM dependencies).
 * Shared between browser (window.UltahInteractions) and Node tests.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.UltahInteractions = api;
  }
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const MOOD_STAGES = [
    { id: "pesta", label: "Mode Pesta 23 🎉", min: 100 },
    { id: "hepi", label: "Hepi Banget ✨", min: 65 },
    { id: "penasaran", label: "Mulai Kepo 👀", min: 30 },
    { id: "mager", label: "Masih Mager 😴", min: 0 },
  ];

  function createBoxState(required = 3) {
    return { taps: 0, required, opened: false };
  }

  function tapBox(state) {
    const required = state && typeof state.required === "number" ? state.required : 3;
    const currentTaps = state && typeof state.taps === "number" ? state.taps : 0;
    const alreadyOpened = Boolean(state && state.opened);

    if (alreadyOpened || currentTaps >= required) {
      return {
        taps: required,
        required,
        opened: true,
        justOpened: false,
        stage: required,
      };
    }

    const nextTaps = currentTaps + 1;
    const opened = nextTaps >= required;
    return {
      taps: nextTaps,
      required,
      opened,
      justOpened: opened,
      stage: nextTaps,
    };
  }

  function getMoodStage(mood) {
    const clamped = Math.max(0, Math.min(100, Number(mood) || 0));
    for (let i = 0; i < MOOD_STAGES.length; i++) {
      if (clamped >= MOOD_STAGES[i].min) return MOOD_STAGES[i];
    }
    return MOOD_STAGES[MOOD_STAGES.length - 1];
  }

  function createComboState() {
    return { count: 0, lastAt: 0 };
  }

  function updateCombo(state, now, windowMs = 1200) {
    const lastAt = state && typeof state.lastAt === "number" ? state.lastAt : 0;
    const prevCount = state && typeof state.count === "number" ? state.count : 0;
    const withinWindow = lastAt > 0 && now - lastAt <= windowMs;
    const count = withinWindow ? prevCount + 1 : 1;
    return {
      count,
      lastAt: now,
      milestone: count > 0 && count % 5 === 0,
    };
  }

  function getLaserEyeOffset(targetX, targetY, centerX, centerY, maxRadius = 6) {
    const dx = targetX - centerX;
    const dy = targetY - centerY;
    const dist = Math.hypot(dx, dy);
    if (!dist || dist < 1e-6) {
      return { x: 0, y: 0, angleDeg: 0 };
    }
    const radius = Math.min(maxRadius, dist / 24);
    const scale = radius / dist;
    return {
      x: dx * scale,
      y: dy * scale,
      angleDeg: (Math.atan2(dy, dx) * 180) / Math.PI,
    };
  }

  function isInsideDropZone(x, y, rect, padding = 28) {
    if (!rect) return false;
    return (
      x >= rect.left - padding &&
      x <= rect.right + padding &&
      y >= rect.top - padding &&
      y <= rect.bottom + padding
    );
  }

  function calcScratchRatio(rgbaBuffer, step = 4) {
    if (!rgbaBuffer || !rgbaBuffer.length) return 0;
    const safeStep = Math.max(1, Math.floor(step));
    const pixelCount = Math.floor(rgbaBuffer.length / 4);
    if (pixelCount <= 0) return 0;

    let sampled = 0;
    let cleared = 0;
    for (let i = 0; i < pixelCount; i += safeStep) {
      sampled += 1;
      if (rgbaBuffer[i * 4 + 3] < 80) cleared += 1;
    }
    return sampled > 0 ? cleared / sampled : 0;
  }

  function advanceBlowMeter(current, deltaMs, holding, fillMs = 1150, decayMs = 850) {
    const base = Math.max(0, Math.min(1, Number(current) || 0));
    const dt = Math.max(0, Number(deltaMs) || 0);
    if (holding) {
      return Math.min(1, base + dt / Math.max(1, fillMs));
    }
    return Math.max(0, base - dt / Math.max(1, decayMs));
  }

  return {
    createBoxState,
    tapBox,
    getMoodStage,
    createComboState,
    updateCombo,
    getLaserEyeOffset,
    isInsideDropZone,
    calcScratchRatio,
    advanceBlowMeter,
  };
});
