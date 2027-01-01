// ビート横丁 Ver.4.0 — Separated Version Management, Calibration Settings, Per-Route Records & Unmet Condition Analysis
import { getLang, normalizeLang, getLinkName, getObjectLabel } from './i18n.js';

export const APP_VERSION = 'Ver.4.0';
export const AUDIO_ENGINE_VERSION = '4.0.0';
export const SONG_DATA_VERSION = '4.0.0';
export const CHART_VERSION = '4.0.0';
export const CURRENT_SCORE_VERSION = 40;
export const SAVE_FORMAT_VERSION = 4;
export const LEGACY_VERSION_CUTOFF = 40; // Ver.1 / Ver.2 / Ver.3.0 / Ver.3.1 are archived cleanly as LEGACY
export const ranks = ['S', 'A', 'B', 'C', 'D'];

export const DEFAULT_SETTINGS = {
  visualOffsetMs: 0,
  judgeOffsetMs: 0,
  masterVol: 0.85,
  bgmVol: 0.82,
  playerVol: 0.96,
  sfxVol: 0.72
};

export const isUnlocked = (number, records) => {
  if (number === 1) return true;
  if (number === 2) return !!records[1]?.clear;
  const offset = (number - 1) % 3, base = number - offset;
  if (offset === 2) return !!records[base]?.clear && !!records[base + 1]?.clear;
  return !!records[base - 1]?.clear;
};

export const rankFor = (score, thresholds) => ranks[thresholds.findIndex(value => score >= value)] ?? 'D';

const hasSet = value => value instanceof Set ? value : new Set(Array.isArray(value) ? value : []);

/**
 * Inspect exact live stage progress against stage.goals and return accurate unmet conditions.
 * Never reports an already-opened link or already-restored target as missing.
 */
