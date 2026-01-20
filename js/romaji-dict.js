/**
 * ローマ字辞書 - 同音異綴り対応
 * 徳島タイピングアドベンチャー『新・宝島』
 */

const ROMAJI_DICT = {
  // 基本ひらがな
  'あ': ['a'], 'い': ['i'], 'う': ['u'], 'え': ['e'], 'お': ['o'],
  'か': ['ka', 'ca'], 'き': ['ki'], 'く': ['ku', 'cu', 'qu'], 'け': ['ke'], 'こ': ['ko', 'co'],
  'さ': ['sa'], 'し': ['si', 'shi', 'ci'], 'す': ['su'], 'せ': ['se', 'ce'], 'そ': ['so'],
  'た': ['ta'], 'ち': ['ti', 'chi'], 'つ': ['tu', 'tsu'], 'て': ['te'], 'と': ['to'],
  'な': ['na'], 'に': ['ni'], 'ぬ': ['nu'], 'ね': ['ne'], 'の': ['no'],
  'は': ['ha'], 'ひ': ['hi'], 'ふ': ['hu', 'fu'], 'へ': ['he'], 'ほ': ['ho'],
  'ま': ['ma'], 'み': ['mi'], 'む': ['mu'], 'め': ['me'], 'も': ['mo'],
  'や': ['ya'], 'ゆ': ['yu'], 'よ': ['yo'],
  'ら': ['ra', 'la'], 'り': ['ri', 'li'], 'る': ['ru', 'lu'], 'れ': ['re', 'le'], 'ろ': ['ro', 'lo'],
  'わ': ['wa'], 'を': ['wo', 'o'], 'ん': ['nn', 'n', 'xn'],
  
  // 濁音
  'が': ['ga'], 'ぎ': ['gi'], 'ぐ': ['gu'], 'げ': ['ge'], 'ご': ['go'],
  'ざ': ['za'], 'じ': ['zi', 'ji'], 'ず': ['zu'], 'ぜ': ['ze'], 'ぞ': ['zo'],
  'だ': ['da'], 'ぢ': ['di', 'ji'], 'づ': ['du', 'zu'], 'で': ['de'], 'ど': ['do'],
  'ば': ['ba'], 'び': ['bi'], 'ぶ': ['bu'], 'べ': ['be'], 'ぼ': ['bo'],
  
  // 半濁音
  'ぱ': ['pa'], 'ぴ': ['pi'], 'ぷ': ['pu'], 'ぺ': ['pe'], 'ぽ': ['po'],
  
  // 拗音
  'きゃ': ['kya'], 'きゅ': ['kyu'], 'きょ': ['kyo'],
  'しゃ': ['sya', 'sha'], 'しゅ': ['syu', 'shu'], 'しょ': ['syo', 'sho'],
  'ちゃ': ['tya', 'cha', 'cya'], 'ちゅ': ['tyu', 'chu', 'cyu'], 'ちょ': ['tyo', 'cho', 'cyo'],
  'にゃ': ['nya'], 'にゅ': ['nyu'], 'にょ': ['nyo'],
  'ひゃ': ['hya'], 'ひゅ': ['hyu'], 'ひょ': ['hyo'],
  'みゃ': ['mya'], 'みゅ': ['myu'], 'みょ': ['myo'],
  'りゃ': ['rya', 'lya'], 'りゅ': ['ryu', 'lyu'], 'りょ': ['ryo', 'lyo'],
  'ぎゃ': ['gya'], 'ぎゅ': ['gyu'], 'ぎょ': ['gyo'],
  'じゃ': ['zya', 'ja', 'jya'], 'じゅ': ['zyu', 'ju', 'jyu'], 'じょ': ['zyo', 'jo', 'jyo'],
  'びゃ': ['bya'], 'びゅ': ['byu'], 'びょ': ['byo'],
  'ぴゃ': ['pya'], 'ぴゅ': ['pyu'], 'ぴょ': ['pyo'],
  
  // 小文字
  'ぁ': ['xa', 'la'], 'ぃ': ['xi', 'li'], 'ぅ': ['xu', 'lu'], 'ぇ': ['xe', 'le'], 'ぉ': ['xo', 'lo'],
  'ゃ': ['xya', 'lya'], 'ゅ': ['xyu', 'lyu'], 'ょ': ['xyo', 'lyo'],
  'っ': ['xtu', 'ltu', 'ltsu', 'xtsu'],
  
  // 特殊
  'ー': ['-'],
  '。': ['.'],
  '、': [','],
  '？': ['?'],
  '！': ['!'],
  
  // カタカナも同様に対応
  'ア': ['a'], 'イ': ['i'], 'ウ': ['u'], 'エ': ['e'], 'オ': ['o'],
  'カ': ['ka', 'ca'], 'キ': ['ki'], 'ク': ['ku', 'cu', 'qu'], 'ケ': ['ke'], 'コ': ['ko', 'co'],
  'サ': ['sa'], 'シ': ['si', 'shi', 'ci'], 'ス': ['su'], 'セ': ['se', 'ce'], 'ソ': ['so'],
  'タ': ['ta'], 'チ': ['ti', 'chi'], 'ツ': ['tu', 'tsu'], 'テ': ['te'], 'ト': ['to'],
  'ナ': ['na'], 'ニ': ['ni'], 'ヌ': ['nu'], 'ネ': ['ne'], 'ノ': ['no'],
  'ハ': ['ha'], 'ヒ': ['hi'], 'フ': ['hu', 'fu'], 'ヘ': ['he'], 'ホ': ['ho'],
  'マ': ['ma'], 'ミ': ['mi'], 'ム': ['mu'], 'メ': ['me'], 'モ': ['mo'],
  'ヤ': ['ya'], 'ユ': ['yu'], 'ヨ': ['yo'],
  'ラ': ['ra', 'la'], 'リ': ['ri', 'li'], 'ル': ['ru', 'lu'], 'レ': ['re', 'le'], 'ロ': ['ro', 'lo'],
  'ワ': ['wa'], 'ヲ': ['wo', 'o'], 'ン': ['nn', 'n', 'xn'],
  'ガ': ['ga'], 'ギ': ['gi'], 'グ': ['gu'], 'ゲ': ['ge'], 'ゴ': ['go'],
  'ザ': ['za'], 'ジ': ['zi', 'ji'], 'ズ': ['zu'], 'ゼ': ['ze'], 'ゾ': ['zo'],
  'ダ': ['da'], 'ヂ': ['di', 'ji'], 'ヅ': ['du', 'zu'], 'デ': ['de'], 'ド': ['do'],
  'バ': ['ba'], 'ビ': ['bi'], 'ブ': ['bu'], 'ベ': ['be'], 'ボ': ['bo'],
  'パ': ['pa'], 'ピ': ['pi'], 'プ': ['pu'], 'ペ': ['pe'], 'ポ': ['po'],
};

