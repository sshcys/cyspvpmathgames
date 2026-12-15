import type { LevelMode, Question } from "./types";

export type ChanceKind = "sure0" | "sure1" | "balls" | "die-face" | "die-over" | "multiple" | "not" | "either";

function irand(rng: () => number, lo: number, hi: number) {
  return lo + Math.floor(rng() * (hi - lo + 1));
}

function pick<T>(arr: readonly T[], rng: () => number): T {
  return arr[Math.floor(rng() * arr.length)]!;
}

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x || 1;
}

export function frac(n: number, d: number): string {
  if (d <= 0) return "0";
  if (n <= 0) return "0";
  const g = gcd(n, d);
  const a = n / g;
  const b = d / g;
  if (b === 1) return String(a);
  return `${a}/${b}`;
}

function unique(xs: string[]) {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const x of xs) {
    if (!x || seen.has(x)) continue;
    seen.add(x);
    out.push(x);
  }
  return out;
}

function pack(partial: Omit<Question, "choices"> & { distractors: string[] }): Question | null {
  const choices = unique([partial.answer, ...partial.distractors]);
  if (choices.length < 4) return null;
  return {
    id: partial.id,
    level: partial.level,
    law: partial.law,
    label: partial.label,
    stem: partial.stem,
    answer: partial.answer,
    explain: partial.explain,
    choices: choices.slice(0, 4),
  };
}

function traps(answer: string, extra: string[]) {
  return unique(extra).filter((item) => item !== answer);
}

function sure0(rng: () => number, id: string): Question | null {
  const roll = rng();
  const n = pick([6, 8, 10, 12], rng);
  const made =
    roll < 0.25
      ? {
          stem: "袋中只有紅球及藍球。隨機抽出一個球，求抽出綠球的概率。",
          explain: "袋裡沒有綠球，這是不可能事件，概率是 0。",
        }
      : roll < 0.5
        ? {
            stem: "擲一枚勻稱骰子一次，求擲得 7 點的概率。",
            explain: "骰子只有 1 至 6 點，擲得 7 是不可能事件，概率是 0。",
          }
        : roll < 0.75
          ? {
              stem: `從 1 至 ${n}（包括 1 及 ${n}）的整數中隨機選一個數，求選得 ${n + 4} 的概率。`,
              explain: `${n + 4} 不在 1 至 ${n} 之內，概率是 0。`,
            }
          : {
              stem: "一個空盒裡沒有任何球。求從盒中取出一個白球的概率。",
              explain: "盒裡沒有球，取出白球是不可能事件，概率是 0。",
            };
  return pack({
    id,
    level: "basic",
    law: "sure",
    label: "不可能事件",
    stem: made.stem,
    answer: "0",
    explain: made.explain,
    distractors: traps("0", ["1", "1/2", "1/6", "1/4"]),
  });
}

function sure1(rng: () => number, id: string): Question | null {
  const roll = rng();
  const n = pick([6, 8, 10, 12], rng);
  const red = irand(rng, 2, 8);
  const made =
    roll < 0.25
      ? {
          stem: "擲一枚勻稱硬幣一次，求擲得正面或反面的概率。",
          explain: "硬幣只有正面和反面，一定發生，概率是 1。",
        }
      : roll < 0.5
        ? {
            stem: "擲一枚勻稱骰子一次，求擲得小於 7 的點數的概率。",
            explain: "1 至 6 都小於 7，這是必然事件，概率是 1。",
          }
        : roll < 0.75
          ? {
              stem: `從 1 至 ${n}（包括 1 及 ${n}）的整數中隨機選一個數，求該數不大於 ${n} 的概率。`,
              explain: `1 至 ${n} 的每個數都不大於 ${n}，概率是 1。`,
            }
          : {
              stem: `袋中有 ${red} 個紅球，沒有其他顏色。隨機抽出一個球，求抽出紅球的概率。`,
              explain: "每個球都是紅球，這是必然事件，概率是 1。",
            };
  return pack({
    id,
    level: "basic",
    law: "sure",
    label: "必然事件",
    stem: made.stem,
    answer: "1",
    explain: made.explain,
    distractors: traps("1", ["0", "1/2", "1/6", "1/4"]),
  });
}

function balls(rng: () => number, id: string, hard: boolean): Question | null {
  const red = irand(rng, 1, hard ? 5 : 6);
  const blue = irand(rng, 1, 6);
  const green = hard && rng() < 0.55 ? irand(rng, 1, 4) : 0;
  const total = red + blue + green;
  const answer = frac(red, total);
  const stem =
    green > 0
      ? `袋中有 ${red} 個紅球、${blue} 個藍球及 ${green} 個綠球。隨機抽出一個球，求抽出紅球的概率。`
      : `袋中有 ${red} 個紅球及 ${blue} 個藍球。隨機抽出一個球，求抽出紅球的概率。`;
  return pack({
    id,
    level: hard ? "advanced" : "basic",
    law: "count",
    label: "抽球",
    stem,
    answer,
    explain: `紅球 ${red} 個，一共 ${total} 個，概率是 ${answer}。`,
    distractors: traps(answer, [
      `${red}/${total}`,
      frac(blue, total),
      frac(red + 1, total),
      frac(Math.max(0, red - 1), total),
      frac(red, total + 1),
      "1/2",
      "0",
      "1",
    ]),
  });
}