export function analyzeUnmetConditions(stage, { restored, opened, parts, selectedRoute = null } = {}) {
  const lang = getLang();
  const isEn = lang === 'en';
  const isEs = lang === 'es';
  const isPtBr = lang === 'pt-BR';
  const isZhTw = lang === 'zh-TW';
  const isKoKr = lang === 'ko-KR';
  const restoredSet = hasSet(restored);
  const openedSet = hasSet(opened);
  const currentRoles = parts instanceof Map ? parts.size : (Number.isFinite(parts) ? parts : 0);
  const currentRestored = restoredSet.size;
  const goals = Array.isArray(stage?.goals) && stage.goals.length ? stage.goals : [{ hits: [], opened: [], minRoles: 0, minRestored: 0 }];

  const evaluateGoal = (goal, idx) => {
    const reqLinks = Array.isArray(goal.opened) ? goal.opened : [];
    const reqHits = Array.isArray(goal.hits) ? goal.hits : [];
    const needRestored = Math.max(0, goal.minRestored || 0);
    const needRoles = Math.max(0, goal.minRoles || 0);

    const openedLinks = reqLinks
      .filter(id => openedSet.has(id))
      .map(id => stage.links.find(l => l.id === id))
      .filter(Boolean);
    const missingLinks = reqLinks
      .filter(id => !openedSet.has(id))
      .map(id => {
        const link = stage.links.find(l => l.id === id);
        if (!link) return { id, name: id, missingPairLabels: [] };
        const missingPairLabels = link.pair
          .filter(oid => !restoredSet.has(oid))
          .map(oid => getObjectLabel(stage, oid, lang));
        return { id: link.id, name: getLinkName(stage, link, lang), missingPairLabels };
      });

    const restoredTargets = reqHits
      .filter(id => restoredSet.has(id))
      .map(id => stage.byId?.[id])
      .filter(Boolean);
    const missingTargets = reqHits
      .filter(id => !restoredSet.has(id))
      .map(id => {
        const obj = stage.byId?.[id];
        const gateLink = obj?.gate ? stage.links.find(l => l.id === obj.gate) : null;
        const gateOpen = !obj?.gate || openedSet.has(obj.gate);
        return {
          id,
          label: getObjectLabel(stage, obj || id, lang),
          gateId: obj?.gate || null,
          gateName: gateLink ? getLinkName(stage, gateLink, lang) : null,
          gateOpen,
          isFinal: id === reqHits[reqHits.length - 1]
        };
      });

    const remainRestored = Math.max(0, needRestored - currentRestored);
    const remainRoles = Math.max(0, needRoles - currentRoles);
    const unmetCount = missingLinks.length + missingTargets.length + (remainRestored > 0 ? 1 : 0) + (remainRoles > 0 ? 1 : 0);
    const progressScore = openedLinks.length * 4 + restoredTargets.length * 3 - unmetCount;

    return {
      goalIndex: idx,
      reqLinks,
      reqHits,
      openedLinks,
      missingLinks,
      restoredTargets,
      missingTargets,
      needRestored,
      currentRestored,
      remainRestored,
      needRoles,
      currentRoles,
      remainRoles,
      unmetCount,
      progressScore,
      satisfied: unmetCount === 0
    };
  };

  let chosen = null;
  if (selectedRoute && Array.isArray(stage?.routeChoices)) {
    const rc = stage.routeChoices.find(choice => choice.id === selectedRoute);
    if (rc && Number.isInteger(rc.goalIndex) && goals[rc.goalIndex]) {
      chosen = evaluateGoal(goals[rc.goalIndex], rc.goalIndex);
    }
  }
  if (!chosen) {
    const evaluated = goals.map((g, i) => evaluateGoal(g, i));
    evaluated.sort((a, b) => a.unmetCount - b.unmetCount || b.progressScore - a.progressScore);
    chosen = evaluated[0];
  }

  const alreadyDone = [];
  const unmetItems = [];

  for (const link of chosen.openedLinks) {
    const lname = getLinkName(stage, link, lang);
    alreadyDone.push(isKoKr ? `「${lname}」 개방 완료 ✓` : isZhTw ? `「${lname}」已開放 ✓` : isPtBr ? `${lname} liberado ✓` : isEs ? `${lname} desbloqueado ✓` : isEn ? `${lname} unlocked ✓` : `「${lname}」開放済み ✓`);
  }
  for (const obj of chosen.restoredTargets) {
    const olabel = getObjectLabel(stage, obj, lang);
    alreadyDone.push(isKoKr ? `「${olabel}」 부활 완료 ✓` : isZhTw ? `「${olabel}」已復甦 ✓` : isPtBr ? `${olabel} restaurado ✓` : isEs ? `${olabel} restaurado ✓` : isEn ? `${olabel} restored ✓` : `「${olabel}」復活済み ✓`);
  }
  if (chosen.needRestored > 0 && chosen.remainRestored === 0) {
    alreadyDone.push(isKoKr
      ? `부활 대상 수 ${chosen.currentRestored}/${chosen.needRestored} 달성 ✓`
      : isZhTw
        ? `復甦目標數 ${chosen.currentRestored}/${chosen.needRestored} 達成 ✓`
        : isPtBr
          ? `Alvos restaurados ${chosen.currentRestored}/${chosen.needRestored} ✓`
          : isEs
            ? `Objetivos restaurados ${chosen.currentRestored}/${chosen.needRestored} ✓`
            : isEn
              ? `Restored targets ${chosen.currentRestored}/${chosen.needRestored} ✓`
              : `復活対象数 ${chosen.currentRestored}/${chosen.needRestored} 達成 ✓`);
  }
  if (chosen.needRoles > 0 && chosen.remainRoles === 0) {
    alreadyDone.push(isKoKr
      ? `음악 파트 수 ${chosen.currentRoles}/${chosen.needRoles} 달성 ✓`
      : isZhTw
        ? `音樂聲部數 ${chosen.currentRoles}/${chosen.needRoles} 達成 ✓`
        : isPtBr
          ? `Partes musicais ${chosen.currentRoles}/${chosen.needRoles} ✓`
          : isEs
            ? `Partes instrumentales ${chosen.currentRoles}/${chosen.needRoles} ✓`
            : isEn
              ? `Instrument parts ${chosen.currentRoles}/${chosen.needRoles} ✓`
              : `音楽パート数 ${chosen.currentRoles}/${chosen.needRoles} 達成 ✓`);
  }

  for (const ml of chosen.missingLinks) {
    if (isKoKr) {
      const pairHint = ml.missingPairLabels.length
        ? ` (필요 대상: ${ml.missingPairLabels.join(' · ')})`
        : '';
      unmetItems.push(`미성립 필수 링크: 「${ml.name}」${pairHint}`);
    } else if (isZhTw) {
      const pairHint = ml.missingPairLabels.length
        ? `（需要目標：${ml.missingPairLabels.join('・')}）`
        : '';
      unmetItems.push(`尚未成立的必要連線：「${ml.name}」${pairHint}`);
    } else if (isPtBr) {
      const pairHint = ml.missingPairLabels.length
        ? ` (Falta: ${ml.missingPairLabels.join(', ')})`
        : '';
      unmetItems.push(`Link obrigatório pendente: ${ml.name}${pairHint}`);
    } else if (isEs) {
      const pairHint = ml.missingPairLabels.length
        ? ` (Falta: ${ml.missingPairLabels.join(', ')})`
        : '';
      unmetItems.push(`Falta link requerido: ${ml.name}${pairHint}`);
    } else if (isEn) {
      const pairHint = ml.missingPairLabels.length
        ? ` (Need: ${ml.missingPairLabels.join(', ')})`
        : '';
      unmetItems.push(`Missing Required Link: ${ml.name}${pairHint}`);
    } else {
      const pairHint = ml.missingPairLabels.length
        ? `（必要対象：${ml.missingPairLabels.join('・')}）`
        : '';
      unmetItems.push(`未成立の必須リンク：「${ml.name}」${pairHint}`);
    }
  }
  for (const mt of chosen.missingTargets) {
    if (isKoKr) {
      const roleTag = mt.isFinal ? '미부활 최종 대상' : '미부활 필수 대상';
      if (mt.gateName && !mt.gateOpen) {
        unmetItems.push(`${roleTag}: 「${mt.label}」 (먼저 「${mt.gateName}」 개방 필요)`);
      } else if (mt.gateName && mt.gateOpen) {
        unmetItems.push(`${roleTag}: 「${mt.label}」 (구역 개방 완료 · 프레이즈 연주로 부활)`);
      } else {
        unmetItems.push(`${roleTag}: 「${mt.label}」`);
      }
    } else if (isZhTw) {
      const roleTag = mt.isFinal ? '尚未復甦的最終目標' : '尚未復甦的必要目標';
      if (mt.gateName && !mt.gateOpen) {
        unmetItems.push(`${roleTag}：「${mt.label}」（請先開放「${mt.gateName}」）`);
      } else if (mt.gateName && mt.gateOpen) {
        unmetItems.push(`${roleTag}：「${mt.label}」（區域已開放・演奏其樂句即可復甦）`);
      } else {
        unmetItems.push(`${roleTag}：「${mt.label}」`);
      }
    } else if (isPtBr) {
      const roleTag = mt.isFinal ? 'Alvo final não restaurado' : 'Alvo obrigatório não restaurado';
      if (mt.gateName && !mt.gateOpen) {
        unmetItems.push(`${roleTag}: ${mt.label} (Abra ${mt.gateName} primeiro)`);
      } else if (mt.gateName && mt.gateOpen) {
        unmetItems.push(`${roleTag}: ${mt.label} (Área aberta — toque a frase dele)`);
      } else {
        unmetItems.push(`${roleTag}: ${mt.label}`);
      }
    } else if (isEs) {
      const roleTag = mt.isFinal ? 'Objetivo final sin restaurar' : 'Objetivo requerido sin restaurar';
      if (mt.gateName && !mt.gateOpen) {
        unmetItems.push(`${roleTag}: ${mt.label} (Abre ${mt.gateName} primero)`);
      } else if (mt.gateName && mt.gateOpen) {
        unmetItems.push(`${roleTag}: ${mt.label} (Zona abierta — toca su frase)`);
      } else {
        unmetItems.push(`${roleTag}: ${mt.label}`);
      }
    } else if (isEn) {
      const roleTag = mt.isFinal ? 'Unrestored Final Target' : 'Unrestored Required Target';
      if (mt.gateName && !mt.gateOpen) {
        unmetItems.push(`${roleTag}: ${mt.label} (Unlock ${mt.gateName} first)`);
      } else if (mt.gateName && mt.gateOpen) {
        unmetItems.push(`${roleTag}: ${mt.label} (Area open — hit its phrase to restore)`);
      } else {
        unmetItems.push(`${roleTag}: ${mt.label}`);
      }
    } else {
      const roleTag = mt.isFinal ? '未復活の最終対象' : '未復活の必須対象';
      if (mt.gateName && !mt.gateOpen) {
        unmetItems.push(`${roleTag}：「${mt.label}」（まず「${mt.gateName}」を開放）`);
      } else if (mt.gateName && mt.gateOpen) {
        unmetItems.push(`${roleTag}：「${mt.label}」（エリア開放済み・フレーズ演奏で復活）`);
      } else {
        unmetItems.push(`${roleTag}：「${mt.label}」`);
      }
    }
  }
  if (chosen.needRestored > 0 && chosen.remainRestored > 0) {
    unmetItems.push(isKoKr
      ? `부활 대상 수 부족: 현재 ${chosen.currentRestored} / 필요 ${chosen.needRestored} (${chosen.remainRestored}개 더 필요)`
      : isZhTw
        ? `復甦目標數不足：目前 ${chosen.currentRestored} / 需求 ${chosen.needRestored}（還差 ${chosen.remainRestored} 個目標）`
        : isPtBr
          ? `Faltam alvos restaurados: ${chosen.currentRestored} / ${chosen.needRestored} (faltam ${chosen.remainRestored})`
          : isEs
            ? `Faltan objetivos restaurados: ${chosen.currentRestored} / ${chosen.needRestored} (faltan ${chosen.remainRestored})`
            : isEn
              ? `Not enough restored targets: ${chosen.currentRestored} / ${chosen.needRestored} (${chosen.remainRestored} more needed)`
              : `復活対象数が不足：現在 ${chosen.currentRestored} / 必要 ${chosen.needRestored}（あと ${chosen.remainRestored} 対象）`);
  }
  if (chosen.needRoles > 0 && chosen.remainRoles > 0) {
    unmetItems.push(isKoKr
      ? `음악 파트 수 부족: 현재 ${chosen.currentRoles} / 필요 ${chosen.needRoles} (${chosen.remainRoles}개 파트 더 필요)`
      : isZhTw
        ? `音樂聲部數不足：目前 ${chosen.currentRoles} / 需求 ${chosen.needRoles}（還差 ${chosen.remainRoles} 個聲部）`
        : isPtBr
          ? `Faltam partes musicais: ${chosen.currentRoles} / ${chosen.needRoles} (faltam ${chosen.remainRoles})`
          : isEs
            ? `Faltan partes instrumentales: ${chosen.currentRoles} / ${chosen.needRoles} (faltan ${chosen.remainRoles})`
            : isEn
              ? `Not enough instrument parts: ${chosen.currentRoles} / ${chosen.needRoles} (${chosen.remainRoles} more needed)`
              : `音楽パート数が不足：現在 ${chosen.currentRoles} / 必要 ${chosen.needRoles}（あと ${chosen.remainRoles} パート）`);
  }

  let headline = isKoKr ? '악곡 종료: 클리어 조건 미달성' : isZhTw ? '曲目結束：尚未達成過關條件' : isPtBr ? 'Fim da faixa: condições não cumpridas' : isEs ? 'Fin del tema: condiciones sin cumplir' : isEn ? 'Song Ended: Clear conditions unmet' : '楽曲終了：クリア条件が未達成';
  let nextAdvice = isKoKr
    ? '각 프레이즈를 정확하게 연주해 남은 클리어 조건을 달성해 보세요.'
    : isZhTw
      ? '演奏各個樂句，完成尚未達成的過關條件吧。'
      : isPtBr
        ? 'Toque cada frase com precisão para concluir as metas pendentes.'
        : isEs
          ? 'Toca cada frase con precisión para completar las metas pendientes.'
          : isEn
            ? 'Hit each phrase cleanly to finish the remaining clear goals.'
            : '各フレーズを演奏して未達成のクリア条件を完了しよう';

  if (chosen.satisfied) {
    headline = isKoKr ? '클리어 조건 달성' : isZhTw ? '過關條件達成' : isPtBr ? 'Todas as condições cumpridas' : isEs ? 'Todas las condiciones cumplidas' : isEn ? 'All Clear Conditions Met' : 'クリア条件達成';
    nextAdvice = isKoKr ? '모든 클리어 조건을 달성했습니다!' : isZhTw ? '已達成所有過關條件！' : isPtBr ? 'Você concluiu todas as condições!' : isEs ? '¡Completaste todas las condiciones!' : isEn ? 'All clear conditions completed!' : '全クリア条件を達成しました';
  } else if (chosen.missingLinks.length === 0 && chosen.missingTargets.length === 0 && chosen.remainRestored > 0) {
    if (isKoKr) {
      const openedName = chosen.openedLinks.map(l => `「${getLinkName(stage, l, lang)}」`).join(' · ');
      headline = `악곡 종료: 부활 대상 ${chosen.remainRestored}개 부족 (${chosen.currentRestored}/${chosen.needRestored})`;
      nextAdvice = openedName
        ? `${openedName} 개방 완료! 대상을 ${chosen.remainRestored}개 더 부활시키면 클리어입니다`
        : `대상을 ${chosen.remainRestored}개 더 부활시키면 클리어입니다`;
    } else if (isZhTw) {
      const openedName = chosen.openedLinks.map(l => `「${getLinkName(stage, l, lang)}」`).join('・');
      headline = `曲目結束：復甦目標還差 ${chosen.remainRestored} 個（${chosen.currentRestored}/${chosen.needRestored}）`;
      nextAdvice = openedName
        ? `${openedName}已開放！再復甦 ${chosen.remainRestored} 個目標即可過關`
        : `再復甦 ${chosen.remainRestored} 個目標即可過關`;
    } else if (isPtBr) {
      const openedName = chosen.openedLinks.map(l => getLinkName(stage, l, lang)).join(' e ');
      headline = `Fim da faixa: faltam ${chosen.remainRestored} alvo(s) (${chosen.currentRestored}/${chosen.needRestored})`;
      nextAdvice = openedName
        ? `${openedName} já está aberto! Restaure mais ${chosen.remainRestored} alvo(s).`
        : `Restaure mais ${chosen.remainRestored} alvo(s) para concluir a fase.`;
    } else if (isEs) {
      const openedName = chosen.openedLinks.map(l => getLinkName(stage, l, lang)).join(' y ');
      headline = `Fin del tema: faltan ${chosen.remainRestored} objetivo(s) (${chosen.currentRestored}/${chosen.needRestored})`;
      nextAdvice = openedName
        ? `¡${openedName} ya está abierto! Restaura ${chosen.remainRestored} objetivo(s) más.`
        : `Restaura ${chosen.remainRestored} objetivo(s) más para superar el escenario.`;
    } else if (isEn) {
      const openedName = chosen.openedLinks.map(l => getLinkName(stage, l, lang)).join(' & ');
      headline = `Song Ended: Need ${chosen.remainRestored} more restored target(s) (${chosen.currentRestored}/${chosen.needRestored})`;
      nextAdvice = openedName
        ? `${openedName} is open! Restore ${chosen.remainRestored} more target(s) to clear.`
        : `Restore ${chosen.remainRestored} more target(s) to clear.`;
    } else {
      const openedName = chosen.openedLinks.map(l => `「${l.name}」`).join('・');
      headline = `楽曲終了：復活対象数があと ${chosen.remainRestored} 対象不足（${chosen.currentRestored}/${chosen.needRestored}）`;
      nextAdvice = openedName
        ? `${openedName}は開放済み！あと ${chosen.remainRestored} 対象を復活させよう`
        : `あと ${chosen.remainRestored} 対象を復活させよう`;
    }
  } else if (chosen.missingLinks.length === 0 && chosen.missingTargets.length > 0) {
    const target = chosen.missingTargets[0];
    if (isKoKr) {
      const openedName = chosen.openedLinks.map(l => `「${getLinkName(stage, l, lang)}」`).join(' · ');
      headline = `악곡 종료: ${target.isFinal ? '최종 대상' : '필수 대상'} 「${target.label}」 미부활`;
      nextAdvice = openedName
        ? `${openedName} 개방 완료! 다음 시도에서 「${target.label}」 프레이즈를 연주해 부활시키세요`
        : `다음 시도에서 「${target.label}」 프레이즈를 연주해 부활시키세요`;
    } else if (isZhTw) {
      const openedName = chosen.openedLinks.map(l => `「${getLinkName(stage, l, lang)}」`).join('・');
      headline = `曲目結束：${target.isFinal ? '最終目標' : '必要目標'}「${target.label}」尚未復甦`;
      nextAdvice = openedName
        ? `${openedName}已開放！下次集中演奏「${target.label}」的樂句吧`
        : `下次集中演奏「${target.label}」的樂句即可復甦`;
    } else if (isPtBr) {
      const openedName = chosen.openedLinks.map(l => getLinkName(stage, l, lang)).join(' e ');
      headline = `Fim da faixa: ${target.isFinal ? 'alvo final' : 'alvo obrigatório'} "${target.label}" não restaurado`;
      nextAdvice = openedName
        ? `${openedName} já está aberto! Acerte "${target.label}" na próxima tentativa.`
        : `Acerte "${target.label}" na próxima tentativa para restaurá-lo.`;
    } else if (isEs) {
      const openedName = chosen.openedLinks.map(l => getLinkName(stage, l, lang)).join(' y ');
      headline = `Fin del tema: ${target.isFinal ? 'objetivo final' : 'objetivo'} "${target.label}" sin restaurar`;
      nextAdvice = openedName
        ? `¡${openedName} ya está abierto! Toca "${target.label}" en tu próximo intento.`
        : `Toca "${target.label}" en tu próximo intento para restaurarlo.`;
    } else if (isEn) {
      const openedName = chosen.openedLinks.map(l => getLinkName(stage, l, lang)).join(' & ');
      headline = `Song Ended: ${target.isFinal ? 'Final target' : 'Required target'} "${target.label}" not restored`;
      nextAdvice = openedName
        ? `${openedName} is open! Hit "${target.label}" on your next run to restore it.`
        : `Hit "${target.label}" on your next run to restore it.`;
    } else {
      const openedName = chosen.openedLinks.map(l => `「${l.name}」`).join('・');
      headline = `楽曲終了：${target.isFinal ? '最終対象' : '必須対象'}「${target.label}」が未復活`;
      nextAdvice = openedName
        ? `${openedName}は開放済み！次は「${target.label}」のフレーズを復活させよう`
        : `次は「${target.label}」のフレーズを復活させよう`;
    }
  } else if (chosen.missingLinks.length > 0) {
    const first = chosen.missingLinks[0];
    if (isKoKr) {
      headline = `악곡 종료: 필수 링크 「${first.name}」 미성립`;
      const pairStep = first.missingPairLabels.length
        ? `「${first.missingPairLabels.join('」「')}」 부활로 「${first.name}」 개방`
        : `「${first.name}」 링크 완성`;
      if (chosen.remainRestored > 0) {
        nextAdvice = `${pairStep} (클리어에 총 ${chosen.needRestored}개 필요 · ${chosen.remainRestored}개 부족)`;
      } else if (chosen.missingTargets.length > 0) {
        const finalTarget = chosen.missingTargets[chosen.missingTargets.length - 1];
        nextAdvice = `${pairStep} → 마지막으로 「${finalTarget.label}」 부활`;
      } else {
        nextAdvice = pairStep;
      }
    } else if (isZhTw) {
      headline = `曲目結束：必要連線「${first.name}」尚未成立`;
      const pairStep = first.missingPairLabels.length
        ? `復甦「${first.missingPairLabels.join('」「')}」來開放「${first.name}」`
        : `完成「${first.name}」的連線`;
      if (chosen.remainRestored > 0) {
        nextAdvice = `${pairStep}（過關需累計 ${chosen.needRestored} 個目標，還差 ${chosen.remainRestored} 個）`;
      } else if (chosen.missingTargets.length > 0) {
        const finalTarget = chosen.missingTargets[chosen.missingTargets.length - 1];
        nextAdvice = `${pairStep} → 最後復甦「${finalTarget.label}」`;
      } else {
        nextAdvice = pairStep;
      }
    } else if (isPtBr) {
      headline = `Fim da faixa: faltou abrir o link "${first.name}"`;
      const pairStep = first.missingPairLabels.length
        ? `Restaure ${first.missingPairLabels.join(' e ')} para abrir ${first.name}`
        : `Complete o link ${first.name}`;
      if (chosen.remainRestored > 0) {
        nextAdvice = `${pairStep} (${chosen.needRestored} alvos no total; faltam ${chosen.remainRestored})`;
      } else if (chosen.missingTargets.length > 0) {
        const finalTarget = chosen.missingTargets[chosen.missingTargets.length - 1];
        nextAdvice = `${pairStep} → depois restaure ${finalTarget.label}`;
      } else {
        nextAdvice = pairStep;
      }
    } else if (isEs) {
      headline = `Fin del tema: falta abrir el link "${first.name}"`;
      const pairStep = first.missingPairLabels.length
        ? `Restaura ${first.missingPairLabels.join(' y ')} para abrir ${first.name}`
        : `Completa el enlace ${first.name}`;
      if (chosen.remainRestored > 0) {
        nextAdvice = `${pairStep} (${chosen.needRestored} objetivos en total; faltan ${chosen.remainRestored})`;
      } else if (chosen.missingTargets.length > 0) {
        const finalTarget = chosen.missingTargets[chosen.missingTargets.length - 1];
        nextAdvice = `${pairStep} → luego restaura ${finalTarget.label}`;
      } else {
        nextAdvice = pairStep;
      }
    } else if (isEn) {
      headline = `Song Ended: Required Link "${first.name}" not opened`;
      const pairStep = first.missingPairLabels.length
        ? `Restore ${first.missingPairLabels.join(' & ')} to unlock ${first.name}`
        : `Complete the ${first.name} link`;
      if (chosen.remainRestored > 0) {
        nextAdvice = `${pairStep} (${chosen.needRestored} restored targets total; ${chosen.remainRestored} more needed)`;
      } else if (chosen.missingTargets.length > 0) {
        const finalTarget = chosen.missingTargets[chosen.missingTargets.length - 1];
        nextAdvice = `${pairStep} → then restore ${finalTarget.label}`;
      } else {
        nextAdvice = pairStep;
      }
    } else {
      headline = `楽曲終了：必須リンク「${first.name}」が未成立`;
      const pairStep = first.missingPairLabels.length
        ? `「${first.missingPairLabels.join('」「')}」を復活させて「${first.name}」を開放しよう`
        : `「${first.name}」のリンクを成立させよう`;
      if (chosen.remainRestored > 0) {
        nextAdvice = `${pairStep}（クリアには合計 ${chosen.needRestored} 対象・あと ${chosen.remainRestored} 対象の復活が必要）`;
      } else if (chosen.missingTargets.length > 0) {
        const finalTarget = chosen.missingTargets[chosen.missingTargets.length - 1];
        nextAdvice = `${pairStep} → 最後に「${finalTarget.label}」を復活`;
      } else {
        nextAdvice = pairStep;
      }
    }
  } else if (chosen.remainRoles > 0) {
    if (isKoKr) {
      headline = `악곡 종료: 음악 파트 ${chosen.remainRoles}개 부족 (${chosen.currentRoles}/${chosen.needRoles})`;
      nextAdvice = `서로 다른 악기 파트 대상을 ${chosen.remainRoles}개 더 부활시키세요`;
    } else if (isZhTw) {
      headline = `曲目結束：音樂聲部數還差 ${chosen.remainRoles} 個（${chosen.currentRoles}/${chosen.needRoles}）`;
      nextAdvice = `請再復甦 ${chosen.remainRoles} 個不同樂器聲部的目標`;
    } else if (isPtBr) {
      headline = `Fim da faixa: faltam ${chosen.remainRoles} parte(s) (${chosen.currentRoles}/${chosen.needRoles})`;
      nextAdvice = `Restaure mais ${chosen.remainRoles} parte(s) musical(is) diferente(s).`;
    } else if (isEs) {
      headline = `Fin del tema: faltan ${chosen.remainRoles} parte(s) (${chosen.currentRoles}/${chosen.needRoles})`;
      nextAdvice = `Restaura ${chosen.remainRoles} parte(s) instrumental(es) distinta(s).`;
    } else if (isEn) {
      headline = `Song Ended: Need ${chosen.remainRoles} more instrument part(s) (${chosen.currentRoles}/${chosen.needRoles})`;
      nextAdvice = `Restore ${chosen.remainRoles} more unique instrument role(s).`;
    } else {
      headline = `楽曲終了：音楽パート数があと ${chosen.remainRoles} パート不足（${chosen.currentRoles}/${chosen.needRoles}）`;
      nextAdvice = `異なる役割の対象をあと ${chosen.remainRoles} パート復活させよう`;
    }
  }

  return {
    ...chosen,
    alreadyDone,
    unmetItems,
    headline,
    nextAdvice
  };
}

