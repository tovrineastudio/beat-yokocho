// ビート横丁 — BEAT YOKOCHO Spanish Localization Pack (ES)
// Natural international Spanish preserving Japanese Street Culture × Music × Urban Fantasy,
// distinct character voices, rhythm-game terminology, and compact 1200×675 UI fit.

// ============================================================================
// 1. UI & SYSTEM STRINGS (ES — compact & overflow-safe for 1200×675)
// ============================================================================
export const UI_TEXT_ES = {
  // Document meta
  docTitle: 'BEAT YOKOCHO | Tovrinea Studio',
  docDescription: 'Toca las calles. Devuelve el color. La ciudad es tu instrumento. Cada paso es música.',
  appTitleShort: 'BEAT YOKOCHO',
  canvasAria: 'Escenario de ritmo urbano',

  // Topbar
  districtTitle: 'BEAT YOKOCHO',
  auditionBtn: '♪ LAB',
  auditionTitle: 'Laboratorio de pistas y charts (?test=1)',
  calibBtn: '⚙ AJUSTES',
  calibTitle: 'Offset de timing, mezcla e idioma',
  guideOn: '✦ GUÍA',
  guideOff: 'GUÍA OFF',
  guideTitle: 'Mostrar u ocultar guía',
  pauseAria: 'Pausa',
  pauseTitle: 'Pausa (ESC)',
  muteTitle: 'Silenciar / activar audio',
  fullscreenTitle: 'Cambiar pantalla completa',
  fullscreenEnterTitle: 'Pantalla completa',
  fullscreenExitTitle: 'Salir de pantalla completa',
  langSwitchAria: 'Selector de idioma',
  langLabelJa: '日本語',
  langLabelEn: 'EN',
  langLabelEs: 'ES',
  langLabelPtBr: 'PT-BR',
  langLabelZhTw: '繁體中文',
  langLabelKoKr: '한국어',

  // Title screen
  titleAria: 'Pantalla de título',
  titleEdition: 'BEAT YOKOCHO <b>—</b> DE HARAJUKU A NEON',
  titleHeadingHtml: 'BEAT<br><em>YOKOCHO</em><span class="star">✦</span>',
  titleTagline: 'Toca las calles. Devuelve el color.',
  titleCopyHtml: 'La ciudad es tu instrumento. Cada paso es música.<br>Toca 12 pistas, conecta 4 distritos y revive el FINAL FESTIVAL.',
  titlePlayHtml: 'JUGAR <span>✦</span>',
  titlePrologue: 'PRÓLOGO',
  titleEnding: 'FINAL',
  titleInstall: 'Instalar app',
  titleInstallTitle: 'Añade BEAT YOKOCHO a tu pantalla de inicio',
  controlsHeading: 'CONTROLES',
  ctrlArrows: 'Pulsa las flechas al ritmo para tocar la calle',
  ctrlSpace: 'Marca los acentos fuertes y frases clave',
  ctrlCalibKey: '⚙ AJUSTES',
  ctrlCalib: 'Offset de timing, mezcla e idioma',
  ctrlTouch: 'En móvil, toca los 5 botones inferiores',

  // Stage Select
  selectAria: 'Selección de escenario',
  selectTitle: 'Escenarios',
  areaNavAria: 'Distritos',
  stageListAria: 'Lista de escenarios',
  backTitle: '◀ Título',
  storyReplayBtn: 'Historia',
  playStageHtml: 'JUGAR <span>✦</span>',
  playStageRouteHtml: 'ELEGIR RUTA <span>✦</span>',
  stageLocked: 'BLOQUEADO',
  stageClearedCount: 'SUPERADOS {cleared} / 12',
  stageLegacyRank: ' · LEGACY {rank}',
  stageChapterFinal: 'CAPÍTULO FINAL — "OUR BEAT"',
  stageMetaLine: 'STAGE {num} · {genre} · {bpm} BPM · {duration} ({bars} COMP.)',
  stageGoalPrefix: 'META: {objective}',
  stageBestCurrent: 'Ver.4.0 RÉCORD {score} · RANGO {rank}{acc}{legacy}',
  stageBestAccPart: ' · PREC. {acc}%',
  stageBestLegacyPart: ' (LEGACY {rank})',
  stageBestLegacyOnly: 'Ver.4.0 SIN RÉCORD · LEGACY {score} · RANGO {rank}',
  stageBestEmpty: 'RÉCORD — · MEJOR RANGO —',
  stageRoutesPrefix: 'RUTAS: {summary}',
  routeUnplayedShort: '—',

  // Route Select
  routeSelectAria: 'Elegir ruta de ejecución',
  routeHeadingHtml: 'ELIGE TU RUTA <span>✦</span>',
  routeSub: 'Cada ruta cambia los instrumentos, el chart y el arreglo completo del tema.',
  routeListAria: 'Rutas disponibles',
  routeKeyHint: 'Elige una tarjeta (← →) · Pulsa INICIAR, SPACE o Enter',
  routeConfirmDefaultHtml: 'TOCAR ESTA RUTA <span>✦</span>',
  routeConfirmNamedHtml: 'TOCAR "{name}" <span>✦</span>',
  routeStatusUnplayed: 'NUEVA',
  routeMetaTargets: 'OBJETIVOS',
  routeMetaParts: 'PARTES',
  routeMetaRhythm: 'GROOVE',

  // HUD & Gameplay
  hudAria: 'Estado de la partida',
  hudLogoHtml: 'BEAT <em>YOKOCHO</em>',
  waveDockAria: 'Barra de entrada rítmica',
  orbLeftAria: 'Flecha izquierda',
  orbDownAria: 'Flecha abajo',
  orbSpaceAria: 'Barra espaciadora',
  orbUpAria: 'Flecha arriba',
  orbRightAria: 'Flecha derecha',
  skipFinale: 'SALTAR ▶',
  devOverlayAria: 'Laboratorio de sincronía',
  devModesAria: 'Modo de reproducción',
  devManual: 'Manual',
  devAuto: 'Auto Play',
  devBacking: 'Solo base',
  devMutePlayer: 'Sin jugador',
  devMetro: 'Metrónomo',
  nowTargetPlaying: 'TOCANDO',
  nowTargetUpcoming: 'PREPÁRATE',
  nowTargetMoving: 'EN CAMINO',
  nowTargetDash: 'SIGUIENTE',
  nowTargetFinish: 'CIERRE',
  nowTargetRestored: 'RESTAURADO ✓',
  nowTargetPhrase: 'FRASE {hits}/{total} ({pct}%)',
  nowTargetPass: 'LISTO ✓',
  nowTargetNeedPct: 'REQ. {reqPct}%+',
  linkOpenedNotice: '✦ ¡MUSIC LINK! {names} DESBLOQUEADO',
  objectRestoredDetail: '¡{label} RESTAURADO!',
  objectMissedNotice: '"{label}" SIN RESTAURAR (Aciertos {pct}% / Req. {reqPct}%)',
  finalJamBanner12: '✦ FINAL JAM — ¡LOS 4 DISTRITOS UNIDOS! ✦',
  finalJamBannerDefault: '✦ FINAL JAM — ¡TODAS LAS PARTES JUNTAS! ✦',
  outroBanner: '✦ OUTRO — ¡CIERRA EL TEMA CON FUERZA! ✦',
  goalProgressFinalJam: '✦ FINAL JAM — ¡TODA LA CIUDAD TOCA EN RESONANCIA!',
  goalProgressOutro: '✦ OUTRO — ¡REMATA EL TEMA!',
  goalProgressMinRestored: 'RESTAURADOS {current}/{target}',
  tutIntro: 'Siente el pulso y prepárate: ¡ya vienen las notas!',
  tutStage0: 'Pulsa al llegar al aro izquierdo: cada toque suena en vivo.',
  tutStage1: '¡Buen ritmo! Acierta 50%+ de la frase para devolver el color.',
  tutStage2: '✦ ¡RESTAURADO! Cada instrumento sigue sonando en tu banda.',
  finaleBannerGrand: '✦ 4 DISTRITOS UNIDOS — FINAL FESTIVAL ✦',
  finaleBannerRoute: '✦ {route} COMPLETA — MEZCLA EN VIVO ✦',
  finaleBannerClear: '✦ ESCENARIO SUPERADO — MEZCLA EN VIVO ✦',

  // Pause
  pauseScreenAria: 'Pausa',
  pauseResumeHtml: 'REANUDAR <span>▶</span>',
  pauseCalib: '⚙ Ajustes',
  pauseRetry: 'Reintentar',
  pauseMap: 'Escenarios',

  // Results
  resultsAria: 'Resultados',
  resultRouteSelected: 'Ruta: {route} (Rango {rank})',
  resultGenreRank: '{genre} (Rango {rank})',
  timingEarly: 'Tendencia: algo pronto ({ms}ms) — prueba offset − en Ajustes',
  timingLate: 'Tendencia: algo tarde (+{ms}ms) — prueba offset + en Ajustes',
  timingStable: 'Tendencia de timing: estable ({ms}ms)',
  statAccuracy: 'Precisión  {val}%',
  statHitRate: 'Aciertos  {val}%',
  statMaxCombo: 'Combo máx.  {val}',
  statFinalJamAcc: 'Precisión FINAL JAM  {val}%',
  statTotalNotes: 'Notas totales  {val}',
  statRestored: 'Restaurados  {cur} / {total}',
  statLinks: 'Links abiertos  {cur} / {total}',
  statAutoPlayNote: '* Se usó Auto Play: esta partida no se guarda en récords normales.',
  alreadyDonePrefix: 'Logrado: {items}',
  alreadyDoneJoiner: ' / ',
  resultUnlockedArea: 'DESBLOQUEADO: {names}',
  resultGoalCleared: 'META CUMPLIDA: {objective}',
  resultClearCondition: 'CONDICIÓN: {objective}',
  resultRetry: 'Reintentar',
  resultTryRoute: 'Otra ruta',
  resultTryOtherRoute: 'Otra ruta: {name}',
  resultStageSelect: 'Escenarios',
  resultNextStageDefault: 'Siguiente',
  resultEndingBtn: 'Final ✦',
  resultNextUncleared: 'Pendiente: STAGE {num} {name}',
  resultNextNamed: 'Siguiente: {name}',

  // Ending
  endingAria: 'Final',
  endingSummaryHtml: 'Doce beats. Una noche inolvidable.<br>Harajuku, Retro, Underground y Neon conservan su sonido y color, unidos otra vez.',
  endingProgress: 'ESCENARIOS RESTAURADOS: {count} / 12',
  endingReplayBtn: 'Ver epílogo',
  endingTitleBtn: 'Título',
  endingMapHtml: 'Escenarios <span>✦</span>',

  // Story Overlay & Archive
  storyOverlayAria: 'Escena de historia',
  storySkip: 'Saltar ⏭',
  storyCardHint: 'Clic / SPACE / Enter para continuar',
  storyDialogueHint: 'Clic / SPACE para avanzar  ·  ESC para saltar',
  storyNextHtml: 'Siguiente <span>▶</span>',
  storyContinueHtml: 'Continuar <span>✦</span>',
  storyPlayStartHtml: 'Empezar a tocar ▶',
  storyBackTitleHtml: 'Volver al título <span>✦</span>',
  storyBackArchiveHtml: 'Volver a Historia <span>✦</span>',
  storyArchiveAria: 'Repetición de historia',
  storyArchiveTitle: 'Repetición de historia',
  storyArchiveClose: 'Cerrar ✕',
  storyArchiveLead: 'Vuelve a ver el prólogo, los capítulos, las charlas de sesión y el final cuando quieras.',
  storyArchiveLocked: '??? (Desbloquéalo jugando)',

  // Calibration & Settings Modal
  calibModalAria: 'Ajustes de timing, audio e idioma',
  calibModalKicker: 'AJUSTES — TIMING, AUDIO E IDIOMA',
  calibModalTitle: 'Ajustes',
  calibClose: 'Cerrar ✕',
  calibTimingTitle: 'Offset de timing',
  calibJudgeLabel: 'Offset de juicio',
  calibJudgeHint: '+ acerca toques tardíos a PERFECT (más LATE) · − acerca toques tempranos (más EARLY)',
  calibVisualLabel: 'Offset visual',
  calibVisualHint: '+ adelanta la llegada visual al aro · − la retrasa ligeramente',
  calibTapStart: 'Iniciar metrónomo',
  calibTapStop: 'Detener metrónomo',
  calibTapPad: 'Toca al pulso / SPACE',
  calibTapIdle: 'Pulsa 8–16 veces con el clic de 120 BPM para calcular tu offset recomendado.',
  calibTapRunning: 'Metrónomo a 120 BPM… Pulsa 8–16 veces al ritmo (o SPACE).',
  calibTapMore: '{count} toques… pulsa al menos {remain} vez/veces más.',
  calibTrendEarly: 'Pronto',
  calibTrendLate: 'Tarde',
  calibTrendSync: 'En el pulso',
  calibTapResult: '{count} toques · Mediana {median}ms ({trend}) → Offset sugerido: {suggest}ms',
  calibApplySuggest: 'Aplicar sugerencia',
  calibReset: 'Restablecer a 0ms',
  calibVolumeTitle: 'Mezcla de audio',
  calibVolMaster: 'Volumen general',
  calibVolBgm: 'Banda base (BGM)',
  calibVolPlayer: 'Instrumento jugador',
  calibVolSfx: 'Efectos y clics',
  calibLatencyInfo: 'Compensación automática de latencia de audio: {ms} ms',
  calibLangTitle: 'Idioma / Language / 言語',
  calibLangHint: 'Cambia entre japonés, inglés, español, PT-BR, 繁體中文 y 한국어 al instante. Tu elección se guarda sola.',
  calibPwaTitle: 'App, sin conexión y versiones',
  calibPwaChecking: 'Comprobando caché offline...',
  calibPwaInstall: '⬇ Instalar app',
  calibPwaCheckUpdate: '↻ Buscar actualizaciones',
  calibSaveTitle: 'Respaldo de partida',
  calibSaveAuto: 'Autoguardado activo',
  calibSaveExport: 'Exportar (JSON)',
  calibSaveImport: 'Importar (Restaurar)',
  calibSaveHint: 'Tus datos siguen intactos tras actualizar. Usa el respaldo para mover tu progreso.',

  // Audition Lab (?test=1)
  audModalAria: 'Laboratorio de pistas y arreglos',
  audClose: 'Cerrar ✕',
  audStageLabel: 'Escenario',
  audRouteLabel: 'Ruta',
  audMixLabel: 'Mezcla',
  audMixFull: 'Mezcla completa',
  audMixBacking: 'Solo base',
  audMixPlayer: 'Solo jugador',
  audStandardRoute: 'Ruta estándar',
  audMetaHtml: '<span>{genre}</span><span>{bpm} BPM</span><span>{key}</span><span>{bars} comp. / {duration}</span><span>{notes} NOTAS ({nps}/s)</span>',
  audPlay: '▶ Reproducir',
  audPause: '⏸ Pausa',
  audStop: '■ Detener',
  audSectionJump: 'Saltar sección',
  audMixerLabel: 'Mezclador SOLO / MUTE (8 partes)',
  audResetMixer: 'Restablecer',

  // PWA & System notices
  pwaModalAria: 'Guía para instalar la app',
  pwaModalEdition: 'INSTALAR APP BEAT YOKOCHO',
  pwaModalTitleDefault: 'Añadir a pantalla de inicio',
  pwaModalTitleIos: 'Añadir en iPhone / iPad',
  pwaModalTitleOther: 'Cómo instalar como app',
  pwaModalClose: 'Cerrar ✕',
  pwaModalNote: '* No hace falta instalarla: puedes jugar directo en el navegador.',
  pwaIosStep1: 'Toca el botón Compartir (cuadro con flecha hacia arriba) en Safari.',
  pwaIosStep2: 'Baja en el menú y selecciona "Añadir a pantalla de inicio".',
  pwaIosStep3: 'Toca "Añadir" arriba a la derecha para abrir BEAT YOKOCHO a pantalla completa.',
  pwaOtherStep1: 'Toca el icono de instalación en la barra de direcciones o abre el menú (⋮ / ⋯).',
  pwaOtherStep2: 'Elige "Instalar app" o "Añadir a pantalla de inicio".',
  pwaOtherStep3: 'Aunque tu navegador no admita instalación, el juego completo funciona igual.',
  pwaOfflineActive: 'Modo sin conexión',
  pwaOfflineReady: 'Listo sin conexión ({cached}/{total})',
  pwaOfflineCaching: 'Guardando recursos offline {pct}%',
  pwaOfflineOnline: 'En línea (listo para caché)',
  pwaInstalledNotice: 'BEAT YOKOCHO instalado como app ✦',
  pwaUpdateReady: '✦ Nueva versión lista',
  pwaUpdateApplying: 'Aplicando actualización...',
  pwaUpdateNow: 'Actualizar',
  pwaUpdateLater: 'Luego',
  pwaUpdateOffline: 'No se puede comprobar sin conexión',
  pwaUpdateChecking: 'Buscando actualizaciones...',
  pwaUpdateFound: '¡Nueva versión detectada!',
  pwaUpdateLatest: 'Ya tienes la última versión ✓',
  pwaOfflineBadge: 'Sin conexión (jugando desde caché)',
  saveExportDone: 'Respaldo exportado (JSON)',
  saveExportFail: 'No se pudo exportar el respaldo',
  saveImportInvalid: 'Archivo de respaldo no válido',
  saveImportDone: 'Partida restaurada ✓',
  saveImportFail: 'No se pudo cargar el respaldo',
  fsStandaloneNotice: 'En pantalla completa como app instalada',
  fsIosGuideNotice: 'En iPhone, usa "Compartir → Añadir a pantalla de inicio" para pantalla completa',
  fsUnsupportedNotice: 'Este navegador no admite pantalla completa (puedes jugar igual)',
  fsIosRetryNotice: 'En iPhone, usa "Compartir → Añadir a pantalla de inicio"',
  fsFailedNotice: 'No se pudo activar pantalla completa (puedes seguir jugando normal)',
  orientForce: '↻ Gira tu dispositivo a horizontal',
  orientRecommend: '↻ Se recomienda jugar en horizontal',
  footerBrandName: 'BEAT YOKOCHO',
  footerHelpTouch: 'Toca los 5 botones inferiores cuando las notas lleguen al aro izquierdo',
  footerHelpDesk: '← ↓ ↑ → y SPACE para tocar  ·  ⚙ AJUSTES para Offset de timing'
};

