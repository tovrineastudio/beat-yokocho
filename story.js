// ビート横丁 — STORY IMPLEMENTATION Ver.1.1
// Main story script, character profiles, route-aware interactions, in-play reactions & archive catalog.
import { getLang, getStoryPack, getCharacterText, getInPlayCueText, getRizuGenericLine, t } from './i18n.js';

export const STORY_STILLS = {
  silentFade: './assets/story/still-silent-fade.webp',
  spark: './assets/story/still-spark.webp',
  finalSession: './assets/story/still-final-session.webp',
  ending: './assets/story/still-ending.webp'
};

export const CHARACTERS = {
  rizu: {
    id: 'rizu',
    name: '音羽リズ',
    shortName: 'リズ',
    role: '主人公 / ストリートミュージシャン',
    accent: '#ff4fa8',
    sprite: './assets/story/rizu-normal.webp',
    expressions: {
      normal: './assets/story/rizu-normal.webp',
      happy: './assets/story/rizu-happy.webp',
      surprise: './assets/story/rizu-surprise.webp',
      serious: './assets/story/rizu-serious.webp',
      gentle: './assets/story/rizu-gentle.webp'
    },
    fallbackSprite: './assets/aistudio/player_545a8640.webp',
    bustUp: true,
    portraitPosition: '54% 18%'
  },
  mil: {
    id: 'mil',
    name: 'MIL',
    shortName: 'MIL',
    role: '原宿 CLUB の自由なダンサー',
    accent: '#ff6ad5',
    sprite: './assets/aistudio/walker-pop_681c28b7.webp',
    fallbackSprite: './assets/walker-pop.webp',
    portraitPosition: '50% 10%'
  },
  candy: {
    id: 'candy',
    name: 'CANDY',
    shortName: 'CANDY',
    role: '市場のムードメーカー',
    accent: '#ff9ee2',
    sprite: './assets/aistudio/vendor-pop_2005e46a.webp',
    fallbackSprite: './assets/vendor-pop.webp',
    portraitPosition: '50% 12%'
  },
  popDrops: {
    id: 'popDrops',
    name: 'POP DROPS',
    shortName: 'POP DROPS',
    role: '原宿の3人組コーラスグループ',
    accent: '#c27dff',
    sprite: './assets/aistudio/chorus-pop_863f096c.webp',
    fallbackSprite: './assets/chorus-pop.webp',
    portraitPosition: '50% 14%'
  },
  pico: {
    id: 'pico',
    name: 'PICO',
    shortName: 'PICO',
    role: 'アーケードの常連ゲーマー',
    accent: '#ffbf73',
    sprite: './assets/aistudio/walker-arcade_8b2a5f01.webp',
    fallbackSprite: './assets/walker-arcade.webp',
    portraitPosition: '50% 10%'
  },
  velvetSisters: {
    id: 'velvetSisters',
    name: 'VELVET SISTERS',
    shortName: 'VELVET SISTERS',
    role: 'レトロ街のコーラスグループ',
    accent: '#ffe45e',
    sprite: './assets/aistudio/chorus-retro_9cb2738b.webp',
    fallbackSprite: './assets/chorus-retro.webp',
    portraitPosition: '50% 12%'
  },
  mcRay: {
    id: 'mcRay',
    name: 'MC RAY',
    shortName: 'MC RAY',
    role: '地下街のストリートMC',
    accent: '#c6ef68',
    sprite: './assets/aistudio/mc-underground_9afd2542.webp',
    fallbackSprite: './assets/mc-underground.webp',
    portraitPosition: '50% 10%'
  },
  nova: {
    id: 'nova',
    name: 'NOVA',
    shortName: 'NOVA',
    role: 'フェスティバルのボーカリスト',
    accent: '#48f3ff',
    sprite: './assets/aistudio/vocalist-festival_72d21d76.webp',
    fallbackSprite: './assets/vocalist-festival.webp',
    portraitPosition: '50% 12%'
  }
};

// Map stage number -> object id -> character id (strictly synced with art.js & world.js)
export const STAGE_CHARACTER_OBJECTS = {
  1: { walker: 'mil' },
  2: { f: 'candy', g: 'popDrops' },
  3: { f: 'candy', e: 'popDrops' },
  4: { e: 'pico' },
  5: { g: 'velvetSisters' },
  6: { e: 'velvetSisters' },
  7: { f: 'mcRay' },
  9: { f: 'mcRay' },
  12: { h: 'nova', i: 'popDrops' }
};

export const CHAPTERS = [
  {
    area: 0,
    numeral: 'CHAPTER 01',
    title: '第一章「MY FIRST JAM」',
    sub: 'AREA 01 — HARAJUKU POP ／ 最初のビート',
    body: 'リズは身近な原宿の街から、途切れた音楽を取り戻す方法を探し始める。',
    accent: '#ff75af',
    backdrop: './assets/sky-harajuku.webp',
    street: './assets/street-harajuku.webp',
    rizuExpr: 'normal'
  },
  {
    area: 1,
    numeral: 'CHAPTER 02',
    title: '第二章「OLD SOUNDS, NEW BEATS」',
    sub: 'AREA 02 — RETRO CULTURE ／ 音楽の記憶',
    body: '夕暮れの街には、ゲームの電子音、レコード、ダンスミュージックなど、時代を越えて受け継がれてきた音が残されていた。',
    accent: '#ffbf73',
    backdrop: './assets/sky-retro.webp',
    street: './assets/street-retro.webp',
    rizuExpr: 'normal'
  },
  {
    area: 2,
    numeral: 'CHAPTER 03',
    title: '第三章「NO RULES, JUST BEATS」',
    sub: 'AREA 03 — UNDERGROUND ／ 自分だけのリズム',
    body: '壁画、スケートパーク、地下クラブ。決められた形にとらわれない音楽が、この街には息づいている。',
    accent: '#c6ef68',
    backdrop: './assets/sky-underground.webp',
    street: './assets/street-underground.webp',
    rizuExpr: 'happy'
  },
  {
    area: 3,
    numeral: 'CHAPTER 04',
    title: '第四章「CONNECT THE NIGHT」',
    sub: 'AREA 04 — NEON FUTURE ／ 街をつなぐ光',
    body: 'ネオン地区には、4つの地区の音楽を最後のフェスティバルへとつなぐ経路が残されていた。',
    accent: '#73eefa',
    backdrop: './assets/sky-neon.webp',
    street: './assets/street-neon.webp',
    rizuExpr: 'serious'
  }
];

