// ビート横丁 — BEAT YOKOCHO Multilingual Localization Engine (JA / EN / ES / PT-BR / ZH-TW / KO-KR)
// Natural localization preserving Japanese Street Culture × Music × Urban Fantasy.
import { UI_TEXT_ES, GENRE_ES, PROP_TAG_ES, WORLD_ES, STORY_ES } from './i18n-es.js';
import { UI_TEXT_PT_BR, GENRE_PT_BR, PROP_TAG_PT_BR, WORLD_PT_BR, STORY_PT_BR } from './i18n-pt-br.js';
import { UI_TEXT_ZH_TW, GENRE_ZH_TW, PROP_TAG_ZH_TW, WORLD_ZH_TW, STORY_ZH_TW } from './i18n-zh-tw.js';
import { UI_TEXT_KO_KR, GENRE_KO_KR, PROP_TAG_KO_KR, WORLD_KO_KR, STORY_KO_KR } from './i18n-ko-kr.js';
export { UI_TEXT_ES, GENRE_ES, PROP_TAG_ES, WORLD_ES, STORY_ES };
export { UI_TEXT_PT_BR, GENRE_PT_BR, PROP_TAG_PT_BR, WORLD_PT_BR, STORY_PT_BR };
export { UI_TEXT_ZH_TW, GENRE_ZH_TW, PROP_TAG_ZH_TW, WORLD_ZH_TW, STORY_ZH_TW };
export { UI_TEXT_KO_KR, GENRE_KO_KR, PROP_TAG_KO_KR, WORLD_KO_KR, STORY_KO_KR };

export const SUPPORTED_LANGS = ['ja', 'en', 'es', 'pt-BR', 'zh-TW', 'ko-KR'];

let currentLang = 'ja';
const langListeners = new Set();

export function normalizeLang(value) {
  if (typeof value !== 'string') return null;
  const v = value.trim().toLowerCase();
  if (v === 'ja' || v.startsWith('ja-') || v.startsWith('ja_')) return 'ja';
  if (v === 'en' || v.startsWith('en-') || v.startsWith('en_')) return 'en';
  if (v === 'es' || v.startsWith('es-') || v.startsWith('es_')) return 'es';
  if (v === 'pt' || v === 'pt-br' || v === 'pt_br' || v.startsWith('pt-') || v.startsWith('pt_')) return 'pt-BR';
  if (
    v === 'zh-tw' || v === 'zh_tw' || v === 'zh-hant' || v === 'zh_hant' ||
    v === 'zh-hk' || v === 'zh_hk' || v === 'zh-mo' || v === 'zh_mo' ||
    v.startsWith('zh-tw-') || v.startsWith('zh-hant-') || v.startsWith('zh_hant_')
  ) return 'zh-TW';
  if (v === 'ko' || v === 'ko-kr' || v === 'ko_kr' || v.startsWith('ko-') || v.startsWith('ko_')) return 'ko-KR';
  return null;
}

export function detectBrowserLang(nav = typeof navigator !== 'undefined' ? navigator : null) {
  if (!nav) return 'ja';
  const candidates = Array.isArray(nav.languages) && nav.languages.length
    ? nav.languages
    : (nav.language ? [nav.language] : []);
  for (const code of candidates) {
    if (typeof code !== 'string') continue;
    const lc = code.trim().toLowerCase();
    if (lc === 'ja' || lc.startsWith('ja-') || lc.startsWith('ja_')) return 'ja';
    if (lc === 'ko' || lc.startsWith('ko-') || lc.startsWith('ko_')) return 'ko-KR';
    if (
      lc === 'zh-tw' || lc === 'zh_tw' || lc === 'zh-hant' || lc === 'zh_hant' ||
      lc === 'zh-hk' || lc === 'zh_hk' || lc === 'zh-mo' || lc === 'zh_mo' ||
      lc.startsWith('zh-tw-') || lc.startsWith('zh-hant-') || lc.startsWith('zh_hant_')
    ) return 'zh-TW';
    if (lc === 'pt' || lc.startsWith('pt-') || lc.startsWith('pt_')) return 'pt-BR';
    if (lc === 'es' || lc.startsWith('es-') || lc.startsWith('es_')) return 'es';
    if (lc === 'en' || lc.startsWith('en-') || lc.startsWith('en_')) return 'en';
  }
  // International fallback for non-Japanese browser locales -> English
  return candidates.length ? 'en' : 'ja';
}

export function getLang() {
  return currentLang;
}

export function setLang(lang, { silent = false } = {}) {
  const next = normalizeLang(lang) || 'ja';
  const changed = next !== currentLang;
  currentLang = next;
  if (!silent && changed) {
    for (const fn of langListeners) {
      try { fn(currentLang); } catch {}
    }
  }
  return currentLang;
}

export function onLangChange(listener) {
  langListeners.add(listener);
  return () => langListeners.delete(listener);
}

function interpolate(template, params) {
  if (!params || typeof template !== 'string') return template;
  return template.replace(/\{(\w+)\}/g, (_, k) => (k in params ? String(params[k]) : `{${k}}`));
}

