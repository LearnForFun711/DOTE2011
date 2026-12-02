(() => {
  let currentLang = 'both';
  let currentTopic = 'all';
  let searchQuery = '';
  let quizMode = 'flashcard';
  let quizTopic = 'all';
  let quizItems = [...SYMBOLS];
  let flashIndex = 0;
  let flashFlipped = false;
  let mcqIndex = 0;
  let mcqScore = 0;
  let mcqAnswered = 0;
  let mcqLocked = false;

  const renderMath = (el = document.body) => {
    if (typeof renderMathInElement === 'function') {
      renderMathInElement(el, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false }
        ],
        throwOnError: false
      });
    }
  };

  // Standard Normal CDF Φ(z)
  function normCdf(z) {
    const t = 1 / (1 + 0.2316419 * Math.abs(z));
    const d = 0.3989422804 * Math.exp(-z * z / 2);
    const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
    return z >= 0 ? 1 - p : p;
  }

  // Language switcher
  document.body.setAttribute('data-lang-mode', currentLang);
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentLang = btn.dataset.lang;
      document.body.setAttribute('data-lang-mode', currentLang);
    });
  });

  // Theme toggle
  const themeBtn = document.getElementById('themeToggle');
  themeBtn.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
    themeBtn.textContent = isDark ? '🌙' : '☀️';
  });

  // Print
  document.getElementById('printBtn').addEventListener('click', () => window.print());

  // Tabs
  document.querySelectorAll('.nav-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const panel = document.getElementById(`tab-${tab.dataset.tab}`);
      panel.classList.add('active');
      renderMath(panel);
    });
  });

  // Render Topic Chips
  function renderTopicChips() {
    const container = document.getElementById('topicChips');
    container.innerHTML = TOPICS.map(t => `
      <button class="chip ${t.id === currentTopic ? 'active' : ''}" data-topic="${t.id}">
        <span class="en-only">${t.en}</span>
        <span class="zh-only"> ${t.zh}</span>
      </button>
    `).join('');

    container.querySelectorAll('.chip').forEach(chip => {
      chip.addEventListener('click', () => {
        currentTopic = chip.dataset.topic;
        renderTopicChips();
        renderSymbols();
      });
    });
  }

  // Render Symbols
  function renderSymbols() {
    const q = searchQuery.trim().toLowerCase();
    const filtered = SYMBOLS.filter(s => {
      const matchTopic = currentTopic === 'all' || s.topic === currentTopic;
      if (!matchTopic) return false;
      if (!q) return true;
      return [s.plain, s.nameEn, s.nameZh, s.meaningEn, s.meaningZh, s.confusionEn, s.confusionZh, s.example]
        .join(' ').toLowerCase().includes(q);
    });

    document.getElementById('symbolCountPill').textContent = `${filtered.length} / ${SYMBOLS.length} symbols`;
    const grid = document.getElementById('symbolsGrid');
    if (filtered.length === 0) {
      grid.innerHTML = '<p class="muted">No matching symbols found. / 找不到符合的符號。</p>';
      return;
    }

    grid.innerHTML = filtered.map(s => {
      const topicObj = TOPICS.find(t => t.id === s.topic);
      return `
        <article class="symbol-card">
          <div class="symbol-card-head">
            <div class="symbol-glyph">$${s.symbol}$</div>
            <span class="symbol-topic-tag">
              <span class="en-only">${topicObj.en}</span>
              <span class="zh-only"> ${topicObj.zh}</span>
            </span>
          </div>
          <div class="symbol-names">
            <div class="en-only">${s.nameEn}</div>
            <div class="zh-only">${s.nameZh}</div>
          </div>
          <div class="symbol-meaning">
            <div class="en-only">${s.meaningEn}</div>
            <div class="zh-only" style="margin-top:0.25rem; color: var(--muted);">${s.meaningZh}</div>
          </div>
          <div class="symbol-confusion">
            <strong>⚠️ </strong>
            <span class="en-only">${s.confusionEn}</span>
            <span class="zh-only"> ${s.confusionZh}</span>
          </div>
          <div class="symbol-example"><strong>Ex:</strong> ${s.example}</div>
        </article>
      `;
    }).join('');
    renderMath(grid);
  }

  document.getElementById('symbolSearch').addEventListener('input', e => {
    searchQuery = e.target.value;
    renderSymbols();
  });

  // Quiz setup
  function initQuizControls() {
    const sel = document.getElementById('quizTopicSelect');
    sel.innerHTML = TOPICS.map(t => `<option value="${t.id}">${t.en} / ${t.zh}</option>`).join('');
    sel.addEventListener('change', () => {
      quizTopic = sel.value;
      resetQuiz();
    });

    document.querySelectorAll('.mode-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        quizMode = btn.dataset.quizMode;
        document.getElementById('flashcardContainer').classList.toggle('hidden', quizMode !== 'flashcard');
        document.getElementById('mcqContainer').classList.toggle('hidden', quizMode !== 'mcq');
        renderQuiz();
      });
    });
  }

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function resetQuiz() {
    const pool = quizTopic === 'all' ? SYMBOLS : SYMBOLS.filter(s => s.topic === quizTopic);
    quizItems = shuffle(pool);
    flashIndex = 0;
    flashFlipped = false;
    mcqIndex = 0;
    mcqScore = 0;
    mcqAnswered = 0;
    mcqLocked = false;
    updateScoreBox();
    renderQuiz();
  }

  function updateScoreBox() {
    document.getElementById('quizScoreBox').textContent = `Score: ${mcqScore} / ${mcqAnswered}`;
  }

  function renderQuiz() {
    if (quizMode === 'flashcard') renderFlashcard();
    else renderMcq();
  }

  function renderFlashcard() {
    const container = document.getElementById('flashcardContainer');
    if (quizItems.length === 0) return;
    const item = quizItems[flashIndex % quizItems.length];
    container.innerHTML = `
      <div class="flashcard" id="flashcardBox">
        <div class="muted">Card ${(flashIndex % quizItems.length) + 1} of ${quizItems.length} · Click card to flip / 點擊翻轉</div>
        <div class="flashcard-symbol">$${item.symbol}$</div>
        ${flashFlipped ? `
          <div class="flashcard-answer">
            <h3 style="margin:0 0 0.35rem;">
              <span class="en-only">${item.nameEn}</span>
              <span class="zh-only"> ${item.nameZh}</span>
            </h3>
            <p class="en-only" style="margin:0.25rem 0;">${item.meaningEn}</p>
            <p class="zh-only" style="margin:0.25rem 0; color:var(--muted);">${item.meaningZh}</p>
            <div class="symbol-confusion" style="margin-top:0.5rem;">
              <span class="en-only">${item.confusionEn}</span>
              <span class="zh-only"> ${item.confusionZh}</span>
            </div>
          </div>
        ` : `<div class="muted">What does this symbol mean? 這個符號代表什麼？</div>`}
      </div>
      <div class="flashcard-nav">
        <button class="btn-secondary" id="prevCardBtn">← Prev 上一張</button>
        <button class="btn-primary" id="flipCardBtn">${flashFlipped ? 'Hide 隱藏' : 'Reveal 顯示答案'}</button>
        <button class="btn-secondary" id="nextCardBtn">Next 下一張 →</button>
        <button class="btn-secondary" id="shuffleCardBtn">🔀 Shuffle 洗牌</button>
      </div>
    `;
    renderMath(container);
    document.getElementById('flashcardBox').addEventListener('click', () => {
      flashFlipped = !flashFlipped;
      renderFlashcard();
    });
    document.getElementById('flipCardBtn').addEventListener('click', () => {
      flashFlipped = !flashFlipped;
      renderFlashcard();
    });
    document.getElementById('prevCardBtn').addEventListener('click', () => {
      flashIndex = (flashIndex - 1 + quizItems.length) % quizItems.length;
      flashFlipped = false;
      renderFlashcard();
    });
    document.getElementById('nextCardBtn').addEventListener('click', () => {
      flashIndex = (flashIndex + 1) % quizItems.length;
      flashFlipped = false;
      renderFlashcard();
    });
    document.getElementById('shuffleCardBtn').addEventListener('click', resetQuiz);
  }

  function renderMcq() {
    const container = document.getElementById('mcqContainer');
    const item = quizItems[mcqIndex % quizItems.length];
    const distractors = shuffle(SYMBOLS.filter(s => s.id !== item.id)).slice(0, 3);
    const options = shuffle([item, ...distractors]);
    mcqLocked = false;

    container.innerHTML = `
      <div class="mcq-card">
        <div class="muted">Question ${mcqIndex + 1} · Identify the symbol 選出符號的正確含義</div>
        <div style="margin: 1rem 0; text-align:center;">
          <span class="flashcard-symbol" style="display:inline-block;">$${item.symbol}$</span>
        </div>
        <div class="mcq-options">
          ${options.map(opt => `
            <button class="mcq-option" data-id="${opt.id}">
              <strong class="en-only">${opt.nameEn}</strong>
              <strong class="zh-only"> ${opt.nameZh}</strong>
              <div class="muted" style="font-size:0.82rem; margin-top:0.2rem;">
                <span class="en-only">${opt.meaningEn}</span>
                <span class="zh-only"> ${opt.meaningZh}</span>
              </div>
            </button>
          `).join('')}
        </div>
        <div id="mcqFeedback" style="margin-top:0.9rem;"></div>
        <div style="margin-top:1rem; display:flex; justify-content:flex-end; gap:0.5rem;">
          <button class="btn-secondary" id="resetMcqBtn">Reset 重置</button>
          <button class="btn-primary" id="nextMcqBtn">Next Question 下一題 →</button>
        </div>
      </div>
    `;
    renderMath(container);

    container.querySelectorAll('.mcq-option').forEach(btn => {
      btn.addEventListener('click', () => {
        if (mcqLocked) return;
        mcqLocked = true;
        mcqAnswered++;
        const isCorrect = btn.dataset.id === item.id;
        if (isCorrect) {
          mcqScore++;
          btn.classList.add('correct');
        } else {
          btn.classList.add('wrong');
          container.querySelector(`.mcq-option[data-id="${item.id}"]`).classList.add('correct');
        }
        updateScoreBox();
        document.getElementById('mcqFeedback').innerHTML = isCorrect
          ? '<span style="color:var(--success-text); font-weight:700;">✅ Correct! 答對了！</span>'
          : `<span style="color:var(--danger-text); font-weight:700;">❌ Correct answer: ${item.nameEn} (${item.nameZh})</span>`;
      });
    });

    document.getElementById('nextMcqBtn').addEventListener('click', () => {
      mcqIndex = (mcqIndex + 1) % quizItems.length;
      renderMcq();
    });
    document.getElementById('resetMcqBtn').addEventListener('click', resetQuiz);
  }

  // Render Traps & Formulas
  function renderFormulasAndTraps() {
    const trapsEl = document.getElementById('trapsSection');
    trapsEl.innerHTML = EXAM_TRAPS.map(t => `
      <div class="trap-card">
        <h3>🚨 Trap #${t.num}: <span class="en-only">${t.titleEn}</span> <span class="zh-only">${t.titleZh}</span></h3>
        <p class="en-only" style="margin:0.25rem 0; font-size:0.88rem;">${t.bodyEn}</p>
        <p class="zh-only" style="margin:0.25rem 0; font-size:0.88rem;">${t.bodyZh}</p>
      </div>
    `).join('');

    const casioEl = document.getElementById('casioTrickSection');
    casioEl.innerHTML = `
      <h3>🧮 <span class="en-only">${CASIO_TRICK.titleEn}</span> <span class="zh-only">${CASIO_TRICK.titleZh}</span></h3>
      <p class="muted en-only">${CASIO_TRICK.subtitleEn}</p>
      <p class="muted zh-only">${CASIO_TRICK.subtitleZh}</p>
      <div style="margin-top:0.6rem; font-size:0.85rem; background:var(--primary-soft); color:var(--primary-text); padding:0.45rem 0.75rem; border-radius:8px; font-weight:600;">
        ${CASIO_TRICK.dataPairs}
      </div>
      <div class="casio-steps">
        ${CASIO_TRICK.steps.map(st => `
          <div class="casio-step">
            <div style="font-weight:700; font-size:0.95rem;">
              <span class="en-only">${st.stepEn}</span>
              <span class="zh-only"> · ${st.stepZh}</span>
            </div>
            <div><span class="casio-keys">${st.keys}</span></div>
            <div class="en-only" style="font-size:0.88rem; margin-top:0.2rem;">${st.detailEn}</div>
            <div class="zh-only" style="font-size:0.88rem; margin-top:0.2rem; color:var(--muted);">${st.detailZh}</div>
          </div>
        `).join('')}
      </div>
    `;

    const formEl = document.getElementById('formulasSection');
    formEl.innerHTML = FORMULAS.map(sec => `
      <div class="formula-card">
        <h3><span class="en-only">${sec.sectionEn}</span> <span class="zh-only">${sec.sectionZh}</span></h3>
        ${sec.items.map(it => `
          <div class="formula-item">
            <div style="font-weight:600; font-size:0.94rem;">
              <span class="en-only">${it.titleEn}</span>
              <span class="zh-only"> · ${it.titleZh}</span>
            </div>
            <div class="formula-math">${it.math}</div>
          </div>
        `).join('')}
      </div>
    `).join('');
  }

  // Render Tables & Interactive Z Lookup
  function renderTables() {
    const container = document.getElementById('tablesSection');
    container.innerHTML = `
      <div class="table-tools">
        <div class="lookup-box">
          <h3 style="margin-top:0;">🔍 Interactive Z-Score Calculator / 標準常態機率計算</h3>
          <label class="muted" for="zInput">Enter z (e.g. 1.96, -0.50):</label>
          <input type="number" step="0.01" id="zInput" class="search-input" value="1.96" style="margin-top:0.4rem;" />
          <div id="zResult" class="lookup-result"></div>
        </div>
        <div class="lookup-box">
          <h3 style="margin-top:0;">⚡ Quick Z Critical Values / 常用 Z 臨界值</h3>
          <ul style="margin:0; padding-left:1.1rem; font-size:0.9rem;">
            <li><strong>90% CI</strong> (2-sided α=0.10 / 1-sided α=0.05): <code>z = 1.645</code></li>
            <li><strong>95% CI</strong> (2-sided α=0.05 / 1-sided α=0.025): <code>z = 1.960</code></li>
            <li><strong>98% CI</strong> (2-sided α=0.02 / 1-sided α=0.01): <code>z = 2.326</code></li>
            <li><strong>99% CI</strong> (2-sided α=0.01 / 1-sided α=0.005): <code>z = 2.576</code></li>
          </ul>
        </div>
      </div>

      <h3 style="margin-bottom:0.5rem;">Student-t Distribution Critical Values ($t_{\\text{df}, \\alpha}$)</h3>
      <div class="data-table-wrap">
        <table class="stat-table">
          <thead>
            <tr>
              <th>one-tail α</th>
              ${T_COLS.map(c => `<th>${c}</th>`).join('')}
            </tr>
            <tr>
              <th>two-tails α</th>
              ${T_TWO_TAILS.map(c => `<th>${c}</th>`).join('')}
            </tr>
          </thead>
          <tbody>
            ${T_TABLE.map(row => `
              <tr>
                <th>df = ${row.df}</th>
                ${row.vals.map(v => `<td>${v.toFixed(3)}</td>`).join('')}
              </tr>
            `).join('')}
          </tbody>
          <tfoot>
            <tr>
              <th>Conf. Level</th>
              ${T_CONF_LEVEL.map(c => `<th>${c}</th>`).join('')}
            </tr>
          </tfoot>
        </table>
      </div>
    `;

    const zInput = document.getElementById('zInput');
    const zResult = document.getElementById('zResult');
    const updateZ = () => {
      const z = parseFloat(zInput.value);
      if (Number.isNaN(z)) {
        zResult.textContent = 'Enter a valid number.';
        return;
      }
      const phi = normCdf(z);
      const right = 1 - phi;
      const twoTail = 2 * (1 - normCdf(Math.abs(z)));
      zResult.innerHTML = `
        Φ(${z}) = P(Z ≤ ${z}) = <strong>${phi.toFixed(5)}</strong><br/>
        P(Z ≥ ${z}) = <strong>${right.toFixed(5)}</strong><br/>
        Two-tailed p-value = 2·P(Z ≥ |${z}|) = <strong>${twoTail.toFixed(5)}</strong>
      `;
    };
    zInput.addEventListener('input', updateZ);
    updateZ();
  }

  // Render Worked Examples
  function renderExamples() {
    const el = document.getElementById('examplesSection');
    el.innerHTML = WORKED_EXAMPLES.map(ex => `
      <article class="example-card">
        <h3 style="margin-top:0;">
          <span class="en-only">${ex.titleEn}</span>
          <span class="zh-only"> · ${ex.titleZh}</span>
        </h3>
        <p style="background:var(--surface-alt); padding:0.55rem 0.8rem; border-radius:8px; font-size:0.9rem;">
          <strong>Given:</strong> ${ex.given}
        </p>
        <div class="en-only">
          <strong>Steps (English):</strong>
          <ol>${ex.stepsEn.map(s => `<li>${s}</li>`).join('')}</ol>
        </div>
        <div class="zh-only">
          <strong>解題步驟 (繁體中文)：</strong>
          <ol>${ex.stepsZh.map(s => `<li>${s}</li>`).join('')}</ol>
        </div>
      </article>
    `).join('');
  }

  // Render GitHub Share Guide
  function renderShareGuide() {
    const el = document.getElementById('shareSection');
    const cmds = `git init
git add .
git commit -m "Add DOTE 2011 bilingual cheat sheet website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/dote2011-cheatsheet.git
git push -u origin main`;

    el.innerHTML = `
      <h3 style="margin-top:0;">Step 1: Create a New Repository on GitHub / 在 GitHub 建立新 Repository</h3>
      <p>Go to <a href="https://github.com/new" target="_blank" rel="noopener">github.com/new</a> and create a public repository (e.g. <code>dote2011-cheatsheet</code>).</p>

      <h3>Step 2: Push Your Files / 上傳檔案到 GitHub</h3>
      <pre class="code-block"><code id="gitCmdCode">${cmds}</code></pre>
      <button class="btn-primary" id="copyGitBtn" style="margin-top:0.5rem;">📋 Copy Git Commands 複製指令</button>
      <span id="copyMsg" style="margin-left:0.6rem; color:var(--success-text); font-weight:600;"></span>

      <h3 style="margin-top:1.25rem;">Step 3: Enable GitHub Pages (Free Website Link!) / 開啟免費網頁連結</h3>
      <ol>
        <li>Open your repository on GitHub → <strong>Settings</strong> → <strong>Pages</strong>.</li>
        <li>Under <strong>Branch</strong>, select <code>main</code> and <code>/ (root)</code>, then click <strong>Save</strong>.</li>
        <li>Wait ~1 minute — GitHub gives you a public URL like <code>https://YOUR_USERNAME.github.io/dote2011-cheatsheet/</code> to share with your classmates!</li>
      </ol>
    `;

    document.getElementById('copyGitBtn').addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(cmds);
        document.getElementById('copyMsg').textContent = 'Copied! 已複製！';
      } catch {
        document.getElementById('copyMsg').textContent = 'Please select and copy manually.';
      }
    });
  }

  // Boot
  renderTopicChips();
  renderSymbols();
  initQuizControls();
  resetQuiz();
  renderFormulasAndTraps();
  renderTables();
  renderExamples();
  renderShareGuide();
  window.addEventListener('load', () => renderMath(document.body));
})();