export const FINAL_CHAPTER_CARD = {
  numeral: 'FINAL CHAPTER',
  title: '最終章「OUR BEAT」',
  sub: 'STAGE 12 — FINAL FESTIVAL ／ UNITY ANTHEM',
  body: '原宿のポップな旋律。レトロの懐かしいサウンド。アンダーグラウンドの自由なビート。ネオンの未来的な音楽。4つの地区の音が、最後の演奏を待っている。',
  accent: '#ffe95c',
  backdrop: STORY_STILLS.finalSession,
  street: './assets/street-neon.webp',
  still: true
};

export const AREA_COMPLETE_SCENES = {
  0: {
    kicker: 'AREA 01 COMPLETE',
    title: 'HARAJUKU POP — RESONANCE RESTORED',
    body: '原宿のビートがつながった。次は、懐かしい音楽が眠る夕暮れの街へ。',
    accent: '#ff75af',
    backdrop: './assets/sky-harajuku.webp',
    mood: 'vibrant',
    rizuExpr: 'happy'
  },
  1: {
    kicker: 'AREA 02 COMPLETE',
    title: 'RETRO CULTURE — RESONANCE RESTORED',
    body: '時代を越えた音楽が再びつながった。次は、自由なリズムが息づく夜の街へ。',
    accent: '#ffbf73',
    backdrop: './assets/sky-retro.webp',
    mood: 'vibrant',
    rizuExpr: 'gentle'
  },
  2: {
    kicker: 'AREA 03 COMPLETE',
    title: 'UNDERGROUND — RESONANCE RESTORED',
    body: '自由なビートが街を動かし始めた。残るは、夜を彩るネオンの街。',
    accent: '#c6ef68',
    backdrop: './assets/sky-underground.webp',
    mood: 'vibrant',
    rizuExpr: 'happy'
  }
};

export const PROLOGUE_STEPS = [
  {
    kind: 'card',
    kicker: 'PROLOGUE — 01',
    title: 'MY BEAT',
    body: '年に一度、ビート横丁の4つの地区が音楽でつながる日。街は今夜のフェスティバルに向けて準備を進めていた。音羽リズも、自分の音楽を街のみんなに聴いてもらおうと楽しみにしていた。',
    accent: '#ff4fa8',
    backdrop: './assets/sky-harajuku.webp',
    mood: 'vibrant',
    leftChar: 'rizu',
    leftExpr: 'happy'
  },
  {
    kind: 'dialogue',
    kicker: 'PROLOGUE — MY BEAT',
    speaker: 'rizu',
    text: '「よし。今日のビート、かなりいい感じ。みんな、ちゃんと聴いてよね。」',
    accent: '#ff4fa8',
    backdrop: './assets/sky-harajuku.webp',
    mood: 'vibrant',
    leftChar: 'rizu',
    leftExpr: 'happy'
  },
  {
    kind: 'card',
    kicker: 'PROLOGUE — 02',
    title: 'SILENT FADE',
    body: '合同リハーサルが始まった。4つの地区から届く音楽。しかし、それぞれの音はうまく重ならず、街の音楽をつなぐ共鳴が突然途切れた。ネオンが消え、街から鮮やかな色が失われていく。',
    accent: '#48f3ff',
    backdrop: STORY_STILLS.silentFade,
    still: true,
    mood: 'vibrant',
    leftChar: null
  },
  {
    kind: 'dialogue',
    kicker: 'SILENT FADE',
    speaker: 'rizu',
    text: '「……は？ ちょっと待って。何これ。」',
    accent: '#48f3ff',
    backdrop: STORY_STILLS.silentFade,
    still: true,
    mood: 'vibrant',
    leftChar: null
  },
  {
    kind: 'dialogue',
    kicker: 'SILENT FADE',
    speaker: null,
    text: '音楽が途切れた街。今夜のフェスティバルは、このままでは開催できない。',
    accent: '#48f3ff',
    backdrop: './assets/sky-harajuku.webp',
    mood: 'mono',
    leftChar: 'rizu',
    leftExpr: 'surprise'
  },
  {
    kind: 'dialogue',
    kicker: 'SILENT FADE',
    speaker: 'rizu',
    text: '「せっかく今日のために作ったのに。こんな終わり方、ナシでしょ。」',
    accent: '#ff4fa8',
    backdrop: './assets/sky-harajuku.webp',
    mood: 'mono',
    leftChar: 'rizu',
    leftExpr: 'serious'
  },
  {
    kind: 'dialogue',
    kicker: '残された音',
    speaker: null,
    text: '色を失った通りを歩くリズ。ふと、街の中に残された小さな音に気づく。',
    accent: '#dcff54',
    backdrop: STORY_STILLS.spark,
    still: true,
    mood: 'vibrant',
    leftChar: null
  },
  {
    kind: 'dialogue',
    kicker: '残された音',
    speaker: 'rizu',
    text: '「……ん？ 今の音、もう一回。」',
    accent: '#dcff54',
    backdrop: STORY_STILLS.spark,
    still: true,
    mood: 'vibrant',
    leftChar: null
  },
  {
    kind: 'dialogue',
    kicker: '残された音',
    speaker: null,
    text: 'シャッター、自動販売機、看板。街にはまだ、それぞれのリズムが残されていた。',
    accent: '#dcff54',
    backdrop: STORY_STILLS.spark,
    still: true,
    mood: 'vibrant',
    leftChar: null
  },
  {
    kind: 'dialogue',
    kicker: '残された音',
    speaker: 'rizu',
    text: '「なんだ。全部消えたわけじゃないじゃん。」',
    accent: '#ff4fa8',
    backdrop: STORY_STILLS.spark,
    still: true,
    mood: 'vibrant',
    leftChar: null
  },
  {
    kind: 'dialogue',
    kicker: '残された音',
    speaker: null,
    text: 'リズは、その音に自分のビートを重ねてみることにした。',
    accent: '#ff4fa8',
    backdrop: './assets/sky-harajuku.webp',
    mood: 'spark',
    leftChar: 'rizu',
    leftExpr: 'normal'
  },
  {
    kind: 'dialogue',
    kicker: '残された音',
    speaker: 'rizu',
    text: '「じゃ、試してみよっか。私のビート、聴いてみる？」',
    accent: '#ff4fa8',
    backdrop: './assets/sky-harajuku.webp',
    mood: 'vibrant',
    leftChar: 'rizu',
    leftExpr: 'happy'
  },
  {
    kind: 'mission',
    kicker: 'MISSION',
    title: '街に残された音を奏で、色彩を取り戻そう。',
    body: '最初の舞台は原宿「FASHION STREET」。ビートを重ねて、街の共鳴を呼び覚まそう。',
    accent: '#dcff54',
    backdrop: './assets/sky-harajuku.webp',
    mood: 'vibrant',
    leftChar: 'rizu',
    leftExpr: 'happy',
    ctaLabel: 'ステージ選択へ ▶'
  }
];

