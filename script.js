(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ===== 0. 第1幕（上品な和風年賀状）→ 第2幕 転換制御 =====
  const wafuIntro = document.getElementById("wafu-intro");
  const openNengajoBtn = document.getElementById("open-nengajo-btn");
  const slopTransition = document.getElementById("slop-transition");
  const transStatus = document.getElementById("trans-status");
  const transFill = document.getElementById("trans-fill");
  const replayIntroBtn = document.getElementById("replay-intro-btn");
  let isSlopRevealed = false;
  let observersReady = false;

  // ===== 1. パーティクル・紙吹雪・絵文字Canvas =====
  const canvas = document.getElementById("slop-canvas");
  const ctx = canvas.getContext("2d");
  let W = (canvas.width = window.innerWidth);
  let H = (canvas.height = window.innerHeight);

  window.addEventListener("resize", () => {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  });

  const SLOP_EMOJIS = ["✨", "🚀", "🐑", "🌸", "🌅", "🎍", "💎", "🎉", "🌟", "🍱", "✳"];
  const COLORS = ["#c084fc", "#38bdf8", "#d97757", "#10a37f", "#4d6bfe", "#fbbf24"];

  const particles = [];
  const ambientSakura = [];

  function initAmbient(count = 22) {
    ambientSakura.length = 0;
    if (reduceMotion) return;
    for (let i = 0; i < count; i++) {
      ambientSakura.push({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.3) * 0.9,
        vy: 0.5 + Math.random() * 1.1,
        size: 12 + Math.random() * 14,
        emoji: Math.random() > 0.35 ? "🌸" : SLOP_EMOJIS[Math.floor(Math.random() * SLOP_EMOJIS.length)],
        alpha: 0.22 + Math.random() * 0.4,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.03,
      });
    }
  }
  initAmbient(22);

  function spawnBurst(x, y, count = 42) {
    if (reduceMotion) return;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.5 + Math.random() * 9.5;
      const isEmoji = Math.random() < 0.28;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.5,
        gravity: 0.14 + Math.random() * 0.08,
        drag: 0.985,
        size: isEmoji ? 16 + Math.random() * 14 : 4 + Math.random() * 6,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        emoji: isEmoji ? SLOP_EMOJIS[Math.floor(Math.random() * SLOP_EMOJIS.length)] : null,
        alpha: 1,
        decay: 0.011 + Math.random() * 0.012,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.18,
      });
    }
  }

  function launchFireworksSalvo(count = 5) {
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        const rx = W * (0.15 + Math.random() * 0.7);
        const ry = H * (0.15 + Math.random() * 0.45);
        spawnBurst(rx, ry, 50);
      }, i * 240);
    }
  }

  function animateCanvas() {
    ctx.clearRect(0, 0, W, H);

    if (isSlopRevealed) {
      for (const s of ambientSakura) {
        s.x += s.vx;
        s.y += s.vy;
        s.rot += s.vrot;
        if (s.y > H + 30) {
          s.y = -30;
          s.x = Math.random() * W;
        }
        if (s.x > W + 30) s.x = -30;
        if (s.x < -30) s.x = W + 30;

        ctx.save();
        ctx.globalAlpha = s.alpha;
        ctx.translate(s.x, s.y);
        ctx.rotate(s.rot);
        ctx.font = `${s.size}px sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(s.emoji, 0, 0);
        ctx.restore();
      }
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.vx *= p.drag;
      p.vy = p.vy * p.drag + p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vrot;
      p.alpha -= p.decay;

      if (p.alpha <= 0) {
        particles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      if (p.emoji) {
        ctx.font = `${p.size}px sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(p.emoji, 0, 0);
      } else {
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 10;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
      }
      ctx.restore();
    }

    requestAnimationFrame(animateCanvas);
  }
  animateCanvas();

  // ===== 2. トースト通知（自動のみ） =====
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!isSlopRevealed) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2800);
  }

  // ===== 3. ✳ 考え中の動詞ローテーション =====
  const THINKING_VERBS = [
    "羊を数えています…",
    "お餅をこねています…",
    "縁起を担いでいます…",
    "初日の出を待っています…",
    "おみくじを引いています…",
    "お雑煮を温めています…",
    "門松を立てています…",
    "めでたさを最適化中…",
  ];
  const thinkingVerbEl = document.getElementById("thinking-verb");
  let verbIndex = 0;
  setInterval(() => {
    if (!isSlopRevealed || !thinkingVerbEl) return;
    verbIndex = (verbIndex + 1) % THINKING_VERBS.length;
    thinkingVerbEl.textContent = THINKING_VERBS[verbIndex];
  }, 1900);

  // ===== 4. 自動で喋るチャット風ウィジェット =====
  const CHAT_LINES = [
    "🐑 あけおめ！",
    "✨ 今年もよろしく！",
    "🍡 お餅は何個いく？",
    "📈 運気、上がってます",
    "🍻 また遊ぼうね",
    "✳ 余白も大事。",
  ];
  const chatBubble = document.getElementById("chat-bubble");
  let chatIndex = 0;
  function cycleChat() {
    if (!isSlopRevealed || !chatBubble) return;
    chatBubble.textContent = CHAT_LINES[chatIndex % CHAT_LINES.length];
    chatIndex++;
    chatBubble.classList.add("show");
    setTimeout(() => chatBubble.classList.remove("show"), 3400);
  }
  setInterval(cycleChat, 6500);

  // ===== 5. スクロールリビール＆各種自動アニメ =====
  function formatNumber(n, decimals, sep) {
    const fixed = n.toFixed(decimals);
    if (!sep) return fixed;
    const [i, d] = fixed.split(".");
    const withSep = i.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return d ? `${withSep}.${d}` : withSep;
  }

  function runCountUp(el) {
    if (el.dataset.counted) return;
    el.dataset.counted = "1";
    const to = parseFloat(el.dataset.to || "0");
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const sep = el.dataset.sep === "1";
    if (reduceMotion) {
      el.textContent = formatNumber(to, decimals, sep);
      return;
    }
    const duration = 1600;
    const start = performance.now();
    function step(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = formatNumber(to * eased, decimals, sep);
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function typeThinkLog(card) {
    const lines = card.querySelectorAll(".think-line");
    let li = 0;
    function typeLine() {
      if (li >= lines.length) return;
      const line = lines[li];
      const text = line.dataset.text || "";
      line.classList.add("typing");
      let ci = 0;
      const timer = setInterval(() => {
        ci++;
        line.textContent = text.slice(0, ci);
        if (ci >= text.length) {
          clearInterval(timer);
          line.classList.remove("typing");
          li++;
          setTimeout(typeLine, 260);
        }
      }, reduceMotion ? 1 : 38);
    }
    typeLine();
  }

  function checkTodos(card) {
    card.querySelectorAll(".todo-list li").forEach((li, i) => {
      setTimeout(() => li.classList.add("checked"), 500 + i * 520);
    });
  }

  function playAnim(el) {
    if (el.dataset.played) return;
    el.dataset.played = "1";
    el.classList.add("played");
    const kind = el.dataset.anim;
    if (kind === "think") typeThinkLog(el);
    if (kind === "todo") checkTodos(el);
  }

  const TOAST_AT = {
    osechi: "🍱 気持ちだけおせちが届きました",
    finale: "🎊 2027年もよろしくね！",
  };

  function setupObservers() {
    if (observersReady) return;
    observersReady = true;

    // 同じ親の中で順番に遅延を付ける
    const groups = new Map();
    document.querySelectorAll("[data-reveal]").forEach((el) => {
      const parent = el.parentElement;
      const idx = groups.get(parent) || 0;
      el.style.setProperty("--d", `${Math.min(idx, 6) * 0.08}s`);
      groups.set(parent, idx + 1);
    });

    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target;
          el.classList.add("in");
          el.querySelectorAll(".count-up").forEach((c) => setTimeout(() => runCountUp(c), 250));
          if (el.dataset.anim) setTimeout(() => playAnim(el), 300);
          revealObserver.unobserve(el);
        }
      },
      { threshold: 0.18, rootMargin: "0px 0px -6% 0px" }
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => revealObserver.observe(el));

    const firedSections = new Set();
    const autoFireworkObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const key = entry.target.dataset.autoFirework;
          if (entry.isIntersecting && key && !firedSections.has(key)) {
            firedSections.add(key);
            launchFireworksSalvo(key === "finale" ? 7 : 2);
            if (TOAST_AT[key]) showToast(TOAST_AT[key]);
          }
        }
      },
      { threshold: 0.35 }
    );
    document.querySelectorAll("[data-auto-firework]").forEach((el) => autoFireworkObserver.observe(el));
  }

  // ===== 6. 第1幕 → 第2幕 転換 =====
  let isRevealing = false;
  function revealSlopExperience() {
    if (isSlopRevealed || isRevealing) return;
    isRevealing = true;

    wafuIntro.classList.add("glitching");

    setTimeout(() => {
      slopTransition.classList.remove("hidden");
      transFill.style.width = "45%";
      transStatus.textContent = "デザインを2027年仕様へ最適化中…";
    }, 280);

    setTimeout(() => {
      transFill.style.width = "100%";
      transStatus.textContent = "✨ HAPPY NEW YEAR 2027!";
    }, 760);

    setTimeout(() => {
      isSlopRevealed = true;
      isRevealing = false;
      wafuIntro.classList.remove("glitching");
      wafuIntro.classList.add("hidden");
      slopTransition.classList.add("hidden");
      document.body.classList.remove("intro-active");
      window.scrollTo({ top: 0, behavior: "instant" });
      document.title = "✨ あけましておめでとう！2027 🐑";
      setupObservers();
      launchFireworksSalvo(5);
      updateScrollFx();
      setTimeout(cycleChat, 2600);
    }, 1050);
  }

  if (openNengajoBtn) {
    openNengajoBtn.addEventListener("click", revealSlopExperience);
  }

  if (replayIntroBtn) {
    replayIntroBtn.addEventListener("click", () => {
      isSlopRevealed = false;
      transFill.style.width = "0%";
      toastEl.classList.remove("show");
      if (chatBubble) chatBubble.classList.remove("show");
      wafuIntro.classList.remove("hidden", "glitching");
      document.body.classList.add("intro-active");
      document.body.classList.remove("slop-200");
      document.title = "謹賀新年 2027｜新年のご挨拶";
      window.scrollTo({ top: 0, behavior: "instant" });
    });
  }

  // ===== 7. カウントダウン → 年明け後は稼働時間 =====
  const targetTime = new Date("2027-01-01T00:00:00+09:00").getTime();
  const cdDays = document.getElementById("cd-days");
  const cdHours = document.getElementById("cd-hours");
  const cdMins = document.getElementById("cd-mins");
  const cdSecs = document.getElementById("cd-secs");
  const statusText = document.getElementById("countdown-status-text");
  const modeLabel = document.getElementById("countdown-mode-label");
  const celebrationBanner = document.getElementById("celebration-banner");
  let hasCelebratedNewYear = false;

  const pad = (n) => String(Math.max(0, Math.floor(n))).padStart(2, "0");

  function setClock(ms) {
    cdDays.textContent = pad(ms / 86400000);
    cdHours.textContent = pad((ms / 3600000) % 24);
    cdMins.textContent = pad((ms / 60000) % 60);
    cdSecs.textContent = pad((ms / 1000) % 60);
  }

  function updateCountdown() {
    const diff = targetTime - Date.now();
    if (diff <= 0) {
      setClock(-diff);
      modeLabel.textContent = "UPTIME // 2027";
      statusText.textContent = "● LIVE since 01-01 00:00";
      celebrationBanner.classList.remove("hidden");
      if (!hasCelebratedNewYear && isSlopRevealed) {
        hasCelebratedNewYear = true;
        if (-diff < 10 * 60 * 1000) {
          launchFireworksSalvo(8);
          showToast("🎊 あけましておめでとう！2027！🐑✨");
        }
      }
      return;
    }
    setClock(diff);
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // ===== 8. スクロール連動：進捗バー・SLOPメーター・ロードマップ =====
  const scrollMeter = document.getElementById("scroll-slop-meter");
  const statusSlop = document.getElementById("status-slop");
  const progressFill = document.getElementById("scroll-progress-fill");
  const roadmapFill = document.getElementById("roadmap-fill");
  const roadmapSection = document.querySelector('[data-anim="roadmap"]');
  let lastTier = 0;
  let ticking = false;
  const tierToasts = new Set();

  function updateScrollFx() {
    ticking = false;
    if (!isSlopRevealed) return;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    const pct = Math.round(100 + ratio * 899);
    const label = pct >= 990 ? "999%" : `${pct}%`;
    if (scrollMeter) scrollMeter.textContent = label;
    if (statusSlop) statusSlop.textContent = label;
    if (progressFill) progressFill.style.width = `${ratio * 100}%`;

    if (roadmapSection && roadmapFill) {
      const r = roadmapSection.getBoundingClientRect();
      const local = (window.innerHeight * 0.85 - r.top) / (r.height * 0.9);
      roadmapFill.style.width = `${Math.min(1, Math.max(0, local)) * 100}%`;
    }

    if (ratio > 0.5) {
      document.body.classList.add("slop-200");
      if (lastTier !== 1) {
        lastTier = 1;
        initAmbient(44);
        if (!tierToasts.has(1)) {
          tierToasts.add(1);
          showToast("⚡ SLOP濃度が 500% を超えました");
        }
      }
    } else {
      document.body.classList.remove("slop-200");
      if (lastTier !== 0) {
        lastTier = 0;
        initAmbient(22);
      }
    }
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateScrollFx);
      }
    },
    { passive: true }
  );
})();
