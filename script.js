(() => {
  // ===== 0. 第1幕（上品な和風年賀状）→ 第2幕（全LLM混合AIスロップ）転換制御 =====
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
      transSub.textContent = "DeepSeek-R1 が2027年の干支を検算中 (2027 mod 12 = 11)...";
    }, 320);

    setTimeout(() => {
      transFill.style.width = "82%";
      transStatus.textContent = "🚀 GPT・Claude・Gemini・DeepSeek を強制合体中...";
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

      launchFireworksSalvo();
      showToast("🚀 真面目な年賀状を 4大LLMハイブリッドAIスロップ へ変換しました！✨");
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
      document.title = "謹賀新年 2027｜新年のご挨拶";
      window.scrollTo({ top: 0, behavior: "instant" });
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

  // ===== 5. AIおみくじ & 4大LLMスロップ流派ジェネレーター =====
  const LOADING_MESSAGES = [
    "💬 ChatGPT: 素晴らしい質問ですね！まずはあなたを褒める準備をしています...",
    "🧡 Claude: 絶対にその通りです！両論併記と丁寧な免責文を執筆中...",
    "🐋 DeepSeek-R1: <think> うーん、2027年の運勢をもう一度検算しよう...</think>",
    "✨ Gemini: 紫グラデと冬桜とタペストリーをシームレスに統合中...",
  ];

  const FORTUNE_BANK = {
    gpt: {
      fortunes: [
        "💬 GPT流・超大吉（まさに本質です👏）",
        "🚀 GPT-5o 推奨・圧倒的大吉",
      ],
      headlines: [
        "素晴らしい着眼点ですね！{name}の2027年は、単なる1年ではありません。—— 飛躍の年なのです。✨",
        "おっしゃる通りです！率直に言って、{name}が今年うまくいく可能性は極めて高いです👏",
      ],
      bodies: [
        "ここで重要なのは、単に頑張ることではなく、楽しむことそのものを戦略に組み込む点です。—— 2027年の{name}は、仕事・プライベート・美味しいごはんの3つをバランスよく両立できるでしょう。もしよろしければ、次に『{name}のための2027年・最強の飲み会プラン』も作成しましょうか？😊✨",
        "まさに本質を突いています！2027年の未年は、{name}にとって単なる通過点ではありません。—— 自分らしさを最大限に発揮するターニングポイントなのです。迷ったときはまず美味しいものを食べましょう！もしご希望でしたら、年間スケジュール表に整理することもできますよ！🚀👏",
      ],
      buzzwords: ["単なるXではなくY", "まさに本質", "もしよろしければ次に…"],
      actions: ["全角ダッシュ「——」で近況を送る", "友達の話を全力で褒めちぎる", "飲み会日程をMarkdown表にする"],
      emojis: ["👏✨😊", "🚀💡📊", "🔥✅🌟"],
    },
    claude: {
      fortunes: [
        "🧡 Claude流・静かなる大吉（誠実な祝福）",
        "✳ Artifacts Edition・穏やかな超大吉",
      ],
      headlines: [
        "絶対にその通りです！{name}の2027年は、丁寧な歩みが実を結ぶ一年になるでしょう。",
        "2027年における{name}の運勢について —— いくつかの観点から誠実に考察します。",
      ],
      bodies: [
        "まず大前提として、新年の運勢はひとつの指標に過ぎず、過度な期待には慎重であるべきという見方もあります。一方で、{name}のこれまでの誠実な積み重ねを踏まえると、2027年は穏やかで豊かな実りをもたらす可能性が高いことも事実です。※なお、私はAIであり実体を持たないため初詣に同行することはできませんが、心より応援しております。",
        "確かに、予測不可能な現代において一年先を見通すことには限界があります。しかしながら、{name}が周囲と築いてきた温かい関係性は、2027年においても確かな支えとなるでしょう。焦らずご自身のペースを大切にされることを、敬意をもってお勧めいたします。",
      ],
      buzzwords: ["絶対にその通りです！", "一方で〜も事実です", "私はAIであり実体を持たないため"],
      actions: ["温かいお茶を淹れて静かに一年を振り返る", "誰かに丁寧な長文でお礼を送る", "両論併記でおせちの具材を選ぶ"],
      emojis: ["✳🧡🍵", "📜🌿✨", "🕊️📖☕"],
    },
    deepseek: {
      fortunes: [
        "🐋 DeepSeek-R1・厳密証明済 大吉",
        "🧠 DeepThink 18.4秒・最適解 大吉",
      ],
      headlines: [
        "<think>待てよ、{name}の2027年を検算しよう…よし、大吉で間違いない。</think>",
        "数学的帰納法により、{name}の2027年が最高になることが証明されました。",
      ],
      bodies: [
        "思考ログ要約：うーん、{name}の2027年を占う必要がある。ちょっと待って、普通に『大吉』と言うだけでいいのか？いや、検算しよう。2027 = 未年。もふもふ度 > 0、友達と遊ぶ楽しさ → ∞。よって幸福度の極限は正の無限大に発散する。よし、矛盾はない。結論：{name}にとって2027年は圧倒的に良い年になります！",
        "ちょっと待てよ、さっきの運勢計算で『お餅の美味しさ係数』を掛け忘れていた。再計算すると、{name}の2027年の総合運スコアは 99.97/100 点（誤差 ±0.03）に収束する。……※もし運勢が伸び悩んだ場合は、サーバーが混み合っていますのでしばらくしてからもう一度お試しください。",
      ],
      buzzwords: ["ちょっと待てよ、検算しよう", "サーバーが混み合っています", "lim(友情→∞)"],
      actions: ["今年の抱負を14秒間深く思考する", "お年玉の配分を数式で最適化する", "混雑エラーが出ても焦らずリトライする"],
      emojis: ["🐋🧠📐", "∑✨🐑", "⚠️🔄🚀"],
    },
    gemini: {
      fortunes: [
        "✨ Gemini流・超・大吉 (Enterprise Edition)",
        "🚀 シンギュラリティ大吉 Pro Max",
      ],
      headlines: [
        "はい、承知いたしました！{name}の2027年を再定義する次世代おみくじです。🚀",
        "新たな地平が今、{name}の前にシームレスに開かれました。✨",
      ],
      bodies: [
        "急速に変化する2027年において、{name}の選択はまさにパラダイムシフトと言えるでしょう。革新性、持続可能性、そして圧倒的なお餅の消化力をシームレスに統合することで、前例のないシナジーが解き放たれます。—— さあ、無限の可能性のタペストリーへと飛び込みましょう！🚀✨",
        "これまでの常識は、もはやレガシーに過ぎません。未年（ひつじ）の持つもふもふ感とエンパワーメントを最大限にレバレッジすることで、{name}の幸福度KPIは前年比10xを軽々と突破するでしょう！💎🔥",
      ],
      buzzwords: ["パラダイムシフト", "無限のタペストリー", "シームレスに再定義"],
      actions: ["1月なのに桜の絵文字を添える", "お餅をアジャイルに焼く", "すべてを紫とシアンで光らせる"],
      emojis: ["🚀✨💎", "🌸🐑🌈", "🔥🌟⚡"],
    },
  };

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

    const displayName = "あなた";
    const vibeKey = vibeSelect.value;
    const pool = FORTUNE_BANK[vibeKey] || FORTUNE_BANK.gpt;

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

  // ===== 6.5. DeepSeek「サーバー混雑」ボタン & ChatGPT勝手な提案チップ =====
  const dsRethinkBtn = document.getElementById("ds-rethink-btn");
  const dsBusyAlert = document.getElementById("ds-busy-alert");
  if (dsRethinkBtn && dsBusyAlert) {
    dsRethinkBtn.addEventListener("click", () => {
      dsBusyAlert.classList.remove("hidden");
      showToast("🐋 DeepSeek: サーバーが混み合っています。しばらくしてからもう一度お試しください。");
    });
  }

  document.querySelectorAll(".gpt-chip").forEach((chip) => {
    chip.addEventListener("click", (e) => {
      const reply = e.currentTarget.dataset.gptReply;
      const rect = e.currentTarget.getBoundingClientRect();
      spawnBurst(rect.left + rect.width / 2, rect.top, 24, true);
      showToast(`💬 ${reply}`);
    });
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
