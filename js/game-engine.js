/**
 * ゲームエンジン
 * 徳島タイピングアドベンチャー『新・宝島』
 */

const GameEngine = {
    // ゲーム状態
    state: {
        isPlaying: false,
        isPaused: false,
        currentStage: null,
        words: [],
        wordIndex: 0,
        score: 0,
        combo: 0,
        maxCombo: 0,
        correctCount: 0,
        wrongCount: 0,
        timeRemaining: 120,
        voltage: 0,
        isFever: false
    },

    // 設定
    config: {
        baseTime: 120,
        comboThreshold: 10,      // コンボボーナス発生閾値
        feverVoltage: 100,       // フィーバー発動閾値
        feverDuration: 5000,     // フィーバー持続時間
        voltageDecay: 0.5,       // ボルテージ減衰率
        scorePerChar: 10,        // 1文字あたりの基本スコア
        comboBonus: 5            // コンボボーナス倍率
    },

    // タイマー
    timers: {
        game: null,
        voltage: null,
        fever: null
    },

    // コールバック
    callbacks: {
        onTimeUpdate: null,
        onScoreUpdate: null,
        onComboUpdate: null,
        onVoltageUpdate: null,
        onFeverStart: null,
        onFeverEnd: null,
        onWordChange: null,
        onGameEnd: null,
        onCorrectInput: null,
        onWrongInput: null
    },

    /**
     * ゲームを初期化
     * @param {object} stageData - ステージデータ
     */
    init(stageData) {
        this.state = {
            isPlaying: false,
            isPaused: false,
            currentStage: stageData,
            words: this.shuffleArray([...stageData.words]),
            wordIndex: 0,
            score: 0,
            combo: 0,
            maxCombo: 0,
            correctCount: 0,
            wrongCount: 0,
            timeRemaining: this.config.baseTime,
            voltage: 0,
            isFever: false
        };

        // タイピングシステムのコールバック設定
        TypingSystem.onCorrectType = (key, charComplete) => this.handleCorrectType(key, charComplete);
        TypingSystem.onWrongType = (key) => this.handleWrongType(key);
        TypingSystem.onWordComplete = (word) => this.handleWordComplete(word);

        return this.state;
    },

    /**
     * ゲーム開始
     */
    start() {
        this.state.isPlaying = true;
        this.state.isPaused = false;

        // 最初の単語をセット
        this.nextWord();

        // ゲームタイマー開始
        this.timers.game = setInterval(() => {
            if (!this.state.isPaused) {
                this.state.timeRemaining--;

                if (this.callbacks.onTimeUpdate) {
                    this.callbacks.onTimeUpdate(this.state.timeRemaining);
                }

                if (this.state.timeRemaining <= 0) {
                    this.end();
                }
            }
        }, 1000);

        // ボルテージ減衰タイマー
        this.timers.voltage = setInterval(() => {
            if (!this.state.isPaused && !this.state.isFever && this.state.voltage > 0) {
                this.state.voltage = Math.max(0, this.state.voltage - this.config.voltageDecay);
                if (this.callbacks.onVoltageUpdate) {
                    this.callbacks.onVoltageUpdate(this.state.voltage);
                }
            }
        }, 100);
    },

    /**
     * 次の単語へ
     */
    nextWord() {
        if (this.state.wordIndex >= this.state.words.length) {
            // 全単語完了 - シャッフルしてリピート
            this.state.words = this.shuffleArray([...this.state.words]);
            this.state.wordIndex = 0;
        }

        const word = this.state.words[this.state.wordIndex];
        const wordData = TypingSystem.setWord(word);

        if (this.callbacks.onWordChange) {
            this.callbacks.onWordChange(wordData);
        }

        this.state.wordIndex++;
    },

    /**
     * 正解入力時の処理
     */
    handleCorrectType(key, charComplete) {
        // スコア計算
        const baseScore = this.config.scorePerChar;
        const comboBonus = Math.floor(this.state.combo / this.config.comboThreshold) * this.config.comboBonus;
        const feverBonus = this.state.isFever ? 2 : 1;
        const addScore = (baseScore + comboBonus) * feverBonus;

        this.state.score += addScore;
        this.state.combo++;
        this.state.correctCount++;

        if (this.state.combo > this.state.maxCombo) {
            this.state.maxCombo = this.state.combo;
        }

        // ボルテージ上昇
        if (!this.state.isFever) {
            this.state.voltage = Math.min(100, this.state.voltage + 2);

            if (this.state.voltage >= this.config.feverVoltage) {
                this.startFever();
            }
        }

        // コールバック
        if (this.callbacks.onScoreUpdate) {
            this.callbacks.onScoreUpdate(this.state.score, addScore);
        }
        if (this.callbacks.onComboUpdate) {
            this.callbacks.onComboUpdate(this.state.combo);
        }
        if (this.callbacks.onVoltageUpdate) {
            this.callbacks.onVoltageUpdate(this.state.voltage);
        }
        if (this.callbacks.onCorrectInput) {
            this.callbacks.onCorrectInput(key, charComplete);
        }
    },

    /**
     * 不正解入力時の処理
     */
    handleWrongType(key) {
        this.state.combo = 0;
        this.state.wrongCount++;

        // ボルテージ減少
        if (!this.state.isFever) {
            this.state.voltage = Math.max(0, this.state.voltage - 5);
        }

        if (this.callbacks.onComboUpdate) {
            this.callbacks.onComboUpdate(0);
        }
        if (this.callbacks.onVoltageUpdate) {
            this.callbacks.onVoltageUpdate(this.state.voltage);
        }
        if (this.callbacks.onWrongInput) {
            this.callbacks.onWrongInput(key);
        }
    },

    /**
     * 単語完了時の処理
     */
    handleWordComplete(word) {
        // ボーナススコア
        const wordBonus = word.display.length * 50;
        this.state.score += wordBonus;

        if (this.callbacks.onScoreUpdate) {
            this.callbacks.onScoreUpdate(this.state.score, wordBonus);
        }

        // 次の単語へ
        setTimeout(() => {
            this.nextWord();
        }, 300);
    },

    /**
     * フィーバーモード開始
     */
    startFever() {
        this.state.isFever = true;
        this.state.voltage = 100;

        if (this.callbacks.onFeverStart) {
            this.callbacks.onFeverStart();
        }

        // フィーバー終了タイマー
        this.timers.fever = setTimeout(() => {
            this.endFever();
        }, this.config.feverDuration);
    },

    /**
     * フィーバーモード終了
     */
    endFever() {
        this.state.isFever = false;
        this.state.voltage = 50;

        if (this.callbacks.onFeverEnd) {
            this.callbacks.onFeverEnd();
        }
        if (this.callbacks.onVoltageUpdate) {
            this.callbacks.onVoltageUpdate(this.state.voltage);
        }
    },

    /**
     * 一時停止
     */
    pause() {
        this.state.isPaused = true;
    },

    /**
     * 再開
     */
    resume() {
        this.state.isPaused = false;
    },

    /**
     * ゲーム終了
     */
    end() {
        this.state.isPlaying = false;

        // タイマー停止
        clearInterval(this.timers.game);
        clearInterval(this.timers.voltage);
        clearTimeout(this.timers.fever);

        // 結果計算
        const totalTyped = this.state.correctCount + this.state.wrongCount;
        const accuracy = totalTyped > 0 ? Math.round((this.state.correctCount / totalTyped) * 100) : 0;

        const result = {
            stageId: this.state.currentStage.id,
            score: this.state.score,
            maxCombo: this.state.maxCombo,
            accuracy: accuracy,
            correctCount: this.state.correctCount,
            wrongCount: this.state.wrongCount
        };

        if (this.callbacks.onGameEnd) {
            this.callbacks.onGameEnd(result);
        }

        // タイピングシステムリセット
        TypingSystem.reset();

        return result;
    },

    /**
     * キー入力を処理
     * @param {string} key - 入力されたキー
     */
    handleKeyInput(key) {
        if (!this.state.isPlaying || this.state.isPaused) {
            return;
        }

        // 英数字のみ処理
        if (/^[a-zA-Z\-.,!?]$/.test(key)) {
            TypingSystem.processInput(key);
        }
    },

    /**
     * 配列をシャッフル
     * @param {array} array 
     * @returns {array}
     */
    shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    },

    /**
     * 現在の状態を取得
     */
    getState() {
        return { ...this.state };
    }
};

// グローバルに公開
window.GameEngine = GameEngine;
