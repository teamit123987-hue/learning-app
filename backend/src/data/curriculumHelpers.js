/**
 * Builds rich Cambridge curriculum skill definitions & dynamic practice question generators
 * so kids from Grade 1 to Grade 9 get endless interactive IXL-style questions with visuals.
 */

export function makeSkill({
  id,
  code,
  grade,
  topicId,
  title,
  cambridgeCode,
  videoTitle,
  duration = 32,
  scene = 'numberLine',
  subtitleSteps,
  checkpoint,
  keywords = [],
  example,
  questionBank = [],
  generatorKey = null
}) {
  return {
    id,
    code,
    grade,
    topicId,
    subject: 'math',
    title,
    cambridgeCode,
    videoTitle: videoTitle || title,
    videoDurationSec: duration,
    checkpointSec: Math.round(duration / 2),
    scene,
    subtitleSteps,
    checkpoint,
    keywords,
    example,
    questionBank,
    generatorKey
  };
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function uniqueChoices(correct, candidates) {
  const set = new Set([String(correct)]);
  for (const c of candidates) {
    if (set.size >= 4) break;
    set.add(String(c));
  }
  let offset = 1;
  while (set.size < 4) {
    const num = Number(correct);
    if (!Number.isNaN(num)) {
      set.add(String(num + offset));
    } else {
      set.add(`${correct} (${offset})`);
    }
    offset++;
  }
  return shuffle([...set]);
}

/**
 * Generates fresh, grade-calibrated Cambridge math questions when a learner continues practicing toward SmartScore 100.
 */
export function generateDynamicQuestion(skill, index = 0) {
  const bank = skill.questionBank || [];
  if (index < bank.length) {
    return { ...bank[index], id: `${skill.id}-q-${index}` };
  }

  const key = skill.generatorKey;
  if (!key) {
    const fallback = bank[index % Math.max(1, bank.length)];
    return { ...fallback, id: `${skill.id}-q-${index}` };
  }

  if (key === 'count_to_20') {
    const target = 3 + ((index * 3) % 16);
    const items = ['🍎', '⭐', '🐪', '🌸', '🐟'];
    const emoji = items[index % items.length];
    return {
      id: `${skill.id}-dyn-${index}`,
      type: 'choice',
      prompt: `Count the ${emoji} objects carefully. How many are there?`,
      visual: { kind: 'dotGrid', count: target, emoji },
      choices: uniqueChoices(target, [target - 1, target + 1, target + 2, Math.max(1, target - 2)]),
      answer: String(target),
      explanation: `Count one by one from left to right: there are ${target} ${emoji} in total.`
    };
  }

  if (key === 'add_within_20') {
    const a = 2 + (index % 9);
    const b = 1 + ((index * 2) % 9);
    const sum = a + b;
    return {
      id: `${skill.id}-dyn-${index}`,
      type: 'choice',
      prompt: `What is ${a} + ${b}?`,
      visual: { kind: 'additionBlocks', a, b },
      choices: uniqueChoices(sum, [sum - 1, sum + 1, sum + 2, Math.max(1, sum - 2)]),
      answer: String(sum),
      explanation: `Start at ${a} on the number line and count on ${b} steps: ${a} + ${b} = ${sum}.`
    };
  }

  if (key === 'sub_within_20') {
    const a = 8 + (index % 11);
    const b = 2 + (index % 6);
    const diff = a - b;
    return {
      id: `${skill.id}-dyn-${index}`,
      type: 'choice',
      prompt: `Solve: ${a} − ${b} = ?`,
      visual: { kind: 'numberLineJump', start: a, jump: -b, min: 0, max: 20 },
      choices: uniqueChoices(diff, [diff + 1, diff - 1, diff + 2, a + b]),
      answer: String(diff),
      explanation: `Start at ${a} and jump back ${b} spaces to land on ${diff}.`
    };
  }

  if (key === 'place_value_100') {
    const tens = 2 + (index % 7);
    const ones = 1 + ((index * 3) % 8);
    const value = tens * 10 + ones;
    return {
      id: `${skill.id}-dyn-${index}`,
      type: 'choice',
      prompt: `Which number has ${tens} tens and ${ones} ones?`,
      visual: { kind: 'baseTen', tens, ones },
      choices: uniqueChoices(value, [ones * 10 + tens, value + 10, value - 1]),
      answer: String(value),
      explanation: `${tens} tens = ${tens * 10}, plus ${ones} ones = ${value}.`
    };
  }

  if (key === 'mult_facts') {
    const tables = [2, 3, 4, 5, 8, 10];
    const a = tables[index % tables.length];
    const b = 2 + ((index * 2) % 9);
    const prod = a * b;
    return {
      id: `${skill.id}-dyn-${index}`,
      type: 'input',
      prompt: `Calculate: ${a} × ${b} = ?`,
      visual: { kind: 'arrayDots', rows: a, cols: b },
      answer: String(prod),
      explanation: `${a} groups of ${b} equals ${prod} (${a} × ${b} = ${prod}).`
    };
  }

  if (key === 'equiv_fractions') {
    const baseNum = 1 + (index % 3);
    const baseDen = baseNum + 1 + (index % 3);
    const factor = 2 + (index % 3);
    const ansNum = baseNum * factor;
    const ansDen = baseDen * factor;
    return {
      id: `${skill.id}-dyn-${index}`,
      type: 'choice',
      prompt: `Which fraction is equivalent to ${baseNum}/${baseDen}?`,
      visual: { kind: 'fractionCompare', num: baseNum, den: baseDen },
      choices: uniqueChoices(`${ansNum}/${ansDen}`, [
        `${ansNum + 1}/${ansDen}`,
        `${baseNum + 1}/${baseDen + 1}`,
        `${ansNum}/${ansDen + 2}`
      ]),
      answer: `${ansNum}/${ansDen}`,
      explanation: `Multiply both numerator and denominator by ${factor}: (${baseNum}×${factor})/(${baseDen}×${factor}) = ${ansNum}/${ansDen}.`
    };
  }

  if (key === 'area_perimeter') {
    const w = 4 + (index % 8);
    const h = 3 + ((index * 2) % 6);
    const isArea = index % 2 === 0;
    const ans = isArea ? w * h : 2 * (w + h);
    return {
      id: `${skill.id}-dyn-${index}`,
      type: 'input',
      prompt: isArea
        ? `Find the AREA (in cm²) of a rectangle with length ${w} cm and width ${h} cm.`
        : `Find the PERIMETER (in cm) of a rectangle with length ${w} cm and width ${h} cm.`,
      visual: { kind: 'rectangleMeasure', width: w, height: h },
      answer: String(ans),
      explanation: isArea
        ? `Area = length × width = ${w} × ${h} = ${ans} cm².`
        : `Perimeter = 2 × (length + width) = 2 × (${w} + ${h}) = ${ans} cm.`
    };
  }

  if (key === 'percent_of_number') {
    const percents = [10, 20, 25, 50, 75];
    const pct = percents[index % percents.length];
    const base = [40, 60, 80, 120, 200][index % 5];
    const ans = (pct / 100) * base;
    return {
      id: `${skill.id}-dyn-${index}`,
      type: 'input',
      prompt: `What is ${pct}% of ${base}?`,
      visual: { kind: 'percentBar', percent: pct, total: base },
      answer: String(ans),
      explanation: `${pct}% means ${pct}/100. (${pct} ÷ 100) × ${base} = ${ans}.`
    };
  }

  if (key === 'linear_equation') {
    const m = 2 + (index % 5);
    const x = 2 + ((index * 3) % 8);
    const c = 1 + (index % 7);
    const rhs = m * x + c;
    return {
      id: `${skill.id}-dyn-${index}`,
      type: 'input',
      prompt: `Solve for x: ${m}x + ${c} = ${rhs}`,
      visual: { kind: 'balanceScale', left: `${m}x + ${c}`, right: `${rhs}` },
      answer: String(x),
      explanation: `Subtract ${c} from both sides: ${m}x = ${rhs - c}. Then divide by ${m}: x = ${x}.`
    };
  }

  if (key === 'gradient_line') {
    const m = 1 + (index % 4);
    const c = (index % 5) - 2;
    const x = 2 + (index % 3);
    const y = m * x + c;
    return {
      id: `${skill.id}-dyn-${index}`,
      type: 'choice',
      prompt: `For the line y = ${m}x ${c >= 0 ? `+ ${c}` : `- ${Math.abs(c)}`}, what is y when x = ${x}?`,
      visual: { kind: 'coordPoint', x, y, m, c },
      choices: uniqueChoices(y, [y + 2, y - 1, m + c]),
      answer: String(y),
      explanation: `Substitute x = ${x}: y = ${m}(${x}) ${c >= 0 ? `+ ${c}` : `- ${Math.abs(c)}`} = ${y}.`
    };
  }

  const fallback = bank[index % Math.max(1, bank.length)];
  return { ...fallback, id: `${skill.id}-q-${index}` };
}