/**
 * Ver.4.0 Performance Evaluator (Section 37):
 * - Accuracy = (PERFECT * 1.0 + GOOD * 0.5) / totalPlayableNotes
 * - Hit Rate = (PERFECT + GOOD) / totalPlayableNotes (strictly separated from Accuracy)
 * - Rank is driven strictly by musical accuracy & consistency (never boosted to S by bonus points alone!)
 * - Stage Clear is evaluated independently from Performance Rank.
 */
export function evaluatePerformance({ counts, maxCombo = 0, clear = false, unmetSummary = null, playableTotal = null, finalJamCounts = null }) {
  const perfect = counts?.PERFECT ?? 0;
  const good = counts?.GOOD ?? 0;
  const miss = counts?.MISS ?? 0;
  const totalNotes = Math.max(perfect + good + miss, Number.isFinite(playableTotal) ? playableTotal : 0);
  const hitCount = perfect + good;
  const accuracy = totalNotes > 0 ? Math.round(((perfect * 1.0 + good * 0.5) / totalNotes) * 100) : 0;
  const hitRate = totalNotes > 0 ? Math.round((hitCount / totalNotes) * 100) : 0;
  const sComboTarget = Math.min(20, Math.max(8, Math.ceil(totalNotes * 0.25)));

  const fjPerfect = finalJamCounts?.PERFECT ?? 0;
  const fjGood = finalJamCounts?.GOOD ?? 0;
  const fjMiss = finalJamCounts?.MISS ?? 0;
  const fjTotal = fjPerfect + fjGood + fjMiss;
  const finalJamAccuracy = fjTotal > 0 ? Math.round(((fjPerfect * 1.0 + fjGood * 0.5) / fjTotal) * 100) : null;

  // Pure rhythm rank (independent of stage clear — Section 33!)
  let rhythmRank = 'D';
  if (accuracy >= 90 && hitRate >= 94 && maxCombo >= sComboTarget) {
    rhythmRank = 'S';
  } else if (accuracy >= 78 && hitRate >= 82) {
    rhythmRank = 'A';
  } else if (accuracy >= 62 && hitRate >= 68) {
    rhythmRank = 'B';
  } else if (accuracy >= 45) {
    rhythmRank = 'C';
  } else {
    rhythmRank = 'D';
  }

  // On FAILED, cap display rank at C only if needed? Section 33 explicitly says:
  // "ステージのクリアと演奏ランクは分離してください。高精度で演奏していても攻略条件が不足している場合は、その事実を正確に表示してください。"
  // Therefore keep the honest rhythmRank!
  const rank = rhythmRank;

  const lang = getLang();
  const isEn = lang === 'en';
  const isEs = lang === 'es';
  const isPtBr = lang === 'pt-BR';
  const isZhTw = lang === 'zh-TW';
  const isKoKr = lang === 'ko-KR';
  let nextGoal = '';
  if (!clear) {
    nextGoal = unmetSummary?.nextAdvice || (isKoKr
      ? '각 프레이즈를 정확하게 연주해 남은 클리어 조건을 달성해 보세요.'
      : isZhTw
        ? '演奏各個樂句，完成尚未達成的過關條件吧。'
        : isPtBr
          ? 'Toque cada frase com precisão para concluir as metas pendentes.'
          : isEs
            ? 'Toca cada frase con precisión para completar las metas pendientes.'
            : isEn
              ? 'Hit each phrase cleanly to finish the remaining clear goals.'
              : '各フレーズを演奏して未達成のクリア条件を完了しよう');
  } else if (rank === 'S') {
    nextGoal = isKoKr
      ? '✦ 최고 랭크 S 달성! 다른 루트 편곡이나 풀 콤보에도 도전해 보세요'
      : isZhTw
        ? '✦ 達成最高評價 S！試試其他路線的編曲或挑戰全連擊（Full Combo）吧'
        : isPtBr
          ? '✦ RANK MÁXIMO S! Tente outra rota ou busque um Full Combo.'
          : isEs
            ? '✦ ¡RANGO MÁXIMO S! Prueba otra ruta o busca un Full Combo.'
            : isEn
              ? '✦ TOP RANK S! Try an alternate route or aim for a Full Combo!'
              : '✦ 最高ランク S 達成！別ルートのアレンジやフルコンボにも挑戦しよう';
  } else if (rank === 'A') {
    const tips = [];
    if (accuracy < 90) tips.push(isKoKr ? `정확도 +${90 - accuracy}% (${accuracy}% → 90%)` : isZhTw ? `準確度再提升 ${90 - accuracy}%（${accuracy}% → 90%）` : isPtBr ? `+${90 - accuracy}% Precisão (${accuracy}% → 90%)` : isEs ? `+${90 - accuracy}% Precisión (${accuracy}% → 90%)` : isEn ? `+${90 - accuracy}% Accuracy (${accuracy}% → 90%)` : `精度をあと ${90 - accuracy}ポイント改善（現在 ${accuracy}% → 目標 90%）`);
    if (hitRate < 94) tips.push(isKoKr ? `히트율 +${94 - hitRate}% (${hitRate}% → 94%)` : isZhTw ? `命中率再提升 ${94 - hitRate}%（${hitRate}% → 94%）` : isPtBr ? `+${94 - hitRate}% Acertos (${hitRate}% → 94%)` : isEs ? `+${94 - hitRate}% Aciertos (${hitRate}% → 94%)` : isEn ? `+${94 - hitRate}% Hit Rate (${hitRate}% → 94%)` : `成功率をあと ${94 - hitRate}ポイント改善（現在 ${hitRate}% → 目標 94%）`);
    if (maxCombo < sComboTarget) tips.push(isKoKr ? `최대 콤보 +${sComboTarget - maxCombo} (목표 ${sComboTarget})` : isZhTw ? `最大連擊再加 ${sComboTarget - maxCombo}（目標 ${sComboTarget}）` : isPtBr ? `+${sComboTarget - maxCombo} Combo máx. (Meta ${sComboTarget})` : isEs ? `+${sComboTarget - maxCombo} Combo máx. (Meta ${sComboTarget})` : isEn ? `+${sComboTarget - maxCombo} Max Combo (Goal ${sComboTarget})` : `最大コンボあと ${sComboTarget - maxCombo}（目標 ${sComboTarget}）`);
    nextGoal = isKoKr ? `S 랭크까지: ${tips.join(' · ')}` : isZhTw ? `距離 S 評價：${tips.join(' · ')}` : isPtBr ? `Para Rank S: ${tips.join(' · ')}` : isEs ? `Para Rango S: ${tips.join(' · ')}` : isEn ? `For Rank S: ${tips.join(' · ')}` : `Sランクまで：${tips.join(' ／ ')}`;
  } else if (rank === 'B') {
    const tips = [];
    if (accuracy < 78) tips.push(isKoKr ? `정확도 +${78 - accuracy}% (${accuracy}% → 78%)` : isZhTw ? `準確度再提升 ${78 - accuracy}%（${accuracy}% → 78%）` : isPtBr ? `+${78 - accuracy}% Precisão (${accuracy}% → 78%)` : isEs ? `+${78 - accuracy}% Precisión (${accuracy}% → 78%)` : isEn ? `+${78 - accuracy}% Accuracy (${accuracy}% → 78%)` : `精度をあと ${78 - accuracy}ポイント改善（現在 ${accuracy}% → 目標 78%）`);
    if (hitRate < 82) tips.push(isKoKr ? `히트율 +${82 - hitRate}% (${hitRate}% → 82%)` : isZhTw ? `命中率再提升 ${82 - hitRate}%（${hitRate}% → 82%）` : isPtBr ? `+${82 - hitRate}% Acertos (${hitRate}% → 82%)` : isEs ? `+${82 - hitRate}% Aciertos (${hitRate}% → 82%)` : isEn ? `+${82 - hitRate}% Hit Rate (${hitRate}% → 82%)` : `成功率をあと ${82 - hitRate}ポイント改善（現在 ${hitRate}% → 目標 82%）`);
    nextGoal = isKoKr ? `A 랭크까지: ${tips.join(' · ')}` : isZhTw ? `距離 A 評價：${tips.join(' · ')}` : isPtBr ? `Para Rank A: ${tips.join(' · ')}` : isEs ? `Para Rango A: ${tips.join(' · ')}` : isEn ? `For Rank A: ${tips.join(' · ')}` : `Aランクまで：${tips.join(' ／ ')}`;
  } else if (rank === 'C') {
    const tips = [];
    if (accuracy < 62) tips.push(isKoKr ? `정확도 +${62 - accuracy}% (${accuracy}% → 62%)` : isZhTw ? `準確度再提升 ${62 - accuracy}%（${accuracy}% → 62%）` : isPtBr ? `+${62 - accuracy}% Precisão (${accuracy}% → 62%)` : isEs ? `+${62 - accuracy}% Precisión (${accuracy}% → 62%)` : isEn ? `+${62 - accuracy}% Accuracy (${accuracy}% → 62%)` : `精度をあと ${62 - accuracy}ポイント改善（現在 ${accuracy}% → 目標 62%）`);
    if (hitRate < 68) tips.push(isKoKr ? `히트율 +${68 - hitRate}% (${hitRate}% → 68%)` : isZhTw ? `命中率再提升 ${68 - hitRate}%（${hitRate}% → 68%）` : isPtBr ? `+${68 - hitRate}% Acertos (${hitRate}% → 68%)` : isEs ? `+${68 - hitRate}% Aciertos (${hitRate}% → 68%)` : isEn ? `+${68 - hitRate}% Hit Rate (${hitRate}% → 68%)` : `成功率をあと ${68 - hitRate}ポイント改善（現在 ${hitRate}% → 目標 68%）`);
    nextGoal = isKoKr ? `B 랭크까지: ${tips.join(' · ')}` : isZhTw ? `距離 B 評價：${tips.join(' · ')}` : isPtBr ? `Para Rank B: ${tips.join(' · ')}` : isEs ? `Para Rango B: ${tips.join(' · ')}` : isEn ? `For Rank B: ${tips.join(' · ')}` : `Bランクまで：${tips.join(' ／ ')}`;
  } else {
    nextGoal = isKoKr
      ? `C 랭크까지: 정확도 +${Math.max(1, 45 - accuracy)}% (${accuracy}% → 45%)`
      : isZhTw
        ? `距離 C 評價：準確度再提升 ${Math.max(1, 45 - accuracy)}%（${accuracy}% → 45%）`
        : isPtBr
          ? `Para Rank C: +${Math.max(1, 45 - accuracy)}% Precisão (${accuracy}% → 45%)`
          : isEs
            ? `Para Rango C: +${Math.max(1, 45 - accuracy)}% Precisión (${accuracy}% → 45%)`
            : isEn
              ? `For Rank C: +${Math.max(1, 45 - accuracy)}% Accuracy (${accuracy}% → 45%)`
              : `Cランクまで：精度をあと ${Math.max(1, 45 - accuracy)}ポイント改善（現在 ${accuracy}% → 目標 45%）`;
  }

  return { rank, rhythmRank, accuracy, hitRate, finalJamAccuracy, totalNotes, maxCombo, sComboTarget, nextGoal };
}

