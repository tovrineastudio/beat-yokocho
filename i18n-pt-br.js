// ビート横丁 — BEAT YOKOCHO Brazilian Portuguese (pt-BR) Localization Pack
// Traduzido a partir do original em japonês com português brasileiro natural,
// preservando a cultura urbana japonesa, a personalidade de cada personagem e os termos de jogo de ritmo.

export const UI_TEXT_PT_BR = {
  // Document meta
  docTitle: 'BEAT YOKOCHO | Tovrinea Studio',
  docDescription: 'Toque a cidade. Traga as cores de volta. Ação rítmica urbana em 4 distritos pela Tovrinea Studio.',
  appTitleShort: 'BEAT YOKOCHO',
  canvasAria: 'Palco de performance rítmica nas ruas',

  // Topbar
  districtTitle: 'BEAT YOKOCHO',
  auditionBtn: '♪ LAB',
  auditionTitle: 'Laboratório de audição e partituras (?test=1)',
  calibBtn: '⚙ AJUSTES',
  calibTitle: 'Offset de tempo, volume e idioma',
  guideOn: '✦ GUIA',
  guideOff: 'GUIA OFF',
  guideTitle: 'Alternar guia visual',
  pauseAria: 'Pausar',
  pauseTitle: 'Pausar (ESC)',
  muteTitle: 'Alternar som',
  fullscreenTitle: 'Alternar tela cheia',
  fullscreenEnterTitle: 'Ativar tela cheia',
  fullscreenExitTitle: 'Sair da tela cheia',
  langSwitchAria: 'Seletor de idioma',
  langLabelJa: '日本語',
  langLabelEn: 'EN',
  langLabelEs: 'ES',
  langLabelPtBr: 'PT-BR',
  langLabelZhTw: '繁體中文',
  langLabelKoKr: '한국어',

  // Title screen
  titleAria: 'Tela de título',
  titleEdition: 'ビート横丁 <b>—</b> BEAT YOKOCHO',
  titleHeadingHtml: 'BEAT<br><em>YOKOCHO</em><span class="star">✦</span>',
  titleTagline: 'Toque a cidade. Traga as cores de volta.',
  titleCopyHtml: 'A música parou e a cidade perdeu as cores.<br>Toque 12 faixas originais, conecte 4 distritos e traga de volta o FINAL FESTIVAL.',
  titlePlayHtml: 'JOGAR <span>✦</span>',
  titlePrologue: 'PRÓLOGO',
  titleEnding: 'FINAL',
  titleInstall: 'Instalar App',
  titleInstallTitle: 'Adicionar BEAT YOKOCHO à tela inicial ou ao PC',
  controlsHeading: 'CONTROLES',
  ctrlArrows: 'Toque os instrumentos com as setas',
  ctrlSpace: 'Acentos no tempo forte e viradas',
  ctrlCalibKey: '⚙ AJUSTES',
  ctrlCalib: 'Offset de tempo/visual, volume e idioma',
  ctrlTouch: 'No celular, toque nos 5 botões abaixo',

  // Stage Select
  selectAria: 'Seleção de fases',
  selectTitle: 'SELEÇÃO DE FASES',
  areaNavAria: 'Distritos',
  stageListAria: 'Lista de fases',
  backTitle: '◀ TÍTULO',
  storyReplayBtn: 'HISTÓRIA',
  playStageHtml: 'JOGAR <span>✦</span>',
  playStageRouteHtml: 'ESCOLHER ROTA <span>✦</span>',
  stageLocked: 'BLOQUEADO',
  stageClearedCount: 'CLEAR {cleared} / 12',
  stageLegacyRank: ' · LEGACY {rank}',
  stageChapterFinal: 'CAPÍTULO FINAL — "OUR BEAT"',
  stageMetaLine: 'STAGE {num} · {genre} · {bpm} BPM · {duration} ({bars} comp.)',
  stageGoalPrefix: 'META: {objective}',
  stageBestCurrent: 'Ver.4.0 Recorde {score} · RANK {rank}{acc}{legacy}',
  stageBestAccPart: ' · Precisão {acc}%',
  stageBestLegacyPart: ' (Legacy: {rank})',
  stageBestLegacyOnly: 'Ver.4.0 Sem registro · Legacy {score} · RANK {rank}',
  stageBestEmpty: 'Recorde — · Melhor Rank —',
  stageRoutesPrefix: 'ROTAS: {summary}',
  routeUnplayedShort: '—',

  // Route Select
  routeSelectAria: 'Seleção de rota',
  routeHeadingHtml: 'ESCOLHA SUA ROTA <span>✦</span>',
  routeSub: 'Cada rota muda os instrumentos, a partitura e o arranjo musical (faixa completa).',
  routeListAria: 'Lista de rotas',
  routeKeyHint: 'Escolha com ← → · Inicie com o botão, SPACE ou Enter',
  routeConfirmDefaultHtml: 'INICIAR ESTA ROTA <span>✦</span>',
  routeConfirmNamedHtml: 'INICIAR "{name}" <span>✦</span>',
  routeStatusUnplayed: 'NOVO',
  routeMetaTargets: 'Alvos',
  routeMetaParts: 'Partes',
  routeMetaRhythm: 'Ritmo',

  // HUD & Gameplay
  hudAria: 'Status da apresentação',
  hudLogoHtml: 'BEAT <em>YOKOCHO</em>',
  waveDockAria: 'Barra de comandos rítmicos',
  orbLeftAria: 'Seta esquerda',
  orbDownAria: 'Seta para baixo',
  orbSpaceAria: 'Barra de espaço',
  orbUpAria: 'Seta para cima',
  orbRightAria: 'Seta direita',
  skipFinale: 'PULAR ▶',
  devOverlayAria: 'Lab de sincronização',
  devModesAria: 'Modo de reprodução',
  devManual: 'Manual',
  devAuto: 'Auto-Play',
  devBacking: 'Só base',
  devMutePlayer: 'Mudo (jog.)',
  devMetro: 'Metrônomo',
  nowTargetPlaying: 'TOCANDO',
  nowTargetUpcoming: 'A SEGUIR',
  nowTargetMoving: 'INDO',
  nowTargetDash: 'CORRENDO PRO PRÓXIMO',
  nowTargetFinish: 'FINALIZANDO',
  nowTargetRestored: 'RESTAURADO ✓',
  nowTargetPhrase: 'Frase {hits}/{total} ({pct}%)',
  nowTargetPass: 'RESTAURADO ✓',
  nowTargetNeedPct: 'Meta {reqPct}%+',
  linkOpenedNotice: '✦ MUSIC LINK! {names} liberado',
  objectRestoredDetail: '{label} restaurado!',
  objectMissedNotice: '"{label}" não restaurado (Acertos {pct}% / Meta {reqPct}%)',
  finalJamBanner12: '✦ FINAL JAM — OS 4 DISTRITOS EM UM SÓ SOM! ✦',
  finalJamBannerDefault: '✦ FINAL JAM — TODAS AS PARTES NO CLÍMAX! ✦',
  outroBanner: '✦ OUTRO — GRAN FINALE!',
  goalProgressFinalJam: '✦ FINAL JAM — A CIDADE INTEIRA TOCA JUNTA! ✦',
  goalProgressOutro: '✦ OUTRO — FINALIZANDO!',
  goalProgressMinRestored: 'Restaurados {current}/{target}',
  tutIntro: 'Sinta o beat e se prepare! As notas já vão chegar.',
  tutStage0: 'Aperte quando a seta alinhar no aro à esquerda! O instrumento toca na hora.',
  tutStage1: 'Mandou bem! Faça 50%+ de acertos na frase pra devolver a cor!',
  tutStage2: '✦ Restaurado! Cada instrumento recuperado continua tocando na banda.',
  finaleBannerGrand: '✦ ALL 4 DISTRICTS UNITED — FINAL FESTIVAL ✦',
  finaleBannerRoute: '✦ {route} COMPLETE — FULL MIX LIVE ✦',
  finaleBannerClear: '✦ STAGE CLEAR — FULL MIX LIVE ✦',

  // Pause
  pauseScreenAria: 'Menu de pausa',
  pauseResumeHtml: 'CONTINUAR <span>▶</span>',
  pauseCalib: '⚙ Ajustes',
  pauseRetry: 'Tentar de novo',
  pauseMap: 'Seleção de fases',

  // Results
  resultsAria: 'Resultados',
  resultRouteSelected: 'Rota: {route} (Rank {rank})',
  resultGenreRank: '{genre} (Rank {rank})',
  timingEarly: 'Tendência: adiantado ({ms}ms) — tente ajuste − em ⚙ AJUSTES',
  timingLate: 'Tendência: atrasado (+{ms}ms) — tente ajuste + em ⚙ AJUSTES',
  timingStable: 'Tendência: estável ({ms}ms)',
  statAccuracy: 'Precisão (Accuracy)  {val}%',
  statHitRate: 'Taxa de acerto  {val}%',
  statMaxCombo: 'Combo máx.  {val}',
  statFinalJamAcc: 'Precisão FINAL JAM  {val}%',
  statTotalNotes: 'Total de notas  {val}',
  statRestored: 'Restaurados  {cur} / {total}',
  statLinks: 'Links abertos  {cur} / {total}',
  statAutoPlayNote: '* Auto-Play ativo: esta tentativa não conta no recorde oficial.',
  alreadyDonePrefix: 'Concluído: {items}',
  alreadyDoneJoiner: ' · ',
  resultUnlockedArea: 'Liberado: {names}',
  resultGoalCleared: 'Meta cumprida: {objective}',
  resultClearCondition: 'Condição: {objective}',
  resultRetry: 'Tentar de novo',
  resultTryRoute: 'Outra rota',
  resultTryOtherRoute: 'Rota: {name}',
  resultStageSelect: 'Fases',
  resultNextStageDefault: 'Próxima fase',
  resultEndingBtn: 'VER FINAL ✦',
  resultNextUncleared: 'Pendente: STAGE {num} {name}',
  resultNextNamed: 'Próxima: {name}',

  // Ending
  endingAria: 'Tela final',
  endingSummaryHtml: 'Harajuku, Retrô, Underground e Neon.<br>Cada distrito manteve seu som e suas cores — e voltou a se conectar.',
  endingProgress: 'FASES RESTAURADAS: {count} / 12',
  endingReplayBtn: 'Rever epílogo',
  endingTitleBtn: 'Título',
  endingMapHtml: 'Seleção de fases <span>✦</span>',

  // Story Overlay & Archive
  storyOverlayAria: 'Cena de história',
  storySkip: 'Pular ⏭',
  storyCardHint: 'Clique · SPACE · Enter para avançar',
  storyDialogueHint: 'Clique / SPACE: avançar · ESC: pular',
  storyNextHtml: 'Próximo <span>▶</span>',
  storyContinueHtml: 'Continuar <span>✦</span>',
  storyPlayStartHtml: 'TOCAR AGORA ▶',
  storyBackTitleHtml: 'Voltar ao título <span>✦</span>',
  storyBackArchiveHtml: 'Voltar à história <span>✦</span>',
  storyArchiveAria: 'Arquivo de história',
  storyArchiveTitle: 'HISTÓRIA E CENAS',
  storyArchiveClose: 'Fechar ✕',
  storyArchiveLead: 'Reveja a abertura, os capítulos, as conversas com personagens e o final quando quiser.',
  storyArchiveLocked: '??? (Desbloqueia ao avançar)',

  // Calibration & Settings Modal
  calibModalAria: 'Ajustes de tempo, som e idioma',
  calibModalKicker: 'AJUSTES — TEMPO, ÁUDIO E IDIOMA',
  calibModalTitle: 'Ajustes (Tempo, Som e Idioma)',
  calibClose: 'Fechar ✕',
  calibTimingTitle: 'Offset de tempo',
  calibJudgeLabel: 'Offset de julgamento',
  calibJudgeHint: '+ : compensa toques atrasados (muito LATE) · − : compensa toques adiantados (muito EARLY)',
  calibVisualLabel: 'Offset visual',
  calibVisualHint: '+ : notas chegam antes ao aro · − : notas chegam depois (corrige atraso de áudio)',
  calibTapStart: 'Iniciar teste (Metrônomo)',
  calibTapStop: 'Parar metrônomo',
  calibTapPad: 'Toque no beat / SPACE',
  calibTapIdle: 'Toque de 8 a 16 vezes no clique de 120 BPM para calcular seu offset ideal pela mediana.',
  calibTapRunning: 'Metrônomo 120 BPM ativo… toque (ou aperte SPACE) de 8 a 16 vezes no tempo!',
  calibTapMore: '{count} toques… faça mais {remain} toque(s)',
  calibTrendEarly: 'Adiantado (EARLY)',
  calibTrendLate: 'Atrasado (LATE)',
  calibTrendSync: 'No tempo certo',
  calibTapResult: '{count} toques · Mediana {median}ms ({trend}) → Sugestão: {suggest}ms',
  calibApplySuggest: 'Aplicar sugestão',
  calibReset: 'Zerar (0ms)',
  calibVolumeTitle: 'Mixagem de som',
  calibVolMaster: 'Volume geral',
  calibVolBgm: 'Base / Banda (BGM)',
  calibVolPlayer: 'Som do jogador',
  calibVolSfx: 'Efeitos / Clique (SFX)',
  calibLatencyInfo: 'Compensação automática de latência de áudio: {ms} ms',
  calibLangTitle: '表示言語 / LANGUAGE / IDIOMA',
  calibLangHint: 'Alterne na hora entre 日本語, English, Español, PT-BR, 繁體中文 e 한국어. Sua escolha fica salva.',
  calibPwaTitle: 'App, offline e atualizações',
  calibPwaChecking: 'Verificando modo offline...',
  calibPwaInstall: '⬇ Instalar como App',
  calibPwaCheckUpdate: '↻ Buscar atualização',
  calibSaveTitle: 'Backup dos dados salvos',
  calibSaveAuto: 'Salvamento automático ativo',
  calibSaveExport: 'Exportar (JSON)',
  calibSaveImport: 'Importar',
  calibSaveHint: 'Seu progresso continua salvo nas atualizações. Use o backup para transferir entre Safari e o App no iPhone.',

  // Audition Lab (?test=1)
  audModalAria: 'Lab de audição e arranjos',
  audClose: 'Fechar ✕',
  audStageLabel: 'Fase',
  audRouteLabel: 'Rota',
  audMixLabel: 'Mix',
  audMixFull: 'Mix completa',
  audMixBacking: 'Só base',
  audMixPlayer: 'Só jogador',
  audStandardRoute: 'Rota padrão',
  audMetaHtml: '<span>{genre}</span><span>{bpm} BPM</span><span>{key}</span><span>{bars} comp. / {duration}</span><span>{notes} NOTES ({nps}/s)</span>',
  audPlay: '▶ Tocar',
  audPause: '⏸ Pausar',
  audStop: '■ Parar',
  audSectionJump: 'Ir para seção',
  audMixerLabel: 'Mixer SOLO / MUTE (8 partes)',
  audResetMixer: 'Resetar',

  // PWA & System notices
  pwaModalAria: 'Guia de instalação do app',
  pwaModalEdition: 'INSTALAR BEAT YOKOCHO',
  pwaModalTitleDefault: 'Adicionar à tela inicial como App',
  pwaModalTitleIos: 'Adicionar à tela inicial (iPhone / iPad)',
  pwaModalTitleOther: 'Como instalar como App',
  pwaModalClose: 'Fechar ✕',
  pwaModalNote: '* Você também pode jogar normalmente direto no navegador sem instalar.',
  pwaIosStep1: 'Toque no botão "Compartilhar" (quadrado com seta pra cima) na barra do Safari.',
  pwaIosStep2: 'Role o menu para baixo e toque em "Adicionar à Tela de Início".',
  pwaIosStep3: 'Toque em "Adicionar" no topo direito para criar o ícone do BEAT YOKOCHO e jogar em tela cheia horizontal sem barra de endereço.',
  pwaOtherStep1: 'Toque no ícone de instalação na barra de endereço ou abra o menu do navegador (⋮ / ⋯).',
  pwaOtherStep2: 'Selecione "Instalar aplicativo" ou "Adicionar à tela inicial" para concluir.',
  pwaOtherStep3: 'Mesmo em navegadores sem suporte à instalação, o jogo funciona perfeitamente direto na página.',
  pwaOfflineActive: 'Modo offline ativo',
  pwaOfflineReady: 'Pronto offline ({cached}/{total})',
  pwaOfflineCaching: 'Baixando cache offline {pct}%',
  pwaOfflineOnline: 'Online (aguardando cache automático)',
  pwaInstalledNotice: 'BEAT YOKOCHO instalado como App ✦',
  pwaUpdateReady: '✦ Nova versão disponível',
  pwaUpdateApplying: 'Aplicando atualização...',
  pwaUpdateNow: 'Atualizar agora',
  pwaUpdateLater: 'Depois',
  pwaUpdateOffline: 'Sem conexão para checar atualizações',
  pwaUpdateChecking: 'Verificando atualizações...',
  pwaUpdateFound: 'Nova versão encontrada!',
  pwaUpdateLatest: 'Você já está na versão mais recente ✓',
  pwaOfflineBadge: 'Modo offline (jogando via cache)',
  saveExportDone: 'Backup exportado (JSON salvo)',
  saveExportFail: 'Erro ao exportar backup',
  saveImportInvalid: 'Arquivo de backup inválido',
  saveImportDone: 'Dados restaurados com sucesso ✓',
  saveImportFail: 'Erro ao importar backup',
  fsStandaloneNotice: 'Já está rodando em tela cheia pelo App da tela inicial',
  fsIosGuideNotice: 'No iPhone, use "Compartilhar → Adicionar à Tela de Início" para tela cheia (também funciona normal no navegador)',
  fsUnsupportedNotice: 'Este navegador não suporta tela cheia (o modo normal funciona perfeitamente)',
  fsIosRetryNotice: 'No iPhone, use "Compartilhar → Adicionar à Tela de Início" para abrir em tela cheia',
  fsFailedNotice: 'Não foi possível ativar a tela cheia (continue jogando no modo normal)',
  orientForce: '↻ Gire o aparelho para a horizontal',
  orientRecommend: '↻ Recomendamos jogar na horizontal (LANDSCAPE)',
  footerBrandName: 'BEAT YOKOCHO',
  footerHelpTouch: 'Toque nos 5 botões abaixo quando as notas alinharem no aro à esquerda',
  footerHelpDesk: '← ↓ ↑ → e SPACE para tocar as ruas · ⚙ AJUSTES para calibrar o tempo'
};