// ============================================================================
// 1. UI & SYSTEM STRINGS (JA / EN)
// ============================================================================
export const UI_TEXT = {
  ja: {
    // Document meta
    docTitle: 'ビート横丁 | Tovrinea Studio',
    docDescription: '4地区の街を楽器にする、Tovrinea Studioのストリートリズムアクション',
    appTitleShort: 'ビート横丁',
    canvasAria: '街の演奏ステージ',

    // Topbar
    districtTitle: 'ビート横丁',
    auditionBtn: '♪ 試聴',
    auditionTitle: '楽曲試聴・確認ラボ (?test=1)',
    calibBtn: '⚙ 調整',
    calibTitle: 'タイミング調整・音量ミキサー・言語設定',
    guideOn: '✦ ガイド',
    guideOff: 'ガイド OFF',
    guideTitle: 'ガイド表示切替',
    pauseAria: '一時停止',
    pauseTitle: '一時停止 (ESC)',
    muteTitle: '音量切替',
    fullscreenTitle: '全画面表示切替',
    fullscreenEnterTitle: '全画面表示に切替',
    fullscreenExitTitle: '全画面表示を解除',
    langSwitchAria: '言語切替',
    langLabelJa: '日本語',
    langLabelEn: 'EN',
    langLabelEs: 'ES',
    langLabelPtBr: 'PT-BR',
    langLabelZhTw: '繁體中文',
    langLabelKoKr: '한국어',

    // Title screen
    titleAria: 'タイトル画面',
    titleEdition: 'ビート横丁 <b>—</b> BEAT YOKOCHO',
    titleHeadingHtml: 'ビート<br><em>横丁</em><span class="star">✦</span>',
    titleTagline: '街を奏でろ。色を取り戻せ。',
    titleCopyHtml: '音楽が途切れ、色を失った街。<br>12の楽曲を奏で、4つの地区のビートをつなぎ、最後のフェスティバルを取り戻そう。',
    titlePlayHtml: 'PLAY <span>✦</span>',
    titlePrologue: 'プロローグ',
    titleEnding: 'エンディング',
    titleInstall: 'アプリとしてインストール',
    titleInstallTitle: 'ホーム画面やPCにアプリとして追加',
    controlsHeading: 'CONTROLS',
    ctrlArrows: '流れてくる矢印で楽器を演奏',
    ctrlSpace: '強拍・決めフレーズのアクセント',
    ctrlCalibKey: '⚙ 調整',
    ctrlCalib: '判定/表示オフセット・音量・言語設定',
    ctrlTouch: 'スマホは下の5ボタンをタップ',

    // Stage Select
    selectAria: 'ステージ選択',
    selectTitle: 'ステージ選択',
    areaNavAria: 'エリア',
    stageListAria: 'ステージ一覧',
    backTitle: '◀ タイトル',
    storyReplayBtn: 'ストーリー回想',
    playStageHtml: 'プレイ <span>✦</span>',
    playStageRouteHtml: 'ルートを選んでプレイ <span>✦</span>',
    stageLocked: '未解放',
    stageClearedCount: 'CLEAR {cleared} / 12',
    stageLegacyRank: '　旧評価 {rank}',
    stageChapterFinal: 'FINAL CHAPTER — 最終章「OUR BEAT」',
    stageMetaLine: 'STAGE {num}　／　{genre}　／　{bpm} BPM　／　{duration} ({bars}小節)',
    stageGoalPrefix: '目標　{objective}',
    stageBestCurrent: 'Ver.4.0 ベスト {score}　／　RANK {rank}{acc}{legacy}',
    stageBestAccPart: '　／　精度 {acc}%',
    stageBestLegacyPart: '　（旧記録：{rank}）',
    stageBestLegacyOnly: 'Ver.4.0 未記録　／　旧記録(LEGACY) {score}・RANK {rank}',
    stageBestEmpty: 'ベスト —　／　最高ランク —',
    stageRoutesPrefix: 'ルート記録　{summary}',
    routeUnplayedShort: '未',

    // Route Select
    routeSelectAria: '演奏ルート選択',
    routeHeadingHtml: '演奏ルートを選択 <span>✦</span>',
    routeSub: '選んだルートで演奏する楽器・譜面・楽曲アレンジが変わります（1曲フル演奏）',
    routeListAria: 'ルート一覧',
    routeKeyHint: 'カードで選択（← →） ／ スタートボタン・SPACE・Enterで開始',
    routeConfirmDefaultHtml: 'このルートでスタート <span>✦</span>',
    routeConfirmNamedHtml: '「{name}」でスタート <span>✦</span>',
    routeStatusUnplayed: '未攻略',
    routeMetaTargets: '対象',
    routeMetaParts: 'パート',
    routeMetaRhythm: 'リズム',

    // HUD & Gameplay
    hudAria: 'プレイ状況',
    hudLogoHtml: 'ビート<em>横丁</em>',
    waveDockAria: 'コマンド波形ドック',
    orbLeftAria: '左矢印キー',
    orbDownAria: '下矢印キー',
    orbSpaceAria: 'スペースキー',
    orbUpAria: '上矢印キー',
    orbRightAria: '右矢印キー',
    skipFinale: 'スキップ ▶',
    devOverlayAria: '譜面同期確認ラボ',
    devModesAria: '再生モード',
    devManual: '手動',
    devAuto: '自動演奏',
    devBacking: '伴奏のみ',
    devMutePlayer: '演奏音OFF',
    devMetro: 'メトロノーム',
    nowTargetPlaying: '演奏中',
    nowTargetUpcoming: 'まもなく演奏開始',
    nowTargetMoving: '移動中',
    nowTargetDash: '次の楽器へダッシュ',
    nowTargetFinish: '演奏フィニッシュ',
    nowTargetRestored: '復活済み ✓',
    nowTargetPhrase: 'フレーズ {hits}/{total} ({pct}%)',
    nowTargetPass: '復活条件クリア ✓',
    nowTargetNeedPct: '復活 {reqPct}%以上',
    linkOpenedNotice: '✦ MUSIC LINK！{names} 開放',
    objectRestoredDetail: '{label} 復活！',
    objectMissedNotice: '「{label}」未復活（ヒット率 {pct}% ／ 必要 {reqPct}%）',
    finalJamBanner12: '✦ FINAL JAM — 全4地区の音がひとつになる！ ✦',
    finalJamBannerDefault: '✦ FINAL JAM — 復活パート合流クライマックス！ ✦',
    outroBanner: '✦ OUTRO — 演奏フィニッシュ！',
    goalProgressFinalJam: '✦ FINAL JAM — 街の音がひとつになるクライマックス！',
    goalProgressOutro: '✦ OUTRO — フィニッシュ！',
    goalProgressMinRestored: '復活 {current}/{target}',
    tutIntro: 'ビートを聴いて準備しよう！まもなくコマンドが流れてきます',
    tutStage0: '左の判定枠に重なったら押そう！押した瞬間に楽器が鳴ります',
    tutStage1: 'ナイス演奏！フレーズ終了時にヒット率50%以上で色彩復活！',
    tutStage2: '✦ 復活成功！復活した楽器はバンドとして鳴り続けます',
    finaleBannerGrand: '✦ ALL 4 DISTRICTS UNITED — FINAL FESTIVAL ✦',
    finaleBannerRoute: '✦ {route} COMPLETE — FULL MIX LIVE ✦',
    finaleBannerClear: '✦ STAGE CLEAR — FULL MIX LIVE ✦',

    // Pause
    pauseScreenAria: '一時停止',
    pauseResumeHtml: '再開 <span>▶</span>',
    pauseCalib: '⚙ タイミング・音量',
    pauseRetry: 'リトライ',
    pauseMap: 'ステージ選択',

    // Results
    resultsAria: 'リザルト',
    resultRouteSelected: '選択ルート：{route}（演奏ランク {rank}）',
    resultGenreRank: '{genre}（演奏ランク {rank}）',
    timingEarly: 'タイミング傾向：やや早め ({ms}ms) — ⚙ 調整 で − 補正がおすすめ',
    timingLate: 'タイミング傾向：やや遅め (+{ms}ms) — ⚙ 調整 で ＋ 補正がおすすめ',
    timingStable: 'タイミング傾向：安定 ({ms}ms)',
    statAccuracy: '演奏精度 (Accuracy)　{val}%',
    statHitRate: 'ヒット率 (Hit Rate)　{val}%',
    statMaxCombo: '最大コンボ　{val}',
    statFinalJamAcc: 'FINAL JAM 精度　{val}%',
    statTotalNotes: '総ノーツ　{val}',
    statRestored: '復活対象　{cur} / {total}',
    statLinks: 'リンク成立　{cur} / {total}',
    statAutoPlayNote: '※ 自動演奏を使用したため、通常記録には保存されません',
    alreadyDonePrefix: '達成済み：{items}',
    alreadyDoneJoiner: ' ／ ',
    resultUnlockedArea: '開放エリア　{names}',
    resultGoalCleared: '目標達成　{objective}',
    resultClearCondition: 'クリア条件　{objective}',
    resultRetry: 'リトライ',
    resultTryRoute: '別ルートに挑戦',
    resultTryOtherRoute: '別ルート：{name}',
    resultStageSelect: 'ステージ選択',
    resultNextStageDefault: '次のステージ',
    resultEndingBtn: 'エンディング ✦',
    resultNextUncleared: '未クリア：STAGE {num} {name}',
    resultNextNamed: '次のステージ：{name}',

    // Ending
    endingAria: 'エンディング',
    endingSummaryHtml: '原宿も、レトロも、アンダーグラウンドも、ネオンも。<br>それぞれの音と色を保ったまま、再びつながった。',
    endingProgress: '復活したステージ　{count} / 12',
    endingReplayBtn: 'エピローグをもう一度',
    endingTitleBtn: 'タイトルへ',
    endingMapHtml: 'ステージ選択へ <span>✦</span>',

    // Story Overlay & Archive
    storyOverlayAria: 'ストーリー演出',
    storySkip: 'スキップ ⏭',
    storyCardHint: 'クリック ／ SPACE ／ Enter で進む',
    storyDialogueHint: 'クリック ／ SPACE で進む　·　ESC でスキップ',
    storyNextHtml: '次へ <span>▶</span>',
    storyContinueHtml: 'つづける <span>✦</span>',
    storyPlayStartHtml: '演奏スタート ▶',
    storyBackTitleHtml: 'タイトルへ戻る <span>✦</span>',
    storyBackArchiveHtml: '回想一覧へ戻る <span>✦</span>',
    storyArchiveAria: 'ストーリー回想',
    storyArchiveTitle: 'ストーリー回想',
    storyArchiveClose: '閉じる ✕',
    storyArchiveLead: 'オープニング・各章タイトル・登場人物との掛け合い・エンディングをいつでも見返せます。',
    storyArchiveLocked: '？？？ （進行で解放）',

    // Calibration & Settings Modal
    calibModalAria: 'タイミング調整と音量設定',
    calibModalKicker: 'SETTINGS — TIMING, AUDIO & LANGUAGE',
    calibModalTitle: '設定（タイミング・音量・言語）',
    calibClose: '閉じる ✕',
    calibTimingTitle: 'タイミングオフセット',
    calibJudgeLabel: '判定オフセット',
    calibJudgeHint: '＋：遅めの入力をジャスト寄りにする（LATEが多いとき）／ −：早めの入力をジャスト寄りにする（EARLYが多いとき）',
    calibVisualLabel: '表示オフセット',
    calibVisualHint: '＋：ノーツが少し早めに判定枠へ届く ／ −：ノーツが少し遅めに届く（音ズレ補正用）',
    calibTapStart: 'メトロノーム計測 開始',
    calibTapStop: 'メトロノーム 停止',
    calibTapPad: 'ビートに合わせてタップ / SPACE',
    calibTapIdle: '120 BPM のクリックに合わせて8〜16回タップすると、中央値から推奨判定オフセットを算出します。',
    calibTapRunning: '120 BPM クリック再生中… ビートに合わせて8〜16回タップ（またはSPACE）してください',
    calibTapMore: '計測 {count}回… あと {remain} 回以上タップしてください',
    calibTrendEarly: '早め (EARLY)',
    calibTrendLate: '遅め (LATE)',
    calibTrendSync: 'ほぼジャスト',
    calibTapResult: '計測 {count}回 ／ 中央値 {median}ms（{trend}） → 推奨判定オフセット {suggest}ms',
    calibApplySuggest: '推奨値を適用',
    calibReset: '初期値に戻す (0ms)',
    calibVolumeTitle: '音量バランス',
    calibVolMaster: 'マスター音量',
    calibVolBgm: '伴奏・バンド (BGM)',
    calibVolPlayer: 'プレイヤー演奏音',
    calibVolSfx: '効果音・クリック (SFX)',
    calibLatencyInfo: 'オーディオ出力レイテンシ自動補正: {ms} ms',
    calibLangTitle: '表示言語 / LANGUAGE / IDIOMA',
    calibLangHint: '日本語・English・Español・PT-BR・繁體中文・한국어を即座に切り替え、選択内容を保存します。',
    calibPwaTitle: 'PWA・オフライン＆アップデート',
    calibPwaChecking: 'オフライン準備を確認中...',
    calibPwaInstall: '⬇ アプリとしてインストール',
    calibPwaCheckUpdate: '↻ 最新バージョン確認',
    calibSaveTitle: 'セーブデータ引き継ぎ（バックアップ）',
    calibSaveAuto: '自動保存保護済み',
    calibSaveExport: '書き出し (JSON)',
    calibSaveImport: '読み込み (復元)',
    calibSaveHint: 'アップデート時もセーブは維持されます。iPhoneのSafariとホーム画面PWA間で移行する際にご利用ください。',

    // Audition Lab (?test=1)
    audModalAria: '楽曲試聴・アレンジ確認ラボ',
    audClose: '閉じる ✕',
    audStageLabel: 'ステージ',
    audRouteLabel: 'ルート',
    audMixLabel: 'ミックス',
    audMixFull: '完成アレンジ (Full Mix)',
    audMixBacking: '伴奏のみ (Backing Only)',
    audMixPlayer: 'プレイヤー担当のみ (Player Only)',
    audStandardRoute: '標準ルート',
    audMetaHtml: '<span>{genre}</span><span>{bpm} BPM</span><span>{key}</span><span>{bars} 小節 / {duration}</span><span>{notes} NOTES ({nps}/s)</span>',
    audPlay: '▶ 再生',
    audPause: '⏸ 一時停止',
    audStop: '■ 停止',
    audSectionJump: 'セクションジャンプ',
    audMixerLabel: '8パート SOLO / MUTE ミキサー',
    audResetMixer: '全解除',

    // PWA & System notices
    pwaModalAria: 'アプリインストール案内',
    pwaModalEdition: 'INSTALL ビート横丁 APP',
    pwaModalTitleDefault: 'ホーム画面に追加してアプリ起動',
    pwaModalTitleIos: 'iPhone / iPad でホーム画面に追加',
    pwaModalTitleOther: 'アプリとしてインストールする方法',
    pwaModalClose: '閉じる ✕',
    pwaModalNote: '※ インストールしなくても、通常のブラウザからそのままプレイできます。',
    pwaIosStep1: 'Safariのツールバーにある「共有」ボタン（四角から上矢印）をタップします。',
    pwaIosStep2: 'メニューを下にスクロールして「ホーム画面に追加」を選択します。',
    pwaIosStep3: '右上の「追加」をタップするとホーム画面に「ビート横丁」のアイコンが作成され、アドレスバーなしの横画面アプリとして起動できます。',
    pwaOtherStep1: 'ブラウザのアドレスバー右端にあるインストールアイコン、またはブラウザメニュー（⋮ / ⋯）を開きます。',
    pwaOtherStep2: '「アプリをインストール」または「ホーム画面に追加」を選択してインストールを完了してください。',
    pwaOtherStep3: '対応していないブラウザ環境でも、そのまま通常のブラウザゲームとして快適にプレイできます。',
    pwaOfflineActive: 'オフライン稼働中',
    pwaOfflineReady: 'オフライン準備完了 ({cached}/{total})',
    pwaOfflineCaching: 'オフライン用データ取得中 {pct}%',
    pwaOfflineOnline: 'オンライン（自動キャッシュ待機）',
    pwaInstalledNotice: '「ビート横丁」をアプリとしてインストールしました ✦',
    pwaUpdateReady: '✦ 新しいバージョンが準備できました',
    pwaUpdateApplying: '最新バージョンを適用しています...',
    pwaUpdateNow: '今すぐ更新',
    pwaUpdateLater: 'あとで',
    pwaUpdateOffline: 'オフラインのため更新確認不可',
    pwaUpdateChecking: '最新版を確認中...',
    pwaUpdateFound: '新バージョンを検知しました！',
    pwaUpdateLatest: '現在最新バージョンです ✓',
    pwaOfflineBadge: 'オフラインモード（キャッシュでプレイ中）',
    saveExportDone: '書き出し完了 (JSON保存)',
    saveExportFail: '書き出しに失敗しました',
    saveImportInvalid: '無効なセーブファイルです',
    saveImportDone: 'セーブデータを復元しました ✓',
    saveImportFail: '読み込みに失敗しました',
    fsStandaloneNotice: 'ホーム画面Webアプリとして全画面表示中です',
    fsIosGuideNotice: 'iPhoneでは「共有 → ホーム画面に追加」から全画面Webアプリとして起動できます（通常表示でもそのままプレイ可能）',
    fsUnsupportedNotice: 'このブラウザーでは全画面表示を利用できません（通常表示のまま問題なくプレイできます）',
    fsIosRetryNotice: 'iPhoneでは「共有 → ホーム画面に追加」から全画面表示できます（通常表示でもそのままプレイ可能）',
    fsFailedNotice: '全画面表示に切り替えられませんでした（通常表示のまま問題なくプレイできます）',
    orientForce: '↻ 端末を横向きにしてください',
    orientRecommend: '↻ 横画面（LANDSCAPE）でのプレイをおすすめします',
    footerBrandName: 'ビート横丁',
    footerHelpTouch: '流れてくるコマンドが左の枠に重なったら下の5ボタンをタップ',
    footerHelpDesk: '← ↓ ↑ → ＆ SPACE で街の楽器を演奏　／　⚙ 調整 で判定オフセット設定'
  },

  en: {
    // Document meta
    docTitle: 'BEAT YOKOCHO | Tovrinea Studio',
    docDescription: 'Play the streets. Bring back the color. The city is your instrument. Every move is music.',
    appTitleShort: 'BEAT YOKOCHO',
    canvasAria: 'Street rhythm performance stage',

    // Topbar
    districtTitle: 'BEAT YOKOCHO',
    auditionBtn: '♪ LAB',
    auditionTitle: 'Song Audition & Note Chart Lab (?test=1)',
    calibBtn: '⚙ SETTINGS',
    calibTitle: 'Timing Offset, Audio Mix & Language',
    guideOn: '✦ GUIDE',
    guideOff: 'GUIDE OFF',
    guideTitle: 'Toggle Guide',
    pauseAria: 'Pause',
    pauseTitle: 'Pause (ESC)',
    muteTitle: 'Toggle Mute',
    fullscreenTitle: 'Toggle Fullscreen',
    fullscreenEnterTitle: 'Enter Fullscreen',
    fullscreenExitTitle: 'Exit Fullscreen',
    langSwitchAria: 'Language selector',
    langLabelJa: '日本語',
    langLabelEn: 'EN',
    langLabelEs: 'ES',
    langLabelPtBr: 'PT-BR',
    langLabelZhTw: '繁體中文',
    langLabelKoKr: '한국어',

    // Title screen
    titleAria: 'Title Screen',
    titleEdition: 'BEAT YOKOCHO <b>—</b> HARAJUKU TO NEON',
    titleHeadingHtml: 'BEAT<br><em>YOKOCHO</em><span class="star">✦</span>',
    titleTagline: 'Play the streets. Bring back the color.',
    titleCopyHtml: 'The city is your instrument. Every move is music.<br>Play 12 original tracks, link four districts, and bring back the FINAL FESTIVAL.',
    titlePlayHtml: 'PLAY <span>✦</span>',
    titlePrologue: 'PROLOGUE',
    titleEnding: 'ENDING',
    titleInstall: 'Install App',
    titleInstallTitle: 'Add BEAT YOKOCHO to your home screen or desktop',
    controlsHeading: 'CONTROLS',
    ctrlArrows: 'Hit the incoming arrows to play street instruments',
    ctrlSpace: 'Accent strong beats & key phrases',
    ctrlCalibKey: '⚙ SETTINGS',
    ctrlCalib: 'Timing offset, audio mix & language',
    ctrlTouch: 'Tap the 5 bottom buttons on mobile',

    // Stage Select
    selectAria: 'Stage Select',
    selectTitle: 'Stage Select',
    areaNavAria: 'Districts',
    stageListAria: 'Stage List',
    backTitle: '◀ Title',
    storyReplayBtn: 'Story Replay',
    playStageHtml: 'PLAY <span>✦</span>',
    playStageRouteHtml: 'CHOOSE ROUTE <span>✦</span>',
    stageLocked: 'LOCKED',
    stageClearedCount: 'CLEAR {cleared} / 12',
    stageLegacyRank: ' · LEGACY {rank}',
    stageChapterFinal: 'FINAL CHAPTER — "OUR BEAT"',
    stageMetaLine: 'STAGE {num} · {genre} · {bpm} BPM · {duration} ({bars} BARS)',
    stageGoalPrefix: 'GOAL: {objective}',
    stageBestCurrent: 'Ver.4.0 BEST {score} · RANK {rank}{acc}{legacy}',
    stageBestAccPart: ' · ACC {acc}%',
    stageBestLegacyPart: ' (LEGACY {rank})',
    stageBestLegacyOnly: 'Ver.4.0 NO RECORD · LEGACY {score} · RANK {rank}',
    stageBestEmpty: 'BEST — · TOP RANK —',
    stageRoutesPrefix: 'ROUTES: {summary}',
    routeUnplayedShort: '—',

    // Route Select
    routeSelectAria: 'Select Performance Route',
    routeHeadingHtml: 'SELECT YOUR ROUTE <span>✦</span>',
    routeSub: 'Your route changes the instruments, Note Chart, and arrangement for the full song.',
    routeListAria: 'Available Routes',
    routeKeyHint: 'Pick a card (← →) · Press START, SPACE, or Enter to play',
    routeConfirmDefaultHtml: 'START THIS ROUTE <span>✦</span>',
    routeConfirmNamedHtml: 'PLAY "{name}" <span>✦</span>',
    routeStatusUnplayed: 'NEW',
    routeMetaTargets: 'TARGETS',
    routeMetaParts: 'PARTS',
    routeMetaRhythm: 'GROOVE',

    // HUD & Gameplay
    hudAria: 'Gameplay Status',
    hudLogoHtml: 'BEAT <em>YOKOCHO</em>',
    waveDockAria: 'Command Waveform Dock',
    orbLeftAria: 'Left Arrow',
    orbDownAria: 'Down Arrow',
    orbSpaceAria: 'Spacebar',
    orbUpAria: 'Up Arrow',
    orbRightAria: 'Right Arrow',
    skipFinale: 'SKIP ▶',
    devOverlayAria: 'Note Chart Sync Lab',
    devModesAria: 'Playback Mode',
    devManual: 'Manual',
    devAuto: 'Auto Play',
    devBacking: 'Backing Only',
    devMutePlayer: 'Mute Player',
    devMetro: 'Metronome',
    nowTargetPlaying: 'PLAYING',
    nowTargetUpcoming: 'GET READY',
    nowTargetMoving: 'MOVING',
    nowTargetDash: 'NEXT INSTRUMENT',
    nowTargetFinish: 'FINISHING',
    nowTargetRestored: 'RESTORED ✓',
    nowTargetPhrase: 'PHRASE {hits}/{total} ({pct}%)',
    nowTargetPass: 'RESTORE READY ✓',
    nowTargetNeedPct: 'NEED {reqPct}%+',
    linkOpenedNotice: '✦ MUSIC LINK! {names} UNLOCKED',
    objectRestoredDetail: '{label} RESTORED!',
    objectMissedNotice: '"{label}" NOT RESTORED (Hit Rate {pct}% / Need {reqPct}%)',
    finalJamBanner12: '✦ FINAL JAM — ALL FOUR DISTRICTS AS ONE! ✦',
    finalJamBannerDefault: '✦ FINAL JAM — ALL RESTORED PARTS UNITE! ✦',
    outroBanner: '✦ OUTRO — FINISH THE TRACK! ✦',
    goalProgressFinalJam: '✦ FINAL JAM — THE WHOLE CITY PLAYS AS ONE!',
    goalProgressOutro: '✦ OUTRO — FINISH STRONG!',
    goalProgressMinRestored: 'RESTORED {current}/{target}',
    tutIntro: 'Catch the beat and get ready—notes are coming in!',
    tutStage0: 'Hit when notes reach the left ring! Every press plays the instrument live.',
    tutStage1: 'Nice groove! Hit 50%+ of the phrase to bring back the color!',
    tutStage2: '✦ RESTORED! Every restored instrument keeps playing in your band!',
    finaleBannerGrand: '✦ ALL 4 DISTRICTS UNITED — FINAL FESTIVAL ✦',
    finaleBannerRoute: '✦ {route} COMPLETE — FULL MIX LIVE ✦',
    finaleBannerClear: '✦ STAGE CLEAR — FULL MIX LIVE ✦',

    // Pause
    pauseScreenAria: 'Paused',
    pauseResumeHtml: 'RESUME <span>▶</span>',
    pauseCalib: '⚙ Settings',
    pauseRetry: 'Retry',
    pauseMap: 'Stage Select',

    // Results
    resultsAria: 'Results',
    resultRouteSelected: 'Route: {route} (Performance Rank {rank})',
    resultGenreRank: '{genre} (Performance Rank {rank})',
    timingEarly: 'Timing Trend: Slightly Early ({ms}ms) — try a − offset in Settings',
    timingLate: 'Timing Trend: Slightly Late (+{ms}ms) — try a + offset in Settings',
    timingStable: 'Timing Trend: Solid ({ms}ms)',
    statAccuracy: 'Accuracy  {val}%',
    statHitRate: 'Hit Rate  {val}%',
    statMaxCombo: 'Max Combo  {val}',
    statFinalJamAcc: 'FINAL JAM Accuracy  {val}%',
    statTotalNotes: 'Total Notes  {val}',
    statRestored: 'Restored  {cur} / {total}',
    statLinks: 'Links Opened  {cur} / {total}',
    statAutoPlayNote: '* Auto Play was used — this run is not saved to normal records.',
    alreadyDonePrefix: 'Completed: {items}',
    alreadyDoneJoiner: ' / ',
    resultUnlockedArea: 'UNLOCKED: {names}',
    resultGoalCleared: 'GOAL COMPLETE: {objective}',
    resultClearCondition: 'CLEAR GOAL: {objective}',
    resultRetry: 'Retry',
    resultTryRoute: 'Try Other Route',
    resultTryOtherRoute: 'Other Route: {name}',
    resultStageSelect: 'Stage Select',
    resultNextStageDefault: 'Next Stage',
    resultEndingBtn: 'Ending ✦',
    resultNextUncleared: 'Next Uncleared: STAGE {num} {name}',
    resultNextNamed: 'Next Stage: {name}',

    // Ending
    endingAria: 'Ending',
    endingSummaryHtml: 'Twelve beats. One unforgettable night.<br>Harajuku, Retro, Underground, and Neon—each kept its own sound and color, and connected once again.',
    endingProgress: 'STAGES RESTORED: {count} / 12',
    endingReplayBtn: 'Replay Epilogue',
    endingTitleBtn: 'Title Screen',
    endingMapHtml: 'Stage Select <span>✦</span>',

    // Story Overlay & Archive
    storyOverlayAria: 'Story Sequence',
    storySkip: 'Skip ⏭',
    storyCardHint: 'Click / SPACE / Enter to continue',
    storyDialogueHint: 'Click / SPACE to advance  ·  ESC to skip',
    storyNextHtml: 'Next <span>▶</span>',
    storyContinueHtml: 'Continue <span>✦</span>',
    storyPlayStartHtml: 'Start Playing ▶',
    storyBackTitleHtml: 'Back to Title <span>✦</span>',
    storyBackArchiveHtml: 'Back to Replay <span>✦</span>',
    storyArchiveAria: 'Story Replay',
    storyArchiveTitle: 'Story Replay',
    storyArchiveClose: 'Close ✕',
    storyArchiveLead: 'Rewatch the prologue, chapter openers, character talks, and ending anytime.',
    storyArchiveLocked: '??? (Unlock through gameplay)',

    // Calibration & Settings Modal
    calibModalAria: 'Timing, Audio & Language Settings',
    calibModalKicker: 'SETTINGS — TIMING, AUDIO & LANGUAGE',
    calibModalTitle: 'Settings',
    calibClose: 'Close ✕',
    calibTimingTitle: 'Timing Offset',
    calibJudgeLabel: 'Timing Offset',
    calibJudgeHint: '+ shifts late inputs closer to PERFECT (more LATE) · − shifts early inputs closer (more EARLY)',
    calibVisualLabel: 'Visual Offset',
    calibVisualHint: '+ makes notes arrive slightly earlier at the hit ring · − makes them arrive slightly later',
    calibTapStart: 'Start Metronome Test',
    calibTapStop: 'Stop Metronome',
    calibTapPad: 'Tap on the Beat / SPACE',
    calibTapIdle: 'Tap 8–16 times with the 120 BPM click to calculate your recommended Timing Offset.',
    calibTapRunning: '120 BPM click active… Tap 8–16 times on the beat (or press SPACE).',
    calibTapMore: '{count} taps recorded… tap at least {remain} more time(s).',
    calibTrendEarly: 'Early',
    calibTrendLate: 'Late',
    calibTrendSync: 'Right on beat',
    calibTapResult: '{count} taps · Median {median}ms ({trend}) → Suggested Timing Offset: {suggest}ms',
    calibApplySuggest: 'Apply Suggestion',
    calibReset: 'Reset to 0ms',
    calibVolumeTitle: 'Audio Mix',
    calibVolMaster: 'Master Volume',
    calibVolBgm: 'Backing Band (BGM)',
    calibVolPlayer: 'Player Instrument',
    calibVolSfx: 'SFX & Clicks',
    calibLatencyInfo: 'Auto audio output latency compensation: {ms} ms',
    calibLangTitle: 'Language / Idioma / 言語',
    calibLangHint: 'Switch between Japanese, English, Spanish, PT-BR, 繁體中文, and 한국어 instantly. Your choice is saved automatically.',
    calibPwaTitle: 'App, Offline & Updates',
    calibPwaChecking: 'Checking offline cache...',
    calibPwaInstall: '⬇ Install App',
    calibPwaCheckUpdate: '↻ Check for Updates',
    calibSaveTitle: 'Save Data Backup',
    calibSaveAuto: 'Auto-Save Protected',
    calibSaveExport: 'Export (JSON)',
    calibSaveImport: 'Import (Restore)',
    calibSaveHint: 'Saves stay intact across updates. Use backup to transfer progress between browsers or devices.',

    // Audition Lab (?test=1)
    audModalAria: 'Song Audition & Arrangement Lab',
    audClose: 'Close ✕',
    audStageLabel: 'Stage',
    audRouteLabel: 'Route',
    audMixLabel: 'Mix',
    audMixFull: 'Full Mix',
    audMixBacking: 'Backing Only',
    audMixPlayer: 'Player Only',
    audStandardRoute: 'Standard Route',
    audMetaHtml: '<span>{genre}</span><span>{bpm} BPM</span><span>{key}</span><span>{bars} Bars / {duration}</span><span>{notes} NOTES ({nps}/s)</span>',
    audPlay: '▶ Play',
    audPause: '⏸ Pause',
    audStop: '■ Stop',
    audSectionJump: 'Section Jump',
    audMixerLabel: '8-Part SOLO / MUTE Mixer',
    audResetMixer: 'Reset All',

    // PWA & System notices
    pwaModalAria: 'Install App Guide',
    pwaModalEdition: 'INSTALL BEAT YOKOCHO APP',
    pwaModalTitleDefault: 'Add to Home Screen',
    pwaModalTitleIos: 'Add to Home Screen on iPhone / iPad',
    pwaModalTitleOther: 'How to Install as an App',
    pwaModalClose: 'Close ✕',
    pwaModalNote: '* No install required—you can play right in your browser anytime.',
    pwaIosStep1: 'Tap the Share button (square with an upward arrow) in Safari’s toolbar.',
    pwaIosStep2: 'Scroll down the menu and choose "Add to Home Screen."',
    pwaIosStep3: 'Tap "Add" in the top right to place BEAT YOKOCHO on your home screen for fullscreen landscape play.',
    pwaOtherStep1: 'Open the install icon in your browser’s address bar, or open the browser menu (⋮ / ⋯).',
    pwaOtherStep2: 'Choose "Install App" or "Add to Home Screen" to finish installing.',
    pwaOtherStep3: 'Even if your browser does not support installing apps, the full game works smoothly in-browser.',
    pwaOfflineActive: 'Running Offline',
    pwaOfflineReady: 'Offline Ready ({cached}/{total})',
    pwaOfflineCaching: 'Caching offline assets {pct}%',
    pwaOfflineOnline: 'Online (Ready to cache)',
    pwaInstalledNotice: 'BEAT YOKOCHO installed as an app ✦',
    pwaUpdateReady: '✦ A new version is ready',
    pwaUpdateApplying: 'Applying latest update...',
    pwaUpdateNow: 'Update Now',
    pwaUpdateLater: 'Later',
    pwaUpdateOffline: 'Cannot check updates while offline',
    pwaUpdateChecking: 'Checking for updates...',
    pwaUpdateFound: 'New version detected!',
    pwaUpdateLatest: 'You are on the latest version ✓',
    pwaOfflineBadge: 'Offline Mode (Playing from cache)',
    saveExportDone: 'Backup exported (JSON)',
    saveExportFail: 'Failed to export backup',
    saveImportInvalid: 'Invalid save backup file',
    saveImportDone: 'Save data restored ✓',
    saveImportFail: 'Failed to load backup',
    fsStandaloneNotice: 'Running fullscreen as a Home Screen Web App',
    fsIosGuideNotice: 'On iPhone, use "Share → Add to Home Screen" for fullscreen play (in-browser play works great too)',
    fsUnsupportedNotice: 'Fullscreen is not supported in this browser (normal view works smoothly)',
    fsIosRetryNotice: 'On iPhone, use "Share → Add to Home Screen" for fullscreen mode',
    fsFailedNotice: 'Could not switch to fullscreen (you can keep playing in normal view)',
    orientForce: '↻ Please rotate your device to landscape',
    orientRecommend: '↻ Landscape orientation is recommended for play',
    footerBrandName: 'BEAT YOKOCHO',
    footerHelpTouch: 'Tap the 5 bottom buttons when notes hit the left ring',
    footerHelpDesk: '← ↓ ↑ → & SPACE to play the streets  ·  ⚙ SETTINGS for Timing Offset'
  },
  es: UI_TEXT_ES,
  'pt-BR': UI_TEXT_PT_BR,
  'zh-TW': UI_TEXT_ZH_TW,
  'ko-KR': UI_TEXT_KO_KR
};