export const FINAL_UNLOCK_STEPS = [
  {
    kind: 'dialogue',
    kicker: 'FINAL STAGE UNLOCKED',
    speaker: null,
    text: '4つの地区を巡り、リズは街の音を一つずつ呼び覚ましてきた。最後のフェスティバルへとつながる準備が整った。',
    accent: '#73eefa',
    backdrop: STORY_STILLS.finalSession,
    still: true,
    mood: 'vibrant',
    leftChar: null
  },
  {
    kind: 'dialogue',
    kicker: 'FINAL STAGE UNLOCKED',
    speaker: 'rizu',
    text: '「最初のリハーサル、みんな自分の音を鳴らすことばっかり考えてたのかも。……私も、人のこと言えないけど。」',
    accent: '#ff4fa8',
    backdrop: STORY_STILLS.finalSession,
    still: true,
    mood: 'vibrant',
    leftChar: 'rizu',
    leftExpr: 'serious'
  },
  {
    kind: 'dialogue',
    kicker: 'FINAL STAGE UNLOCKED',
    speaker: 'rizu',
    text: '「今度は、ちゃんと聴こう。全部違う音だからこそ、面白い曲になるはず。」',
    accent: '#ff4fa8',
    backdrop: STORY_STILLS.finalSession,
    still: true,
    mood: 'vibrant',
    leftChar: 'rizu',
    leftExpr: 'gentle'
  },
  {
    kind: 'dialogue',
    kicker: 'FINAL STAGE UNLOCKED',
    speaker: 'rizu',
    text: '「よし。最後のセッション、始めよっか。」',
    accent: '#ffe95c',
    backdrop: STORY_STILLS.finalSession,
    still: true,
    mood: 'vibrant',
    leftChar: 'rizu',
    leftExpr: 'happy'
  },
  {
    kind: 'mission',
    kicker: 'THE FINAL SESSION',
    title: 'あと一曲。4つの地区のビートをつなごう。',
    body: 'STAGE 12 — FINAL FESTIVAL が開放された。',
    accent: '#ffe95c',
    backdrop: STORY_STILLS.finalSession,
    still: true,
    mood: 'vibrant',
    leftChar: null
  }
];