const sanitizeSlot = obj => {
  if (!obj || !Number.isFinite(obj.score) || !ranks.includes(obj.rank)) return null;
  return {
    score: Math.max(0, Math.round(obj.score)),
    rank: obj.rank,
    bestAccuracy: Number.isFinite(obj.bestAccuracy) ? Math.max(0, Math.min(100, Math.round(obj.bestAccuracy))) : null,
    bestHitRate: Number.isFinite(obj.bestHitRate) ? Math.max(0, Math.min(100, Math.round(obj.bestHitRate))) : null,
    bestCombo: Number.isFinite(obj.bestCombo) ? Math.max(0, Math.round(obj.bestCombo)) : null,
    completedFullSong: obj.completedFullSong === true,
    clear: obj.clear === true,
    scoreVersion: Number.isFinite(obj.scoreVersion) ? obj.scoreVersion : CURRENT_SCORE_VERSION
  };
};

const sanitizeLegacy = obj => {
  if (!obj || !Number.isFinite(obj.score) || !ranks.includes(obj.rank)) return null;
  return {
    score: Math.max(0, Math.round(obj.score)),
    rank: obj.rank,
    clear: obj.clear === true,
    scoreVersion: Number.isFinite(obj.scoreVersion) ? obj.scoreVersion : 1
  };
};

