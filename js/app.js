/**
 * アプリケーションメイン
 * 徳島タイピングアドベンチャー『新・宝島』
 */

// ステージデータ
window.StageData = {
    stages: [
        {
            id: 1,
            name: '西山（スタート）',
            theme: '祖谷',
            difficulty: 'easy',
            bpm: 100,
            timeLimit: 120,
            words: [
                { display: '祖谷', reading: 'いや' },
                { display: 'かずら橋', reading: 'かずらばし' },
                { display: '山', reading: 'やま' },
                { display: '川', reading: 'かわ' },
                { display: '自然', reading: 'しぜん' },
                { display: '渓谷', reading: 'けいこく' },
                { display: '緑', reading: 'みどり' },
                { display: '森', reading: 'もり' },
                { display: '空気', reading: 'くうき' },
                { display: '鳥', reading: 'とり' }
            ]
        },
        {
            id: 2,
            name: '南海岸',
            theme: '海陽',
            difficulty: 'easy',
            bpm: 110,
            timeLimit: 120,
            words: [
                { display: '海', reading: 'うみ' },
                { display: '波', reading: 'なみ' },
                { display: '砂浜', reading: 'すなはま' },
                { display: 'サーフィン', reading: 'さーふぃん' },
                { display: '貝殻', reading: 'かいがら' },
                { display: '潮風', reading: 'しおかぜ' },
                { display: '海陽', reading: 'かいよう' },
                { display: '太陽', reading: 'たいよう' },
                { display: '夏', reading: 'なつ' },
                { display: '泳ぐ', reading: 'およぐ' }
            ]
        },
        {
            id: 3,
            name: '中央原原',
            theme: '吉野川',
            difficulty: 'normal',
            bpm: 120,
            timeLimit: 110,
            words: [
                { display: '吉野川', reading: 'よしのがわ' },
                { display: '藍染め', reading: 'あいぞめ' },
                { display: '農業', reading: 'のうぎょう' },
                { display: '田んぼ', reading: 'たんぼ' },
                { display: '稲', reading: 'いね' },
                { display: 'れんこん', reading: 'れんこん' },
                { display: 'にんじん', reading: 'にんじん' },
                { display: '藍', reading: 'あい' },
                { display: '水', reading: 'みず' },
                { display: '橋', reading: 'はし' },
                { display: '畑', reading: 'はたけ' },
                { display: '野菜', reading: 'やさい' }
            ]
        },
        {
            id: 4,
            name: '東島市',
            theme: '徳島市',
            difficulty: 'normal',
            bpm: 130,
            timeLimit: 110,
            words: [
                { display: '阿波踊り', reading: 'あわおどり' },
                { display: '徳島', reading: 'とくしま' },
                { display: '祭り', reading: 'まつり' },
                { display: '連', reading: 'れん' },
                { display: '踊り子', reading: 'おどりこ' },
                { display: '太鼓', reading: 'たいこ' },
                { display: '笛', reading: 'ふえ' },
                { display: '三味線', reading: 'しゃみせん' },
                { display: '提灯', reading: 'ちょうちん' },
                { display: 'ぞめき', reading: 'ぞめき' },
                { display: '夏祭り', reading: 'なつまつり' },
                { display: '浴衣', reading: 'ゆかた' }
            ]
        },
        {
            id: 5,
            name: '北辰域',
            theme: '阿波',
            difficulty: 'hard',
            bpm: 140,
            timeLimit: 100,
            words: [
                { display: 'すだち', reading: 'すだち' },
                { display: '阿波尾鶏', reading: 'あわおどり' },
                { display: '鳴門金時', reading: 'なるときんとき' },
                { display: '半田そうめん', reading: 'はんだそうめん' },
                { display: '阿波和紙', reading: 'あわわし' },
                { display: '大谷焼', reading: 'おおたにやき' },
                { display: '竹ちくわ', reading: 'たけちくわ' },
                { display: '祖谷そば', reading: 'いやそば' },
                { display: 'ういろう', reading: 'ういろう' },
                { display: '木頭ゆず', reading: 'きとうゆず' },
                { display: '阿波藍', reading: 'あわあい' },
                { display: '和三盆', reading: 'わさんぼん' }
            ]
        },
        {
            id: 6,
            name: '鳴門崎峡（ゴール）',
            theme: '鳴門',
            difficulty: 'hard',
            bpm: 150,
            timeLimit: 100,
            words: [
                { display: '鳴門', reading: 'なると' },
                { display: '渦潮', reading: 'うずしお' },
                { display: '鳴門海峡', reading: 'なるとかいきょう' },
                { display: '大鳴門橋', reading: 'おおなるとばし' },
                { display: '鳴門わかめ', reading: 'なるとわかめ' },
                { display: '鳴門鯛', reading: 'なるとだい' },
                { display: '渦の道', reading: 'うずのみち' },
                { display: '潮流', reading: 'ちょうりゅう' },
                { display: '観潮船', reading: 'かんちょうせん' },
                { display: '海', reading: 'うみ' },
                { display: '島', reading: 'しま' },
                { display: '宝', reading: 'たから' },
                { display: '冒険', reading: 'ぼうけん' },
                { display: '達成', reading: 'たっせい' }
            ]
        }
    ]
};