function dieFace(rng: () => number, id: string): Question | null {
  const k = irand(rng, 1, 6);
  return pack({
    id,
    level: "basic",
    law: "count",
    label: "擲骰",
    stem: `擲一枚勻稱骰子一次，求擲得 ${k} 點的概率。`,
    answer: "1/6",
    explain: "骰子有 6 個可能結果，只有 1 個符合，概率是 1/6。",
    distractors: traps("1/6", ["1/2", "1/3", "1/5", "0", "1"]),
  });
}

function dieOver(rng: () => number, id: string): Question | null {
  const k = irand(rng, 1, 5);
  const fav = 6 - k;
  const answer = frac(fav, 6);
  return pack({
    id,
    level: "basic",
    law: "count",
    label: "擲骰",
    stem: `擲一枚勻稱骰子一次，求擲得的點數大於 ${k} 的概率。`,
    answer,
    explain: `大於 ${k} 的有 ${fav} 個結果，一共 6 個，概率是 ${answer}。`,
    distractors: traps(answer, [frac(k, 6), frac(fav, 5), frac(fav + 1, 6), "1/6", "1/2", `${fav}/6`]),
  });
}

function dieEven(rng: () => number, id: string): Question | null {
  const even = rng() < 0.5;
  return pack({
    id,
    level: "basic",
    law: "count",
    label: "擲骰",
    stem: `擲一枚勻稱骰子一次，求擲得${even ? "偶數" : "奇數"}點的概率。`,
    answer: "1/2",
    explain: even ? "2、4、6 共 3 個，一共 6 個，概率是 1/2。" : "1、3、5 共 3 個，一共 6 個，概率是 1/2。",
    distractors: traps("1/2", ["1/3", "1/6", "2/3", "0", "1"]),
  });
}

function multipleOf(rng: () => number, id: string, hard: boolean): Question | null {
  const n = hard ? pick([10, 12, 15, 16, 18, 20], rng) : pick([6, 8, 10, 12], rng);
  const k = hard ? pick([2, 3, 4, 5], rng) : pick([2, 3, 5], rng);
  const fav = Math.floor(n / k);
  if (fav < 1 || fav >= n) return null;
  const answer = frac(fav, n);
  return pack({
    id,
    level: hard ? "advanced" : "basic",
    law: "multiple",
    label: "倍數",
    stem: `從 1 至 ${n}（包括 1 及 ${n}）的整數中隨機選一個數，求該數為 ${k} 的倍數的概率。`,
    answer,
    explain: `${k} 的倍數有 ${fav} 個，一共 ${n} 個，概率是 ${answer}。`,
    distractors: traps(answer, [
      `${fav}/${n}`,
      frac(fav + 1, n),
      frac(Math.max(0, fav - 1), n),
      frac(k, n),
      frac(n - fav, n),
      "1/2",
    ]),
  });
}

function notRed(rng: () => number, id: string): Question | null {
  const red = irand(rng, 1, 6);
  const blue = irand(rng, 1, 6);
  const total = red + blue;
  const answer = frac(blue, total);
  return pack({
    id,
    level: "advanced",
    law: "complement",
    label: "不是",
    stem: `袋中有 ${red} 個紅球及 ${blue} 個藍球。隨機抽出一個球，求抽出的不是紅球的概率。`,
    answer,
    explain: `不是紅球的有 ${blue} 個，一共 ${total} 個，概率是 ${answer}。`,
    distractors: traps(answer, [frac(red, total), `${blue}/${total}`, "1/2", "0", "1", frac(blue, total + 1)]),
  });
}

const EITHER: ReadonlyArray<readonly [number, number, number]> = [
  [10, 2, 5],
  [12, 2, 3],
  [12, 3, 4],
  [8, 2, 3],
  [10, 2, 4],
];

function countOr(n: number, a: number, b: number) {
  const both = (a * b) / gcd(a, b);
  return Math.floor(n / a) + Math.floor(n / b) - Math.floor(n / both);
}

function either(rng: () => number, id: string): Question | null {
  const [n, a, b] = pick(EITHER, rng);
  const fav = countOr(n, a, b);
  if (fav < 1 || fav >= n) return null;
  const answer = frac(fav, n);
  return pack({
    id,
    level: "advanced",
    law: "union",
    label: "兩個條件",
    stem: `從 1 至 ${n}（包括 1 及 ${n}）的整數中隨機選一個數，求該數為 ${a} 的倍數或 ${b} 的倍數的概率。`,
    answer,
    explain: `${a} 的倍數或 ${b} 的倍數共 ${fav} 個（重疊只數一次），一共 ${n} 個，概率是 ${answer}。`,
    distractors: traps(answer, [
      `${fav}/${n}`,
      frac(Math.floor(n / a), n),
      frac(Math.floor(n / b), n),
      frac(fav + 1, n),
      frac(Math.max(1, fav - 1), n),
      "1/2",
    ]),
  });
}