export function t(key, params = null, lang = currentLang) {
  const dict = UI_TEXT[lang] || UI_TEXT.ja;
  const raw = key in dict ? dict[key] : (UI_TEXT.ja[key] ?? key);
  return interpolate(raw, params);
}

// ============================================================================
// 2. GENRE DISPLAY MAP (music.js keeps internal Japanese keys untouched)
// ============================================================================
export const GENRE_EN = {
  'エレクトロポップ': 'Electro Pop',
  'ダンスポップ': 'Dance Pop',
  'ハイパーポップ': 'Hyperpop',
  'チップチューン': 'Chiptune',
  'ディスコ': 'Disco',
  'フューチャーファンク': 'Future Funk',
  'ヒップホップ': 'Hip-Hop',
  'ブレイクビーツ': 'Breakbeats',
  'UKガラージ': 'UK Garage',
  'ハウス': 'House',
  'テクノ': 'Techno',
  'フェスティバル・エレクトロ': 'Festival Electro'
};

export function getGenreLabel(genre, lang = currentLang) {
  if (lang === 'ko-KR') return GENRE_KO_KR[genre] || GENRE_EN[genre] || genre;
  if (lang === 'zh-TW') return GENRE_ZH_TW[genre] || GENRE_EN[genre] || genre;
  if (lang === 'pt-BR') return GENRE_PT_BR[genre] || GENRE_EN[genre] || genre;
  if (lang === 'es') return GENRE_ES[genre] || GENRE_EN[genre] || genre;
  if (lang === 'en') return GENRE_EN[genre] || genre;
  return genre;
}

