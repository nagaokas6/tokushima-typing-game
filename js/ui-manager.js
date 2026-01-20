/**
 * UI管理
 * 徳島タイピングアドベンチャー『新・宝島』
 */

const UIManager = {
    // DOM要素のキャッシュ
    elements: {},

    // 現在の画面
    currentScreen: 'title',

    /**
     * 初期化
     */
    init() {
        // 要素のキャッシュ
        this.cacheElements();

        // イベントリスナー設定
        this.setupEventListeners();

        // セーブデータ確認
        this.checkSaveData();
    },

    /**
     * DOM要素をキャッシュ
     */
    cacheElements() {
        this.elements = {
            // 画面
            screens: {
                title: document.getElementById('screen-title'),
                map: document.getElementById('screen-map'),
                game: document.getElementById('screen-game'),
                result: document.getElementById('screen-result'),
                collection: document.getElementById('screen-collection'),
                settings: document.getElementById('screen-settings')
            },

            // タイトル画面
            btnStart: document.getElementById('btn-start'),
            btnContinue: document.getElementById('btn-continue'),
            btnCollection: document.getElementById('btn-collection'),

            // マップ画面
            stageNodes: document.querySelectorAll('.stage-node'),
            btnZukan: document.getElementById('btn-zukan'),
            btnSettings: document.getElementById('btn-settings'),

            // ゲーム画面
            gameTimer: document.getElementById('game-timer'),
            gameScore: document.getElementById('game-score'),
            comboDisplay: document.getElementById('combo-display'),
            comboCount: document.getElementById('combo-count'),
            wordDisplay: document.getElementById('word-display'),
            romajiTyped: document.getElementById('romaji-typed'),
            romajiRemaining: document.getElementById('romaji-remaining'),
            voltageFill: document.getElementById('voltage-fill'),
            musicNotes: document.getElementById('music-notes'),
            countdownOverlay: document.getElementById('countdown-overlay'),
            countdownNumber: document.getElementById('countdown-number'),
            pauseMenu: document.getElementById('pause-menu'),
            btnResume: document.getElementById('btn-resume'),
            btnRetry: document.getElementById('btn-retry'),
            btnQuit: document.getElementById('btn-quit'),

            // 結果画面
            resultScore: document.getElementById('result-score'),
            resultCombo: document.getElementById('result-combo'),
            resultAccuracy: document.getElementById('result-accuracy'),
            resultReward: document.getElementById('result-reward'),
            rewardItem: document.getElementById('reward-item'),
            btnNext: document.getElementById('btn-next'),
            btnRetryResult: document.getElementById('btn-retry-result'),
            btnMap: document.getElementById('btn-map'),

            // 図鑑画面
            btnCollectionBack: document.getElementById('btn-collection-back'),
            collectionOwned: document.getElementById('collection-owned'),
            collectionTotal: document.getElementById('collection-total'),
            collectionGrid: document.getElementById('collection-grid'),

            // 設定画面
            btnSettingsBack: document.getElementById('btn-settings-back'),
            btnSaveSettings: document.getElementById('btn-save-settings')
        };
    },

    /**
     * イベントリスナーを設定
     */
    setupEventListeners() {
        // タイトル画面
        this.elements.btnStart.addEventListener('click', () => this.onStartGame());
        this.elements.btnContinue?.addEventListener('click', () => this.onContinueGame());
        this.elements.btnCollection.addEventListener('click', () => this.showScreen('collection'));

        // マップ画面
        this.elements.stageNodes.forEach(node => {
            node.addEventListener('click', (e) => this.onStageSelect(e));
        });
        this.elements.btnZukan.addEventListener('click', () => this.showScreen('collection'));
        this.elements.btnSettings.addEventListener('click', () => this.showScreen('settings'));

        // ゲーム画面
        this.elements.btnResume.addEventListener('click', () => this.resumeGame());
        this.elements.btnRetry.addEventListener('click', () => this.retryGame());
        this.elements.btnQuit.addEventListener('click', () => this.quitGame());

        // 結果画面
        this.elements.btnNext.addEventListener('click', () => this.onNextStage());
        this.elements.btnRetryResult.addEventListener('click', () => this.retryGame());
        this.elements.btnMap.addEventListener('click', () => this.showScreen('map'));

        // 図鑑画面
        this.elements.btnCollectionBack.addEventListener('click', () => this.goBack());

        // 設定画面
        this.elements.btnSettingsBack.addEventListener('click', () => this.goBack());
        this.elements.btnSaveSettings.addEventListener('click', () => this.saveSettings());

        // キーボード入力
        document.addEventListener('keydown', (e) => this.onKeyDown(e));
    },

    /**
     * セーブデータ確認
     */
    checkSaveData() {
        if (SaveManager.exists()) {
            const data = SaveManager.load();
            if (data.progress.clearedStages.length > 0) {
                this.elements.btnContinue?.classList.remove('hidden');
            }
        }
    },

    /**
     * 画面遷移
     * @param {string} screenName - 遷移先の画面名
     */
    showScreen(screenName) {
        // 現在の画面をフェードアウト
        const current = this.elements.screens[this.currentScreen];
        if (current) {
            current.classList.add('fade-out');
            setTimeout(() => {
                current.classList.remove('active', 'fade-out');
            }, 300);
        }

        // 新しい画面を表示
        setTimeout(() => {
            const next = this.elements.screens[screenName];
            if (next) {
                next.classList.add('active');
                this.currentScreen = screenName;

                // 画面固有の初期化
                if (screenName === 'collection') {
                    this.initCollection();
                } else if (screenName === 'map') {
                    this.updateMapState();
                }
            }
        }, 300);
    },

    /**
     * 戻る処理
     */
    goBack() {
        if (this.currentScreen === 'collection' || this.currentScreen === 'settings') {
            if (SaveManager.exists()) {
                this.showScreen('map');
            } else {
                this.showScreen('title');
            }
        }
    },

    /**
     * ゲーム開始
     */
    onStartGame() {
        SaveManager.createNew();
        this.showScreen('map');
    },

    /**
     * つづきから
     */
    onContinueGame() {
        this.showScreen('map');
    },

    /**
     * マップ状態を更新
     */
    updateMapState() {
        const data = SaveManager.load();

        this.elements.stageNodes.forEach(node => {
            const stageId = parseInt(node.dataset.stage);

            if (data.progress.unlockedStages.includes(stageId)) {
                node.classList.remove('locked');
            } else {
                node.classList.add('locked');
            }

            // クリア済みマーク
            if (data.progress.clearedStages.includes(stageId)) {
                node.querySelector('.stage-icon').textContent = '✅';
            }
        });
    },

    /**
     * ステージ選択
     */
    onStageSelect(e) {
        const node = e.currentTarget;
        if (node.classList.contains('locked')) {
            return;
        }

        const stageId = parseInt(node.dataset.stage);
        this.startStage(stageId);
    },

    /**
     * ステージ開始
     * @param {number} stageId 
     */
    startStage(stageId) {
        // ステージデータを読み込み
        const stageData = window.StageData?.stages.find(s => s.id === stageId);
        if (!stageData) {
            console.error('ステージデータが見つかりません:', stageId);
            return;
        }

        // ゲームエンジン初期化
        GameEngine.init(stageData);

        // ゲームエンジンのコールバック設定
        this.setupGameCallbacks();

        // ゲーム画面へ遷移
        this.showScreen('game');

        // カウントダウン開始
        setTimeout(() => {
            this.startCountdown();
        }, 500);
    },

    /**
     * ゲームコールバック設定
     */
    setupGameCallbacks() {
        GameEngine.callbacks.onTimeUpdate = (time) => {
            this.elements.gameTimer.textContent = `${time}秒`;
        };

        GameEngine.callbacks.onScoreUpdate = (score, added) => {
            this.elements.gameScore.textContent = `${score}点`;
            this.showScorePopup(added);
        };

        GameEngine.callbacks.onComboUpdate = (combo) => {
            if (combo >= 3) {
                this.elements.comboDisplay.classList.add('visible');
                this.elements.comboCount.textContent = combo;
            } else {
                this.elements.comboDisplay.classList.remove('visible');
            }
        };

        GameEngine.callbacks.onVoltageUpdate = (voltage) => {
            this.elements.voltageFill.style.width = `${voltage}%`;
        };

        GameEngine.callbacks.onFeverStart = () => {
            document.getElementById('screen-game').classList.add('fever-mode');
            this.showFeverEffect();
        };

        GameEngine.callbacks.onFeverEnd = () => {
            document.getElementById('screen-game').classList.remove('fever-mode');
        };

        GameEngine.callbacks.onWordChange = (wordData) => {
            this.updateWordDisplay(wordData);
        };

        GameEngine.callbacks.onCorrectInput = (key, charComplete) => {
            this.updateTypingDisplay();
            this.spawnMusicNote();
        };

        GameEngine.callbacks.onWrongInput = (key) => {
            this.showWrongEffect();
        };

        GameEngine.callbacks.onGameEnd = (result) => {
            this.showResult(result);
        };
    },

    /**
     * カウントダウン開始
     */
    startCountdown() {
        const overlay = this.elements.countdownOverlay;
        const number = this.elements.countdownNumber;

        overlay.classList.remove('hidden');

        let count = 3;
        number.textContent = count;

        const interval = setInterval(() => {
            count--;
            if (count > 0) {
                number.textContent = count;
                number.style.animation = 'none';
                number.offsetHeight; // リフロー
                number.style.animation = 'countPop 1s ease-out';
            } else if (count === 0) {
                number.textContent = 'スタート!';
                number.style.fontSize = '5rem';
            } else {
                clearInterval(interval);
                overlay.classList.add('hidden');
                number.style.fontSize = '10rem';
                GameEngine.start();
            }
        }, 1000);
    },

    /**
     * 単語表示を更新
     */
    updateWordDisplay(wordData) {
        const display = this.elements.wordDisplay;
        display.innerHTML = '';

        // 文字ごとに要素を作成
        for (let i = 0; i < wordData.display.length; i++) {
            const charEl = document.createElement('span');
            charEl.className = 'word-char';
            charEl.textContent = wordData.display[i];
            if (i === 0) charEl.classList.add('current');
            display.appendChild(charEl);
        }

        // ローマ字表示
        this.elements.romajiTyped.textContent = '';
        this.elements.romajiRemaining.textContent = wordData.romaji;
    },

    /**
     * タイピング表示を更新
     */
    updateTypingDisplay() {
        const state = TypingSystem.getState();

        // ローマ字表示
        this.elements.romajiTyped.textContent = state.typed;
        this.elements.romajiRemaining.textContent = state.remaining;

        // 文字ハイライト
        const chars = this.elements.wordDisplay.querySelectorAll('.word-char');
        chars.forEach((char, i) => {
            char.classList.remove('current', 'typed');
            if (i < state.charIndex) {
                char.classList.add('typed');
            } else if (i === state.charIndex) {
                char.classList.add('current');
            }
        });
    },

    /**
     * 音符を生成
     */
    spawnMusicNote() {
        const notes = ['♪', '♫', '♬', '🎵', '🎶'];
        const note = document.createElement('span');
        note.className = 'music-note';
        note.textContent = notes[Math.floor(Math.random() * notes.length)];
        note.style.left = `${Math.random() * 80 + 10}%`;
        note.style.bottom = '200px';
        note.style.color = `hsl(${Math.random() * 360}, 80%, 60%)`;

        this.elements.musicNotes.appendChild(note);

        setTimeout(() => {
            note.remove();
        }, 3000);
    },

    /**
     * スコアポップアップ
     */
    showScorePopup(score) {
        const popup = document.createElement('div');
        popup.className = 'score-popup';
        popup.textContent = `+${score}`;
        popup.style.cssText = `
      position: absolute;
      top: 40%;
      left: 50%;
      transform: translateX(-50%);
      font-size: 1.5rem;
      font-weight: bold;
      color: var(--color-gold);
      text-shadow: 2px 2px 0 var(--color-secondary);
      animation: fadeIn 0.5s ease-out forwards;
      z-index: 20;
    `;

        this.elements.screens.game.appendChild(popup);

        setTimeout(() => {
            popup.remove();
        }, 500);
    },

    /**
     * 間違いエフェクト
     */
    showWrongEffect() {
        const board = document.querySelector('.typing-panel');
        board.classList.add('animate-shake');
        setTimeout(() => {
            board.classList.remove('animate-shake');
        }, 300);
    },

    /**
     * フィーバーエフェクト
     */
    showFeverEffect() {
        // 紙吹雪など
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.style.cssText = `
          position: absolute;
          top: -20px;
          left: ${Math.random() * 100}%;
          width: 10px;
          height: 10px;
          background: hsl(${Math.random() * 360}, 80%, 60%);
          animation: confetti 2s ease-out forwards;
          z-index: 100;
        `;
                this.elements.screens.game.appendChild(confetti);
                setTimeout(() => confetti.remove(), 2000);
            }, i * 50);
        }
    },

    /**
     * 結果表示
     */
    showResult(result) {
        this.elements.resultScore.textContent = result.score;
        this.elements.resultCombo.textContent = result.maxCombo;
        this.elements.resultAccuracy.textContent = result.accuracy;

        // セーブ
        SaveManager.updateStageResult(result.stageId, result);

        this.showScreen('result');
    },

    /**
     * 次のステージへ
     */
    onNextStage() {
        const data = SaveManager.load();
        const nextStage = Math.max(...data.progress.unlockedStages);
        if (nextStage <= 6) {
            this.startStage(nextStage);
        } else {
            this.showScreen('map');
        }
    },

    /**
     * リトライ
     */
    retryGame() {
        const stageId = GameEngine.state.currentStage?.id || 1;
        this.elements.pauseMenu.classList.add('hidden');
        this.startStage(stageId);
    },

    /**
     * ゲームを中断してマップへ
     */
    quitGame() {
        GameEngine.end();
        this.elements.pauseMenu.classList.add('hidden');
        this.showScreen('map');
    },

    /**
     * ポーズメニュー表示
     */
    showPauseMenu() {
        GameEngine.pause();
        this.elements.pauseMenu.classList.remove('hidden');
    },

    /**
     * ゲーム再開
     */
    resumeGame() {
        this.elements.pauseMenu.classList.add('hidden');
        GameEngine.resume();
    },

    /**
     * 図鑑初期化
     */
    initCollection() {
        const data = SaveManager.load();
        const collections = window.CollectionData?.items || [];

        this.elements.collectionOwned.textContent = data.collections.length;
        this.elements.collectionTotal.textContent = collections.length;

        const grid = this.elements.collectionGrid;
        grid.innerHTML = '';

        collections.forEach(item => {
            const card = document.createElement('div');
            card.className = 'collection-card';

            const owned = data.collections.includes(item.id);
            if (!owned) {
                card.classList.add('locked');
            }

            card.innerHTML = `
        <div class="card-icon">${owned ? item.icon : '❓'}</div>
        <div class="card-name">${owned ? item.name : '？？？'}</div>
      `;

            if (owned) {
                card.addEventListener('click', () => this.showItemDetail(item));
            }

            grid.appendChild(card);
        });
    },

    /**
     * アイテム詳細表示
     */
    showItemDetail(item) {
        alert(`${item.name}\n\n${item.description}`);
    },

    /**
     * 設定保存
     */
    saveSettings() {
        const settings = {
            volumeBgm: document.getElementById('volume-bgm').value,
            volumeSe: document.getElementById('volume-se').value,
            showHint: document.getElementById('setting-hint').checked,
            showFurigana: document.getElementById('setting-furigana').checked
        };

        const gradeRadio = document.querySelector('input[name="grade"]:checked');
        if (gradeRadio) {
            const data = SaveManager.load();
            data.player.grade = gradeRadio.value;
            data.settings = { ...data.settings, ...settings };
            SaveManager.save(data);
        }

        this.goBack();
    },

    /**
     * キー入力処理
     */
    onKeyDown(e) {
        // ゲーム中のキー入力
        if (this.currentScreen === 'game' && GameEngine.state.isPlaying) {
            // Escapeでポーズ
            if (e.key === 'Escape') {
                if (GameEngine.state.isPaused) {
                    this.resumeGame();
                } else {
                    this.showPauseMenu();
                }
                return;
            }

            // ゲーム入力
            if (!GameEngine.state.isPaused) {
                GameEngine.handleKeyInput(e.key);
            }
        }
    }
};

// グローバルに公開
window.UIManager = UIManager;