export const GENRE_PT_BR = {
  'エレクトロポップ': 'Eletropop',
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
  'フェスティバル・エレクトロ': 'Eletro Festival'
};

export const PROP_TAG_PT_BR = {
  'グミ': 'GOMA',
  'ソーダ': 'SODA',
  '古着屋': 'BRECHÓ',
  'レコード': 'VINIL',
  'カフェ': 'CAFÉ',
  'アンプ': 'AMP',
  'ピンク': 'ROSA',
  'シアン': 'CIANO',
  '西電源': 'OESTE',
  '東電源': 'LESTE'
};

export const WORLD_PT_BR = {
  1: {
    theme: 'A loja na calçada ou o clube do outro lado da rua?',
    objective: 'Restaure a Vitrine da Loja na MIX SHOP ou a Dançarina do Clube no Harajuku CLUB',
    objects: {
      shutter: 'Porta de Aço',
      neon: 'Letreiro Neon',
      machine: 'Máquina de Bebidas',
      cover: 'Bueiro',
      window: 'Vitrine da Loja',
      walker: 'Dançarina do Clube',
      'shutter-east': 'Porta Leste',
      'neon-east': 'Neon Leste',
      'window-east': 'Janela do Estúdio'
    },
    links: {
      mix: 'MIX SHOP',
      lab: 'BEAT LAB',
      club: 'Harajuku CLUB'
    },
    routes: {
      shop: {
        name: 'Rota Loja',
        shortName: 'Loja',
        place: 'Calçada · MIX SHOP',
        targetsLabel: 'Porta de Aço · Letreiro Neon · Vitrine da Loja',
        rhythmStyle: 'Batida 4×4 firme + melodia pop vibrante',
        unlockLabel: 'Abrir MIX SHOP',
        flowSteps: ['Porta de Aço', 'Letreiro Neon', 'Abrir MIX SHOP', 'Vitrine da Loja']
      },
      club: {
        name: 'Rota Clube',
        shortName: 'Clube',
        place: 'Rua · Harajuku CLUB',
        targetsLabel: 'Máquina de Bebidas · Bueiro · Dançarina do Clube',
        rhythmStyle: 'Contratempos saltitantes + beat dançante',
        unlockLabel: 'Abrir Harajuku CLUB',
        flowSteps: ['Máquina de Bebidas', 'Bueiro', 'Abrir Harajuku CLUB', 'Dançarina do Clube']
      }
    }
  },
  2: {
    theme: 'Corra entre as barracas lotadas e abra um dos dois mercados.',
    objective: 'Abra 1 mercado + restaure 4 alvos no total',
    objects: {
      a: 'Porta da Loja de Pins',
      b: 'Stand de Acessórios',
      c: 'Tambor de Miçangas',
      d: 'Caixa da Barraca',
      e: 'Caixinha de Música',
      f: 'Chamada da Feira',
      g: 'Coro Mercado Decora',
      h: 'Luzes Feira Noturna'
    },
    links: {
      decora: 'Mercado Decora',
      night: 'Feira Noturna'
    },
    routes: {
      decora: {
        name: 'Rota Mercado Decora',
        shortName: 'Decora',
        place: 'Barracas · Mercado Decora',
        targetsLabel: 'Porta da Loja de Pins · Stand de Acessórios · Coro Mercado Decora · Tambor de Miçangas',
        rhythmStyle: 'Batidas duplas leves e camadas animadas',
        unlockLabel: 'Abrir Mercado Decora (4 alvos)',
        flowSteps: ['Porta da Loja de Pins', 'Stand de Acessórios', 'Abrir Mercado Decora', '4 Alvos no Total']
      },
      night: {
        name: 'Rota Feira Noturna',
        shortName: 'Noturna',
        place: 'Barracas · Feira Noturna',
        targetsLabel: 'Caixa da Barraca · Caixinha de Música · Luzes Feira Noturna · Chamada da Feira',
        rhythmStyle: 'Pop noturno no groove + sequências brilhantes',
        unlockLabel: 'Abrir Feira Noturna (4 alvos)',
        flowSteps: ['Caixa da Barraca', 'Caixinha de Música', 'Abrir Feira Noturna', '4 Alvos no Total']
      }
    }
  },
  3: {
    theme: 'O baixo que você escolher muda qual palco o mesmo sintetizador abre.',
    objective: 'Abra o Palco Açúcar ou Palco Soda e restaure o alvo do palco',
    objects: {
      a: 'Synth Doce',
      b: 'Baixo Goma',
      c: 'Baixo Soda',
      d: 'Teclado Açúcar',
      e: 'Coro Soda',
      f: 'Voz da Creperia',
      g: 'Bateria Doce',
      h: 'Porta da Praça'
    },
    links: {
      sugar: 'Palco Açúcar',
      soda: 'Palco Soda'
    },
    routes: {
      sugar: {
        name: 'Rota Palco Açúcar',
        shortName: 'Açúcar',
        place: 'Calçada · Palco Açúcar',
        targetsLabel: 'Synth Doce · Baixo Goma · Teclado Açúcar',
        rhythmStyle: 'BPM veloz com pausas e rajadas pop',
        unlockLabel: 'Abrir Palco Açúcar e tocar no palco',
        flowSteps: ['Synth Doce', 'Baixo Goma', 'Abrir Palco Açúcar', 'Teclado Açúcar']
      },
      soda: {
        name: 'Rota Palco Soda',
        shortName: 'Soda',
        place: 'Rua · Palco Soda',
        targetsLabel: 'Synth Doce · Baixo Soda · Coro Soda',
        rhythmStyle: 'Baixo sincopado refrescante + coro amplo',
        unlockLabel: 'Abrir Palco Soda e tocar no palco',
        flowSteps: ['Synth Doce', 'Baixo Soda', 'Abrir Palco Soda', 'Coro Soda']
      }
    }
  },
  4: {
    theme: 'Escolha seu fliperama e leve a parte conquistada para o próximo link externo.',
    objective: 'Abra Sala PIXEL → Palco Aberto ou Sala BOSS → Praça da Vitória',
    objects: {
      a: 'Ficha de Arcade',
      b: 'Fliperama PIXEL',
      c: 'Fliperama BOSS',
      d: 'Mesa de Som PIXEL',
      e: 'Grito da Sala BOSS',
      f: 'Arcade de Ritmo',
      g: 'Placar Hi-Score'
    },
    links: {
      pixel: 'Sala PIXEL',
      boss: 'Sala BOSS',
      'pixel-live': 'Palco Aberto',
      'boss-live': 'Praça da Vitória'
    },
    routes: {
      pixel: {
        name: 'Rota Sala PIXEL',
        shortName: 'PIXEL',
        place: 'Sala PIXEL → Palco Aberto',
        targetsLabel: 'Ficha de Arcade · Fliperama PIXEL · Mesa de Som PIXEL · Arcade de Ritmo',
        rhythmStyle: 'Arpejos 8-bit clássicos e frases afiadas',
        unlockLabel: 'Sala PIXEL → Palco Aberto',
        flowSteps: ['Ficha', 'Fliperama PIXEL', 'Sala PIXEL', 'Mesa de Som', 'Palco Aberto']
      },
      boss: {
        name: 'Rota Sala BOSS',
        shortName: 'BOSS',
        place: 'Sala BOSS → Praça da Vitória',
        targetsLabel: 'Ficha de Arcade · Fliperama BOSS · Grito da Sala BOSS · Placar Hi-Score',
        rhythmStyle: 'Sequências intensas de chefe e acentos fora do padrão',
        unlockLabel: 'Sala BOSS → Praça da Vitória',
        flowSteps: ['Ficha', 'Fliperama BOSS', 'Sala BOSS', 'Grito BOSS', 'Praça Vitória']
      }
    }
  },
  5: {
    theme: 'Mantenha o baixo do café ao escolher a bateria, ou troque o baixo rumo ao lounge.',
    objective: 'Abra Pista de Dança, Loja de Discos ou Lounge e restaure o som interno',
    objects: {
      a: 'Bateria do Brechó',
      b: 'Baixo do Café',
      c: 'Bateria do Vinil',
      d: 'Teclado Disco',
      e: 'Toca-Discos',
      f: 'Amp Vintage',
      g: 'Coro do Lounge'
    },
    links: {
      dance: 'Pista de Dança',
      records: 'Loja de Discos',
      lounge: 'Lounge'
    },
    routes: {
      dance: {
        name: 'Rota Pista de Dança',
        shortName: 'Pista',
        place: 'Calçada · Pista de Dança',
        targetsLabel: 'Bateria do Brechó · Baixo do Café · Teclado Disco',
        rhythmStyle: 'Batida disco 4×4 firme e groove clássico',
        unlockLabel: 'Abrir Pista de Dança',
        flowSteps: ['Bateria Brechó', 'Baixo do Café', 'Pista de Dança', 'Teclado Disco']
      },
      records: {
        name: 'Rota Loja de Discos',
        shortName: 'Discos',
        place: 'Rua · Loja de Discos',
        targetsLabel: 'Bateria do Vinil · Baixo do Café · Toca-Discos',
        rhythmStyle: 'Chimbal no contratempo + ritmo de scratch de DJ',
        unlockLabel: 'Abrir Loja de Discos',
        flowSteps: ['Bateria Vinil', 'Baixo do Café', 'Loja de Discos', 'Toca-Discos']
      },
      lounge: {
        name: 'Rota Lounge',
        shortName: 'Lounge',
        place: 'Fundos · Lounge',
        targetsLabel: 'Bateria do Vinil · Amp Vintage · Coro do Lounge',
        rhythmStyle: 'Swing elegante e acordes encorpados',
        unlockLabel: 'Abrir Lounge',
        flowSteps: ['Bateria Vinil', 'Amp Vintage', 'Lounge', 'Coro do Lounge']
      }
    }
  },
  6: {
    theme: 'Combine três funções para abrir o som externo e receber o coro dos moradores.',
    objective: 'Abra Som Externo e Praça de Dança + restaure o Coro dos Moradores',
    objects: {
      a: 'Bateria Externa',
      b: 'Caixa Subgrave',
      c: 'Teclado Funk',
      d: 'Caixa da Praça',
      e: 'Coro dos Moradores',
      f: 'Tapete de Dança',
      g: 'Luzes da Cabine DJ'
    },
    links: {
      sound: 'Som Externo',
      dance: 'Praça de Dança'
    },
    flowSteps: ['Abrir Som Externo', 'Caixa da Praça', 'Abrir Praça de Dança', 'Coro dos Moradores']
  },
  7: {
    theme: 'Abra a Galeria dos Murais ou a passagem sob o viaduto até o palco do fundo.',
    objective: 'Libere Galeria dos Murais ou Baixo do Viaduto e restaure o alvo adiante',
    objects: {
      a: 'Porta Grafitada',
      b: 'Amp do Mural',
      c: 'Lata de Spray',
      d: 'Teclado do Viaduto',
      e: 'Palco do Mural',
      f: 'MC do Viaduto',
      g: 'Luzes do Viaduto'
    },
    links: {
      mural: 'Galeria dos Murais',
      under: 'Baixo do Viaduto'
    },
    routes: {
      mural: {
        name: 'Rota Galeria dos Murais',
        shortName: 'Murais',
        place: 'Galeria dos Murais',
        targetsLabel: 'Porta Grafitada · Amp do Mural · Palco do Mural',
        rhythmStyle: 'Boom bap grave com pausas marcantes e peso',
        unlockLabel: 'Abrir Galeria dos Murais e Palco',
        flowSteps: ['Porta Grafitada', 'Amp do Mural', 'Galeria Murais', 'Palco do Mural']
      },
      under: {
        name: 'Rota Baixo do Viaduto',
        shortName: 'Viaduto',
        place: 'Passagem · Baixo do Viaduto',
        targetsLabel: 'Lata de Spray · Teclado do Viaduto · MC do Viaduto',
        rhythmStyle: 'Síncopes ágeis no flow de rap',
        unlockLabel: 'Abrir Viaduto e Palco do MC',
        flowSteps: ['Lata de Spray', 'Teclado Viaduto', 'Baixo Viaduto', 'MC do Viaduto']
      }
    }
  },
  8: {
    theme: 'Junte a bateria da rampa com a percussão e o baixo do corrimão.',
    objective: 'Una rampa, corrimão e baixo para abrir o Parque Central e restaurar o PA',
    objects: {
      a: 'Rampa de Skate',
      b: 'Synth da Escada',
      c: 'Teclado do Bowl',
      d: 'Percussão do Trilho',
      e: 'Baixo do Corrimão',
      f: 'PA Parque Central',
      g: 'Luzes da Pista'
    },
    links: {
      park: 'Parque Central'
    },
    flowSteps: ['Rampa', 'Trilho', 'Baixo Corrimão', 'Parque Central', 'PA Central']
  },
  9: {
    theme: 'Escolha entre duas pistas subterrâneas conforme o tempo e o som que você quer montar.',
    objective: 'Restaure o PA da VENUE A ou o Vocal da VENUE B',
    objects: {
      a: 'Subwoofer A',
      b: 'Subwoofer B',
      c: 'Porta do Clube',
      d: 'Teclado Garage',
      e: 'PA da VENUE A',
      f: 'Vocal da VENUE B',
      g: 'Metal Subterrâneo',
      h: 'Luz Soundcheck'
    },
    links: {
      'venue-a': 'VENUE A',
      'venue-b': 'VENUE B'
    },
    routes: {
      'venue-a': {
        name: 'Rota VENUE A',
        shortName: 'VENUE A',
        place: 'Subsolo · VENUE A',
        targetsLabel: 'Subwoofer A · Porta do Clube · PA da VENUE A',
        rhythmStyle: 'Grave 2-step profundo + groove firme de PA',
        unlockLabel: 'Abrir VENUE A e restaurar PA',
        flowSteps: ['Sub A', 'Porta Clube', 'VENUE A', 'PA VENUE A']
      },
      'venue-b': {
        name: 'Rota VENUE B',
        shortName: 'VENUE B',
        place: 'Subsolo Fundo · VENUE B',
        targetsLabel: 'Subwoofer B · Porta do Clube · Teclado Garage · Vocal da VENUE B',
        rhythmStyle: 'Contratempos UK Garage + cortes vocais rápidos',
        unlockLabel: 'Abrir VENUE B e restaurar Vocal',
        flowSteps: ['Sub B', 'Porta Clube', 'Teclado', 'VENUE B', 'Vocal B']
      }
    }
  },
  10: {
    theme: 'Ligue o PA Rosa e troque para o baixo Ciano para levar o som ao próximo setor.',
    objective: 'Conecte PA Rosa → PA Ciano e restaure a Harmonia do Terraço',
    objects: {
      a: 'Neon Rosa',
      b: 'Mesa de Luz',
      c: 'Neon Ciano',
      d: 'Beat Noturno',
      e: 'PA Setor Rosa',
      f: 'PA Setor Ciano',
      g: 'Harmonia do Terraço'
    },
    links: {
      pink: 'Setor Rosa',
      cyan: 'Setor Ciano',
      roof: 'Palco Terraço'
    },
    flowSteps: ['Setor Rosa', 'PA Rosa', 'Setor Ciano', 'PA Ciano', 'Terraço']
  },
  11: {
    theme: 'Mantenha a energia do Setor Oeste enquanto conecta os telões e o amp do Leste.',
    objective: 'Abra Setor Oeste e Link Distrital e restaure a Torre de Sinal e a Repetidora',
    objects: {
      a: 'Energia Oeste',
      b: 'Telão Digital',
      c: 'Torre Sinal Oeste',
      d: 'Energia Leste',
      e: 'Amp Setor Leste',
      f: 'Repetidora Leste',
      g: 'Luzes da Cidade'
    },
    links: {
      west: 'Setor Oeste',
      east: 'Link Distrital'
    },
    flowSteps: ['Abrir Setor Oeste', 'Torre Sinal Oeste', 'Amp Setor Leste', 'Link Distrital', 'Repetidora Leste']
  },
  12: {
    theme: 'Revezamento de Harajuku, Retrô, Underground e Neon — troque os baixos e una a arena.',
    objective: 'Abra Portão Harajuku, Portão Subterrâneo e Arena Final e restaure o Vocal do Festival',
    objects: {
      a: 'Porta Harajuku',
      b: 'Neon Harajuku',
      c: 'Arcade Retrô',
      d: 'Trilho Subterrâneo',
      e: 'PA Subterrâneo',
      f: 'Baixo Futuro',
      g: 'Sinalizador Neon',
      h: 'Vocal do Festival',
      i: 'Coro do Festival'
    },
    links: {
      fashion: 'Portão Harajuku',
      street: 'Portão Subterrâneo',
      final: 'Arena Final'
    },
    flowSteps: ['Portão Harajuku', 'Arcade Retrô', 'Portão Subterrâneo', 'Arena Final', 'Vocal do Festival']
  }
};

