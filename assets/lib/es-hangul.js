/*! es-hangul 2.4.0 | MIT | (c) Viva Republica, Inc | https://github.com/toss/es-hangul | getChoseong·disassemble만 묶음 (esbuild) */
var esHangul = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // ../../../tmp/w/s/entry.js
  var entry_exports = {};
  __export(entry_exports, {
    disassemble: () => disassemble,
    getChoseong: () => getChoseong
  });

  // ../../../tmp/w/pk/package/dist/index.mjs
  function hasProperty(obj, key) {
    return Object.prototype.hasOwnProperty.call(obj, key);
  }
  var _JASO_HANGUL_NFD = [..."각힣".normalize("NFD")].map((char) => char.charCodeAt(0));
  var COMPLETE_HANGUL_START_CHARCODE = "가".charCodeAt(0);
  var COMPLETE_HANGUL_END_CHARCODE = "힣".charCodeAt(0);
  var NUMBER_OF_JONGSEONG = 28;
  var NUMBER_OF_JUNGSEONG = 21;
  var DISASSEMBLED_CONSONANTS_BY_CONSONANT = {
    // 종성이 없는 경우 '빈' 초성으로 관리하는 것이 편리하여, 빈 문자열도 포함한다.
    "": "",
    ㄱ: "ㄱ",
    ㄲ: "ㄲ",
    ㄳ: "ㄱㅅ",
    ㄴ: "ㄴ",
    ㄵ: "ㄴㅈ",
    ㄶ: "ㄴㅎ",
    ㄷ: "ㄷ",
    ㄸ: "ㄸ",
    ㄹ: "ㄹ",
    ㄺ: "ㄹㄱ",
    ㄻ: "ㄹㅁ",
    ㄼ: "ㄹㅂ",
    ㄽ: "ㄹㅅ",
    ㄾ: "ㄹㅌ",
    ㄿ: "ㄹㅍ",
    ㅀ: "ㄹㅎ",
    ㅁ: "ㅁ",
    ㅂ: "ㅂ",
    ㅃ: "ㅃ",
    ㅄ: "ㅂㅅ",
    ㅅ: "ㅅ",
    ㅆ: "ㅆ",
    ㅇ: "ㅇ",
    ㅈ: "ㅈ",
    ㅉ: "ㅉ",
    ㅊ: "ㅊ",
    ㅋ: "ㅋ",
    ㅌ: "ㅌ",
    ㅍ: "ㅍ",
    ㅎ: "ㅎ"
  };
  var DISASSEMBLED_VOWELS_BY_VOWEL = {
    ㅏ: "ㅏ",
    ㅐ: "ㅐ",
    ㅑ: "ㅑ",
    ㅒ: "ㅒ",
    ㅓ: "ㅓ",
    ㅔ: "ㅔ",
    ㅕ: "ㅕ",
    ㅖ: "ㅖ",
    ㅗ: "ㅗ",
    ㅘ: "ㅗㅏ",
    ㅙ: "ㅗㅐ",
    ㅚ: "ㅗㅣ",
    ㅛ: "ㅛ",
    ㅜ: "ㅜ",
    ㅝ: "ㅜㅓ",
    ㅞ: "ㅜㅔ",
    ㅟ: "ㅜㅣ",
    ㅠ: "ㅠ",
    ㅡ: "ㅡ",
    ㅢ: "ㅡㅣ",
    ㅣ: "ㅣ"
  };
  var CHOSEONGS = [
    "ㄱ",
    "ㄲ",
    "ㄴ",
    "ㄷ",
    "ㄸ",
    "ㄹ",
    "ㅁ",
    "ㅂ",
    "ㅃ",
    "ㅅ",
    "ㅆ",
    "ㅇ",
    "ㅈ",
    "ㅉ",
    "ㅊ",
    "ㅋ",
    "ㅌ",
    "ㅍ",
    "ㅎ"
  ];
  var JUNGSEONGS = Object.values(DISASSEMBLED_VOWELS_BY_VOWEL);
  var JONGSEONGS = [
    "",
    "ㄱ",
    "ㄲ",
    "ㄳ",
    "ㄴ",
    "ㄵ",
    "ㄶ",
    "ㄷ",
    "ㄹ",
    "ㄺ",
    "ㄻ",
    "ㄼ",
    "ㄽ",
    "ㄾ",
    "ㄿ",
    "ㅀ",
    "ㅁ",
    "ㅂ",
    "ㅄ",
    "ㅅ",
    "ㅆ",
    "ㅇ",
    "ㅈ",
    "ㅊ",
    "ㅋ",
    "ㅌ",
    "ㅍ",
    "ㅎ"
  ].map((consonant) => DISASSEMBLED_CONSONANTS_BY_CONSONANT[consonant]);
  var HANGUL_DIGITS = [
    "",
    "만",
    "억",
    "조",
    "경",
    "해",
    "자",
    "양",
    "구",
    "간",
    "정",
    "재",
    "극",
    "항하사",
    "아승기",
    "나유타",
    "불가사의",
    "무량대수",
    "겁",
    "업"
  ];
  var HANGUL_DIGITS_MAX = HANGUL_DIGITS.length * 4;
  var ALPHABET_TO_KOREAN = {
    A: "에이",
    B: "비",
    C: "씨",
    D: "디",
    E: "이",
    F: "에프",
    G: "지",
    H: "에이치",
    I: "아이",
    J: "제이",
    K: "케이",
    L: "엘",
    M: "엠",
    N: "엔",
    O: "오",
    P: "피",
    Q: "큐",
    R: "알",
    S: "에스",
    T: "티",
    U: "유",
    V: "브이",
    W: "더블유",
    X: "엑스",
    Y: "와이",
    Z: "지"
  };
  function disassembleCompleteCharacter(letter) {
    const charCode = letter.charCodeAt(0);
    const isCompleteHangul = COMPLETE_HANGUL_START_CHARCODE <= charCode && charCode <= COMPLETE_HANGUL_END_CHARCODE;
    if (!isCompleteHangul) {
      return void 0;
    }
    const hangulCode = charCode - COMPLETE_HANGUL_START_CHARCODE;
    const jongseongIndex = hangulCode % NUMBER_OF_JONGSEONG;
    const jungseongIndex = (hangulCode - jongseongIndex) / NUMBER_OF_JONGSEONG % NUMBER_OF_JUNGSEONG;
    const choseongIndex = Math.floor((hangulCode - jongseongIndex) / NUMBER_OF_JONGSEONG / NUMBER_OF_JUNGSEONG);
    return {
      choseong: CHOSEONGS[choseongIndex],
      jungseong: JUNGSEONGS[jungseongIndex],
      jongseong: JONGSEONGS[jongseongIndex]
    };
  }
  function disassembleToGroups(str) {
    const result = [];
    for (const letter of str) {
      const disassembledComplete = disassembleCompleteCharacter(letter);
      if (disassembledComplete != null) {
        result.push([
          ...disassembledComplete.choseong,
          ...disassembledComplete.jungseong,
          ...disassembledComplete.jongseong
        ]);
        continue;
      }
      if (hasProperty(DISASSEMBLED_CONSONANTS_BY_CONSONANT, letter)) {
        const disassembledConsonant = DISASSEMBLED_CONSONANTS_BY_CONSONANT[letter];
        result.push([...disassembledConsonant]);
        continue;
      }
      if (hasProperty(DISASSEMBLED_VOWELS_BY_VOWEL, letter)) {
        const disassembledVowel = DISASSEMBLED_VOWELS_BY_VOWEL[letter];
        result.push([...disassembledVowel]);
        continue;
      }
      result.push([letter]);
    }
    return result;
  }
  function disassemble(str) {
    return disassembleToGroups(str).reduce((hanguls, disassembleds) => `${hanguls}${disassembleds.join("")}`, "");
  }
  function hasBatchim(str, options) {
    const lastChar = str[str.length - 1];
    if (lastChar == null) {
      return false;
    }
    const charCode = lastChar.charCodeAt(0);
    const isNotCompleteHangul = charCode < COMPLETE_HANGUL_START_CHARCODE || charCode > COMPLETE_HANGUL_END_CHARCODE;
    if (isNotCompleteHangul) {
      return false;
    }
    const batchimCode = (charCode - COMPLETE_HANGUL_START_CHARCODE) % NUMBER_OF_JONGSEONG;
    const batchimLength = JONGSEONGS[batchimCode].length;
    switch (options == null ? void 0 : options.only) {
      case "single": {
        return batchimLength === 1;
      }
      case "double": {
        return batchimLength === 2;
      }
      default: {
        return batchimCode > 0;
      }
    }
  }
  var JASO_HANGUL_NFD = {
    START_CHOSEONG: _JASO_HANGUL_NFD[0],
    // ㄱ
    START_JUNGSEONG: _JASO_HANGUL_NFD[1],
    // ㅏ
    START_JONGSEONG: _JASO_HANGUL_NFD[2],
    // ㄱ
    END_CHOSEONG: _JASO_HANGUL_NFD[3],
    // ㅎ
    END_JUNGSEONG: _JASO_HANGUL_NFD[4],
    // ㅣ
    END_JONGSEONG: _JASO_HANGUL_NFD[5]
    // ㅎ
  };
  function getChoseong(word, options = {}) {
    const { keepNonHangul = false } = options;
    if (keepNonHangul) {
      return word.normalize("NFD").replace(REMOVE_NFD_JUNG_JONG_REGEX, "").replace(CHOOSE_NFD_CHOSEONG_REGEX, ($0) => CHOSEONGS[$0.charCodeAt(0) - 4352]);
    }
    return word.normalize("NFD").replace(EXTRACT_CHOSEONG_REGEX, "").replace(CHOOSE_NFD_CHOSEONG_REGEX, ($0) => CHOSEONGS[$0.charCodeAt(0) - 4352]);
  }
  var EXTRACT_CHOSEONG_REGEX = new RegExp(
    `[^\\u${JASO_HANGUL_NFD.START_CHOSEONG.toString(16)}-\\u${JASO_HANGUL_NFD.END_CHOSEONG.toString(16)}ㄱ-ㅎ\\s]+`,
    "ug"
  );
  var CHOOSE_NFD_CHOSEONG_REGEX = new RegExp(
    `[\\u${JASO_HANGUL_NFD.START_CHOSEONG.toString(16)}-\\u${JASO_HANGUL_NFD.END_CHOSEONG.toString(16)}]`,
    "g"
  );
  var REMOVE_NFD_JUNG_JONG_REGEX = new RegExp(
    `[\\u${JASO_HANGUL_NFD.START_JUNGSEONG.toString(16)}-\\u${JASO_HANGUL_NFD.END_JUNGSEONG.toString(16)}\\u${JASO_HANGUL_NFD.START_JONGSEONG.toString(16)}-\\u${JASO_HANGUL_NFD.END_JONGSEONG.toString(16)}]+`,
    "ug"
  );
  var EXTRACT_JUNGSEONG_REGEX = new RegExp(
    `[^\\u${JASO_HANGUL_NFD.START_JUNGSEONG.toString(16)}-\\u${JASO_HANGUL_NFD.END_JUNGSEONG.toString(16)}ㅏ-ㅣ\\s]+`,
    "ug"
  );
  var CHOOSE_NFD_JUNGSEONG_REGEX = new RegExp(
    `[\\u${JASO_HANGUL_NFD.START_JUNGSEONG.toString(16)}-\\u${JASO_HANGUL_NFD.END_JUNGSEONG.toString(16)}]`,
    "g"
  );
  var JUNGSEONGS_COMPOSITE = Object.keys(DISASSEMBLED_VOWELS_BY_VOWEL);
  var EXTRACT_JONGSEONG_REGEX = new RegExp(
    `[^\\u${JASO_HANGUL_NFD.START_JONGSEONG.toString(16)}-\\u${JASO_HANGUL_NFD.END_JONGSEONG.toString(16)}\\s]+`,
    "ug"
  );
  var CHOOSE_NFD_JONGSEONG_REGEX = new RegExp(
    `[\\u${JASO_HANGUL_NFD.START_JONGSEONG.toString(16)}-\\u${JASO_HANGUL_NFD.END_JONGSEONG.toString(16)}]`,
    "g"
  );
  var JONGSEONGS_COMPOSITE = JONGSEONGS.slice(1).map(
    (d) => Object.fromEntries(
      Object.entries(DISASSEMBLED_CONSONANTS_BY_CONSONANT).map(([key, val]) => [val, key])
    )[d]
  );
  var 로_조사 = ["으로/로", "으로서/로서", "으로써/로써", "으로부터/로부터"];
  function josa(word, josa2) {
    if (word.length === 0) {
      return word;
    }
    if (/^[A-Z]+$/.test(word)) {
      const lastChar = word[word.length - 1];
      const koreanPronunciationOfLastChar = ALPHABET_TO_KOREAN[lastChar];
      return word + josaPicker(koreanPronunciationOfLastChar, josa2);
    }
    return word + josaPicker(word, josa2);
  }
  josa.pick = josaPicker;
  function josaPicker(word, josa2) {
    var _a;
    if (word.length === 0) {
      return josa2.split("/")[0];
    }
    const has받침 = hasBatchim(word);
    let index = has받침 ? 0 : 1;
    const is종성ㄹ = has받침 && ((_a = disassembleCompleteCharacter(word[word.length - 1])) == null ? void 0 : _a.jongseong) === "ㄹ";
    const isCaseOf로 = has받침 && is종성ㄹ && 로_조사.includes(josa2);
    if (josa2 === "와/과" || isCaseOf로) {
      index = index === 0 ? 1 : 0;
    }
    return josa2.split("/")[index];
  }
  var 사이시옷_에외사항_목록 = {
    베갯잇: "베갠닏",
    깻잎: "깬닙",
    나뭇잎: "나문닙",
    도리깻열: "도리깬녈",
    뒷윷: "뒨뉻"
  };
  var 단일어_예외사항_단어모음 = {
    전역: "저녁"
  };
  var createExceptionChecker = (exceptionMap) => (hangul) => exceptionMap[hangul];
  var exceptionCheckers = [
    createExceptionChecker(사이시옷_에외사항_목록),
    createExceptionChecker(단일어_예외사항_단어모음)
  ];
  return __toCommonJS(entry_exports);
})();
