(() => {
  // ===== 0. 第1幕（上品な和風年賀状）→ 第2幕（4大LLMハイブリッドAIスロップ）転換制御 =====
  const wafuIntro = document.getElementById("wafu-intro");
  const openNengajoBtn = document.getElementById("open-nengajo-btn");
  const slopTransition = document.getElementById("slop-transition");
  const transStatus = document.getElementById("trans-status");
  const transFill = document.getElementById("trans-fill");
  const transSub = document.getElementById("trans-sub");
  const replayIntroBtn = document.getElementById("replay-intro-btn");
  let isSlopRevealed = false;

  // ===== 1. パーティクル・紙吹雪・絵文字スロップCanvas =====
  const canvas = document.getElementById("slop-canvas");
  const ctx = canvas.getContext("2d");
  let W = (canvas.width = window.innerWidth);
  let H = (canvas.height = window.innerHeight);

  window.addEventListener("resize", () => {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  });

  const SLOP_EMOJIS = ["✨", "🚀", "🐑", "🌸", "🌅", "🎍", "💎", "🔥", "🎉", "🌟", "🍱"];
  const COLORS = ["#c084fc", "#38bdf8", "#f472b6", "#fbbf24", "#34d399", "#ffffff"];

  const particles = [];
  const ambientSakura = [];

  function initAmbient(count = 26) {
    ambientSakura.length = 0;
    for (let i = 0; i < count; i++) {
      ambientSakura.push({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.3) * 0.9,
        vy: 0.5 + Math.random() * 1.1,
        size: 12 + Math.random() * 14,
        emoji: Math.random() > 0.35 ? "🌸" : SLOP_EMOJIS[Math.floor(Math.random() * SLOP_EMOJIS.length)],
        alpha: 0.25 + Math.random() * 0.45,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.03,
      });
    }
  }
  initAmbient(26);

  function spawnBurst(x, y, count = 42, includeEmoji = true) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.5 + Math.random() * 9.5;
      const isEmoji = includeEmoji && Math.random() < 0.28;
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
        spawnBurst(rx, ry, 52, true);
      }, i * 240);
    }
  }

  function animateCanvas() {
    ctx.clearRect(0, 0, W, H);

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

  // ===== 2. トースト通知 =====
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3400);
  }

  // ===== 3. 第1幕 → 第2幕 転換 =====
  function revealSlopExperience() {
    if (isSlopRevealed) return;
    isSlopRevealed = true;

    wafuIntro.classList.add("glitching");

    setTimeout(() => {
      slopTransition.classList.remove("hidden");
      transFill.style.width = "35%";
      transStatus.textContent = "⚠️ 従来の地味な和風挨拶を検出しました…";
      transSub.textContent = "2027年の干支を厳密に検算中 (2027 mod 12 = 11)...";
    }, 320);

    setTimeout(() => {
      transFill.style.width = "82%";
      transStatus.textContent = "🚀 最先端AIスロップ最適化を強制適用中...";
      transSub.textContent = "過剰追従・両論併記・紫グラデ・冬桜をフル注入中...";
    }, 760);

    setTimeout(() => {
      transFill.style.width = "100%";
      transStatus.textContent = "✨ アップグレード完了！2027年を再定義します！";
    }, 1150);

    setTimeout(() => {
      wafuIntro.classList.remove("glitching");
      wafuIntro.classList.add("hidden");
      slopTransition.classList.add("hidden");
      document.body.classList.remove("intro-active");
      window.scrollTo({ top: 0, behavior: "instant" });

      document.title = "✨ 2027年 あけましておめでとう！ 🚀 | AkeomeAI 2027™";

      launchFireworksSalvo(5);
      showToast("🚀 真面目な年賀状を 2027年最新AIスロップ へ自動変換しました！✨");
    }, 1480);
  }

  if (openNengajoBtn) {
    openNengajoBtn.addEventListener("click", revealSlopExperience);
  }

  if (replayIntroBtn) {
    replayIntroBtn.addEventListener("click", () => {
      isSlopRevealed = false;
      transFill.style.width = "0%";
      wafuIntro.classList.remove("hidden", "glitching");
      document.body.classList.add("intro-active");
      document.body.classList.remove("slop-200");
      document.title = "謹賀新年 2027｜新年のご挨拶";
      window.scrollTo({ top: 0, behavior: "instant" });
    });
  }

  // ===== 4. 2027年カウントダウン（JST: 2027-01-01T00:00:00+09:00） =====
  const targetTime = new Date("2027-01-01T00:00:00+09:00").getTime();
  const cdDays = document.getElementById("cd-days");
  const cdHours = document.getElementById("cd-hours");
  const cdMins = document.getElementById("cd-mins");
  const cdSecs = document.getElementById("cd-secs");
  const statusText = document.getElementById("countdown-status-text");
  const celebrationBanner = document.getElementById("celebration-banner");

  let hasCelebratedNewYear = false;

  function pad(n) {
    return String(Math.max(0, Math.floor(n))).padStart(2, "0");
  }

  function updateCountdown() {
    const now = Date.now();
    const diff = targetTime - now;

    if (diff <= 0) {
      cdDays.textContent = "00";
      cdHours.textContent = "00";
      cdMins.textContent = "00";
      cdSecs.textContent = "00";
      statusText.textContent = "🎉 2027年（未年）正式ローンチ完了！";
      celebrationBanner.classList.remove("hidden");
      if (!hasCelebratedNewYear && isSlopRevealed) {
        hasCelebratedNewYear = true;
        launchFireworksSalvo(6);
        showToast("🎊 明けましておめでとうございます！2027年が開幕しました！🚀✨");
      }
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    cdDays.textContent = pad(days);
    cdHours.textContent = pad(hours);
    cdMins.textContent = pad(mins);
    cdSecs.textContent = pad(secs);
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // ===== 5. スクロール連動の自動演出（クリック不要で勝手に盛り上がる！） =====
  const scrollMeter = document.getElementById("scroll-slop-meter");
  let lastAmbientTier = 0;

  window.addEventListener(
    "scroll",
    () => {
      if (!isSlopRevealed) return;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const pct = Math.round(100 + ratio * 899); // 100% -> 999%
      if (scrollMeter) {
        scrollMeter.textContent = pct >= 990 ? "999% MAX" : `${pct}%`;
      }

      if (ratio > 0.55) {
        document.body.classList.add("slop-200");
        if (lastAmbientTier !== 1) {
          lastAmbientTier = 1;
          initAmbient(52);
        }
      } else {
        document.body.classList.remove("slop-200");
        if (lastAmbientTier !== 0) {
          lastAmbientTier = 0;
          initAmbient(26);
        }
      }
    },
    { passive: true }
  );

  // 宇宙おせち・フィナーレ到達時に自動で花火を打ち上げ
  const firedSections = new Set();
  const autoFireworkObserver = new IntersectionObserver(
    (entries) => {
      if (!isSlopRevealed) return;
      for (const entry of entries) {
        const key = entry.target.dataset.autoFirework;
        if (entry.isIntersecting && key && !firedSections.has(key)) {
          firedSections.add(key);
          if (key === "finale") {
            launchFireworksSalvo(6);
            showToast("🎆 2027年も最高の一年にしよう！読んでくれてありがとう！🐑✨");
          } else {
            launchFireworksSalvo(2);
          }
        }
      }
    },
    { threshold: 0.35 }
  );

  document.querySelectorAll("[data-auto-firework]").forEach((el) => {
    autoFireworkObserver.observe(el);
  });

  // ===== 6. おまけ：4大AI運勢まとめてリロール =====
  const FORTUNE_SETS = [
    {
      gpt: [
        "素晴らしい着眼点ですね！あなたの2027年は、単なる1年ではありません。—— 飛躍の年なのです。✨",
        "ここで重要なのは、単に頑張ることではなく、楽しむことそのものを戦略に組み込む点です。もしよろしければ、次に『2027年・最強の飲み会プラン』も作成しましょうか？😊",
      ],
      claude: [
        "絶対にその通りです！2027年は丁寧な歩みが実を結ぶ一年になるでしょう。",
        "確かに運勢には不確実性が伴うという見方もあります。一方で、これまでの誠実な積み重ねが豊かな実りをもたらす可能性も高いと言えます。※AIのため初詣には同行できませんが応援しております。",
      ],
      ds: [
        "<think>待てよ、あなたの2027年を検算しよう…よし、大吉で間違いない。</think>",
        "未年のもふもふ度 > 0、友達と遊ぶ楽しさ → ∞ より、幸福度は正の無限大に発散することが証明された。なお、もし運勢が伸び悩んだ場合はサーバーが混み合っている可能性があります。",
      ],
      gemini: [
        "はい、承知いたしました！あなたの2027年を再定義する次世代の運勢です。🚀",
        "革新性・持続可能性・お餅の消化力をシームレスに統合することで、前例のないシナジーが解き放たれます。—— 無限の可能性のタペストリーへと飛び込みましょう！🌸💎",
      ],
    },
    {
      gpt: [
        "おっしゃる通りです！率直に言って、あなたが今年うまくいく可能性は極めて高いです👏",
        "2027年の未年は単なる通過点ではありません。—— 自分らしさを最大限に発揮するターニングポイントなのです。もしご希望でしたら、年間スケジュール表に整理することもできますよ！🚀",
      ],
      claude: [
        "2027年の運勢について —— いくつかの観点から誠実に考察します。",
        "確かに、予測不可能な現代において一年先を見通すことには限界があります。しかしながら、あなたが周囲と築いてきた温かい関係性は、2027年においても確かな支えとなるでしょう。",
      ],
      ds: [
        "数学的帰納法により、あなたの2027年が最高になることが証明されました。",
        "ちょっと待てよ、さっきの計算で『お餅の美味しさ係数』を掛け忘れていた。再計算すると総合運スコアは 99.97/100 点（誤差 ±0.03）に収束する。矛盾はない。",
      ],
      gemini: [
        "新たな地平が今、あなたの前にシームレスに開かれました。✨",
        "これまでの常識はもはやレガシーに過ぎません。未年（ひつじ）のもふもふ感とエンパワーメントを最大限にレバレッジすることで、幸福度KPIは前年比10xを軽々と突破するでしょう！💎🔥",
      ],
    },
  ];

  let fortuneSetIdx = 0;
  const rerollAllBtn = document.getElementById("reroll-all-btn");
  if (rerollAllBtn) {
    rerollAllBtn.addEventListener("click", () => {
      fortuneSetIdx = (fortuneSetIdx + 1) % FORTUNE_SETS.length;
      const set = FORTUNE_SETS[fortuneSetIdx];
      document.getElementById("f-gpt-head").textContent = set.gpt[0];
      document.getElementById("f-gpt-body").textContent = set.gpt[1];
      document.getElementById("f-claude-head").textContent = set.claude[0];
      document.getElementById("f-claude-body").textContent = set.claude[1];
      document.getElementById("f-ds-head").textContent = set.ds[0];
      document.getElementById("f-ds-body").textContent = set.ds[1];
      document.getElementById("f-gemini-head").textContent = set.gemini[0];
      document.getElementById("f-gemini-body").textContent = set.gemini[1];
      launchFireworksSalvo(2);
      showToast("🎲 AIの勝手な2027年予測を入れ替えました！✨");
    });
  }
})();