export function chanceQuestion(kind: ChanceKind, rng: () => number, id: string, hard = false): Question | null {
  if (kind === "sure0") return sure0(rng, id);
  if (kind === "sure1") return sure1(rng, id);
  if (kind === "balls") return balls(rng, id, hard);
  if (kind === "die-face") return rng() < 0.45 ? dieEven(rng, id) : dieFace(rng, id);
  if (kind === "die-over") return dieOver(rng, id);
  if (kind === "multiple") return multipleOf(rng, id, hard);
  if (kind === "not") return notRed(rng, id);
  return either(rng, id);
}

function syncKind(level: LevelMode, rng: () => number): ChanceKind {
  const roll = rng();
  if (level === "basic") {
    if (roll < 0.22) return rng() < 0.5 ? "sure0" : "sure1";
    if (roll < 0.48) return "balls";
    if (roll < 0.62) return "die-face";
    if (roll < 0.78) return "die-over";
    return "multiple";
  }
  if (roll < 0.1) return rng() < 0.5 ? "sure0" : "sure1";
  if (roll < 0.28) return "balls";
  if (roll < 0.42) return "die-over";
  if (roll < 0.62) return "multiple";
  if (roll < 0.8) return "not";
  return "either";
}

export function buildChanceDeck(level: LevelMode, size: number, rng: () => number = Math.random): Question[] {
  const out: Question[] = [];
  let n = 0;
  while (out.length < size && n < size * 12) {
    const hard = level === "challenge";
    const made = chanceQuestion(syncKind(level, rng), rng, `chance-${level}-${out.length}-${n}`, hard);
    n++;
    if (made && made.choices.includes(made.answer) && new Set(made.choices).size === 4) out.push(made);
  }
  return out;
}

function apart(a: Question, b: Question) {
  return (
    a.law === b.law &&
    a.label === b.label &&
    a.stem !== b.stem &&
    a.answer !== b.answer &&
    !b.choices.includes(a.answer) &&
    !a.choices.includes(b.answer)
  );
}

function raceKind(level: LevelMode, rng: () => number): ChanceKind {
  const basic: ChanceKind[] = ["balls", "die-over", "multiple"];
  const extra: ChanceKind[] = ["not", "either"];
  if (level === "basic" || rng() < 0.35) return pick(basic, rng);
  return pick([...basic, ...extra], rng);
}

export function buildChancePairs(
  level: LevelMode,
  size: number,
  rng: () => number = Math.random,
): { left: Question; right: Question }[] {
  const out: { left: Question; right: Question }[] = [];
  let n = 0;
  while (out.length < size && n < size * 10) {
    const kind = raceKind(level, rng);
    const hard = level === "challenge";
    let pair: { left: Question; right: Question } | null = null;
    for (let attempt = 0; attempt < 30; attempt++) {
      const left = raceQuestion(kind, rng, `chance-L-${n}-${attempt}`, hard);
      const right = raceQuestion(kind, rng, `chance-R-${n}-${attempt}`, hard);
      if (left && right && apart(left, right)) {
        pair = { left, right };
        break;
      }
    }
    n++;
    if (pair) out.push(pair);
  }
  return out;
}

function raceQuestion(kind: ChanceKind, rng: () => number, id: string, hard: boolean): Question | null {
  if (kind === "balls") return balls(rng, id, hard);
  if (kind === "die-over") return dieOver(rng, id);
  if (kind === "multiple") return multipleOf(rng, id, hard);
  if (kind === "not") return notRed(rng, id);
  if (kind === "either") return either(rng, id);
  return null;
}

export function checkChance(rng: () => number) {
  for (const level of ["basic", "challenge"] as const) {
    const deck = buildChanceDeck(level, 40, rng);
    if (deck.length !== 40) throw new Error(`chance deck ${level} ${deck.length}`);
    for (const q of deck) {
      if (!q.choices.includes(q.answer) || new Set(q.choices).size !== 4) {
        throw new Error(`chance choices ${q.id} ${q.stem}`);
      }
      if (q.stem.includes("/")) throw new Error(`slash in stem ${q.stem}`);
    }
    const pairs = buildChancePairs(level, 24, rng);
    if (pairs.length !== 24) throw new Error(`chance pairs ${level} ${pairs.length}`);
    for (const pair of pairs) {
      if (!apart(pair.left, pair.right)) throw new Error(`chance twin ${pair.left.stem} / ${pair.right.stem}`);
    }
  }
}
