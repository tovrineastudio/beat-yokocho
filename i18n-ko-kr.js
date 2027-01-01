// ビート横丁 — BEAT YOKOCHO Korean (South Korea / ko-KR) Localization Pack
// Natural South Korean translation preserving character voice, honorifics, street music culture & terminology consistency.

export const UI_TEXT_KO_KR = {
  // Document meta
  docTitle: '비트 요코초 | Tovrinea Studio',
  docDescription: '네 구역의 거리를 악기로 연주하는 Tovrinea Studio의 스트리트 리듬 액션',
  appTitleShort: '비트 요코초',
  canvasAria: '거리 연주 스테이지',

  // Topbar
  districtTitle: '비트 요코초',
  auditionBtn: '♪ 시연',
  auditionTitle: '악곡 시연 · 채보 확인 랩 (?test=1)',
  calibBtn: '⚙ 설정',
  calibTitle: '판정 오프셋 · 음량 믹서 · 언어 설정',
  guideOn: '✦ 가이드',
  guideOff: '가이드 OFF',
  guideTitle: '가이드 표시 전환',
  pauseAria: '일시정지',
  pauseTitle: '일시정지 (ESC)',
  muteTitle: '음소거 전환',
  fullscreenTitle: '전체 화면 전환',
  fullscreenEnterTitle: '전체 화면으로 전환',
  fullscreenExitTitle: '전체 화면 해제',
  langSwitchAria: '언어 선택',
  langLabelJa: '日本語',
  langLabelEn: 'EN',
  langLabelEs: 'ES',
  langLabelPtBr: 'PT-BR',
  langLabelZhTw: '繁體中文',
  langLabelKoKr: '한국어',

  // Title screen
  titleAria: '타이틀 화면',
  titleEdition: '비트 요코초 <b>—</b> BEAT YOKOCHO',
  titleHeadingHtml: '비트<br><em>요코초</em><span class="star">✦</span>',
  titleTagline: '거리를 연주하라. 색채를 되찾아라.',
  titleCopyHtml: '음악이 끊기고 색을 잃어버린 거리.<br>12개의 곡을 연주하고 네 구역의 비트를 이어, 마지막 페스티벌을 되찾자.',
  titlePlayHtml: 'PLAY <span>✦</span>',
  titlePrologue: '프롤로그',
  titleEnding: '엔딩',
  titleInstall: '앱으로 설치',
  titleInstallTitle: '홈 화면이나 PC에 앱으로 추가',
  controlsHeading: 'CONTROLS',
  ctrlArrows: '흘러오는 화살표에 맞춰 거리의 악기를 연주',
  ctrlSpace: '강박 · 포인트 프레이즈 액센트',
  ctrlCalibKey: '⚙ 설정',
  ctrlCalib: '판정/표시 오프셋 · 음량 · 언어 설정',
  ctrlTouch: '모바일에서는 하단 5개 버튼을 탭하세요',

  // Stage Select
  selectAria: '스테이지 선택',
  selectTitle: '스테이지 선택',
  areaNavAria: '구역',
  stageListAria: '스테이지 목록',
  backTitle: '◀ 타이틀',
  storyReplayBtn: '스토리 다시보기',
  playStageHtml: '플레이 <span>✦</span>',
  playStageRouteHtml: '루트를 선택해 플레이 <span>✦</span>',
  stageLocked: '미개방',
  stageClearedCount: 'CLEAR {cleared} / 12',
  stageLegacyRank: ' · 구 평가 {rank}',
  stageChapterFinal: 'FINAL CHAPTER — 「OUR BEAT」',
  stageMetaLine: 'STAGE {num} · {genre} · {bpm} BPM · {duration} ({bars}마디)',
  stageGoalPrefix: '목표 · {objective}',
  stageBestCurrent: 'Ver.4.0 최고 {score} · RANK {rank}{acc}{legacy}',
  stageBestAccPart: ' · 정확도 {acc}%',
  stageBestLegacyPart: ' (구 기록: {rank})',
  stageBestLegacyOnly: 'Ver.4.0 미기록 · 구 기록(LEGACY) {score} · RANK {rank}',
  stageBestEmpty: '최고 기록 — · 최고 랭크 —',
  stageRoutesPrefix: '루트 기록 · {summary}',
  routeUnplayedShort: '미',

  // Route Select
  routeSelectAria: '연주 루트 선택',
  routeHeadingHtml: '연주 루트 선택 <span>✦</span>',
  routeSub: '선택한 루트에 따라 연주하는 악기 · 채보 · 편곡이 달라집니다 (1곡 풀 연주)',
  routeListAria: '루트 목록',
  routeKeyHint: '카드로 선택 (← →) · 시작 버튼 / SPACE / Enter로 시작',
  routeConfirmDefaultHtml: '이 루트로 시작 <span>✦</span>',
  routeConfirmNamedHtml: '「{name}」 시작 <span>✦</span>',
  routeStatusUnplayed: '미공략',
  routeMetaTargets: '대상',
  routeMetaParts: '파트',
  routeMetaRhythm: '리듬',

  // HUD & Gameplay
  hudAria: '플레이 현황',
  hudLogoHtml: '비트 <em>요코초</em>',
  waveDockAria: '커맨드 파형 독',
  orbLeftAria: '왼쪽 화살표 키',
  orbDownAria: '아래쪽 화살표 키',
  orbSpaceAria: '스페이스바',
  orbUpAria: '위쪽 화살표 키',
  orbRightAria: '오른쪽 화살표 키',
  skipFinale: '건너뛰기 ▶',
  devOverlayAria: '채보 싱크 확인 랩',
  devModesAria: '재생 모드',
  devManual: '수동',
  devAuto: '자동 연주',
  devBacking: '반주만',
  devMutePlayer: '연주음 OFF',
  devMetro: '메트로놈',
  nowTargetPlaying: '연주 중',
  nowTargetUpcoming: '곧 연주 시작',
  nowTargetMoving: '이동 중',
  nowTargetDash: '다음 악기로 이동',
  nowTargetFinish: '연주 피니시',
  nowTargetRestored: '부활 완료 ✓',
  nowTargetPhrase: '프레이즈 {hits}/{total} ({pct}%)',
  nowTargetPass: '부활 조건 달성 ✓',
  nowTargetNeedPct: '부활 {reqPct}% 이상',
  linkOpenedNotice: '✦ MUSIC LINK! {names} 개방',
  objectRestoredDetail: '{label} 부활!',
  objectMissedNotice: '「{label}」 부활 실패 (히트율 {pct}% / 필요 {reqPct}%)',
  finalJamBanner12: '✦ FINAL JAM — 네 구역의 소리가 하나로! ✦',
  finalJamBannerDefault: '✦ FINAL JAM — 부활 파트 합류 클라이맥스! ✦',
  outroBanner: '✦ OUTRO — 연주 피니시!',
  goalProgressFinalJam: '✦ FINAL JAM — 도시의 소리가 하나가 되는 클라이맥스!',
  goalProgressOutro: '✦ OUTRO — 피니시!',
  goalProgressMinRestored: '부활 {current}/{target}',
  tutIntro: '비트를 들으며 준비하세요! 곧 커맨드가 흘러옵니다',
  tutStage0: '왼쪽 판정선에 겹칠 때 누르세요! 누르는 순간 악기가 울립니다',
  tutStage1: '좋아요! 프레이즈 종료 시 히트율 50% 이상이면 색채가 돌아옵니다!',
  tutStage2: '✦ 부활 성공! 되살아난 악기는 밴드로 계속 연주됩니다',
  finaleBannerGrand: '✦ ALL 4 DISTRICTS UNITED — FINAL FESTIVAL ✦',
  finaleBannerRoute: '✦ {route} COMPLETE — FULL MIX LIVE ✦',
  finaleBannerClear: '✦ STAGE CLEAR — FULL MIX LIVE ✦',

  // Pause
  pauseScreenAria: '일시정지',
  pauseResumeHtml: '계속하기 <span>▶</span>',
  pauseCalib: '⚙ 판정 / 음량 / 언어',
  pauseRetry: '다시 도전',
  pauseMap: '스테이지 선택',

  // Results
  resultsAria: '결과',
  resultRouteSelected: '선택 루트: {route} (연주 랭크 {rank})',
  resultGenreRank: '{genre} (연주 랭크 {rank})',
  timingEarly: '타이밍 경향: 약간 빠름 ({ms}ms) — ⚙ 설정에서 − 보정을 권장합니다',
  timingLate: '타이밍 경향: 약간 느림 (+{ms}ms) — ⚙ 설정에서 + 보정을 권장합니다',
  timingStable: '타이밍 경향: 안정적 ({ms}ms)',
  statAccuracy: '정확도 (Accuracy)  {val}%',
  statHitRate: '히트율 (Hit Rate)  {val}%',
  statMaxCombo: '최대 콤보  {val}',
  statFinalJamAcc: 'FINAL JAM 정확도  {val}%',
  statTotalNotes: '총 노트  {val}',
  statRestored: '부활 대상  {cur} / {total}',
  statLinks: '링크 성립  {cur} / {total}',
  statAutoPlayNote: '※ 자동 연주를 사용하여 일반 기록에는 저장되지 않습니다',
  alreadyDonePrefix: '달성 완료: {items}',
  alreadyDoneJoiner: ' / ',
  resultUnlockedArea: '개방 구역  {names}',
  resultGoalCleared: '목표 달성  {objective}',
  resultClearCondition: '클리어 조건  {objective}',
  resultRetry: '다시 도전',
  resultTryRoute: '다른 루트 도전',
  resultTryOtherRoute: '다른 루트: {name}',
  resultStageSelect: '스테이지 선택',
  resultNextStageDefault: '다음 스테이지',
  resultEndingBtn: '엔딩 ✦',
  resultNextUncleared: '미클리어: STAGE {num} {name}',
  resultNextNamed: '다음 스테이지: {name}',

  // Ending
  endingAria: '엔딩',
  endingSummaryHtml: '하라주쿠도, 레트로도, 언더그라운드도, 네온도.<br>각자의 소리와 색채를 간직한 채, 다시 하나로 이어졌다.',
  endingProgress: '되살린 스테이지  {count} / 12',
  endingReplayBtn: '에필로그 다시 보기',
  endingTitleBtn: '타이틀로',
  endingMapHtml: '스테이지 선택 <span>✦</span>',

  // Story Overlay & Archive
  storyOverlayAria: '스토리 연출',
  storySkip: '건너뛰기 ⏭',
  storyCardHint: '클릭 / SPACE / Enter로 진행',
  storyDialogueHint: '클릭 / SPACE로 진행  ·  ESC로 건너뛰기',
  storyNextHtml: '다음 <span>▶</span>',
  storyContinueHtml: '계속 <span>✦</span>',
  storyPlayStartHtml: '연주 시작 ▶',
  storyBackTitleHtml: '타이틀로 돌아가기 <span>✦</span>',
  storyBackArchiveHtml: '다시보기 목록으로 <span>✦</span>',
  storyArchiveAria: '스토리 다시보기',
  storyArchiveTitle: '스토리 다시보기',
  storyArchiveClose: '닫기 ✕',
  storyArchiveLead: '오프닝 · 각 장 타이틀 · 캐릭터와의 대화 · 엔딩을 언제든 다시 감상할 수 있습니다.',
  storyArchiveLocked: '??? (진행 시 개방)',

  // Calibration & Settings Modal
  calibModalAria: '판정 오프셋, 음량 및 언어 설정',
  calibModalKicker: 'SETTINGS — TIMING, AUDIO & LANGUAGE',
  calibModalTitle: '설정 (판정 / 음량 / 언어)',
  calibClose: '닫기 ✕',
  calibTimingTitle: '타이밍 오프셋',
  calibJudgeLabel: '판정 오프셋',
  calibJudgeHint: '+ : 느린 입력을 정박 쪽으로 보정 (LATE가 많을 때) / − : 빠른 입력을 정박 쪽으로 보정 (EARLY가 많을 때)',
  calibVisualLabel: '표시 오프셋',
  calibVisualHint: '+ : 노트가 판정선에 살짝 먼저 도착 / − : 노트가 살짝 늦게 도착 (싱크 보정용)',
  calibTapStart: '메트로놈 측정 시작',
  calibTapStop: '메트로놈 정지',
  calibTapPad: '비트에 맞춰 탭 / SPACE',
  calibTapIdle: '120 BPM 클릭에 맞춰 8~16회 탭하면 중앙값으로 권장 판정 오프셋을 계산합니다.',
  calibTapRunning: '120 BPM 클릭 재생 중… 비트에 맞춰 8~16회 탭(또는 SPACE)하세요',
  calibTapMore: '{count}회 측정 중… {remain}회 이상 더 탭하세요',
  calibTrendEarly: '빠름 (EARLY)',
  calibTrendLate: '느림 (LATE)',
  calibTrendSync: '거의 정박',
  calibTapResult: '{count}회 측정 · 중앙값 {median}ms ({trend}) → 권장 판정 오프셋 {suggest}ms',
  calibApplySuggest: '권장값 적용',
  calibReset: '초기화 (0ms)',
  calibVolumeTitle: '음량 밸런스',
  calibVolMaster: '마스터 음량',
  calibVolBgm: '반주 · 밴드 (BGM)',
  calibVolPlayer: '플레이어 연주음',
  calibVolSfx: '효과음 · 클릭 (SFX)',
  calibLatencyInfo: '오디오 출력 지연 자동 보정: {ms} ms',
  calibLangTitle: '표시 언어 / LANGUAGE / IDIOMA',
  calibLangHint: '日本語 · English · Español · PT-BR · 繁體中文 · 한국어를 즉시 전환하며 설정은 자동 저장됩니다.',
  calibPwaTitle: 'PWA · 오프라인 및 업데이트',
  calibPwaChecking: '오프라인 준비 확인 중...',
  calibPwaInstall: '⬇ 앱으로 설치',
  calibPwaCheckUpdate: '↻ 최신 버전 확인',
  calibSaveTitle: '세이브 데이터 백업 (가져오기/내보내기)',
  calibSaveAuto: '자동 저장 보호됨',
  calibSaveExport: '내보내기 (JSON)',
  calibSaveImport: '불러오기 (복원)',
  calibSaveHint: '업데이트 시에도 세이브는 유지됩니다. iPhone Safari와 홈 화면 PWA 간에 기록을 옮길 때 활용해 주세요.',

  // Audition Lab (?test=1)
  audModalAria: '악곡 시연 · 편곡 확인 랩',
  audClose: '닫기 ✕',
  audStageLabel: '스테이지',
  audRouteLabel: '루트',
  audMixLabel: '믹스',
  audMixFull: '완성 편곡 (Full Mix)',
  audMixBacking: '반주만 (Backing Only)',
  audMixPlayer: '플레이어 파트만 (Player Only)',
  audStandardRoute: '기본 루트',
  audMetaHtml: '<span>{genre}</span><span>{bpm} BPM</span><span>{key}</span><span>{bars}마디 / {duration}</span><span>{notes} NOTES ({nps}/s)</span>',
  audPlay: '▶ 재생',
  audPause: '⏸ 일시정지',
  audStop: '■ 정지',
  audSectionJump: '섹션 점프',
  audMixerLabel: '8파트 SOLO / MUTE 믹서',
  audResetMixer: '전체 해제',

  // PWA & System notices
  pwaModalAria: '앱 설치 안내',
  pwaModalEdition: 'INSTALL 비트 요코초 APP',
  pwaModalTitleDefault: '홈 화면에 추가해 앱으로 실행',
  pwaModalTitleIos: 'iPhone / iPad 홈 화면에 추가하기',
  pwaModalTitleOther: '앱으로 설치하는 방법',
  pwaModalClose: '닫기 ✕',
  pwaModalNote: '※ 설치하지 않아도 일반 브라우저에서 바로 플레이할 수 있습니다.',
  pwaIosStep1: 'Safari 도구 모음의 「공유」 버튼(네모에서 위쪽 화살표)을 탭합니다.',
  pwaIosStep2: '메뉴를 아래로 스크롤하여 「홈 화면에 추가」를 선택합니다.',
  pwaIosStep3: '오른쪽 위의 「추가」를 탭하면 홈 화면에 「비트 요코초」 아이콘이 생성되어 주소창 없는 가로 화면 앱으로 실행됩니다.',
  pwaOtherStep1: '브라우저 주소창 오른쪽 끝의 설치 아이콘이나 브라우저 메뉴(⋮ / ⋯)를 엽니다.',
  pwaOtherStep2: '「앱 설치」 또는 「홈 화면에 추가」를 선택해 설치를 완료하세요.',
  pwaOtherStep3: '설치를 지원하지 않는 브라우저에서도 일반 웹 게임으로 쾌적하게 플레이할 수 있습니다.',
  pwaOfflineActive: '오프라인 실행 중',
  pwaOfflineReady: '오프라인 준비 완료 ({cached}/{total})',
  pwaOfflineCaching: '오프라인 데이터 저장 중 {pct}%',
  pwaOfflineOnline: '온라인 (자동 캐시 대기)',
  pwaInstalledNotice: '「비트 요코초」를 앱으로 설치했습니다 ✦',
  pwaUpdateReady: '✦ 새 버전이 준비되었습니다',
  pwaUpdateApplying: '최신 버전을 적용하고 있습니다...',
  pwaUpdateNow: '지금 업데이트',
  pwaUpdateLater: '나중에',
  pwaUpdateOffline: '오프라인 상태에서는 업데이트를 확인할 수 없습니다',
  pwaUpdateChecking: '최신 버전 확인 중...',
  pwaUpdateFound: '새 버전을 감지했습니다!',
  pwaUpdateLatest: '현재 최신 버전입니다 ✓',
  pwaOfflineBadge: '오프라인 모드 (캐시로 플레이 중)',
  saveExportDone: '내보내기 완료 (JSON 저장)',
  saveExportFail: '내보내기에 실패했습니다',
  saveImportInvalid: '유효하지 않은 세이브 파일입니다',
  saveImportDone: '세이브 데이터를 복원했습니다 ✓',
  saveImportFail: '불러오기에 실패했습니다',
  fsStandaloneNotice: '홈 화면 웹 앱 전체 화면으로 실행 중입니다',
  fsIosGuideNotice: 'iPhone에서는 「공유 → 홈 화면에 추가」로 전체 화면 웹 앱으로 실행할 수 있습니다 (일반 화면에서도 플레이 가능)',
  fsUnsupportedNotice: '이 브라우저에서는 전체 화면을 지원하지 않습니다 (일반 화면에서도 문제없이 플레이할 수 있습니다)',
  fsIosRetryNotice: 'iPhone에서는 「공유 → 홈 화면에 추가」로 전체 화면을 이용할 수 있습니다',
  fsFailedNotice: '전체 화면으로 전환하지 못했습니다 (일반 화면에서도 계속 플레이할 수 있습니다)',
  orientForce: '↻ 기기를 가로 방향으로 돌려주세요',
  orientRecommend: '↻ 가로 화면(LANDSCAPE) 플레이를 권장합니다',
  footerBrandName: '비트 요코초',
  footerHelpTouch: '흘러오는 커맨드가 왼쪽 판정선에 겹칠 때 하단 5개 버튼을 탭하세요',
  footerHelpDesk: '← ↓ ↑ → & SPACE로 거리 악기 연주  ·  ⚙ 설정에서 판정 오프셋 조정'
};

