(() => {
  // ===== 0. ?to=友達名 パーソナライズ対応 =====
  const urlParams = new URLSearchParams(window.location.search);
  const recipientName = (urlParams.get("to") || "").trim().slice(0, 24);
  const bannerRecipient = document.getElementById("banner-recipient");
  const recipientGreeting = document.getElementById("recipient-greeting");
  const userNameInputEl = document.getElementById("user-name");
  const wafuRecipient = document.getElementById("wafu-recipient");

  if (recipientName) {
    bannerRecipient.textContent = `${recipientName}へ`;
    recipientGreeting.textContent = `💌 ${recipientName} 専用の 2027年年賀状が届きました！`;
    recipientGreeting.classList.remove("hidden");
    if (wafuRecipient) {
      wafuRecipient.textContent = `${recipientName} 様`;
      wafuRecipient.classList.remove("hidden");
    }
    if (userNameInputEl && !userNameInputEl.value) {
      userNameInputEl.value = recipientName;
    }
    document.title = `謹賀新年 2027｜${recipientName}様へのご挨拶`;
  }

  // ===== 0.5. 第1幕（上品な和風年賀状）→ 第2幕（AIスロップ）転換制御 =====
  const wafuIntro = document.getElementById("wafu-intro");
  const openNengajoBtn = document.getElementById("open-nengajo-btn");
  const slopTransition = document.getElementById("slop-transition");
  const transStatus = document.getElementById("trans-status");
  const transFill = document.getElementById("trans-fill");
  const transSub = document.getElementById("trans-sub");
  const replayIntroBtn = document.getElementById("replay-intro-btn");
  let isSlopRevealed = false;

  function revealSlopExperience() {
    if (isSlopRevealed) return;
    isSlopRevealed = true;

    // 1. 和風カードが一瞬グリッチする
    wafuIntro.classList.add("glitching");

    setTimeout(() => {
      slopTransition.classList.remove("hidden");
      transFill.style.width = "35%";
      transStatus.textContent = "⚠️ 従来の地味な和風挨拶を検出しました…";
      transSub.textContent = "紫グラデーション・絵文字・冬桜を強制注入中...";
    }, 320);

    setTimeout(() => {
      transFill.style.width = "82%";
      transStatus.textContent = "🚀 AIスロップ最適化を適用中 (10x Synergy)...";
      transSub.textContent = "未年の黄金羊と宇宙おせちをデプロイ中...";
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

      document.title = recipientName
        ? `✨ ${recipientName}へ！2027年 あけましておめでとう 🚀 | AkeomeAI 2027™`
        : "✨ 2027年 あけましておめでとう！ 🚀 | AkeomeAI 2027™";

      launchFireworksSalvo();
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
      document.title = recipientName
        ? `謹賀新年 2027｜${recipientName}様へのご挨拶`
        : "謹賀新年 2027｜新年のご挨拶";
      window.scrollTo({ top: 0, behavior: "instant" });
    });
  }

  // 名前入りURLコピー機能
  const shareToInput = document.getElementById("share-to-input");
  const copyShareUrlBtn = document.getElementById("copy-share-url-btn");
  if (copyShareUrlBtn) {
    copyShareUrlBtn.addEventListener("click", async () => {
      const target = (shareToInput?.value || "").trim();
      const baseUrl = `${window.location.origin}${window.location.pathname}`;
      const finalUrl = target ? `${baseUrl}?to=${encodeURIComponent(target)}` : baseUrl;
      try {
        await navigator.clipboard.writeText(finalUrl);
        showToast(
          target
            ? `🔗 「${target}」専用のAIスロップ年賀URLをコピーしました！🚀`
            : "🔗 年賀ページURLをコピーしました！✨"
        );
      } catch {
        showToast("⚠️ URLのコピーに失敗しました");
      }
    });
  }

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

  function initAmbient(count = 24) {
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

  function launchFireworksSalvo() {
    for (let i = 0; i < 5; i++) {
      setTimeout(() => {
        const rx = W * (0.15 + Math.random() * 0.7);
        const ry = H * (0.15 + Math.random() * 0.45);
        spawnBurst(rx, ry, 55, true);
      }, i * 240);
    }
  }

  function animateCanvas() {
    ctx.clearRect(0, 0, W, H);

    // 季節外れの冬桜 & キラキラ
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

    // 祝砲パーティクル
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

  // 初回アクセス時は第1幕（和風画面）が閉じた後に祝砲を鳴らすため、自動バーストは無効化

  // ===== 2. トースト通知 =====
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3200);
  }

  // ===== 3. 2027年カウントダウン（JST: 2027-01-01T00:00:00+09:00） =====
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
        launchFireworksSalvo();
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

  // 祝砲ボタン群
  document.getElementById("celebrate-now-btn").addEventListener("click", () => {
    celebrationBanner.classList.remove("hidden");
    launchFireworksSalvo();
    showToast("🎆 2027年へのタイムリープ祝砲を発射しました！✨");
  });

  document.getElementById("confetti-blast-btn").addEventListener("click", (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    spawnBurst(rect.left + rect.width / 2, rect.top, 65, true);
    showToast("🚀 おめでたさが 10x にスケールアップしました！✨");
  });

  document.getElementById("final-blast-btn").addEventListener("click", () => {
    launchFireworksSalvo();
    showToast("🎊 明けましておめでとうございます！2027年も最高の1年に！🐑✨");
  });

  // ===== 4. AIスロップ濃度ブーストボタン =====
  const overdriveBtn = document.getElementById("overdrive-btn");
  const slopLabel = document.getElementById("slop-level-label");
  const slopLevels = [
    { label: "100%", cls: "", ambient: 26, msg: "✨ Slop濃度 100%（標準AIスロップモード）に戻しました" },
    { label: "200%", cls: "slop-200", ambient: 55, msg: "🔥 Slop濃度 200%！ネオンと冬桜が増殖中！🌸🚀" },
    { label: "999% MAX", cls: "slop-999", ambient: 95, msg: "🌈⚡ SLOP OVERDRIVE 999%!! 虹色シナジーが限界突破しました！！🐑💎" },
  ];
  let slopIdx = 0;

  overdriveBtn.addEventListener("click", () => {
    slopIdx = (slopIdx + 1) % slopLevels.length;
    const cfg = slopLevels[slopIdx];
    document.body.classList.remove("slop-200", "slop-999");
    if (cfg.cls) document.body.classList.add(cfg.cls);
    slopLabel.textContent = cfg.label;
    initAmbient(cfg.ambient);
    launchFireworksSalvo();
    showToast(cfg.msg);
  });

  // ===== 5. AIおみくじ & 2027年バズワード抱負ジェネレーター =====
  const LOADING_MESSAGES = [
    "🧠 量子おめでたさニューラルネットを初期化中...",
    "🐑 2027年・未年シナジーをディープラーニング解析中...",
    "🌸 真冬に桜を咲かせるプロンプトを最適化中...",
    "✨ 意味深な全角ダッシュとバズワードを調合中...",
  ];

  const FORTUNE_BANK = {
    synergy: {
      fortunes: [
        "🌟 超・大吉 (Enterprise Edition)",
        "🚀 シンギュラリティ大吉 Pro Max",
        "💎 圧倒的・大吉 (v2027.1 LTS)",
      ],
      headlines: [
        "単なる1年ではありません。—— {name}の人生を再定義する革命の年です。",
        "2027年、{name}は業界のゲームチェンジャーへと進化します。🚀",
        "新たな地平が今、{name}の前にシームレスに開かれました。✨",
      ],
      bodies: [
        "急速に変化する2027年において、{name}の選択はまさにパラダイムシフトと言えるでしょう。革新性、持続可能性、そして圧倒的なお餅の消化力をシームレスに統合することで、前例のないシナジーが解き放たれます。—— さあ、無限の可能性のタペストリーへと飛び込みましょう！🚀✨",
        "これまでの常識は、もはやレガシーに過ぎません。未年（ひつじ）の持つ静かな破壊力とエンパワーメントを最大限にレバレッジすることで、{name}の幸福度KPIは前年比10xを軽々と突破するでしょう。迷わずアクセルを踏み込むときです！💎🔥",
      ],
      buzzwords: ["パラダイムシフト", "エコシステム共創", "アジャイル初詣", "次世代シナジー", "ハイパー最適化"],
      actions: ["お餅をアジャイルに焼く", "初夢をKPI化する", "全角ダッシュを1日3回使う", "朝日に向かってシナジーと叫ぶ"],
      emojis: ["🚀✨💎", "🔥🌟⚡", "🐑🚀🌈"],
    },
    wellness: {
      fortunes: [
        "🌿 持続可能・大吉 (Carbon Neutral)",
        "✨ マインドフル・超大吉",
        "🌸 ホリスティック・中吉 Plus",
      ],
      headlines: [
        "{name}の内なるウェルビーイングが、2027年に美しく花開きます。🌿",
        "それは休息ではありません。—— {name}の魂を再起動する戦略的リトリートです。",
      ],
      bodies: [
        "ノイズの多い現代社会の中で、{name}は2027年、真のバランスと内なる調和という新たな地平に到達します。こたつでの深呼吸、温かい緑茶、そして未年のもふもふエネルギーが織りなす極上のタペストリーが、あなたの毎日を優しくエンパワーするでしょう。✨🌿",
        "無理に走る必要はありません。—— むしろ立ち止まることこそが、2027年における最大のイノベーションなのです。{name}の心が紡ぎ出す静かなシナジーは、やがて周囲の人々へも温かなインスピレーションとして波及していきます。🐑🌸",
      ],
      buzzwords: ["持続可能な昼寝", "ホリスティックこたつ", "ウェルビーイング駆動", "心のデフラグ"],
      actions: ["みかんを丁寧に剥いて瞑想する", "羊を数える前に即入眠する", "白湯を飲みながら未来を語る"],
      emojis: ["🌿✨🐑", "🌸🍵💎", "🌅🕊️✨"],
    },
    wealth: {
      fortunes: [
        "💰 爆益・大吉 (IPO確定モード)",
        "💎 億り人・大吉 Ultimate",
        "📈 右肩上がり・超大吉",
      ],
      headlines: [
        "{name}の2027年お年玉ROIが、過去最高値を更新する予兆です！📈",
        "資産と幸福の複利効果が、{name}のもとへ一斉に収束します。💎",
      ],
      bodies: [
        "2027年の未年は、{name}にとって圧倒的なリターンを生み出す黄金期となるでしょう。単なる節約ではなく、未来への戦略的投資と大胆なピボットを掛け合わせることで、財布の流動性と心の豊かさが同時にスケールアップします。—— まさに資産形成のゲームチェンジャーです！💰🚀",
        "チャンスは準備された者のもとにシームレスに訪れます。{name}の直感という名の独自アルゴリズムが冴え渡り、思わぬ臨時収入と素晴らしいご縁が次々とデプロイされる一年になるでしょう。✨💎",
      ],
      buzzwords: ["お年玉レバレッジ", "複利のタペストリー", "爆速キャッシュフロー", "黄金比マネタイズ"],
      actions: ["財布をネオンカラーに磨く", "招き猫にAPI連携を祈る", "小銭をクラウド管理する"],
      emojis: ["💎💰🚀", "📈✨👑", "🪙🔥🌟"],
    },
    chill: {
      fortunes: [
        "🐑 もふもふ・大吉 (完全自動化)",
        "☁️ クラウド羊・極大吉",
        "🛌 ぬくぬく・大吉 v2027",
      ],
      headlines: [
        "2027年、{name}は「がんばらないイノベーション」を極めます。🐑✨",
        "こたつから一歩も出ずに、{name}の運命が勝手に最適化されます。☁️",
      ],
      bodies: [
        "未年（ひつじ）である2027年は、{name}にとって極上のもふもふ体験を享受するための特別なシーズンです。面倒なタスクはすべて架空のAIエージェントに丸投げし、あなたはただお雑煮を楽しみながら穏やかな幸福の波に乗るだけ。—— これぞ究極のライフハックと言えるでしょう！🐑🎍",
        "完璧を目指す必要はありません。{name}が「まあいっか」と笑った瞬間、宇宙のアルゴリズムが自動的に最良のシナリオを選択してくれます。2027年は、肩の力を抜いたまま最高の成果を受け取る一年です！✨☁️",
      ],
      buzzwords: ["もふもふ駆動開発", "ゼロ努力シナジー", "こたつファースト", "全自動ハピネス"],
      actions: ["羊の動画を見て癒やされる", "三が日は一歩も外に出ない", "お餅にきな粉を無限追加する"],
      emojis: ["🐑☁️✨", "🎍🍡🌸", "🛌💎🌟"],
    },
  };

  const userNameInput = document.getElementById("user-name");
  const vibeSelect = document.getElementById("vibe-select");
  const generateBtn = document.getElementById("generate-btn");
  const rerollBtn = document.getElementById("reroll-btn");
  const copyBtn = document.getElementById("copy-result-btn");
  const loadingBox = document.getElementById("gen-loading");
  const loadingText = document.getElementById("loading-text");
  const resultBox = document.getElementById("gen-result");

  const resFortune = document.getElementById("res-fortune");
  const resRoi = document.getElementById("res-roi");
  const resHeadline = document.getElementById("res-headline");
  const resBody = document.getElementById("res-body");
  const resBuzzword = document.getElementById("res-buzzword");
  const resAction = document.getElementById("res-action");
  const resEmoji = document.getElementById("res-emoji");

  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  let isGenerating = false;

  function runOmikuji() {
    if (isGenerating) return;
    isGenerating = true;

    const rawName = userNameInput.value.trim();
    const displayName = rawName || "あなた";
    const vibeKey = vibeSelect.value;
    const pool = FORTUNE_BANK[vibeKey] || FORTUNE_BANK.synergy;

    resultBox.classList.add("hidden");
    loadingBox.classList.remove("hidden");

    let step = 0;
    loadingText.textContent = LOADING_MESSAGES[0];
    const stepTimer = setInterval(() => {
      step = (step + 1) % LOADING_MESSAGES.length;
      loadingText.textContent = LOADING_MESSAGES[step];
    }, 340);

    setTimeout(() => {
      clearInterval(stepTimer);
      const fortune = pick(pool.fortunes);
      const headline = pick(pool.headlines).replaceAll("{name}", displayName);
      const body = pick(pool.bodies).replaceAll("{name}", displayName);
      const buzzword = pick(pool.buzzwords);
      const action = pick(pool.actions);
      const emoji = pick(pool.emojis);
      const roi = `+${(1000 + Math.floor(Math.random() * 8999)).toLocaleString()}%`;

      resFortune.textContent = fortune;
      resRoi.textContent = `幸福度ROI: ${roi}`;
      resHeadline.textContent = headline;
      resBody.textContent = body;
      resBuzzword.textContent = buzzword;
      resAction.textContent = action;
      resEmoji.textContent = emoji;

      loadingBox.classList.add("hidden");
      resultBox.classList.remove("hidden");
      isGenerating = false;

      const rect = resultBox.getBoundingClientRect();
      spawnBurst(rect.left + rect.width / 2, Math.max(120, rect.top + 40), 50, true);
      showToast(`🔮 ${displayName}の2027年運勢をAI生成しました！✨`);
    }, 1150);
  }

  generateBtn.addEventListener("click", runOmikuji);
  rerollBtn.addEventListener("click", runOmikuji);

  copyBtn.addEventListener("click", async () => {
    const shareText = [
      `🎍✨ 2027年 AIおみくじ結果 ✨🎍`,
      `運勢: ${resFortune.textContent} (${resRoi.textContent})`,
      `${resHeadline.textContent}`,
      `${resBody.textContent}`,
      `🔑 ラッキーバズワード: ${resBuzzword.textContent}`,
      `🐑 ラッキーアクション: ${resAction.textContent}`,
      `#2027年を再定義 #NewYearAI2027 #あけましておめでとう`,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(shareText);
      showToast("📋 意識高い2027年の抱負をコピーしました！✨");
    } catch {
      showToast("⚠️ クリップボードへのコピーに失敗しました");
    }
  });

  // ===== 6. ジョークお付き合いプランボタン =====
  document.querySelectorAll(".plan-select-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const plan = e.currentTarget.dataset.plan;
      const rect = e.currentTarget.getBoundingClientRect();
      spawnBurst(rect.left + rect.width / 2, rect.top, 45, true);
      showToast(`🍻 「${plan}」を選択しました！ぜひスクショか返信で教えてね！🚀`);
    });
  });

  // 画面クリックでもさりげなく少しキラキラが出る（ボタン以外・第2幕以降のみ）
  document.addEventListener("click", (e) => {
    if (!isSlopRevealed) return;
    if (e.target.closest("button, a, input, select, summary")) return;
    spawnBurst(e.clientX, e.clientY, 10, true);
  });
})();