/**
 * Normalize & migrate any Ver.1 / Ver.2 / Ver.3.0 / Ver.3.1 / Ver.4.0 stage record.
 * - Preserves `clear` unlock flag & `routesCleared`.
 * - Isolates pre-Ver.4.0 (`scoreVersion < 40`) records in `legacy` so they are NEVER compared against Ver.4.0 full-song scores!
 */
export function normalizeRecord(item) {
  if (!item || typeof item !== 'object') return null;
  const routesCleared = Array.isArray(item.routesCleared)
    ? [...new Set(item.routesCleared.filter(x => typeof x === 'string'))]
    : [];
  const clear = item.clear === true;

  // Ver.4.0 format
  if (item.saveFormatVersion >= SAVE_FORMAT_VERSION) {
    const current = sanitizeSlot(item.current);
    const legacy = sanitizeLegacy(item.legacy);
    const routes = {};
    if (item.routes && typeof item.routes === 'object') {
      for (const [rid, rdata] of Object.entries(item.routes)) {
        const clean = sanitizeSlot(rdata);
        if (clean) routes[rid] = clean;
      }
    }
    if (!current && !legacy && !clear && !routesCleared.length && !Object.keys(routes).length) return null;
    return {
      clear: clear || Boolean(current?.clear) || Boolean(legacy?.clear),
      completedV4: Boolean(item.completedV4 || current?.completedFullSong),
      routesCleared,
      current,
      routes,
      legacy,
      scoreVersion: CURRENT_SCORE_VERSION,
      saveFormatVersion: SAVE_FORMAT_VERSION
    };
  }

  // Ver.3.1 structured format -> archive Ver.3.x `current` into `legacy` cleanly (preserving older legacy if no v3 current)
  if ('current' in item || 'legacy' in item) {
    const v3Cur = item.current && Number.isFinite(item.current.score) && ranks.includes(item.current.rank) ? item.current : null;
    const oldLeg = sanitizeLegacy(item.legacy);
    const migratedLegacy = v3Cur
      ? { score: Math.max(0, Math.round(v3Cur.score)), rank: v3Cur.rank, clear: clear, scoreVersion: v3Cur.scoreVersion || 31 }
      : oldLeg;
    if (!migratedLegacy && !clear && !routesCleared.length) return null;
    return {
      clear: clear || Boolean(migratedLegacy?.clear),
      completedV4: false,
      routesCleared,
      current: null,
      routes: {},
      legacy: migratedLegacy,
      scoreVersion: CURRENT_SCORE_VERSION,
      saveFormatVersion: SAVE_FORMAT_VERSION
    };
  }

  // Flat pre-Ver.3.1 record
  if (!Number.isFinite(item.score) || !ranks.includes(item.rank)) {
    if (!clear && !routesCleared.length) return null;
    return {
      clear,
      completedV4: false,
      routesCleared,
      current: null,
      routes: {},
      legacy: null,
      scoreVersion: CURRENT_SCORE_VERSION,
      saveFormatVersion: SAVE_FORMAT_VERSION
    };
  }

  const ver = Number.isFinite(item.scoreVersion) ? item.scoreVersion : 1;
  return {
    clear,
    completedV4: false,
    routesCleared,
    current: null,
    routes: {},
    legacy: {
      score: Math.max(0, Math.round(item.score)),
      rank: item.rank,
      clear,
      scoreVersion: ver
    },
    scoreVersion: CURRENT_SCORE_VERSION,
    saveFormatVersion: SAVE_FORMAT_VERSION
  };
}

