// RSSB LDC Typing Engine: Official Scoring, Word-Lock Backspace, Audio & UI Controller
window.TypingEngine = (function () {
  let state = {
    mode: "practice", // 'practice' | 'exam'
    backspaceRule: "word-lock", // 'full' | 'word-lock' | 'none'
    lang: "hindi",
    duration: 600,
    timeLeft: 600,
    timerId: null,
    started: false,
    finished: false,
    words: [],
    typedWords: [],
    currentInput: "",
    backspaceCount: 0,
    keystrokes: 0,
    soundEnabled: true
  };

  let audioCtx = null;

  function playClick(isError = false) {
    if (!state.soundEnabled) return;
    try {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = isError ? "sawtooth" : "triangle";
      osc.frequency.setValueAtTime(isError ? 180 : 620, audioCtx.currentTime);
      gain.gain.setValueAtTime(isError ? 0.08 : 0.04, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.045);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.05);
    } catch (e) {}
  }

  function loadLesson(lesson) {
    clearInterval(state.timerId);
    state.lang = lesson.lang;
    state.duration = lesson.duration || 600;
    state.timeLeft = state.duration;
    state.started = false;
    state.finished = false;
    state.words = lesson.content.trim().split(/\s+/);
    state.typedWords = [];
    state.currentInput = "";
    state.backspaceCount = 0;
    state.keystrokes = 0;
    renderPassage();
    updateHUD();
    updateNextKeyGuide();
  }

  function setMode(mode) {
    state.mode = mode;
    if (mode === "exam") {
      state.backspaceRule = "word-lock";
      document.getElementById("kb-dock").classList.add("hidden");
      document.getElementById("guide-banner").classList.add("hidden");
    } else {
      document.getElementById("kb-dock").classList.remove("hidden");
      document.getElementById("guide-banner").classList.remove("hidden");
    }
    renderPassage();
  }

  function setBackspaceRule(rule) {
    state.backspaceRule = rule;
  }

  function toggleSound() {
    state.soundEnabled = !state.soundEnabled;
    return state.soundEnabled;
  }

  function startTimer() {
    if (state.started || state.finished) return;
    state.started = true;
    state.timerId = setInterval(() => {
      state.timeLeft--;
      updateHUD();
      if (state.timeLeft <= 0) {
        finishTest();
      }
    }, 1000);
  }

  function renderPassage() {
    const box = document.getElementById("passage-viewport");
    const activeIndex = state.typedWords.length;

    box.innerHTML = state.words.map((w, idx) => {
      let cls = "word-span";
      if (state.mode === "practice") {
        if (idx < activeIndex) {
          cls += state.typedWords[idx] === w ? " word-correct" : " word-wrong";
        } else if (idx === activeIndex) {
          cls += " word-current";
        }
      } else {
        // Official Exam Mode: neutral text without error coloring
        if (idx === activeIndex) cls += " word-current";
      }
      return `<span id="w-${idx}" class="${cls}">${escapeHtml(w)}</span>`;
    }).join(" ");

    if (state.mode === "practice") {
      const activeEl = document.getElementById(`w-${activeIndex}`);
      if (activeEl) {
        activeEl.scrollIntoView({ block: "nearest", behavior: "smooth" });
      }
    }
  }

  function handleKeyDown(e) {
    if (state.finished) {
      e.preventDefault();
      return;
    }

    // Block Alt/Ctrl shortcuts in Official Exam Mode
    if (state.mode === "exam" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      return;
    }

    const inputEl = e.target;

    // Backspace enforcement
    if (e.key === "Backspace") {
      state.backspaceCount++;
      if (state.backspaceRule === "none") {
        e.preventDefault();
        return;
      }
      if (state.backspaceRule === "word-lock") {
        // Only allow backspace if current word has characters
        if (state.currentInput.length === 0) {
          e.preventDefault();
          return;
        }
      }
      if (state.backspaceRule === "full" && state.currentInput.length === 0 && state.typedWords.length > 0) {
        e.preventDefault();
        const prevWord = state.typedWords.pop();
        state.currentInput = prevWord;
        syncInputDisplay(inputEl);
        renderPassage();
        updateNextKeyGuide();
        return;
      }
      setTimeout(() => {
        const parts = inputEl.value.split(" ");
        state.currentInput = parts[parts.length - 1] || "";
        updateNextKeyGuide();
        updateHUD();
      }, 0);
      return;
    }

    // Space or Enter locks current word and advances
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      if (!state.started) startTimer();
      if (state.currentInput.trim().length === 0) return;

      const expected = state.words[state.typedWords.length] || "";
      const isMatch = state.currentInput === expected;
      playClick(!isMatch);

      state.typedWords.push(state.currentInput);
      state.currentInput = "";
      syncInputDisplay(inputEl);
      renderPassage();
      updateHUD();
      updateNextKeyGuide();

      if (state.typedWords.length >= state.words.length) {
        finishTest();
      }
      return;
    }

    // In-Browser Remington GAIL Key-Mapper for Hindi (DevLys 010)
    if (state.lang === "hindi" && e.key.length === 1 && !e.ctrlKey && !e.altKey && !e.metaKey) {
      const lower = e.key.toLowerCase();
      const mapEntry = RemingtonKeymap.qwertyToDevLys[lower];
      if (mapEntry) {
        e.preventDefault();
        if (!state.started) startTimer();
        const mappedChar = e.shiftKey ? mapEntry.s : mapEntry.n;
        state.currentInput += mappedChar;
        state.keystrokes++;
        playClick(false);
        syncInputDisplay(inputEl);
        updateHUD();
        updateNextKeyGuide();
      }
    } else if (e.key.length === 1 && !e.ctrlKey && !e.altKey && !e.metaKey) {
      if (!state.started) startTimer();
      setTimeout(() => {
        const parts = inputEl.value.split(" ");
        state.currentInput = parts[parts.length - 1] || "";
        state.keystrokes++;
        playClick(false);
        updateHUD();
        updateNextKeyGuide();
      }, 0);
    }
  }

  function syncInputDisplay(inputEl) {
    const lockedPrefix = state.typedWords.length > 0 ? state.typedWords.join(" ") + " " : "";
    inputEl.value = lockedPrefix + state.currentInput;
    inputEl.scrollTop = inputEl.scrollHeight;
  }

  function updateNextKeyGuide() {
    const targetWord = state.words[state.typedWords.length] || "";
    const nextChar = targetWord[state.currentInput.length] || (targetWord ? " " : "");
    const info = RemingtonKeymap.getInstructionForChar(nextChar, state.lang);

    const badge = document.getElementById("next-key-badge");
    if (badge) {
      badge.textContent = `Next Key: ${info.label}`;
    }

    // Clear previous highlights
    document.querySelectorAll(".kb-key").forEach(el => el.classList.remove("kb-active"));

    if (info.key) {
      const keyEl = document.querySelector(`.kb-key[data-key="${CSS.escape(info.key)}"]`);
      if (keyEl) keyEl.classList.add("kb-active");
      if (info.shift) {
        document.querySelectorAll(`.kb-key[data-key="SHIFT"]`).forEach(el => el.classList.add("kb-active"));
      }
    }
  }

  function calculateMetrics() {
    const elapsedSec = Math.max(1, state.duration - state.timeLeft);
    const elapsedMin = elapsedSec / 60;
    let correct = 0;
    let wrong = 0;
    const wrongWordList = [];

    state.typedWords.forEach((typed, i) => {
      const expected = state.words[i];
      if (typed === expected) {
        correct++;
      } else {
        wrong++;
        if (expected) wrongWordList.push(expected);
      }
    });

    const totalTyped = state.typedWords.length;
    const grossWpm = Math.round(totalTyped / elapsedMin);
    const netWpm = Math.round(correct / elapsedMin);
    const kdph = Math.round((state.keystrokes / elapsedSec) * 3600);
    const accuracy = totalTyped > 0 ? Math.round((correct / totalTyped) * 100) : 100;

    // Official RSSB Marks Formula
    const multiplier = state.lang === "hindi" ? 0.0625 : 0.05;
    const marks = +(correct * multiplier).toFixed(2);
    const passed = marks >= 9.0;

    return {
      lang: state.lang,
      mode: state.mode,
      totalWords: state.words.length,
      typedWordsCount: totalTyped,
      correctWords: correct,
      wrongWords: wrong,
      wrongWordList,
      grossWpm,
      netWpm,
      kdph,
      accuracy,
      marks,
      passed,
      backspaceCount: state.backspaceCount
    };
  }

  function updateHUD() {
    const mins = String(Math.floor(state.timeLeft / 60)).padStart(2, "0");
    const secs = String(state.timeLeft % 60).padStart(2, "0");
    document.getElementById("hud-timer").textContent = `${mins}:${secs}`;

    const m = calculateMetrics();
    document.getElementById("hud-wpm").textContent = m.netWpm;
    document.getElementById("hud-acc").textContent = `${m.accuracy}%`;
    document.getElementById("hud-marks").textContent = `${m.marks} / 25`;
    document.getElementById("hud-bs").textContent = m.backspaceCount;
  }

  function finishTest() {
    if (state.finished) return;
    state.finished = true;
    clearInterval(state.timerId);

    const report = calculateMetrics();
    TypingStorage.saveSessionResult(report);
    showReportModal(report);
  }

  function showReportModal(report) {
    const modal = document.getElementById("report-modal");
    document.getElementById("rep-marks").textContent = `${report.marks} / 25`;
    const statusEl = document.getElementById("rep-status");
    statusEl.textContent = report.passed ? "QUALIFIED (PASS >= 9.0)" : "BELOW CUTOFF (< 9.0)";
    statusEl.className = report.passed
      ? "px-3 py-1 rounded-full text-xs font-bold bg-green-100 text-green-800"
      : "px-3 py-1 rounded-full text-xs font-bold bg-red-100 text-red-800";

    document.getElementById("rep-net-wpm").textContent = report.netWpm;
    document.getElementById("rep-gross-wpm").textContent = report.grossWpm;
    document.getElementById("rep-kdph").textContent = report.kdph;
    document.getElementById("rep-acc").textContent = `${report.accuracy}%`;
    document.getElementById("rep-correct").textContent = report.correctWords;
    document.getElementById("rep-wrong").textContent = report.wrongWords;
    document.getElementById("rep-bs").textContent = report.backspaceCount;

    // Word-by-word diff
    const diffBox = document.getElementById("rep-diff-box");
    diffBox.className = `p-3 rounded-lg border max-h-48 overflow-y-auto text-lg ${
      report.lang === "hindi" ? "hindi-display" : ""
    }`;

    diffBox.innerHTML = state.words.slice(0, Math.max(state.typedWords.length + 5, 25)).map((exp, idx) => {
      const typed = state.typedWords[idx];
      if (typed === undefined) {
        return `<span class="word-span text-amber-600">[${escapeHtml(exp)}]</span>`;
      }
      if (typed === exp) {
        return `<span class="word-span word-correct">${escapeHtml(typed)}</span>`;
      }
      return `<span class="word-span word-wrong" title="Expected: ${escapeHtml(exp)}">${escapeHtml(typed)} <small class="text-green-700">(${escapeHtml(exp)})</small></span>`;
    }).join(" ");

    modal.classList.remove("hidden");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  return {
    loadLesson,
    setMode,
    setBackspaceRule,
    toggleSound,
    handleKeyDown,
    finishTest,
    getState: () => state
  };
})();