// ============================================================================
// 3. CANVAS PROP TAGS (art.js)
// ============================================================================
export const PROP_TAG_EN = {
  'グミ': 'GUMMY',
  'ソーダ': 'SODA',
  '古着屋': 'VINTAGE',
  'レコード': 'VINYL',
  'カフェ': 'CAFE',
  'アンプ': 'AMP',
  'ピンク': 'PINK',
  'シアン': 'CYAN',
  '西電源': 'WEST PWR',
  '東電源': 'EAST PWR'
};

export function getPropTagLabel(tag, lang = currentLang) {
  if (!tag) return tag;
  if (lang === 'ko-KR') return PROP_TAG_KO_KR[tag] || PROP_TAG_EN[tag] || tag;
  if (lang === 'zh-TW') return PROP_TAG_ZH_TW[tag] || PROP_TAG_EN[tag] || tag;
  if (lang === 'pt-BR') return PROP_TAG_PT_BR[tag] || PROP_TAG_EN[tag] || tag;
  if (lang === 'es') return PROP_TAG_ES[tag] || PROP_TAG_EN[tag] || tag;
  if (lang === 'en') return PROP_TAG_EN[tag] || tag;
  return tag;
}

// ============================================================================
// 4. WORLD & STAGE DATA TRANSLATIONS (world.js — 12 Stages, 20 Routes)
// ============================================================================
export const WORLD_EN = {
  1: {
    theme: 'Sidewalk shopfront, or the club across the street?',
    objective: 'Restore the Shop Window at MIX SHOP, or the Club Dancer at Harajuku CLUB',
    objects: {
      shutter: 'Shop Shutter',
      neon: 'Neon Sign',
      machine: 'Vending Machine',
      cover: 'Manhole Cover',
      window: 'Shop Window',
      walker: 'Club Dancer',
      'shutter-east': 'East Shutter',
      'neon-east': 'East Neon Sign',
      'window-east': 'Studio Window'
    },
    links: {
      mix: 'MIX SHOP',
      lab: 'BEAT LAB',
      club: 'Harajuku CLUB'
    },
    routes: {
      shop: {
        name: 'Shop Route',
        shortName: 'Shop',
        place: 'Sidewalk · MIX SHOP',
        targetsLabel: 'Shop Shutter · Neon Sign · Shop Window',
        rhythmStyle: 'Steady four-on-the-floor + bright pop melody',
        unlockLabel: 'Unlock MIX SHOP',
        flowSteps: ['Shop Shutter', 'Neon Sign', 'Unlock MIX SHOP', 'Shop Window']
      },
      club: {
        name: 'Club Route',
        shortName: 'Club',
        place: 'Street · Harajuku CLUB',
        targetsLabel: 'Vending Machine · Manhole Cover · Club Dancer',
        rhythmStyle: 'Bouncy off-beat accents + dance groove',
        unlockLabel: 'Unlock Harajuku CLUB',
        flowSteps: ['Vending Machine', 'Manhole Cover', 'Unlock Harajuku CLUB', 'Club Dancer']
      }
    }
  },
  2: {
    theme: 'Weave through packed stalls and open either market.',
    objective: 'Unlock 1 market + restore 4 total targets',
    objects: {
      a: 'Pin Shop Shutter',
      b: 'Accessory Stand',
      c: 'Bead Drum',
      d: 'Ribbon Stall Speaker',
      e: 'Variety Music Box',
      f: 'Stall Caller',
      g: 'Decora Market Chorus',
      h: 'Night Market Lights'
    },
    links: {
      decora: 'Decora Market',
      night: 'Night Market'
    },
    routes: {
      decora: {
        name: 'Decora Market Route',
        shortName: 'Decora',
        place: 'Sidewalk Stalls · Decora Market',
        targetsLabel: 'Pin Shop Shutter · Accessory Stand · Decora Market Chorus · Bead Drum',
        rhythmStyle: 'Snappy double-beats & lively layered rhythms',
        unlockLabel: 'Unlock Decora Market (4 total targets)',
        flowSteps: ['Pin Shop Shutter', 'Accessory Stand', 'Unlock Decora Market', 'Restore 4 Targets']
      },
      night: {
        name: 'Night Market Route',
        shortName: 'Night Market',
        place: 'Street Stalls · Night Market',
        targetsLabel: 'Ribbon Stall Speaker · Variety Music Box · Night Market Lights · Stall Caller',
        rhythmStyle: 'Groove-driven night pop & sparkling rapid hits',
        unlockLabel: 'Unlock Night Market (4 total targets)',
        flowSteps: ['Ribbon Stall Speaker', 'Variety Music Box', 'Unlock Night Market', 'Restore 4 Targets']
      }
    }
  },
  3: {
    theme: 'Your bass pick changes which stage the same synth unlocks.',
    objective: 'Unlock Sugar Stage or Soda Stage, and restore its spotlight act',
    objects: {
      a: 'Candy Synth',
      b: 'Gummy Bass',
      c: 'Soda Bass',
      d: 'Sugar Stage Keys',
      e: 'Soda Stage Chorus',
      f: 'Crepe Shop Shout',
      g: 'Sweets Drum',
      h: 'Square Shutter'
    },
    links: {
      sugar: 'Sugar Stage',
      soda: 'Soda Stage'
    },
    routes: {
      sugar: {
        name: 'Sugar Stage Route',
        shortName: 'Sugar',
        place: 'Sidewalk · Sugar Stage',
        targetsLabel: 'Candy Synth · Gummy Bass · Sugar Stage Keys',
        rhythmStyle: 'High-BPM bursts with playful pop rests',
        unlockLabel: 'Unlock Sugar Stage & Spotlight Keys',
        flowSteps: ['Candy Synth', 'Gummy Bass', 'Unlock Sugar Stage', 'Sugar Stage Keys']
      },
      soda: {
        name: 'Soda Stage Route',
        shortName: 'Soda',
        place: 'Street · Soda Stage',
        targetsLabel: 'Candy Synth · Soda Bass · Soda Stage Chorus',
        rhythmStyle: 'Crisp syncopated bass + soaring chorus',
        unlockLabel: 'Unlock Soda Stage & Spotlight Chorus',
        flowSteps: ['Candy Synth', 'Soda Bass', 'Unlock Soda Stage', 'Soda Stage Chorus']
      }
    }
  },
  4: {
    theme: 'Pick a cabinet, then carry your room part into the next outdoor link.',
    objective: 'Unlock PIXEL Room → Outdoor Stage, or BOSS Room → Victory Plaza',
    objects: {
      a: 'Coin Slot',
      b: 'PIXEL Cabinet',
      c: 'BOSS Cabinet',
      d: 'PIXEL Sound Deck',
      e: 'BOSS Victory Call',
      f: 'Rhythm Cabinet',
      g: 'Hi-Score Display'
    },
    links: {
      pixel: 'PIXEL Room',
      boss: 'BOSS Room',
      'pixel-live': 'Outdoor Stage',
      'boss-live': 'Victory Plaza'
    },
    routes: {
      pixel: {
        name: 'PIXEL Room Route',
        shortName: 'PIXEL Room',
        place: 'PIXEL Room → Outdoor Stage',
        targetsLabel: 'Coin Slot · PIXEL Cabinet · PIXEL Sound Deck · Rhythm Cabinet',
        rhythmStyle: 'Classic 8-bit arpeggios & crisp repeating phrases',
        unlockLabel: 'Unlock PIXEL Room → Outdoor Stage',
        flowSteps: ['Coin Slot', 'PIXEL Cabinet', 'PIXEL Room', 'PIXEL Sound Deck', 'Outdoor Stage']
      },
      boss: {
        name: 'BOSS Room Route',
        shortName: 'BOSS Room',
        place: 'BOSS Room → Victory Plaza',
        targetsLabel: 'Coin Slot · BOSS Cabinet · BOSS Victory Call · Hi-Score Display',
        rhythmStyle: 'Sharp boss-battle runs & tricky accents',
        unlockLabel: 'Unlock BOSS Room → Victory Plaza',
        flowSteps: ['Coin Slot', 'BOSS Cabinet', 'BOSS Room', 'BOSS Victory Call', 'Victory Plaza']
      }
    }
  },
  5: {
    theme: 'Keep the cafe bass and choose your drums, or swap basslines for the lounge.',
    objective: 'Unlock Dance Floor, Record Shop, or Lounge and restore its music',
    objects: {
      a: 'Vintage Shop Drum',
      b: 'Cafe Bass',
      c: 'Record Drum',
      d: 'Dance Keys',
      e: 'Record Player',
      f: 'Vintage Amp',
      g: 'Lounge Chorus'
    },
    links: {
      dance: 'Dance Floor',
      records: 'Record Shop',
      lounge: 'Lounge'
    },
    routes: {
      dance: {
        name: 'Dance Floor Route',
        shortName: 'Dance Floor',
        place: 'Sidewalk · Dance Floor',
        targetsLabel: 'Vintage Shop Drum · Cafe Bass · Dance Keys',
        rhythmStyle: 'Classic four-on-the-floor disco groove',
        unlockLabel: 'Unlock Dance Floor',
        flowSteps: ['Vintage Shop Drum', 'Cafe Bass', 'Dance Floor', 'Dance Keys']
      },
      records: {
        name: 'Record Shop Route',
        shortName: 'Record Shop',
        place: 'Street · Record Shop',
        targetsLabel: 'Record Drum · Cafe Bass · Record Player',
        rhythmStyle: 'Off-beat hi-hats & turntable scratch rhythms',
        unlockLabel: 'Unlock Record Shop',
        flowSteps: ['Record Drum', 'Cafe Bass', 'Record Shop', 'Record Player']
      },
      lounge: {
        name: 'Lounge Route',
        shortName: 'Lounge',
        place: 'Back Area · Lounge',
        targetsLabel: 'Record Drum · Vintage Amp · Lounge Chorus',
        rhythmStyle: 'Laid-back swing & warm layered harmonies',
        unlockLabel: 'Unlock Lounge',
        flowSteps: ['Record Drum', 'Vintage Amp', 'Lounge', 'Lounge Chorus']
      }
    }
  },
  6: {
    theme: 'Layer three roles to power the sound rig and bring in the local chorus.',
    objective: 'Unlock Outdoor Sound Rig & Dance Plaza + restore the Local Chorus',
    objects: {
      a: 'Outdoor Drum',
      b: 'Bass Speaker',
      c: 'Funk Keys',
      d: 'Plaza Speaker',
      e: 'Local Chorus',
      f: 'Dance Pad',
      g: 'DJ Booth Lights'
    },
    links: {
      sound: 'Outdoor Sound Rig',
      dance: 'Dance Plaza'
    },
    flowSteps: ['Unlock Outdoor Sound Rig', 'Plaza Speaker', 'Unlock Dance Plaza', 'Local Chorus']
  },
  7: {
    theme: 'Open the Mural Corridor or the Underpass shortcut into the back jam space.',
    objective: 'Open the Mural Corridor or Underpass, and restore its spotlight act',
    objects: {
      a: 'Graffiti Shutter',
      b: 'Mural Amp',
      c: 'Spray Paint Cans',
      d: 'Underpass Keyboard',
      e: 'Mural Stage',
      f: 'Underpass MC',
      g: 'Underpass Lights'
    },
    links: {
      mural: 'Mural Corridor',
      under: 'Underpass'
    },
    routes: {
      mural: {
        name: 'Mural Corridor Route',
        shortName: 'Mural',
        place: 'Mural Corridor',
        targetsLabel: 'Graffiti Shutter · Mural Amp · Mural Stage',
        rhythmStyle: 'Deep boom-bap with pocket rests and heavy bass',
        unlockLabel: 'Open Mural Corridor & Mural Stage',
        flowSteps: ['Graffiti Shutter', 'Mural Amp', 'Mural Corridor', 'Mural Stage']
      },
      under: {
        name: 'Underpass Route',
        shortName: 'Underpass',
        place: 'Underpass Shortcut',
        targetsLabel: 'Spray Paint Cans · Underpass Keyboard · Underpass MC',
        rhythmStyle: 'Rap-flow syncopation & bouncing rapid hits',
        unlockLabel: 'Open Underpass & Underpass MC',
        flowSteps: ['Spray Paint Cans', 'Underpass Keyboard', 'Underpass', 'Underpass MC']
      }
    }
  },
  8: {
    theme: 'Pair the ramp drums with rail percussion and bass to open the central park.',
    objective: 'Combine Skate Ramp, Rail Percussion & Handrail Bass to unlock Central Park and restore Central Park PA',
    objects: {
      a: 'Skate Ramp',
      b: 'Stair Synth',
      c: 'Bowl Keys',
      d: 'Rail Percussion',
      e: 'Handrail Bass',
      f: 'Central Park PA',
      g: 'Line Lights'
    },
    links: {
      park: 'Central Park'
    },
    flowSteps: ['Skate Ramp', 'Rail Percussion', 'Handrail Bass', 'Central Park', 'Central Park PA']
  },
  9: {
    theme: 'Choose between two underground floors to match your sound and tempo.',
    objective: 'Restore VENUE A PA, or VENUE B Vocals',
    objects: {
      a: 'Subwoofer A',
      b: 'Subwoofer B',
      c: 'Club Shutter',
      d: 'Garage Keys',
      e: 'VENUE A PA',
      f: 'VENUE B Vocals',
      g: 'Underground Metal Drum',
      h: 'Soundcheck Lights'
    },
    links: {
      'venue-a': 'VENUE A',
      'venue-b': 'VENUE B'
    },
    routes: {
      'venue-a': {
        name: 'VENUE A Route',
        shortName: 'VENUE A',
        place: 'Underground Floor · VENUE A',
        targetsLabel: 'Subwoofer A · Club Shutter · VENUE A PA',
        rhythmStyle: 'Deep 2-step sub-bass + rock-solid PA groove',
        unlockLabel: 'Unlock VENUE A & Restore VENUE A PA',
        flowSteps: ['Subwoofer A', 'Club Shutter', 'VENUE A', 'VENUE A PA']
      },
      'venue-b': {
        name: 'VENUE B Route',
        shortName: 'VENUE B',
        place: 'Back Underground Floor · VENUE B',
        targetsLabel: 'Subwoofer B · Club Shutter · Garage Keys · VENUE B Vocals',
        rhythmStyle: 'Skipping UK Garage off-beats + fast vocal chops',
        unlockLabel: 'Unlock VENUE B & Restore VENUE B Vocals',
        flowSteps: ['Subwoofer B', 'Club Shutter', 'Garage Keys', 'VENUE B', 'VENUE B Vocals']
      }
    }
  },
  10: {
    theme: 'Power up Pink Sector PA, then switch to Cyan bass to pass the signal forward.',
    objective: 'Link Pink Sector PA → Cyan Sector PA and restore the Rooftop Harmony',
    objects: {
      a: 'Pink Neon',
      b: 'Light Controller',
      c: 'Cyan Neon',
      d: 'Night Beat',
      e: 'Pink Sector PA',
      f: 'Cyan Sector PA',
      g: 'Rooftop Harmony'
    },
    links: {
      pink: 'Pink Sector',
      cyan: 'Cyan Sector',
      roof: 'Rooftop Stage'
    },
    flowSteps: ['Pink Sector', 'Pink Sector PA', 'Cyan Sector', 'Cyan Sector PA', 'Rooftop Stage']
  },
  11: {
    theme: 'Hold the West power beat while linking the ad grid and East Sector Amp.',
    objective: 'Unlock West Sector & Cross-District Link, and restore West Signal Tower & East Relay Tower',
    objects: {
      a: 'West Sector Power',
      b: 'Digital Billboard',
      c: 'West Signal Tower',
      d: 'East Sector Power',
      e: 'East Sector Amp',
      f: 'East Relay Tower',
      g: 'City Lights'
    },
    links: {
      west: 'West Sector',
      east: 'Cross-District Link'
    },
    flowSteps: ['Unlock West Sector', 'West Signal Tower', 'East Sector Amp', 'Cross-District Link', 'East Relay Tower']
  },
  12: {
    theme: 'Relay Harajuku, Retro, Underground, and Neon—switch basslines to unite the venue.',
    objective: 'Open Harajuku Gate, Underground Gate & Final Venue, and restore Festival Vocals',
    objects: {
      a: 'Harajuku Shutter',
      b: 'Harajuku Neon',
      c: 'Retro Cabinet',
      d: 'Underground Rail',
      e: 'Underground PA',
      f: 'Future Bass',
      g: 'Neon Signal Light',
      h: 'Festival Vocals',
      i: 'Festival Chorus'
    },
    links: {
      fashion: 'Harajuku Gate',
      street: 'Underground Gate',
      final: 'Final Venue'
    },
    flowSteps: ['Harajuku Gate', 'Retro Cabinet', 'Underground Gate', 'Final Venue', 'Festival Vocals']
  }
};

