# Ultah Nisul ke-23 — Mobile-First Complex Interactions Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Upgrade the birthday cat website into a mobile-first, multi-stage interactive experience personalized for **Nisul (23)** in a casual **"i / u"** tone.

**Architecture:** Keep the zero-build static vanilla setup (`index.html`, `styles.css`, `config.js`, `audio.js`, `app.js`) ready for GitHub Pages. Add one small pure-JS logic module (`interactions.js`) encapsulating state machines, geometry, and meter math so it can be unit-tested with Node's built-in `node:test`, while `app.js` binds Pointer Events and DOM/Canvas rendering mobile-first.

**Tech Stack:** HTML5, CSS3 (mobile-first, GPU-friendly transforms, `touch-action`), Vanilla ES6+ JavaScript, SVG, Canvas 2D, Web Audio API, Node 22 built-in test runner (`node --test`).

**Spec:** [2026-12-19-nisul-23-interactive-design.md](file:///D:/SCRIPT/PROJECT/ultah/docs/superpowers/specs/2026-12-19-nisul-23-interactive-design.md)

## Global Constraints
- All user-facing copy (UI, quotes, letter, coupon, wishes, footer) uses casual informal **"i / u"** addressed to **Nisul**, age **23** (no `"aku/kamu"`, no `"saya/anda"`).
- Mobile-first priority (`360px–490px` primary viewport, clean scaling on desktop), touch targets `>= 44px`, no horizontal overflow.
- `touch-action` is scoped narrowly to active rub/drag/laser/scratch surfaces so vertical page scrolling stays smooth.
- Zero external libraries or build steps; static files ready for GitHub Pages.
- Do NOT modify placeholder files inside `assets/photos/` or `assets/music/`.
- All interactive animations respect `prefers-reduced-motion: reduce`.
- Every drag/rub/scratch/hold interaction has a click/tap and keyboard fallback.

## Review Focus
1. `pointercancel` (e.g., iOS/Android gesture interruption or notification shade) during fish/yarn drag, laser mode, or hold-to-blow must cleanly reset UI state so toys never stick mid-air and buttons never stay locked.
2. Rapid double-taps on the opening box, reward reveal, or candles must never trigger duplicate opening/celebration states once completed.
3. Holding the blow button or scratching the coupon on mobile must not trigger text selection or long-press context menus.
4. Dragging a toy slightly outside the cat SVG bounds on small screens should still register comfortably via generous drop-zone padding; dragging far away snaps the toy back smoothly.
5. `calcScratchRatio` must handle partial/light scratching reliably (auto-reveal at `>= 0.45` transparent pixels) and empty/zero-length buffers without dividing by zero.

---

### Task 1: Pure interaction logic module & unit tests

**Files:**
- Create: `D:\SCRIPT\PROJECT\ultah\interactions.js`
- Test: `D:\SCRIPT\PROJECT\ultah\tests\interactions.test.mjs`

**Interfaces:**
- Produces (on `window.UltahInteractions` in browser and `module.exports` in Node):
  - `createBoxState()` → `{ taps: 0, required: 3, opened: false }`
  - `tapBox(state)` → `{ taps: number, required: number, opened: boolean, justOpened: boolean, stage: 0|1|2|3 }`
  - `getMoodStage(mood: number)` → `{ id: 'mager'|'penasaran'|'hepi'|'pesta', label: string, min: number }`
  - `createComboState()` → `{ count: 0, lastAt: 0 }`
  - `updateCombo(state, now: number, windowMs?: number)` → `{ count: number, lastAt: number, milestone: boolean }`
  - `getLaserEyeOffset(targetX: number, targetY: number, centerX: number, centerY: number, maxRadius?: number)` → `{ x: number, y: number, angleDeg: number }`
  - `isInsideDropZone(x: number, y: number, rect: { left: number, top: number, right: number, bottom: number }, padding?: number)` → `boolean`
  - `calcScratchRatio(alphaChannelOrRgba: Uint8ClampedArray | number[], step?: number)` → `number` (`0..1`)
  - `advanceBlowMeter(current: number, deltaMs: number, holding: boolean, fillMs?: number, decayMs?: number)` → `number` (`0..1`)

- [ ] **Step 1: Write failing tests in `tests/interactions.test.mjs`**

Tests to include:
- `box state advances 0 -> 1 -> 2 -> 3 and ignores extra taps after opened` (`justOpened` true only on tap 3).
- `getMoodStage maps 0..29 mager, 30..64 penasaran, 65..99 hepi, 100 pesta` (and clamps `<0` / `>100`).
- `updateCombo increments within windowMs (1200ms default), resets after expiry, and flags milestone every 5 hits`.
- `getLaserEyeOffset clamps vector length to maxRadius` and returns `{ x: 0, y: 0 }` when target equals center.
- `isInsideDropZone respects padding around rect` (accepts touch inside padded box, rejects far away).
- `calcScratchRatio returns 0 for empty buffer, 0.5 for half-transparent RGBA buffer, >= 0.45 threshold accurately`.
- `advanceBlowMeter fills proportionally while holding, decays when released, and clamps within [0, 1]`.

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test D:\SCRIPT\PROJECT\ultah\tests\interactions.test.mjs`
Expected: FAIL (cannot find module `../interactions.js`).

- [ ] **Step 3: Implement `interactions.js`**

Write a clean UMD/IIFE module exporting all 9 functions listed in Interfaces, with no DOM dependencies so it works identically in browsers and Node.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test D:\SCRIPT\PROJECT\ultah\tests\interactions.test.mjs`
Expected: PASS (all assertions green).

---

### Task 2: Personalize copy for Nisul (23) in casual "i / u" tone

**Files:**
- Modify: `D:\SCRIPT\PROJECT\ultah\config.js`
- Modify: `D:\SCRIPT\PROJECT\ultah\README.md`
- Test: `D:\SCRIPT\PROJECT\ultah\tests\copy.test.mjs`

**Interfaces:**
- Produces `window.BIRTHDAY_CONFIG` with:
  - `name: "Nisul"`, `age: 23`, `pageTitle: "Happy 23rd Birthday, Nisul! 🐾"`
  - `opening.knockQuotes`: array of 3 casual hints for taps 1, 2, 3 (before pop)
  - `catGame.stageLabels`: `{ mager, penasaran, hepi, pesta }`
  - `catGame.zoneQuotes`: `{ head, ear, nose, belly }` (casual arrays)
  - `catGame.laserQuotes`: array of laser-chase lines
  - `catGame.scratchHint`: casual hint to scratch the 100% coupon card
  - `cake.holdHint`, `cake.blowProgressLabel`, `cake.ageLabel` (`"23"`), casual wishes for turning 23
  - All existing config keys preserved and rewritten to casual `"i / u"` style without `"aku"`, `"kamu"`, `"saya"`, `"anda"`.

- [ ] **Step 1: Write failing copy verification test in `tests/copy.test.mjs`**

Load `config.js` inside Node `vm.runInNewContext({ window: {} })` and assert:
- `cfg.name === "Nisul"` and `cfg.age === 23`
- `JSON.stringify(cfg)` mentions `"Nisul"` and `"23"`
- No standalone formal/old pronouns (`/\b(aku|kamu|saya|anda|kucingmu|harimu|ulang tahunmu|menghampirimu|terbaikmu)\b/i`) exist in `config.js` string values
- Required new fields (`opening.knockQuotes` length 3, `catGame.zoneQuotes.{head,ear,nose,belly}`, `catGame.laserQuotes`, `catGame.stageLabels`, `catGame.scratchHint`) are populated.

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test D:\SCRIPT\PROJECT\ultah\tests\copy.test.mjs`
Expected: FAIL (still `"Kamu"`, contains `"aku"`/`"kamu"`, missing new keys).

- [ ] **Step 3: Rewrite `config.js` and update `README.md`**

Rewrite every string in `config.js` in warm, playful, relaxed `"i / u"` tone for **Nisul** turning **23**, keeping PDKT vibe sweet and never cringe/over-the-top. Update `README.md` to reflect the new interactions and Nisul 23 personalization.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test D:\SCRIPT\PROJECT\ultah\tests\copy.test.mjs`
Expected: PASS.

---

### Task 3: Extended cute SFX engine (`audio.js`)

**Files:**
- Modify: `D:\SCRIPT\PROJECT\ultah\audio.js`

**Interfaces:**
- Preserves: `play`, `pause`, `toggle`, `playMeowBlip`, `playNom`, `playPop`, `playWishChime`, `getTrackInfo`, `isPlaying`, `onChange`.
- Produces new optional SFX methods (all safe no-ops when AudioContext unavailable or suspended, except user-gesture triggers that safely resume):
  - `playKnock(stage: number)` — soft cardboard tap pitch-rising by stage `1..3`
  - `playBoop()` — playful nose boop sound
  - `playPurrTick(combo?: number)` — gentle warm purr blip scaled slightly by combo
  - `playLaserChirp()` — quick high playful chirp when laser locks/swipes
  - `playScratchTick()` — ultra-subtle filtered noise tick for scratch card feedback
  - `playCandlePuff()` — soft airy puff noise when blowing out candles

- [ ] **Step 1: Add the 6 SFX methods in `audio.js`**

Keep each synth envelope lightweight (`< 0.35s`) so rapid mobile interactions never distort or leak nodes. Throttle nothing harshly inside `audio.js` except safe gain bounds; `app.js` handles gesture-rate throttling.

- [ ] **Step 2: Verify syntax & public interface with Node**

Run: `node -e "const fs=require('fs'),vm=require('vm');const s=fs.readFileSync('audio.js','utf8');const ctx={window:{},document:{getElementById:()=>null},location:{protocol:'file:'}};vm.runInNewContext(s,ctx);const api=ctx.window.createModernAudio({});['play','pause','toggle','playMeowBlip','playNom','playPop','playWishChime','playKnock','playBoop','playPurrTick','playLaserChirp','playScratchTick','playCandlePuff'].forEach(k=>{if(typeof api[k]!=='function')throw new Error('Missing '+k)});console.log('audio ok');"`
Expected: `audio ok`.

---

### Task 4: Mobile-first HTML markup & CSS animation states (`index.html`, `styles.css`)

**Files:**
- Modify: `D:\SCRIPT\PROJECT\ultah\index.html`
- Modify: `D:\SCRIPT\PROJECT\ultah\styles.css`

**Interfaces (DOM IDs & classes consumed by Task 5):**
- **Opening Box:** `#boxProgress` (3 knock indicator dots `.knock-dot`), `#boxKnockHint` (live quote pill), `.opening-screen` states `.is-knock-1`, `.is-knock-2`, `.is-opening`, `.is-leaving`, `.tape-left` / `.tape-right` tear effect.
- **Cat Playground:**
  - `#moodStagePill` (shows `mager`/`penasaran`/`hepi`/`pesta`)
  - `#comboBadge` (floating combo counter `.is-visible`)
  - `#catStage` with `.cat-laser-dot` (`#laserDot`), `#catSwipePaw` (animated paw that bats toward the laser/drag), SVG hit zones: `[data-zone="head"]`, `[data-zone="ear"]`, `[data-zone="nose"]`, `[data-zone="belly"]` (invisible/transparent generous touch regions inside the SVG so mobile taps hit accurately!)
  - Draggable toy tray inside `#catCard`: `#dragFish` (`data-toy="fish"`), `#dragYarn` (`data-toy="yarn"`), `#laserToggleBtn` (toggle laser pointer mode), floating drag ghost `#dragGhost`
  - Mood class modifiers on `#catCard`: `.mood-mager`, `.mood-penasaran`, `.mood-hepi`, `.mood-pesta`, plus transient action classes `.is-petting`, `.is-snack`, `.is-playing`, `.is-boop`, `.is-giggle`, `.is-ear-twitch`, `.is-laser`
  - **Scratch Card Voucher** inside `#rewardCard`: `.scratch-wrap` containing the real voucher underneath and `<canvas id="scratchCanvas" class="scratch-canvas">`, `#scratchHint`, and accessible fallback button `#revealVoucherBtn`
- **Gallery:** `.polaroid-card` supports CSS vars `--rx`, `--ry` for smooth 3D tilt (resets smoothly on pointer leave).
- **Letter:** `#mailCard` supports wax seal pop-off animation and `.letter-line` staggered fade-up classes (`.is-shown`).
- **Cake 23:**
  - Cat-eared cake SVG featuring **number candles `2` and `3`** (`[data-candle="0"]` for `2`, `[data-candle="1"]` for `3`) + 2 cute mini side candles (`[data-candle="2"]`, `[data-candle="3"]`) — each individually tappable/focusable (`role="button"`, `tabindex="0"`)
  - Hold-to-blow meter ring/bar: `#blowMeterWrap`, `#blowMeterFill`, `#blowStatusText`, `#blowBtn` styled with `user-select: none; -webkit-touch-callout: none; touch-action: none;`
  - Cake states: `.is-blowing`, `.is-blown`, `.is-celebrating`
- **Mobile-first CSS rules:**
  - `touch-action: none` ONLY on `.drag-toy`, `#scratchCanvas`, `#catStage.is-laser`, `#catStage.is-rubbing`, and `#blowBtn` (so scrolling the rest of the page stays silky).
  - Keep `#catStage` default `touch-action: pan-y` when not actively dragging/laser so users can scroll past the cat normally; clicking/tapping zones works immediately, and horizontal rubbing or dragging the head triggers petting!
  - All interactive buttons/chips `min-height: 44px; min-width: 44px`.
  - Include `<script src="./interactions.js"></script>` before `app.js`.
  - Clean `@media (prefers-reduced-motion: reduce)` handling.

- [ ] **Step 1: Update `index.html` markup**

Replace opening fallback text with Nisul / 23 casual `"i / u"` defaults, add knock progress dots & hint, cat hit-zone SVG overlays, laser dot & swatting paw, draggable toy chips, scratch-card canvas overlay + fallback button, 23 number candles on the cake, hold-to-blow meter bar, and load `interactions.js` before `app.js`.

- [ ] **Step 2: Update `styles.css` with mobile-first styles & keyframe animations**

Add styles for:
- Knock stages 1 & 2 (increasing wiggle, tape split, peeking eyes lift, bounce pop).
- Mood stage pill, combo badge pop, zone reaction animations (`is-boop` nose sneeze shake, `is-giggle` belly wiggle, `is-ear-twitch`, `is-laser` alert pupils + paw swipe).
- Draggable toy tray + `#dragGhost` transform-only follow + drop-zone highlight (`.is-drop-ready`).
- Scratch card wrapper, canvas foil gradient look, fade-out reveal state (`.is-revealed`).
- Polaroid 3D perspective tilt driven by `--rx` / `--ry`.
- Staggered letter line reveal transitions.
- Cake `23` number candles, wind-bend flame animation while `.is-blowing`, hold-to-blow progress bar, individual candle puff & smoke.
- Enforce `user-select: none` / `-webkit-touch-callout: none` on press/hold/scratch/drag controls.

- [ ] **Step 3: Check HTML/CSS sanity**

Verify all new IDs referenced by `app.js` exist and no stray tags or unclosed braces via quick Node script check.

---

### Task 5: Wire all complex mobile-first interactions in `app.js`

**Files:**
- Modify: `D:\SCRIPT\PROJECT\ultah\app.js`

**Interfaces:**
- Consumes: `window.BIRTHDAY_CONFIG`, `window.UltahInteractions`, `window.createModernAudio`.
- Implements:
  1. **3-Tap Cardboard Box Opening:** uses `createBoxState()` / `tapBox()`. Updates `.is-knock-1` / `.is-knock-2`, progress dots, `#boxKnockHint`, plays `playKnock(stage)`, vibrates lightly; on tap 3 (`justOpened`) opens box, plays `playMeowBlip()` + `play()`, launches confetti burst, reveals main story. Reset restores box state cleanly.
  2. **Multi-Zone + Rub-to-Pet Cat:**
     - Pointer drag/rub over `[data-zone="head"]` or head area triggers throttled petting ticks, `updateCombo()`, `#comboBadge`, floating hearts/paws, `playPurrTick(combo)`, and mood gain.
     - Direct taps on `[data-zone="ear"]`, `[data-zone="nose"]`, `[data-zone="belly"]` trigger distinct animations (`is-ear-twitch`, `is-boop`, `is-giggle`), distinct SFX (`playBoop()` etc.), and zone-specific `catGame.zoneQuotes`.
     - Existing action buttons (`Elus`, `Kasih Ikan`, `Main`, plus `Laser`) remain accessible one-tap fallbacks.
  3. **Drag & Drop Fish/Yarn:**
     - `pointerdown` on `#dragFish` / `#dragYarn` captures pointer, shows `#dragGhost` at pointer coordinates, toggles `.is-drop-ready` when `isInsideDropZone()` matches `#catStage` (with generous padding `28px` for mobile thumbs).
     - `pointerup` inside zone triggers `feedCat()` / `playYarn()` with extra bounce burst; outside snaps back cleanly. `pointercancel` resets cleanly without triggering action or stuck ghost.
     - Short tap on the toy chip still triggers the action for accessibility.
  4. **Laser Pointer Mode:**
     - `#laserToggleBtn` toggles `.is-laser` on `#catStage`. Pointer move/drag inside `#catStage` positions `#laserDot`, rotates/offsets pupils & subtle head tilt via `getLaserEyeOffset()`, animates `#catSwipePaw` swatting toward the dot, fires throttled `playLaserChirp()`, and gradually boosts mood while playing. Auto-turns off cleanly on `pointercancel` or toggle tap.
  5. **Mood Progression & Scratch Card Coupon (at 100%):**
     - `syncMoodStage()` updates `#moodStagePill` and `#catCard` mood class (`mood-mager`, `mood-penasaran`, `mood-hepi`, `mood-pesta`).
     - Unlocking 100% reveals `#rewardCard`, initializes `#scratchCanvas` with a cute pastel foil layer ("Gosok di sini ✨"), supports finger/mouse scratching (`destination-out`), computes coverage via `calcScratchRatio()`, auto-fades out & bursts confetti at `>= 0.45`. `#revealVoucherBtn` provides one-tap/keyboard unlock.
  6. **Gallery 3D Tilt:** gentle pointer-driven `--rx` / `--ry` tilt on active polaroid card (disabled on `prefers-reduced-motion`).
  7. **Letter Seal & Staged Reveal:** opening envelope animates seal pop, then reveals paragraphs sequentially (`220ms` stagger) with smooth fade-up.
  8. **Cake 23 Hold-to-Blow & Tap-Each Candle:**
     - Holding `#blowBtn` runs `requestAnimationFrame` loop calling `advanceBlowMeter()`, bends candle flames in `.is-blowing`, updates `#blowMeterFill`, and puffs out remaining candles sequentially when meter reaches `1` (or on short tap, puffs the next lit candle with `playCandlePuff()`!).
     - Tapping any individual candle directly puffs out that specific candle.
     - When all candles are out, triggers wish reveal + double celebration fireworks burst + `playWishChime()`.
     - Prevents `contextmenu` on `#blowBtn`. Resets hold state cleanly on `pointercancel` / `pointerleave`.

- [ ] **Step 1: Update `app.js`**

Implement all 8 interaction modules cleanly inside the existing IIFE, keeping every helper small, checking `prefersReduced`, and preserving existing lightbox & scroll reveal features.

- [ ] **Step 2: Run full automated verification suite**

Run:
1. `node --check D:\SCRIPT\PROJECT\ultah\interactions.js`
2. `node --check D:\SCRIPT\PROJECT\ultah\config.js`
3. `node --check D:\SCRIPT\PROJECT\ultah\audio.js`
4. `node --check D:\SCRIPT\PROJECT\ultah\app.js`
5. `node --test D:\SCRIPT\PROJECT\ultah\tests\interactions.test.mjs D:\SCRIPT\PROJECT\ultah\tests\copy.test.mjs`
Expected: all checks exit `0`, all tests PASS.

- [ ] **Step 3: Perform static DOM/ID cross-check & mobile layout audit**

Verify via Node script that every `$("...")` ID referenced in `app.js` exists in `index.html` and every `config` key used in `app.js` exists in `config.js`. Check `styles.css` for horizontal overflow risks and verify `touch-action` scoping & `>= 44px` controls. Report note that parent git repo has no commits yet so changes are left clean on disk without touching parent repo history.
