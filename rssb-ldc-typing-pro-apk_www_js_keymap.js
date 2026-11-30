// Remington GAIL Keystroke Mapper, Visual Keyboard Layout & Alt-Code Guide
window.RemingtonKeymap = (function () {
  // QWERTY key -> { normal, shift } in DevLys 010 / Kruti Dev 010
  const qwertyToDevLys = {
    "`": { n: "·", s: "~", finger: "f-pinky-l" },
    "1": { n: "1", s: "!", finger: "f-pinky-l" },
    "2": { n: "2", s: "/", finger: "f-ring-l" },
    "3": { n: "3", s: ":", finger: "f-mid-l" },
    "4": { n: "4", s: "*", finger: "f-idx-l" },
    "5": { n: "5", s: "-", finger: "f-idx-l" },
    "6": { n: "6", s: "‘", finger: "f-idx-r" },
    "7": { n: "7", s: "’", finger: "f-idx-r" },
    "8": { n: "8", s: "“", finger: "f-mid-r" },
    "9": { n: "9", s: "”", finger: "f-ring-r" },
    "0": { n: "0", s: "¼", finger: "f-pinky-r" },
    "-": { n: "&", s: "½", finger: "f-pinky-r" },
    "=": { n: "¾", s: "+", finger: "f-pinky-r" },

    "q": { n: "q", s: "Q", finger: "f-pinky-l" },
    "w": { n: "w", s: "W", finger: "f-ring-l" },
    "e": { n: "e", s: "E", finger: "f-mid-l" },
    "r": { n: "r", s: "R", finger: "f-idx-l" },
    "t": { n: "t", s: "T", finger: "f-idx-l" },
    "y": { n: "y", s: "Y", finger: "f-idx-r" },
    "u": { n: "u", s: "U", finger: "f-idx-r" },
    "i": { n: "i", s: "I", finger: "f-mid-r" },
    "o": { n: "o", s: "O", finger: "f-ring-r" },
    "p": { n: "p", s: "P", finger: "f-pinky-r" },
    "[": { n: "[", s: "{", finger: "f-pinky-r" },
    "]": { n: ",", s: "?", finger: "f-pinky-r" },
    "\\": { n: "\\", s: "?", finger: "f-pinky-r" },

    "a": { n: "a", s: "A", finger: "f-pinky-l" },
    "s": { n: "s", s: "S", finger: "f-ring-l" },
    "d": { n: "d", s: "D", finger: "f-mid-l" },
    "f": { n: "f", s: "F", finger: "f-idx-l", bump: true },
    "g": { n: "g", s: "G", finger: "f-idx-l" },
    "h": { n: "h", s: "H", finger: "f-idx-r" },
    "j": { n: "j", s: "J", finger: "f-idx-r", bump: true },
    "k": { n: "k", s: "K", finger: "f-mid-r" },
    "l": { n: "l", s: "L", finger: "f-ring-r" },
    ";": { n: ";", s: ":", finger: "f-pinky-r" },
    "'": { n: "'", s: """, finger: "f-pinky-r" },

    "z": { n: "z", s: "Z", finger: "f-pinky-l" },
    "x": { n: "x", s: "X", finger: "f-ring-l" },
    "c": { n: "c", s: "C", finger: "f-mid-l" },
    "v": { n: "v", s: "V", finger: "f-idx-l" },
    "b": { n: "b", s: "B", finger: "f-idx-l" },
    "n": { n: "n", s: "N", finger: "f-idx-r" },
    "m": { n: "m", s: "M", finger: "f-idx-r" },
    ",": { n: ",", s: "<", finger: "f-mid-r" },
    ".": { n: ".", s: ">", finger: "f-ring-r" },
    "/": { n: "/", s: "?", finger: "f-pinky-r" }
  };

  // Visual Hindi Labels for Keys (for learner display)
  const hindiKeyLabels = {
    "q": { n: "ु", s: "फ" }, "w": { n: "ू", s: "ॅ" }, "e": { n: "म", s: "म्" },
    "r": { n: "त", s: "त्" }, "t": { n: "ज", s: "ज्" }, "y": { n: "ल", s: "ल्" },
    "u": { n: "न", s: "न्" }, "i": { n: "प", s: "प्" }, "o": { n: "व", s: "व्" },
    "p": { n: "च", s: "च्" }, "[": { n: "ख्", s: "क्ष्" }, "]": { n: ",", s: "द्व" },
    "a": { n: "ं", s: "।" }, "s": { n: "े", s: "ै" }, "d": { n: "क", s: "क्" },
    "f": { n: "ि", s: "थ्" }, "g": { n: "ह", s: "ळ" }, "h": { n: "ी", s: "भ्" },
    "j": { n: "र", s: "श्र" }, "k": { n: "ा", s: "ज्ञ" }, "l": { n: "स", s: "स्" },
    ";": { n: "य", s: "रू" }, "'": { n: "श्", s: "ष्" },
    "z": { n: "्र", s: "र्" }, "x": { n: "ग", s: "ग्" }, "c": { n: "ब", s: "ब्" },
    "v": { n: "अ", s: "ट" }, "b": { n: "इ", s: "ठ" }, "n": { n: "द", s: "छ" },
    "m": { n: "उ", s: "ड" }, ",": { n: "ए", s: "ढ" }, ".": { n: "ण्", s: "झ" },
    "/": { n: "ध्", s: "घ्" }
  };

  // DevLys 010 / Kruti Dev 010 Special Alt-Code Dictionary
  const altCodes = [
    { char: "¡", hindi: "ँ (चन्द्रबिन्दु)", code: "Alt + 0161" },
    { char: "ª", hindi: "्र (ट्र/ड्र में नीचे)", code: "Alt + 0170" },
    { char: "¼", hindi: "( (कोष्ठक बायाँ)", code: "Alt + 0188" },
    { char: "½", hindi: ") (कोष्ठक दायाँ)", code: "Alt + 0189" },
    { char: "¿", hindi: "{ (मझला कोष्ठक)", code: "Alt + 0191" },
    { char: "À", hindi: "} (मझला कोष्ठक)", code: "Alt + 0192" },
    { char: "¾", hindi: "= (बराबर)", code: "Alt + 0190" },
    { char: "Ñ", hindi: "कृ (कृपा)", code: "Alt + 0209" },
    { char: "Ø", hindi: "क्र (क्रम)", code: "Alt + 0216" },
    { char: "Ù", hindi: "त्त् (उत्तम)", code: "Alt + 0217" },
    { char: "Ú", hindi: "ह्ण (चिह्न)", code: "Alt + 0218" },
    { char: "Û", hindi: "ह्व (आह्वान)", code: "Alt + 0219" },
    { char: "Ü", hindi: "ह्म् (ब्रह्म)", code: "Alt + 0220" },
    { char: "Ý", hindi: "फ्र (फ्राँस)", code: "Alt + 0221" },
    { char: "Þ", hindi: "“ (उद्धरण आरम्भ)", code: "Alt + 0222" },
    { char: "ß", hindi: "” (उद्धरण समाप्त)", code: "Alt + 0223" },
    { char: "æ", hindi: "द्व (द्वारा)", code: "Alt + 0230" },
    { char: "ç", hindi: "द्म (पद्म)", code: "Alt + 0231" },
    { char: "è", hindi: "ह्य (बाह्य)", code: "Alt + 0232" },
    { char: "é", hindi: "ह्ल (प्रह्लाद)", code: "Alt + 0233" },
    { char: "ê", hindi: "ह्र (ह्रस्व)", code: "Alt + 0234" },
    { char: "ë", hindi: "दृ (दृष्टि)", code: "Alt + 0235" },
    { char: "ì", hindi: "्र (प्रकार)", code: "Alt + 0236" },
    { char: "í", hindi: "्य (विद्या)", code: "Alt + 0237" },
    { char: "î", hindi: "रु (रुपया)", code: "Alt + 0238" },
    { char: "ï", hindi: "रू (रूप)", code: "Alt + 0239" },
    { char: "ñ", hindi: "ङ्क (अङ्क)", code: "Alt + 0241" },
    { char: "ò", hindi: "ङ्ग (गङ्गा)", code: "Alt + 0242" },
    { char: "ó", hindi: "ट्ट (मिट्टी)", code: "Alt + 0243" },
    { char: "ô", hindi: "ट्ठ (चिट्ठी)", code: "Alt + 0244" },
    { char: "õ", hindi: "ड्ड (गड्डा)", code: "Alt + 0245" },
    { char: "ö", hindi: "ढ्ढ (बुड्ढा)", code: "Alt + 0246" },
    { char: "÷", hindi: "द्ग (उद्गम)", code: "Alt + 0247" },
    { char: "ø", hindi: "द्घ (उद्घाटन)", code: "Alt + 0248" },
    { char: "ù", hindi: "द्द (उद्देश्य)", code: "Alt + 0249" },
    { char: "ú", hindi: "द्ध (बुद्ध)", code: "Alt + 0250" },
    { char: "û", hindi: "द्ब (उद्बोधन)", code: "Alt + 0251" },
    { char: "ü", hindi: "द्भ (अद्भुत)", code: "Alt + 0252" },
    { char: "ý", hindi: "द्य (विद्यालय)", code: "Alt + 0253" }
  ];

  const altLookup = {};
  altCodes.forEach(item => { altLookup[item.char] = item; });

  function getInstructionForChar(ch, lang) {
    if (!ch) return { label: "Complete!", key: null, shift: false, alt: null };
    if (ch === " ") return { label: "Spacebar", key: "SPACE", shift: false, alt: null };
    if (ch === "\n") return { label: "Enter", key: "ENTER", shift: false, alt: null };

    if (lang === "hindi" && altLookup[ch]) {
      const a = altLookup[ch];
      return {
        label: `${a.code} (${a.hindi})`,
        key: null,
        shift: false,
        alt: a
      };
    }

    // Reverse lookup on QWERTY map
    for (const [k, v] of Object.entries(qwertyToDevLys)) {
      if (v.n === ch) {
        return { label: `Key [ ${k.toUpperCase()} ]`, key: k, shift: false, alt: null };
      }
      if (v.s === ch) {
        return { label: `Shift + [ ${k.toUpperCase()} ]`, key: k, shift: true, alt: null };
      }
    }

    // English uppercase check
    if (/[A-Z]/.test(ch)) {
      return { label: `Shift + [ ${ch} ]`, key: ch.toLowerCase(), shift: true, alt: null };
    }
    if (/[a-z0-9]/.test(ch)) {
      return { label: `Key [ ${ch.toUpperCase()} ]`, key: ch, shift: false, alt: null };
    }

    return { label: `Char [ ${ch} ]`, key: ch.toLowerCase(), shift: false, alt: null };
  }

  return {
    qwertyToDevLys,
    hindiKeyLabels,
    altCodes,
    altLookup,
    getInstructionForChar
  };
})();
