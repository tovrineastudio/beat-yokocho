// ビート横丁 — BEAT YOKOCHO Traditional Chinese (Taiwan / zh-TW) Localization Pack
// 以日文原文為基準，採用台灣自然流暢的繁體中文用語，
// 完整保留日本街頭文化、音樂節奏感、角色個性與遊戲內專有名詞一致性。

export const UI_TEXT_ZH_TW = {
  // Document meta
  docTitle: '節拍橫丁 | Tovrinea Studio',
  docDescription: '把四個街區變成樂器，Tovrinea Studio 打造的街頭節奏動作遊戲',
  appTitleShort: '節拍橫丁',
  canvasAria: '街頭演奏舞台',

  // Topbar
  districtTitle: '節拍橫丁',
  auditionBtn: '♪ 試聽',
  auditionTitle: '樂曲試聽與譜面測試室 (?test=1)',
  calibBtn: '⚙ 設定',
  calibTitle: '判定時機調整、音量與語言設定',
  guideOn: '✦ 導覽',
  guideOff: '導覽 OFF',
  guideTitle: '切換導覽顯示',
  pauseAria: '暫停',
  pauseTitle: '暫停 (ESC)',
  muteTitle: '切換靜音',
  fullscreenTitle: '切換全螢幕',
  fullscreenEnterTitle: '進入全螢幕',
  fullscreenExitTitle: '結束全螢幕',
  langSwitchAria: '語言切換',
  langLabelJa: '日本語',
  langLabelEn: 'EN',
  langLabelEs: 'ES',
  langLabelPtBr: 'PT-BR',
  langLabelZhTw: '繁體中文',
  langLabelKoKr: '한국어',

  // Title screen
  titleAria: '標題畫面',
  titleEdition: '節拍橫丁 <b>—</b> BEAT YOKOCHO',
  titleHeadingHtml: '節拍<br><em>橫丁</em><span class="star">✦</span>',
  titleTagline: '奏響街頭，喚回色彩。',
  titleCopyHtml: '音樂中斷、失去色彩的城市。<br>演奏 12 首原創樂曲、串連四大街區節拍，奪回最終的音樂祭！',
  titlePlayHtml: 'PLAY <span>✦</span>',
  titlePrologue: '序章',
  titleEnding: '結局',
  titleInstall: '安裝為應用程式',
  titleInstallTitle: '將「節拍橫丁」加入主畫面或電腦',
  controlsHeading: '操作說明',
  ctrlArrows: '配合流動箭頭演奏街頭樂器',
  ctrlSpace: '強拍與重音過門',
  ctrlCalibKey: '⚙ 設定',
  ctrlCalib: '判定／顯示偏移、音量與語言設定',
  ctrlTouch: '手機請點擊下方 5 個按鈕',

  // Stage Select
  selectAria: '關卡選擇',
  selectTitle: '關卡選擇',
  areaNavAria: '街區',
  stageListAria: '關卡清單',
  backTitle: '◀ 標題',
  storyReplayBtn: '劇情回顧',
  playStageHtml: '開始演奏 <span>✦</span>',
  playStageRouteHtml: '選擇路線開始 <span>✦</span>',
  stageLocked: '尚未解鎖',
  stageClearedCount: 'CLEAR {cleared} / 12',
  stageLegacyRank: ' · 舊版評價 {rank}',
  stageChapterFinal: 'FINAL CHAPTER — 最終章「OUR BEAT」',
  stageMetaLine: 'STAGE {num} · {genre} · {bpm} BPM · {duration} ({bars}小節)',
  stageGoalPrefix: '目標　{objective}',
  stageBestCurrent: 'Ver.4.0 最佳 {score} · RANK {rank}{acc}{legacy}',
  stageBestAccPart: ' · 準確度 {acc}%',
  stageBestLegacyPart: '（舊紀錄：{rank}）',
  stageBestLegacyOnly: 'Ver.4.0 尚無紀錄 · 舊紀錄(LEGACY) {score} · RANK {rank}',
  stageBestEmpty: '最佳 — · 最高評價 —',
  stageRoutesPrefix: '路線紀錄　{summary}',
  routeUnplayedShort: '未',

  // Route Select
  routeSelectAria: '演奏路線選擇',
  routeHeadingHtml: '選擇演奏路線 <span>✦</span>',
  routeSub: '選擇不同路線會改變演奏樂器、譜面與編曲（完整曲目演奏）',
  routeListAria: '路線清單',
  routeKeyHint: '選擇卡片（← →） · 按開始鍵、SPACE 或 Enter 開始',
  routeConfirmDefaultHtml: '以此路線開始 <span>✦</span>',
  routeConfirmNamedHtml: '以「{name}」開始 <span>✦</span>',
  routeStatusUnplayed: '未通關',
  routeMetaTargets: '目標',
  routeMetaParts: '聲部',
  routeMetaRhythm: '節奏',

  // HUD & Gameplay
  hudAria: '演奏狀態',
  hudLogoHtml: '節拍<em>橫丁</em>',
  waveDockAria: '節奏指令列',
  orbLeftAria: '左方向鍵',
  orbDownAria: '下方向鍵',
  orbSpaceAria: '空白鍵',
  orbUpAria: '上方向鍵',
  orbRightAria: '右方向鍵',
  skipFinale: '跳過 ▶',
  devOverlayAria: '譜面同步測試室',
  devModesAria: '播放模式',
  devManual: '手動',
  devAuto: '自動演奏',
  devBacking: '僅伴奏',
  devMutePlayer: '靜音演奏',
  devMetro: '節拍器',
  nowTargetPlaying: '演奏中',
  nowTargetUpcoming: '即將開始演奏',
  nowTargetMoving: '移動中',
  nowTargetDash: '衝往下一個樂器',
  nowTargetFinish: '演奏尾聲',
  nowTargetRestored: '已復甦 ✓',
  nowTargetPhrase: '樂句 {hits}/{total} ({pct}%)',
  nowTargetPass: '復甦條件達成 ✓',
  nowTargetNeedPct: '復甦需 {reqPct}%以上',
  linkOpenedNotice: '✦ MUSIC LINK！{names} 開放',
  objectRestoredDetail: '{label} 復甦！',
  objectMissedNotice: '「{label}」未復甦（命中率 {pct}% ／ 需求 {reqPct}%）',
  finalJamBanner12: '✦ FINAL JAM — 四大街區的聲音合而為一！ ✦',
  finalJamBannerDefault: '✦ FINAL JAM — 復甦聲部齊聚高潮！ ✦',
  outroBanner: '✦ OUTRO — 演奏尾聲！',
  goalProgressFinalJam: '✦ FINAL JAM — 整座城市的聲音合而為一！ ✦',
  goalProgressOutro: '✦ OUTRO — 演奏收尾！',
  goalProgressMinRestored: '復甦 {current}/{target}',
  tutIntro: '先聽聽節拍做好準備！指令馬上就會流過來',
  tutStage0: '箭頭重疊到左側判定框就按下！按下的瞬間樂器就會響起',
  tutStage1: '彈得漂亮！樂句結束時命中率達 50% 以上就能恢復色彩！',
  tutStage2: '✦ 復甦成功！復甦的樂器會繼續跟著樂團一起演奏',
  finaleBannerGrand: '✦ ALL 4 DISTRICTS UNITED — FINAL FESTIVAL ✦',
  finaleBannerRoute: '✦ {route} COMPLETE — FULL MIX LIVE ✦',
  finaleBannerClear: '✦ STAGE CLEAR — FULL MIX LIVE ✦',

  // Pause
  pauseScreenAria: '暫停選單',
  pauseResumeHtml: '繼續 <span>▶</span>',
  pauseCalib: '⚙ 判定／音量／語言',
  pauseRetry: '重新挑戰',
  pauseMap: '關卡選擇',

  // Results
  resultsAria: '結算畫面',
  resultRouteSelected: '選擇路線：{route}（演奏評價 {rank}）',
  resultGenreRank: '{genre}（演奏評價 {rank}）',
  timingEarly: '節奏傾向：略早 ({ms}ms) — 建議在 ⚙ 設定 中向 − 微調',
  timingLate: '節奏傾向：略晚 (+{ms}ms) — 建議在 ⚙ 設定 中向 ＋ 微調',
  timingStable: '節奏傾向：穩定 ({ms}ms)',
  statAccuracy: '演奏準確度 (Accuracy)　{val}%',
  statHitRate: '命中率 (Hit Rate)　{val}%',
  statMaxCombo: '最大連擊　{val}',
  statFinalJamAcc: 'FINAL JAM 準確度　{val}%',
  statTotalNotes: '總音符數　{val}',
  statRestored: '復甦目標　{cur} / {total}',
  statLinks: '連線成立　{cur} / {total}',
  statAutoPlayNote: '※ 由於使用自動演奏，本次成績不會寫入正式紀錄',
  alreadyDonePrefix: '已達成：{items}',
  alreadyDoneJoiner: ' · ',
  resultUnlockedArea: '開放區域　{names}',
  resultGoalCleared: '目標達成　{objective}',
  resultClearCondition: '過關條件　{objective}',
  resultRetry: '重新挑戰',
  resultTryRoute: '挑戰其他路線',
  resultTryOtherRoute: '其他路線：{name}',
  resultStageSelect: '關卡選擇',
  resultNextStageDefault: '下一關',
  resultEndingBtn: '觀看結局 ✦',
  resultNextUncleared: '尚未通關：STAGE {num} {name}',
  resultNextNamed: '下一關：{name}',

  // Ending
  endingAria: '結局畫面',
  endingSummaryHtml: '原宿、復古、地下街與霓虹。<br>各自保留著專屬的聲音與色彩，再次相連。',
  endingProgress: '已復甦關卡　{count} / 12',
  endingReplayBtn: '重看尾聲',
  endingTitleBtn: '返回標題',
  endingMapHtml: '前往關卡選擇 <span>✦</span>',

  // Story Overlay & Archive
  storyOverlayAria: '劇情演出',
  storySkip: '跳過 ⏭',
  storyCardHint: '點擊 · SPACE · Enter 繼續',
  storyDialogueHint: '點擊 / SPACE 繼續 · ESC 跳過',
  storyNextHtml: '下一句 <span>▶</span>',
  storyContinueHtml: '繼續 <span>✦</span>',
  storyPlayStartHtml: '開始演奏 ▶',
  storyBackTitleHtml: '返回標題 <span>✦</span>',
  storyBackArchiveHtml: '返回劇情清單 <span>✦</span>',
  storyArchiveAria: '劇情回顧',
  storyArchiveTitle: '劇情回顧',
  storyArchiveClose: '關閉 ✕',
  storyArchiveLead: '隨時重溫開場、各章標題、角色互動對話與結局演出。',
  storyArchiveLocked: '？？？ （隨進度解鎖）',

  // Calibration & Settings Modal
  calibModalAria: '判定偏移、音量與語言設定',
  calibModalKicker: 'SETTINGS — TIMING, AUDIO & LANGUAGE',
  calibModalTitle: '設定（判定／音量／語言）',
  calibClose: '關閉 ✕',
  calibTimingTitle: '時機偏移調整',
  calibJudgeLabel: '判定偏移',
  calibJudgeHint: '＋：讓偏晚的輸入更貼近準點（LATE 較多時）· −：讓偏早的輸入更貼近準點（EARLY 較多時）',
  calibVisualLabel: '顯示偏移',
  calibVisualHint: '＋：音符提早一點抵達判定框 · −：音符稍晚一點抵達（修正影音不同步）',
  calibTapStart: '開始節拍器測試',
  calibTapStop: '停止節拍器',
  calibTapPad: '跟著節拍點擊 / SPACE',
  calibTapIdle: '跟著 120 BPM 節拍點擊 8～16 次，系統會以中位數計算建議的判定偏移值。',
  calibTapRunning: '120 BPM 節拍器播放中……請跟著節拍點擊（或按 SPACE）8～16 次',
  calibTapMore: '已測量 {count} 次……請再點擊至少 {remain} 次',
  calibTrendEarly: '偏早 (EARLY)',
  calibTrendLate: '偏晚 (LATE)',
  calibTrendSync: '幾乎準點',
  calibTapResult: '測量 {count} 次 · 中位數 {median}ms（{trend}）→ 建議判定偏移 {suggest}ms',
  calibApplySuggest: '套用建議值',
  calibReset: '重設為 0ms',
  calibVolumeTitle: '音量平衡',
  calibVolMaster: '主音量',
  calibVolBgm: '伴奏／樂團 (BGM)',
  calibVolPlayer: '玩家演奏音',
  calibVolSfx: '音效／節拍 (SFX)',
  calibLatencyInfo: '音訊輸出延遲自動補償：{ms} ms',
  calibLangTitle: '顯示語言 / LANGUAGE / IDIOMA',
  calibLangHint: '即時切換日本語、English、Español、PT-BR、繁體中文與한국어，設定會自動儲存。',
  calibPwaTitle: '應用程式、離線與更新',
  calibPwaChecking: '正在確認離線準備狀態...',
  calibPwaInstall: '⬇ 安裝為應用程式',
  calibPwaCheckUpdate: '↻ 檢查最新版本',
  calibSaveTitle: '存檔備份與轉移',
  calibSaveAuto: '自動存檔保護中',
  calibSaveExport: '匯出 (JSON)',
  calibSaveImport: '匯入 (還原)',
  calibSaveHint: '版本更新時存檔會完整保留。可透過備份在 iPhone Safari 與主畫面 App 間轉移紀錄。',

  // Audition Lab (?test=1)
  audModalAria: '樂曲試聽與編曲測試室',
  audClose: '關閉 ✕',
  audStageLabel: '關卡',
  audRouteLabel: '路線',
  audMixLabel: '混音',
  audMixFull: '完整編曲 (Full Mix)',
  audMixBacking: '僅伴奏 (Backing Only)',
  audMixPlayer: '僅玩家聲部 (Player Only)',
  audStandardRoute: '標準路線',
  audMetaHtml: '<span>{genre}</span><span>{bpm} BPM</span><span>{key}</span><span>{bars} 小節 / {duration}</span><span>{notes} NOTES ({nps}/s)</span>',
  audPlay: '▶ 播放',
  audPause: '⏸ 暫停',
  audStop: '■ 停止',
  audSectionJump: '段落跳轉',
  audMixerLabel: '8 聲部 SOLO / MUTE 混音器',
  audResetMixer: '全部重設',

  // PWA & System notices
  pwaModalAria: '安裝應用程式說明',
  pwaModalEdition: 'INSTALL 節拍橫丁 APP',
  pwaModalTitleDefault: '加入主畫面以應用程式啟動',
  pwaModalTitleIos: '在 iPhone / iPad 加入主畫面',
  pwaModalTitleOther: '如何安裝為應用程式',
  pwaModalClose: '關閉 ✕',
  pwaModalNote: '※ 不安裝也能直接在瀏覽器順暢遊玩。',
  pwaIosStep1: '點擊 Safari 工具列的「分享」按鈕（方框加上箭頭）。',
  pwaIosStep2: '向下捲動選單，選擇「加入主畫面」。',
  pwaIosStep3: '點擊右上角「加入」，即可在主畫面建立「節拍橫丁」圖示，以無網址列的橫向全螢幕 App 啟動。',
  pwaOtherStep1: '點擊瀏覽器網址列右側的安裝圖示，或開啟瀏覽器選單（⋮ / ⋯）。',
  pwaOtherStep2: '選擇「安裝應用程式」或「加入主畫面」即可完成安裝。',
  pwaOtherStep3: '即使瀏覽器不支援安裝，依然能直接以網頁版流暢遊玩。',
  pwaOfflineActive: '離線模式運行中',
  pwaOfflineReady: '離線準備完成 ({cached}/{total})',
  pwaOfflineCaching: '下載離線資料中 {pct}%',
  pwaOfflineOnline: '線上模式（等待自動快取）',
  pwaInstalledNotice: '已將「節拍橫丁」安裝為應用程式 ✦',
  pwaUpdateReady: '✦ 新版本已準備就緒',
  pwaUpdateApplying: '正在套用最新版本...',
  pwaUpdateNow: '立即更新',
  pwaUpdateLater: '稍後再說',
  pwaUpdateOffline: '目前離線，無法檢查更新',
  pwaUpdateChecking: '正在檢查最新版本...',
  pwaUpdateFound: '偵測到新版本！',
  pwaUpdateLatest: '目前已是最新版本 ✓',
  pwaOfflineBadge: '離線模式（使用快取遊玩中）',
  saveExportDone: '匯出完成（已儲存 JSON）',
  saveExportFail: '匯出失敗',
  saveImportInvalid: '無效的存檔檔案',
  saveImportDone: '存檔已成功還原 ✓',
  saveImportFail: '讀取存檔失敗',
  fsStandaloneNotice: '目前已透過主畫面 Web App 以全螢幕顯示',
  fsIosGuideNotice: 'iPhone 可透過「分享 → 加入主畫面」以全螢幕 App 啟動（一般畫面也可正常遊玩）',
  fsUnsupportedNotice: '此瀏覽器不支援全螢幕顯示（一般畫面仍可順暢遊玩）',
  fsIosRetryNotice: 'iPhone 請透過「分享 → 加入主畫面」開啟全螢幕模式',
  fsFailedNotice: '無法切換至全螢幕（一般畫面仍可順暢遊玩）',
  orientForce: '↻ 請將裝置轉為橫向',
  orientRecommend: '↻ 建議使用橫向畫面（LANDSCAPE）遊玩',
  footerBrandName: '節拍橫丁',
  footerHelpTouch: '流動指令重疊至左側判定框時，點擊下方 5 個按鈕',
  footerHelpDesk: '使用 ← ↓ ↑ → 與 SPACE 演奏街頭樂器 · 按 ⚙ 設定 調整判定偏移'
};

