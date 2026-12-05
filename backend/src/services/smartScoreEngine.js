/**
 * IXL-inspired SmartScore Mastery Engine (0 - 100)
 * - 0-69: Foundation building (quick confidence boosts)
 * - 70-79: Approaching Proficiency
 * - 80-89: Proficient!
 * - 90-100: Challenge Zone -> Mastery!
 */
export function calculateNextSmartScore(currentScore = 0, isCorrect = false, streak = 0) {
  const safeScore = Math.max(0, Math.min(100, Number(currentScore) || 0));

  if (isCorrect) {
    let gain = 12;
    if (safeScore >= 90) {
      gain = streak >= 2 ? 4 : 3;
    } else if (safeScore >= 80) {
      gain = streak >= 2 ? 6 : 5;
    } else if (safeScore >= 60) {
      gain = streak >= 2 ? 9 : 7;
    } else {
      gain = streak >= 2 ? 14 : 11;
    }
    const next = Math.min(100, safeScore + gain);
    return {
      previousScore: safeScore,
      nextScore: next,
      delta: next - safeScore,
      zone: getSmartScoreZone(next),
      reachedProficiency: safeScore < 80 && next >= 80,
      reachedMastery: safeScore < 100 && next === 100
    };
  }

  let penalty = 4;
  if (safeScore >= 90) penalty = 6;
  else if (safeScore >= 70) penalty = 5;
  else if (safeScore < 20) penalty = 2;

  const next = Math.max(0, safeScore - penalty);
  return {
    previousScore: safeScore,
    nextScore: next,
    delta: next - safeScore,
    zone: getSmartScoreZone(next),
    reachedProficiency: false,
    reachedMastery: false
  };
}

export function getSmartScoreZone(score) {
  if (score >= 100) return 'Mastered';
  if (score >= 90) return 'Challenge Zone';
  if (score >= 80) return 'Proficient';
  if (score >= 50) return 'Practicing';
  return 'Exploring';
}
