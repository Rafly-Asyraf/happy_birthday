/**
 * Modern Cat-Cafe Audio Engine + Cute Cat SFX
 * - Jika file MP3 custom tersedia di CONFIG.music.src, otomatis memutar MP3 tersebut.
 * - Jika belum ada, otomatis memutar musik instrumental modern bergaya
 *   cozy city-pop / sunny lo-fi chill (bukan lagu ulang tahun klasik).
 * - Dilengkapi efek suara lucu ringan (meow blip, nom, pop, wish chime).
 */
(function () {
  "use strict";

  const BPM = 94;
  const BEAT = 60 / BPM;
  const BAR = BEAT * 4;

  // Bright, warm modern cat-cafe / indie city-pop chord loop (Gmaj9 -> F#m7 -> Em9 -> A13)
  const PROGRESSION = [
    { bass: 98.0, pad: [196.0, 246.94, 293.66, 369.99, 440.0], melody: [739.99, null, 659.25, 587.33, null, 739.99, 880.0, null] },
    { bass: 92.5, pad: [185.0, 220.0, 277.18, 329.63, 440.0], melody: [880.0, null, 739.99, 659.25, 587.33, null, 554.37, null] },
    { bass: 82.41, pad: [164.81, 196.0, 246.94, 293.66, 369.99], melody: [587.33, null, 659.25, 739.99, null, 659.25, 587.33, null] },
    { bass: 110.0, pad: [220.0, 277.18, 329.63, 392.0, 493.88], melody: [739.99, null, 880.0, null, 739.99, 659.25, 587.33, null] },
  ];

  function createModernAudio(config) {
    const musicCfg = config.music || {};
    const audioEl = document.getElementById("customAudio");
    const targetVolume = typeof musicCfg.volume === "number" ? musicCfg.volume : 0.42;

    let mode = "synth";
    let mp3Checked = false;
    let isPlaying = false;

    let ctx = null;
    let masterGain = null;
    let sfxGain = null;
    let delayNode = null;
    let loopTimer = null;
    let barIndex = 0;

    let onStateChange = () => {};

    function ensureContext() {
      if (ctx) return ctx;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;

      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      masterGain.gain.value = 0.0001;

      sfxGain = ctx.createGain();
      sfxGain.gain.value = 0.28;
      sfxGain.connect(ctx.destination);

      delayNode = ctx.createDelay(1.0);
      delayNode.delayTime.value = BEAT * 0.75;
      const fb = ctx.createGain();
      fb.gain.value = 0.22;
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 2100;

      delayNode.connect(lp);
      lp.connect(fb);
      fb.connect(delayNode);
      lp.connect(masterGain);

      masterGain.connect(ctx.destination);
      return ctx;
    }

    function playWarmChord(notes, startTime, duration) {
      if (!ctx || !masterGain) return;
      const chordGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1450, startTime);
      filter.frequency.exponentialRampToValueAtTime(760, startTime + duration);

      chordGain.gain.setValueAtTime(0.0001, startTime);
      chordGain.gain.linearRampToValueAtTime(0.11, startTime + 0.08);
      chordGain.gain.exponentialRampToValueAtTime(0.036, startTime + duration * 0.7);
      chordGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.28);

      filter.connect(chordGain);
      chordGain.connect(masterGain);
      chordGain.connect(delayNode);

      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        osc.type = i % 2 === 0 ? "triangle" : "sine";
        osc.frequency.setValueAtTime(freq, startTime);
        osc.detune.setValueAtTime((i - 2) * 3, startTime);
        osc.connect(filter);
        osc.start(startTime);
        osc.stop(startTime + duration + 0.35);
      });
    }

    function playBass(freq, startTime, duration) {
      if (!ctx || !masterGain) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const lp = ctx.createBiquadFilter();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, startTime);
      lp.type = "lowpass";
      lp.frequency.value = 340;

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(0.2, startTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.06, startTime + duration * 0.75);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      osc.connect(lp);
      lp.connect(gain);
      gain.connect(masterGain);
      osc.start(startTime);
      osc.stop(startTime + duration + 0.05);
    }

    function playPluck(freq, startTime) {
      if (!ctx || !masterGain || !freq) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, startTime);

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(0.065, startTime + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.55);

      osc.connect(gain);
      gain.connect(masterGain);
      gain.connect(delayNode);
      osc.start(startTime);
      osc.stop(startTime + 0.6);
    }

    function playSoftKick(startTime) {
      if (!ctx || !masterGain) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(125, startTime);
      osc.frequency.exponentialRampToValueAtTime(44, startTime + 0.12);

      gain.gain.setValueAtTime(0.16, startTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.18);

      osc.connect(gain);
      gain.connect(masterGain);
      osc.start(startTime);
      osc.stop(startTime + 0.2);
    }

    function playSoftHat(startTime, level = 0.025) {
      if (!ctx || !masterGain) return;
      const len = Math.floor(ctx.sampleRate * 0.045);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);

      const src = ctx.createBufferSource();
      src.buffer = buf;
      const hp = ctx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.value = 6500;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(level, startTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.045);

      src.connect(hp);
      hp.connect(gain);
      gain.connect(masterGain);
      src.start(startTime);
    }

    function scheduleBar() {
      if (!ctx || !isPlaying || mode !== "synth") return;
      const chord = PROGRESSION[barIndex % PROGRESSION.length];
      const now = ctx.currentTime + 0.04;

      // Bouncy modern city-pop Rhodes chords
      playWarmChord(chord.pad, now, BEAT * 1.6);
      playWarmChord(chord.pad.slice(1, 4), now + BEAT * 1.5, BEAT * 0.85);
      playWarmChord(chord.pad, now + BEAT * 2.5, BEAT * 1.35);

      // Grooving bass
      playBass(chord.bass, now, BEAT * 1.5);
      playBass(chord.bass * 1.5, now + BEAT * 2.0, BEAT * 0.45);
      playBass(chord.bass, now + BEAT * 2.5, BEAT * 1.35);

      // Cozy light beat
      playSoftKick(now);
      playSoftKick(now + BEAT * 1.5);
      playSoftKick(now + BEAT * 2.5);
      for (let i = 0; i < 8; i++) {
        playSoftHat(now + i * (BEAT * 0.5), i % 2 === 1 ? 0.03 : 0.012);
      }

      chord.melody.forEach((freq, idx) => {
        if (freq) playPluck(freq, now + idx * (BEAT * 0.5));
      });

      barIndex += 1;
    }

    async function probeCustomMp3() {
      if (mp3Checked) return mode === "mp3";
      mp3Checked = true;
      if (!musicCfg.src || !audioEl) return false;
      try {
        if (location.protocol.startsWith("http")) {
          const res = await fetch(musicCfg.src, { method: "HEAD" });
          const ct = (res.headers.get("content-type") || "").toLowerCase();
          if (res.ok && !ct.includes("text/html")) {
            audioEl.src = musicCfg.src;
            audioEl.volume = targetVolume;
            mode = "mp3";
            return true;
          }
        }
      } catch {
        mode = "synth";
      }
      return false;
    }

    function getTrackInfo() {
      if (mode === "mp3") {
        return {
          title: musicCfg.customTitle || "Lagu Spesial",
          artist: musicCfg.customArtist || "Custom MP3",
          mode: "mp3",
        };
      }
      return {
        title: musicCfg.title || "Sunny Paw Groove",
        artist: musicCfg.artist || "Modern Chill Synth",
        mode: "synth",
      };
    }

    async function play() {
      await probeCustomMp3();

      if (mode === "mp3" && audioEl) {
        try {
          audioEl.volume = targetVolume;
          await audioEl.play();
          isPlaying = true;
          onStateChange(true, getTrackInfo());
          return;
        } catch {
          mode = "synth";
        }
      }

      const audioCtx = ensureContext();
      if (!audioCtx) return;
      if (audioCtx.state === "suspended") {
        try { await audioCtx.resume(); } catch {}
      }

      isPlaying = true;
      masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
      masterGain.gain.setValueAtTime(Math.max(masterGain.gain.value, 0.0001), audioCtx.currentTime);
      masterGain.gain.exponentialRampToValueAtTime(targetVolume, audioCtx.currentTime + 0.7);

      if (!loopTimer) {
        scheduleBar();
        loopTimer = window.setInterval(scheduleBar, BAR * 1000);
      }
      onStateChange(true, getTrackInfo());
    }

    function pause() {
      isPlaying = false;
      if (mode === "mp3" && audioEl) audioEl.pause();
      if (ctx && masterGain) {
        masterGain.gain.cancelScheduledValues(ctx.currentTime);
        masterGain.gain.setValueAtTime(Math.max(masterGain.gain.value, 0.0001), ctx.currentTime);
        masterGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.35);
      }
      if (loopTimer) {
        window.clearInterval(loopTimer);
        loopTimer = null;
      }
      onStateChange(false, getTrackInfo());
    }

    function toggle() {
      if (isPlaying) pause();
      else play();
    }

    // ---------- Cute Subtle Cat SFX ----------
    function canSfx() {
      if (!ctx) return false;
      return ctx.state === "running";
    }

    function playMeowBlip() {
      const c = ensureContext();
      if (!c) return;
      if (c.state === "suspended") c.resume().catch(() => {});
      const now = c.currentTime;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(790, now + 0.08);
      osc.frequency.exponentialRampToValueAtTime(600, now + 0.22);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.28, now + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.26);

      osc.connect(gain);
      gain.connect(sfxGain);
      osc.start(now);
      osc.stop(now + 0.28);
    }

    function playNom() {
      if (!canSfx()) return;
      const now = ctx.currentTime;
      [0, 0.14].forEach((offset) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(420, now + offset);
        osc.frequency.exponentialRampToValueAtTime(220, now + offset + 0.09);
        gain.gain.setValueAtTime(0.0001, now + offset);
        gain.gain.linearRampToValueAtTime(0.24, now + offset + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.1);
        osc.connect(gain);
        gain.connect(sfxGain);
        osc.start(now + offset);
        osc.stop(now + offset + 0.12);
      });
    }

    function playPop(pitch = 640) {
      if (!canSfx()) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(pitch, now);
      osc.frequency.exponentialRampToValueAtTime(pitch * 1.45, now + 0.075);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.22, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
      osc.connect(gain);
      gain.connect(sfxGain);
      osc.start(now);
      osc.stop(now + 0.14);
    }

    function playWishChime() {
      const c = ensureContext();
      if (!c || c.state !== "running") return;
      const notes = [587.33, 739.99, 880.0, 1174.66, 1479.98];
      const now = c.currentTime + 0.02;
      notes.forEach((freq, idx) => {
        const osc = c.createOscillator();
        const gain = c.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + idx * 0.075);
        gain.gain.setValueAtTime(0.0001, now + idx * 0.075);
        gain.gain.linearRampToValueAtTime(0.25, now + idx * 0.075 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.075 + 1.1);
        osc.connect(gain);
        gain.connect(sfxGain);
        osc.start(now + idx * 0.075);
        osc.stop(now + idx * 0.075 + 1.15);
      });
    }

    function playKnock(stage = 1) {
      const c = ensureContext();
      if (!c) return;
      if (c.state === "suspended") c.resume().catch(() => {});
      const now = c.currentTime;
      const baseFreq = 135 + Math.min(3, Math.max(1, stage)) * 28;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.frequency.exponentialRampToValueAtTime(62, now + 0.09);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.32, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
      osc.connect(gain);
      gain.connect(sfxGain);
      osc.start(now);
      osc.stop(now + 0.13);
    }

    function playBoop() {
      if (!canSfx()) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(860, now + 0.055);
      osc.frequency.exponentialRampToValueAtTime(510, now + 0.13);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.24, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);
      osc.connect(gain);
      gain.connect(sfxGain);
      osc.start(now);
      osc.stop(now + 0.17);
    }

    function playPurrTick(combo = 1) {
      if (!canSfx()) return;
      const now = ctx.currentTime;
      const boost = Math.min(10, Math.max(1, combo)) * 8;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const lp = ctx.createBiquadFilter();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(58 + boost * 0.4, now);
      lp.type = "lowpass";
      lp.frequency.value = 260 + boost * 10;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.11, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
      osc.connect(lp);
      lp.connect(gain);
      gain.connect(sfxGain);
      osc.start(now);
      osc.stop(now + 0.16);
    }

    function playLaserChirp() {
      if (!canSfx()) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(980, now);
      osc.frequency.exponentialRampToValueAtTime(1420, now + 0.06);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.1, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);
      osc.connect(gain);
      gain.connect(sfxGain);
      osc.start(now);
      osc.stop(now + 0.09);
    }

    function playScratchTick() {
      if (!canSfx()) return;
      const now = ctx.currentTime;
      const len = Math.floor(ctx.sampleRate * 0.032);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = 2800 + Math.random() * 900;
      bp.Q.value = 1.4;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.032);
      src.connect(bp);
      bp.connect(gain);
      gain.connect(sfxGain);
      src.start(now);
    }

    function playCandlePuff() {
      const c = ensureContext();
      if (!c) return;
      if (c.state === "suspended") c.resume().catch(() => {});
      const now = c.currentTime;
      const len = Math.floor(c.sampleRate * 0.16);
      const buf = c.createBuffer(1, len, c.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        const env = Math.sin((i / len) * Math.PI);
        data[i] = (Math.random() * 2 - 1) * env;
      }
      const src = c.createBufferSource();
      src.buffer = buf;
      const lp = c.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(1100, now);
      lp.frequency.exponentialRampToValueAtTime(280, now + 0.16);
      const gain = c.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.22, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
      src.connect(lp);
      lp.connect(gain);
      gain.connect(sfxGain);
      src.start(now);
    }

    return {
      play,
      pause,
      toggle,
      playMeowBlip,
      playNom,
      playPop,
      playWishChime,
      playKnock,
      playBoop,
      playPurrTick,
      playLaserChirp,
      playScratchTick,
      playCandlePuff,
      getTrackInfo,
      isPlaying: () => isPlaying,
      onChange: (cb) => { onStateChange = cb; },
    };
  }

  window.createModernAudio = createModernAudio;
})();