export const GENRE_ZH_TW = {
  'エレクトロポップ': '電子流行',
  'ダンスポップ': '舞曲流行',
  'ハイパーポップ': '超流行電音',
  'チップチューン': '晶片音樂',
  'ディスコ': '迪斯可',
  'フューチャーファンク': '未來放克',
  'ヒップホップ': '嘻哈',
  'ブレイクビーツ': '碎拍節奏',
  'UKガラージ': 'UK 車庫舞曲',
  'ハウス': '浩室舞曲',
  'テクノ': '鐵克諾',
  'フェスティバル・エレクトロ': '音樂祭電音'
};

export const PROP_TAG_ZH_TW = {
  'グミ': '軟糖',
  'ソーダ': '蘇打',
  '古着屋': '古著店',
  'レコード': '黑膠',
  'カフェ': '咖啡廳',
  'アンプ': '音箱',
  'ピンク': '粉紅',
  'シアン': '青藍',
  '西電源': '西電源',
  '東電源': '東電源'
};

export const WORLD_ZH_TW = {
  1: {
    theme: '人行道的潮店，還是對街的俱樂部？',
    objective: '復甦 MIX SHOP 的商店櫥窗，或原宿 CLUB 的俱樂部舞者',
    objects: {
      shutter: '鐵捲門',
      neon: '霓虹招牌',
      machine: '自動販賣機',
      cover: '人孔蓋',
      window: '商店櫥窗',
      walker: '俱樂部舞者',
      'shutter-east': '東側鐵捲門',
      'neon-east': '東側霓虹招牌',
      'window-east': '錄音室之窗'
    },
    links: {
      mix: 'MIX SHOP',
      lab: 'BEAT LAB',
      club: '原宿 CLUB'
    },
    routes: {
      shop: {
        name: '商店路線',
        shortName: '商店',
        place: '人行道 · MIX SHOP',
        targetsLabel: '鐵捲門 · 霓虹招牌 · 商店櫥窗',
        rhythmStyle: '穩定四拍重擊＋明亮流行旋律',
        unlockLabel: '開放 MIX SHOP',
        flowSteps: ['鐵捲門', '霓虹招牌', '開放 MIX SHOP', '商店櫥窗']
      },
      club: {
        name: '俱樂部路線',
        shortName: '俱樂部',
        place: '車道 · 原宿 CLUB',
        targetsLabel: '自動販賣機 · 人孔蓋 · 俱樂部舞者',
        rhythmStyle: '彈跳反拍重音＋舞曲節拍',
        unlockLabel: '開放原宿 CLUB',
        flowSteps: ['自動販賣機', '人孔蓋', '開放原宿 CLUB', '俱樂部舞者']
      }
    }
  },
  2: {
    theme: '穿梭熱鬧攤販之間，開啟其中一座市集吧。',
    objective: '開放 1 座市集 ＋ 累計復甦 4 個演奏目標',
    objects: {
      a: '徽章店鐵捲門',
      b: '飾品攤架',
      c: '串珠鼓',
      d: '緞帶攤喇叭',
      e: '雜貨店音樂盒',
      f: '攤販叫賣聲',
      g: '裝飾市集合唱',
      h: '夜市燈飾'
    },
    links: {
      decora: '裝飾市集',
      night: '夜市'
    },
    routes: {
      decora: {
        name: '裝飾市集路線',
        shortName: '裝飾市集',
        place: '人行道攤販 · 裝飾市集',
        targetsLabel: '徽章店鐵捲門 · 飾品攤架 · 裝飾市集合唱 · 串珠鼓',
        rhythmStyle: '輕快雙連拍與熱鬧層疊節奏',
        unlockLabel: '開放裝飾市集（累計復甦 4 目標）',
        flowSteps: ['徽章店鐵捲門', '飾品攤架', '開放裝飾市集', '累計復甦 4 目標']
      },
      night: {
        name: '夜市路線',
        shortName: '夜市',
        place: '車道攤販 · 夜市',
        targetsLabel: '緞帶攤喇叭 · 雜貨店音樂盒 · 夜市燈飾 · 攤販叫賣聲',
        rhythmStyle: '律動感十足的夜色流行與閃亮連打',
        unlockLabel: '開放夜市（累計復甦 4 目標）',
        flowSteps: ['緞帶攤喇叭', '雜貨店音樂盒', '開放夜市', '累計復甦 4 目標']
      }
    }
  },
  3: {
    theme: '選擇不同貝斯，同一台合成器就能開啟不同的演奏台。',
    objective: '開放糖果舞台或蘇打舞台，並復甦舞台上的目標',
    objects: {
      a: '糖果合成器',
      b: '軟糖貝斯',
      c: '蘇打貝斯',
      d: '糖果舞台鍵盤',
      e: '蘇打舞台合唱',
      f: '可麗餅店吆喝聲',
      g: '甜點鼓組',
      h: '廣場鐵捲門'
    },
    links: {
      sugar: '糖果舞台',
      soda: '蘇打舞台'
    },
    routes: {
      sugar: {
        name: '糖果舞台路線',
        shortName: '糖果台',
        place: '人行道 · 糖果舞台',
        targetsLabel: '糖果合成器 · 軟糖貝斯 · 糖果舞台鍵盤',
        rhythmStyle: '高速 BPM 夾帶休止符的彈跳流行連打',
        unlockLabel: '開放糖果舞台＆台上演奏',
        flowSteps: ['糖果合成器', '軟糖貝斯', '開放糖果舞台', '糖果舞台鍵盤']
      },
      soda: {
        name: '蘇打舞台路線',
        shortName: '蘇打台',
        place: '車道 · 蘇打舞台',
        targetsLabel: '糖果合成器 · 蘇打貝斯 · 蘇打舞台合唱',
        rhythmStyle: '爽快切分貝斯＋開闊和聲合唱',
        unlockLabel: '開放蘇打舞台＆台上演奏',
        flowSteps: ['糖果合成器', '蘇打貝斯', '開放蘇打舞台', '蘇打舞台合唱']
      }
    }
  },
  4: {
    theme: '挑選街機機台，將房間取得的聲部串連至下一段戶外連線。',
    objective: '開放 PIXEL 室 → 戶外舞台，或 BOSS 室 → 勝利廣場',
    objects: {
      a: '投幣孔',
      b: 'PIXEL 機台',
      c: 'BOSS 機台',
      d: 'PIXEL 室音控台',
      e: 'BOSS 室勝利歡呼',
      f: '節奏機台',
      g: '高分排行榜機'
    },
    links: {
      pixel: 'PIXEL 室',
      boss: 'BOSS 室',
      'pixel-live': '戶外舞台',
      'boss-live': '勝利廣場'
    },
    routes: {
      pixel: {
        name: 'PIXEL 室路線',
        shortName: 'PIXEL 室',
        place: 'PIXEL 室 → 戶外舞台',
        targetsLabel: '投幣孔 · PIXEL 機台 · PIXEL 室音控台 · 節奏機台',
        rhythmStyle: '經典 8-bit 琶音與俐落反覆樂句',
        unlockLabel: '開放 PIXEL 室 → 戶外舞台',
        flowSteps: ['投幣孔', 'PIXEL 機台', 'PIXEL 室', '音控台', '戶外舞台']
      },
      boss: {
        name: 'BOSS 室路線',
        shortName: 'BOSS 室',
        place: 'BOSS 室 → 勝利廣場',
        targetsLabel: '投幣孔 · BOSS 機台 · BOSS 室勝利歡呼 · 高分排行榜機',
        rhythmStyle: '頭目戰風格的銳利連打與變拍重音',
        unlockLabel: '開放 BOSS 室 → 勝利廣場',
        flowSteps: ['投幣孔', 'BOSS 機台', 'BOSS 室', '勝利歡呼', '勝利廣場']
      }
    }
  },
  5: {
    theme: '保留咖啡廳低音挑選鼓組，或切換低音前往爵士休憩廳。',
    objective: '開啟舞池、黑膠唱片行或休憩廳之一，並復甦內部的聲音',
    objects: {
      a: '古著店鼓組',
      b: '咖啡廳貝斯',
      c: '黑膠鼓組',
      d: '舞池鍵盤',
      e: '黑膠唱盤機',
      f: '復古擴大機',
      g: '休憩廳合唱'
    },
    links: {
      dance: '舞池',
      records: '黑膠唱片行',
      lounge: '休憩廳'
    },
    routes: {
      dance: {
        name: '舞池路線',
        shortName: '舞池',
        place: '人行道 · 舞池',
        targetsLabel: '古著店鼓組 · 咖啡廳貝斯 · 舞池鍵盤',
        rhythmStyle: '穩定迪斯可四拍與經典律動',
        unlockLabel: '開放舞池',
        flowSteps: ['古著店鼓組', '咖啡廳貝斯', '舞池', '舞池鍵盤']
      },
      records: {
        name: '黑膠唱片行路線',
        shortName: '唱片行',
        place: '車道 · 黑膠唱片行',
        targetsLabel: '黑膠鼓組 · 咖啡廳貝斯 · 黑膠唱盤機',
        rhythmStyle: '反拍鈸聲與 DJ 刷碟感節奏',
        unlockLabel: '開放黑膠唱片行',
        flowSteps: ['黑膠鼓組', '咖啡廳貝斯', '黑膠唱片行', '黑膠唱盤機']
      },
      lounge: {
        name: '休憩廳路線',
        shortName: '休憩廳',
        place: '深處區域 · 休憩廳',
        targetsLabel: '黑膠鼓組 · 復古擴大機 · 休憩廳合唱',
        rhythmStyle: '從容成熟的搖擺感與飽滿和弦',
        unlockLabel: '開放休憩廳',
        flowSteps: ['黑膠鼓組', '復古擴大機', '休憩廳', '休憩廳合唱']
      }
    }
  },
  6: {
    theme: '疊加三種聲部開啟戶外音響，迎接居民的大合唱。',
    objective: '開放戶外音響與舞蹈廣場 ＋ 復甦居民合唱',
    objects: {
      a: '戶外鼓組',
      b: '低音喇叭',
      c: '放克鍵盤',
      d: '廣場喇叭',
      e: '居民合唱',
      f: '跳舞踏墊',
      g: 'DJ 台燈光'
    },
    links: {
      sound: '戶外音響',
      dance: '舞蹈廣場'
    },
    flowSteps: ['開放戶外音響', '廣場喇叭', '開放舞蹈廣場', '居民合唱']
  },
  7: {
    theme: '打通壁畫迴廊或高架橋下捷徑，深入後方的演奏空間。',
    objective: '打通壁畫迴廊或高架橋下，並復甦前方的演奏目標',
    objects: {
      a: '塗鴉鐵捲門',
      b: '壁畫音箱',
      c: '噴漆罐',
      d: '橋下鍵盤',
      e: '壁畫舞台',
      f: '橋下 MC',
      g: '橋下燈光'
    },
    links: {
      mural: '壁畫迴廊',
      under: '高架橋下'
    },
    routes: {
      mural: {
        name: '壁畫迴廊路線',
        shortName: '壁畫迴廊',
        place: '壁畫迴廊',
        targetsLabel: '塗鴉鐵捲門 · 壁畫音箱 · 壁畫舞台',
        rhythmStyle: '留白與頓點迷人的重低音 Boom Bap',
        unlockLabel: '打通壁畫迴廊＆壁畫舞台',
        flowSteps: ['塗鴉鐵捲門', '壁畫音箱', '壁畫迴廊', '壁畫舞台']
      },
      under: {
        name: '高架橋下路線',
        shortName: '高架橋下',
        place: '高架橋下捷徑',
        targetsLabel: '噴漆罐 · 橋下鍵盤 · 橋下 MC',
        rhythmStyle: '饒舌流動感的彈跳切分連擊',
        unlockLabel: '打通高架橋下＆MC 舞台',
        flowSteps: ['噴漆罐', '橋下鍵盤', '高架橋下', '橋下 MC']
      }
    }
  },
  8: {
    theme: '將坡道側的鼓聲，與欄杆側的打擊樂及低音組合起來。',
    objective: '串連坡道、欄杆與低音開啟中央公園，並復甦中央 PA',
    objects: {
      a: '滑板坡道',
      b: '階梯合成器',
      c: '碗池鍵盤',
      d: '欄杆打擊樂',
      e: '扶手低音',
      f: '中央公園 PA',
      g: '線條燈光'
    },
    links: {
      park: '中央公園'
    },
    flowSteps: ['坡道', '欄杆', '扶手低音', '中央公園', '中央 PA']
  },
  9: {
    theme: '依照剩餘時間與想打造的音色，從兩個地下舞池中擇一攻略。',
    objective: '復甦 VENUE A 的 PA，或 VENUE B 的主唱',
    objects: {
      a: '重低音喇叭 A',
      b: '重低音喇叭 B',
      c: '俱樂部鐵捲門',
      d: '車庫舞曲鍵盤',
      e: 'VENUE A 的 PA',
      f: 'VENUE B 的主唱',
      g: '地下金屬鼓',
      h: '試音燈'
    },
    links: {
      'venue-a': 'VENUE A',
      'venue-b': 'VENUE B'
    },
    routes: {
      'venue-a': {
        name: 'VENUE A 路線',
        shortName: 'VENUE A',
        place: '地下舞池 VENUE A',
        targetsLabel: '重低音喇叭 A · 俱樂部鐵捲門 · VENUE A 的 PA',
        rhythmStyle: '深沉 2-step 重低音＋穩定 PA 律動',
        unlockLabel: '開放 VENUE A ＆復甦 PA',
        flowSteps: ['重低音 A', '鐵捲門', 'VENUE A', 'PA 復甦']
      },
      'venue-b': {
        name: 'VENUE B 路線',
        shortName: 'VENUE B',
        place: '地下深層 VENUE B',
        targetsLabel: '重低音喇叭 B · 俱樂部鐵捲門 · 車庫舞曲鍵盤 · VENUE B 的主唱',
        rhythmStyle: '彈跳 UK 車庫反拍＋高速人聲切片',
        unlockLabel: '開放 VENUE B ＆復甦主唱',
        flowSteps: ['重低音 B', '鐵捲門', '鍵盤', 'VENUE B', '主唱']
      }
    }
  },
  10: {
    theme: '啟動粉紅 PA 後切換為青藍低音，把聲音傳遞到下一個區塊。',
    objective: '依序連接粉紅 PA → 青藍 PA，並復甦屋頂和聲',
    objects: {
      a: '粉紅霓虹',
      b: '燈光控制器',
      c: '青藍霓虹',
      d: '夜色節拍',
      e: '粉紅區 PA',
      f: '青藍區 PA',
      g: '屋頂和聲'
    },
    links: {
      pink: '粉紅區塊',
      cyan: '青藍區塊',
      roof: '屋頂舞台'
    },
    flowSteps: ['粉紅區塊', '粉紅 PA', '青藍區塊', '青藍 PA', '屋頂']
  },
  11: {
    theme: '維持西區電源聲部，同時串連數位看板與東區擴大機。',
    objective: '開放西區與跨區連線，並復甦西區訊號塔與東區中繼塔',
    objects: {
      a: '西區電源',
      b: '數位看板',
      c: '西區訊號塔',
      d: '東區電源',
      e: '東區擴大機',
      f: '東區中繼塔',
      g: '城市燈海'
    },
    links: {
      west: '西區',
      east: '跨區連線'
    },
    flowSteps: ['開放西區', '西區訊號塔', '東區擴大機', '跨區連線', '東區中繼塔']
  },
  12: {
    theme: '從原宿、復古、地下街一路接力至霓虹——切換低音，串連最終會場。',
    objective: '開放原宿之門、地下之門與最終會場，並復甦音樂祭主唱',
    objects: {
      a: '原宿鐵捲門',
      b: '原宿霓虹',
      c: '復古機台',
      d: '地下欄杆',
      e: '地下 PA',
      f: '未來低音',
      g: '霓虹訊號燈',
      h: '音樂祭主唱',
      i: '音樂祭合唱'
    },
    links: {
      fashion: '原宿之門',
      street: '地下之門',
      final: '最終會場'
    },
    flowSteps: ['原宿之門', '復古機台', '地下之門', '最終會場', '音樂祭主唱']
  }
};

