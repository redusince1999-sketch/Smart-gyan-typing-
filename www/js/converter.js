// Bidirectional Unicode (Devanagari) <-> DevLys 010 / Kruti Dev 010 Converter
window.DevLysConverter = (function () {
  // Comprehensive Unicode -> Kruti Dev 010 / DevLys 010 character & conjunct map
  const uniToKrutiPairs = [
    ["‘", "^"], ["’", "*"], ["“", "Þ"], ["”", "ß"], ["(", "¼"], [")", "½"],
    ["{", "¿"], ["}", "À"], ["=", "¾"], ["।", "A"], ["?", "\\"], ["-", "&"],
    ["0", "0"], ["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"],
    ["5", "5"], ["6", "6"], ["7", "7"], ["8", "8"], ["9", "9"],
    ["०", "0"], ["१", "1"], ["२", "2"], ["३", "3"], ["४", "4"],
    ["५", "5"], ["६", "6"], ["७", "7"], ["८", "8"], ["९", "9"],

    // Special conjuncts & complex forms
    ["क्ष्", "{"], ["क्ष", "{k"], ["त्र्", "="], ["त्र", "=k"],
    ["ज्ञ्", "K"], ["ज्ञ", "K"], ["श्र्", "J"], ["श्र", "Jk"],
    ["द्य", "|"], ["द्व", "æ"], ["द्ध", "n~/k"], ["ह्म", "g~e"],
    ["ह्य", "g~;"], ["ह्र", "g~z"], ["ह्ल", "g~y"], ["ह्व", "g~o"],
    ["क्त", "Dr"], ["क्र", "Ø"], ["ट्र", "Vª"], ["ड्र", "Mª"],
    ["ढ्र", "<ª"], ["प्र", "iz"], ["फ्र", "Ý"], ["द्र", "nz"],
    ["ब्र", "cz"], ["भ्र", "Hkª"], ["म्र", "ez"], ["ग्र", "xz"],
    ["घृ", "?k`"], ["कृ", "Ñ"], ["गृ", "x`"], ["तृ", "r`"],
    ["दृ", "n`"], ["पृ", "i`"], ["बृ", "c`"], ["मृ", "e`"],
    ["वृ", "o`"], ["सृ", "l`"], ["हृ", "g`"], ["ऋ", "_"],
    ["रू", ":"], ["रु", "#"], ["ऊ", "Å"], ["उ", "m"],
    ["ऐ", ",s"], ["ए", ","], ["ओ", "vks"], ["औ", "vkS"],
    ["आ", "vk"], ["अ", "v"], ["ई", "bZ"], ["इ", "b"],

    // Half consonants
    ["क्", "D"], ["ख्", "["], ["ग्", "X"], ["घ्", "?"], ["ङ्", "³"],
    ["च्", "P"], ["छ्", "N~"], ["ज्", "T"], ["झ्", ">"], ["ञ्", "×"],
    ["ट्", "V~"], ["ठ्", "B~"], ["ड्", "M~"], ["ढ्", "<~"], ["ण्", ".k~"],
    ["त्", "R"], ["थ्", "F"], ["द्", "n~"], ["ध्", "/"], ["न्", "U"],
    ["प्", "I"], ["फ्", "Q"], ["ब्", "C"], ["भ्", "H"], ["म्", "E"],
    ["य्", ";~"], ["ल्", "Y"], ["व्", "O"], ["श्", "'"], ["ष्", """],
    ["स्", "L"], ["ह्", "g~"],

    // Full consonants
    ["क", "d"], ["ख", "[k"], ["ग", "x"], ["घ", "?k"], ["ङ", "³"],
    ["च", "p"], ["छ", "N"], ["ज", "t"], ["झ", ">"], ["ञ", "×"],
    ["ट", "V"], ["ठ", "B"], ["ड", "M"], ["ढ", "<"], ["ण", ".k"],
    ["त", "r"], ["थ", "Fk"], ["द", "n"], ["ध", "/k"], ["न", "u"],
    ["प", "i"], ["फ", "Q"], ["ब", "c"], ["भ", "Hk"], ["म", "e"],
    ["य", ";"], ["र", "j"], ["ल", "y"], ["व", "o"], ["श", "'k"],
    ["ष", ""k"], ["स", "l"], ["ह", "g"], ["ळ", "G"],

    // Nukta consonants
    ["क़", "d+"], ["ख़", "[k+"], ["ग़", "x+"], ["ज़", "t+"],
    ["ड़", "M+"], ["ढ़", "<+"], ["फ़", "Q+"],

    // Matras & Modifiers
    ["ा", "k"], ["ी", "h"], ["ु", "q"], ["ू", "w"], ["ृ", "`"],
    ["े", "s"], ["ै", "S"], ["ो", "ks"], ["ौ", "kS"],
    ["ं", "a"], ["ँ", "¡"], ["ः", "%"], ["्", "~"], ["़", "+"]
  ];

  function unicodeToDevLys(unicodeText) {
    if (!unicodeText) return "";
    let text = unicodeText;

    // 1. Handle Chhoti Ee (ि) matra shifting before consonant / half-consonant cluster
    // Pattern: optional half consonants + full consonant + ि  => f + cluster
    text = text.replace(/((?:[क-हक़-य़]्)*[क-हक़-य़])ि/g, "f$1");

    // 2. Handle Ref (र्) shifting after consonant + matra
    // Pattern: र् + consonant cluster + optional matra/anusvara => cluster + matra + Z
    text = text.replace(/र्((?:[क-हक़-य़]्)*[क-हक़-य़][ाीुूृेैोौंँ]?)/g, "$1Z");

    // 3. Replace pairs in order of longest match first
    for (let i = 0; i < uniToKrutiPairs.length; i++) {
      const [u, k] = uniToKrutiPairs[i];
      if (text.includes(u)) {
        text = text.split(u).join(k);
      }
    }

    // 4. Clean up edge-case matra ordering after conversion
    text = text.replace(/Z([khsSqwa¡])/g, "$1Z");
    return text;
  }

  return {
    unicodeToDevLys
  };
})();