/**
 * Record a completed Ver.4.0 run per-stage AND per-route.
 * - NEVER compares Ver.4.0 runs against legacy records.
 * - Preserves unlocks, legacy archive, and per-route fairness.
 */
export function recordRunResult(prevRecord, {
  score,
  rank,
  accuracy,
  hitRate = 0,
  maxCombo,
  clear,
  completedFullSong = true,
  routeId = 'linear',
  usedAutoPlay = false
}) {
  const prev = normalizeRecord(prevRecord) || {
    clear: false,
    completedV4: false,
    routesCleared: [],
    current: null,
    routes: {},
    legacy: null,
    scoreVersion: CURRENT_SCORE_VERSION,
    saveFormatVersion: SAVE_FORMAT_VERSION
  };
  if (usedAutoPlay) {
    return { record: prev, saved: false, isNewBest: false, isFirstCurrent: false, hasLegacyOnlyBefore: !prev.current && Boolean(prev.legacy) };
  }
  const rKey = routeId || 'linear';
  const routesCleared = new Set(prev.routesCleared);
  if (clear && routeId && routeId !== 'linear') routesCleared.add(routeId);

  const safeScore = Math.max(0, Math.round(score || 0));
  const safeAcc = Math.max(0, Math.min(100, Math.round(accuracy || 0)));
  const safeHit = Math.max(0, Math.min(100, Math.round(hitRate || 0)));
  const safeCombo = Math.max(0, Math.round(maxCombo || 0));

  const mergeSlot = oldSlot => {
    if (!oldSlot) {
      return {
        isNewBest: false,
        isFirst: true,
        slot: {
          score: safeScore,
          rank,
          bestAccuracy: safeAcc,
          bestHitRate: safeHit,
          bestCombo: safeCombo,
          completedFullSong: Boolean(completedFullSong),
          clear: Boolean(clear),
          scoreVersion: CURRENT_SCORE_VERSION
        }
      };
    }
    const rankImproved = ranks.indexOf(rank) < ranks.indexOf(oldSlot.rank);
    const accImproved = safeAcc > (oldSlot.bestAccuracy ?? -1);
    const scoreImproved = safeScore > oldSlot.score;
    return {
      isNewBest: rankImproved || accImproved || scoreImproved,
      isFirst: false,
      slot: {
        score: Math.max(oldSlot.score, safeScore),
        rank: rankImproved ? rank : oldSlot.rank,
        bestAccuracy: Math.max(oldSlot.bestAccuracy ?? 0, safeAcc),
        bestHitRate: Math.max(oldSlot.bestHitRate ?? 0, safeHit),
        bestCombo: Math.max(oldSlot.bestCombo ?? 0, safeCombo),
        completedFullSong: Boolean(oldSlot.completedFullSong || completedFullSong),
        clear: Boolean(oldSlot.clear || clear),
        scoreVersion: CURRENT_SCORE_VERSION
      }
    };
  };

  const stageRes = mergeSlot(prev.current);
  const routeRes = mergeSlot(prev.routes?.[rKey] || null);
  const nextRoutes = { ...(prev.routes || {}), [rKey]: routeRes.slot };

  return {
    record: {
      clear: Boolean(prev.clear || clear),
      completedV4: Boolean(prev.completedV4 || completedFullSong),
      routesCleared: [...routesCleared],
      current: stageRes.slot,
      routes: nextRoutes,
      legacy: prev.legacy,
      scoreVersion: CURRENT_SCORE_VERSION,
      saveFormatVersion: SAVE_FORMAT_VERSION
    },
    saved: true,
    isNewBest: routeRes.isNewBest,
    isFirstCurrent: stageRes.isFirst,
    hasLegacyOnlyBefore: !prev.current && Boolean(prev.legacy)
  };
}