export const STORY_PT_BR = {
  characters: {
    rizu: {
      name: 'Riz Otoha',
      shortName: 'Riz',
      role: 'Protagonista / Musicista de Rua'
    },
    mil: {
      name: 'MIL',
      shortName: 'MIL',
      role: 'Dançarina Livre do Harajuku CLUB'
    },
    candy: {
      name: 'CANDY',
      shortName: 'CANDY',
      role: 'Animadora da Feira'
    },
    popDrops: {
      name: 'POP DROPS',
      shortName: 'POP DROPS',
      role: 'Trio Vocal de Harajuku'
    },
    pico: {
      name: 'PICO',
      shortName: 'PICO',
      role: 'Freguesa do Fliperama'
    },
    velvetSisters: {
      name: 'VELVET SISTERS',
      shortName: 'VELVET SISTERS',
      role: 'Grupo Vocal do Distrito Retrô'
    },
    mcRay: {
      name: 'MC RAY',
      shortName: 'MC RAY',
      role: 'MC de Rua do Subsolo'
    },
    nova: {
      name: 'NOVA',
      shortName: 'NOVA',
      role: 'Vocalista do Festival'
    }
  },

  chapters: [
    {
      numeral: 'CAPÍTULO 01',
      title: '"MY FIRST JAM"',
      sub: 'AREA 01 — HARAJUKU POP · O Primeiro Beat',
      body: 'Riz começa pelas ruas conhecidas de Harajuku, buscando um jeito de trazer a música de volta.'
    },
    {
      numeral: 'CAPÍTULO 02',
      title: '"OLD SOUNDS, NEW BEATS"',
      sub: 'AREA 02 — RETRO CULTURE · Memórias da Música',
      body: 'Nas ruas do pôr do sol, sons de fliperama, discos de vinil e grooves dançantes guardam timbres que atravessaram gerações.'
    },
    {
      numeral: 'CAPÍTULO 03',
      title: '"NO RULES, JUST BEATS"',
      sub: 'AREA 03 — UNDERGROUND · Seu Próprio Ritmo',
      body: 'Murais, pista de skate e clubes subterrâneos. Aqui pulsa uma música livre, sem moldes nem regras.'
    },
    {
      numeral: 'CAPÍTULO 04',
      title: '"CONNECT THE NIGHT"',
      sub: 'AREA 04 — NEON FUTURE · Luzes que Ligam a Cidade',
      body: 'No Distrito Neon ainda existe o circuito capaz de ligar a música dos 4 distritos até o grande festival final.'
    }
  ],

  finalChapterCard: {
    numeral: 'CAPÍTULO FINAL',
    title: '"OUR BEAT"',
    sub: 'STAGE 12 — FINAL FESTIVAL · UNITY ANTHEM',
    body: 'As melodias pop de Harajuku. Os timbres nostálgicos do Retrô. As batidas livres do Underground. O som futurista do Neon. Os 4 distritos esperam a última apresentação.'
  },

  areaComplete: {
    0: {
      kicker: 'AREA 01 COMPLETE',
      title: 'HARAJUKU POP — RESONANCE RESTORED',
      body: 'O beat de Harajuku voltou a se conectar. Agora, rumo às ruas do entardecer onde dormem sons nostálgicos.'
    },
    1: {
      kicker: 'AREA 02 COMPLETE',
      title: 'RETRO CULTURE — RESONANCE RESTORED',
      body: 'A música de várias eras se reconectou. Agora, rumo às ruas noturnas onde pulsam ritmos livres.'
    },
    2: {
      kicker: 'AREA 03 COMPLETE',
      title: 'UNDERGROUND — RESONANCE RESTORED',
      body: 'As batidas livres colocaram a cidade em movimento de novo. Só falta um distrito: as ruas de Neon.'
    }
  },

  prologue: [
    {
      kicker: 'PRÓLOGO — 01',
      title: 'MY BEAT',
      body: 'Uma vez por ano, os 4 distritos de Beat Yokocho se unem pela música. A cidade inteira se preparava para o festival desta noite — e Riz Otoha mal podia esperar para mostrar seu som a todos.'
    },
    {
      kicker: 'PRÓLOGO — MY BEAT',
      text: '"Beleza. O beat de hoje tá muito bom. Quero ver todo mundo prestando atenção."'
    },
    {
      kicker: 'PRÓLOGO — 02',
      title: 'SILENT FADE',
      body: 'Começou o ensaio geral. A música chegava dos 4 distritos, mas os sons não se encaixavam — até que a ressonância que unia a cidade se partiu de repente. Os neons se apagaram e as cores sumiram das ruas.'
    },
    {
      kicker: 'SILENT FADE',
      text: '"…Hã? Espera aí. O que é isso?"'
    },
    {
      kicker: 'SILENT FADE',
      text: 'Uma cidade onde a música foi interrompida. Desse jeito, o festival de hoje à noite não vai acontecer.'
    },
    {
      kicker: 'SILENT FADE',
      text: '"Tanto trabalho pra hoje… não pode acabar assim, né?"'
    },
    {
      kicker: 'SONS QUE RESTARAM',
      text: 'Caminhando pelas ruas sem cor, Riz percebe pequenos sons ainda vivos espalhados pela cidade.'
    },
    {
      kicker: 'SONS QUE RESTARAM',
      text: '"…Hm? Esse som agora — faz de novo."'
    },
    {
      kicker: 'SONS QUE RESTARAM',
      text: 'Portas de aço, máquinas de bebidas, letreiros. Cada canto da rua ainda guardava seu próprio ritmo.'
    },
    {
      kicker: 'SONS QUE RESTARAM',
      text: '"Ah, tá. Então não sumiu tudo, não."'
    },
    {
      kicker: 'SONS QUE RESTARAM',
      text: 'Riz decide jogar o próprio beat por cima daquele som.'
    },
    {
      kicker: 'SONS QUE RESTARAM',
      text: '"Bora testar, então. Quer ouvir o meu beat?"'
    },
    {
      kicker: 'MISSÃO',
      title: 'Toque os sons que restaram e traga as cores de volta.',
      body: 'O primeiro palco é "FASHION STREET", em Harajuku. Sobreponha seus beats e desperte a ressonância da cidade.',
      ctaLabel: 'Ir para Fases ▶'
    }
  ],

  finalUnlock: [
    {
      kicker: 'FINAL STAGE UNLOCKED',
      text: 'Percorrendo os 4 distritos, Riz despertou os sons da cidade um por um. Tudo está pronto para o festival final.'
    },
    {
      kicker: 'FINAL STAGE UNLOCKED',
      text: '"Naquele primeiro ensaio, talvez todo mundo só estivesse pensando em tocar o próprio som. …Bom, eu também não posso falar muito."'
    },
    {
      kicker: 'FINAL STAGE UNLOCKED',
      text: '"Dessa vez, vamos ouvir de verdade. Justamente por ser tudo tão diferente, vai virar uma música incrível."'
    },
    {
      kicker: 'FINAL STAGE UNLOCKED',
      text: '"Fechou. Bora começar a última sessão."'
    },
    {
      kicker: 'THE FINAL SESSION',
      title: 'Falta só uma faixa. Conecte os beats dos 4 distritos.',
      body: 'STAGE 12 — FINAL FESTIVAL foi desbloqueado.'
    }
  ],

  epilogue: [
    {
      kicker: 'EPÍLOGO',
      title: 'NEXT BEAT',
      body: 'Noite de festival. A música voltou a correr pelas ruas. Harajuku, Retrô, Underground e Neon — cada um mantendo seu som e suas cores, conectados novamente.'
    },
    {
      kicker: 'EPÍLOGO — NEXT BEAT',
      text: '"A faixa de hoje ficou totalmente diferente do que eu tinha imaginado no começo."'
    },
    {
      kicker: 'EPÍLOGO — NEXT BEAT',
      text: '"…Mas acho que eu gosto muito mais assim."'
    },
    {
      kicker: 'EPÍLOGO — NEXT BEAT',
      text: 'A música que ela planejava criar sozinha acabou se tornando uma música tocada junto com a cidade inteira.'
    },
    {
      kicker: 'EPÍLOGO — NEXT BEAT',
      text: '"Qual som será que eu misturo na próxima?"'
    },
    {
      kicker: 'EPÍLOGO — NEXT BEAT',
      text: 'De algum canto da cidade, um ritmo novo começa a ecoar.'
    },
    {
      kicker: 'EPÍLOGO — NEXT BEAT',
      text: '"…Hm? Espera aí, que som é esse?"'
    },
    {
      kicker: 'EPÍLOGO — NEXT BEAT',
      text: '"Curti demais."',
      ctaLabel: 'Ir ao Finale ✦'
    }
  ],

  interactions: {
    mil: {
      title: 'Conversa com MIL',
      stageHint: 'STAGE 01 — Rota Clube',
      lines: [
        '"Esse beat dá até vontade de dançar."',
        '"Né? Então bora misturar o seu som também?"'
      ]
    },
    candy: {
      title: 'Conversa com CANDY',
      stageHint: 'STAGE 02 / 03 — Barracas e Creperia',
      lines: [
        '"Chega mais! …Ué, até isso vira música?"',
        '"Vira sim! Faz de novo aquele grito, por favor."'
      ]
    },
    popDrops: {
      title: 'Conversa com POP DROPS',
      stageHint: 'STAGE 02 / 03 — Coro de Harajuku',
      lines: [
        '"Um, dois, três! Deixa a gente entrar também!"',
        '"Opa, que sintonia! Não posso ficar pra trás, né?"'
      ]
    },
    pico: {
      title: 'Conversa com PICO',
      stageHint: 'STAGE 04 — Rota Sala BOSS',
      lines: [
        '"Dá pra ficar ouvindo esse som 8-bit o dia inteiro, né?"',
        '"Total. Se colocar em loop, fica viciante demais."'
      ]
    },
    velvetSisters: {
      title: 'Conversa com VELVET SISTERS',
      stageHint: 'STAGE 05 / 06 — Coro Retrô',
      lines: [
        '"Não escute só o seu próprio som — ouça também quem tá do lado."',
        '"O som do lado…? Faz sentido. Vou tentar."'
      ]
    },
    mcRay: {
      title: 'Conversa com MC RAY',
      stageHint: 'STAGE 07 / 09 — Underground',
      lines: [
        '"Você manda bem no som. Vem com o seu próprio beat."',
        '"Você também. Ficar copiando tudo certinho perde a graça."'
      ]
    },
    nova: {
      title: 'Conversa com NOVA',
      stageHint: 'STAGE 12 — FINAL FESTIVAL',
      lines: [
        '"Que beat massa. Deixa eu entrar também."',
        '"Claro. Eu tava te esperando."'
      ]
    }
  },

  stages: {
    1: {
      pre: ['"Nunca pensei que veria Harajuku tão sem graça assim. Bom, se o som ainda tá aqui, a gente dá um jeito."'],
      clear: ['"A música não sumiu — só perdeu a conexão. Se é assim, eu mesma vou ligar tudo de novo."']
    },
    2: {
      pre: ['"Miçangas, luzes, caixinha de música… continua a mesma bagunça de sempre. …Pior que eu curto."'],
      clear: ['"Tantos sons diferentes e mesmo assim viram uma faixa inteira. Curti demais essa vibe."']
    },
    3: {
      pre: ['"Doce, chamativo e um pouco barulhento. É, a cara de Harajuku. Vamos mandar ver no final!"'],
      clear: [
        'Os sons de Harajuku ecoaram juntos e as cores voltaram a se espalhar. Mas a ressonância com os outros distritos ainda estava cortada.',
        '"Beleza, Harajuku tá conectado. Só que o festival não começa só com Harajuku, né?"',
        '"Fazer o quê… bora buscar o som dos outros distritos."'
      ]
    },
    4: {
      pre: ['"Por que será que som 8-bit gruda tanto na cabeça? Dá até vontade de samplear."'],
      clear: ['"Quem diria que som de jogo antigo rendia um beat desses? Acho que vou querer usar na minha faixa."']
    },
    5: {
      pre: ['"Disco, é? Não costuma entrar muito na minha playlist… mas beleza, vou ouvir antes de julgar."'],
      clear: ['"…Caramba, isso é bom demais! Acho que subestimei o som das antigas."']
    },
    6: {
      pre: ['"Já que chegamos até aqui, dá pra fazer a praça inteira vibrar no meu beat. Todo mundo junto!"'],
      clear: [
        'Os instrumentos se uniram ao coro dos moradores, criando uma harmonia que Riz jamais alcançaria sozinha.',
        '"…Ué? Só com o meu som nunca teria ficado assim."',
        '"Entendi… eu não preciso controlar tudo pra música ficar boa."'
      ]
    },
    7: {
      pre: ['"Esse beco é irado. Ninguém aqui parece nem um pouco a fim de seguir o ritmo dos outros."'],
      clear: ['"Ficar sempre no mesmo beat não tem graça mesmo. Esse tipo de som eu curto demais."']
    },
    8: {
      pre: ['"Nossa, o som do trilho é sinistro! Nem é instrumento e soa bom desse jeito?"'],
      clear: ['"Até a pista de skate virou música! Tem alguma coisa nessa cidade que não seja instrumento?"']
    },
    9: {
      pre: ['"Que grave pesado! O corpo já busca o ritmo sozinho. Bora soltar logo esse som."'],
      clear: [
        '"Harajuku, o Retrô, aqui embaixo… cada um tem um som totalmente diferente. E tá tudo certo assim."',
        '"Não é pra todo mundo seguir o meu beat — eu também posso entrar no groove deles. …Fica bem mais divertido assim."'
      ]
    },
    10: {
      pre: ['"Rua de neon sem neon não dá, né? Que tal acender essa noite com tudo?"'],
      clear: ['"Isso aí, essas cores! A noite na cidade tem que brilhar desse jeito."']
    },
    11: {
      pre: ['"O som tá tocando, mas não chega do outro lado. …Será que no ensaio do festival foi assim também?"'],
      clear: ['"Não bastava só empilhar mais som. Tem que ouvir o outro lado pra conectar de verdade."']
    },
    12: {
      pre: [
        '"Sinceramente, tô um pouco nervosa. Será que consigo conectar tantos sons diferentes assim?"',
        '"…Bom, não tô fazendo isso sozinha, né?"',
        '"Bora tocar a cidade inteira!"'
      ],
      clear: [
        'Com a última nota ecoando, a ressonância dos 4 distritos se completa. A música volta a se unir e as cores tomam conta da cidade inteira.'
      ]
    }
  },

  rizuGeneric: {
    hit: ['Aí sim!', 'Curti esse som.', 'É isso aí!'],
    streak: ['Agora peguei o embalo!', 'Boa, sente esse groove!'],
    restore: ['Bem-vindo de volta, som.', 'Beleza, conectou!'],
    retry: 'Mais uma vez. Agora vai soar ainda melhor.',
    replay: 'Mesma rua não quer dizer mesma música. Vamos ver qual som sai dessa vez.'
  },

  inPlayCues: {
    s01FirstRestore: 'Ué, até a cor voltou?! …Olha, isso ficou bem legal.',
    s01FirstLink: 'Juntando os sons abriu o próximo ponto! Ah, então é assim que funciona?',
    s12FinalOpen: 'A Arena Final foi aberta. Começa a sessão que une os 4 distritos.',
    s12NovaJoin1: 'Que beat massa. Deixa eu entrar também.',
    s12NovaJoin2: 'Claro. Eu tava te esperando.',
    s12FinalJam: 'Esse é o nosso beat!'
  },

  resultQuotes: {
    fail12: '"Ainda teve som que não alcançou… Tudo bem. Mais uma vez — vamos conectar tudo de verdade."',
    failLink: '"Ainda faltou som ou não encaixou direito. Na próxima eu conecto."',
    failGeneral: '"Hmm, ainda não encaixou legal. Bora mais uma."',
    clearFallback: '"Beleza, conectou!"',
    novaClear: '"Que beat massa. Deixa eu entrar também."'
  },

  archive: {
    prologueTitle: 'Abertura: "MY BEAT / SILENT FADE"',
    prologueSub: 'Onde a história começa',
    finalUnlockTitle: 'FINAL STAGE UNLOCKED',
    finalUnlockSub: 'Rumo à sessão final que une os 4 distritos',
    epilogueTitle: 'Final: "NEXT BEAT"',
    epilogueSub: 'FINAL FESTIVAL COMPLETE'
  }
};