function getWorldPack(lang = currentLang) {
  if (lang === 'ko-KR') return WORLD_KO_KR;
  if (lang === 'zh-TW') return WORLD_ZH_TW;
  if (lang === 'pt-BR') return WORLD_PT_BR;
  if (lang === 'es') return WORLD_ES;
  if (lang === 'en') return WORLD_EN;
  return null;
}

export function getStageTheme(stage, lang = currentLang) {
  if (!stage) return '';
  const pack = getWorldPack(lang);
  if (!pack) return stage.theme;
  return pack[stage.number]?.theme || stage.theme;
}

export function getStageObjective(stage, lang = currentLang) {
  if (!stage) return '';
  const pack = getWorldPack(lang);
  if (!pack) return stage.objective;
  return pack[stage.number]?.objective || stage.objective;
}

export function getObjectLabel(stage, objOrId, lang = currentLang) {
  const obj = typeof objOrId === 'string' ? stage?.byId?.[objOrId] : objOrId;
  const id = typeof objOrId === 'string' ? objOrId : obj?.id;
  const pack = getWorldPack(lang);
  if (!pack) return obj?.label || id || '';
  return pack[stage?.number]?.objects?.[id] || obj?.label || id || '';
}

export function getLinkName(stage, linkOrId, lang = currentLang) {
  const link = typeof linkOrId === 'string' ? stage?.links?.find(l => l.id === linkOrId) : linkOrId;
  const id = typeof linkOrId === 'string' ? linkOrId : link?.id;
  const pack = getWorldPack(lang);
  if (!pack) return link?.name || id || '';
  return pack[stage?.number]?.links?.[id] || link?.name || id || '';
}