export const EPILOGUE_STEPS = [
  {
    kind: 'card',
    kicker: 'EPILOGUE',
    title: 'NEXT BEAT',
    body: 'フェスティバルの夜。街には再び音楽が流れている。原宿も、レトロも、アンダーグラウンドも、ネオンも。それぞれの音と色を保ったまま、再びつながっている。',
    accent: '#ffe95c',
    backdrop: STORY_STILLS.ending,
    still: true,
    mood: 'vibrant',
    leftChar: null
  },
  {
    kind: 'dialogue',
    kicker: 'EPILOGUE — NEXT BEAT',
    speaker: 'rizu',
    text: '「今日の曲、最初に考えてたのと全然違うな。」',
    accent: '#ff4fa8',
    backdrop: STORY_STILLS.ending,
    still: true,
    mood: 'vibrant',
    leftChar: null
  },
  {
    kind: 'dialogue',
    kicker: 'EPILOGUE — NEXT BEAT',
    speaker: 'rizu',
    text: '「……でも、こっちの方が好きかも。」',
    accent: '#ff4fa8',
    backdrop: STORY_STILLS.ending,
    still: true,
    mood: 'vibrant',
    leftChar: null
  },
  {
    kind: 'dialogue',
    kicker: 'EPILOGUE — NEXT BEAT',
    speaker: null,
    text: '一人で作るつもりだった音楽は、いつの間にか街と共に奏でる音楽になっていた。',
    accent: '#48f3ff',
    backdrop: STORY_STILLS.ending,
    still: true,
    mood: 'vibrant',
    leftChar: null
  },
  {
    kind: 'dialogue',
    kicker: 'EPILOGUE — NEXT BEAT',
    speaker: 'rizu',
    text: '「次は、どんな音を混ぜようかな。」',
    accent: '#ff4fa8',
    backdrop: './assets/sky-harajuku.webp',
    mood: 'vibrant',
    leftChar: 'rizu',
    leftExpr: 'gentle'
  },
  {
    kind: 'dialogue',
    kicker: 'EPILOGUE — NEXT BEAT',
    speaker: null,
    text: '街のどこかから、新しいリズムが聴こえてくる。',
    accent: '#dcff54',
    backdrop: './assets/sky-neon.webp',
    mood: 'spark',
    leftChar: 'rizu',
    leftExpr: 'surprise'
  },
  {
    kind: 'dialogue',
    kicker: 'EPILOGUE — NEXT BEAT',
    speaker: 'rizu',
    text: '「……ん？ 今の音、ちょっと待って。」',
    accent: '#dcff54',
    backdrop: './assets/sky-neon.webp',
    mood: 'vibrant',
    leftChar: 'rizu',
    leftExpr: 'surprise'
  },
  {
    kind: 'dialogue',
    kicker: 'EPILOGUE — NEXT BEAT',
    speaker: 'rizu',
    text: '「いいじゃん。」',
    accent: '#ffe95c',
    backdrop: STORY_STILLS.ending,
    still: true,
    mood: 'vibrant',
    leftChar: null,
    ctaLabel: 'フィナーレへ ✦'
  }
];

export const CHARACTER_INTERACTIONS = {
  mil: {
    id: 'mil',
    title: 'MIL との掛け合い',
    stageHint: 'STAGE 01 — クラブルート',
    backdrop: './assets/sky-harajuku.webp',
    lines: [
      { speaker: 'mil', rizuExpr: 'normal', text: '「そのビート、ちょっと踊りたくなるね。」' },
      { speaker: 'rizu', rizuExpr: 'happy', text: '「でしょ？ じゃ、そっちの音も混ぜてみる？」' }
    ]
  },
  candy: {
    id: 'candy',
    title: 'CANDY との掛け合い',
    stageHint: 'STAGE 02 / 03 — 露店・クレープ屋',
    backdrop: './assets/sky-harajuku.webp',
    lines: [
      { speaker: 'candy', rizuExpr: 'surprise', text: '「いらっしゃーい！ ……って、これも音楽になるの？」' },
      { speaker: 'rizu', rizuExpr: 'happy', text: '「なるなる。今の、もう一回お願い。」' }
    ]
  },
  popDrops: {
    id: 'popDrops',
    title: 'POP DROPS との掛け合い',
    stageHint: 'STAGE 02 / 03 — 原宿コーラス',
    backdrop: './assets/sky-harajuku.webp',
    lines: [
      { speaker: 'popDrops', rizuExpr: 'surprise', text: '「せーのっ！ 私たちも混ぜて！」' },
      { speaker: 'rizu', rizuExpr: 'happy', text: '「おっ、息ぴったり。負けてらんないね。」' }
    ]
  },
  pico: {
    id: 'pico',
    title: 'PICO との掛け合い',
    stageHint: 'STAGE 04 — BOSS室ルート',
    backdrop: './assets/sky-retro.webp',
    lines: [
      { speaker: 'pico', rizuExpr: 'normal', text: '「この電子音、ずっと聴いてられるよね。」' },
      { speaker: 'rizu', rizuExpr: 'happy', text: '「わかる。ループさせたら絶対気持ちいいやつ。」' }
    ]
  },
  velvetSisters: {
    id: 'velvetSisters',
    title: 'VELVET SISTERS との掛け合い',
    stageHint: 'STAGE 05 / 06 — レトロコーラス',
    backdrop: './assets/sky-retro.webp',
    lines: [
      { speaker: 'velvetSisters', rizuExpr: 'surprise', text: '「自分の音だけじゃなくて、隣の音も聴いてごらん。」' },
      { speaker: 'rizu', rizuExpr: 'gentle', text: '「隣の音……？ なるほど。ちょっとやってみる。」' }
    ]
  },
  mcRay: {
    id: 'mcRay',
    title: 'MC RAY との掛け合い',
    stageHint: 'STAGE 07 / 09 — アンダーグラウンド',
    backdrop: './assets/sky-underground.webp',
    lines: [
      { speaker: 'mcRay', rizuExpr: 'normal', text: '「いい音持ってるじゃん。そっちはそっちのビートで来な。」' },
      { speaker: 'rizu', rizuExpr: 'happy', text: '「そっちもね。合わせすぎるの、つまんないし。」' }
    ]
  },
  nova: {
    id: 'nova',
    title: 'NOVA との掛け合い',
    stageHint: 'STAGE 12 — FINAL FESTIVAL',
    backdrop: STORY_STILLS.finalSession,
    still: true,
    lines: [
      { speaker: 'nova', rizuExpr: 'happy', text: '「いいビートだね。私も混ぜて。」' },
      { speaker: 'rizu', rizuExpr: 'gentle', text: '「もちろん。待ってたよ。」' }
    ]
  }
};