export function sanitizeSettings(raw) {
  const clamp = (v, min, max, def) => (Number.isFinite(v) ? Math.max(min, Math.min(max, v)) : def);
  return {
    visualOffsetMs: Math.round(clamp(raw?.visualOffsetMs, -200, 200, DEFAULT_SETTINGS.visualOffsetMs)),
    judgeOffsetMs: Math.round(clamp(raw?.judgeOffsetMs, -200, 200, DEFAULT_SETTINGS.judgeOffsetMs)),
    masterVol: Number(clamp(raw?.masterVol, 0, 1, DEFAULT_SETTINGS.masterVol).toFixed(2)),
    bgmVol: Number(clamp(raw?.bgmVol, 0, 1, DEFAULT_SETTINGS.bgmVol).toFixed(2)),
    playerVol: Number(clamp(raw?.playerVol, 0, 1, DEFAULT_SETTINGS.playerVol).toFixed(2)),
    sfxVol: Number(clamp(raw?.sfxVol, 0, 1, DEFAULT_SETTINGS.sfxVol).toFixed(2))
  };
}

/**
 * Compute robust median timing offset from calibration taps (ignores extreme outliers).
 */
export function computeCalibrationSuggestion(deltasMs) {
  const clean = (deltasMs || []).filter(v => Number.isFinite(v) && Math.abs(v) <= 250).sort((a, b) => a - b);
  if (clean.length < 3) return null;
  const mid = Math.floor(clean.length / 2);
  const median = clean.length % 2 === 1 ? clean[mid] : Math.round((clean[mid - 1] + clean[mid]) / 2);
  const clamped = Math.max(-180, Math.min(180, Math.round(median)));
  const snapped = Math.round(clamped / 5) * 5;
  const trend = clamped <= -12 ? 'EARLY' : clamped >= 12 ? 'LATE' : 'SYNC';
  return { suggestedMs: snapped, suggestedJudgeOffsetMs: snapped, medianMs: clamped, sampleCount: clean.length, trend };
}