export function getRouteText(stage, routeChoice, lang = currentLang) {
  if (!routeChoice) return null;
  const pack = getWorldPack(lang);
  if (!pack) {
    return {
      name: routeChoice.name,
      shortName: routeChoice.name.replace('ルート', '').trim(),
      place: routeChoice.place,
      targetsLabel: routeChoice.targetsLabel,
      rhythmStyle: routeChoice.rhythmStyle,
      unlockLabel: routeChoice.unlockLabel,
      flowSteps: (routeChoice.flowSteps || []).map(fs => fs.label)
    };
  }
  const loc = pack[stage?.number]?.routes?.[routeChoice.id];
  if (!loc) {
    return {
      name: routeChoice.name,
      shortName: routeChoice.name,
      place: routeChoice.place,
      targetsLabel: routeChoice.targetsLabel,
      rhythmStyle: routeChoice.rhythmStyle,
      unlockLabel: routeChoice.unlockLabel,
      flowSteps: (routeChoice.flowSteps || []).map(fs => fs.label)
    };
  }
  return loc;
}

export function getFlowStepLabel(stage, selectedRoute, stepIndex, fallbackLabel, lang = currentLang) {
  const pack = getWorldPack(lang);
  if (!pack) return fallbackLabel;
  const routeId = typeof selectedRoute === 'string' ? selectedRoute : selectedRoute?.id;
  if (routeId) {
    const rt = pack[stage?.number]?.routes?.[routeId];
    if (rt?.flowSteps?.[stepIndex]) return rt.flowSteps[stepIndex];
  }
  const lin = pack[stage?.number]?.flowSteps;
  if (lin?.[stepIndex]) return lin[stepIndex];
  return fallbackLabel;
}