export const STAGE_STORIES = {
  1: {
    area: 0,
    pre: [
      { speaker: 'rizu', expr: 'normal', text: '「いつもの原宿が、こんなに地味になるなんてね。ま、音さえ残ってれば、どうにかなるでしょ。」' }
    ],
    clear: [
      { speaker: 'rizu', expr: 'happy', text: '「音がなくなったんじゃない。つながらなくなってただけか。だったら、私がつなぎ直してやろうじゃん。」' }
    ]
  },
  2: {
    area: 0,
    pre: [
      { speaker: 'rizu', expr: 'normal', text: '「ビーズにライトにオルゴール。相変わらず、ごちゃごちゃしてるね。……嫌いじゃないけど。」' }
    ],
    clear: [
      { speaker: 'rizu', expr: 'happy', text: '「こんなにバラバラな音なのに、ちゃんと曲になるんだ。いいね、この感じ。」' }
    ]
  },
  3: {
    area: 0,
    pre: [
      { speaker: 'rizu', expr: 'happy', text: '「甘くて、派手で、ちょっとうるさい。うん、原宿っぽい。最後は思いっきり鳴らしてみよっか。」' }
    ],
    clear: [
      { speaker: null, expr: 'gentle', text: '原宿の音が響き合い、街に色彩が広がり始めた。しかし、ほかの地区との共鳴はまだ途切れたままだった。' },
      { speaker: 'rizu', expr: 'happy', text: '「よし、原宿はこれでつながった。でも、フェスは原宿だけじゃ始まらないんだよね。」' },
      { speaker: 'rizu', expr: 'normal', text: '「しょうがない。ほかの街の音も、迎えに行こっか。」' }
    ]
  },
  4: {
    area: 1,
    pre: [
      { speaker: 'rizu', expr: 'happy', text: '「ピコピコ音って、なんでこんなにクセになるんだろ。ちょっとサンプリングしたくなるね。」' }
    ],
    clear: [
      { speaker: 'rizu', expr: 'happy', text: '「古いゲームの音で、こんなビートが作れるんだ。これ、私の曲にも欲しいかも。」' }
    ]
  },
  5: {
    area: 1,
    pre: [
      { speaker: 'rizu', expr: 'normal', text: '「ディスコかあ。私のプレイリストにはあんまり入ってないけど……ま、聴いてから決めよ。」' }
    ],
    clear: [
      { speaker: 'rizu', expr: 'surprise', text: '「……何これ。めっちゃ気持ちいいじゃん。昔の音楽、ちょっとナメてたかも。」' }
    ]
  },
  6: {
    area: 1,
    pre: [
      { speaker: 'rizu', expr: 'happy', text: '「ここまで来たら、私のビートで広場ごと鳴らせそう。みんな、ついてきてよね。」' }
    ],
    clear: [
      { speaker: null, expr: 'surprise', text: '楽器の音と住民のコーラスが重なり、リズが一人で作ってきた音楽とは異なるハーモニーが広場に響いた。' },
      { speaker: 'rizu', expr: 'surprise', text: '「……あれ？ 私の音だけじゃ、こんな感じにはならなかったはず。」' },
      { speaker: 'rizu', expr: 'gentle', text: '「そっか。私が全部決めなくても、いい音になるんだ。」' }
    ]
  },
  7: {
    area: 2,
    pre: [
      { speaker: 'rizu', expr: 'happy', text: '「この路地、いいじゃん。誰かに合わせる気なんて、全然なさそう。」' }
    ],
    clear: [
      { speaker: 'rizu', expr: 'gentle', text: '「同じビートばっかりじゃ、つまんないもんね。こういう音、好きだな。」' }
    ]
  },
  8: {
    area: 2,
    pre: [
      { speaker: 'rizu', expr: 'surprise', text: '「レールの音、ヤバ。楽器じゃないのに、こんなにいい音するんだ。」' }
    ],
    clear: [
      { speaker: 'rizu', expr: 'happy', text: '「スケートパークまで曲になるなんてね。もう、この街に楽器じゃないものってある？」' }
    ]
  },
  9: {
    area: 2,
    pre: [
      { speaker: 'rizu', expr: 'happy', text: '「この低音、いいね。身体が勝手にビートを探してる。早く鳴らそ。」' }
    ],
    clear: [
      { speaker: 'rizu', expr: 'gentle', text: '「原宿の音も、レトロの音も、ここの音も、全然違う。でも、それでいいんだ。」' },
      { speaker: 'rizu', expr: 'happy', text: '「全部を私のビートに合わせるんじゃなくて、私もみんなのビートに乗ればいい。……そっちの方が面白いじゃん。」' }
    ]
  },
  10: {
    area: 3,
    pre: [
      { speaker: 'rizu', expr: 'normal', text: '「ネオンのないネオン街って、さすがにナシでしょ。そろそろ夜を派手にしてみない？」' }
    ],
    clear: [
      { speaker: 'rizu', expr: 'happy', text: '「そうそう、この色。やっぱり夜の街は、これくらい派手じゃなくちゃ。」' }
    ]
  },
  11: {
    area: 3,
    pre: [
      { speaker: 'rizu', expr: 'serious', text: '「音は鳴ってるのに、向こうまで届いてない。……フェスのリハーサルも、こんな感じだったのかな。」' }
    ],
    clear: [
      { speaker: 'rizu', expr: 'gentle', text: '「音を増やせばいいってわけじゃなかったんだ。ちゃんと相手の音を聴いて、つながないと。」' }
    ]
  },
  12: {
    area: 3,
    pre: [
      { speaker: 'rizu', expr: 'serious', text: '「正直、ちょっと緊張してる。こんなにいろんな音、ちゃんとつなげられるかな。」' },
      { speaker: 'rizu', expr: 'gentle', text: '「……ま、一人でやるわけじゃないしね。」' },
      { speaker: 'rizu', expr: 'happy', text: '「さあ、街ごと奏でよう！」' }
    ],
    clear: [
      {
        speaker: null,
        backdrop: STORY_STILLS.finalSession,
        still: true,
        leftChar: null,
        text: '最後の音が響き終わり、4つの地区の共鳴が成立した。途切れていた音楽が再びつながり、街に色彩が広がり始める。'
      }
    ]
  }
};