// 図鑑データ
window.CollectionData = {
    items: [
        // 特産品
        { id: 'sudachi', name: 'すだち', category: '特産品', icon: '🍋', description: '徳島県の特産品。酸味が強く、魚料理や麺類にかけて使われる。全国シェアの98%を誇る。' },
        { id: 'naruto_wakame', name: '鳴門わかめ', category: '特産品', icon: '🥬', description: '鳴門海峡の激しい潮流で育つわかめ。歯ごたえがよく、風味豊か。' },
        { id: 'naruto_kintoki', name: '鳴門金時', category: '特産品', icon: '🍠', description: '甘くてホクホクのさつまいも。砂地で育てられ、糖度が高い。' },
        { id: 'awaodori_chicken', name: '阿波尾鶏', category: '特産品', icon: '🐔', description: '徳島県産のブランド鶏。しっかりした肉質と豊かな味わいが特徴。' },
        { id: 'wasanbon', name: '和三盆', category: '特産品', icon: '🍬', description: '伝統的な製法で作られる高級砂糖。口溶けがよく上品な甘さ。' },

        // 名所
        { id: 'naruto_bridge', name: '大鳴門橋', category: '名所', icon: '🌉', description: '鳴門海峡をまたぐ全長1,629mの吊り橋。渦潮を見下ろすことができる。' },
        { id: 'kazurabashi', name: 'かずら橋', category: '名所', icon: '🌿', description: '祖谷渓にかかるシラクチカズラで編まれた吊り橋。国の重要有形民俗文化財。' },
        { id: 'uzushio', name: '渦潮', category: '名所', icon: '🌀', description: '鳴門海峡で発生する世界最大級の渦潮。直径20mにも達する。' },
        { id: 'bizan', name: '眉山', category: '名所', icon: '⛰️', description: '徳島市のシンボル的な山。夜景スポットとしても有名。' },
        { id: 'iya_valley', name: '祖谷渓', category: '名所', icon: '🏞️', description: '日本三大秘境の一つ。深いV字谷と清流が美しい。' },

        // 文化
        { id: 'awaodori', name: '阿波踊り', category: '文化', icon: '💃', description: '400年の歴史を持つ徳島の伝統芸能。毎年8月に開催される日本最大の盆踊り。' },
        { id: 'aizome', name: '阿波藍', category: '文化', icon: '🎨', description: '「ジャパンブルー」と呼ばれる藍染め。徳島は日本一の藍の産地。' },
        { id: 'awashi', name: '阿波和紙', category: '文化', icon: '📜', description: '1300年の歴史を持つ伝統工芸品。国の伝統的工芸品に指定。' },
        { id: 'ootaniyaki', name: '大谷焼', category: '文化', icon: '🏺', description: '約230年の歴史を持つ陶器。大きな寝ろくろで作る甕が有名。' },
        { id: 'henro', name: 'お遍路', category: '文化', icon: '🚶', description: '四国八十八ヶ所霊場巡り。徳島には23の札所がある。' }
    ]
};