// ============================================================================
// 2. GENRE DISPLAY MAP (music.js internal Japanese keys remain untouched)
// ============================================================================
export const GENRE_ES = {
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

// ============================================================================
// 3. CANVAS PROP TAGS (art.js — ultra-short for crisp canvas badges)
// ============================================================================
export const PROP_TAG_ES = {
  'グミ': 'GOMITA',
  'ソーダ': 'SODA',
  '古着屋': 'VINTAGE',
  'レコード': 'VINILO',
  'カフェ': 'CAFÉ',
  'アンプ': 'AMP',
  'ピンク': 'ROSA',
  'シアン': 'CIAN',
  '西電源': 'OESTE',
  '東電源': 'ESTE'
};

// ============================================================================
// 4. WORLD & STAGE DATA TRANSLATIONS (12 Stages, 20 Routes — 100% name parity)
// ============================================================================
export const WORLD_ES = {
  1: {
    theme: '¿La tienda en la acera o el club al otro lado?',
    objective: 'Restaura la Vitrina en MIX SHOP o la Bailarina del Club en Harajuku CLUB',
    objects: {
      shutter: 'Persiana',
      neon: 'Letrero Neón',
      machine: 'Expendedora',
      cover: 'Alcantarilla',
      window: 'Vitrina',
      walker: 'Bailarina del Club',
      'shutter-east': 'Persiana Este',
      'neon-east': 'Neón Este',
      'window-east': 'Ventana Estudio'
    },
    links: {
      mix: 'MIX SHOP',
      lab: 'BEAT LAB',
      club: 'Harajuku CLUB'
    },
    routes: {
      shop: {
        name: 'Ruta Tienda',
        shortName: 'Tienda',
        place: 'Acera · MIX SHOP',
        targetsLabel: 'Persiana · Letrero Neón · Vitrina',
        rhythmStyle: 'Pulso cuatro por cuatro estable + melodía pop brillante',
        unlockLabel: 'Abrir MIX SHOP',
        flowSteps: ['Persiana', 'Letrero Neón', 'Abrir MIX SHOP', 'Vitrina']
      },
      club: {
        name: 'Ruta Club',
        shortName: 'Club',
        place: 'Calle · Harajuku CLUB',
        targetsLabel: 'Expendedora · Alcantarilla · Bailarina del Club',
        rhythmStyle: 'Acentos a contratiempo + groove bailable',
        unlockLabel: 'Abrir Harajuku CLUB',
        flowSteps: ['Expendedora', 'Alcantarilla', 'Abrir Harajuku CLUB', 'Bailarina del Club']
      }
    }
  },
  2: {
    theme: 'Recorre los puestos abarrotados y abre uno de los mercados.',
    objective: 'Abre 1 mercado + restaura 4 objetivos en total',
    objects: {
      a: 'Persiana de Pines',
      b: 'Puesto Accesorios',
      c: 'Tambor de Cuentas',
      d: 'Altavoz de Lazos',
      e: 'Caja Musical',
      f: 'Voz del Puesto',
      g: 'Coro Decora',
      h: 'Luces Nocturnas'
    },
    links: {
      decora: 'Mercado Decora',
      night: 'Mercado Nocturno'
    },
    routes: {
      decora: {
        name: 'Ruta Decora',
        shortName: 'Decora',
        place: 'Puestos · Mercado Decora',
        targetsLabel: 'Persiana de Pines · Puesto Accesorios · Coro Decora · Tambor de Cuentas',
        rhythmStyle: 'Dobles golpes ágiles y capas vibrantes',
        unlockLabel: 'Abrir Mercado Decora (4 objetivos)',
        flowSteps: ['Persiana de Pines', 'Puesto Accesorios', 'Mercado Decora', '4 objetivos']
      },
      night: {
        name: 'Ruta Nocturna',
        shortName: 'Nocturna',
        place: 'Calle · Mercado Nocturno',
        targetsLabel: 'Altavoz de Lazos · Caja Musical · Luces Nocturnas · Voz del Puesto',
        rhythmStyle: 'Pop nocturno con groove y ráfagas brillantes',
        unlockLabel: 'Abrir Mercado Nocturno (4 objetivos)',
        flowSteps: ['Altavoz de Lazos', 'Caja Musical', 'Mercado Nocturno', '4 objetivos']
      }
    }
  },
  3: {
    theme: 'El bajo que elijas cambia qué escenario abre el mismo sinte.',
    objective: 'Abre Escenario Sugar o Escenario Soda y restaura su acto final',
    objects: {
      a: 'Sinte Caramelo',
      b: 'Bajo Gomita',
      c: 'Bajo Soda',
      d: 'Teclado Sugar',
      e: 'Coro Soda',
      f: 'Grito Crepería',
      g: 'Batería Dulce',
      h: 'Persiana Plaza'
    },
    links: {
      sugar: 'Escenario Sugar',
      soda: 'Escenario Soda'
    },
    routes: {
      sugar: {
        name: 'Ruta Sugar',
        shortName: 'Sugar',
        place: 'Acera · Escenario Sugar',
        targetsLabel: 'Sinte Caramelo · Bajo Gomita · Teclado Sugar',
        rhythmStyle: 'Ráfagas a alto BPM con silencios pop juguetones',
        unlockLabel: 'Abrir Escenario Sugar y Teclado',
        flowSteps: ['Sinte Caramelo', 'Bajo Gomita', 'Escenario Sugar', 'Teclado Sugar']
      },
      soda: {
        name: 'Ruta Soda',
        shortName: 'Soda',
        place: 'Calle · Escenario Soda',
        targetsLabel: 'Sinte Caramelo · Bajo Soda · Coro Soda',
        rhythmStyle: 'Bajo sincopado nítido + coro elevado',
        unlockLabel: 'Abrir Escenario Soda y Coro',
        flowSteps: ['Sinte Caramelo', 'Bajo Soda', 'Escenario Soda', 'Coro Soda']
      }
    }
  },
  4: {
    theme: 'Elige una recreativa y lleva su sonido al enlace exterior.',
    objective: 'Abre Sala PIXEL → Escenario Exterior, o Sala BOSS → Plaza Victoria',
    objects: {
      a: 'Ranura Monedas',
      b: 'Cabina PIXEL',
      c: 'Cabina BOSS',
      d: 'Mesa PIXEL',
      e: 'Grito BOSS',
      f: 'Cabina Ritmo',
      g: 'Marcador Hi-Score'
    },
    links: {
      pixel: 'Sala PIXEL',
      boss: 'Sala BOSS',
      'pixel-live': 'Escenario Exterior',
      'boss-live': 'Plaza Victoria'
    },
    routes: {
      pixel: {
        name: 'Ruta Sala PIXEL',
        shortName: 'Sala PIXEL',
        place: 'Sala PIXEL → Escenario Exterior',
        targetsLabel: 'Ranura Monedas · Cabina PIXEL · Mesa PIXEL · Cabina Ritmo',
        rhythmStyle: 'Arpegios clásicos de 8 bits y frases precisas',
        unlockLabel: 'Abrir Sala PIXEL → Escenario Exterior',
        flowSteps: ['Ranura Monedas', 'Cabina PIXEL', 'Sala PIXEL', 'Mesa PIXEL', 'Escenario Exterior']
      },
      boss: {
        name: 'Ruta Sala BOSS',
        shortName: 'Sala BOSS',
        place: 'Sala BOSS → Plaza Victoria',
        targetsLabel: 'Ranura Monedas · Cabina BOSS · Grito BOSS · Marcador Hi-Score',
        rhythmStyle: 'Ráfagas de jefe final y acentos exigentes',
        unlockLabel: 'Abrir Sala BOSS → Plaza Victoria',
        flowSteps: ['Ranura Monedas', 'Cabina BOSS', 'Sala BOSS', 'Grito BOSS', 'Plaza Victoria']
      }
    }
  },
  5: {
    theme: 'Mantén el bajo del café y elige batería, o cambia el bajo al lounge.',
    objective: 'Abre Pista de Baile, Tienda de Vinilos o Lounge y restaura su música',
    objects: {
      a: 'Batería Vintage',
      b: 'Bajo del Café',
      c: 'Batería Vinilo',
      d: 'Teclado Dance',
      e: 'Tocadiscos',
      f: 'Amp Vintage',
      g: 'Coro Lounge'
    },
    links: {
      dance: 'Pista de Baile',
      records: 'Tienda de Vinilos',
      lounge: 'Lounge'
    },
    routes: {
      dance: {
        name: 'Ruta Pista',
        shortName: 'Pista',
        place: 'Acera · Pista de Baile',
        targetsLabel: 'Batería Vintage · Bajo del Café · Teclado Dance',
        rhythmStyle: 'Groove disco clásico de cuatro por cuatro',
        unlockLabel: 'Abrir Pista de Baile',
        flowSteps: ['Batería Vintage', 'Bajo del Café', 'Pista de Baile', 'Teclado Dance']
      },
      records: {
        name: 'Ruta Vinilos',
        shortName: 'Vinilos',
        place: 'Calle · Tienda de Vinilos',
        targetsLabel: 'Batería Vinilo · Bajo del Café · Tocadiscos',
        rhythmStyle: 'Hi-hats a contratiempo y ritmos de scratch',
        unlockLabel: 'Abrir Tienda de Vinilos',
        flowSteps: ['Batería Vinilo', 'Bajo del Café', 'Tienda de Vinilos', 'Tocadiscos']
      },
      lounge: {
        name: 'Ruta Lounge',
        shortName: 'Lounge',
        place: 'Fondo · Lounge',
        targetsLabel: 'Batería Vinilo · Amp Vintage · Coro Lounge',
        rhythmStyle: 'Swing relajado y armonías cálidas',
        unlockLabel: 'Abrir Lounge',
        flowSteps: ['Batería Vinilo', 'Amp Vintage', 'Lounge', 'Coro Lounge']
      }
    }
  },
  6: {
    theme: 'Combina tres partes para encender el equipo y sumar al coro local.',
    objective: 'Abre Equipo Exterior y Plaza de Baile + restaura el Coro Local',
    objects: {
      a: 'Batería Exterior',
      b: 'Altavoz Graves',
      c: 'Teclado Funk',
      d: 'Altavoz Plaza',
      e: 'Coro Local',
      f: 'Pad de Baile',
      g: 'Luces Cabina DJ'
    },
    links: {
      sound: 'Equipo Exterior',
      dance: 'Plaza de Baile'
    },
    flowSteps: ['Equipo Exterior', 'Altavoz Plaza', 'Plaza de Baile', 'Coro Local']
  },
  7: {
    theme: 'Abre el Pasillo Mural o el atajo Bajo el Puente hacia la jam.',
    objective: 'Abre el Pasillo Mural o Bajo el Puente y restaura su acto final',
    objects: {
      a: 'Persiana Grafiti',
      b: 'Amp Mural',
      c: 'Latas de Spray',
      d: 'Teclado del Puente',
      e: 'Escenario Mural',
      f: 'MC del Puente',
      g: 'Luces del Puente'
    },
    links: {
      mural: 'Pasillo Mural',
      under: 'Bajo el Puente'
    },
    routes: {
      mural: {
        name: 'Ruta Mural',
        shortName: 'Mural',
        place: 'Pasillo Mural',
        targetsLabel: 'Persiana Grafiti · Amp Mural · Escenario Mural',
        rhythmStyle: 'Boom-bap profundo con silencios y graves pesados',
        unlockLabel: 'Abrir Pasillo Mural y Escenario Mural',
        flowSteps: ['Persiana Grafiti', 'Amp Mural', 'Pasillo Mural', 'Escenario Mural']
      },
      under: {
        name: 'Ruta Puente',
        shortName: 'Puente',
        place: 'Atajo · Bajo el Puente',
        targetsLabel: 'Latas de Spray · Teclado del Puente · MC del Puente',
        rhythmStyle: 'Síncopas de rap y golpes rápidos con rebote',
        unlockLabel: 'Abrir Bajo el Puente y MC del Puente',
        flowSteps: ['Latas de Spray', 'Teclado del Puente', 'Bajo el Puente', 'MC del Puente']
      }
    }
  },
  8: {
    theme: 'Une la rampa con la barandilla y el bajo para abrir el parque.',
    objective: 'Une Rampa Skate, Percusión Riel y Bajo Barandilla para restaurar PA Central',
    objects: {
      a: 'Rampa Skate',
      b: 'Sinte Escaleras',
      c: 'Teclado Bowl',
      d: 'Percusión Riel',
      e: 'Bajo Barandilla',
      f: 'PA Central',
      g: 'Luces de Línea'
    },
    links: {
      park: 'Parque Central'
    },
    flowSteps: ['Rampa Skate', 'Percusión Riel', 'Bajo Barandilla', 'Parque Central', 'PA Central']
  },
  9: {
    theme: 'Elige entre dos salas subterráneas según tu sonido y tempo.',
    objective: 'Restaura PA VENUE A o Voz VENUE B',
    objects: {
      a: 'Subwoofer A',
      b: 'Subwoofer B',
      c: 'Persiana Club',
      d: 'Teclado Garage',
      e: 'PA VENUE A',
      f: 'Voz VENUE B',
      g: 'Metal Subterráneo',
      h: 'Luces Soundcheck'
    },
    links: {
      'venue-a': 'VENUE A',
      'venue-b': 'VENUE B'
    },
    routes: {
      'venue-a': {
        name: 'Ruta VENUE A',
        shortName: 'VENUE A',
        place: 'Sala Subterránea · VENUE A',
        targetsLabel: 'Subwoofer A · Persiana Club · PA VENUE A',
        rhythmStyle: 'Subgraves 2-step profundos + groove sólido de PA',
        unlockLabel: 'Abrir VENUE A y restaurar PA VENUE A',
        flowSteps: ['Subwoofer A', 'Persiana Club', 'VENUE A', 'PA VENUE A']
      },
      'venue-b': {
        name: 'Ruta VENUE B',
        shortName: 'VENUE B',
        place: 'Sala Fondo · VENUE B',
        targetsLabel: 'Subwoofer B · Persiana Club · Teclado Garage · Voz VENUE B',
        rhythmStyle: 'Contratiempos UK Garage + cortes vocales rápidos',
        unlockLabel: 'Abrir VENUE B y restaurar Voz VENUE B',
        flowSteps: ['Subwoofer B', 'Persiana Club', 'Teclado Garage', 'VENUE B', 'Voz VENUE B']
      }
    }
  },
  10: {
    theme: 'Enciende el PA Sector Rosa y cambia al bajo cian para pasar la señal.',
    objective: 'Conecta PA Sector Rosa → PA Sector Cian y restaura la Armonía Azotea',
    objects: {
      a: 'Neón Rosa',
      b: 'Control Luces',
      c: 'Neón Cian',
      d: 'Beat Nocturno',
      e: 'PA Sector Rosa',
      f: 'PA Sector Cian',
      g: 'Armonía Azotea'
    },
    links: {
      pink: 'Sector Rosa',
      cyan: 'Sector Cian',
      roof: 'Azotea'
    },
    flowSteps: ['Sector Rosa', 'PA Sector Rosa', 'Sector Cian', 'PA Sector Cian', 'Azotea']
  },
  11: {
    theme: 'Sostén la energía del Oeste mientras enlazas los anuncios y el Amp Este.',
    objective: 'Abre Sector Oeste y Enlace Urbano, y restaura Torre Señal Oeste y Torre Este',
    objects: {
      a: 'Energía Oeste',
      b: 'Valla Digital',
      c: 'Torre Señal Oeste',
      d: 'Energía Este',
      e: 'Amp Este',
      f: 'Torre Este',
      g: 'Luces Urbanas'
    },
    links: {
      west: 'Sector Oeste',
      east: 'Enlace Urbano'
    },
    flowSteps: ['Sector Oeste', 'Torre Señal Oeste', 'Amp Este', 'Enlace Urbano', 'Torre Este']
  },
  12: {
    theme: 'Releva Harajuku, Retro, Underground y Neon cambiando el bajo para unir todo.',
    objective: 'Abre Puerta Harajuku, Puerta Subterránea y Escenario Final, y restaura Voz del Festival',
    objects: {
      a: 'Persiana Harajuku',
      b: 'Neón Harajuku',
      c: 'Cabina Retro',
      d: 'Riel Subterráneo',
      e: 'PA Subterráneo',
      f: 'Bajo Futuro',
      g: 'Señal Neón',
      h: 'Voz del Festival',
      i: 'Coro del Festival'
    },
    links: {
      fashion: 'Puerta Harajuku',
      street: 'Puerta Subterránea',
      final: 'Escenario Final'
    },
    flowSteps: ['Puerta Harajuku', 'Cabina Retro', 'Puerta Subterránea', 'Escenario Final', 'Voz del Festival']
  }
};

// ============================================================================
// 5. STORY, CHARACTERS & DIALOGUE TRANSLATIONS (story.js)
// ============================================================================
export const STORY_ES = {
  characters: {
    rizu: {
      name: 'Riz Otoha',
      shortName: 'Riz',
      role: 'Protagonista / Música callejera'
    },
    mil: {
      name: 'MIL',
      shortName: 'MIL',
      role: 'Bailarina libre de Harajuku CLUB'
    },
    candy: {
      name: 'CANDY',
      shortName: 'CANDY',
      role: 'Animadora del mercado'
    },
    popDrops: {
      name: 'POP DROPS',
      shortName: 'POP DROPS',
      role: 'Trío coral de Harajuku'
    },
    pico: {
      name: 'PICO',
      shortName: 'PICO',
      role: 'Habitual del arcade'
    },
    velvetSisters: {
      name: 'VELVET SISTERS',
      shortName: 'VELVET SISTERS',
      role: 'Coro del distrito Retro'
    },
    mcRay: {
      name: 'MC RAY',
      shortName: 'MC RAY',
      role: 'MC callejero underground'
    },
    nova: {
      name: 'NOVA',
      shortName: 'NOVA',
      role: 'Vocalista del festival'
    }
  },

  chapters: [
    {
      numeral: 'CAPÍTULO 01',
      title: '"MY FIRST JAM"',
      sub: 'ÁREA 01 — HARAJUKU POP · El primer beat',
      body: 'Riz empieza en su propio terreno en Harajuku, buscando cómo devolverle la música a la ciudad.'
    },
    {
      numeral: 'CAPÍTULO 02',
      title: '"OLD SOUNDS, NEW BEATS"',
      sub: 'ÁREA 02 — RETRO CULTURE · Ecos de música',
      body: 'En las calles del atardecer, los pitidos arcade, el vinilo y el groove disco aún guardan sonidos de otra época.'
    },
    {
      numeral: 'CAPÍTULO 03',
      title: '"NO RULES, JUST BEATS"',
      sub: 'ÁREA 03 — UNDERGROUND · Tu propio ritmo',
      body: 'Murales, pistas de skate y clubes subterráneos. Aquí la música vive libre, sin moldes ajenos.'
    },
    {
      numeral: 'CAPÍTULO 04',
      title: '"CONNECT THE NIGHT"',
      sub: 'ÁREA 04 — NEON FUTURE · Luces que conectan',
      body: 'En el distrito Neón está la señal que une a los cuatro distritos rumbo al FINAL FESTIVAL.'
    }
  ],

  finalChapterCard: {
    numeral: 'CAPÍTULO FINAL',
    title: '"OUR BEAT"',
    sub: 'STAGE 12 — FINAL FESTIVAL · UNITY ANTHEM',
    body: 'El pop de Harajuku. El groove eterno de Retro. El pulso libre del Underground. El brillo de Neon. Los cuatro distritos están listos para una última jam.'
  },

  areaComplete: {
    0: {
      kicker: 'ÁREA 01 COMPLETA',
      title: 'HARAJUKU POP — RESONANCE RESTAURADA',
      body: 'Los beats de Harajuku vuelven a enlazarse. Siguiente parada: las calles del atardecer donde duermen los sonidos clásicos.'
    },
    1: {
      kicker: 'ÁREA 02 COMPLETA',
      title: 'RETRO CULTURE — RESONANCE RESTAURADA',
      body: 'Los sonidos de distintas épocas han vuelto a unirse. Ahora toca la noche donde mandan los ritmos sin reglas.'
    },
    2: {
      kicker: 'ÁREA 03 COMPLETA',
      title: 'UNDERGROUND — RESONANCE RESTAURADA',
      body: 'El pulso libre vuelve a mover la ciudad. Solo queda un distrito: las calles encendidas de Neon.'
    }
  },

  prologue: [
    {
      kicker: 'PRÓLOGO — 01',
      title: 'MY BEAT',
      body: 'Una vez al año, los cuatro distritos de Beat Yokocho se unen a través de la música. Toda la ciudad se prepara para el festival de esta noche, y Riz Otoha muere de ganas de estrenar el beat que ha estado armando.'
    },
    {
      kicker: 'PRÓLOGO — MY BEAT',
      text: '«Listo. El beat de hoy suena bastante bien. Ojalá todos presten atención de verdad.»'
    },
    {
      kicker: 'PRÓLOGO — 02',
      title: 'SILENT FADE',
      body: 'Empieza el ensayo general. La música llega desde los cuatro distritos, pero los sonidos chocan sin encajar. De golpe, la resonancia de la ciudad se quiebra: los neones se apagan y las calles pierden su color.'
    },
    {
      kicker: 'SILENT FADE',
      text: '«…¿Eh? Espera. ¿Qué pasó?»'
    },
    {
      kicker: 'SILENT FADE',
      text: 'La música de la ciudad se ha apagado. Si sigue así, el festival de esta noche no podrá celebrarse.'
    },
    {
      kicker: 'SILENT FADE',
      text: '«Hice este tema para hoy. Ni hablar de que termine así.»'
    },
    {
      kicker: 'EL SONIDO QUE QUEDÓ',
      text: 'Al caminar por la calle sin color, Riz distingue un leve ritmo que todavía late en el silencio.'
    },
    {
      kicker: 'EL SONIDO QUE QUEDÓ',
      text: '«…Espera. Ese sonido… una vez más.»'
    },
    {
      kicker: 'EL SONIDO QUE QUEDÓ',
      text: 'Persianas, máquinas expendedoras, letreros de neón. Las calles aún guardan pequeños fragmentos de su propio ritmo.'
    },
    {
      kicker: 'EL SONIDO QUE QUEDÓ',
      text: '«Ajá. Así que no desapareció del todo.»'
    },
    {
      kicker: 'EL SONIDO QUE QUEDÓ',
      text: 'Riz decide superponer su propio beat encima.'
    },
    {
      kicker: 'EL SONIDO QUE QUEDÓ',
      text: '«A ver si funciona. ¿Quieres oír mi beat?»'
    },
    {
      kicker: 'MISIÓN',
      title: 'Toca los sonidos de la calle y devuelve el color.',
      body: 'Primera parada: "FASHION STREET", en Harajuku. Superpón tu beat y despierta la resonancia de la ciudad.',
      ctaLabel: 'Escenarios ▶'
    }
  ],

  finalUnlock: [
    {
      kicker: 'ESCENARIO FINAL DESBLOQUEADO',
      text: 'Al recorrer los cuatro distritos, Riz ha despertado uno a uno los sonidos de la ciudad. Todo está listo para el FINAL FESTIVAL.'
    },
    {
      kicker: 'ESCENARIO FINAL DESBLOQUEADO',
      text: '«En aquel ensayo, seguro que cada quien solo pensaba en lucir su propio sonido. …Vale, yo también fui culpable.»'
    },
    {
      kicker: 'ESCENARIO FINAL DESBLOQUEADO',
      text: '«Esta vez vamos a escucharnos de verdad. Justo porque cada sonido es distinto, vale la pena tocarlo juntos.»'
    },
    {
      kicker: 'ESCENARIO FINAL DESBLOQUEADO',
      text: '«Bueno. ¿Listos para la última sesión?»'
    },
    {
      kicker: 'LA ÚLTIMA SESIÓN',
      title: 'Un último tema. Conecta los beats de los cuatro distritos.',
      body: 'STAGE 12 — FINAL FESTIVAL ya está disponible.'
    }
  ],

  epilogue: [
    {
      kicker: 'EPÍLOGO',
      title: 'NEXT BEAT',
      body: 'Noche de festival. La música vuelve a correr por las calles. Harajuku, Retro, Underground y Neon conservan su sonido y color, conectados una vez más.'
    },
    {
      kicker: 'EPÍLOGO — NEXT BEAT',
      text: '«El tema de esta noche no se parece en nada al que planeé al principio.»'
    },
    {
      kicker: 'EPÍLOGO — NEXT BEAT',
      text: '«…Pero creo que esta versión me gusta más.»'
    },
    {
      kicker: 'EPÍLOGO — NEXT BEAT',
      text: 'La canción que pensaba hacer sola se había convertido, sin darse cuenta, en música tocada junto a toda la ciudad.'
    },
    {
      kicker: 'EPÍLOGO — NEXT BEAT',
      text: '«¿Qué clase de sonido debería mezclar la próxima vez?»'
    },
    {
      kicker: 'EPÍLOGO — NEXT BEAT',
      text: 'Desde algún rincón de la calle llega un ritmo completamente nuevo.'
    },
    {
      kicker: 'EPÍLOGO — NEXT BEAT',
      text: '«…¿Mmm? Espera. Ese sonido…»'
    },
    {
      kicker: 'EPÍLOGO — NEXT BEAT',
      text: '«Nada mal.»',
      ctaLabel: 'Al final ✦'
    }
  ],

  interactions: {
    mil: {
      title: 'Charla de sesión: MIL',
      stageHint: 'STAGE 01 — Ruta Club',
      lines: [
        '«Ese beat da unas ganas tremendas de bailar.»',
        '«¿Verdad? ¿Metes tu sonido en la mezcla también?»'
      ]
    },
    candy: {
      title: 'Charla de sesión: CANDY',
      stageHint: 'STAGE 02 / 03 — Mercado y Crepería',
      lines: [
        '«¡Pasen, pasen! …Espera, ¿ESO también sirve para hacer música?»',
        '«Claro que sí. Repítemelo una vez más.»'
      ]
    },
    popDrops: {
      title: 'Charla de sesión: POP DROPS',
      stageHint: 'STAGE 02 / 03 — Coro de Harajuku',
      lines: [
        '«¡A la una, a las dos… cuéntanos también!»',
        '«Vaya precisión. Entonces yo tampoco me guardo nada.»'
      ]
    },
    pico: {
      title: 'Charla de sesión: PICO',
      stageHint: 'STAGE 04 — Ruta Sala BOSS',
      lines: [
        '«Podría escuchar estos pitidos de arcade todo el día.»',
        '«Igual yo. Lo metes en bucle y ya tienes groove.»'
      ]
    },
    velvetSisters: {
      title: 'Charla de sesión: VELVET SISTERS',
      stageHint: 'STAGE 05 / 06 — Coro Retro',
      lines: [
        '«No escuches solo tu propio sonido: escucha también el que suena a tu lado.»',
        '«¿El sonido de al lado…? De acuerdo. Lo intentaré.»'
      ]
    },
    mcRay: {
      title: 'Charla de sesión: MC RAY',
      stageHint: 'STAGE 07 / 09 — Underground',
      lines: [
        '«Tienes buen sonido. Lánzame tu propio beat sin miedo.»',
        '«Lo mismo digo. Tocar sobre seguro aburre rápido.»'
      ]
    },
    nova: {
      title: 'Charla de sesión: NOVA',
      stageHint: 'STAGE 12 — FINAL FESTIVAL',
      lines: [
        '«Buen beat. ¿Me dejas entrar?»',
        '«Por supuesto. Te estaba esperando.»'
      ]
    }
  },

  stages: {
    1: {
      pre: ['«Ver Harajuku tan apagado se siente rarísimo. Bueno, mientras queden sonidos, puedo trabajar con esto.»'],
      clear: ['«Así que la música no desapareció: solo dejó de conectarse. Perfecto. La volveré a enlazar yo misma.»']
    },
    2: {
      pre: ['«Cuentas, luces de neón, cajas musicales… sigue siendo un caos total aquí fuera. Aunque no me molesta.»'],
      clear: ['«Tantos sonidos distintos encajando en un solo tema… Oye, esto me gusta.»']
    },
    3: {
      pre: ['«Dulce, llamativo y un poco ruidoso de más. Harajuku puro. Vamos a subirlo al máximo.»'],
      clear: [
        'Los sonidos de Harajuku entran en resonancia y el color inunda la calle. Sin embargo, la señal hacia los demás distritos sigue cortada.',
        '«Genial, Harajuku está de vuelta. El problema es que no hay festival con un solo distrito.»',
        '«Toca salir a recoger el resto de los sonidos de la ciudad.»'
      ]
    },
    4: {
      pre: ['«¿Por qué enganchan tanto los pitidos de 8 bits? Dan ganas de samplear todo el arcade.»'],
      clear: ['«No sabía que los sonidos retro pegaran tan fuerte. Igual tomo prestado algo para mis temas.»']
    },
    5: {
      pre: ['«¿Disco? No suele estar en mi playlist… Bueno, primero escucho y luego opino.»'],
      clear: ['«…Espera un segundo. Este groove se siente increíble. Puede que haya subestimado los clásicos.»']
    },
    6: {
      pre: ['«A este ritmo, mi beat puede encender toda la plaza. Intenten seguirme el paso.»'],
      clear: [
        'Los instrumentos de la calle y el coro local se funden en una armonía que Riz jamás habría creado sola.',
        '«…Espera. Solo con mi sonido nunca habría salido así.»',
        '«Ya veo. No necesito controlar cada nota para que algo suene genial.»'
      ]
    },
    7: {
      pre: ['«Vale, este callejón ya me cae bien. Aquí nadie intenta encajar a la fuerza.»'],
      clear: ['«Tocar siempre el mismo beat cansa rápido. Este filo sí me convence.»']
    },
    8: {
      pre: ['«Qué brutal suena ese riel. Ni siquiera es un instrumento, ¿cómo golpea tan limpio?»'],
      clear: ['«Hasta un skatepark se vuelve una pista. ¿Hay algo en esta ciudad que NO sea un instrumento?»']
    },
    9: {
      pre: ['«Uf, qué pesados esos subgraves. Los pies ya se me van solos. Vamos allá.»'],
      clear: [
        '«Harajuku, Retro y aquí abajo son mundos distintos. Y justo eso es lo mejor.»',
        '«En lugar de forzar todo a mi beat, puedo montarme en el de los demás. …Es mucho más divertido.»'
      ]
    },
    10: {
      pre: ['«¿Una calle neón sin neón? Ni hablar. ¿Listos para volver a encender la noche?»'],
      clear: ['«Ahí está ese brillo. Las calles nocturnas tienen que sonar así de fuerte.»']
    },
    11: {
      pre: ['«El sonido sale, pero no cruza al otro lado… Seguro el ensayo falló por lo mismo.»'],
      clear: ['«Subir el volumen no bastaba. Hay que escuchar de verdad al otro lado para conectar.»']
    },
    12: {
      pre: [
        '«La verdad, estoy un poco nerviosa. Juntar tantos sonidos a la vez no es poca cosa.»',
        '«…Bueno, tampoco lo voy a hacer sola.»',
        '«¡Vamos a hacer sonar toda la ciudad!»'
      ],
      clear: [
        'Al resonar la última nota, los cuatro distritos encajan en armonía. La música rota vuelve a unirse y el color inunda todo Beat Yokocho.'
      ]
    }
  },

  rizuGeneric: {
    hit: ['¡Bien!', 'Me encanta ese sonido.', '¡Así mismo!'],
    streak: ['Ahora sí entré en ritmo.', '¡Sí, siente ese groove!'],
    restore: ['Bienvenido de vuelta, sonido.', 'Bien, ya conectamos.'],
    retry: 'Una vez más. Lo haré sonar aún mejor.',
    replay: 'Misma calle no significa mismo tema. A ver cómo pega esta vez.'
  },

  inPlayCues: {
    s01FirstRestore: '¡¿Eh, también volvió el color?! …Oye, eso sí está genial.',
    s01FirstLink: 'Al sumar los sonidos se abrió el siguiente punto. ¿Así funciona esto?',
    s12FinalOpen: 'El Escenario Final está abierto. Empieza la sesión que une los cuatro distritos.',
    s12NovaJoin1: 'Buen beat. ¿Me dejas entrar?',
    s12NovaJoin2: 'Por supuesto. Te estaba esperando.',
    s12FinalJam: '¡ESTO sí es nuestro beat!'
  },

  resultQuotes: {
    fail12: '«Aún faltaron sonidos por llegar… No pasa nada. Una vez más, conectémoslos de verdad.»',
    failLink: '«Faltó algún sonido o no encajó el enlace. En la próxima lo conecto.»',
    failGeneral: '«Mmm, todavía no terminó de cuajar. Una vez más.»',
    clearFallback: '«Bien, ya conectamos.»',
    novaClear: '«Buen beat. ¿Me dejas entrar?»'
  },

  archive: {
    prologueTitle: 'Prólogo: "MY BEAT / SILENT FADE"',
    prologueSub: 'Donde empieza la historia',
    finalUnlockTitle: 'ESCENARIO FINAL DESBLOQUEADO',
    finalUnlockSub: 'Rumbo a la última sesión de los cuatro distritos',
    epilogueTitle: 'Final: "NEXT BEAT"',
    epilogueSub: 'FINAL FESTIVAL COMPLETADO'
  }
};