export const RIZU_GENERIC_LINES = {
  hit: ['いいじゃん！', '今の好き。', 'その感じ！'],
  streak: ['ノってきた。', 'いいね、このグルーヴ！'],
  restore: ['おかえり、その音。', 'よし、つながった。'],
  retry: 'もう一回。次はもっといい音にする。',
  replay: '同じ街でも、同じ曲になるとは限らない。今度はどんな音になるかな。'
};

export const INPLAY_STORY_CUES = {
  s01FirstRestore: {
    speaker: 'rizu',
    expr: 'surprise',
    text: 'えっ、色まで戻った！？ ……今の、ちょっと面白いじゃん。'
  },
  s01FirstLink: {
    speaker: 'rizu',
    expr: 'happy',
    text: '音を重ねたら、次の場所が開いた。なるほど。そういうこと？'
  },
  s12FinalOpen: {
    speaker: null,
    text: '最後の演奏場所が開いた。4つの地区の音をつなぐセッションが始まる。'
  },
  s12NovaJoin1: {
    speaker: 'nova',
    text: 'いいビートだね。私も混ぜて。'
  },
  s12NovaJoin2: {
    speaker: 'rizu',
    expr: 'gentle',
    text: 'もちろん。待ってたよ。'
  },
  s12FinalJam: {
    speaker: 'rizu',
    expr: 'happy',
    text: 'これが、私たちのビートだ！'
  }
};

export const PRELOAD_STORY_ASSETS = [
  ...Object.values(CHARACTERS.rizu.expressions),
  ...Object.values(STORY_STILLS)
];

export function resolveCharacterSprite(charObj, expression = null) {
  if (!charObj) return '';
  if (expression && charObj.expressions && charObj.expressions[expression]) {
    return charObj.expressions[expression];
  }
  return charObj.sprite || '';
}

/**
 * Determine which story characters actually participated (were restored) in a run.
 */
export function getParticipatedCharacters(stageNumber, restoredIds) {
  const map = STAGE_CHARACTER_OBJECTS[stageNumber];
  if (!map) return [];
  const restoredSet = restoredIds instanceof Set ? restoredIds : new Set(restoredIds || []);
  const found = [];
  for (const [objId, charId] of Object.entries(map)) {
    if (restoredSet.has(objId) && !found.includes(charId)) {
      found.push(charId);
    }
  }
  return found;
}

export function getLocalizedCharacter(charId, lang = getLang()) {
  const base = CHARACTERS[charId];
  if (!base) return null;
  const text = getCharacterText(base, lang);
  return { ...base, ...text };
}

export function getLocalizedChapter(area, lang = getLang()) {
  const base = CHAPTERS[area];
  if (!base) return null;
  const pack = getStoryPack(lang);
  if (!pack) return base;
  const loc = pack.chapters?.[area];
  return loc ? { ...base, ...loc } : base;
}

export function getLocalizedFinalChapter(lang = getLang()) {
  const pack = getStoryPack(lang);
  if (!pack?.finalChapterCard) return FINAL_CHAPTER_CARD;
  return { ...FINAL_CHAPTER_CARD, ...pack.finalChapterCard };
}

export function getLocalizedPrologueSteps(lang = getLang()) {
  const pack = getStoryPack(lang);
  if (!pack?.prologue) return PROLOGUE_STEPS;
  return PROLOGUE_STEPS.map((step, i) => ({ ...step, ...(pack.prologue[i] || {}) }));
}

export function getLocalizedFinalUnlockSteps(lang = getLang()) {
  const pack = getStoryPack(lang);
  if (!pack?.finalUnlock) return FINAL_UNLOCK_STEPS;
  return FINAL_UNLOCK_STEPS.map((step, i) => ({ ...step, ...(pack.finalUnlock[i] || {}) }));
}

export function getLocalizedEpilogueSteps(lang = getLang()) {
  const pack = getStoryPack(lang);
  if (!pack?.epilogue) return EPILOGUE_STEPS;
  return EPILOGUE_STEPS.map((step, i) => ({ ...step, ...(pack.epilogue[i] || {}) }));
}

export function getLocalizedInPlayCue(cueId, lang = getLang()) {
  const base = INPLAY_STORY_CUES[cueId];
  if (!base) return null;
  return { ...base, text: getInPlayCueText(cueId, base.text, lang) };
}

export function getLocalizedRizuLine(category, index = 0, lang = getLang()) {
  const raw = RIZU_GENERIC_LINES[category];
  const fallback = Array.isArray(raw) ? raw[index % raw.length] : (raw || '');
  return getRizuGenericLine(category, index, fallback, lang);
}

/**
 * Build pre-stage story steps (Chapter card on first area entry + Stage pre-play lines on first stage entry).
 * Returns [] if everything has already been seen (so retries/replays never force long dialogues!).
 */