export const GENRE_KO_KR = {
  'エレクトロポップ': '일렉트로 팝',
  'ダンスポップ': '댄스 팝',
  'ハイパーポップ': '하이퍼팝',
  'チップチューン': '칩튠',
  'ディスコ': '디스코',
  'フューチャーファンク': '퓨처 펑크',
  'ヒップホップ': '힙합',
  'ブレイクビーツ': '브레이크비트',
  'UKガラージ': 'UK 개러지',
  'ハウス': '하우스',
  'テクノ': '테크노',
  'フェスティバル・エレクトロ': '페스티벌 일렉트로'
};

export const PROP_TAG_KO_KR = {
  'グミ': '젤리',
  'ソーダ': '소다',
  '古着屋': '빈티지',
  'レコード': '레코드',
  'カフェ': '카페',
  'アンプ': '앰프',
  'ピンク': '핑크',
  'シアン': '시안',
  '西電源': '서부전원',
  '東電源': '동부전원'
};

export const WORLD_KO_KR = {
  1: {
    theme: '인도의 숍인가, 차도 건너편의 클럽인가.',
    objective: 'MIX SHOP의 쇼윈도 또는 하라주쿠 CLUB의 클럽 댄서 부활',
    objects: {
      shutter: '셔터',
      neon: '네온 간판',
      machine: '자동판매기',
      cover: '맨홀',
      window: '쇼윈도',
      walker: '클럽 댄서',
      'shutter-east': '동쪽 셔터',
      'neon-east': '동쪽 네온 간판',
      'window-east': '스튜디오 창문'
    },
    links: {
      mix: 'MIX SHOP',
      lab: 'BEAT LAB',
      club: '하라주쿠 CLUB'
    },
    routes: {
      shop: {
        name: '숍 루트',
        shortName: '숍',
        place: '인도 · MIX SHOP',
        targetsLabel: '셔터 · 네온 간판 · 쇼윈도',
        rhythmStyle: '안정적인 포온더플로어 + 경쾌한 팝 멜로디',
        unlockLabel: 'MIX SHOP 개방',
        flowSteps: ['셔터', '네온 간판', 'MIX SHOP 개방', '쇼윈도']
      },
      club: {
        name: '클럽 루트',
        shortName: '클럽',
        place: '차도 · 하라주쿠 CLUB',
        targetsLabel: '자동판매기 · 맨홀 · 클럽 댄서',
        rhythmStyle: '통통 튀는 엇박 액센트 + 댄스 비트',
        unlockLabel: '하라주쿠 CLUB 개방',
        flowSteps: ['자동판매기', '맨홀', '하라주쿠 CLUB 개방', '클럽 댄서']
      }
    }
  },
  2: {
    theme: '빽빽한 노점 사이를 달려, 두 마켓 중 하나를 열어보자.',
    objective: '마켓 1곳 개방 + 연주 대상 총 4개 부활',
    objects: {
      a: '배지 가게 셔터',
      b: '액세서리 스탠드',
      c: '비즈 드럼',
      d: '리본 노점 스피커',
      e: '잡화점 오르골',
      f: '노점의 호객 소리',
      g: '데코라 마켓 코러스',
      h: '나이트 마켓 라이트'
    },
    links: {
      decora: '데코라 마켓',
      night: '나이트 마켓'
    },
    routes: {
      decora: {
        name: '데코라 마켓 루트',
        shortName: '데코라 마켓',
        place: '인도 노점 · 데코라 마켓',
        targetsLabel: '배지 가게 셔터 · 액세서리 스탠드 · 데코라 마켓 코러스 · 비즈 드럼',
        rhythmStyle: '경쾌한 2연타 비트와 활기찬 사운드 레이어',
        unlockLabel: '데코라 마켓 개방 (총 4개 부활)',
        flowSteps: ['배지 가게 셔터', '액세서리 스탠드', '데코라 마켓 개방', '총 4개 부활']
      },
      night: {
        name: '나이트 마켓 루트',
        shortName: '나이트 마켓',
        place: '차도 노점 · 나이트 마켓',
        targetsLabel: '리본 노점 스피커 · 잡화점 오르골 · 나이트 마켓 라이트 · 노점의 호객 소리',
        rhythmStyle: '그루브 중심의 나이트 팝 & 반짝이는 연타',
        unlockLabel: '나이트 마켓 개방 (총 4개 부활)',
        flowSteps: ['리본 노점 스피커', '잡화점 오르골', '나이트 마켓 개방', '총 4개 부활']
      }
    }
  },
  3: {
    theme: '어떤 베이스를 고르느냐에 따라, 같은 신스로 열리는 무대가 달라진다.',
    objective: '슈가 스테이지 또는 소다 스테이지 개방 후, 무대 위 대상 부활',
    objects: {
      a: '캔디 신스',
      b: '젤리 베이스',
      c: '소다 베이스',
      d: '슈가 스테이지 건반',
      e: '소다 스테이지 코러스',
      f: '크레페 가게 외침',
      g: '스위츠 드럼',
      h: '광장 셔터'
    },
    links: {
      sugar: '슈가 스테이지',
      soda: '소다 스테이지'
    },
    routes: {
      sugar: {
        name: '슈가 스테이지 루트',
        shortName: '슈가 스테이지',
        place: '인도 · 슈가 스테이지',
        targetsLabel: '캔디 신스 · 젤리 베이스 · 슈가 스테이지 건반',
        rhythmStyle: '빠른 BPM에 쉼표가 톡톡 튀는 팝 연타',
        unlockLabel: '슈가 스테이지 개방 & 무대 연주',
        flowSteps: ['캔디 신스', '젤리 베이스', '슈가 스테이지 개방', '슈가 스테이지 건반']
      },
      soda: {
        name: '소다 스테이지 루트',
        shortName: '소다 스테이지',
        place: '차도 · 소다 스테이지',
        targetsLabel: '캔디 신스 · 소다 베이스 · 소다 스테이지 코러스',
        rhythmStyle: '청량한 싱코페이션 베이스 + 탁 트인 코러스',
        unlockLabel: '소다 스테이지 개방 & 무대 연주',
        flowSteps: ['캔디 신스', '소다 베이스', '소다 스테이지 개방', '소다 스테이지 코러스']
      }
    }
  },
  4: {
    theme: '기기를 골라, 방에서 얻은 파트를 다음 야외 링크로 이어가자.',
    objective: 'PIXEL 룸 → 야외 스테이지, 또는 BOSS 룸 → 승리 광장 개방',
    objects: {
      a: '코인 슬롯',
      b: 'PIXEL 기기',
      c: 'BOSS 기기',
      d: 'PIXEL 룸 사운드 데크',
      e: 'BOSS 룸 승리 콜',
      f: '리듬 게임기',
      g: '하이스코어 전광판'
    },
    links: {
      pixel: 'PIXEL 룸',
      boss: 'BOSS 룸',
      'pixel-live': '야외 스테이지',
      'boss-live': '승리 광장'
    },
    routes: {
      pixel: {
        name: 'PIXEL 룸 루트',
        shortName: 'PIXEL 룸',
        place: 'PIXEL 룸 → 야외 스테이지',
        targetsLabel: '코인 슬롯 · PIXEL 기기 · PIXEL 룸 사운드 데크 · 리듬 게임기',
        rhythmStyle: '정통 8비트 아르페지오와 리드미컬한 반복 프레이즈',
        unlockLabel: 'PIXEL 룸 → 야외 스테이지 개방',
        flowSteps: ['코인 슬롯', 'PIXEL 기기', 'PIXEL 룸', '사운드 데크', '야외 스테이지']
      },
      boss: {
        name: 'BOSS 룸 루트',
        shortName: 'BOSS 룸',
        place: 'BOSS 룸 → 승리 광장',
        targetsLabel: '코인 슬롯 · BOSS 기기 · BOSS 룸 승리 콜 · 하이스코어 전광판',
        rhythmStyle: '보스전 스타일의 날카로운 연타와 변칙 액센트',
        unlockLabel: 'BOSS 룸 → 승리 광장 개방',
        flowSteps: ['코인 슬롯', 'BOSS 기기', 'BOSS 룸', '승리 콜', '승리 광장']
      }
    }
  },
  5: {
    theme: '카페 베이스를 유지해 드럼을 고를까, 베이스를 바꿔 라운지로 갈까.',
    objective: '댄스 플로어 · 레코드숍 · 라운지 중 한 곳을 열고 내부 소리 부활',
    objects: {
      a: '빈티지숍 드럼',
      b: '카페 베이스',
      c: '레코드 드럼',
      d: '댄스 건반',
      e: '레코드 플레이어',
      f: '빈티지 앰프',
      g: '라운지 코러스'
    },
    links: {
      dance: '댄스 플로어',
      records: '레코드숍',
      lounge: '라운지'
    },
    routes: {
      dance: {
        name: '댄스 플로어 루트',
        shortName: '댄스 플로어',
        place: '인도 · 댄스 플로어',
        targetsLabel: '빈티지숍 드럼 · 카페 베이스 · 댄스 건반',
        rhythmStyle: '안정적인 디스코 포온더플로어 & 정통 그루브',
        unlockLabel: '댄스 플로어 개방',
        flowSteps: ['빈티지숍 드럼', '카페 베이스', '댄스 플로어', '댄스 건반']
      },
      records: {
        name: '레코드숍 루트',
        shortName: '레코드숍',
        place: '차도 · 레코드숍',
        targetsLabel: '레코드 드럼 · 카페 베이스 · 레코드 플레이어',
        rhythmStyle: '엇박 하이햇과 DJ 스크래치 느낌의 리듬',
        unlockLabel: '레코드숍 개방',
        flowSteps: ['레코드 드럼', '카페 베이스', '레코드숍', '레코드 플레이어']
      },
      lounge: {
        name: '라운지 루트',
        shortName: '라운지',
        place: '안쪽 구역 · 라운지',
        targetsLabel: '레코드 드럼 · 빈티지 앰프 · 라운지 코러스',
        rhythmStyle: '여유로운 어덜트 스윙 & 풍성한 화음',
        unlockLabel: '라운지 개방',
        flowSteps: ['레코드 드럼', '빈티지 앰프', '라운지', '라운지 코러스']
      }
    }
  },
  6: {
    theme: '세 가지 역할을 겹쳐 야외 음향을 열고, 주민들의 코러스를 맞이하자.',
    objective: '야외 음향과 댄스 광장 개방 + 주민 코러스 부활',
    objects: {
      a: '야외 드럼',
      b: '저음 스피커',
      c: '펑크 건반',
      d: '광장 스피커',
      e: '주민 코러스',
      f: '댄스 패드',
      g: 'DJ 부스 조명'
    },
    links: {
      sound: '야외 음향',
      dance: '댄스 광장'
    },
    flowSteps: ['야외 음향 개방', '광장 스피커', '댄스 광장 개방', '주민 코러스']
  },
  7: {
    theme: '벽화 회랑이나 고가도로 아래 지름길을 열어 안쪽 연주 공간으로 나아가자.',
    objective: '벽화 회랑 또는 고가 아래를 개통하고 그 너머 연주 대상 부활',
    objects: {
      a: '그래피티 셔터',
      b: '벽화 앰프',
      c: '스프레이 캔',
      d: '고가 아래 키보드',
      e: '벽화 스테이지',
      f: '고가 아래 MC',
      g: '고가 아래 조명'
    },
    links: {
      mural: '벽화 회랑',
      under: '고가 아래'
    },
    routes: {
      mural: {
        name: '벽화 회랑 루트',
        shortName: '벽화 회랑',
        place: '벽화 회랑',
        targetsLabel: '그래피티 셔터 · 벽화 앰프 · 벽화 스테이지',
        rhythmStyle: '쉼표와 그루브가 살아 있는 묵직한 붐뱁',
        unlockLabel: '벽화 회랑 개통 & 벽화 스테이지',
        flowSteps: ['그래피티 셔터', '벽화 앰프', '벽화 회랑', '벽화 스테이지']
      },
      under: {
        name: '고가 아래 루트',
        shortName: '고가 아래',
        place: '고가 아래 지름길',
        targetsLabel: '스프레이 캔 · 고가 아래 키보드 · 고가 아래 MC',
        rhythmStyle: '랩 플로우처럼 탄력 있게 튀는 싱코페이션 연타',
        unlockLabel: '고가 아래 개통 & MC 스테이지',
        flowSteps: ['스프레이 캔', '고가 아래 키보드', '고가 아래', '고가 아래 MC']
      }
    }
  },
  8: {
    theme: '램프 쪽 드럼과 난간 쪽 퍼커션 · 베이스를 조합해 보자.',
    objective: '램프 · 레일 · 베이스를 겹쳐 중앙 파크를 개방하고 PA 부활',
    objects: {
      a: '스케이트 램프',
      b: '계단 신스',
      c: '보울 건반',
      d: '레일 퍼커션',
      e: '난간 베이스',
      f: '중앙 파크 PA',
      g: '라인 라이트'
    },
    links: {
      park: '중앙 파크'
    },
    flowSteps: ['스케이트 램프', '레일 퍼커션', '난간 베이스', '중앙 파크', '중앙 파크 PA']
  },
  9: {
    theme: '두 개의 지하 플로어 중, 원하는 구성과 사운드에 맞춰 선택하자.',
    objective: 'VENUE A의 PA 또는 VENUE B의 보컬 부활',
    objects: {
      a: '서브우퍼 A',
      b: '서브우퍼 B',
      c: '클럽 셔터',
      d: '개러지 건반',
      e: 'VENUE A PA',
      f: 'VENUE B 보컬',
      g: '지하 메탈 드럼',
      h: '사운드 체크등'
    },
    links: {
      'venue-a': 'VENUE A',
      'venue-b': 'VENUE B'
    },
    routes: {
      'venue-a': {
        name: 'VENUE A 루트',
        shortName: 'VENUE A',
        place: '지하 플로어 VENUE A',
        targetsLabel: '서브우퍼 A · 클럽 셔터 · VENUE A PA',
        rhythmStyle: '깊은 투스텝 중저음 + 안정적인 PA 그루브',
        unlockLabel: 'VENUE A 개방 & PA 부활',
        flowSteps: ['서브우퍼 A', '클럽 셔터', 'VENUE A', 'PA 부활']
      },
      'venue-b': {
        name: 'VENUE B 루트',
        shortName: 'VENUE B',
        place: '지하 안쪽 플로어 VENUE B',
        targetsLabel: '서브우퍼 B · 클럽 셔터 · 개러지 건반 · VENUE B 보컬',
        rhythmStyle: '탄력 있는 UK 개러지 엇박 + 고속 보컬 찹',
        unlockLabel: 'VENUE B 개방 & 보컬 부활',
        flowSteps: ['서브우퍼 B', '클럽 셔터', '개러지 건반', 'VENUE B', '보컬 부활']
      }
    }
  },
  10: {
    theme: '핑크 PA를 가동한 뒤 시안 베이스로 전환해 소리를 다음 구획으로 넘기자.',
    objective: '핑크 PA → 시안 PA 순서로 연결하고 옥상 하모니 부활',
    objects: {
      a: '핑크 네온',
      b: '조명 컨트롤러',
      c: '시안 네온',
      d: '나이트 비트',
      e: '핑크 구획 PA',
      f: '시안 구획 PA',
      g: '옥상 하모니'
    },
    links: {
      pink: '핑크 구획',
      cyan: '시안 구획',
      roof: '옥상 스테이지'
    },
    flowSteps: ['핑크 구획', '핑크 PA', '시안 구획', '시안 PA', '옥상 하모니']
  },
  11: {
    theme: '서부 전원 파트를 유지한 채, 디지털 광고망과 동부 앰프를 연결하자.',
    objective: '서부 구역 · 구역 간 링크를 개방하고 서부 신호탑과 동부 중계탑 부활',
    objects: {
      a: '서부 구역 전원',
      b: '디지털 광고판',
      c: '서부 구역 신호탑',
      d: '동부 구역 전원',
      e: '동부 구역 앰프',
      f: '동부 구역 중계탑',
      g: '도시 조명'
    },
    links: {
      west: '서부 구역',
      east: '구역 간 링크'
    },
    flowSteps: ['서부 구역 개방', '서부 구역 신호탑', '동부 구역 앰프', '구역 간 링크 개방', '동부 구역 중계탑']
  },
  12: {
    theme: '하라주쿠 · 레트로 · 지하 · 네온을 잇는 릴레이. 베이스를 전환해 마지막 무대를 연결하자.',
    objective: '하라주쿠 게이트 · 지하 게이트 · 최종 무대 개방 후 페스티벌 보컬 부활',
    objects: {
      a: '하라주쿠 셔터',
      b: '하라주쿠 네온',
      c: '레트로 게임기',
      d: '지하 레일',
      e: '지하 PA',
      f: '미래의 베이스',
      g: '네온 신호등',
      h: '페스티벌 보컬',
      i: '페스티벌 코러스'
    },
    links: {
      fashion: '하라주쿠 게이트',
      street: '지하 게이트',
      final: '최종 무대'
    },
    flowSteps: ['하라주쿠 게이트 개방', '레트로 게임기', '지하 게이트 개방', '최종 무대 개방', '페스티벌 보컬']
  }
};

