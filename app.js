(() => {
  'use strict';

  const DATA = window.HANGEUL_DATA || [];
  const SYL_C = window.SYLLABLE_CONSONANTS || [];
  const SYL_V = window.SYLLABLE_VOWELS || [];
  const NUMBERS = window.NUMBERS_DATA || { native: [], sino: [] };
  const RESTAURANT = window.RESTAURANT_DATA || { categories: [], menu: [], phrases: [] };

  const STORAGE_KEY = 'sori_state_v3';

  const MODE_LABELS = {
    cards: 'Letters 字母卡片',
    flashcards: 'Flashcards 闪卡复习',
    syllable: 'Syllable Lab 拼字',
    quiz: 'Quiz 听音辨字',
    numbers: 'Numbers 数字学习',
    restaurant: 'Restaurant 点餐实战'
  };

  const defaultState = {
    learned: [],
    hints: { pronunciation: true, meaning: true },
    speed: 1.0,
    filter: 'all',
    mode: 'cards',
    cardIndex: 0,
    sidebarCollapsed: false,
    numbersTab: 'native', // 'native' | 'sino' | 'lab'
    numNativeIndex: 0,
    numSinoIndex: 0,
    numLab: { count: 2, unitIdx: 1, priceIdx: 0 },
    restCat: 'all',
    restSpice: '덜 맵게',
    restCart: [
      { id: 'ks-22', qty: 1 },
      { id: 'ks-29', qty: 1 }
    ],
    tts: {
      provider: 'auto',
      edgeVoice: 'ko-KR-SunHiNeural',
      apiKey: '',
      shortcutName: 'SpeakKorean'
    },
    syllable: { cIdx: 0, vIdx: 0 }
  };

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('sorinote_state_v2') || localStorage.getItem('hangeul_bridge_state_v1');
      if (!raw) return clone(defaultState);
      const parsed = JSON.parse(raw);
      const parsedHints = parsed.hints || {};
      const migratedPron = typeof parsedHints.pronunciation === 'boolean'
        ? parsedHints.pronunciation
        : (parsedHints.pinyin !== false || parsedHints.roman !== false);
      return {
        ...clone(defaultState),
        ...parsed,
        hints: {
          pronunciation: migratedPron,
          meaning: parsedHints.meaning !== false
        },
        tts: { ...defaultState.tts, ...(parsed.tts || {}) },
        syllable: { ...defaultState.syllable, ...(parsed.syllable || {}) },
        numLab: { ...defaultState.numLab, ...(parsed.numLab || {}) },
        learned: Array.isArray(parsed.learned) ? parsed.learned : [],
        restCart: Array.isArray(parsed.restCart) ? parsed.restCart : clone(defaultState.restCart)
      };
    } catch (_) {
      return clone(defaultState);
    }
  }

  let state = loadState();
  const learnedSet = new Set(state.learned);
  const peekedFields = new Set();
  const peekedTokens = new Set();

  let fcIndex = 0;
  let fcFlipped = false;
  let quizState = {
    current: null,
    options: [],
    answered: null,
    score: 0,
    total: 0,
    streak: 0,
    kind: 'jamo'
  };

  const audioPlayer = new Audio();
  audioPlayer.preload = 'auto';
  let activePlayBtn = null;
  let activeBlobUrl = null;
  let serverStatus = { online: false, edgeTts: false, lanUrls: [], cachedCount: 0 };

  function saveState() {
    state.learned = Array.from(learnedSet);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  let toastTimer = null;
  function showToast(msg, duration = 2600) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, duration);
  }

  // ==================== EXTERNAL TTS & OFFLINE AUDIO ENGINE ====================
  async function checkServerStatus() {
    const dots = [document.getElementById('ttsStatusDot'), document.getElementById('ttsStatusDotMobile')];
    const ind = document.getElementById('ttsEngineIndicator');
    const diag = document.getElementById('ttsDiagBox');
    const lanEl = document.getElementById('lanUrlText');

    try {
      const res = await fetch('./api/status', { cache: 'no-store' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const info = await res.json();
      serverStatus = {
        online: true,
        edgeTts: Boolean(info.edgeTtsInstalled),
        openaiEnv: Boolean(info.openaiConfigured),
        cachedCount: info.cachedCount || 0,
        lanUrls: info.lanUrls || []
      };
      dots.forEach((d) => d && d.classList.add('ready'));
      if (ind) ind.textContent = getActiveEngineLabel();

      if (lanEl) {
        lanEl.textContent = serverStatus.lanUrls.length > 0 ? serverStatus.lanUrls[0] : window.location.origin;
      }

      if (diag) {
        diag.innerHTML = `
          <div><strong>Local Server 本地服务:</strong> Online (${serverStatus.cachedCount} offline MP3s cached)</div>
          <div><strong>Female Voice 女声引擎:</strong> ${
            serverStatus.edgeTts
              ? 'Edge Neural <code>ko-KR-SunHiNeural</code> Ready'
              : 'Using pre-cached MP3s / Google TTS fallback'
          }</div>
        `;
      }
    } catch (_) {
      serverStatus.online = false;
      let staticCount = 0;
      try {
        const mRes = await fetch('./audio/manifest.json', { cache: 'no-store' });
        if (mRes.ok) {
          const list = await mRes.json();
          if (Array.isArray(list)) staticCount = list.length;
        }
      } catch (__) {}

      if (staticCount > 0) {
        dots.forEach((d) => d && d.classList.add('ready'));
        if (ind) ind.textContent = `Female MP3 (${staticCount})`;
        if (lanEl) lanEl.textContent = window.location.href.split('#')[0];
        if (diag) {
          diag.innerHTML = `
            <div><strong>Mode 运行模式:</strong> Static HTTPS / Offline Ready (${staticCount} female MP3s)</div>
            <div>All bundled female Korean clips play directly with zero server needed and cache offline on iPhone!</div>
          `;
        }
      } else {
        dots.forEach((d) => d && d.classList.remove('ready'));
        if (ind) ind.textContent = 'Offline 女声离线';
        if (diag) {
          diag.innerHTML = `
            <div><strong>Mode 运行模式:</strong> Offline Standalone 离线独立运行</div>
            <div>All bundled MP3 clips play directly from local cache without Mac server or internet.</div>
          `;
        }
      }
    }
  }

  function getActiveEngineLabel() {
    const p = state.tts.provider;
    if (p === 'edge') return 'Female · SunHiNeural';
    if (p === 'google') return 'Google TTS';
    if (p === 'openai') return 'OpenAI TTS';
    if (p === 'elevenlabs') return 'ElevenLabs';
    if (p === 'shortcuts') return 'iOS Shortcuts';
    if (p === 'browser') return 'Browser Fallback';
    return serverStatus.edgeTts ? 'Female · SunHiNeural' : 'Offline Female';
  }

  function clearActivePlayButton() {
    if (activePlayBtn) {
      activePlayBtn.classList.remove('is-playing');
      activePlayBtn = null;
    }
  }

  audioPlayer.addEventListener('ended', clearActivePlayButton);
  audioPlayer.addEventListener('error', clearActivePlayButton);

  async function fetchExternalAudioBlob(text, clipKey) {
    const provider = state.tts.provider || 'auto';

    // 1. Always prefer bundled static MP3 first for instant zero-internet playback
    if (clipKey && (provider === 'auto' || provider === 'edge' || provider === 'google')) {
      try {
        const staticRes = await fetch(`./audio/${encodeURIComponent(clipKey)}.mp3`);
        if (staticRes.ok && (staticRes.headers.get('content-type') || '').includes('audio')) {
          return await staticRes.blob();
        }
      } catch (_) {}
    }

    // 2. Fallback to local Mac server external TTS proxy (/api/tts)
    const headers = { 'Content-Type': 'application/json' };
    if (state.tts.apiKey) headers['X-TTS-Key'] = state.tts.apiKey.trim();

    const res = await fetch('./api/tts', {
      method: 'POST',
      headers,
      body: JSON.stringify({
        text,
        provider,
        voice: state.tts.edgeVoice || 'ko-KR-SunHiNeural',
        clipKey: clipKey || ''
      })
    });

    if (!res.ok) {
      let errMsg = `TTS HTTP ${res.status}`;
      try {
        const errJson = await res.json();
        if (errJson.error) errMsg = errJson.error;
      } catch (_) {}
      throw new Error(errMsg);
    }
    return await res.blob();
  }

  function playWithBrowserFallback(text) {
    if (!('speechSynthesis' in window)) return false;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'ko-KR';
    utter.rate = state.speed;
    const voices = window.speechSynthesis.getVoices();
    const koVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('ko'));
    if (koVoice) utter.voice = koVoice;
    window.speechSynthesis.speak(utter);
    return true;
  }

  async function playKorean(text, btnEl = null, clipKey = '') {
    if (!text) return;

    clearActivePlayButton();
    if (btnEl) {
      activePlayBtn = btnEl;
      btnEl.classList.add('is-playing');
    }

    const provider = state.tts.provider || 'auto';

    if (provider === 'shortcuts') {
      const name = encodeURIComponent(state.tts.shortcutName || 'SpeakKorean');
      const input = encodeURIComponent(text);
      window.location.href = `shortcuts://run-shortcut?name=${name}&input=text&text=${input}`;
      setTimeout(clearActivePlayButton, 900);
      return;
    }

    if (provider === 'browser') {
      const ok = playWithBrowserFallback(text);
      if (!ok) showToast('Browser SpeechSynthesis unavailable · 浏览器不支持语音合成');
      setTimeout(clearActivePlayButton, 1200);
      return;
    }

    try {
      const blob = await fetchExternalAudioBlob(text, clipKey);
      if (activeBlobUrl) {
        URL.revokeObjectURL(activeBlobUrl);
        activeBlobUrl = null;
      }
      activeBlobUrl = URL.createObjectURL(blob);
      audioPlayer.pause();
      audioPlayer.src = activeBlobUrl;
      audioPlayer.playbackRate = state.speed;
      await audioPlayer.play();
    } catch (err) {
      // On static hosting (e.g. GitHub Pages) for dynamically composed custom sentences, fall back cleanly to browser TTS
      if (playWithBrowserFallback(text)) {
        setTimeout(clearActivePlayButton, 1400);
      } else {
        clearActivePlayButton();
        showToast(`Audio unavailable (${err.message})`, 2800);
      }
    }
  }

  async function precacheAllAudio() {
    const progEl = document.getElementById('precacheProgress');
    const btn = document.getElementById('btnPrecacheAudio');
    if (!progEl || !btn) return;

    const jobs = [];
    DATA.forEach((item) => {
      jobs.push({ text: item.ttsLetter, clipKey: `${item.id}-letter` });
      jobs.push({ text: item.word.ko, clipKey: `${item.id}-word` });
      jobs.push({ text: item.starterSentence.ko, clipKey: `${item.id}-starter` });
      jobs.push({ text: item.dailySentence.ko, clipKey: `${item.id}-daily` });
    });
    SYL_C.forEach((c) => {
      SYL_V.forEach((v) => {
        jobs.push({ text: composeHangeulBlock(c.lIdx, v.vIdx), clipKey: `syl-${c.lIdx}-${v.vIdx}` });
      });
    });
    NUMBERS.native.forEach((n) => {
      jobs.push({ text: n.ko, clipKey: n.id });
      jobs.push({ text: n.exampleKo, clipKey: `${n.id}-ex` });
    });
    NUMBERS.sino.forEach((n) => {
      jobs.push({ text: n.ko, clipKey: n.id });
      jobs.push({ text: n.exampleKo, clipKey: `${n.id}-ex` });
    });
    RESTAURANT.menu.forEach((m) => {
      jobs.push({ text: m.ko, clipKey: m.id });
    });
    RESTAURANT.phrases.forEach((p) => {
      jobs.push({ text: p.ko, clipKey: p.id });
    });

    btn.disabled = true;
    progEl.hidden = false;
    let done = 0;
    let failed = 0;

    for (const job of jobs) {
      progEl.textContent = `Caching 正在缓存: ${done} / ${jobs.length} (Failed 失败: ${failed})`;
      try {
        await fetchExternalAudioBlob(job.text, job.clipKey);
      } catch (_) {
        failed++;
      }
      done++;
    }

    progEl.textContent = `Done 完成: ${done - failed} / ${jobs.length} clips cached offline!`;
    btn.disabled = false;
    checkServerStatus();
  }

  // ==================== FILTERING & PROGRESS ====================
  function getFilteredItems() {
    return DATA.filter((item) => {
      if (state.filter === 'consonant') return item.type === 'consonant';
      if (state.filter === 'vowel') return item.type === 'vowel';
      if (state.filter === 'unlearned') return !learnedSet.has(item.id);
      if (state.filter === 'learned') return learnedSet.has(item.id);
      return true;
    });
  }

  function updateCountsAndProgress() {
    const total = DATA.length;
    const learnedCount = DATA.filter((d) => learnedSet.has(d.id)).length;
    const consonantCount = DATA.filter((d) => d.type === 'consonant').length;
    const vowelCount = DATA.filter((d) => d.type === 'vowel').length;

    document.getElementById('masteredCount').textContent = String(learnedCount);
    const mobileBadge = document.getElementById('mobileMasteredBadge');
    if (mobileBadge) mobileBadge.textContent = `${learnedCount}/${total}`;
    document.getElementById('progressFill').style.width = `${Math.round((learnedCount / total) * 100)}%`;
    document.getElementById('progressBarTrack').setAttribute('aria-valuenow', String(learnedCount));

    document.getElementById('countAll').textContent = String(total);
    document.getElementById('countConsonant').textContent = String(consonantCount);
    document.getElementById('countVowel').textContent = String(vowelCount);
    document.getElementById('countUnlearned').textContent = String(total - learnedCount);
    document.getElementById('countLearned').textContent = String(learnedCount);
  }

  function syncTrainingWheelsUI() {
    const { pronunciation, meaning } = state.hints;
    const isHangeulOnly = !pronunciation && !meaning;

    const map = [
      ['togglePronunciation', pronunciation],
      ['toggleMeaning', meaning],
      ['toggleHangeulOnly', isHangeulOnly]
    ];
    for (const [id, active] of map) {
      const el = document.getElementById(id);
      if (el) {
        el.classList.toggle('active', active);
        el.setAttribute('aria-pressed', String(active));
      }
    }

    const speedBtn = document.getElementById('toggleSpeed');
    if (speedBtn) {
      speedBtn.textContent = state.speed < 1 ? '0.75x 慢速' : '1.0x 常速';
    }
  }

  // ==================== PEEKABLE & INTERLINEAR GLOSS RENDERING ====================
  function renderPeekable(fieldKey, isVisible, contentHtml, peekLabel = 'Tap to peek · 点按查看') {
    const revealed = isVisible || peekedFields.has(fieldKey);
    if (revealed) {
      return `<span class="peekable" data-peek-field="${escapeHtml(fieldKey)}">${contentHtml}</span>`;
    }
    return `<span class="peekable is-hidden" role="button" tabindex="0" data-peek-field="${escapeHtml(fieldKey)}">${escapeHtml(peekLabel)}</span>`;
  }

  function renderGlossSentence(itemId, kind, sentenceObj) {
    const meaningVisible = state.hints.meaning;
    const tokensHtml = sentenceObj.gloss
      .map((tok, idx) => {
        const tokKey = `${itemId}:${kind}:${idx}`;
        const isPeeked = peekedTokens.has(tokKey);
        const showGloss = meaningVisible || isPeeked;
        const classes = [
          'gloss-token',
          tok.target ? 'is-target' : '',
          !showGloss ? 'gloss-hidden' : '',
          !meaningVisible && isPeeked ? 'gloss-peeked' : ''
        ]
          .filter(Boolean)
          .join(' ');

        const zhText = showGloss ? tok.zh : '···';
        return `
          <button type="button" class="${classes}" data-peek-token="${escapeHtml(tokKey)}" title="Tap to peek Chinese meaning · 点按查看词义">
            <span class="gloss-ko">${escapeHtml(tok.w)}</span>
            <span class="gloss-zh">${escapeHtml(zhText)}</span>
          </button>
        `;
      })
      .join('');

    return `<div class="gloss-sentence">${tokensHtml}</div>`;
  }

  function renderSentenceBlock(item, kind, titleText, sentenceObj, customClipKey) {
    const clipKey = customClipKey || `${item.id}-${kind}`;
    const pronHtml = renderPeekable(
      `${item.id}:${kind}:pron`,
      state.hints.pronunciation,
      escapeHtml(sentenceObj.pinyin),
      'Pronunciation 发音 · 点按查看'
    );
    const meaningHtml = renderPeekable(
      `${item.id}:${kind}:meaning`,
      state.hints.meaning,
      `<span class="meaning-zh">${escapeHtml(sentenceObj.meaningZh)}</span> · <span class="meaning-en">${escapeHtml(sentenceObj.meaningEn)}</span>`,
      'Meaning 句意 · 点按查看'
    );

    return `
      <div class="study-block">
        <div class="block-header">
          <span class="block-title">${titleText}</span>
          <button class="play-btn" type="button" data-play-text="${escapeHtml(sentenceObj.ko)}" data-clip-key="${escapeHtml(clipKey)}">
            ▶ Play 朗读
          </button>
        </div>
        ${renderGlossSentence(item.id, kind, sentenceObj)}
        <div class="meta-line">
          <span class="meta-pill">${pronHtml}</span>
        </div>
        <div class="sentence-meanings">${meaningHtml}</div>
      </div>
    `;
  }

  // ==================== VIEW 1: LETTERS (1 CARD PER SCREEN) ====================
  function renderCardsView(shouldScrollRibbon = true) {
    const ribbon = document.getElementById('jamoRibbon');
    const stage = document.getElementById('cardsGrid');
    const items = getFilteredItems();

    if (state.cardIndex >= items.length) state.cardIndex = 0;
    if (state.cardIndex < 0) state.cardIndex = Math.max(0, items.length - 1);

    const activeItem = items[state.cardIndex] || null;

    ribbon.innerHTML = DATA.map((item) => {
      const cls = [
        'ribbon-pill',
        item.type,
        learnedSet.has(item.id) ? 'learned' : '',
        activeItem && activeItem.id === item.id ? 'active-pill' : ''
      ]
        .filter(Boolean)
        .join(' ');
      return `<button type="button" class="${cls}" data-jump-id="${escapeHtml(item.id)}" title="${escapeHtml(item.nameZh)}">${escapeHtml(item.jamo)}</button>`;
    }).join('');

    if (shouldScrollRibbon) {
      const activePill = ribbon.querySelector('.active-pill');
      if (activePill && activePill.scrollIntoView) {
        activePill.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    }

    if (!activeItem) {
      stage.innerHTML = `
        <div class="empty-state">
          <p><strong>No characters match this filter · 当前筛选暂无字母</strong></p>
          <p>Switch back to <em>All 全部</em> to view all 24 basic Hangeul characters.</p>
        </div>
      `;
      return;
    }

    const item = activeItem;
    const isLearned = learnedSet.has(item.id);
    const typeLabel = item.type === 'consonant' ? 'Consonant 辅音' : 'Vowel 元音';

    const jamoPinyin = renderPeekable(`${item.id}:pinyin`, state.hints.pronunciation, escapeHtml(item.pinyin));
    const jamoRoman = renderPeekable(`${item.id}:roman`, state.hints.pronunciation, escapeHtml(item.roman));
    const wordPron = renderPeekable(`${item.id}:word:pron`, state.hints.pronunciation, escapeHtml(item.word.pinyin), 'Pronunciation 发音 · 点按查看');
    const wordMeaning = renderPeekable(
      `${item.id}:word:meaning`,
      state.hints.meaning,
      `<strong>${escapeHtml(item.word.meaningZh)}</strong> · ${escapeHtml(item.word.meaningEn)}`,
      'Meaning 词义 · 点按查看'
    );

    const pagerHtml = `
      <div class="card-pager">
        <button class="pager-btn" type="button" data-card-step="-1" ${items.length <= 1 ? 'disabled' : ''}>← Prev 上一个</button>
        <span class="pager-status">${state.cardIndex + 1} / ${items.length} · ${escapeHtml(item.jamo)}</span>
        <button class="pager-btn" type="button" data-card-step="1" ${items.length <= 1 ? 'disabled' : ''}>Next 下一个 →</button>
      </div>
    `;

    stage.innerHTML = `
      ${pagerHtml}
      <article class="jamo-card type-${item.type} ${isLearned ? 'is-learned' : ''}" id="card-${escapeHtml(item.id)}">
        <div class="card-head">
          <div class="jamo-hero-wrap">
            <div class="jamo-glyph-box">${escapeHtml(item.jamo)}</div>
            <div class="jamo-meta">
              <span class="type-badge">${typeLabel}</span>
              <h2 class="jamo-title">${escapeHtml(item.nameKo)}</h2>
              <span class="jamo-sub-name">${escapeHtml(item.nameZh)} · ${escapeHtml(item.nameEn)}</span>
            </div>
          </div>
          <div class="card-head-actions">
            <button class="play-btn" type="button" data-play-text="${escapeHtml(item.ttsLetter)}" data-clip-key="${escapeHtml(item.id)}-letter">
              ▶ Play 朗读
            </button>
            <button class="master-btn ${isLearned ? 'active' : ''}" type="button" data-toggle-learned="${escapeHtml(item.id)}">
              ${isLearned ? '✓ Mastered 已掌握' : '○ Mark 标记掌握'}
            </button>
          </div>
        </div>

        <div class="bridge-grid">
          <div class="bridge-box">
            <span class="bridge-label">Pinyin Approx · 拼音近似</span>
            <div class="bridge-val">${jamoPinyin}</div>
          </div>
          <div class="bridge-box">
            <span class="bridge-label">Romanization · 罗马音</span>
            <div class="bridge-val">${jamoRoman}</div>
          </div>
          <div class="bridge-box full-span">
            <span class="bridge-label">English Sound Anchor · 英语发音参考</span>
            <div class="bridge-val">${escapeHtml(item.englishAnchor)}</div>
          </div>
        </div>

        <div class="notes-box">
          <p class="note-line"><span class="note-tag">中文</span>${escapeHtml(item.noteZh)}</p>
          <p class="note-line en"><span class="note-tag">EN</span>${escapeHtml(item.noteEn)}</p>
        </div>

        <div class="study-block">
          <div class="block-header">
            <span class="block-title">Example Word · 示例词</span>
            <button class="play-btn" type="button" data-play-text="${escapeHtml(item.word.ko)}" data-clip-key="${escapeHtml(item.id)}-word">
              ▶ Play 朗读
            </button>
          </div>
          <div class="word-row">
            <span class="word-ko">${escapeHtml(item.word.ko)}</span>
            <span class="meta-pill">${wordPron}</span>
          </div>
          <div class="sentence-meanings">${wordMeaning}</div>
        </div>

        ${renderSentenceBlock(item, 'starter', 'Starter Sentence · 基础例句', item.starterSentence)}
        ${renderSentenceBlock(item, 'daily', 'Daily / Vlog Sentence · 日常例句', item.dailySentence)}
      </article>
      ${pagerHtml}
    `;
  }

  // ==================== VIEW 2: FLASHCARDS ====================
  function renderFlashcardsView() {
    const stage = document.getElementById('flashcardStage');
    const items = getFilteredItems();

    if (items.length === 0) {
      stage.innerHTML = `<div class="empty-state"><p><strong>No cards in this filter · 当前筛选下没有闪卡</strong></p></div>`;
      return;
    }

    if (fcIndex >= items.length) fcIndex = 0;
    if (fcIndex < 0) fcIndex = items.length - 1;

    const item = items[fcIndex];
    const isLearned = learnedSet.has(item.id);
    const typeLabel = item.type === 'consonant' ? 'Consonant 辅音' : 'Vowel 元音';

    stage.innerHTML = `
      <div class="fc-topbar">
        <span>Card 卡片 ${fcIndex + 1} / ${items.length}</span>
        <span>${isLearned ? '✓ Mastered 已掌握' : '○ Learning 学习中'}</span>
      </div>

      <div class="fc-card type-${item.type}" id="fcCardBody">
        <div class="fc-front">
          <span class="type-badge">${typeLabel}</span>
          <div class="fc-big-jamo">${escapeHtml(item.jamo)}</div>
          <button class="play-btn" type="button" data-play-text="${escapeHtml(item.ttsLetter)}" data-clip-key="${escapeHtml(item.id)}-letter">
            ▶ Play Sound 听发音
          </button>
          <div class="fc-hint-text">
            ${fcFlipped ? 'Tap card to hide · 点击收起背面' : 'Tap anywhere on card to reveal · 点击卡片翻转查看'}
          </div>
        </div>

        ${
          fcFlipped
            ? `
          <div class="fc-back">
            <div class="bridge-grid">
              <div class="bridge-box">
                <span class="bridge-label">Pinyin 拼音</span>
                <div class="bridge-val">${escapeHtml(item.pinyin)}</div>
              </div>
              <div class="bridge-box">
                <span class="bridge-label">Roman 罗马音</span>
                <div class="bridge-val">${escapeHtml(item.roman)}</div>
              </div>
              <div class="bridge-box full-span">
                <span class="bridge-label">English Anchor 英语参考</span>
                <div class="bridge-val">${escapeHtml(item.englishAnchor)}</div>
              </div>
            </div>
            <div class="notes-box">
              <p class="note-line"><span class="note-tag">中文</span>${escapeHtml(item.noteZh)}</p>
              <p class="note-line en"><span class="note-tag">EN</span>${escapeHtml(item.noteEn)}</p>
            </div>
            <div class="study-block">
              <div class="block-header">
                <span class="block-title">Word 示例词: ${escapeHtml(item.word.ko)} (${escapeHtml(item.word.meaningZh)})</span>
                <button class="play-btn" type="button" data-play-text="${escapeHtml(item.word.ko)}" data-clip-key="${escapeHtml(item.id)}-word">▶ Play</button>
              </div>
            </div>
            ${renderSentenceBlock(item, 'daily', 'Daily / Vlog Sentence · 日常例句', item.dailySentence)}
          </div>
        `
            : ''
        }
      </div>

      <div class="fc-actions">
        <button class="btn-fc" type="button" id="fcPrevBtn">← Prev 上一张</button>
        <button class="btn-fc again" type="button" id="fcAgainBtn">Practice Again 再练</button>
        <button class="btn-fc gotit" type="button" id="fcGotItBtn">✓ Got It 已掌握</button>
      </div>
    `;
  }

  // ==================== VIEW 3: QUIZ ====================
  function nextQuizQuestion() {
    const pool = DATA;
    const target = pool[Math.floor(Math.random() * pool.length)];
    const distractors = pool.filter((x) => x.id !== target.id).sort(() => Math.random() - 0.5).slice(0, 3);
    quizState.current = target;
    quizState.options = [target, ...distractors].sort(() => Math.random() - 0.5);
    quizState.answered = null;
    renderQuizView();
  }

  function renderQuizView() {
    const stage = document.getElementById('quizStage');
    if (!quizState.current) {
      nextQuizQuestion();
      return;
    }

    const q = quizState.current;
    const isWord = quizState.kind === 'word';
    const promptText = isWord ? q.word.ko : q.ttsLetter;
    const promptClip = isWord ? `${q.id}-word` : `${q.id}-letter`;

    stage.innerHTML = `
      <div class="quiz-card">
        <div class="fc-topbar">
          <span>Score 得分: <strong>${quizState.score}</strong> / ${quizState.total} · Streak 连对: <strong>${quizState.streak}</strong></span>
          <button class="toggle-chip ${isWord ? 'active' : ''}" type="button" id="quizToggleKind">
            ${isWord ? 'Mode: Words 词汇听辨' : 'Mode: Jamo 字母听辨'}
          </button>
        </div>

        <div class="quiz-prompt-box">
          <div style="font-size: 0.84rem; color: var(--text-muted); font-weight: 700;">
            Listen and choose the matching Korean · 听发音并选出正确的韩文
          </div>
          <button class="play-btn" type="button" data-play-text="${escapeHtml(promptText)}" data-clip-key="${escapeHtml(promptClip)}" style="font-size: 0.92rem; padding: 10px 18px;">
            ▶ Play Audio 播放题目发音
          </button>
        </div>

        <div class="quiz-options">
          ${quizState.options
            .map((opt) => {
              let cls = 'quiz-opt';
              if (quizState.answered) {
                if (opt.id === q.id) cls += ' correct';
                else if (opt.id === quizState.answered) cls += ' wrong';
              }
              return `
                <button class="${cls}" type="button" data-quiz-choice="${escapeHtml(opt.id)}" ${quizState.answered ? 'disabled' : ''}>
                  <span class="opt-jamo">${escapeHtml(isWord ? opt.word.ko : opt.jamo)}</span>
                  <span style="font-size: 0.76rem; color: var(--text-muted);">
                    ${quizState.answered ? escapeHtml(isWord ? `${opt.word.meaningZh} · ${opt.word.pinyin}` : `${opt.pinyin} · ${opt.roman}`) : (isWord ? '' : opt.type === 'consonant' ? 'Consonant 辅音' : 'Vowel 元音')}
                  </span>
                </button>
              `;
            })
            .join('')}
        </div>

        ${
          quizState.answered
            ? `
          <div class="notes-box">
            <p class="note-line">
              <strong>${quizState.answered === q.id ? '✓ Correct! 回答正确' : '✕ Not quite 再听听看'}</strong>
              — ${escapeHtml(q.jamo)} (${escapeHtml(q.pinyin)}) · ${escapeHtml(q.word.ko)} (${escapeHtml(q.word.meaningZh)})
            </p>
            <p class="note-line en">${escapeHtml(q.noteZh)}</p>
          </div>
          <button class="btn-primary" type="button" id="quizNextBtn">Next Question 下一题 →</button>
        `
            : ''
        }
      </div>
    `;
  }

  // ==================== VIEW 4: SYLLABLE LAB ====================
  function composeHangeulBlock(lIdx, vIdx) {
    return String.fromCharCode(0xac00 + (lIdx * 21 + vIdx) * 28);
  }

  function renderSyllableView() {
    const stage = document.getElementById('syllableStage');
    const c = SYL_C[state.syllable.cIdx] || SYL_C[0];
    const v = SYL_V[state.syllable.vIdx] || SYL_V[0];
    const combined = composeHangeulBlock(c.lIdx, v.vIdx);
    const roman = `${c.roman}${v.roman}`;
    const pinyin = `${c.pinyin ? c.pinyin + '-' : ''}${v.pinyin}`;

    stage.innerHTML = `
      <div class="syllable-card">
        <div>
          <h2 style="margin: 0 0 4px; font-size: 1.05rem;">Syllable Lab · 韩文拼字实验室</h2>
          <p style="margin: 0; font-size: 0.8rem; color: var(--text-muted);">
            Combine any consonant + vowel block and tap Play to hear the offline female voice.
          </p>
        </div>

        <div class="syllable-result">
          <div class="syllable-formula">
            <span class="syl-part c">${escapeHtml(c.jamo)}</span>
            <strong>+</strong>
            <span class="syl-part v">${escapeHtml(v.jamo)}</span>
            <strong>=</strong>
            <span class="syl-combined">${escapeHtml(combined)}</span>
          </div>
          <div style="display: flex; flex-direction: column; gap: 6px; align-items: flex-start;">
            ${state.hints.pronunciation ? `<span class="meta-pill"><strong>${escapeHtml(pinyin)}</strong></span>` : ''}
            <button class="play-btn" type="button" data-play-text="${escapeHtml(combined)}" data-clip-key="syl-${c.lIdx}-${v.vIdx}" style="font-size: 0.88rem; padding: 8px 15px;">
              ▶ Play 朗读 “${escapeHtml(combined)}”
            </button>
          </div>
        </div>

        <div>
          <div class="control-label" style="margin-bottom: 8px;">1. Consonant · 辅音</div>
          <div class="picker-grid">
            ${SYL_C.map((item, idx) => `<button type="button" class="picker-btn c ${idx === state.syllable.cIdx ? 'active' : ''}" data-syl-c="${idx}">${escapeHtml(item.jamo)}</button>`).join('')}
          </div>
        </div>

        <div>
          <div class="control-label" style="margin-bottom: 8px;">2. Vowel · 元音</div>
          <div class="picker-grid">
            ${SYL_V.map((item, idx) => `<button type="button" class="picker-btn v ${idx === state.syllable.vIdx ? 'active' : ''}" data-syl-v="${idx}">${escapeHtml(item.jamo)}</button>`).join('')}
          </div>
        </div>
      </div>
    `;
  }

  // ==================== VIEW 5: NUMBERS LEARNING ====================
  const COUNTER_UNITS = [
    { ko: '개', pinyin: 'gae', roman: 'gae', zh: '个 (通用量词)', en: 'items' },
    { ko: '그릇', pinyin: 'geu-reut', roman: 'geureut', zh: '碗 (汤/拌饭)', en: 'bowls' },
    { ko: '병', pinyin: 'byeong', roman: 'byeong', zh: '瓶 (酒/饮料)', en: 'bottles' },
    { ko: '명', pinyin: 'myeong', roman: 'myeong', zh: '位/人 (进店几人)', en: 'people' },
    { ko: '인분', pinyin: 'in-bun', roman: 'inbun', zh: '人份 (烤肉几份)', en: 'servings' }
  ];

  const NATIVE_COUNTS = [
    { n: 1, counter: '한', pinyin: 'han', roman: 'han' },
    { n: 2, counter: '두', pinyin: 'du', roman: 'du' },
    { n: 3, counter: '세', pinyin: 'se', roman: 'se' },
    { n: 4, counter: '네', pinyin: 'ne', roman: 'ne' },
    { n: 5, counter: '다섯', pinyin: 'da-seot', roman: 'daseot' },
    { n: 6, counter: '여섯', pinyin: 'yeo-seot', roman: 'yeoseot' },
    { n: 7, counter: '일곱', pinyin: 'il-gop', roman: 'ilgop' },
    { n: 8, counter: '여덟', pinyin: 'yeo-deol', roman: 'yeodeol' },
    { n: 9, counter: '아홉', pinyin: 'a-hop', roman: 'ahop' },
    { n: 10, counter: '열', pinyin: 'yeol', roman: 'yeol' }
  ];

  function renderNumbersView() {
    const stage = document.getElementById('numbersStage');
    const tab = state.numbersTab || 'native';

    const headerHtml = `
      <div class="section-header-card">
        <h2>Numbers · 韩语数字双系统</h2>
        <p class="section-sub">
          Tap a number below to study one at a time, or use <strong>Counter 点餐计数</strong> to practice dish &amp; people counters.
        </p>
        <div class="subtab-row">
          <button type="button" class="subtab-btn ${tab === 'native' ? 'active' : ''}" data-num-tab="native">Native 固有数词</button>
          <button type="button" class="subtab-btn ${tab === 'sino' ? 'active' : ''}" data-num-tab="sino">Sino 汉字词</button>
          <button type="button" class="subtab-btn ${tab === 'lab' ? 'active' : ''}" data-num-tab="lab">Counter 点餐计数</button>
        </div>
      </div>
    `;

    if (tab === 'lab') {
      const labCountObj = NATIVE_COUNTS.find((x) => x.n === state.numLab.count) || NATIVE_COUNTS[1];
      const labUnitObj = COUNTER_UNITS[state.numLab.unitIdx] || COUNTER_UNITS[1];
      const labKo = `${labCountObj.counter} ${labUnitObj.ko}`;
      const labPinyin = `${labCountObj.pinyin} ${labUnitObj.pinyin}`;
      const labRoman = `${labCountObj.roman} ${labUnitObj.roman}`;

      stage.innerHTML = `
        ${headerHtml}
        <div class="counter-lab">
          <div style="font-size: 0.84rem; font-weight: 800;">Interactive Counter · 实景点餐量词组合</div>
          <div class="picker-grid">
            ${NATIVE_COUNTS.map((c) => `<button type="button" class="picker-btn c ${c.n === state.numLab.count ? 'active' : ''}" data-num-count="${c.n}">${c.n}</button>`).join('')}
          </div>
          <div class="subtab-row">
            ${COUNTER_UNITS.map((u, idx) => `<button type="button" class="subtab-btn ${idx === state.numLab.unitIdx ? 'active' : ''}" data-num-unit="${idx}">${escapeHtml(u.ko)} · ${escapeHtml(u.zh)}</button>`).join('')}
          </div>
          <div class="counter-output">
            <div>
              <div class="num-ko">${escapeHtml(labKo)} 주세요.</div>
              <div class="meta-line" style="margin-top: 4px;">
                ${state.hints.pronunciation ? `<span class="meta-pill">${escapeHtml(labPinyin)} ju-se-yo</span>` : ''}
                ${state.hints.meaning ? `<span class="meta-pill">${labCountObj.n} ${escapeHtml(labUnitObj.zh)} (${labCountObj.n} ${escapeHtml(labUnitObj.en)}, please)</span>` : ''}
              </div>
            </div>
            <button class="play-btn" type="button" data-play-text="${escapeHtml(labKo + ' 주세요.')}">▶ Play 朗读</button>
          </div>
        </div>
      `;
      return;
    }

    const list = tab === 'sino' ? NUMBERS.sino : NUMBERS.native;
    let curIdx = tab === 'sino' ? (state.numSinoIndex || 0) : (state.numNativeIndex || 0);
    if (curIdx >= list.length) curIdx = 0;
    if (curIdx < 0) curIdx = Math.max(0, list.length - 1);

    const item = list[curIdx];
    const pField = renderPeekable(`${item.id}:p`, state.hints.pronunciation, escapeHtml(item.pinyin), 'Pronunciation 发音 · 点按查看');
    const mField = renderPeekable(
      `${item.id}:m`,
      state.hints.meaning,
      `<strong>${escapeHtml(item.exampleZh)}</strong> · ${escapeHtml(item.exampleEn)}`,
      'Meaning 句意 · 点按查看'
    );

    const selectorHtml = `
      <div class="num-selector-grid">
        ${list
          .map(
            (entry, idx) => `
          <button type="button" class="num-select-pill ${idx === curIdx ? 'active' : ''}" data-num-select="${idx}">
            <span class="num-select-digit">${escapeHtml(entry.num)}</span>
            <span class="num-select-ko">${escapeHtml(entry.ko)}</span>
          </button>
        `
          )
          .join('')}
      </div>
    `;

    const pagerHtml = `
      <div class="card-pager">
        <button class="pager-btn" type="button" data-num-step="-1">← Prev 上一个</button>
        <span class="pager-status">${curIdx + 1} / ${list.length} · ${escapeHtml(item.num)} (${escapeHtml(item.ko)})</span>
        <button class="pager-btn" type="button" data-num-step="1">Next 下一个 →</button>
      </div>
    `;

    stage.innerHTML = `
      ${headerHtml}
      ${selectorHtml}
      <div class="single-card-stage">
        ${pagerHtml}
        <div class="num-card single-num-card">
          <div class="num-card-top">
            <div class="num-badge-wrap">
              <span class="num-digit big">${escapeHtml(item.num)}</span>
              <div>
                <div class="num-ko big">${escapeHtml(item.ko)}</div>
                ${item.counterKo && item.counterKo !== item.ko ? `<span class="num-counter-pill">量词前 → ${escapeHtml(item.counterKo)}</span>` : ''}
                <div style="font-size: 0.78rem; color: var(--text-muted); margin-top: 2px;">${escapeHtml(item.english)}</div>
              </div>
            </div>
            <button class="play-btn" type="button" data-play-text="${escapeHtml(item.ko)}" data-clip-key="${escapeHtml(item.id)}">▶ Play 朗读</button>
          </div>

          <div class="meta-line">
            <span class="meta-pill">${pField}</span>
          </div>

          <div class="notes-box">
            <p class="note-line"><span class="note-tag">中文</span>${escapeHtml(item.noteZh)}</p>
            <p class="note-line en"><span class="note-tag">EN</span>${escapeHtml(item.noteEn)}</p>
          </div>

          <div class="study-block">
            <div class="block-header">
              <span class="block-title">Example · 实用例句</span>
              <button class="play-btn" type="button" data-play-text="${escapeHtml(item.exampleKo)}" data-clip-key="${escapeHtml(item.id)}-ex">▶ Play 朗读</button>
            </div>
            <div style="font-family: var(--font-ko); font-size: 1.12rem; font-weight: 700; color: var(--consonant);">
              ${escapeHtml(item.exampleKo)}
            </div>
            <div class="sentence-meanings">${mField}</div>
          </div>
        </div>
      </div>
    `;
  }

  // ==================== VIEW 6: KONG SARANG RESTAURANT ORDER ====================
  function qtyToNativeCounter(qty, unitKo) {
    const found = NATIVE_COUNTS.find((x) => x.n === qty);
    if (qty === 1 && unitKo === '개') return '하나';
    if (found) return `${found.counter} ${unitKo}`;
    return `${qty} ${unitKo}`;
  }

  function qtyToPinyin(qty, unitKo) {
    const found = NATIVE_COUNTS.find((x) => x.n === qty);
    const unitPinyinMap = { '그릇': 'geu-reut', '인분': 'in-bun', '병': 'byeong', '개': 'gae' };
    if (qty === 1 && unitKo === '개') return 'ha-na';
    return `${found ? found.pinyin : qty} ${unitPinyinMap[unitKo] || ''}`;
  }

  function buildOrderSummary() {
    const cartEntries = state.restCart
      .map((c) => {
        const dish = RESTAURANT.menu.find((m) => m.id === c.id);
        return dish ? { dish, qty: c.qty } : null;
      })
      .filter(Boolean);

    if (cartEntries.length === 0) return null;

    const totalUsd = cartEntries.reduce((sum, e) => sum + e.dish.price * e.qty, 0);
    const hasTofuSoup = cartEntries.some((e) => e.dish.cat === 'tofu');

    const partsKo = cartEntries.map((e) => `${e.dish.ko} ${qtyToNativeCounter(e.qty, e.dish.unitKo)}`);
    const partsPinyin = cartEntries.map((e) => `${e.dish.pinyin} ${qtyToPinyin(e.qty, e.dish.unitKo)}`);
    const partsZh = cartEntries.map((e) => `${e.qty}${e.dish.unitZh}${e.dish.zh}`);

    const spiceNoteKo = hasTofuSoup ? ` 순두부는 ${state.restSpice} 해 주세요.` : '';
    const spicePinyinMap = { '안 맵게': 'an maep-ge', '덜 맵게': 'deol maep-ge', '보통': 'bo-tong-eu-lo', '아주 맵게': 'a-ju maep-ge' };
    const spiceZhMap = { '안 맵게': '不辣', '덜 맵게': '微辣/少辣', '보통': '中辣/正常辣', '아주 맵게': '特辣' };

    const sentenceKo = `안녕하세요! ${partsKo.join(', ')} 주세요.${spiceNoteKo}`;
    const sentencePinyin = `an-nyeong-ha-se-yo! ${partsPinyin.join(', ')} ju-se-yo.${hasTofuSoup ? ` sun-du-bu-neun ${spicePinyinMap[state.restSpice] || ''} hae ju-se-yo.` : ''}`;
    const sentenceZh = `您好！请给我 ${partsZh.join('、')}。${hasTofuSoup ? `嫩豆腐煲请做${spiceZhMap[state.restSpice] || ''}。` : ''}`;

    return { cartEntries, totalUsd, hasTofuSoup, sentenceKo, sentencePinyin, sentenceZh };
  }

  function renderRestaurantView() {
    const stage = document.getElementById('restaurantStage');
    const activeCat = state.restCat || 'all';
    const filteredMenu = activeCat === 'all' ? RESTAURANT.menu : RESTAURANT.menu.filter((m) => m.cat === activeCat);
    const order = buildOrderSummary();

    const spiceLevels = [
      { ko: '안 맵게', label: '안 맵게 不辣 (No Spice)' },
      { ko: '덜 맵게', label: '덜 맵게 微辣 (Mild)' },
      { ko: '보통', label: '보통 中辣 (Regular)' },
      { ko: '아주 맵게', label: '아주 맵게 特辣 (Extra Spicy)' }
    ];

    stage.innerHTML = `
      <div class="section-header-card">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; flex-wrap: wrap;">
          <div>
            <h2>${escapeHtml(RESTAURANT.restaurantName)}</h2>
            <p class="section-sub">${escapeHtml(RESTAURANT.location)}</p>
          </div>
          <span class="type-badge" style="background: var(--vowel-bg); color: var(--vowel);">Real Menu 真实菜单点餐</span>
        </div>
        <div class="cat-scroll">
          ${RESTAURANT.categories
            .map((cat) => `<button type="button" class="subtab-btn ${activeCat === cat.id ? 'active' : ''}" data-rest-cat="${escapeHtml(cat.id)}">${escapeHtml(cat.label)}</button>`)
            .join('')}
        </div>
      </div>

      <!-- Interactive Order Builder -->
      <div class="order-builder">
        <div class="block-header">
          <span style="font-weight: 800; font-size: 0.92rem;">Your Korean Order · 模拟韩语点餐台</span>
          ${order ? `<strong style="color: var(--vowel);">$${order.totalUsd.toFixed(2)}</strong>` : ''}
        </div>

        ${
          order
            ? `
          <div class="order-items-list">
            ${order.cartEntries
              .map(
                ({ dish, qty }) => `
              <div class="order-line">
                <span><strong>#${escapeHtml(dish.num)} ${escapeHtml(dish.ko)}</strong> (${escapeHtml(dish.zh)})</span>
                <span class="qty-controls">
                  <button type="button" class="qty-btn" data-cart-delta="-1" data-cart-id="${escapeHtml(dish.id)}">−</button>
                  <strong>${qty}</strong>
                  <button type="button" class="qty-btn" data-cart-delta="1" data-cart-id="${escapeHtml(dish.id)}">+</button>
                </span>
              </div>
            `
              )
              .join('')}
          </div>

          ${
            order.hasTofuSoup
              ? `
            <div>
              <div class="control-label" style="margin-bottom: 5px;">Tofu Soup Spice Level · 嫩豆腐煲辣度:</div>
              <div class="spice-pills">
                ${spiceLevels
                  .map(
                    (s) =>
                      `<button type="button" class="spice-pill ${state.restSpice === s.ko ? 'active' : ''}" data-rest-spice="${escapeHtml(s.ko)}">${escapeHtml(s.label)}</button>`
                  )
                  .join('')}
              </div>
            </div>
          `
              : ''
          }

          <div class="order-sentence-box">
            <div style="font-family: var(--font-ko); font-size: 1.08rem; font-weight: 800; color: var(--consonant);">
              ${escapeHtml(order.sentenceKo)}
            </div>
            ${state.hints.pronunciation ? `<div style="font-size: 0.78rem; color: var(--text-muted);">${escapeHtml(order.sentencePinyin)}</div>` : ''}
            ${state.hints.meaning ? `<div style="font-size: 0.8rem; font-weight: 600;">${escapeHtml(order.sentenceZh)}</div>` : ''}
            <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-top: 4px;">
              <button class="play-btn" type="button" data-play-text="${escapeHtml(order.sentenceKo)}">▶ Play Full Order 朗读整单</button>
              <button class="btn-secondary" type="button" id="btnClearCart" style="padding: 5px 10px; font-size: 0.75rem;">Clear 清空</button>
            </div>
          </div>
        `
            : `<p class="section-sub">Tap <strong>+ Add 点这个</strong> on any dish below to build a spoken Korean order sentence.</p>`
        }
      </div>

      <!-- Menu Items Grid -->
      <div class="menu-grid">
        ${filteredMenu
          .map((m) => {
            const pHtml = renderPeekable(`${m.id}:p`, state.hints.pronunciation, escapeHtml(m.pinyin), 'Pronunciation 发音 · 点按查看');
            const mHtml = renderPeekable(`${m.id}:m`, state.hints.meaning, `<strong>${escapeHtml(m.zh)}</strong> · ${escapeHtml(m.en)}`, 'Meaning 菜名 · 点按查看');
            return `
              <div class="menu-card">
                <div class="menu-head">
                  <span class="menu-num">#${escapeHtml(m.num)}</span>
                  <span class="menu-price">$${m.price.toFixed(2)}</span>
                </div>
                <div class="menu-ko">${escapeHtml(m.ko)}</div>
                <div class="meta-line"><span class="meta-pill">${pHtml}</span></div>
                <div class="sentence-meanings">${mHtml}</div>
                <div class="menu-actions">
                  <button class="play-btn" type="button" data-play-text="${escapeHtml(m.ko)}" data-clip-key="${escapeHtml(m.id)}">▶ Play 朗读</button>
                  <button class="add-order-btn" type="button" data-cart-delta="1" data-cart-id="${escapeHtml(m.id)}">+ Add 点这个</button>
                </div>
              </div>
            `;
          })
          .join('')}
      </div>

      <!-- Essential Kong Sarang Ordering Phrases -->
      <div class="section-header-card">
        <h2 style="font-size: 0.98rem;">Essential Ordering Phrases · 餐厅点餐高频句</h2>
      </div>
      <div class="phrases-grid">
        ${RESTAURANT.phrases
          .map(
            (p) => `
          <div class="phrase-card">
            ${renderSentenceBlock({ id: p.id }, 'phrase', escapeHtml(p.title), p, p.id)}
          </div>
        `
          )
          .join('')}
      </div>
    `;
  }

  // ==================== MASTER RENDER & NAVIGATION ====================
  function renderActiveView() {
    updateCountsAndProgress();
    syncTrainingWheelsUI();

    const layout = document.getElementById('appLayout');
    if (layout) {
      layout.classList.toggle('sidebar-collapsed', Boolean(state.sidebarCollapsed));
    }

    const modeSections = {
      cards: 'viewCards',
      flashcards: 'viewFlashcards',
      quiz: 'viewQuiz',
      syllable: 'viewSyllable',
      numbers: 'viewNumbers',
      restaurant: 'viewRestaurant'
    };

    for (const [m, secId] of Object.entries(modeSections)) {
      const sec = document.getElementById(secId);
      if (sec) sec.hidden = state.mode !== m;
    }

    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mode === state.mode);
    });

    const mobileLabel = document.getElementById('mobileCurrentSection');
    if (mobileLabel) mobileLabel.textContent = MODE_LABELS[state.mode] || 'Letters 字母卡片';

    document.querySelectorAll('.filter-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.filter === state.filter);
    });

    const controlsBar = document.getElementById('controlsBar');
    const filterGroup = document.getElementById('filterGroup');
    const wheelsGroup = document.getElementById('trainingWheelsGroup');
    if (controlsBar) controlsBar.hidden = state.mode === 'quiz';
    if (filterGroup) filterGroup.hidden = !(state.mode === 'cards' || state.mode === 'flashcards');
    if (wheelsGroup) wheelsGroup.hidden = state.mode === 'quiz';

    if (state.mode === 'cards') renderCardsView();
    else if (state.mode === 'flashcards') renderFlashcardsView();
    else if (state.mode === 'quiz') renderQuizView();
    else if (state.mode === 'syllable') renderSyllableView();
    else if (state.mode === 'numbers') renderNumbersView();
    else if (state.mode === 'restaurant') renderRestaurantView();
  }

  function syncSettingsModalInputs() {
    const prov = document.getElementById('selectTtsProvider');
    const edgeVoice = document.getElementById('selectEdgeVoice');
    const apiKey = document.getElementById('inputApiKey');
    const shortcutName = document.getElementById('inputShortcutName');

    if (prov) prov.value = state.tts.provider || 'auto';
    if (edgeVoice) edgeVoice.value = state.tts.edgeVoice || 'ko-KR-SunHiNeural';
    if (apiKey) apiKey.value = state.tts.apiKey || '';
    if (shortcutName) shortcutName.value = state.tts.shortcutName || 'SpeakKorean';

    const p = state.tts.provider;
    document.getElementById('edgeVoiceRow').hidden = !(p === 'auto' || p === 'edge');
    document.getElementById('apiKeyRow').hidden = !(p === 'openai' || p === 'elevenlabs');
    document.getElementById('shortcutNameRow').hidden = p !== 'shortcuts';

    const ind = document.getElementById('ttsEngineIndicator');
    if (ind) ind.textContent = getActiveEngineLabel();
  }

  function openAudioModal() {
    syncSettingsModalInputs();
    checkServerStatus();
    document.getElementById('modalAudio').hidden = false;
  }

  function openIphoneModal() {
    checkServerStatus();
    document.getElementById('modalIphone').hidden = false;
  }

  function stepCard(delta) {
    const items = getFilteredItems();
    if (items.length <= 1) return;
    state.cardIndex = (state.cardIndex + delta + items.length) % items.length;
    saveState();
    renderCardsView();
  }

  function bindEvents() {
    // Collapsible Sidebar Toggle (Desktop)
    document.getElementById('btnToggleSidebar').addEventListener('click', () => {
      state.sidebarCollapsed = !state.sidebarCollapsed;
      saveState();
      renderActiveView();
    });

    // Collapsible Top Drawer Toggle (Mobile)
    document.getElementById('btnMobileMenu').addEventListener('click', () => {
      const sb = document.getElementById('navSidebar');
      const isOpen = sb.classList.toggle('mobile-open');
      document.getElementById('btnMobileMenu').setAttribute('aria-expanded', String(isOpen));
    });

    // Nav Section Selection
    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.mode = btn.dataset.mode;
        const sb = document.getElementById('navSidebar');
        sb.classList.remove('mobile-open');
        document.getElementById('btnMobileMenu').setAttribute('aria-expanded', 'false');
        saveState();
        renderActiveView();
      });
    });

    // Touch swipe on single-card stage
    let touchStartX = 0;
    let touchStartY = 0;
    const cardsStage = document.getElementById('cardsGrid');
    cardsStage.addEventListener('touchstart', (e) => {
      if (e.touches && e.touches.length === 1) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      }
    }, { passive: true });
    cardsStage.addEventListener('touchend', (e) => {
      if (!e.changedTouches || e.changedTouches.length !== 1) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        stepCard(dx < 0 ? 1 : -1);
      }
    }, { passive: true });

    // Global click delegation
    document.addEventListener('click', (e) => {
      const target = e.target;

      const playBtn = target.closest('[data-play-text]');
      if (playBtn) {
        e.stopPropagation();
        playKorean(playBtn.dataset.playText, playBtn, playBtn.dataset.clipKey || '');
        return;
      }

      const stepBtn = target.closest('[data-card-step]');
      if (stepBtn) {
        stepCard(Number(stepBtn.dataset.cardStep));
        return;
      }

      const learnBtn = target.closest('[data-toggle-learned]');
      if (learnBtn) {
        e.stopPropagation();
        const id = learnBtn.dataset.toggleLearned;
        const nowLearned = !learnedSet.has(id);
        if (nowLearned) learnedSet.add(id);
        else learnedSet.delete(id);
        saveState();
        updateCountsAndProgress();
        if (state.mode === 'cards') renderCardsView(false);
        else renderActiveView();
        showToast(nowLearned ? '✓ Marked as Mastered · 已标记掌握' : '○ Moved to To Learn · 移回待掌握', 1400);
        return;
      }

      const peekEl = target.closest('[data-peek-field]');
      if (peekEl) {
        e.stopPropagation();
        const key = peekEl.dataset.peekField;
        if (peekedFields.has(key)) peekedFields.delete(key);
        else peekedFields.add(key);
        renderActiveView();
        return;
      }

      const tokenBtn = target.closest('[data-peek-token]');
      if (tokenBtn) {
        e.stopPropagation();
        const key = tokenBtn.dataset.peekToken;
        if (peekedTokens.has(key)) peekedTokens.delete(key);
        else peekedTokens.add(key);
        renderActiveView();
        return;
      }

      const jumpBtn = target.closest('[data-jump-id]');
      if (jumpBtn) {
        const targetId = jumpBtn.dataset.jumpId;
        let items = getFilteredItems();
        let idx = items.findIndex((x) => x.id === targetId);
        if (idx === -1) {
          state.filter = 'all';
          items = getFilteredItems();
          idx = items.findIndex((x) => x.id === targetId);
        }
        if (idx !== -1) {
          state.cardIndex = idx;
          saveState();
          renderActiveView();
        }
        return;
      }

      // Flashcards
      if (target.closest('#fcCardBody')) {
        fcFlipped = !fcFlipped;
        renderFlashcardsView();
        return;
      }
      if (target.closest('#fcPrevBtn')) { fcIndex--; fcFlipped = false; renderFlashcardsView(); return; }
      if (target.closest('#fcAgainBtn')) {
        const items = getFilteredItems();
        if (items[fcIndex]) learnedSet.delete(items[fcIndex].id);
        saveState(); fcIndex++; fcFlipped = false; renderActiveView();
        return;
      }
      if (target.closest('#fcGotItBtn')) {
        const items = getFilteredItems();
        if (items[fcIndex]) learnedSet.add(items[fcIndex].id);
        saveState(); fcIndex++; fcFlipped = false; renderActiveView();
        return;
      }

      // Quiz
      const quizChoice = target.closest('[data-quiz-choice]');
      if (quizChoice && !quizState.answered) {
        const pickedId = quizChoice.dataset.quizChoice;
        quizState.answered = pickedId;
        quizState.total++;
        if (pickedId === quizState.current.id) { quizState.score++; quizState.streak++; }
        else { quizState.streak = 0; }
        renderQuizView();
        return;
      }
      if (target.closest('#quizNextBtn')) { nextQuizQuestion(); return; }
      if (target.closest('#quizToggleKind')) {
        quizState.kind = quizState.kind === 'jamo' ? 'word' : 'jamo';
        nextQuizQuestion();
        return;
      }

      // Syllable Lab
      const sylC = target.closest('[data-syl-c]');
      if (sylC) { state.syllable.cIdx = Number(sylC.dataset.sylC); saveState(); renderSyllableView(); return; }
      const sylV = target.closest('[data-syl-v]');
      if (sylV) { state.syllable.vIdx = Number(sylV.dataset.sylV); saveState(); renderSyllableView(); return; }

      // Numbers View
      const numTabBtn = target.closest('[data-num-tab]');
      if (numTabBtn) { state.numbersTab = numTabBtn.dataset.numTab; saveState(); renderNumbersView(); return; }
      const numSelBtn = target.closest('[data-num-select]');
      if (numSelBtn) {
        const idx = Number(numSelBtn.dataset.numSelect);
        if (state.numbersTab === 'sino') state.numSinoIndex = idx;
        else state.numNativeIndex = idx;
        saveState();
        renderNumbersView();
        return;
      }
      const numStepBtn = target.closest('[data-num-step]');
      if (numStepBtn) {
        const delta = Number(numStepBtn.dataset.numStep);
        const list = state.numbersTab === 'sino' ? NUMBERS.sino : NUMBERS.native;
        const cur = state.numbersTab === 'sino' ? (state.numSinoIndex || 0) : (state.numNativeIndex || 0);
        const next = (cur + delta + list.length) % list.length;
        if (state.numbersTab === 'sino') state.numSinoIndex = next;
        else state.numNativeIndex = next;
        saveState();
        renderNumbersView();
        return;
      }
      const numCountBtn = target.closest('[data-num-count]');
      if (numCountBtn) { state.numLab.count = Number(numCountBtn.dataset.numCount); saveState(); renderNumbersView(); return; }
      const numUnitBtn = target.closest('[data-num-unit]');
      if (numUnitBtn) { state.numLab.unitIdx = Number(numUnitBtn.dataset.numUnit); saveState(); renderNumbersView(); return; }

      // Restaurant View
      const restCatBtn = target.closest('[data-rest-cat]');
      if (restCatBtn) { state.restCat = restCatBtn.dataset.restCat; saveState(); renderRestaurantView(); return; }
      const restSpiceBtn = target.closest('[data-rest-spice]');
      if (restSpiceBtn) { state.restSpice = restSpiceBtn.dataset.restSpice; saveState(); renderRestaurantView(); return; }
      const cartBtn = target.closest('[data-cart-delta]');
      if (cartBtn) {
        const id = cartBtn.dataset.cartId;
        const delta = Number(cartBtn.dataset.cartDelta);
        const existing = state.restCart.find((c) => c.id === id);
        if (existing) {
          existing.qty += delta;
          if (existing.qty <= 0) state.restCart = state.restCart.filter((c) => c.id !== id);
        } else if (delta > 0) {
          state.restCart.push({ id, qty: delta });
        }
        saveState();
        renderRestaurantView();
        return;
      }
      if (target.closest('#btnClearCart')) {
        state.restCart = [];
        saveState();
        renderRestaurantView();
        return;
      }

      // Close Modals
      const closeBtn = target.closest('[data-close-modal]');
      if (closeBtn) {
        const modal = document.getElementById(closeBtn.dataset.closeModal);
        if (modal) modal.hidden = true;
        return;
      }
      if (target.classList.contains('modal-backdrop')) {
        target.hidden = true;
      }
    });

    // Filter tabs
    document.querySelectorAll('.filter-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.filter = btn.dataset.filter;
        state.cardIndex = 0;
        fcIndex = 0;
        fcFlipped = false;
        saveState();
        renderActiveView();
      });
    });

    // Training wheel toggles
    document.getElementById('togglePronunciation').addEventListener('click', () => {
      state.hints.pronunciation = !state.hints.pronunciation;
      peekedFields.clear();
      saveState();
      renderActiveView();
    });
    document.getElementById('toggleMeaning').addEventListener('click', () => {
      state.hints.meaning = !state.hints.meaning;
      peekedFields.clear();
      peekedTokens.clear();
      saveState();
      renderActiveView();
    });
    document.getElementById('toggleHangeulOnly').addEventListener('click', () => {
      const currentlyOnly = !state.hints.pronunciation && !state.hints.meaning;
      state.hints = currentlyOnly ? { pronunciation: true, meaning: true } : { pronunciation: false, meaning: false };
      peekedFields.clear();
      peekedTokens.clear();
      saveState();
      renderActiveView();
    });
    document.getElementById('toggleSpeed').addEventListener('click', () => {
      state.speed = state.speed < 1 ? 1.0 : 0.75;
      saveState();
      syncTrainingWheelsUI();
      showToast(state.speed < 1 ? 'Playback speed: 0.75x 慢速' : 'Playback speed: 1.0x 常速', 1400);
    });

    // Modals (Desktop & Mobile triggers)
    document.getElementById('btnAudioSettings').addEventListener('click', openAudioModal);
    document.getElementById('btnAudioSettingsMobile').addEventListener('click', openAudioModal);
    document.getElementById('btnIphoneSetup').addEventListener('click', openIphoneModal);
    document.getElementById('btnIphoneSetupMobile').addEventListener('click', openIphoneModal);

    document.getElementById('selectTtsProvider').addEventListener('change', (e) => {
      state.tts.provider = e.target.value;
      saveState();
      syncSettingsModalInputs();
    });
    document.getElementById('selectEdgeVoice').addEventListener('change', (e) => {
      state.tts.edgeVoice = e.target.value;
      saveState();
    });
    document.getElementById('inputApiKey').addEventListener('input', (e) => {
      state.tts.apiKey = e.target.value;
      saveState();
    });
    document.getElementById('inputShortcutName').addEventListener('input', (e) => {
      state.tts.shortcutName = e.target.value;
      saveState();
    });
    document.getElementById('btnTestAudio').addEventListener('click', (e) => {
      playKorean('안녕하세요, 만나서 반가워요.', e.currentTarget);
    });
    document.getElementById('btnPrecacheAudio').addEventListener('click', precacheAllAudio);
  }

  function registerServiceWorker() {
    if ('serviceWorker' in navigator && (location.protocol === 'http:' || location.protocol === 'https:')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  function init() {
    bindEvents();
    syncSettingsModalInputs();
    renderActiveView();
    checkServerStatus();
    registerServiceWorker();
  }

  init();
})();