export function buildPreStageStorySteps(stage, songMeta, storyFlags, { includeEvenIfSeen = false, lang = getLang() } = {}) {
  const steps = [];
  const ch = getLocalizedChapter(stage.area, lang);
  const st = STAGE_STORIES[stage.number];
  if (!st || !ch) return steps;

  const needChapterCard = stage.number === 12
    ? (includeEvenIfSeen || !storyFlags?.seenFinalChapter)
    : (includeEvenIfSeen || !storyFlags?.seenChapters?.[stage.area]);

  const needStageIntro = includeEvenIfSeen || !storyFlags?.seenStageIntros?.[stage.number];

  if (needChapterCard) {
    if (stage.number === 12) {
      const fc = getLocalizedFinalChapter(lang);
      steps.push({
        kind: 'card',
        kicker: fc.numeral,
        title: fc.title,
        sub: fc.sub,
        body: fc.body,
        accent: fc.accent,
        backdrop: fc.backdrop,
        still: true,
        mood: 'vibrant',
        leftChar: null
      });
    } else {
      steps.push({
        kind: 'card',
        kicker: ch.numeral,
        title: ch.title,
        sub: ch.sub,
        body: ch.body,
        accent: ch.accent,
        backdrop: ch.backdrop,
        mood: 'mono',
        leftChar: 'rizu',
        leftExpr: ch.rizuExpr || 'normal'
      });
    }
  }

  if (needStageIntro) {
    const sep = lang !== 'ja' ? ' · ' : ' ／ ';
    const stageKicker = `STAGE ${String(stage.number).padStart(2, '0')} — ${stage.name}${sep}♪ ${songMeta?.title || ''}`;
    const locPre = getStoryPack(lang)?.stages?.[stage.number]?.pre || null;
    st.pre.forEach((line, idx) => {
      steps.push({
        kind: 'dialogue',
        kicker: stageKicker,
        speaker: line.speaker,
        text: (locPre && locPre[idx]) || line.text,
        accent: ch.accent,
        backdrop: stage.number === 12 ? STORY_STILLS.finalSession : ch.backdrop,
        still: stage.number === 12,
        mood: stage.number === 12 ? 'vibrant' : 'mono',
        leftChar: 'rizu',
        leftExpr: line.expr || 'normal',
        ctaLabel: idx === st.pre.length - 1 ? t('storyPlayStartHtml', null, lang) : undefined
      });
    });
  }

  return steps;
}

/**
 * Build post-stage story steps after an official stage clear.
 * Combines:
 * 1) Newly encountered participated character interactions (excluding NOVA, who speaks live in Stage 12)
 * 2) Stage clear dialogue (on first clear of that stage)
 * 3) Area complete card (on first completion of Area 0 / 1 / 2)
 * 4) Final Stage Unlocked sequence (whichever of S10/S11 completes both S10 & S11)
 */
export function buildPostStageStorySteps(stage, songMeta, {
  participatedChars = [],
  storyFlags = {},
  records = {},
  includeStageClear = false,
  lang = getLang()
}) {
  const steps = [];
  const ch = getLocalizedChapter(stage.area, lang);
  const st = STAGE_STORIES[stage.number];
  const stageKicker = `STAGE ${String(stage.number).padStart(2, '0')} CLEAR — ${stage.name}`;

  // 1. Character interactions (only for characters who ACTUALLY participated in this run & haven't been seen yet)
  const pack = getStoryPack(lang);
  const newInteractions = [];
  for (const charId of participatedChars) {
    if (charId === 'nova') continue; // NOVA's dialogue happens live on Stage 12 join
    if (!storyFlags?.seenInteractions?.[charId] && CHARACTER_INTERACTIONS[charId]) {
      newInteractions.push(charId);
      const inter = CHARACTER_INTERACTIONS[charId];
      const locInter = pack?.interactions?.[charId] || null;
      const charInfo = getLocalizedCharacter(charId, lang);
      inter.lines.forEach((line, idx) => {
        steps.push({
          kind: 'dialogue',
          kicker: `SESSION TALK — ${charInfo?.name || charId}`,
          speaker: line.speaker,
          text: (locInter?.lines?.[idx]) || line.text,
          accent: CHARACTERS[charId]?.accent || ch.accent,
          backdrop: inter.backdrop || ch.backdrop,
          still: Boolean(inter.still),
          mood: 'vibrant',
          leftChar: 'rizu',
          leftExpr: line.rizuExpr || 'normal',
          rightChar: charId
        });
      });
    }
  }

  // 2. Stage clear story
  const showClear = includeStageClear || !storyFlags?.seenStageClears?.[stage.number];
  if (showClear && st?.clear?.length) {
    const locClear = pack?.stages?.[stage.number]?.clear || null;
    st.clear.forEach((line, idx) => {
      steps.push({
        kind: 'dialogue',
        kicker: stageKicker,
        speaker: line.speaker,
        text: (locClear && locClear[idx]) || line.text,
        accent: ch.accent,
        backdrop: line.backdrop || ch.backdrop,
        still: Boolean(line.still),
        mood: 'vibrant',
        leftChar: line.leftChar === null ? null : 'rizu',
        leftExpr: line.expr || 'happy'
      });
    });
  }

  // 3. Area Complete card (Area 0 -> S03, Area 1 -> S06, Area 2 -> S09; checks all 3 stages in area cleared)
  let unlockedAreaComplete = null;
  if (stage.area <= 2) {
    const base = stage.area * 3 + 1;
    const allThreeCleared = Boolean(records[base]?.clear && records[base + 1]?.clear && records[base + 2]?.clear);
    if (allThreeCleared && !storyFlags?.seenAreaCompletes?.[stage.area]) {
      unlockedAreaComplete = stage.area;
      const acBase = AREA_COMPLETE_SCENES[stage.area];
      const ac = pack ? { ...acBase, ...(pack.areaComplete?.[stage.area] || {}) } : acBase;
      steps.push({
        kind: 'card',
        kicker: ac.kicker,
        title: ac.title,
        body: ac.body,
        accent: ac.accent,
        backdrop: ac.backdrop,
        mood: 'vibrant',
        leftChar: 'rizu',
        leftExpr: ac.rizuExpr || 'happy'
      });
    }
  }

  // 4. Final Stage Unlocked (triggers cleanly regardless of whether S10 or S11 was cleared second!)
  let unlockedFinal = false;
  if ((stage.number === 10 || stage.number === 11) && records[10]?.clear && records[11]?.clear && !storyFlags?.seenFinalUnlock) {
    unlockedFinal = true;
    steps.push(...getLocalizedFinalUnlockSteps(lang));
  }

  return {
    steps,
    newInteractions,
    showClear,
    unlockedAreaComplete,
    unlockedFinal
  };
}

