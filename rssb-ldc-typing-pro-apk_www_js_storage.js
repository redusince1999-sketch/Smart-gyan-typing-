// LocalStorage Persistence: Custom Lessons, Session History & Weak-Word Analytics
window.TypingStorage = (function () {
  const KEYS = {
    LESSONS: "rssb_ldc_custom_lessons_v1",
    HISTORY: "rssb_ldc_history_v1",
    WEAK_WORDS: "rssb_ldc_weak_words_v1",
    SETTINGS: "rssb_ldc_settings_v1"
  };

  const defaultLessons = [
    {
      id: "hi-home-1",
      title: "Hindi Lesson 1: Home Row Basics (ा क ि ह ी र स य)",
      lang: "hindi",
      duration: 300,
      difficulty: "Beginner",
      content: "d k f g h j y l ; d k f g h j y l ; dkg gjy l;d fgh jkl dkg gjy l;d fgh jkl d k f g h j y l ; dkg gjy l;d"
    },
    {
      id: "hi-mock-1",
      title: "RSSB Hindi Mock 01: राजस्थान प्रशासन एवं सुशासन (400 Words)",
      lang: "hindi",
      duration: 600,
      difficulty: "RSSB Exam",
      content: DevLysConverter.unicodeToDevLys(
        "राजस्थान राज्य के प्रशासनिक ढांचे में लिपिक ग्रेड द्वितीय और कनिष्ठ सहायक की भूमिका अत्यंत महत्वपूर्ण होती है। सरकारी कार्यालयों में पत्राचार, टिप्पणी लेखन, अभिलेख संधारण तथा जनकल्याणकारी योजनाओं के त्वरित क्रियान्वयन में दक्ष टंकण कौशल अनिवार्य है। राजस्थान कर्मचारी चयन बोर्ड द्वारा आयोजित द्वितीय चरण की टंकण परीक्षा में अभ्यर्थी की गति एवं शुद्धता दोनों का सूक्ष्म मूल्यांकन किया जाता है। निरंतर अभ्यास और एकाग्रता से निर्धारित समय सीमा में चार सौ शब्दों का लक्ष्य सरलता से प्राप्त किया जा सकता है। " +
        "डिजिटल राजस्थान की परिकल्पना को साकार करने के लिए प्रत्येक कार्मिक को हिंदी एवं अंग्रेजी दोनों भाषाओं में कंप्यूटर पर तीव्र और त्रुटिरहित कार्य करने में निपुण होना चाहिए। कार्यालयी कार्यप्रणाली में समयबद्धता और पारदर्शिता बनाए रखने हेतु शुद्ध वर्तनी का विशेष महत्व है। अभ्यास के समय प्रत्येक मात्रा, आधे अक्षर और विशेष चिह्नों पर ध्यान केंद्रित करना सफलता की कुंजी है। "
      ).repeat(2).trim()
    },
    {
      id: "en-home-1",
      title: "English Lesson 1: Home Row & Accuracy Foundation",
      lang: "english",
      duration: 300,
      difficulty: "Beginner",
      content: "asdf jkl; asdf jkl; ask dad all fall lads sad salad flask fall ask dad all lads sad salad flask asdf jkl; dad asks all lads to fall in line"
    },
    {
      id: "en-mock-1",
      title: "RSSB English Mock 01: Public Administration & Office Efficiency (500 Words)",
      lang: "english",
      duration: 600,
      difficulty: "RSSB Exam",
      content: (
        "Efficient public administration relies heavily on accurate documentation, timely communication, and disciplined record management across every government department. " +
        "In the Rajasthan Staff Selection Board Clerk Grade Second and Junior Assistant Phase Two examination, candidates are evaluated on both typing speed and precision within a strict ten minute window. " +
        "Developing steady finger rhythm on the home row minimizes unnecessary hand movement and prevents fatigue during extended typing sessions. " +
        "Accuracy always precedes speed because every correctly typed word contributes directly toward the qualifying benchmark without negative deduction. " +
        "Consistent daily practice with structured passages builds muscle memory for punctuation, capitalization, and complex administrative vocabulary. "
      ).repeat(4).trim()
    }
  ];

  function getLessons() {
    try {
      const saved = JSON.parse(localStorage.getItem(KEYS.LESSONS) || "[]");
      return [...defaultLessons, ...saved];
    } catch (e) {
      return defaultLessons;
    }
  }

  function saveCustomLesson(lesson) {
    const saved = JSON.parse(localStorage.getItem(KEYS.LESSONS) || "[]");
    lesson.id = "custom-" + Date.now();
    saved.unshift(lesson);
    localStorage.setItem(KEYS.LESSONS, JSON.stringify(saved));
    return lesson;
  }

  function deleteCustomLesson(id) {
    const saved = JSON.parse(localStorage.getItem(KEYS.LESSONS) || "[]");
    const filtered = saved.filter(item => item.id !== id);
    localStorage.setItem(KEYS.LESSONS, JSON.stringify(filtered));
  }

  function getHistory() {
    try {
      return JSON.parse(localStorage.getItem(KEYS.HISTORY) || "[]");
    } catch (e) {
      return [];
    }
  }

  function saveSessionResult(result) {
    const history = getHistory();
    history.unshift({
      ...result,
      date: new Date().toLocaleString("en-IN")
    });
    localStorage.setItem(KEYS.HISTORY, JSON.stringify(history.slice(0, 100)));

    // Update weak words count
    if (result.wrongWordList && result.wrongWordList.length > 0) {
      const weakMap = getWeakWordsMap();
      result.wrongWordList.forEach(w => {
        if (w && w.trim()) {
          weakMap[w] = (weakMap[w] || 0) + 1;
        }
      });
      localStorage.setItem(KEYS.WEAK_WORDS, JSON.stringify(weakMap));
    }
  }

  function getWeakWordsMap() {
    try {
      return JSON.parse(localStorage.getItem(KEYS.WEAK_WORDS) || "{}");
    } catch (e) {
      return {};
    }
  }

  function getTopWeakWords(limit = 20) {
    const map = getWeakWordsMap();
    return Object.entries(map)
      .sort((a, b) => b[1] - a[1])
      .slice(0, limit);
  }

  function clearAllData() {
    localStorage.removeItem(KEYS.HISTORY);
    localStorage.removeItem(KEYS.WEAK_WORDS);
  }

  return {
    getLessons,
    saveCustomLesson,
    deleteCustomLesson,
    getHistory,
    saveSessionResult,
    getTopWeakWords,
    clearAllData
  };
})();