export const STORY_KO_KR = {
  characters: {
    rizu: {
      name: '오토하 리즈',
      shortName: '리즈',
      role: '주인공 / 스트리트 뮤지션'
    },
    mil: {
      name: 'MIL',
      shortName: 'MIL',
      role: '하라주쿠 CLUB의 자유로운 댄서'
    },
    candy: {
      name: 'CANDY',
      shortName: 'CANDY',
      role: '마켓의 분위기 메이커'
    },
    popDrops: {
      name: 'POP DROPS',
      shortName: 'POP DROPS',
      role: '하라주쿠 3인조 코러스 그룹'
    },
    pico: {
      name: 'PICO',
      shortName: 'PICO',
      role: '아케이드 단골 게이머'
    },
    velvetSisters: {
      name: 'VELVET SISTERS',
      shortName: 'VELVET SISTERS',
      role: '레트로 거리의 코러스 그룹'
    },
    mcRay: {
      name: 'MC RAY',
      shortName: 'MC RAY',
      role: '지하 거리의 스트리트 MC'
    },
    nova: {
      name: 'NOVA',
      shortName: 'NOVA',
      role: '페스티벌 보컬리스트'
    }
  },

  chapters: [
    {
      numeral: 'CHAPTER 01',
      title: '「MY FIRST JAM」',
      sub: 'AREA 01 — HARAJUKU POP · 첫 번째 비트',
      body: '리즈는 가장 익숙한 하라주쿠 거리에서 끊어진 음악을 되찾을 방법을 찾기 시작한다.'
    },
    {
      numeral: 'CHAPTER 02',
      title: '「OLD SOUNDS, NEW BEATS」',
      sub: 'AREA 02 — RETRO CULTURE · 음악의 기억',
      body: '노을 진 거리에는 게임 전자음과 레코드, 댄스 뮤직처럼 시대를 넘어 이어져 온 소리들이 남아 있었다.'
    },
    {
      numeral: 'CHAPTER 03',
      title: '「NO RULES, JUST BEATS」',
      sub: 'AREA 03 — UNDERGROUND · 나만의 리듬',
      body: '벽화와 스케이트 파크, 지하 클럽. 정해진 틀에 얽매이지 않는 자유로운 음악이 이 거리에 숨 쉬고 있다.'
    },
    {
      numeral: 'CHAPTER 04',
      title: '「CONNECT THE NIGHT」',
      sub: 'AREA 04 — NEON FUTURE · 거리를 잇는 빛',
      body: '네온 구역에는 네 구역의 음악을 마지막 페스티벌로 연결하는 경로가 남아 있었다.'
    }
  ],

  finalChapterCard: {
    numeral: 'FINAL CHAPTER',
    title: '「OUR BEAT」',
    sub: 'STAGE 12 — FINAL FESTIVAL · UNITY ANTHEM',
    body: '하라주쿠의 팝한 멜로디, 레트로의 정겨운 사운드, 언더그라운드의 자유로운 비트, 네온의 미래적인 음악. 네 구역의 소리가 마지막 연주를 기다리고 있다.'
  },

  areaComplete: {
    0: {
      kicker: 'AREA 01 COMPLETE',
      title: 'HARAJUKU POP — RESONANCE RESTORED',
      body: '하라주쿠의 비트가 이어졌다. 다음은 정겨운 음악이 잠든 노을 진 거리로.'
    },
    1: {
      kicker: 'AREA 02 COMPLETE',
      title: 'RETRO CULTURE — RESONANCE RESTORED',
      body: '시대를 넘은 음악이 다시 이어졌다. 다음은 자유로운 리듬이 숨 쉬는 밤의 거리로.'
    },
    2: {
      kicker: 'AREA 03 COMPLETE',
      title: 'UNDERGROUND — RESONANCE RESTORED',
      body: '자유로운 비트가 거리를 다시 움직이기 시작했다. 남은 건 밤을 물들이는 네온의 거리뿐.'
    }
  },

  prologue: [
    {
      kicker: 'PROLOGUE — 01',
      title: 'MY BEAT',
      body: '일 년에 한 번, 비트 요코초의 네 구역이 음악으로 이어지는 날. 도시는 오늘 밤 열릴 페스티벌 준비로 들떠 있었고, 오토하 리즈 역시 자신의 음악을 모두에게 들려줄 순간을 기대하고 있었다.'
    },
    {
      kicker: 'PROLOGUE — MY BEAT',
      text: '"좋아. 오늘 비트, 꽤 괜찮은데. 다들 제대로 들어 줘."'
    },
    {
      kicker: 'PROLOGUE — 02',
      title: 'SILENT FADE',
      body: '합동 리허설이 시작되었다. 네 구역에서 울려 퍼진 음악은 끝내 어우러지지 못했고, 도시의 음악을 잇던 공명이 갑자기 끊어졌다. 네온이 꺼지며 거리에서 선명한 색채가 사라져 갔다.'
    },
    {
      kicker: 'SILENT FADE',
      text: '"……어? 잠깐만. 이게 뭐야."'
    },
    {
      kicker: 'SILENT FADE',
      text: '음악이 멈춰 버린 거리. 이대로라면 오늘 밤 페스티벌은 열 수 없다.'
    },
    {
      kicker: 'SILENT FADE',
      text: '"모처럼 오늘을 위해 만든 곡인데. 이렇게 끝나는 건 말도 안 되지."'
    },
    {
      kicker: '남겨진 소리',
      text: '색을 잃은 거리를 걷던 리즈는, 문득 도시 속에 남아 있는 작은 소리를 눈치챘다.'
    },
    {
      kicker: '남겨진 소리',
      text: '"……응? 방금 그 소리, 한 번만 더."'
    },
    {
      kicker: '남겨진 소리',
      text: '셔터, 자동판매기, 간판. 거리에는 아직 각자의 리듬이 살아 남아 있었다.'
    },
    {
      kicker: '남겨진 소리',
      text: '"뭐야, 전부 사라진 건 아니었잖아."'
    },
    {
      kicker: '남겨진 소리',
      text: '리즈는 그 소리 위로 자신의 비트를 겹쳐 보기로 했다.'
    },
    {
      kicker: '남겨진 소리',
      text: '"그럼 한번 해 볼까. 내 비트, 들어 볼래?"'
    },
    {
      kicker: 'MISSION',
      title: '거리에 남겨진 소리를 연주해 색채를 되찾자.',
      body: '첫 무대는 하라주쿠 「FASHION STREET」. 비트를 겹쳐 도시의 공명을 깨워 보자.',
      ctaLabel: '스테이지 선택으로 ▶'
    }
  ],

  finalUnlock: [
    {
      kicker: 'FINAL STAGE UNLOCKED',
      text: '네 구역을 돌며 리즈는 거리의 소리를 하나씩 깨워 왔다. 이제 마지막 페스티벌로 향할 준비가 모두 끝났다.'
    },
    {
      kicker: 'FINAL STAGE UNLOCKED',
      text: '"첫 리허설 때는 다들 자기 소리 내는 데만 집중했던 걸지도 몰라. ……뭐, 나도 남 말할 처지는 아니지만."'
    },
    {
      kicker: 'FINAL STAGE UNLOCKED',
      text: '"이번엔 제대로 들어 보자. 전부 다른 소리라서 더 재밌는 곡이 나올 거야."'
    },
    {
      kicker: 'FINAL STAGE UNLOCKED',
      text: '"좋아. 마지막 세션, 시작해 볼까."'
    },
    {
      kicker: 'THE FINAL SESSION',
      title: '이제 단 한 곡. 네 구역의 비트를 이어 보자.',
      body: 'STAGE 12 — FINAL FESTIVAL이 개방되었다.'
    }
  ],

  epilogue: [
    {
      kicker: 'EPILOGUE',
      title: 'NEXT BEAT',
      body: '페스티벌의 밤. 거리에 다시 음악이 흐른다. 하라주쿠도, 레트로도, 언더그라운드도, 네온도. 각자의 소리와 색채를 간직한 채 다시 하나로 이어져 있다.'
    },
    {
      kicker: 'EPILOGUE — NEXT BEAT',
      text: '"오늘 곡, 처음에 생각했던 거랑 완전 다르네."'
    },
    {
      kicker: 'EPILOGUE — NEXT BEAT',
      text: '"……근데, 이쪽이 더 마음에 드는걸."'
    },
    {
      kicker: 'EPILOGUE — NEXT BEAT',
      text: '혼자 만들려던 음악은 어느새 도시와 함께 연주하는 음악이 되어 있었다.'
    },
    {
      kicker: 'EPILOGUE — NEXT BEAT',
      text: '"다음엔 또 어떤 소리를 섞어 볼까."'
    },
    {
      kicker: 'EPILOGUE — NEXT BEAT',
      text: '거리 어딘가에서 새로운 리듬이 들려온다.'
    },
    {
      kicker: 'EPILOGUE — NEXT BEAT',
      text: '"……응? 방금 그 소리, 잠깐만."'
    },
    {
      kicker: 'EPILOGUE — NEXT BEAT',
      text: '"괜찮은데."',
      ctaLabel: '피날레로 ✦'
    }
  ],

  interactions: {
    mil: {
      title: 'MIL과의 대화',
      stageHint: 'STAGE 01 — 클럽 루트',
      lines: [
        '"그 비트, 살짝 춤추고 싶어지는데."',
        '"그치? 그럼 그쪽 소리도 섞어 볼래?"'
      ]
    },
    candy: {
      title: 'CANDY와의 대화',
      stageHint: 'STAGE 02 / 03 — 노점 / 크레페 가게',
      lines: [
        '"어서 오세요——! ……어, 이것도 음악이 돼?"',
        '"그럼, 되지. 방금 그거 한 번만 더 부탁해."'
      ]
    },
    popDrops: {
      title: 'POP DROPS와의 대화',
      stageHint: 'STAGE 02 / 03 — 하라주쿠 코러스',
      lines: [
        '"하나, 둘! 우리도 끼워 줘!"',
        '"오, 호흡 딱 맞네. 나도 질 수 없지."'
      ]
    },
    pico: {
      title: 'PICO와의 대화',
      stageHint: 'STAGE 04 — BOSS 룸 루트',
      lines: [
        '"이 전자음, 하루 종일도 들을 수 있겠어."',
        '"인정. 루프로 돌리면 완전 중독될 스타일이야."'
      ]
    },
    velvetSisters: {
      title: 'VELVET SISTERS와의 대화',
      stageHint: 'STAGE 05 / 06 — 레트로 코러스',
      lines: [
        '"네 소리만 듣지 말고, 옆 사람의 소리에도 귀를 기울여 보렴."',
        '"옆 사람의 소리……? 아, 그렇구나. 한번 해 볼게요."'
      ]
    },
    mcRay: {
      title: 'MC RAY와의 대화',
      stageHint: 'STAGE 07 / 09 — 언더그라운드',
      lines: [
        '"괜찮은 소리 갖고 있잖아. 네 비트로 제대로 붙어 봐."',
        '"그쪽도 마찬가지야. 너무 맞추기만 하면 재미없잖아."'
      ]
    },
    nova: {
      title: 'NOVA와의 대화',
      stageHint: 'STAGE 12 — FINAL FESTIVAL',
      lines: [
        '"멋진 비트네. 나도 끼워 줄래?"',
        '"당연하지. 기다리고 있었어."'
      ]
    }
  },

  stages: {
    1: {
      pre: ['"평소 그 하라주쿠가 이렇게 밋밋해지다니. 뭐, 소리만 남아 있다면 어떻게든 되겠지."'],
      clear: ['"소리가 없어진 게 아니라, 연결만 끊어졌던 거네. 그렇다면 내가 다시 이어 주면 되지."']
    },
    2: {
      pre: ['"비즈에 조명에 오르골까지. 여전히 정신없이 북적거리네. ……싫지는 않지만."'],
      clear: ['"이렇게 제각각인 소리인데도 제대로 곡이 되네. 좋아, 이 느낌."']
    },
    3: {
      pre: ['"달콤하고, 화려하고, 살짝 시끌벅적하고. 응, 딱 하라주쿠답네. 마지막은 시원하게 터뜨려 볼까."'],
      clear: [
        '하라주쿠의 소리가 어우러지며 거리에 색채가 번지기 시작했다. 하지만 다른 구역과의 공명은 여전히 끊어진 채였다.',
        '"좋아, 하라주쿠는 이제 이어졌어. 그런데 페스티벌은 하라주쿠만으로는 못 열잖아."',
        '"어쩔 수 없지. 다른 거리의 소리도 데리러 가 볼까."'
      ]
    },
    4: {
      pre: ['"이 8비트 전자음은 왜 이렇게 중독되는 걸까. 괜히 샘플링해 보고 싶어지네."'],
      clear: ['"옛날 게임 소리로 이런 비트를 만들 수 있다니. 이거 내 곡에도 써 보고 싶은데."']
    },
    5: {
      pre: ['"디스코라…… 내 플레이리스트엔 별로 없는 장르지만, 뭐 일단 들어 보고 판단하자."'],
      clear: ['"……뭐야 이거, 완전 기분 좋잖아. 옛날 음악을 너무 얕봤나 봐."']
    },
    6: {
      pre: ['"여기까지 왔으니 내 비트로 광장 전체를 울려 볼까. 다들 잘 따라와!"'],
      clear: [
        '악기 소리와 주민들의 코러스가 겹쳐지며, 리즈 혼자서는 만들 수 없던 하모니가 광장에 울려 퍼졌다.',
        '"……어라? 내 소리만으로는 이런 느낌이 안 나왔을 텐데."',
        '"그렇구나. 내가 전부 정하지 않아도 멋진 소리가 되는 거네."'
      ]
    },
    7: {
      pre: ['"이 골목, 괜찮은데. 누구 눈치 보며 맞출 생각 따윈 전혀 없어 보여."'],
      clear: ['"똑같은 비트만 치면 재미없잖아. 이런 소리, 마음에 들어."']
    },
    8: {
      pre: ['"레일 소리 대박인데? 악기도 아닌데 어떻게 이렇게 좋은 소리가 나지?"'],
      clear: ['"스케이트 파크까지 곡이 되다니. 이제 이 도시에 악기가 아닌 게 있긴 한 거야?"']
    },
    9: {
      pre: ['"이 저음, 좋다. 몸이 저절로 비트를 찾네. 얼른 울려 보자."'],
      clear: [
        '"하라주쿠 소리도, 레트로 소리도, 여기 소리도 다 달라. 근데 그게 좋은 거였어."',
        '"전부 내 비트에 맞추는 게 아니라, 나도 다들 비트에 올라타면 되잖아. ……그쪽이 훨씬 재밌지."'
      ]
    },
    10: {
      pre: ['"네온 없는 네온 거리라니, 그건 반칙이지. 슬슬 밤거리를 화려하게 밝혀 볼까?"'],
      clear: ['"그래그래, 바로 이 색이지. 역시 밤거리는 이 정도는 화려해야 제맛이야."']
    },
    11: {
      pre: ['"소리는 나고 있는데 저쪽까지 닿질 않네. ……페스티벌 리허설 때도 이런 느낌이었을까."'],
      clear: ['"소리만 키운다고 되는 게 아니었어. 상대의 소리를 제대로 듣고 이어야 하는 거구나."']
    },
    12: {
      pre: [
        '"솔직히 좀 떨리네. 이렇게 다양한 소리를 제대로 이어 낼 수 있을까."',
        '"……뭐, 혼자 하는 것도 아니니까."',
        '"자, 도시 전체를 연주해 보자!"'
      ],
      clear: [
        '마지막 음이 울려 퍼지고, 네 구역의 공명이 하나로 이어졌다. 끊어졌던 음악이 다시 흐르며 거리에 찬란한 색채가 번져 나간다.'
      ]
    }
  },

  rizuGeneric: {
    hit: ['괜찮은데!', '방금 거 좋아.', '바로 그 느낌!'],
    streak: ['리듬 탔어.', '좋아, 이 그루브!'],
    restore: ['돌아왔네, 그 소리.', '좋아, 이어졌어.'],
    retry: '한 번 더. 다음엔 더 멋진 소리로 만들 거야.',
    replay: '같은 거리라도 똑같은 곡이 되리란 법은 없지. 이번엔 어떤 소리가 나올까.'
  },

  inPlayCues: {
    s01FirstRestore: '어, 색까지 돌아왔잖아?! ……이거 좀 재밌는데.',
    s01FirstLink: '소리를 겹치니까 다음 공간이 열렸어. 아하, 그런 원리였구나?',
    s12FinalOpen: '마지막 연주 공간이 열렸다. 네 구역의 소리를 잇는 세션이 시작된다.',
    s12NovaJoin1: '멋진 비트네. 나도 끼워 줄래?',
    s12NovaJoin2: '당연하지. 기다리고 있었어.',
    s12FinalJam: '이게 바로 우리 비트야!'
  },

  resultQuotes: {
    fail12: '"아직 닿지 않은 소리가 있어. ……괜찮아. 한 번 더, 제대로 이어 보자."',
    failLink: '"아직 소리가 부족하거나 타이밍이 덜 맞았나 봐. 다음엔 꼭 이어 줄게."',
    failGeneral: '"음, 아직 딱 맞아떨어지진 않네. 한 번 더 가자."',
    clearFallback: '"좋아, 이어졌어."',
    novaClear: '"멋진 비트네. 나도 끼워 줄래?"'
  },

  archive: {
    prologueTitle: '오프닝 「MY BEAT / SILENT FADE」',
    prologueSub: '이야기의 시작',
    finalUnlockTitle: 'FINAL STAGE UNLOCKED',
    finalUnlockSub: '네 구역을 잇는 마지막 세션으로',
    epilogueTitle: '엔딩 「NEXT BEAT」',
    epilogueSub: 'FINAL FESTIVAL COMPLETE'
  }
};
