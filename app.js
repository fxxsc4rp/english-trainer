(() => {
  const STORAGE_KEY = "ang_eng_state_v1";
  const LEVELS = window.CEFR_LEVELS.map(l => l.code);

  const defaultState = {
    theme: "light",
    currentLevel: "A2",
    targetLevel: "B1",
    completedLessons: [],
    passedExams: {},
    streak: 0,
    lastActiveDate: null,
    vocab: [
      { en: "no worries", th: "ไม่เป็นไรเลย", note: "No worries, it happens all the time." },
      { en: "running low", th: "เริ่มใกล้หมด", note: "I'm running low on iron." },
      { en: "from scratch", th: "เริ่มทำจากศูนย์", note: "I built this page from scratch." }
    ]
  };

  let state = loadState();
  let speechRate = 1;
  let activeTopicFilter = "All";
  let shadowTopicFilter = "All";
  let shadowIndex = 0;
  let chatMode = "choice";
  let blindMode = false;
  let activeLesson = null;
  let activeStepIndex = 0;
  let flashIndex = 0;
  let flashFlipped = false;

  // Exam runtime
  let activeExam = null;
  let examIndex = 0;
  let examAnswers = [];
  let examRemaining = 0;
  let examTimerId = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      return { ...structuredClone(defaultState), ...JSON.parse(raw) };
    } catch {
      return structuredClone(defaultState);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }

  function touchStreak() {
    const today = new Date().toISOString().slice(0, 10);
    if (state.lastActiveDate === today) return;
    if (state.lastActiveDate) {
      const prev = new Date(state.lastActiveDate);
      const curr = new Date(today);
      const diffDays = Math.round((curr - prev) / 86400000);
      state.streak = diffDays === 1 ? state.streak + 1 : 1;
    } else {
      state.streak = 1;
    }
    state.lastActiveDate = today;
    saveState();
  }

  function setStatus(text) {
    const el = document.getElementById("footerStatus");
    if (el) el.textContent = text;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ---------------- THEME ---------------- */
  function applyTheme(theme) {
    state.theme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", state.theme);
    document.getElementById("themeIconSun").style.display = state.theme === "dark" ? "none" : "inline";
    document.getElementById("themeIconMoon").style.display = state.theme === "dark" ? "inline" : "none";
    document.getElementById("themeLabel").textContent = state.theme === "dark" ? "LIGHT" : "DARK";
    saveState();
  }

  /* ---------------- SPEECH ---------------- */
  function speak(text, rateOverride) {
    if (!("speechSynthesis" in window)) {
      setStatus("เบราว์เซอร์นี้ไม่รองรับเสียงอ่านอัตโนมัติ");
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "en-US";
    utter.rate = rateOverride ?? speechRate;
    const bar = document.getElementById("playerBarFill");
    const track = document.getElementById("playerTrack");
    track.textContent = text;
    bar.style.width = "15%";
    utter.onstart = () => { bar.style.width = "60%"; };
    utter.onend = () => { bar.style.width = "100%"; setTimeout(() => { bar.style.width = "0%"; }, 450); };
    utter.onerror = () => { bar.style.width = "0%"; };
    window.speechSynthesis.speak(utter);
  }

  function stopSpeech() {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    document.getElementById("playerBarFill").style.width = "0%";
    document.getElementById("playerTrack").textContent = "หยุดเล่นเสียงแล้ว";
  }

  /* ---------------- TABS ---------------- */
  function switchTab(tab) {
    document.querySelectorAll(".tab-btn").forEach(btn => {
      const isMatch = btn.dataset.tab === tab;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-selected", String(isMatch));
    });
    document.querySelectorAll(".tab-view").forEach(view => {
      view.classList.toggle("active", view.id === `view-${tab}`);
    });
    document.getElementById("addressUrl").textContent = `https://ang-english.local/${tab}`;
    if (tab === "chat") renderChatList();
    if (tab === "shadow") renderShadow();
    if (tab === "vocab") renderVocab();
    if (tab === "exam") renderExamLobby();
    setStatus(`Opened ${tab.toUpperCase()} view.`);
  }

  /* ---------------- SIDEBAR & HOME ---------------- */
  function renderOverview() {
    document.getElementById("topTargetBadge").textContent = state.targetLevel;
    document.getElementById("topCurrentBadge").textContent = state.currentLevel;
    document.getElementById("sidebarStreak").textContent = `${state.streak} days`;
    document.getElementById("sidebarDoneCount").textContent = `${state.completedLessons.length} / ${window.LESSONS.length}`;
    document.getElementById("sidebarVocabCount").textContent = `${state.vocab.length} words`;

    document.getElementById("homeTargetInline").textContent = state.targetLevel;
    document.getElementById("homeTargetVal").textContent = state.targetLevel;
    document.getElementById("homeCompletedVal").textContent = `${state.completedLessons.length}/${window.LESSONS.length}`;
    document.getElementById("homeVocabVal").textContent = String(state.vocab.length);

    const bestScores = Object.entries(state.passedExams);
    document.getElementById("homeBestExam").textContent = bestScores.length
      ? `${bestScores[bestScores.length - 1][0]} ${bestScores[bestScores.length - 1][1]}%`
      : "--";

    // Sidebar CEFR mini ladder
    const targetIdx = LEVELS.indexOf(state.targetLevel);
    const currentIdx = LEVELS.indexOf(state.currentLevel);
    const ladderHtml = window.CEFR_LEVELS.map((lv, idx) => {
      const cls = idx <= currentIdx ? "done" : idx === targetIdx ? "target" : "";
      return `<div class="cefr-pill ${cls}" title="${lv.name}">${lv.code}</div>`;
    }).join("");
    document.getElementById("sidebarLadder").innerHTML = ladderHtml;

    // Home CEFR detail list
    document.getElementById("homeCefrList").innerHTML = window.CEFR_LEVELS.map((lv, idx) => {
      const passed = state.passedExams[lv.code];
      const badge = passed != null
        ? `<span class="tag">PASS ${passed}%</span>`
        : lv.code === state.targetLevel
          ? `<span class="tag">TARGET</span>`
          : idx <= currentIdx
            ? `<span class="tag">READY</span>`
            : `<span class="mono-tiny">--</span>`;
      return `
        <div class="cefr-row ${lv.code === state.targetLevel ? "is-target" : ""}">
          <strong>${lv.code}</strong>
          <span>${lv.desc}</span>
          ${badge}
        </div>
      `;
    }).join("");

    // Sidebar topic quick links
    const topics = ["Minecraft", "Discord", "Web & Tech", "Everyday"];
    document.getElementById("sidebarTopics").innerHTML = topics.map(t => {
      const count = window.LESSONS.filter(l => l.topic === t).length;
      return `<button type="button" class="topic-link-btn" data-quick-topic="${escapeHtml(t)}"><span>${escapeHtml(t)}</span><span>${count}</span></button>`;
    }).join("");
    document.querySelectorAll("[data-quick-topic]").forEach(btn => {
      btn.addEventListener("click", () => {
        activeTopicFilter = btn.dataset.quickTopic;
        switchTab("chat");
        document.getElementById("chatWorkspace").style.display = "none";
      });
    });
  }

  /* ---------------- CHAT LAB ---------------- */
  function renderTopicChips(containerId, active, onPick) {
    const topics = ["All", "Minecraft", "Discord", "Web & Tech", "Everyday"];
    const el = document.getElementById(containerId);
    el.innerHTML = topics.map(t =>
      `<button type="button" class="btn btn-sm ${t === active ? "active" : ""}" data-topic="${escapeHtml(t)}">${escapeHtml(t)}</button>`
    ).join("");
    el.querySelectorAll("button").forEach(btn => btn.addEventListener("click", () => onPick(btn.dataset.topic)));
  }

  function renderChatList() {
    renderTopicChips("chatTopicFilter", activeTopicFilter, topic => {
      activeTopicFilter = topic;
      renderChatList();
    });

    const filtered = activeTopicFilter === "All"
      ? window.LESSONS
      : window.LESSONS.filter(l => l.topic === activeTopicFilter);

    document.getElementById("chatLessonBadge").textContent = `${filtered.length} บทสนทนา`;
    document.getElementById("chatLessonList").innerHTML = filtered.map(lesson => {
      const done = state.completedLessons.includes(lesson.id);
      return `
        <article class="lesson-card" data-lesson="${lesson.id}">
          <div class="lesson-card-top">
            <span class="tag">${escapeHtml(lesson.topic)}</span>
            <span class="tag">${lesson.level}${done ? " / DONE" : ""}</span>
          </div>
          <h3>${escapeHtml(lesson.title)}</h3>
          <p>${escapeHtml(lesson.summary)}</p>
        </article>
      `;
    }).join("");

    document.querySelectorAll("[data-lesson]").forEach(card => {
      card.addEventListener("click", () => openLesson(card.dataset.lesson));
    });
  }

  function openLesson(id) {
    activeLesson = window.LESSONS.find(l => l.id === id);
    if (!activeLesson) return;
    activeStepIndex = 0;
    document.getElementById("chatWorkspace").style.display = "block";
    document.getElementById("chatActiveTitle").textContent = `${activeLesson.title} (${activeLesson.level})`;
    document.getElementById("chatActiveMeta").textContent = `หัวข้อ: ${activeLesson.topic} — ฟังก่อนแล้วค่อยตอบ`;
    document.getElementById("chatLog").innerHTML = "";
    renderChatVocab();
    renderChatStep();
    document.getElementById("chatWorkspace").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function appendChatMsg(role, speaker, en, th) {
    const log = document.getElementById("chatLog");
    const div = document.createElement("div");
    div.className = `msg ${role}`;
    div.innerHTML = `
      <div class="msg-head">
        <span>${escapeHtml(speaker)}</span>
        <button type="button" class="btn btn-sm play-inline" data-say="${escapeHtml(en)}">Play</button>
      </div>
      <div class="msg-text ${role === "them" && blindMode ? "blind" : ""}">${escapeHtml(en)}</div>
      <div class="msg-th">${escapeHtml(th)}</div>
    `;
    div.querySelector(".play-inline").addEventListener("click", () => speak(en));
    log.appendChild(div);
    log.scrollTop = log.scrollHeight;
  }

  function renderChatStep() {
    const area = document.getElementById("chatReplyArea");
    if (activeStepIndex >= activeLesson.steps.length) {
      if (!state.completedLessons.includes(activeLesson.id)) {
        state.completedLessons.push(activeLesson.id);
        touchStreak();
        saveState();
        renderOverview();
      }
      area.innerHTML = `
        <div class="feedback-box">
          <strong>จบบทสนทนานี้แล้ว</strong> — ระบบบันทึกความคืบหน้าเรียบร้อย กดเก็บคำศัพท์ด้านล่างเข้า Vocab Bank เพื่อทบทวนต่อได้
        </div>
        <div class="action-row">
          <button type="button" class="btn btn-primary" id="replayLessonBtn">ฝึกซ้ำอีกรอบ</button>
          <button type="button" class="btn" id="nextToShadowBtn">ไปฝึกพูดที่ Shadowing &rarr;</button>
        </div>
      `;
      document.getElementById("replayLessonBtn").addEventListener("click", () => openLesson(activeLesson.id));
      document.getElementById("nextToShadowBtn").addEventListener("click", () => switchTab("shadow"));
      return;
    }

    const step = activeLesson.steps[activeStepIndex];
    appendChatMsg("them", step.speaker, step.en, step.th);
    speak(step.en);

    if (chatMode === "choice") {
      area.innerHTML = `
        <div class="mono-tiny" style="color:var(--text-muted)">เลือกคำตอบที่เหมาะที่สุด (หรือสลับไปโหมด "พิมพ์ตอบ" ด้านบน):</div>
        ${step.choices.map((c, i) => `
          <button type="button" class="choice-btn" data-choice="${i}">
            <strong>${escapeHtml(c.en)}</strong>
            <div style="font-size:12px; color:var(--text-muted)">${escapeHtml(c.th)}</div>
          </button>
        `).join("")}
      `;
      area.querySelectorAll("[data-choice]").forEach(btn => {
        btn.addEventListener("click", () => {
          const picked = step.choices[Number(btn.dataset.choice)];
          finishChatStep(picked.en, picked.th, step.tip);
        });
      });
    } else {
      area.innerHTML = `
        <form class="type-reply-form" id="typeReplyForm">
          <input type="text" id="typeReplyInput" placeholder="พิมพ์คำตอบภาษาอังกฤษของคุณ..." required autocomplete="off" />
          <button type="submit" class="btn btn-primary">ส่ง</button>
        </form>
        <div class="mono-tiny" style="color:var(--text-muted)">ตัวอย่างคีย์เวิร์ด: ${step.choices[0].keywords.join(", ")}</div>
      `;
      document.getElementById("typeReplyForm").addEventListener("submit", e => {
        e.preventDefault();
        const text = document.getElementById("typeReplyInput").value.trim();
        if (!text) return;
        const lower = text.toLowerCase();
        const matched = step.choices.some(c => c.keywords.some(k => lower.includes(k)));
        const tip = matched
          ? `ดีมาก! คำตอบสื่อความได้ตรงประเด็น — ${step.tip}`
          : `โอเคเลย ลองดูตัวอย่างธรรมชาติเพิ่มเติม: "${step.choices[0].en}" (${step.tip})`;
        finishChatStep(text, "คำตอบของคุณ", tip);
      });
    }
  }

  function finishChatStep(en, th, tip) {
    appendChatMsg("me", "You", en, th);
    const area = document.getElementById("chatReplyArea");
    area.innerHTML = `
      <div class="feedback-box">
        <strong>Tip:</strong> ${escapeHtml(tip)}
      </div>
      <div class="action-row">
        <button type="button" class="btn btn-primary" id="continueChatBtn">ประโยคถัดไป &rarr;</button>
      </div>
    `;
    document.getElementById("continueChatBtn").addEventListener("click", () => {
      activeStepIndex += 1;
      renderChatStep();
    });
  }

  function renderChatVocab() {
    const bar = document.getElementById("chatVocabArea");
    bar.innerHTML = `<span class="mono-tiny">ศัพท์จากบทนี้:</span>` + activeLesson.vocab.map(v => `
      <button type="button" class="btn btn-sm save-v-btn" data-en="${escapeHtml(v.en)}" data-th="${escapeHtml(v.th)}" data-note="${escapeHtml(v.note)}">
        + ${escapeHtml(v.en)} (${escapeHtml(v.th)})
      </button>
    `).join("");
    bar.querySelectorAll(".save-v-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        addVocab(btn.dataset.en, btn.dataset.th, btn.dataset.note);
        btn.disabled = true;
        btn.textContent = `Saved: ${btn.dataset.en}`;
      });
    });
  }

  /* ---------------- SHADOWING ---------------- */
  function getShadowPool() {
    return shadowTopicFilter === "All"
      ? window.SHADOWING_SENTENCES
      : window.SHADOWING_SENTENCES.filter(s => s.topic === shadowTopicFilter);
  }

  function renderShadow() {
    renderTopicChips("shadowTopicFilter", shadowTopicFilter, topic => {
      shadowTopicFilter = topic;
      shadowIndex = 0;
      renderShadow();
    });
    const pool = getShadowPool();
    if (!pool.length) return;
    if (shadowIndex >= pool.length) shadowIndex = 0;
    const item = pool[shadowIndex];
    document.getElementById("shadowProgressLabel").textContent = `${shadowIndex + 1} / ${pool.length}`;
    document.getElementById("shadowTopicTag").textContent = item.topic;
    document.getElementById("shadowLevelTag").textContent = item.level;
    document.getElementById("shadowEnText").textContent = item.en;
    document.getElementById("shadowThText").textContent = item.th;
  }

  function runSpeechRecognition() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const resultBox = document.getElementById("shadowResultBox");
    if (!SR) {
      resultBox.innerHTML = "เบราว์เซอร์นี้ไม่รองรับการจับเสียงพูด แนะนำให้ใช้ <strong>Google Chrome</strong> หรือ <strong>Microsoft Edge</strong> เพื่อฝึกพูดออกเสียงครับ";
      return;
    }
    const pool = getShadowPool();
    const target = pool[shadowIndex];
    const rec = new SR();
    rec.lang = "en-US";
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    document.getElementById("shadowMicLabel").textContent = "กำลังฟัง...";
    resultBox.textContent = "พูดประโยคต้นฉบับใส่ไมค์ได้เลย...";

    rec.onresult = e => {
      const spoken = e.results[0][0].transcript;
      const clean = s => s.toLowerCase().replace(/[^a-z0-9\s']/g, "").split(/\s+/).filter(Boolean);
      const tWords = clean(target.en);
      const sWords = clean(spoken);
      const matched = tWords.filter(w => sWords.includes(w)).length;
      const pct = Math.round((matched / Math.max(1, tWords.length)) * 100);
      touchStreak();
      resultBox.innerHTML = `
        <div><strong>ระบบได้ยินว่า:</strong> "${escapeHtml(spoken)}"</div>
        <div><strong>ความตรงกับต้นฉบับ:</strong> ${pct}% (${matched}/${tWords.length} คำ)</div>
      `;
    };
    rec.onerror = e => {
      resultBox.textContent = `จับเสียงไม่สำเร็จ (${e.error}) — ลองอนุญาตการใช้ไมโครโฟนแล้วกดอีกครั้ง`;
    };
    rec.onend = () => {
      document.getElementById("shadowMicLabel").textContent = "กดพูดตาม";
    };
    rec.start();
  }

  /* ---------------- VOCAB BANK ---------------- */
  function addVocab(en, th, note) {
    if (state.vocab.some(v => v.en.toLowerCase() === en.toLowerCase())) {
      setStatus(`"${en}" อยู่ในคลังแล้ว`);
      return;
    }
    state.vocab.unshift({ en, th, note: note || "" });
    touchStreak();
    saveState();
    renderOverview();
    renderVocab();
    setStatus(`Saved "${en}" to Vocab Bank.`);
  }

  function renderVocab() {
    document.getElementById("vocabCountHeader").textContent = `${state.vocab.length} items`;
    const flashHost = document.getElementById("flashcardArea");
    if (state.vocab.length > 0) {
      if (flashIndex >= state.vocab.length) flashIndex = 0;
      const card = state.vocab[flashIndex];
      flashHost.innerHTML = `
        <div class="flashcard" id="flashCardBox">
          <div class="mono-tiny" style="color:var(--text-muted); margin-bottom:4px;">FLASHCARD ${flashIndex + 1}/${state.vocab.length} (คลิกเพื่อพลิกดูคำแปล)</div>
          <div class="flashcard-main">${escapeHtml(flashFlipped ? card.th : card.en)}</div>
          <div class="flashcard-sub">${flashFlipped ? escapeHtml(card.note || card.en) : "แตะเพื่อเฉลย + กดฟังเสียงด้านล่าง"}</div>
        </div>
        <div class="action-row" style="margin-top:6px; justify-content:space-between;">
          <button type="button" class="btn btn-sm" id="flashPrevBtn">&larr; ก่อนหน้า</button>
          <button type="button" class="btn btn-sm" id="flashPlayBtn">ฟังเสียง</button>
          <button type="button" class="btn btn-sm" id="flashNextBtn">ถัดไป &rarr;</button>
        </div>
      `;
      document.getElementById("flashCardBox").addEventListener("click", () => { flashFlipped = !flashFlipped; renderVocab(); });
      document.getElementById("flashPrevBtn").addEventListener("click", () => { flashIndex = (flashIndex - 1 + state.vocab.length) % state.vocab.length; flashFlipped = false; renderVocab(); });
      document.getElementById("flashNextBtn").addEventListener("click", () => { flashIndex = (flashIndex + 1) % state.vocab.length; flashFlipped = false; renderVocab(); });
      document.getElementById("flashPlayBtn").addEventListener("click", () => speak(card.en));
    } else {
      flashHost.innerHTML = `<div class="side-note">ยังไม่มีคำศัพท์ในคลัง เพิ่มคำเองหรือกดเก็บจาก Chat Lab ได้เลย</div>`;
    }

    document.getElementById("vocabList").innerHTML = state.vocab.map((v, idx) => `
      <div class="vocab-item">
        <div>
          <div class="vocab-item-en">${escapeHtml(v.en)} — ${escapeHtml(v.th)}</div>
          ${v.note ? `<div class="vocab-item-th">${escapeHtml(v.note)}</div>` : ""}
        </div>
        <div class="action-row">
          <button type="button" class="btn btn-sm" data-vplay="${escapeHtml(v.en)}">Play</button>
          <button type="button" class="btn btn-sm" data-vdel="${idx}">ลบ</button>
        </div>
      </div>
    `).join("");

    document.querySelectorAll("[data-vplay]").forEach(btn => btn.addEventListener("click", () => speak(btn.dataset.vplay)));
    document.querySelectorAll("[data-vdel]").forEach(btn => btn.addEventListener("click", () => {
      state.vocab.splice(Number(btn.dataset.vdel), 1);
      saveState();
      renderOverview();
      renderVocab();
    }));
  }

  /* ---------------- MOCK EXAM ---------------- */
  function renderExamLobby() {
    stopExamTimer();
    document.getElementById("examLobby").style.display = "block";
    document.getElementById("examRunner").style.display = "none";
    document.getElementById("examResult").style.display = "none";

    const order = ["A2", "B1", "B2", "C1", "C2"];
    document.getElementById("examLevelCards").innerHTML = order.map(code => {
      const ex = window.EXAMS[code];
      const passed = state.passedExams[code];
      return `
        <div class="exam-card">
          <div class="exam-card-head">
            <strong>${escapeHtml(ex.title)}</strong>
            <span class="tag">${passed != null ? `PASS ${passed}%` : `${ex.questions.length} ข้อ`}</span>
          </div>
          <div style="font-size:12px; color:var(--text-muted);">${escapeHtml(ex.desc)}</div>
          <div class="action-row">
            <button type="button" class="btn ${code === state.targetLevel ? "btn-primary" : ""}" data-start-exam="${code}">เริ่มสอบ ${code}</button>
          </div>
        </div>
      `;
    }).join("");

    document.querySelectorAll("[data-start-exam]").forEach(btn => {
      btn.addEventListener("click", () => startExam(btn.dataset.startExam));
    });
  }

  function startExam(code) {
    activeExam = window.EXAMS[code];
    examIndex = 0;
    examAnswers = new Array(activeExam.questions.length).fill(null);
    examRemaining = activeExam.durationSec;

    document.getElementById("examLobby").style.display = "none";
    document.getElementById("examResult").style.display = "none";
    document.getElementById("examRunner").style.display = "block";
    document.getElementById("examRunnerTitle").textContent = activeExam.title;

    updateExamTimerUI();
    stopExamTimer();
    examTimerId = setInterval(() => {
      examRemaining -= 1;
      updateExamTimerUI();
      if (examRemaining <= 0) submitExam();
    }, 1000);

    renderExamQuestion();
  }

  function stopExamTimer() {
    if (examTimerId) {
      clearInterval(examTimerId);
      examTimerId = null;
    }
  }

  function updateExamTimerUI() {
    const m = Math.floor(Math.max(0, examRemaining) / 60);
    const s = Math.max(0, examRemaining) % 60;
    document.getElementById("examTimer").textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function renderExamQuestion() {
    const total = activeExam.questions.length;
    const q = activeExam.questions[examIndex];
    document.getElementById("examQCounter").textContent = `${examIndex + 1} / ${total}`;
    document.getElementById("examProgressFill").style.width = `${Math.round(((examIndex + 1) / total) * 100)}%`;

    document.getElementById("examPrevBtn").disabled = examIndex === 0;
    document.getElementById("examNextBtn").style.display = examIndex < total - 1 ? "inline-flex" : "none";
    document.getElementById("examSubmitBtn").style.display = examIndex === total - 1 ? "inline-flex" : "none";

    document.getElementById("examQuestionHost").innerHTML = `
      <div class="exam-q-box">
        <div style="margin-bottom:6px;"><span class="tag">${escapeHtml(q.section)}</span></div>
        ${q.audio ? `<div style="margin-bottom:8px;"><button type="button" class="btn btn-sm btn-primary" id="examPlayAudio">Play Listening Audio</button> <button type="button" class="btn btn-sm" id="examPlayAudioSlow">0.75x</button></div>` : ""}
        ${q.passage ? `<div class="exam-passage">${escapeHtml(q.passage)}</div>` : ""}
        <strong>${escapeHtml(q.prompt)}</strong>
        <div class="exam-options">
          ${q.options.map((opt, idx) => `
            <button type="button" class="exam-opt ${examAnswers[examIndex] === idx ? "selected" : ""}" data-opt="${idx}">
              ${String.fromCharCode(65 + idx)}. ${escapeHtml(opt)}
            </button>
          `).join("")}
        </div>
      </div>
    `;

    if (q.audio) {
      document.getElementById("examPlayAudio").addEventListener("click", () => speak(q.audio, 1));
      document.getElementById("examPlayAudioSlow").addEventListener("click", () => speak(q.audio, 0.75));
    }
    document.querySelectorAll("[data-opt]").forEach(btn => {
      btn.addEventListener("click", () => {
        examAnswers[examIndex] = Number(btn.dataset.opt);
        renderExamQuestion();
      });
    });
  }

  function submitExam() {
    stopExamTimer();
    const total = activeExam.questions.length;
    let correct = 0;
    const reviewHtml = activeExam.questions.map((q, i) => {
      const userPick = examAnswers[i];
      const ok = userPick === q.answer;
      if (ok) correct += 1;
      return `
        <div class="exam-review-item ${ok ? "correct" : "wrong"}">
          <div><strong>ข้อ ${i + 1} (${escapeHtml(q.section)})</strong> — ${ok ? "ถูกต้อง" : "ยังไม่ถูก"}</div>
          <div>คำถาม: ${escapeHtml(q.prompt)}</div>
          <div>เฉลย: <strong>${escapeHtml(q.options[q.answer])}</strong></div>
          <div style="color:var(--text-muted)">อธิบาย: ${escapeHtml(q.explain)}</div>
        </div>
      `;
    }).join("");

    const pct = Math.round((correct / total) * 100);
    const passed = pct >= activeExam.passPct;
    let unlockedMsg = "";

    if (passed) {
      const prev = state.passedExams[activeExam.code] || 0;
      state.passedExams[activeExam.code] = Math.max(prev, pct);
      const passedIdx = LEVELS.indexOf(activeExam.code);
      if (passedIdx >= LEVELS.indexOf(state.currentLevel)) {
        state.currentLevel = activeExam.code;
        if (passedIdx + 1 < LEVELS.length) {
          state.targetLevel = LEVELS[passedIdx + 1];
          unlockedMsg = `ปลดล็อกเป้าหมายถัดไปแล้ว: <strong>${state.targetLevel}</strong>`;
        } else {
          unlockedMsg = "คุณผ่านครบถึงระดับสูงสุด C2 แล้ว!";
        }
      }
      touchStreak();
      saveState();
      renderOverview();
    }

    document.getElementById("examRunner").style.display = "none";
    document.getElementById("examResult").style.display = "block";
    document.getElementById("examResultLevel").textContent = `${activeExam.code} — ${pct}%`;
    document.getElementById("examResultHost").innerHTML = `
      <div class="feedback-box ${passed ? "" : "warn"}">
        <strong>${passed ? "สอบผ่านเกณฑ์มาตรฐาน" : "ยังไม่ถึงเกณฑ์ 70% — ลองฝึกเพิ่มอีกนิด"}</strong><br/>
        คะแนนของคุณ: <strong>${correct} / ${total} (${pct}%)</strong> ${unlockedMsg ? `<br/>${unlockedMsg}` : ""}
      </div>
      <div class="action-row" style="margin:10px 0;">
        <button type="button" class="btn btn-primary" id="retakeExamBtn">สอบใหม่อีกครั้ง</button>
        <button type="button" class="btn" id="backExamLobbyBtn">กลับหน้าเลือกระดับ</button>
      </div>
      <div>${reviewHtml}</div>
    `;
    document.getElementById("retakeExamBtn").addEventListener("click", () => startExam(activeExam.code));
    document.getElementById("backExamLobbyBtn").addEventListener("click", renderExamLobby);
  }

  /* ---------------- INIT EVENTS ---------------- */
  document.getElementById("themeToggle").addEventListener("click", () => {
    applyTheme(state.theme === "dark" ? "light" : "dark");
  });

  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  document.querySelectorAll("[data-jump]").forEach(btn => {
    btn.addEventListener("click", () => switchTab(btn.dataset.jump));
  });

  document.getElementById("playerStopBtn").addEventListener("click", stopSpeech);
  document.querySelectorAll(".speed-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      speechRate = Number(btn.dataset.speed);
      document.querySelectorAll(".speed-btn").forEach(b => b.classList.toggle("active", b === btn));
    });
  });

  document.getElementById("chatBackBtn").addEventListener("click", () => {
    document.getElementById("chatWorkspace").style.display = "none";
  });
  document.getElementById("modeChoiceBtn").addEventListener("click", () => {
    chatMode = "choice";
    document.getElementById("modeChoiceBtn").classList.add("active");
    document.getElementById("modeTypeBtn").classList.remove("active");
    if (activeLesson) renderChatStep();
  });
  document.getElementById("modeTypeBtn").addEventListener("click", () => {
    chatMode = "type";
    document.getElementById("modeTypeBtn").classList.add("active");
    document.getElementById("modeChoiceBtn").classList.remove("active");
    if (activeLesson) renderChatStep();
  });
  document.getElementById("toggleBlindBtn").addEventListener("click", btnEvent => {
    blindMode = !blindMode;
    btnEvent.currentTarget.classList.toggle("active", blindMode);
    document.querySelectorAll(".msg.them .msg-text").forEach(el => el.classList.toggle("blind", blindMode));
  });

  document.getElementById("shadowPlayNormal").addEventListener("click", () => speak(getShadowPool()[shadowIndex].en, 1));
  document.getElementById("shadowPlaySlow").addEventListener("click", () => speak(getShadowPool()[shadowIndex].en, 0.75));
  document.getElementById("shadowMicBtn").addEventListener("click", runSpeechRecognition);
  document.getElementById("shadowSaveBtn").addEventListener("click", () => {
    const cur = getShadowPool()[shadowIndex];
    addVocab(cur.en, cur.th, `Shadowing (${cur.topic})`);
  });
  document.getElementById("shadowPrevBtn").addEventListener("click", () => {
    const pool = getShadowPool();
    shadowIndex = (shadowIndex - 1 + pool.length) % pool.length;
    renderShadow();
  });
  document.getElementById("shadowNextBtn").addEventListener("click", () => {
    const pool = getShadowPool();
    shadowIndex = (shadowIndex + 1) % pool.length;
    renderShadow();
  });

  document.getElementById("vocabAddForm").addEventListener("submit", e => {
    e.preventDefault();
    const en = document.getElementById("vocabInputEn").value.trim();
    const th = document.getElementById("vocabInputTh").value.trim();
    const note = document.getElementById("vocabInputNote").value.trim();
    if (!en || !th) return;
    addVocab(en, th, note);
    e.target.reset();
  });

  document.getElementById("examQuitBtn").addEventListener("click", renderExamLobby);
  document.getElementById("examPrevBtn").addEventListener("click", () => {
    if (examIndex > 0) { examIndex -= 1; renderExamQuestion(); }
  });
  document.getElementById("examNextBtn").addEventListener("click", () => {
    if (examIndex < activeExam.questions.length - 1) { examIndex += 1; renderExamQuestion(); }
  });
  document.getElementById("examSubmitBtn").addEventListener("click", submitExam);

  // Boot
  applyTheme(state.theme);
  renderOverview();
  renderChatList();
  renderShadow();
  renderVocab();
  renderExamLobby();
})();