export const STORY_ZH_TW = {
  characters: {
    rizu: {
      name: '音羽莉茲',
      shortName: '莉茲',
      role: '主角 / 街頭音樂人'
    },
    mil: {
      name: 'MIL',
      shortName: 'MIL',
      role: '原宿 CLUB 的自由舞者'
    },
    candy: {
      name: 'CANDY',
      shortName: 'CANDY',
      role: '市集的氣氛製造機'
    },
    popDrops: {
      name: 'POP DROPS',
      shortName: 'POP DROPS',
      role: '原宿三人合唱團'
    },
    pico: {
      name: 'PICO',
      shortName: 'PICO',
      role: '街機廳的常客玩家'
    },
    velvetSisters: {
      name: 'VELVET SISTERS',
      shortName: 'VELVET SISTERS',
      role: '復古街區合唱團'
    },
    mcRay: {
      name: 'MC RAY',
      shortName: 'MC RAY',
      role: '地下街的街頭 MC'
    },
    nova: {
      name: 'NOVA',
      shortName: 'NOVA',
      role: '音樂祭主唱'
    }
  },

  chapters: [
    {
      numeral: 'CHAPTER 01',
      title: '「MY FIRST JAM」',
      sub: 'AREA 01 — HARAJUKU POP · 第一道節拍',
      body: '莉茲從最熟悉的原宿街頭出發，尋找喚回中斷音樂的方法。'
    },
    {
      numeral: 'CHAPTER 02',
      title: '「OLD SOUNDS, NEW BEATS」',
      sub: 'AREA 02 — RETRO CULTURE · 音樂的記憶',
      body: '暮色籠罩的街區裡，仍留存著遊戲電子音、黑膠唱片與舞曲等跨越時代傳承下來的聲音。'
    },
    {
      numeral: 'CHAPTER 03',
      title: '「NO RULES, JUST BEATS」',
      sub: 'AREA 03 — UNDERGROUND · 屬於自己的節奏',
      body: '塗鴉壁畫、滑板場與地下俱樂部。不受框架束縛的自由音樂，就在這片街區躍動著。'
    },
    {
      numeral: 'CHAPTER 04',
      title: '「CONNECT THE NIGHT」',
      sub: 'AREA 04 — NEON FUTURE · 串連城市的光',
      body: '霓虹街區裡，留有能將四大街區的音樂串連至最終音樂祭的訊號路徑。'
    }
  ],

  finalChapterCard: {
    numeral: 'FINAL CHAPTER',
    title: '「OUR BEAT」',
    sub: 'STAGE 12 — FINAL FESTIVAL · UNITY ANTHEM',
    body: '原宿的流行旋律、復古的懷舊音色、地下街的自由節拍、霓虹的未來電音——四大街區的聲音，正等待最後一場演出。'
  },

  areaComplete: {
    0: {
      kicker: 'AREA 01 COMPLETE',
      title: 'HARAJUKU POP — RESONANCE RESTORED',
      body: '原宿的節拍重新相連了。接下來，前往沉睡著懷舊音樂的暮色街區。'
    },
    1: {
      kicker: 'AREA 02 COMPLETE',
      title: 'RETRO CULTURE — RESONANCE RESTORED',
      body: '跨越時代的音樂再次接軌。接下來，前往躍動著自由節奏的夜色街區。'
    },
    2: {
      kicker: 'AREA 03 COMPLETE',
      title: 'UNDERGROUND — RESONANCE RESTORED',
      body: '自由奔放的節拍讓城市重新動了起來。只剩最後一站——點亮夜空的霓虹街區。'
    }
  },

  prologue: [
    {
      kicker: 'PROLOGUE — 01',
      title: 'MY BEAT',
      body: '一年一度，節拍橫丁的四大街區以音樂相連的日子。整座城市正為今晚的音樂祭做足準備，音羽莉茲也滿懷期待，想讓大家聽見自己的作品。'
    },
    {
      kicker: 'PROLOGUE — MY BEAT',
      text: '「好，今天的節拍超順的。大家要好好聽喔。」'
    },
    {
      kicker: 'PROLOGUE — 02',
      title: 'SILENT FADE',
      body: '聯合彩排開始了。來自四大街區的音樂彼此卻無法契合，串連整座城市的共鳴驟然中斷。霓虹熄滅，鮮豔的色彩從街頭一點一滴褪去。'
    },
    {
      kicker: 'SILENT FADE',
      text: '「……咦？等一下，這是什麼？」'
    },
    {
      kicker: 'SILENT FADE',
      text: '音樂戛然而止的城市。照這樣下去，今晚的音樂祭根本辦不成。'
    },
    {
      kicker: 'SILENT FADE',
      text: '「好不容易才為了今天做的耶，哪能就這樣結束啊。」'
    },
    {
      kicker: '殘留的聲音',
      text: '莉茲走在失去色彩的街道上，忽然察覺城市裡還留著細微的聲響。'
    },
    {
      kicker: '殘留的聲音',
      text: '「……嗯？剛剛那個聲音，再來一次。」'
    },
    {
      kicker: '殘留的聲音',
      text: '鐵捲門、自動販賣機、招牌。街頭的每個角落，依然保有各自的節奏。'
    },
    {
      kicker: '殘留的聲音',
      text: '「原來如此，並沒有全部消失嘛。」'
    },
    {
      kicker: '殘留的聲音',
      text: '莉茲決定將自己的節拍，疊加在那道聲音之上。'
    },
    {
      kicker: '殘留的聲音',
      text: '「那來試試看吧？要不要聽聽我的節拍？」'
    },
    {
      kicker: 'MISSION',
      title: '奏響街頭殘留的聲音，喚回色彩。',
      body: '第一個舞台是原宿「FASHION STREET」。疊合節拍，喚醒這座城市的共鳴吧。',
      ctaLabel: '前往關卡選擇 ▶'
    }
  ],

  finalUnlock: [
    {
      kicker: 'FINAL STAGE UNLOCKED',
      text: '走遍四大街區，莉茲一步步喚醒了城市裡的每個聲音。通往最終音樂祭的準備已經就緒。'
    },
    {
      kicker: 'FINAL STAGE UNLOCKED',
      text: '「第一次彩排的時候，大家說不定都只顧著表現自己的聲音……雖然我也沒資格說別人就是了。」'
    },
    {
      kicker: 'FINAL STAGE UNLOCKED',
      text: '「這一次，我們要好好傾聽彼此。正因為每種聲音都不一樣，混在一起才更有意思。」'
    },
    {
      kicker: 'FINAL STAGE UNLOCKED',
      text: '「好，最後一場即興演出，開始吧。」'
    },
    {
      kicker: 'THE FINAL SESSION',
      title: '就差最後一首歌。串連四大街區的節拍吧。',
      body: 'STAGE 12 — FINAL FESTIVAL 已解鎖。'
    }
  ],

  epilogue: [
    {
      kicker: 'EPILOGUE',
      title: 'NEXT BEAT',
      body: '音樂祭之夜，旋律再度流淌於街頭。原宿、復古、地下街與霓虹——各自保留著專屬的聲音與色彩，再次相連。'
    },
    {
      kicker: 'EPILOGUE — NEXT BEAT',
      text: '「今天的這首歌，跟一開始想的完全不一樣耶。」'
    },
    {
      kicker: 'EPILOGUE — NEXT BEAT',
      text: '「……不過，我好像更喜歡現在這樣。」'
    },
    {
      kicker: 'EPILOGUE — NEXT BEAT',
      text: '原本打算獨自完成的音樂，不知不覺間，已經成為與整座城市共同奏響的樂章。'
    },
    {
      kicker: 'EPILOGUE — NEXT BEAT',
      text: '「下次，要混進什麼樣的聲音呢？」'
    },
    {
      kicker: 'EPILOGUE — NEXT BEAT',
      text: '從城市的某個角落，傳來了嶄新的節奏。'
    },
    {
      kicker: 'EPILOGUE — NEXT BEAT',
      text: '「……嗯？等一下，剛剛那道聲音是……」'
    },
    {
      kicker: 'EPILOGUE — NEXT BEAT',
      text: '「很不錯嘛。」',
      ctaLabel: '前往終幕 ✦'
    }
  ],

  interactions: {
    mil: {
      title: '與 MIL 的對話',
      stageHint: 'STAGE 01 — 俱樂部路線',
      lines: [
        '「這節拍，讓人有點想跳舞呢。」',
        '「對吧？那也把你的聲音加進來試試？」'
      ]
    },
    candy: {
      title: '與 CANDY 的對話',
      stageHint: 'STAGE 02 / 03 — 攤販／可麗餅店',
      lines: [
        '「歡迎光臨——！……咦，這也能變成音樂嗎？」',
        '「可以可以！剛剛那聲麻煩再來一次。」'
      ]
    },
    popDrops: {
      title: '與 POP DROPS 的對話',
      stageHint: 'STAGE 02 / 03 — 原宿合唱',
      lines: [
        '「預備——！也算我們一份！」',
        '「喔，默契超好。我也不能輸呢。」'
      ]
    },
    pico: {
      title: '與 PICO 的對話',
      stageHint: 'STAGE 04 — BOSS 室路線',
      lines: [
        '「這種電子音，不管聽多久都聽不膩呢。」',
        '「我懂！做成循環一定超上癮的。」'
      ]
    },
    velvetSisters: {
      title: '與 VELVET SISTERS 的對話',
      stageHint: 'STAGE 05 / 06 — 復古合唱',
      lines: [
        '「別只顧著自己的聲音，也聽聽旁邊的聲音吧。」',
        '「旁邊的聲音……？原來如此，我來試試看。」'
      ]
    },
    mcRay: {
      title: '與 MC RAY 的對話',
      stageHint: 'STAGE 07 / 09 — 地下街',
      lines: [
        '「你的音色不錯嘛。你就照自己的節拍來吧。」',
        '「你也是喔。刻意配合得太整齊就無聊了。」'
      ]
    },
    nova: {
      title: '與 NOVA 的對話',
      stageHint: 'STAGE 12 — FINAL FESTIVAL',
      lines: [
        '「很棒的節拍呢。也讓我加入吧。」',
        '「當然！我一直在等你呢。」'
      ]
    }
  },

  stages: {
    1: {
      pre: ['「平常的原宿竟然變得這麼樸素。不過只要聲音還在，總會有辦法的。」'],
      clear: ['「聲音並不是消失了，只是失去連結而已。既然這樣，就由我親手把它們重新串起來吧。」']
    },
    2: {
      pre: ['「串珠、燈飾加上音樂盒，還是一樣熱鬧又混雜呢。……不過我並不討厭就是了。」'],
      clear: ['「這麼多截然不同的聲音，居然真的能拼成一首歌。這種感覺超讚的。」']
    },
    3: {
      pre: ['「甜膩、浮誇又有點吵鬧——嗯，這才像原宿嘛。最後就盡情奏響吧！」'],
      clear: [
        '原宿的聲音彼此呼應，色彩開始在街頭綻放。然而，與其他街區的共鳴仍然處於中斷狀態。',
        '「好，原宿已經串連起來了。不過，光靠原宿可辦不成音樂祭呢。」',
        '「沒辦法，也去把其他街區的聲音接回來吧。」'
      ]
    },
    4: {
      pre: ['「這種 8-bit 嗶嗶聲怎麼會這麼洗腦啊？讓人有點想拿來取樣呢。」'],
      clear: ['「居然能用復古遊戲音效做出這麼帥的節拍，這招我也想放進自己的歌裡。」']
    },
    5: {
      pre: ['「迪斯可啊……我的歌單裡平常很少收這種曲風，不過先聽聽看再說吧。」'],
      clear: ['「……這什麼啊，也太舒暢了吧！以前是不是有點小看老歌了。」']
    },
    6: {
      pre: ['「都來到這裡了，就用我的節拍讓整座廣場一起響起來吧。大家要跟上喔！」'],
      clear: [
        '樂器聲與居民的合唱層層交織，在廣場迴盪出莉茲獨自一人無法完成的和聲。',
        '「……咦？光靠我自己的聲音，應該做不出這種感覺才對。」',
        '「原來如此，就算不是全由我主導，也能奏出這麼動聽的音樂啊。」'
      ]
    },
    7: {
      pre: ['「這條巷子超酷的。這裡的聲音看起來完全不打算迎合任何人呢。」'],
      clear: ['「全都一樣的節拍太無趣了嘛。這種有個性的聲音，我很喜歡。」']
    },
    8: {
      pre: ['「欄杆的聲音太扯了吧！明明不是樂器，怎麼能敲出這麼帶感的聲音？」'],
      clear: ['「連滑板場都能變成樂曲……這座城市還有什麼東西不能當樂器啊？」']
    },
    9: {
      pre: ['「這低音太讚了，身體都忍不住跟著找節拍。趕快開演吧！」'],
      clear: [
        '「原宿的聲音、復古的聲音、這裡的聲音全都不同——但這樣才對嘛。」',
        '「不用把全部都硬拉進我的節拍，我也可以融入大家的律動。……那樣好玩多了。」'
      ]
    },
    10: {
      pre: ['「沒有霓虹的霓虹街，這絕對不行吧？差不多該讓這座夜城華麗起來了。」'],
      clear: ['「對對對，就是這個色彩！夜晚的城市果然就是要這麼耀眼才行。」']
    },
    11: {
      pre: ['「明明已經發聲了，卻傳不到對面……音樂祭彩排那天，是不是也是這種狀況？」'],
      clear: ['「並不是一味堆疊音量就好，得先好好聽見對方的聲音，才能真正連在一起。」']
    },
    12: {
      pre: [
        '「說實話，有點緊張呢。這麼多種不同的聲音，我真的能好好串在一起嗎？」',
        '「……算了，反正也不是我一個人在彈嘛。」',
        '「來吧，讓整座城市一起奏響！」'
      ],
      clear: [
        '最後一道音符迴盪落定，四大街區的共鳴正式合而為一。中斷的音樂再度相連，斑斕色彩席捲整座節拍橫丁。'
      ]
    }
  },

  rizuGeneric: {
    hit: ['很讚喔！', '我喜歡這聲音。', '就是這感覺！'],
    streak: ['漸入佳境了！', '讚啦，這律動太順了！'],
    restore: ['歡迎回來，這道聲音。', '太好了，連上了！'],
    retry: '再來一次，下次一定奏得更漂亮。',
    replay: '同一條街，不代表會彈出同一首歌。這次會變成什麼樣子呢？'
  },

  inPlayCues: {
    s01FirstRestore: '咦，連顏色都回來了！？……這好像有點好玩耶。',
    s01FirstLink: '把聲音疊在一起，下一個地方就打開了。原來是這樣啊？',
    s12FinalOpen: '最終會場已開啟，串連四大街區的演出正式展開。',
    s12NovaJoin1: '很棒的節拍呢。也讓我加入吧。',
    s12NovaJoin2: '當然！我一直在等你呢。',
    s12FinalJam: '這就是我們的節拍！'
  },

  resultQuotes: {
    fail12: '「還有聲音沒傳達到……沒關係，再來一次，這次一定要好好連起來。」',
    failLink: '「好像還少了某個聲音，或是沒疊合到位。下次一定串給你看。」',
    failGeneral: '「嗯——還沒完全對上拍子呢。再來一次吧。」',
    clearFallback: '「太好了，連上了！」',
    novaClear: '「很棒的節拍呢。也讓我加入吧。」'
  },

  archive: {
    prologueTitle: '開場「MY BEAT / SILENT FADE」',
    prologueSub: '故事的起點',
    finalUnlockTitle: 'FINAL STAGE UNLOCKED',
    finalUnlockSub: '邁向串連四大街區的最終演出',
    epilogueTitle: '結局「NEXT BEAT」',
    epilogueSub: 'FINAL FESTIVAL COMPLETE'
  }
};