// 促音（っ）の処理：次の子音を重ねる
const CONSONANTS = {
  'k': true, 's': true, 't': true, 'h': true, 'm': true,
  'y': true, 'r': true, 'w': true, 'g': true, 'z': true,
  'd': true, 'b': true, 'p': true, 'j': true, 'f': true,
  'c': true, 'n': true
};

/**
 * ひらがな文字列をローマ字に変換（複数パターン対応）
 * @param {string} hiragana - 変換するひらがな
 * @returns {string[]} - 可能なローマ字パターンの配列
 */
function hiraganaToRomaji(hiragana) {
  const results = [''];
  let i = 0;
  
  while (i < hiragana.length) {
    const char = hiragana[i];
    const nextChar = hiragana[i + 1];
    const twoChars = char + (nextChar || '');
    
    // 促音の処理
    if (char === 'っ' || char === 'ッ') {
      if (nextChar) {
        // 次の文字の最初の子音を取得
        const nextRomajis = ROMAJI_DICT[nextChar] || ROMAJI_DICT[twoChars.slice(1, 3)];
        if (nextRomajis) {
          const consonant = nextRomajis[0][0];
          if (CONSONANTS[consonant]) {
            // 子音を重ねる
            const newResults = [];
            for (const result of results) {
              newResults.push(result + consonant);
            }
            results.length = 0;
            results.push(...newResults);
            i++;
            continue;
          }
        }
      }
      // 促音単体の処理
      const smallTsuOptions = ROMAJI_DICT['っ'];
      const newResults = [];
      for (const result of results) {
        for (const option of smallTsuOptions) {
          newResults.push(result + option);
        }
      }
      results.length = 0;
      results.push(...newResults);
      i++;
      continue;
    }
    
    // 拗音（2文字）のチェック
    if (nextChar && ROMAJI_DICT[twoChars]) {
      const options = ROMAJI_DICT[twoChars];
      const newResults = [];
      for (const result of results) {
        for (const option of options) {
          newResults.push(result + option);
        }
      }
      results.length = 0;
      results.push(...newResults);
      i += 2;
      continue;
    }
    
    // 単一文字
    if (ROMAJI_DICT[char]) {
      const options = ROMAJI_DICT[char];
      const newResults = [];
      for (const result of results) {
        for (const option of options) {
          newResults.push(result + option);
        }
      }
      results.length = 0;
      results.push(...newResults);
      i++;
    } else {
      // 辞書にない文字はそのまま
      const newResults = [];
      for (const result of results) {
        newResults.push(result + char);
      }
      results.length = 0;
      results.push(...newResults);
      i++;
    }
  }
  
  return results;
}

/**
 * 入力されたローマ字が正しいかチェック
 * @param {string} hiragana - 元のひらがな
 * @param {string} typed - 入力されたローマ字
 * @returns {object} - { valid: boolean, complete: boolean, remaining: string }
 */
function checkRomajiInput(hiragana, typed) {
  const possibleRomajis = hiraganaToRomaji(hiragana);
  
  for (const romaji of possibleRomajis) {
    if (romaji === typed) {
      return { valid: true, complete: true, remaining: '' };
    }
    if (romaji.startsWith(typed)) {
      return { valid: true, complete: false, remaining: romaji.slice(typed.length) };
    }
  }
  
  return { valid: false, complete: false, remaining: '' };
}

// グローバルに公開
window.ROMAJI_DICT = ROMAJI_DICT;
window.hiraganaToRomaji = hiraganaToRomaji;
window.checkRomajiInput = checkRomajiInput;