// ============================================================================
// 5. STORY, CHARACTERS & DIALOGUE TRANSLATIONS (story.js)
// ============================================================================
export const STORY_EN = {
  characters: {
    rizu: {
      name: 'Riz Otoha',
      shortName: 'Riz',
      role: 'Protagonist / Street Musician'
    },
    mil: {
      name: 'MIL',
      shortName: 'MIL',
      role: 'Free-Spirited Dancer at Harajuku CLUB'
    },
    candy: {
      name: 'CANDY',
      shortName: 'CANDY',
      role: 'Market Mood Maker'
    },
    popDrops: {
      name: 'POP DROPS',
      shortName: 'POP DROPS',
      role: 'Harajuku Trio Chorus Group'
    },
    pico: {
      name: 'PICO',
      shortName: 'PICO',
      role: 'Arcade Regular'
    },
    velvetSisters: {
      name: 'VELVET SISTERS',
      shortName: 'VELVET SISTERS',
      role: 'Retro District Chorus Group'
    },
    mcRay: {
      name: 'MC RAY',
      shortName: 'MC RAY',
      role: 'Underground Street MC'
    },
    nova: {
      name: 'NOVA',
      shortName: 'NOVA',
      role: 'Festival Vocalist'
    }
  },

  chapters: [
    {
      numeral: 'CHAPTER 01',
      title: '"MY FIRST JAM"',
      sub: 'AREA 01 — HARAJUKU POP · The First Beat',
      body: 'Riz starts right on her home turf in Harajuku, searching for a way to bring the broken music back.'
    },
    {
      numeral: 'CHAPTER 02',
      title: '"OLD SOUNDS, NEW BEATS"',
      sub: 'AREA 02 — RETRO CULTURE · Echoes of Music',
      body: 'In the sunset district, arcade chips, vinyl spins, and dance grooves still hold sounds passed down through the years.'
    },
    {
      numeral: 'CHAPTER 03',
      title: '"NO RULES, JUST BEATS"',
      sub: 'AREA 03 — UNDERGROUND · Your Own Rhythm',
      body: 'Murals, skate parks, and basement clubs. Out here, music lives free of anyone else’s blueprint.'
    },
    {
      numeral: 'CHAPTER 04',
      title: '"CONNECT THE NIGHT"',
      sub: 'AREA 04 — NEON FUTURE · Lights That Link the City',
      body: 'Inside the Neon District lies the signal path that links all four districts to the Final Festival.'
    }
  ],

  finalChapterCard: {
    numeral: 'FINAL CHAPTER',
    title: '"OUR BEAT"',
    sub: 'STAGE 12 — FINAL FESTIVAL · UNITY ANTHEM',
    body: 'Harajuku’s pop hooks. Retro’s timeless grooves. Underground’s untamed beats. Neon’s futuristic pulse. All four districts are ready for one final jam.'
  },

  areaComplete: {
    0: {
      kicker: 'AREA 01 COMPLETE',
      title: 'HARAJUKU POP — RESONANCE RESTORED',
      body: 'Harajuku’s beats are linked again. Next up: the sunset streets where nostalgic sounds sleep.'
    },
    1: {
      kicker: 'AREA 02 COMPLETE',
      title: 'RETRO CULTURE — RESONANCE RESTORED',
      body: 'Sounds across generations have reconnected. Next up: the night streets alive with untamed rhythm.'
    },
    2: {
      kicker: 'AREA 03 COMPLETE',
      title: 'UNDERGROUND — RESONANCE RESTORED',
      body: 'Freeform beats have the city moving again. Only one district left: the glowing Neon streets.'
    }
  },

  prologue: [
    {
      kicker: 'PROLOGUE — 01',
      title: 'MY BEAT',
      body: 'Once a year, Beat Yokocho’s four districts unite through music. The whole city is gearing up for tonight’s festival—and Riz Otoha can’t wait for everyone to hear the beat she’s been building.'
    },
    {
      kicker: 'PROLOGUE — MY BEAT',
      text: '"Alright. Today’s beat is sounding pretty solid. Hope everyone’s actually listening."'
    },
    {
      kicker: 'PROLOGUE — 02',
      title: 'SILENT FADE',
      body: 'The joint rehearsal begins. Music pours in from all four districts—but the sounds clash instead of locking in. Suddenly, the city’s resonance snaps. Neon signs flicker out, and vibrant color drains from the streets.'
    },
    {
      kicker: 'SILENT FADE',
      text: '"...Huh? Hold up. What is this?"'
    },
    {
      kicker: 'SILENT FADE',
      text: 'The city’s music has gone dark. At this rate, tonight’s festival won’t happen at all.'
    },
    {
      kicker: 'SILENT FADE',
      text: '"I made this track for tonight. No way it’s ending like this."'
    },
    {
      kicker: 'THE SOUND LEFT BEHIND',
      text: 'Walking down the drained street, Riz catches a faint rhythm still lingering in the quiet.'
    },
    {
      kicker: 'THE SOUND LEFT BEHIND',
      text: '"...Wait. Hold up. That sound—one more time."'
    },
    {
      kicker: 'THE SOUND LEFT BEHIND',
      text: 'Shop shutters, vending machines, neon signs. The streets still hold tiny pieces of their own rhythm.'
    },
    {
      kicker: 'THE SOUND LEFT BEHIND',
      text: '"Oh. So it didn’t all disappear after all."'
    },
    {
      kicker: 'THE SOUND LEFT BEHIND',
      text: 'Riz decides to layer her own beat right on top of it.'
    },
    {
      kicker: 'THE SOUND LEFT BEHIND',
      text: '"Alright, let’s test it out. Wanna hear my beat?"'
    },
    {
      kicker: 'MISSION',
      title: 'Play the sounds left in the streets and bring back the color.',
      body: 'First stop: Harajuku’s "FASHION STREET." Layer your beat and wake the city’s resonance.',
      ctaLabel: 'Stage Select ▶'
    }
  ],

  finalUnlock: [
    {
      kicker: 'FINAL STAGE UNLOCKED',
      text: 'Crossing all four districts, Riz has woken the city’s sounds one by one. Everything is finally lined up for the Final Festival.'
    },
    {
      kicker: 'FINAL STAGE UNLOCKED',
      text: '"During that first rehearsal, maybe everyone was only thinking about playing their own sound. ...Okay, I’m guilty of that too."'
    },
    {
      kicker: 'FINAL STAGE UNLOCKED',
      text: '"This time, let’s really listen. Because every sound is different, that’s what makes the track worth playing."'
    },
    {
      kicker: 'FINAL STAGE UNLOCKED',
      text: '"Alright. Ready for the final session?"'
    },
    {
      kicker: 'THE FINAL SESSION',
      title: 'One last track. Link the beats of all four districts.',
      body: 'STAGE 12 — FINAL FESTIVAL is now unlocked.'
    }
  ],

  epilogue: [
    {
      kicker: 'EPILOGUE',
      title: 'NEXT BEAT',
      body: 'Festival night. Music fills the streets once more. Harajuku, Retro, Underground, and Neon—each keeping its own sound and color, connected together again.'
    },
    {
      kicker: 'EPILOGUE — NEXT BEAT',
      text: '"Tonight’s track turned out nothing like what I planned at the start."'
    },
    {
      kicker: 'EPILOGUE — NEXT BEAT',
      text: '"...But I think I like this version better."'
    },
    {
      kicker: 'EPILOGUE — NEXT BEAT',
      text: 'The track she meant to build alone had quietly become a song played with the entire city.'
    },
    {
      kicker: 'EPILOGUE — NEXT BEAT',
      text: '"Wonder what kind of sound I should mix in next."'
    },
    {
      kicker: 'EPILOGUE — NEXT BEAT',
      text: 'Somewhere down the street, a brand-new rhythm drifts into earshot.'
    },
    {
      kicker: 'EPILOGUE — NEXT BEAT',
      text: '"...Hm? Hold up. That sound..."'
    },
    {
      kicker: 'EPILOGUE — NEXT BEAT',
      text: '"Not bad."',
      ctaLabel: 'To Finale ✦'
    }
  ],

  interactions: {
    mil: {
      title: 'Session Talk: MIL',
      stageHint: 'STAGE 01 — Club Route',
      lines: [
        '"That beat kinda makes me wanna dance."',
        '"Right? Wanna throw your sound into the mix too?"'
      ]
    },
    candy: {
      title: 'Session Talk: CANDY',
      stageHint: 'STAGE 02 / 03 — Market & Crepe Stand',
      lines: [
        '"Welcome, welcome! ...Wait, you can turn THAT into music too?"',
        '"Totally. Give me that one more time."'
      ]
    },
    popDrops: {
      title: 'Session Talk: POP DROPS',
      stageHint: 'STAGE 02 / 03 — Harajuku Chorus',
      lines: [
        '"Ready, set—count us in too!"',
        '"Whoa, tight timing. Guess I can’t hold back either."'
      ]
    },
    pico: {
      title: 'Session Talk: PICO',
      stageHint: 'STAGE 04 — BOSS Room Route',
      lines: [
        '"I could listen to these arcade blips all day."',
        '"Same. Loop that and it’s an instant groove."'
      ]
    },
    velvetSisters: {
      title: 'Session Talk: VELVET SISTERS',
      stageHint: 'STAGE 05 / 06 — Retro Chorus',
      lines: [
        '"Don’t just listen to your own sound—hear the one right next to you."',
        '"The sound next to me...? Alright. I’ll give it a shot."'
      ]
    },
    mcRay: {
      title: 'Session Talk: MC RAY',
      stageHint: 'STAGE 07 / 09 — Underground',
      lines: [
        '"You’ve got a solid sound. Come at me with your own beat."',
        '"Same goes for you. Playing it too safe is boring anyway."'
      ]
    },
    nova: {
      title: 'Session Talk: NOVA',
      stageHint: 'STAGE 12 — FINAL FESTIVAL',
      lines: [
        '"Nice beat. Mind if I join in?"',
        '"Of course. I’ve been waiting for you."'
      ]
    }
  },

  stages: {
    1: {
      pre: ['"Seeing Harajuku look this plain is kinda surreal. Well, as long as the sounds are still here, I can work with it."'],
      clear: ['"So the music didn’t vanish—it just stopped connecting. Fine by me. I’ll wire it back together myself."']
    },
    2: {
      pre: ['"Beads, neon lights, music boxes... still totally chaotic out here. Not that I mind."'],
      clear: ['"All these totally random sounds actually lock into a track. Okay, I like where this is going."']
    },
    3: {
      pre: ['"Sweet, flashy, and a little too loud. Classic Harajuku. Let’s crank it all the way up."'],
      clear: [
        'Harajuku’s sounds lock into resonance, and color sweeps across the street. Still, the signal to the other districts remains broken.',
        '"Nice—Harajuku’s back online. Problem is, you can’t run the festival with just one district."',
        '"Guess I’m heading out to pick up the rest of the city’s sounds."'
      ]
    },
    4: {
      pre: ['"Why are 8-bit blips so addictive? Makes me wanna sample the whole arcade."'],
      clear: ['"Didn’t know old game sounds could hit this hard. Might have to borrow this for my own tracks."']
    },
    5: {
      pre: ['"Disco, huh? Not really on my usual playlist... Well, I’ll listen first before I judge."'],
      clear: ['"...Wait a second. This groove actually feels amazing. Maybe I underestimated the classics."']
    },
    6: {
      pre: ['"At this point, my beat could light up the whole plaza. Try to keep up, everyone."'],
      clear: [
        'Street instruments and the local chorus blend together, filling the plaza with a harmony Riz could never have built solo.',
        '"...Wait. My sound alone wouldn’t have come out like that."',
        '"Oh. So I don’t have to control every single note to make something great."'
      ]
    },
    7: {
      pre: ['"Okay, I like this alley already. Nobody out here’s trying to fit in."'],
      clear: ['"Playing the exact same beat gets old fast. This kind of edge? I’m into it."']
    },
    8: {
      pre: ['"That rail sound is wild. It’s not even an instrument—how does it hit that clean?"'],
      clear: ['"Even a skate park turns into a track. Is there anything in this city that ISN’T an instrument?"']
    },
    9: {
      pre: ['"Oh, that sub-bass is heavy. My feet are already chasing the beat. Let’s drop it."'],
      clear: [
        '"Harajuku, Retro, and down here—they’re all totally different. And that’s actually the best part."',
        '"Instead of forcing everything onto my beat, I can ride everyone else’s too. ...Way more fun that way."'
      ]
    },
    10: {
      pre: ['"A neon street with no neon? Hard pass. Ready to light this night back up?"'],
      clear: ['"There it is—that glow. Night streets are supposed to be this loud."']
    },
    11: {
      pre: ['"The sound’s playing, but it’s not reaching across... Maybe the festival rehearsal broke down the same way."'],
      clear: ['"Just stacking louder sounds wasn’t enough. You’ve gotta actually listen to the other side to connect."']
    },
    12: {
      pre: [
        '"Honestly, I’m a little nervous. Pulling this many sounds together is no joke."',
        '"...Well, it’s not like I’m doing this solo."',
        '"Come on—let’s play the whole city!"'
      ],
      clear: [
        'As the final note rings out, all four districts lock into resonance. The broken music reconnects, and radiant color pours back across Beat Yokocho.'
      ]
    }
  },

  rizuGeneric: {
    hit: ['Nice!', 'Love that sound.', 'Just like that!'],
    streak: ['Now I’m locked in.', 'Yeah, feel that groove!'],
    restore: ['Welcome back, sound.', 'Nice—we’re connected.'],
    retry: 'One more time. I’ll make it sound even better.',
    replay: 'Same street doesn’t mean the same track. Let’s see how it hits this time.'
  },

  inPlayCues: {
    s01FirstRestore: 'Whoa, the color came back too?! ...Okay, that’s pretty cool.',
    s01FirstLink: 'Layering the sounds opened up the next spot. Oh—so THAT’S how it works?',
    s12FinalOpen: 'The Final Venue is open. The session linking all four districts begins.',
    s12NovaJoin1: 'Nice beat. Mind if I join in?',
    s12NovaJoin2: 'Of course. I’ve been waiting for you.',
    s12FinalJam: 'Now THIS is our beat!'
  },

  resultQuotes: {
    fail12: '"Some sounds still didn’t reach... It’s fine. One more time—let’s connect them for real."',
    failLink: '"Still missing a sound, or the timing didn’t quite lock. Next run, I’ll link it."',
    failGeneral: '"Hmm, didn’t quite click yet. One more time."',
    clearFallback: '"Nice—we’re connected."',
    novaClear: '"Nice beat. Mind if I join in?"'
  },

  archive: {
    prologueTitle: 'Prologue: "MY BEAT / SILENT FADE"',
    prologueSub: 'Where the story begins',
    finalUnlockTitle: 'FINAL STAGE UNLOCKED',
    finalUnlockSub: 'Toward the final session uniting all four districts',
    epilogueTitle: 'Ending: "NEXT BEAT"',
    epilogueSub: 'FINAL FESTIVAL COMPLETE'
  }
};