// 追加のスタイル（CSS-in-JS）
const additionalStyles = `
  /* タイトル画面 */
  #screen-title {
    background: linear-gradient(180deg, #87CEEB 0%, #B0E0E6 50%, #FFE4B5 100%);
    align-items: center;
    justify-content: center;
  }
  
  .title-content {
    text-align: center;
    z-index: 10;
  }
  
  .title-logo {
    margin-bottom: 30px;
  }
  
  .title-main-text {
    font-family: var(--font-display);
    font-size: 2.8rem;
    color: var(--color-primary);
    text-shadow: 
      3px 3px 0 white,
      -1px -1px 0 white,
      1px -1px 0 white,
      -1px 1px 0 white;
    margin-bottom: 10px;
  }
  
  .title-sub-text {
    font-family: var(--font-display);
    font-size: 2rem;
    color: var(--text-dark);
  }
  
  .title-sub-text .highlight {
    color: var(--color-secondary);
    font-weight: 900;
  }
  
  .title-character {
    margin: 30px 0;
  }
  
  .title-hero {
    width: 200px;
    height: auto;
    filter: drop-shadow(4px 4px 8px rgba(0, 0, 0, 0.3));
  }
  
  .title-buttons {
    display: flex;
    flex-direction: column;
    gap: 16px;
    align-items: center;
  }
  
  .btn-large {
    padding: 16px 48px;
    font-size: 1.4rem;
  }
  
  .btn-icon-text {
    font-size: 1.5rem;
  }
  
  .title-footer {
    margin-top: 40px;
    opacity: 0.6;
  }
  
  /* 結果画面 */
  #screen-result {
    background: linear-gradient(180deg, #FFD700 0%, #FFA500 100%);
    align-items: center;
    justify-content: center;
  }
  
  .result-content {
    background: rgba(255, 255, 255, 0.95);
    padding: 40px 60px;
    border-radius: var(--radius-xl);
    box-shadow: var(--shadow-lg);
    text-align: center;
    max-width: 500px;
  }
  
  .result-title {
    font-size: 2.5rem;
    color: var(--color-secondary);
    margin-bottom: 30px;
  }
  
  .result-stats {
    display: flex;
    justify-content: space-around;
    margin-bottom: 30px;
  }
  
  .result-stat {
    text-align: center;
  }
  
  .stat-name {
    display: block;
    font-size: 0.9rem;
    color: var(--text-muted);
    margin-bottom: 5px;
  }
  
  .stat-num {
    font-size: 2.5rem;
    font-weight: 900;
    color: var(--color-primary);
  }
  
  .stat-unit {
    font-size: 1rem;
    color: var(--text-muted);
  }
  
  .result-buttons {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  
  /* 図鑑画面 */
  #screen-collection {
    background: var(--bg-parchment);
    flex-direction: column;
  }
  
  .collection-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20px;
    background: var(--color-primary);
    color: white;
  }
  
  .collection-title {
    font-size: 1.5rem;
  }
  
  .collection-count {
    font-size: 1.2rem;
  }
  
  .collection-tabs {
    display: flex;
    gap: 10px;
    padding: 15px;
    background: white;
    border-bottom: 2px solid var(--bg-parchment-dark);
  }
  
  .tab-btn {
    padding: 8px 20px;
    border: 2px solid var(--color-primary);
    border-radius: var(--radius-md);
    background: white;
    color: var(--color-primary);
    cursor: pointer;
    transition: all var(--transition-fast);
  }
  
  .tab-btn.active {
    background: var(--color-primary);
    color: white;
  }
  
  .collection-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
    gap: 15px;
    padding: 20px;
    overflow-y: auto;
    flex: 1;
  }
  
  .collection-card {
    background: white;
    border-radius: var(--radius-lg);
    padding: 15px;
    text-align: center;
    box-shadow: var(--shadow-sm);
    cursor: pointer;
    transition: all var(--transition-fast);
  }
  
  .collection-card:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow-md);
  }
  
  .collection-card.locked {
    background: #ccc;
    cursor: default;
  }
  
  .card-icon {
    font-size: 3rem;
    margin-bottom: 10px;
  }
  
  .card-name {
    font-size: 0.9rem;
    font-weight: bold;
  }
  
  /* 設定画面 */
  #screen-settings {
    background: var(--bg-cream);
    flex-direction: column;
  }
  
  .settings-header {
    display: flex;
    align-items: center;
    gap: 20px;
    padding: 20px;
    background: var(--color-primary);
    color: white;
  }
  
  .settings-title {
    font-size: 1.5rem;
  }
  
  .settings-content {
    padding: 30px;
    flex: 1;
    overflow-y: auto;
  }
  
  .setting-group {
    background: white;
    padding: 20px;
    border-radius: var(--radius-lg);
    margin-bottom: 20px;
    box-shadow: var(--shadow-sm);
  }
  
  .setting-group h3 {
    margin-bottom: 15px;
    color: var(--color-primary);
    font-size: 1.1rem;
  }
  
  .setting-options {
    display: flex;
    gap: 15px;
    flex-wrap: wrap;
  }
  
  .radio-option, .checkbox-option {
    display: flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
    padding: 8px 16px;
    border-radius: var(--radius-md);
    background: var(--bg-cream);
    transition: all var(--transition-fast);
  }
  
  .radio-option:hover, .checkbox-option:hover {
    background: var(--bg-parchment);
  }
  
  .setting-slider {
    display: flex;
    align-items: center;
    gap: 15px;
    margin-bottom: 15px;
  }
  
  .setting-slider input[type="range"] {
    flex: 1;
    height: 8px;
    appearance: none;
    background: var(--bg-parchment);
    border-radius: 4px;
    outline: none;
  }
  
  .setting-slider input[type="range"]::-webkit-slider-thumb {
    appearance: none;
    width: 20px;
    height: 20px;
    background: var(--color-primary);
    border-radius: 50%;
    cursor: pointer;
  }
`;

// スタイルを追加
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);

// アプリケーション初期化
document.addEventListener('DOMContentLoaded', () => {
    console.log('🎮 徳島タイピングアドベンチャー『新・宝島』を起動します...');

    // UIマネージャー初期化
    UIManager.init();

    console.log('✅ ゲームの準備が完了しました！');
});

// IME状態検出（日本語入力モードの警告）
let lastIMEState = false;
document.addEventListener('compositionstart', () => {
    if (!lastIMEState) {
        lastIMEState = true;
        console.warn('⚠️ 日本語入力モードが有効です。半角英数モードに切り替えてください。');
        // TODO: UI上に警告を表示
    }
});

document.addEventListener('compositionend', () => {
    lastIMEState = false;
});

// PWA Service Worker登録
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js')
            .then(reg => console.log('📦 Service Worker登録完了'))
            .catch(err => console.log('Service Worker登録失敗:', err));
    });
}
