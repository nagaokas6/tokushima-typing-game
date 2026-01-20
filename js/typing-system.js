/**
 * タイピングシステム
 * 徳島タイピングアドベンチャー『新・宝島』
 */

const TypingSystem = {
    currentWord: null,
    currentRomaji: '',
    typedRomaji: '',
    charIndex: 0,
    possiblePatterns: [],

    // コールバック
    onCorrectType: null,
    onWrongType: null,
    onWordComplete: null,

    /**
     * 新しい単語をセット
     * @param {object} word - { display: string, reading: string }
     */
    setWord(word) {
        this.currentWord = word;
        this.typedRomaji = '';
        this.charIndex = 0;

        // 可能なローマ字パターンを生成
        this.possiblePatterns = window.hiraganaToRomaji(word.reading);
        this.currentRomaji = this.possiblePatterns[0]; // プライマリパターン

        return {
            display: word.display,
            reading: word.reading,
            romaji: this.currentRomaji
        };
    },

    /**
     * キー入力を処理
     * @param {string} key - 入力されたキー
     * @returns {object} - { correct: boolean, complete: boolean, charComplete: boolean }
     */
    processInput(key) {
        if (!this.currentWord) {
            return { correct: false, complete: false, charComplete: false };
        }

        const testTyped = this.typedRomaji + key.toLowerCase();

        // 全パターンをチェック
        let matchFound = false;
        let isComplete = false;

        for (const pattern of this.possiblePatterns) {
            if (pattern === testTyped) {
                // 完全一致 - 単語完了
                matchFound = true;
                isComplete = true;
                break;
            }
            if (pattern.startsWith(testTyped)) {
                // 部分一致
                matchFound = true;
                // このパターンに切り替え
                this.currentRomaji = pattern;
                break;
            }
        }

        if (matchFound) {
            this.typedRomaji = testTyped;

            // 文字単位での進捗チェック
            const charComplete = this.checkCharComplete();

            if (isComplete) {
                if (this.onWordComplete) {
                    this.onWordComplete(this.currentWord);
                }
            } else if (this.onCorrectType) {
                this.onCorrectType(key, charComplete);
            }

            return { correct: true, complete: isComplete, charComplete };
        } else {
            // 不正解
            if (this.onWrongType) {
                this.onWrongType(key);
            }
            return { correct: false, complete: false, charComplete: false };
        }
    },

    /**
     * 文字単位での完了をチェック
     * @returns {boolean}
     */
    checkCharComplete() {
        // 簡易的な判定：入力済みのローマ字長さから文字数を推定
        const reading = this.currentWord.reading;
        let romajiPos = 0;

        for (let i = 0; i < reading.length; i++) {
            const char = reading[i];
            const nextChar = reading[i + 1];
            const twoChars = char + (nextChar || '');

            // 拗音チェック
            let romajis;
            if (nextChar && window.ROMAJI_DICT[twoChars]) {
                romajis = window.ROMAJI_DICT[twoChars];
                i++; // 2文字消費
            } else {
                romajis = window.ROMAJI_DICT[char] || [char];
            }

            // 最短のローマ字長を使用
            const minLen = Math.min(...romajis.map(r => r.length));
            romajiPos += minLen;

            if (romajiPos === this.typedRomaji.length) {
                // 文字境界と一致
                if (this.charIndex < i + 1) {
                    this.charIndex = i + 1;
                    return true;
                }
            }
        }

        return false;
    },

    /**
     * 現在の状態を取得
     * @returns {object}
     */
    getState() {
        return {
            word: this.currentWord,
            typed: this.typedRomaji,
            remaining: this.currentRomaji.slice(this.typedRomaji.length),
            charIndex: this.charIndex,
            progress: this.typedRomaji.length / this.currentRomaji.length
        };
    },

    /**
     * リセット
     */
    reset() {
        this.currentWord = null;
        this.currentRomaji = '';
        this.typedRomaji = '';
        this.charIndex = 0;
        this.possiblePatterns = [];
    }
};

// グローバルに公開
window.TypingSystem = TypingSystem;