/**
 * Get the exact Rizu quote (with matching expression) to show inside the Results panel (Failure or Clear summary).
 */
export function getResultStoryQuote(stage, { clear, unmetSummary, participatedChars = [], lang = getLang() }) {
  const pack = getStoryPack(lang);
  if (!clear) {
    if (stage.number === 12) {
      return {
        speaker: 'rizu',
        expr: 'serious',
        text: pack ? pack.resultQuotes.fail12 : '「まだ届いてない音がある。……大丈夫。もう一回、ちゃんとつなごう。」'
      };
    }
    if (unmetSummary?.missingLinks?.length > 0) {
      return {
        speaker: 'rizu',
        expr: 'serious',
        text: pack ? pack.resultQuotes.failLink : '「まだ音が足りないか、うまく重なってないみたい。次はつないでみせる。」'
      };
    }
    return {
      speaker: 'rizu',
      expr: 'serious',
      text: pack ? pack.resultQuotes.failGeneral : '「んー、まだ噛み合ってないね。もう一回いこ。」'
    };
  }

  // On clear, show Rizu's final clear line with its matching expression
  const st = STAGE_STORIES[stage.number];
  const clearLines = st?.clear || [];
  const locClear = pack?.stages?.[stage.number]?.clear || null;
  let lastIdx = -1;
  clearLines.forEach((l, idx) => {
    if (l.speaker === 'rizu') lastIdx = idx;
  });
  if (lastIdx >= 0) {
    const last = clearLines[lastIdx];
    return {
      speaker: 'rizu',
      expr: last.expr || 'happy',
      text: (locClear && locClear[lastIdx]) || last.text
    };
  }
  if (stage.number === 12 && participatedChars.includes('nova')) {
    return {
      speaker: 'nova',
      text: pack ? pack.resultQuotes.novaClear : '「いいビートだね。私も混ぜて。」'
    };
  }
  return {
    speaker: 'rizu',
    expr: stage.number === 12 ? 'gentle' : 'happy',
    text: pack ? pack.resultQuotes.clearFallback : '「よし、つながった。」'
  };
}

/**
 * Build interactive Story Archive items for replay modal.
 */
export function getStoryArchiveCatalog(storyFlags = {}, records = {}, testMode = false, lang = getLang()) {
  const pack = getStoryPack(lang);
  const cleared12 = Boolean(records[12]?.clear);
  const items = [
    {
      id: 'prologue',
      category: 'MAIN',
      title: pack ? pack.archive.prologueTitle : 'オープニング「MY BEAT / SILENT FADE」',
      sub: pack ? pack.archive.prologueSub : '物語のはじまり',
      unlocked: true,
      steps: getLocalizedPrologueSteps(lang)
    }
  ];

  for (let area = 0; area < CHAPTERS.length; area++) {
    const ch = getLocalizedChapter(area, lang);
    const unlocked = testMode || Boolean(storyFlags?.seenChapters?.[ch.area]);
    items.push({
      id: `chapter-${ch.area}`,
      category: 'CHAPTER',
      title: pack ? `${ch.numeral} — ${ch.title}` : ch.title,
      sub: ch.sub,
      unlocked,
      steps: [{
        kind: 'card',
        kicker: ch.numeral,
        title: ch.title,
        sub: ch.sub,
        body: ch.body,
        accent: ch.accent,
        backdrop: ch.backdrop,
        mood: 'vibrant',
        leftChar: 'rizu',
        leftExpr: ch.rizuExpr || 'normal'
      }]
    });
  }

  items.push({
    id: 'final-unlock',
    category: 'MAIN',
    title: pack ? pack.archive.finalUnlockTitle : 'FINAL STAGE UNLOCKED',
    sub: pack ? pack.archive.finalUnlockSub : '4つの地区をつなぐ最後のセッションへ',
    unlocked: testMode || Boolean(storyFlags?.seenFinalUnlock) || cleared12,
    steps: getLocalizedFinalUnlockSteps(lang)
  });

  items.push({
    id: 'epilogue',
    category: 'MAIN',
    title: pack ? pack.archive.epilogueTitle : 'エンディング「NEXT BEAT」',
    sub: pack ? pack.archive.epilogueSub : 'FINAL FESTIVAL COMPLETE',
    unlocked: testMode || cleared12 || Boolean(storyFlags?.seenEnding),
    steps: getLocalizedEpilogueSteps(lang),
    isEnding: true
  });

  for (const inter of Object.values(CHARACTER_INTERACTIONS)) {
    const unlocked = testMode || Boolean(storyFlags?.seenInteractions?.[inter.id]) || (inter.id === 'nova' && cleared12);
    const locInter = pack?.interactions?.[inter.id] || null;
    const charInfo = getLocalizedCharacter(inter.id, lang);
    items.push({
      id: `talk-${inter.id}`,
      category: 'TALK',
      title: locInter?.title || inter.title,
      sub: locInter?.stageHint || inter.stageHint,
      unlocked,
      steps: inter.lines.map((line, idx) => ({
        kind: 'dialogue',
        kicker: `SESSION TALK — ${charInfo?.name || inter.id}`,
        speaker: line.speaker,
        text: (locInter?.lines?.[idx]) || line.text,
        accent: CHARACTERS[inter.id]?.accent || '#ff4fa8',
        backdrop: inter.backdrop,
        still: Boolean(inter.still),
        mood: 'vibrant',
        leftChar: 'rizu',
        leftExpr: line.rizuExpr || 'normal',
        rightChar: inter.id
      }))
    });
  }

  return items;
}
