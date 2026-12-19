(function () {
  "use strict";

  const CONFIG = window.BIRTHDAY_CONFIG || {};
  const IX = window.UltahInteractions;
  const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (id) => document.getElementById(id);

  const pickRandom = (list, fallback = "") =>
    Array.isArray(list) && list.length ? list[Math.floor(Math.random() * list.length)] : fallback;

  // ---------- Populate Content ----------
  function populateContent() {
    const name = (CONFIG.name || "Nisul").trim();
    const age = CONFIG.age || 23;
    document.title = CONFIG.pageTitle || `Happy ${age}rd Birthday, ${name}! 🐾`;

    // Opening
    $("openingBadge").textContent = CONFIG.opening?.badge || `PAKET SPESIAL #${age} • KUCING POS`;
    $("openingTitle").textContent = CONFIG.opening?.title || `Miaw! Ada paket buat u, ${name}`;
    $("openingSubtitle").textContent = CONFIG.opening?.subtitle || "Ketuk kotaknya 3x ya, kucingnya agak kaget-an nih.";
    $("openBtnText").textContent = CONFIG.opening?.buttonText || "Ketuk Kotak";

    // Hero
    $("heroPill").textContent = CONFIG.hero?.pill || `CHAPTER ${age} • BIRTHDAY EDITION`;
    $("heroPrefix").textContent = CONFIG.hero?.greetingPrefix || `Happy ${age}rd Birthday,`;
    $("heroName").textContent = CONFIG.hero?.displayName || name;
    $("heroTagline").textContent = CONFIG.hero?.tagline || "";
    $("heroScrollHint").textContent = CONFIG.hero?.scrollHint || "Main bentar sama kucingnya di bawah";

    // Cat playground
    $("catEyebrow").textContent = CONFIG.catGame?.eyebrow || "MAIN BENTAR YUK";
    $("catTitle").textContent = CONFIG.catGame?.title || "Kucing ini w suruh nemenin u hari ini";
    $("catSubtitle").textContent = CONFIG.catGame?.subtitle || "";
    $("catBubble").textContent = CONFIG.catGame?.idleQuotes?.[0] || "Miaw!";
    $("rewardTitle").textContent = CONFIG.catGame?.rewardTitle || `Mood 100%! Kucingnya auto pesta ${age} 🎉`;
    $("rewardText").textContent = CONFIG.catGame?.rewardText || "";
    $("scratchHint").textContent = CONFIG.catGame?.scratchHint || "Gosok area warna pastel di bawah buat buka hadiah u ✨";
    $("revealVoucherBtn").textContent = CONFIG.catGame?.scratchRevealText || "Buka Langsung";
    $("rewardVoucherLabel").textContent = CONFIG.catGame?.rewardVoucherLabel || `KUPON • EDISI ${age}`;
    $("rewardVoucher").textContent = CONFIG.catGame?.rewardVoucher || "";
    $("rewardNote").textContent = CONFIG.catGame?.rewardNote || "";

    const couponList = $("couponList");
    const couponPickedStatus = $("couponPickedStatus");
    if (couponList) {
      const coupons = Array.isArray(CONFIG.catGame?.coupons) ? CONFIG.catGame.coupons : [];
      couponList.innerHTML = "";
      coupons.forEach((coupon, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "coupon-option";
        btn.dataset.index = String(idx);
        btn.setAttribute("aria-pressed", "false");

        const top = document.createElement("span");
        top.className = "coupon-option-top";

        const cat = document.createElement("span");
        cat.className = "coupon-cat";
        cat.textContent = `${coupon.icon || "🎟️"} ${idx + 1}. ${coupon.label || "Kupon spesial"}`;

        const badge = document.createElement("span");
        badge.className = "coupon-badge";
        badge.textContent = "Pilih";

        top.append(cat, badge);

        const title = document.createElement("strong");
        title.textContent = coupon.title || "";

        const desc = document.createElement("small");
        desc.textContent = coupon.desc || "";

        btn.append(top, title, desc);
        couponList.appendChild(btn);
      });
    }
    if (couponPickedStatus) {
      couponPickedStatus.textContent = CONFIG.catGame?.couponPickHint || "";
    }

    // Gallery
    $("galleryEyebrow").textContent = CONFIG.gallery?.eyebrow || "NISUL'S PHOTO ALBUM";
    $("galleryTitle").textContent = CONFIG.gallery?.title || "A Little Gallery of U ♡";
    $("gallerySubtitle").textContent = CONFIG.gallery?.subtitle || "";

    // Letter
    $("letterEyebrow").textContent = CONFIG.letter?.eyebrow || "KUCING POS";
    $("letterTitle").textContent = CONFIG.letter?.title || "Ada sedikit catatan buat u";
    $("mailSealedLabel").textContent = CONFIG.letter?.sealedLabel || "Ketuk segel amplopnya buat buka surat";
    $("openLetterBtnText").textContent = CONFIG.letter?.openButton || "Buka Surat";
    $("letterSalutation").textContent = CONFIG.letter?.salutation || `Hai ${name},`;
    $("letterSalutation").classList.add("letter-line");

    const letterBody = $("letterBody");
    letterBody.innerHTML = "";
    (CONFIG.letter?.paragraphs || []).forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      p.className = "letter-line";
      letterBody.appendChild(p);
    });
    $("letterClosing").textContent = CONFIG.letter?.closing || "";
    $("letterClosing").classList.add("letter-line");
    $("letterSignature").textContent = CONFIG.letter?.signature || "";
    $("letterSignature").classList.add("letter-line");

    // Cake
    $("cakeEyebrow").textContent = CONFIG.cake?.eyebrow || "MAKE A WISH";
    $("cakeTitle").textContent = CONFIG.cake?.title || `Tiup lilin ${age} bareng kucing ini`;
    $("cakeHint").textContent = CONFIG.cake?.hint || "";
    $("blowProgressLabel").textContent = CONFIG.cake?.blowProgressLabel || "Kekuatan tiupan";
    $("blowBtnText").textContent = CONFIG.cake?.buttonText || "Tahan buat Tiup";
    $("wishTitle").textContent = CONFIG.cake?.afterTitle || `Wish granted buat umur ${age} u ✨`;
    $("wishText").textContent = CONFIG.cake?.afterText || "";

    const wishList = $("wishList");
    wishList.innerHTML = "";
    (CONFIG.cake?.wishes || []).forEach((w) => {
      const li = document.createElement("li");
      li.textContent = w;
      wishList.appendChild(li);
    });

    // Footer
    $("footerNote").textContent = CONFIG.footer?.note || "";
    $("footerSender").textContent = CONFIG.senderText || "";
    $("replayOpeningBtn").textContent = CONFIG.footer?.replayOpeningText || "Masukin Kucing ke Kotak Lagi";
  }

  // ---------- Ambient Floating Cat Doodles ----------
  function initDoodles() {
    if (prefersReduced) return;
    const container = $("floatingDoodles");
    const icons = ["🐾", "✦", "🐟", "🐾", "♡", "✨"];
    const count = window.innerWidth < 600 ? 11 : 16;

    for (let i = 0; i < count; i++) {
      const el = document.createElement("span");
      el.className = "doodle";
      el.textContent = icons[i % icons.length];
      el.style.left = `${Math.random() * 96}%`;
      el.style.fontSize = `${14 + Math.random() * 9}px`;
      el.style.setProperty("--dur", `${13 + Math.random() * 11}s`);
      el.style.setProperty("--delay", `${-Math.random() * 16}s`);
      el.style.setProperty("--drift", `${(Math.random() - 0.5) * 110}px`);
      el.style.setProperty("--rot", `${(Math.random() > 0.5 ? 1 : -1) * (120 + Math.random() * 180)}deg`);
      container.appendChild(el);
    }
  }

  // ---------- Interactive Tap Paw-Stamp Everywhere ----------
  const pawStampLayer = $("pawStampLayer");
  let lastStampTime = 0;

  function spawnTapPaw(clientX, clientY) {
    if (prefersReduced) return;
    const now = Date.now();
    if (now - lastStampTime < 140) return;
    lastStampTime = now;

    const paw = document.createElement("span");
    paw.className = "tap-paw";
    paw.textContent = Math.random() > 0.25 ? "🐾" : "✨";
    paw.style.left = `${clientX}px`;
    paw.style.top = `${clientY}px`;
    paw.style.setProperty("--rot", `${(Math.random() - 0.5) * 44}deg`);
    pawStampLayer.appendChild(paw);
    window.setTimeout(() => paw.remove(), 920);
  }

  document.addEventListener(
    "pointerdown",
    (e) => {
      if (e.target.closest("#lightbox") || e.target.closest("#scratchCanvas") || e.target.closest("#blowBtn")) return;
      spawnTapPaw(e.clientX, e.clientY);
    },
    { passive: true }
  );

  // ---------- Celebration Canvas (Confetti, Hearts & Sparkles) ----------
  const canvas = $("celebrationCanvas");
  const ctx = canvas.getContext("2d");
  let particles = [];
  let rafId = null;

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function spawnBurst({ originX = 0.5, originY = 0.45, count = 70, power = 1 } = {}) {
    if (prefersReduced) return;
    resizeCanvas();
    const palette = ["#e57a76", "#f5c96b", "#a8d4da", "#f8b4bc", "#fff5ea", "#d99b66"];
    const cx = window.innerWidth * originX;
    const cy = window.innerHeight * originY;

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = (3.4 + Math.random() * 7.2) * power;
      const shape = i % 6 === 0 ? "heart" : i % 2 === 0 ? "rect" : "circle";

      particles.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (2.4 + Math.random() * 3.5) * power,
        gravity: 0.14 + Math.random() * 0.08,
        drag: 0.985,
        size: shape === "heart" ? 7 + Math.random() * 5 : 5 + Math.random() * 6,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.22,
        color: palette[i % palette.length],
        alpha: 1,
        decay: 0.0085 + Math.random() * 0.007,
        shape,
      });
    }

    if (!rafId) rafId = window.requestAnimationFrame(tickParticles);
  }

  function drawHeart(x, y, s) {
    ctx.beginPath();
    ctx.moveTo(x, y + s * 0.28);
    ctx.bezierCurveTo(x, y, x - s * 0.5, y, x - s * 0.5, y + s * 0.28);
    ctx.bezierCurveTo(x - s * 0.5, y + s * 0.6, x, y + s * 0.85, x, y + s);
    ctx.bezierCurveTo(x, y + s * 0.85, x + s * 0.5, y + s * 0.6, x + s * 0.5, y + s * 0.28);
    ctx.bezierCurveTo(x + s * 0.5, y, x, y, x, y + s * 0.28);
    ctx.fill();
  }

  function tickParticles() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    particles = particles.filter((p) => p.alpha > 0.02 && p.y < window.innerHeight + 40);

    particles.forEach((p) => {
      p.vx *= p.drag;
      p.vy = p.vy * p.drag + p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.vRot;
      p.alpha -= p.decay;

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.fillStyle = p.color;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);

      if (p.shape === "rect") ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
      else if (p.shape === "circle") {
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.42, 0, Math.PI * 2);
        ctx.fill();
      } else drawHeart(0, -p.size * 0.45, p.size);
      ctx.restore();
    });

    if (particles.length > 0) rafId = window.requestAnimationFrame(tickParticles);
    else {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      rafId = null;
    }
  }

  // ---------- Audio Controller ----------
  const audio = window.createModernAudio(CONFIG);
  const musicToggle = $("musicToggle");
  const musicTitle = $("musicTitle");
  const musicSubtitle = $("musicSubtitle");

  function syncMusicUI(playing, info) {
    musicToggle.classList.toggle("is-playing", playing);
    musicToggle.setAttribute("aria-pressed", String(playing));
    if (info) {
      musicTitle.textContent = info.title;
      musicSubtitle.textContent = playing ? info.artist : "Ketuk buat putar";
    }
  }

  audio.onChange(syncMusicUI);
  syncMusicUI(false, audio.getTrackInfo());
  musicToggle.addEventListener("click", () => audio.toggle());

  // ---------- 1. Opening 3-Tap Cardboard Box Sequence ----------
  const openingScreen = $("openingScreen");
  const mainContent = $("mainContent");
  const boxStage = $("boxStage");
  const openBtn = $("openBtn");
  const openBtnCount = $("openBtnCount");
  const boxKnockHint = $("boxKnockHint");
  const knockDots = [...$("boxProgress").querySelectorAll(".knock-dot")];

  let boxState = IX.createBoxState(3);
  let openingTransitioning = false;

  function renderBoxProgress() {
    knockDots.forEach((dot, idx) => dot.classList.toggle("is-done", idx < boxState.taps));
    openBtnCount.textContent = `${boxState.taps}/${boxState.required}`;
  }

  function handleBoxKnock() {
    if (openingTransitioning || boxState.opened) return;
    const next = IX.tapBox(boxState);
    boxState = next;
    renderBoxProgress();

    const hints = CONFIG.opening?.knockQuotes || [
      "Ehh siapa tuh ngetuk? Sekali lagi dong...",
      "Wihh selotipnya mulai sobek! 1x lagi...",
      "OKAYY SIAP... 3, 2, 1! 🎉",
    ];
    boxKnockHint.textContent = hints[Math.min(hints.length - 1, next.taps - 1)] || "";

    if (!next.justOpened) {
      // Restart shake animation reliably on repeated mobile taps
      openingScreen.classList.remove("is-knock-1", "is-knock-2");
      void openingScreen.offsetWidth;
      openingScreen.classList.add(next.stage === 1 ? "is-knock-1" : "is-knock-2");
      audio.playKnock(next.stage);
      navigator.vibrate?.(next.stage === 1 ? 14 : 24);
      spawnBurst({ originX: 0.5, originY: 0.44, count: 14 * next.stage, power: 0.55 });
      return;
    }

    openingTransitioning = true;
    openingScreen.classList.remove("is-knock-1", "is-knock-2");
    openingScreen.classList.add("is-opening");
    audio.playKnock(3);
    audio.playMeowBlip();
    audio.play();
    navigator.vibrate?.([18, 30, 22]);

    window.setTimeout(() => {
      spawnBurst({ originX: 0.5, originY: 0.42, count: 72, power: 1.05 });
    }, 220);

    window.setTimeout(() => {
      openingScreen.classList.add("is-leaving");
      document.body.classList.remove("is-locked");
      document.body.classList.add("is-opened");
      mainContent.setAttribute("aria-hidden", "false");
      musicToggle.classList.remove("is-hidden");
      window.scrollTo({ top: 0, behavior: "auto" });
      openingTransitioning = false;
    }, 980);
  }

  function resetOpening() {
    openingTransitioning = false;
    boxState = IX.createBoxState(3);
    renderBoxProgress();
    boxKnockHint.textContent = "";
    openingScreen.classList.remove("is-knock-1", "is-knock-2", "is-opening", "is-leaving");
    document.body.classList.remove("is-opened");
    document.body.classList.add("is-locked");
    mainContent.setAttribute("aria-hidden", "true");
    musicToggle.classList.add("is-hidden");
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  openBtn.addEventListener("click", handleBoxKnock);
  boxStage.addEventListener("click", handleBoxKnock);
  boxStage.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleBoxKnock();
    }
  });
  $("replayOpeningBtn").addEventListener("click", resetOpening);

  // ---------- 2. MAIN STAR: Complex Interactive Cat Playground ----------
  const catCard = $("catCard");
  const catStage = $("catStage");
  const catHead = $("catHead");
  const catBubble = $("catBubble");
  const catFxLayer = $("catFxLayer");
  const moodFill = $("moodFill");
  const moodPercent = $("moodPercent");
  const moodTrack = $("moodTrack");
  const moodStagePill = $("moodStagePill");
  const comboBadge = $("comboBadge");
  const toyFish = $("toyFish");
  const toyYarn = $("toyYarn");
  const laserDot = $("laserDot");
  const laserToggleBtn = $("laserToggleBtn");
  const catSwipePaw = $("catSwipePaw");
  const dragGhost = $("dragGhost");
  const rewardCard = $("rewardCard");
  const scratchWrap = $("scratchWrap");
  const scratchCanvas = $("scratchCanvas");
  const revealVoucherBtn = $("revealVoucherBtn");
  const pupilLeft = $("pupilLeft");
  const pupilRight = $("pupilRight");

  let mood = 0;
  let partyUnlocked = false;
  let scratchRevealed = false;
  let scratchReady = false;
  let stateTimer = null;
  let comboTimer = null;
  let comboState = IX.createComboState();
  let laserActive = false;
  let lastLaserSfx = 0;
  let lastLaserMood = 0;
  let lastRubAt = 0;
  let isRubbingHead = false;
  let swipeResetTimer = null;

  function setBubble(text) {
    catBubble.textContent = text;
    catBubble.classList.remove("is-pop");
    void catBubble.offsetWidth;
    catBubble.classList.add("is-pop");
    window.setTimeout(() => catBubble.classList.remove("is-pop"), 220);
  }

  function spawnCatFx(emoji, count = 3) {
    if (prefersReduced) return;
    for (let i = 0; i < count; i++) {
      const fx = document.createElement("span");
      fx.className = "cat-fx";
      fx.textContent = emoji;
      fx.style.left = `${30 + Math.random() * 40}%`;
      fx.style.top = `${22 + Math.random() * 28}%`;
      fx.style.setProperty("--dx", `${(Math.random() - 0.5) * 90}px`);
      fx.style.animationDelay = `${i * 60}ms`;
      catFxLayer.appendChild(fx);
      window.setTimeout(() => fx.remove(), 1100);
    }
  }

  function bumpCombo() {
    comboState = IX.updateCombo(comboState, Date.now(), 1300);
    if (comboState.count >= 2) {
      comboBadge.textContent = `x${comboState.count}!`;
      comboBadge.classList.add("is-visible");
      comboBadge.classList.remove("is-pop");
      void comboBadge.offsetWidth;
      comboBadge.classList.add("is-pop");
      window.setTimeout(() => comboBadge.classList.remove("is-pop"), 180);
    }
    window.clearTimeout(comboTimer);
    comboTimer = window.setTimeout(() => {
      comboBadge.classList.remove("is-visible");
      comboState = IX.createComboState();
    }, 1500);
    return comboState;
  }

  function setCatMode(cls, ms = 850) {
    catCard.classList.remove("is-petting", "is-snack", "is-playing", "is-boop", "is-giggle", "is-ear-twitch");
    void catCard.offsetWidth;
    catCard.classList.add(cls);
    window.clearTimeout(stateTimer);
    stateTimer = window.setTimeout(() => {
      catCard.classList.remove("is-petting", "is-snack", "is-playing", "is-boop", "is-giggle", "is-ear-twitch");
    }, ms);
  }

  function syncMoodStage() {
    const stage = IX.getMoodStage(mood);
    catCard.classList.remove("mood-mager", "mood-penasaran", "mood-hepi", "mood-pesta");
    catCard.classList.add(`mood-${stage.id}`);
    const labelMap = CONFIG.catGame?.stageLabels || {};
    moodStagePill.textContent = labelMap[stage.id] || stage.label;
  }

  function addMood(delta) {
    mood = Math.min(100, mood + delta);
    moodFill.style.width = `${mood}%`;
    moodPercent.textContent = `${mood}%`;
    moodTrack.setAttribute("aria-valuenow", String(mood));
    syncMoodStage();

    if (mood >= 100 && !partyUnlocked) {
      partyUnlocked = true;
      catCard.classList.add("is-party");
      rewardCard.classList.add("is-unlocked");
      setBubble("YEAY 100%! Gosok kartunya di bawah buat buka hadiah 23 🎉");
      audio.playWishChime();
      spawnBurst({ originX: 0.5, originY: 0.48, count: 90, power: 1.12 });
      navigator.vibrate?.([20, 40, 30]);
      window.requestAnimationFrame(initScratchCard);
    }
  }

  function petCat(sourceQuoteList) {
    const c = bumpCombo();
    setCatMode("is-petting", 820);
    const quotes = sourceQuoteList || CONFIG.catGame?.zoneQuotes?.head || CONFIG.catGame?.petQuotes;
    setBubble(c.milestone ? `COMBO x${c.count}!! Kucingnya makin manja nih 💗` : pickRandom(quotes, "Prrrr… enak!"));
    spawnCatFx(c.milestone ? "💖" : Math.random() > 0.3 ? "💗" : "🐾", c.milestone ? 5 : 2);
    audio.playPurrTick(c.count);
    navigator.vibrate?.(10);
    addMood(c.milestone ? 12 : 8);
  }

  function triggerZone(zone) {
    if (zone === "head") {
      petCat(CONFIG.catGame?.zoneQuotes?.head);
      return;
    }
    const c = bumpCombo();
    if (zone === "nose") {
      setCatMode("is-boop", 620);
      setBubble(pickRandom(CONFIG.catGame?.zoneQuotes?.nose, "BOOP!"));
      spawnCatFx("✨", 3);
      audio.playBoop();
      navigator.vibrate?.([10, 20, 10]);
      addMood(10);
    } else if (zone === "ear") {
      setCatMode("is-ear-twitch", 700);
      setBubble(pickRandom(CONFIG.catGame?.zoneQuotes?.ear, "Twitch! Geli tau!"));
      spawnCatFx("💫", 2);
      audio.playPop(760 + c.count * 12);
      navigator.vibrate?.(12);
      addMood(9);
    } else if (zone === "belly") {
      setCatMode("is-giggle", 780);
      setBubble(pickRandom(CONFIG.catGame?.zoneQuotes?.belly, "Hiii geli perut w!"));
      spawnCatFx("😆", 3);
      audio.playMeowBlip();
      navigator.vibrate?.(16);
      addMood(11);
    }
  }

  function feedCat(fromDrop = false) {
    setCatMode("is-snack", 1050);
    setBubble(pickRandom(CONFIG.catGame?.snackQuotes, "Nyam nyam! 🐟"));
    toyFish.classList.remove("is-active");
    void toyFish.offsetWidth;
    toyFish.classList.add("is-active");
    spawnCatFx(fromDrop ? "🐟" : "✨", fromDrop ? 4 : 3);
    audio.playNom();
    navigator.vibrate?.(15);
    addMood(fromDrop ? 24 : 18);
  }

  function playYarn(fromDrop = false) {
    setCatMode("is-playing", 1100);
    setBubble(pickRandom(CONFIG.catGame?.playQuotes, "Kejar benangnya! 🧶"));
    toyYarn.classList.remove("is-active");
    void toyYarn.offsetWidth;
    toyYarn.classList.add("is-active");
    spawnCatFx(fromDrop ? "🧶" : "⭐", fromDrop ? 4 : 3);
    audio.playMeowBlip();
    navigator.vibrate?.(15);
    addMood(fromDrop ? 20 : 15);
  }

  // Hit-zone direct taps + head rubbing gesture
  catStage.addEventListener("pointerdown", (e) => {
    if (laserActive) {
      updateLaserTarget(e.clientX, e.clientY);
      return;
    }
    const zoneEl = e.target.closest("[data-zone]");
    const zone = zoneEl ? zoneEl.dataset.zone : null;
    if (zone === "head") {
      isRubbingHead = true;
      catStage.classList.add("is-rubbing");
      lastRubAt = Date.now();
      petCat(CONFIG.catGame?.zoneQuotes?.head);
      try { catStage.setPointerCapture(e.pointerId); } catch {}
    } else if (zone) {
      triggerZone(zone);
    }
  });

  catStage.addEventListener("pointermove", (e) => {
    if (laserActive) {
      updateLaserTarget(e.clientX, e.clientY);
      return;
    }
    if (!isRubbingHead) return;
    const now = Date.now();
    if (now - lastRubAt > 240) {
      lastRubAt = now;
      petCat(CONFIG.catGame?.zoneQuotes?.head);
    }
  });

  function stopHeadRub() {
    isRubbingHead = false;
    catStage.classList.remove("is-rubbing");
  }

  catStage.addEventListener("pointerup", stopHeadRub);
  catStage.addEventListener("pointercancel", () => {
    stopHeadRub();
    if (laserActive) setLaserMode(false);
  });

  $("petBtn").addEventListener("click", () => petCat(CONFIG.catGame?.petQuotes));

  // ---------- 3. Drag & Drop Toys (Fish & Yarn) ----------
  function bindDraggableToy(btn, toyType, emoji, onDrop) {
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let moved = false;

    function cleanup() {
      dragging = false;
      moved = false;
      dragGhost.classList.remove("is-visible");
      dragGhost.style.transform = "translate3d(-999px, -999px, 0)";
      catStage.classList.remove("is-drop-ready");
    }

    btn.addEventListener("pointerdown", (e) => {
      if (laserActive) setLaserMode(false);
      dragging = true;
      moved = false;
      startX = e.clientX;
      startY = e.clientY;
      dragGhost.textContent = emoji;
      dragGhost.style.transform = `translate3d(${e.clientX - 20}px, ${e.clientY - 26}px, 0) scale(1.1)`;
      try { btn.setPointerCapture(e.pointerId); } catch {}
    });

    btn.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      if (Math.hypot(e.clientX - startX, e.clientY - startY) > 8) {
        moved = true;
        dragGhost.classList.add("is-visible");
      }
      dragGhost.style.transform = `translate3d(${e.clientX - 20}px, ${e.clientY - 26}px, 0) scale(1.14)`;
      const inside = IX.isInsideDropZone(e.clientX, e.clientY, catStage.getBoundingClientRect(), 28);
      catStage.classList.toggle("is-drop-ready", inside);
    });

    btn.addEventListener("pointerup", (e) => {
      if (!dragging) return;
      const inside = IX.isInsideDropZone(e.clientX, e.clientY, catStage.getBoundingClientRect(), 28);
      const wasTap = !moved;
      cleanup();
      if (inside || wasTap) {
        onDrop(!wasTap);
      }
    });

    btn.addEventListener("pointercancel", cleanup);

    // Keyboard fallback (click fired by Enter/Space when no pointer gesture)
    btn.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onDrop(false);
      }
    });
  }

  bindDraggableToy($("dragFish"), "fish", "🐟", feedCat);
  bindDraggableToy($("dragYarn"), "yarn", "🧶", playYarn);

  // ---------- 4. Laser Pointer Mode ----------
  function setLaserMode(on) {
    laserActive = Boolean(on);
    catStage.classList.toggle("is-laser", laserActive);
    catCard.classList.toggle("is-laser", laserActive);
    laserToggleBtn.classList.toggle("is-active", laserActive);
    laserToggleBtn.setAttribute("aria-pressed", String(laserActive));
    laserDot.classList.remove("is-active");
    catSwipePaw.classList.remove("is-swatting");
    if (!laserActive && catHead) {
      catHead.style.transform = "";
      catSwipePaw.style.transform = "";
    } else if (laserActive) {
      setBubble(pickRandom(CONFIG.catGame?.laserQuotes, "TITIK MERAH!! 🔴"));
    }
  }

  function updateLaserTarget(clientX, clientY) {
    const rect = catStage.getBoundingClientRect();
    const relX = Math.max(8, Math.min(rect.width - 8, clientX - rect.left));
    const relY = Math.max(8, Math.min(rect.height - 8, clientY - rect.top));
    laserDot.style.left = `${relX}px`;
    laserDot.style.top = `${relY}px`;
    laserDot.classList.add("is-active");

    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const off = IX.getLaserEyeOffset(clientX, clientY, cx, cy, 5.2);
    pupilLeft.style.transform = `translate(${off.x}px, ${off.y}px)`;
    pupilRight.style.transform = `translate(${off.x}px, ${off.y}px)`;

    if (!prefersReduced) {
      catHead.style.transform = `rotate(${Math.max(-8, Math.min(8, off.x * 1.4))}deg) translate(${off.x * 0.9}px, ${off.y * 0.6}px)`;
      catSwipePaw.classList.add("is-swatting");
      catSwipePaw.style.transform = `translate(${off.x * 9}px, ${off.y * 6 - 18}px) rotate(${off.x * 4}deg)`;
    }

    const now = Date.now();
    if (now - lastLaserSfx > 290) {
      lastLaserSfx = now;
      audio.playLaserChirp();
    }
    if (now - lastLaserMood > 520) {
      lastLaserMood = now;
      addMood(5);
      spawnCatFx("🔴", 1);
    }
    window.clearTimeout(swipeResetTimer);
    swipeResetTimer = window.setTimeout(() => {
      catSwipePaw.classList.remove("is-swatting");
    }, 320);
  }

  laserToggleBtn.addEventListener("click", () => setLaserMode(!laserActive));

  // Subtle ambient eye tracking when not in laser mode
  function trackEyes(clientX, clientY) {
    if (prefersReduced || laserActive || !pupilLeft || !pupilRight) return;
    const rect = catStage.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const off = IX.getLaserEyeOffset(clientX, clientY, cx, cy, 3.6);
    pupilLeft.style.transform = `translate(${off.x}px, ${off.y}px)`;
    pupilRight.style.transform = `translate(${off.x}px, ${off.y}px)`;
  }

  document.addEventListener("pointermove", (e) => trackEyes(e.clientX, e.clientY), { passive: true });

  // ---------- 5. Scratch Card Coupon (at 100% mood) ----------
  function initScratchCard() {
    if (scratchReady || !scratchCanvas) return;
    const rect = scratchWrap.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;

    scratchReady = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    scratchCanvas.width = Math.round(rect.width * dpr);
    scratchCanvas.height = Math.round(rect.height * dpr);

    const sctx = scratchCanvas.getContext("2d");
    sctx.scale(dpr, dpr);

    const grad = sctx.createLinearGradient(0, 0, rect.width, rect.height);
    grad.addColorStop(0, "#f5b8b4");
    grad.addColorStop(0.5, "#f9d6a5");
    grad.addColorStop(1, "#b9dfe5");
    sctx.fillStyle = grad;
    sctx.fillRect(0, 0, rect.width, rect.height);

    // Subtle polka shimmer dots
    sctx.fillStyle = "rgba(255,255,255,0.45)";
    for (let x = 18; x < rect.width; x += 28) {
      for (let y = 16; y < rect.height; y += 26) {
        sctx.beginPath();
        sctx.arc(x + ((y / 26) % 2 ? 10 : 0), y, 3.5, 0, Math.PI * 2);
        sctx.fill();
      }
    }

    sctx.fillStyle = "#5a392e";
    sctx.font = "700 16px 'Fredoka', sans-serif";
    sctx.textAlign = "center";
    sctx.textBaseline = "middle";
    sctx.fillText("GOSOK DI SINI ✨", rect.width / 2, rect.height / 2);

    let scratching = false;
    let lastTick = 0;

    function revealVoucher() {
      if (scratchRevealed) return;
      scratchRevealed = true;
      scratchWrap.classList.add("is-revealed");
      rewardCard.classList.add("is-revealed");
      audio.playWishChime();
      spawnBurst({ originX: 0.5, originY: 0.62, count: 65, power: 0.95 });
      navigator.vibrate?.([15, 25, 20]);
    }

    function scratchAt(clientX, clientY) {
      if (scratchRevealed) return;
      const r = scratchCanvas.getBoundingClientRect();
      const x = clientX - r.left;
      const y = clientY - r.top;

      sctx.save();
      sctx.globalCompositeOperation = "destination-out";
      sctx.beginPath();
      sctx.arc(x, y, 22, 0, Math.PI * 2);
      sctx.fill();
      sctx.restore();

      const now = Date.now();
      if (now - lastTick > 110) {
        lastTick = now;
        audio.playScratchTick();
        try {
          const img = sctx.getImageData(0, 0, scratchCanvas.width, scratchCanvas.height);
          if (IX.calcScratchRatio(img.data, 12) >= 0.45) {
            revealVoucher();
          }
        } catch {}
      }
    }

    scratchCanvas.addEventListener("pointerdown", (e) => {
      scratching = true;
      try { scratchCanvas.setPointerCapture(e.pointerId); } catch {}
      scratchAt(e.clientX, e.clientY);
    });
    scratchCanvas.addEventListener("pointermove", (e) => {
      if (!scratching) return;
      scratchAt(e.clientX, e.clientY);
    });
    scratchCanvas.addEventListener("pointerup", () => { scratching = false; });
    scratchCanvas.addEventListener("pointercancel", () => { scratching = false; });
    scratchCanvas.addEventListener("contextmenu", (e) => e.preventDefault());

    revealVoucherBtn.addEventListener("click", revealVoucher);
  }

  // Selectable coupon options revealed after scratching
  const couponListEl = $("couponList");
  const couponPickedStatusEl = $("couponPickedStatus");
  if (couponListEl) {
    couponListEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".coupon-option");
      if (!btn) return;
      const coupons = Array.isArray(CONFIG.catGame?.coupons) ? CONFIG.catGame.coupons : [];
      const idx = Number(btn.dataset.index);
      const chosen = coupons[idx];
      if (!chosen) return;

      couponListEl.querySelectorAll(".coupon-option").forEach((el) => {
        const active = el === btn;
        el.classList.toggle("is-selected", active);
        el.setAttribute("aria-pressed", String(active));
        const badge = el.querySelector(".coupon-badge");
        if (badge) badge.textContent = active ? "Dipilih ✓" : "Pilih";
      });

      if (couponPickedStatusEl) {
        couponPickedStatusEl.textContent = `Kupon pilihan u: ${chosen.title} — screenshot & kirim ke w ya! 📸`;
      }
      audio.playPop(780);
      spawnBurst({ originX: 0.5, originY: 0.6, count: 28, power: 0.72 });
      navigator.vibrate?.(12);
    });
  }

  // ---------- 6. Scrapbook 2x3 Photo Collage & Lightbox ----------
  const photos = Array.isArray(CONFIG.photos) ? CONFIG.photos : [];
  const scrapbookGrid = $("scrapbookGrid");

  const cardPresets = [
    {
      tilt: "-2.6deg",
      tapeRot: "-4deg",
      tapeClass: "tape-pink",
      stickers: [
        { cls: "card-sticker--rays-l", html: "彡" },
        {
          cls: "card-sticker--cat-bl",
          html: `<svg viewBox="0 0 64 56" width="32" height="28"><path d="M12 28 L9 8 L25 18 H39 L55 8 L52 28 C55 44 45 52 32 52 C19 52 9 44 12 28 Z" fill="#FFFDF8" stroke="#5A392E" stroke-width="3.6" stroke-linejoin="round"/><path d="M15 21 L13 13 L21 18 Z" fill="#F4A7A6"/><path d="M49 21 L51 13 L43 18 Z" fill="#F4A7A6"/><circle cx="24" cy="31" r="2.8" fill="#462B25"/><circle cx="40" cy="31" r="2.8" fill="#462B25"/><ellipse cx="17" cy="36" rx="4" ry="2.2" fill="#F29E9A" opacity="0.65"/><ellipse cx="47" cy="36" rx="4" ry="2.2" fill="#F29E9A" opacity="0.65"/><path d="M29 35 L35 35 L32 38.5 Z" fill="#E57A76"/></svg>`,
        },
      ],
    },
    {
      tilt: "2.1deg",
      tapeRot: "2deg",
      tapeClass: "tape-yellow",
      stickers: [{ cls: "card-sticker--heart-r", html: "💗" }],
    },
    {
      tilt: "-1.9deg",
      tapeRot: "-2deg",
      tapeClass: "tape-pink",
      stickers: [
        { cls: "card-sticker--star-tl", html: "⭐" },
        { cls: "card-sticker--star-br", html: "✨" },
      ],
    },
    {
      tilt: "2.0deg",
      tapeRot: "-1deg",
      tapeClass: "tape-cream",
      stickers: [{ cls: "card-sticker--sparkles-r", html: "✦" }],
    },
    {
      tilt: "-2.3deg",
      tapeRot: "-3deg",
      tapeClass: "tape-yellow",
      stickers: [{ cls: "card-sticker--hearts-l", html: "💕" }],
    },
    {
      tilt: "1.9deg",
      tapeRot: "3deg",
      tapeClass: "tape-pink",
      stickers: [{ cls: "card-sticker--star-r", html: "⭐" }],
    },
  ];

  function buildGallery() {
    if (!scrapbookGrid) return;
    scrapbookGrid.innerHTML = "";

    photos.forEach((photo, idx) => {
      const preset = cardPresets[idx % cardPresets.length];

      const item = document.createElement("div");
      item.className = `polaroid-item ${preset.tapeClass}`;
      item.setAttribute("role", "listitem");

      const card = document.createElement("button");
      card.type = "button";
      card.className = "polaroid-card";
      card.style.setProperty("--tilt", preset.tilt);
      card.style.setProperty("--tape-rot", preset.tapeRot);
      card.setAttribute("aria-label", `Perbesar foto ${idx + 1}: ${photo.caption || ""}`);
      card.innerHTML = `
        <div class="polaroid-frame">
          <img loading="lazy" decoding="async" />
        </div>
        <p class="polaroid-caption"></p>
      `;

      const frame = card.querySelector(".polaroid-frame");
      const img = card.querySelector("img");
      img.src = photo.src;
      img.alt = photo.alt || photo.caption || `Foto ${idx + 1}`;
      if (photo.objectPosition) img.style.setProperty("--pos", photo.objectPosition);
      if (photo.frameScale) img.style.setProperty("--img-scale", String(photo.frameScale));
      if (photo.frameOrigin) img.style.setProperty("--img-origin", photo.frameOrigin);
      img.addEventListener("error", () => {
        if (frame.classList.contains("is-missing")) return;
        frame.classList.add("is-missing");
        const note = document.createElement("div");
        note.className = "polaroid-missing-note";
        const fileName = (photo.src || `foto-${idx + 1}.jpg`).replace(/^\.\//, "");
        note.innerHTML = `<span>Foto ${String(idx + 1).padStart(2, "0")}</span><code>${fileName}</code>`;
        frame.appendChild(note);
      });
      card.querySelector(".polaroid-caption").textContent = photo.caption || "";

      card.addEventListener("click", () => {
        if (!frame.classList.contains("is-missing")) openLightbox(idx);
      });

      item.appendChild(card);

      // Decorative stickers outside photo frame (never overlap photo content)
      preset.stickers.forEach((st) => {
        const el = document.createElement("span");
        el.className = `card-sticker ${st.cls}`;
        el.setAttribute("aria-hidden", "true");
        el.innerHTML = st.html;
        item.appendChild(el);
      });

      scrapbookGrid.appendChild(item);
    });
  }

  // Lightbox
  const lightbox = $("lightbox");
  const lightboxMedia = $("lightboxMedia");
  const lightboxImg = $("lightboxImg");
  const lightboxCaption = $("lightboxCaption");
  const lightboxCounter = $("lightboxCounter");
  let lightboxIndex = 0;
  let touchStartX = null;

  function renderLightbox() {
    const p = photos[lightboxIndex];
    if (!p) return;
    lightboxImg.src = p.src;
    lightboxImg.alt = p.alt || p.caption || "";
    if (lightboxMedia) {
      if (p.lightboxRatio) {
        lightboxMedia.classList.add("has-crop");
        lightboxMedia.style.aspectRatio = p.lightboxRatio;
        lightboxImg.style.objectPosition = p.objectPosition || "50% 50%";
      } else {
        lightboxMedia.classList.remove("has-crop");
        lightboxMedia.style.aspectRatio = "";
        lightboxImg.style.objectPosition = "";
      }
    }
    lightboxCaption.textContent = p.caption || "";
    lightboxCounter.textContent = `${lightboxIndex + 1} / ${photos.length}`;
  }

  function openLightbox(idx) {
    lightboxIndex = idx;
    renderLightbox();
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    $("lightboxClose").focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = boxState.opened ? "" : "hidden";
  }

  function stepLightbox(delta) {
    if (!photos.length) return;
    lightboxIndex = (lightboxIndex + delta + photos.length) % photos.length;
    renderLightbox();
  }

  $("lightboxClose").addEventListener("click", closeLightbox);
  $("lightboxBackdrop").addEventListener("click", closeLightbox);
  $("lightboxPrev").addEventListener("click", () => stepLightbox(-1));
  $("lightboxNext").addEventListener("click", () => stepLightbox(1));

  lightbox.addEventListener("touchstart", (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
  lightbox.addEventListener("touchend", (e) => {
    if (touchStartX == null) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    touchStartX = null;
    if (Math.abs(dx) > 48) stepLightbox(dx < 0 ? 1 : -1);
  }, { passive: true });

  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });

  // ---------- 7. Interactive Kucing Pos Letter (Seal + Staged Reveal) ----------
  const mailCard = $("mailCard");
  let letterOpening = false;

  function openLetter() {
    if (letterOpening || mailCard.classList.contains("is-open")) return;
    letterOpening = true;
    mailCard.classList.add("is-sealing");
    audio.playPop(720);
    navigator.vibrate?.(14);

    window.setTimeout(() => {
      mailCard.classList.remove("is-sealing");
      mailCard.classList.add("is-open");
      spawnBurst({ originX: 0.5, originY: 0.55, count: 40, power: 0.8 });

      const lines = [...mailCard.querySelectorAll(".letter-line")];
      lines.forEach((line, idx) => {
        window.setTimeout(() => line.classList.add("is-shown"), prefersReduced ? 0 : idx * 210 + 120);
      });
      letterOpening = false;
    }, prefersReduced ? 0 : 260);
  }

  $("openLetterBtn").addEventListener("click", openLetter);
  $("mailSealBtn").addEventListener("click", openLetter);

  // ---------- 8. Cat-Eared Cake 23 (Hold-to-Blow Meter + Tap-Each Candle) ----------
  const cakeCard = $("cakeCard");
  const blowBtn = $("blowBtn");
  const blowBtnText = $("blowBtnText");
  const blowMeterFill = $("blowMeterFill");
  const blowStatusText = $("blowStatusText");
  const wishReveal = $("wishReveal");
  const candles = [...document.querySelectorAll(".candle")];

  let allCandlesOut = false;
  let blowMeter = 0;
  let isHoldingBlow = false;
  let holdStartedAt = 0;
  let blowRafId = null;
  let lastBlowTs = 0;

  function renderBlowMeter() {
    const pct = Math.round(blowMeter * 100);
    blowMeterFill.style.width = `${pct}%`;
    blowStatusText.textContent = `${pct}%`;
  }

  function finishCakeCelebration() {
    if (allCandlesOut) return;
    allCandlesOut = true;
    isHoldingBlow = false;
    cakeCard.classList.remove("is-blowing");
    cakeCard.classList.add("is-blown", "is-celebrating");
    wishReveal.classList.add("is-open");
    blowMeter = 1;
    renderBlowMeter();
    blowBtnText.textContent = CONFIG.cake?.replayText || "Nyalain Lagi";
    audio.playWishChime();
    spawnBurst({ originX: 0.35, originY: 0.5, count: 55, power: 1.05 });
    window.setTimeout(() => spawnBurst({ originX: 0.65, originY: 0.48, count: 55, power: 1.05 }), 180);
    navigator.vibrate?.([22, 35, 28]);
  }

  function puffCandle(candleEl) {
    if (!candleEl || candleEl.classList.contains("is-out")) return;
    candleEl.classList.add("is-out");
    audio.playCandlePuff();
    navigator.vibrate?.(12);
    const remaining = candles.filter((c) => !c.classList.contains("is-out"));
    if (remaining.length === 0) {
      window.setTimeout(finishCakeCelebration, 260);
    }
  }

  function blowAllRemaining() {
    const lit = candles.filter((c) => !c.classList.contains("is-out"));
    if (!lit.length) {
      finishCakeCelebration();
      return;
    }
    lit.forEach((c, idx) => {
      window.setTimeout(() => puffCandle(c), idx * 140);
    });
  }

  function relightCandles() {
    allCandlesOut = false;
    blowMeter = 0;
    isHoldingBlow = false;
    renderBlowMeter();
    cakeCard.classList.remove("is-blown", "is-blowing", "is-celebrating");
    wishReveal.classList.remove("is-open");
    candles.forEach((c) => c.classList.remove("is-out"));
    blowBtnText.textContent = CONFIG.cake?.buttonText || "Tahan buat Tiup";
  }

  function stepBlowLoop(ts) {
    if (!lastBlowTs) lastBlowTs = ts;
    const dt = Math.min(80, ts - lastBlowTs);
    lastBlowTs = ts;

    blowMeter = IX.advanceBlowMeter(blowMeter, dt, isHoldingBlow, 1050, 750);
    renderBlowMeter();

    if (isHoldingBlow && blowMeter >= 1) {
      isHoldingBlow = false;
      cakeCard.classList.remove("is-blowing");
      blowAllRemaining();
      blowRafId = null;
      lastBlowTs = 0;
      return;
    }

    if (isHoldingBlow || blowMeter > 0) {
      blowRafId = window.requestAnimationFrame(stepBlowLoop);
    } else {
      blowRafId = null;
      lastBlowTs = 0;
    }
  }

  function startHoldBlow(e) {
    if (allCandlesOut) return;
    isHoldingBlow = true;
    holdStartedAt = Date.now();
    cakeCard.classList.add("is-blowing");
    try { blowBtn.setPointerCapture(e.pointerId); } catch {}
    if (!blowRafId) {
      lastBlowTs = 0;
      blowRafId = window.requestAnimationFrame(stepBlowLoop);
    }
  }

  function stopHoldBlow(allowShortTap = true) {
    if (!isHoldingBlow) return;
    const heldMs = Date.now() - holdStartedAt;
    isHoldingBlow = false;
    cakeCard.classList.remove("is-blowing");

    // Short tap fallback puffs the next lit candle
    if (allowShortTap && heldMs < 240 && !allCandlesOut) {
      const nextLit = candles.find((c) => !c.classList.contains("is-out"));
      puffCandle(nextLit);
    }
  }

  blowBtn.addEventListener("pointerdown", (e) => {
    if (allCandlesOut) return;
    startHoldBlow(e);
  });
  blowBtn.addEventListener("pointerup", () => stopHoldBlow(true));
  blowBtn.addEventListener("pointercancel", () => stopHoldBlow(false));
  blowBtn.addEventListener("pointerleave", () => stopHoldBlow(false));
  blowBtn.addEventListener("contextmenu", (e) => e.preventDefault());
  blowBtn.addEventListener("click", (e) => {
    // Handle relight on click, plus keyboard Enter/Space click when not from pointerdown
    if (allCandlesOut) {
      relightCandles();
    } else if (e.detail === 0) {
      blowAllRemaining();
    }
  });

  // Tap or keyboard-activate individual candles directly
  candles.forEach((c) => {
    c.addEventListener("click", (e) => {
      e.stopPropagation();
      puffCandle(c);
    });
    c.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        puffCandle(c);
      }
    });
  });

  // ---------- Scroll Reveal ----------
  function initScrollReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || prefersReduced) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -28px 0px" }
    );
    els.forEach((el) => observer.observe(el));
  }

  // ---------- Init ----------
  populateContent();
  renderBoxProgress();
  syncMoodStage();
  buildGallery();
  initDoodles();
  initScrollReveal();
  window.addEventListener("resize", resizeCanvas, { passive: true });
})();
