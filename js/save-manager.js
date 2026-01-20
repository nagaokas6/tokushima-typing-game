/**
 * セーブ/ロード管理
 * 徳島タイピングアドベンチャー『新・宝島』
 */

const SaveManager = {
    STORAGE_KEY: 'tokushima_typing_adventure',
    VERSION: '1.0.0',

    // デフォルトのセーブデータ
    defaultData: {
        version: '1.0.0',
        player: {
            name: 'ぼうけんしゃ',
            grade: 'low' // low, mid, high
        },
        progress: {
            currentStage: 1,
            unlockedStages: [1],
            clearedStages: []
        },
        stats: {
            totalScore: 0,
            totalPlayTime: 0,
            accuracy: 0,
            maxCombo: 0,
            gamesPlayed: 0
        },
        collections: [],
        scores: {},
        settings: {
            volumeBgm: 70,
            volumeSe: 80,
            showHint: true,
            showFurigana: true
        },
        createdAt: null,
        updatedAt: null
    },

    /**
     * セーブデータを読み込む
     * @returns {object} セーブデータ
     */
    load() {
        try {
            const savedData = localStorage.getItem(this.STORAGE_KEY);
            if (savedData) {
                const data = JSON.parse(savedData);
                // バージョンチェックと移行
                return this.migrate(data);
            }
        } catch (e) {
            console.warn('セーブデータの読み込みに失敗しました:', e);
        }
        return this.createNew();
    },

    /**
     * 新規セーブデータを作成
     * @returns {object} 新規セーブデータ
     */
    createNew() {
        const data = JSON.parse(JSON.stringify(this.defaultData));
        data.createdAt = new Date().toISOString();
        data.updatedAt = data.createdAt;
        this.save(data);
        return data;
    },

    /**
     * セーブデータを保存
     * @param {object} data - 保存するデータ
     * @returns {boolean} 成功したかどうか
     */
    save(data) {
        try {
            data.updatedAt = new Date().toISOString();
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
            return true;
        } catch (e) {
            console.error('セーブに失敗しました:', e);
            return false;
        }
    },

    /**
     * データ移行（バージョンアップ対応）
     * @param {object} data - 既存のセーブデータ
     * @returns {object} 移行後のデータ
     */
    migrate(data) {
        // バージョンが同じならそのまま返す
        if (data.version === this.VERSION) {
            return data;
        }

        // 将来のバージョンアップ時の移行処理をここに追加
        console.log(`データ移行: ${data.version} -> ${this.VERSION}`);

        // デフォルト値で不足しているフィールドを補完
        const migrated = { ...this.defaultData, ...data };
        migrated.version = this.VERSION;
        this.save(migrated);

        return migrated;
    },

    /**
     * ステージクリア時の更新
     * @param {number} stageId - クリアしたステージID
     * @param {object} result - ゲーム結果
     */
    updateStageResult(stageId, result) {
        const data = this.load();

        // クリア済みに追加
        if (!data.progress.clearedStages.includes(stageId)) {
            data.progress.clearedStages.push(stageId);
        }

        // 次のステージを解放
        const nextStage = stageId + 1;
        if (nextStage <= 6 && !data.progress.unlockedStages.includes(nextStage)) {
            data.progress.unlockedStages.push(nextStage);
        }

        // スコア更新（ハイスコアの場合のみ）
        const key = `stage_${stageId}`;
        if (!data.scores[key] || result.score > data.scores[key].score) {
            data.scores[key] = {
                score: result.score,
                combo: result.maxCombo,
                accuracy: result.accuracy,
                date: new Date().toISOString()
            };
        }

        // 統計更新
        data.stats.totalScore += result.score;
        data.stats.gamesPlayed += 1;
        if (result.maxCombo > data.stats.maxCombo) {
            data.stats.maxCombo = result.maxCombo;
        }

        this.save(data);
        return data;
    },

    /**
     * コレクションを追加
     * @param {string} itemId - アイテムID
     */
    addCollection(itemId) {
        const data = this.load();
        if (!data.collections.includes(itemId)) {
            data.collections.push(itemId);
            this.save(data);
        }
        return data;
    },

    /**
     * 設定を更新
     * @param {object} settings - 新しい設定
     */
    updateSettings(settings) {
        const data = this.load();
        data.settings = { ...data.settings, ...settings };
        this.save(data);
        return data;
    },

    /**
     * セーブデータをリセット
     */
    reset() {
        localStorage.removeItem(this.STORAGE_KEY);
        return this.createNew();
    },

    /**
     * セーブデータが存在するかチェック
     * @returns {boolean}
     */
    exists() {
        return localStorage.getItem(this.STORAGE_KEY) !== null;
    },

    /**
     * 対戦コードを生成
     * @returns {string} Base32エンコードされた対戦コード
     */
    generateBattleCode() {
        const data = this.load();
        const payload = {
            s: data.stats.totalScore,
            c: data.stats.maxCombo,
            a: data.stats.accuracy,
            t: Date.now()
        };

        // 簡易的なBase32風エンコード
        const json = JSON.stringify(payload);
        const encoded = btoa(json).replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');

        // チェックサム追加（先頭2文字）
        const checksum = this.calculateChecksum(encoded);

        return checksum + encoded;
    },

    /**
     * チェックサム計算
     * @param {string} str - 対象文字列
     * @returns {string} 2文字のチェックサム
     */
    calculateChecksum(str) {
        let sum = 0;
        for (let i = 0; i < str.length; i++) {
            sum += str.charCodeAt(i);
        }
        const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
        return chars[sum % 32] + chars[(sum >> 5) % 32];
    }
};

// グローバルに公開
window.SaveManager = SaveManager;