export function createDefaultStoryState() {
  return {
    seenPrologue: false,
    seenChapters: {},
    seenFinalChapter: false,
    seenStageIntros: {},
    seenStageClears: {},
    seenAreaCompletes: {},
    seenFinalUnlock: false,
    seenInteractions: {},
    seenEnding: false
  };
}

export function sanitizeStoryState(raw) {
  const cleanBoolMap = obj => {
    const out = {};
    if (obj && typeof obj === 'object') {
      for (const [k, v] of Object.entries(obj)) {
        if (v === true && String(k).length <= 32) out[String(k)] = true;
      }
    }
    return out;
  };
  return {
    seenPrologue: raw?.seenPrologue === true,
    seenChapters: cleanBoolMap(raw?.seenChapters),
    seenFinalChapter: raw?.seenFinalChapter === true,
    seenStageIntros: cleanBoolMap(raw?.seenStageIntros),
    seenStageClears: cleanBoolMap(raw?.seenStageClears),
    seenAreaCompletes: cleanBoolMap(raw?.seenAreaCompletes),
    seenFinalUnlock: raw?.seenFinalUnlock === true,
    seenInteractions: cleanBoolMap(raw?.seenInteractions),
    seenEnding: raw?.seenEnding === true
  };
}

export function loadProgress(test, storage) {
  if (test) {
    let savedLang = null;
    try {
      const raw = JSON.parse(storage().getItem('street-jam-progress-v1'));
      savedLang = normalizeLang(raw?.lang);
    } catch {}
    return {
      records: {},
      muted: false,
      lang: savedLang,
      settings: { ...DEFAULT_SETTINGS },
      story: createDefaultStoryState(),
      saveFormatVersion: SAVE_FORMAT_VERSION
    };
  }
  try {
    const raw = JSON.parse(storage().getItem('street-jam-progress-v1'));
    const records = {};
    for (let n = 1; n <= 12; n++) {
      const normalized = normalizeRecord(raw?.records?.[n]);
      if (normalized) records[n] = normalized;
    }
    return {
      records,
      muted: raw?.muted === true,
      lang: normalizeLang(raw?.lang),
      settings: sanitizeSettings(raw?.settings),
      story: sanitizeStoryState(raw?.story),
      saveFormatVersion: SAVE_FORMAT_VERSION
    };
  } catch {
    return {
      records: {},
      muted: false,
      lang: null,
      settings: { ...DEFAULT_SETTINGS },
      story: createDefaultStoryState(),
      saveFormatVersion: SAVE_FORMAT_VERSION
    };
  }
}

export function saveProgress(test, storage, progress) {
  if (test) return;
  try {
    storage().setItem('street-jam-progress-v1', JSON.stringify({
      ...progress,
      lang: normalizeLang(progress?.lang),
      story: sanitizeStoryState(progress?.story),
      saveFormatVersion: SAVE_FORMAT_VERSION
    }));
  } catch {}
}

/**
 * Serialize validated save data into a portable JSON backup string
 * (helps players migrate saves between Safari browser and iOS Home Screen PWA, or across devices).
 */
export function exportSaveBackup(progress) {
  const cleanRecords = {};
  for (let n = 1; n <= 12; n++) {
    const norm = normalizeRecord(progress?.records?.[n]);
    if (norm) cleanRecords[n] = norm;
  }
  return JSON.stringify({
    app: 'street-jam',
    appVersion: APP_VERSION,
    saveFormatVersion: SAVE_FORMAT_VERSION,
    exportedAt: new Date().toISOString(),
    muted: progress?.muted === true,
    lang: normalizeLang(progress?.lang),
    settings: sanitizeSettings(progress?.settings),
    story: sanitizeStoryState(progress?.story),
    records: cleanRecords
  });
}

/**
 * Parse and validate a portable save backup string without risking corruption.
 * Returns normalized progress object or null if invalid.
 */
export function importSaveBackup(rawText) {
  try {
    const parsed = JSON.parse(String(rawText || '').trim());
    if (!parsed || typeof parsed !== 'object') return null;
    if (parsed.app && parsed.app !== 'street-jam') return null;
    if (!parsed.records || typeof parsed.records !== 'object') return null;
    const records = {};
    for (let n = 1; n <= 12; n++) {
      const norm = normalizeRecord(parsed.records[n] ?? parsed.records[String(n)]);
      if (norm) records[n] = norm;
    }
    return {
      records,
      muted: parsed.muted === true,
      lang: normalizeLang(parsed.lang),
      settings: sanitizeSettings(parsed.settings),
      story: sanitizeStoryState(parsed.story),
      saveFormatVersion: SAVE_FORMAT_VERSION
    };
  } catch {
    return null;
  }
}