export function getStoryPack(lang = currentLang) {
  if (lang === 'ko-KR') return STORY_KO_KR;
  if (lang === 'zh-TW') return STORY_ZH_TW;
  if (lang === 'pt-BR') return STORY_PT_BR;
  if (lang === 'es') return STORY_ES;
  if (lang === 'en') return STORY_EN;
  return null;
}

export function getCharacterText(charObj, lang = currentLang) {
  if (!charObj) return { name: '', shortName: '', role: '' };
  const pack = getStoryPack(lang);
  if (!pack) {
    return {
      name: charObj.name,
      shortName: charObj.shortName || charObj.name,
      role: charObj.role || ''
    };
  }
  const loc = pack.characters[charObj.id];
  return loc || {
    name: charObj.name,
    shortName: charObj.shortName || charObj.name,
    role: charObj.role || ''
  };
}

export function getInPlayCueText(cueId, fallbackText, lang = currentLang) {
  const pack = getStoryPack(lang);
  if (!pack) return fallbackText;
  return pack.inPlayCues[cueId] || fallbackText;
}

export function getRizuGenericLine(category, index = 0, fallback = '', lang = currentLang) {
  const pack = getStoryPack(lang);
  if (!pack) return fallback;
  const entry = pack.rizuGeneric[category];
  if (Array.isArray(entry)) return entry[index % entry.length] || fallback;
  return entry || fallback;
}
