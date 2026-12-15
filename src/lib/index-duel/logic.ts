import { QUESTIONS } from "./bank";
import { buildChanceDeck, buildChancePairs, checkChance } from "./chance";
import type {
  Law,
  Level,
  LevelMode,
  Question,
  Reason,
  Settings,
  Side,
  Topic,
} from "./types";

export const ROPE_MAX = 100;
export const REVEAL_MS = 2600;
export const COUNT_MS = 720;
export const GO_MS = 460;
export const RACE_HOLD_MS = 980;
export const SETTINGS_KEY = "index-duel-settings-v1";

export const DEFAULT_SETTINGS: Settings = {
  topic: "chance",
  play: "sync",
  level: "basic",
  rounds: 8,
  qSeconds: 18,
  matchSeconds: 120,
  nameL: "藍隊",
  nameR: "橙隊",
  hints: true,
  sound: true,
};

export const LAWS: Record<Law, { title: string; rule: string }> = {
  notation: { title: "指數記數", rule: "相同因數連乘，寫成底數的指數" },
  product: { title: "同底相乘", rule: "aᵐ × aⁿ = aᵐ⁺ⁿ　指數相加" },
  quotient: { title: "同底相除", rule: "aᵐ ÷ aⁿ = aᵐ⁻ⁿ　指數相減" },
  power: { title: "冪的乘方", rule: "(aᵐ)ⁿ = aᵐⁿ　指數相乘" },
  mixed: { title: "綜合運算", rule: "由內而外：先處理括號，再乘除" },
  sure: { title: "必然與不可能", rule: "必然事件的概率是 1，不可能事件的概率是 0" },
  count: { title: "簡單概率", rule: "P(E) = 符合的結果數目 / 所有可能結果的數目" },
  multiple: { title: "倍數", rule: "先數有多少個倍數，再寫成最簡分數" },
  complement: { title: "不是", rule: "先數「不是」的結果，再除以全部結果" },
  union: { title: "或", rule: "兩個條件分開數，重疊的只數一次，再寫最簡分數" },
};

const DIGITS = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const VARS = ["a", "b", "m", "n", "x", "y", "k", "p", "t"] as const;

export function sup(n: number): string {
  const body = String(Math.abs(n))
    .split("")
    .map((d) => DIGITS[Number(d)] ?? "")
    .join("");
  return (n < 0 ? "⁻" : "") + body;
}

export function shuffle<T>(arr: readonly T[], rng: () => number = Math.random): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = a[i]!;
    a[i] = a[j]!;
    a[j] = tmp;
  }
  return a;
}

export function teamName(raw: string, fallback: string): string {
  const name = raw.trim().slice(0, 8);
  return name || fallback;
}

export function loadSettings(): Partial<Settings> | null {
  if (typeof localStorage === "undefined") return null;
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as Partial<Settings>;
    return data && typeof data === "object" ? data : null;
  } catch {
    return null;
  }
}

export function saveSettings(settings: Settings) {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    /* ignore quota */
  }
}

function pick<T>(arr: readonly T[], rng: () => number): T {
  return arr[Math.floor(rng() * arr.length)]!;
}

function irand(rng: () => number, lo: number, hi: number) {
  return lo + Math.floor(rng() * (hi - lo + 1));
}

function unique(xs: string[]) {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const x of xs) {
    if (seen.has(x)) continue;
    seen.add(x);
    out.push(x);
  }
  return out;
}

function pack(
  partial: Omit<Question, "choices"> & { distractors: string[] },
): Question | null {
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

function generateQuestion(level: Level, rng: () => number, n: number): Question {
  for (let attempt = 0; attempt < 24; attempt++) {
    const id = `gen-${level}-${n}-${attempt}`;
    const made = level === "basic" ? genBasic(rng, id) : genAdvanced(rng, id);
    if (made && made.choices.includes(made.answer) && new Set(made.choices).size === 4) return made;
  }
  return {
    id: `gen-fallback-${n}`,
    level,
    law: "product",
    label: "同底數冪相乘",
    stem: "2³×2⁴",
    choices: ["2⁷", "2¹²", "2¹", "4⁷"],
    answer: "2⁷",
    explain: "同底相乘，指數相加 3+4=7 → 2⁷",
  };
}

function genBasic(rng: () => number, id: string, force?: "notation" | "product" | "quotient"): Question | null {
  let roll = rng();
  if (force === "notation") roll = 0;
  else if (force === "product") roll = 0.5;
  else if (force === "quotient") roll = 0.9;
  if (roll < 0.34) {
    const v = pick(VARS, rng);
    const k = irand(rng, 2, 6);
    const answer = `${v}${sup(k)}`;
    return pack({
      id,
      level: "basic",
      law: "notation",
      label: "指數記數",
      stem: Array.from({ length: k }, () => v).join("×"),
      answer,
      explain: `${v} 連乘 ${k} 次 → ${answer}`,
      distractors: [`${k}${v}`, `${v}${sup(k + 1)}`, `${v}${sup(Math.max(1, k - 1))}`, `${k}${v}${sup(1)}`],
    });
  }
  if (roll < 0.72) {
    const numeric = rng() < 0.55;
    const base = numeric ? String(pick([2, 3, 5, 6, 7, 10], rng)) : pick(VARS, rng);
    const a = irand(rng, 1, 8);
    const b = irand(rng, 1, 8);
    const answer = `${base}${sup(a + b)}`;
    return pack({
      id,
      level: "basic",
      law: "product",
      label: "同底數冪相乘",
      stem: `${base}${sup(a)}×${base}${sup(b)}`,
      answer,
      explain: `同底相乘，指數相加 ${a}+${b}=${a + b} → ${answer}`,
      distractors: [
        `${base}${sup(a * b === a + b ? a + b + 3 : a * b)}`,
        `${base}${sup(Math.abs(a - b) === a + b ? a + b + 2 : Math.abs(a - b) || a + b + 1)}`,
        numeric ? `${Number(base) * Number(base)}${sup(a + b)}` : `${base}${sup(a + b + 2)}`,
      ],
    });
  }
  const numeric = rng() < 0.5;
  const base = numeric ? String(pick([2, 3, 4, 5, 7, 8], rng)) : pick(VARS, rng);
  const hi = irand(rng, 5, 12);
  const lo = irand(rng, 1, hi - 1);
  const diff = hi - lo;
  const answer = `${base}${sup(diff)}`;
  return pack({
    id,
    level: "basic",
    law: "quotient",
    label: "同底數冪相除",
    stem: `${base}${sup(hi)}÷${base}${sup(lo)}`,
    answer,
    explain: `同底相除，指數相減 ${hi}−${lo}=${diff} → ${answer}`,
    distractors: [
      `${base}${sup(hi + lo)}`,
      `${base}${sup(diff + 2 === hi + lo ? diff + 3 : diff + 2)}`,
      `${base}${sup(hi * lo > 36 ? hi + lo + 1 : hi * lo === diff ? diff + 4 : hi * lo)}`,
    ],
  });
}

function genAdvanced(
  rng: () => number,
  id: string,
  force?: "adv-product" | "adv-quotient" | "power" | "power-coeff",
): Question | null {
  let roll = rng();
  if (force === "adv-product") roll = 0;
  else if (force === "adv-quotient") roll = 0.5;
  else if (force === "power" || force === "power-coeff") roll = 0.9;
  const v = pick(VARS, rng);
  if (roll < 0.38) {
    const c1 = pick([2, 3, 4, 5, 6], rng);
    const c2 = pick([2, 3, 4, 5], rng);
    const e1 = irand(rng, 1, 6);
    const e2 = irand(rng, 1, 6);
    const coeff = c1 * c2;
    const exp = e1 + e2;
    const answer = `${coeff}${v}${sup(exp)}`;
    return pack({
      id,
      level: "advanced",
      law: "product",
      label: "同底數冪相乘",
      stem: `(${c1}${v}${sup(e1)})(${c2}${v}${sup(e2)})`,
      answer,
      explain: `係數 ${c1}×${c2}=${coeff}；指數 ${e1}+${e2}=${exp} → ${answer}`,
      distractors: [
        `${coeff}${v}${sup(e1 * e2 === exp ? exp + 2 : e1 * e2)}`,
        `${c1 + c2 === coeff ? coeff + c1 : c1 + c2}${v}${sup(exp)}`,
        `${coeff}${v}${sup(exp + 1)}`,
      ],
    });
  }
  if (roll < 0.7) {
    const c = pick([2, 3, 4, 5, 6], rng);
    const d = pick([2, 3, 4], rng);
    const remain = irand(rng, 1, 6);
    const cancel = irand(rng, 1, 5);
    const whole = c * d;
    const answer = `${c}${v}${sup(remain)}`;
    return pack({
      id,
      level: "advanced",
      law: "quotient",
      label: "同底數冪相除",
      stem: `${whole}${v}${sup(remain + cancel)}÷${d}${v}${sup(cancel)}`,
      answer,
      explain: `係數 ${whole}÷${d}=${c}；指數相減 ${remain + cancel}−${cancel}=${remain} → ${answer}`,
      distractors: [
        `${c}${v}${sup(remain + cancel + cancel)}`,
        `${whole}${v}${sup(remain)}`,
        `${c}${v}${sup(remain + 1)}`,
        `${d === c ? c + 1 : d}${v}${sup(remain)}`,
      ],
    });
  }
  if (force === "power" || (force !== "power-coeff" && rng() < 0.5)) {
    const numeric = rng() < 0.5;
    const base = numeric ? String(pick([2, 3, 5, 6], rng)) : v;
    const e = irand(rng, 2, 6);
    const n = irand(rng, 2, 4);
    const answer = `${base}${sup(e * n)}`;
    const stacked = e ** n;
    return pack({
      id,
      level: "advanced",
      law: "power",
      label: "冪的乘方",
      stem: `(${base}${sup(e)})${sup(n)}`,
      answer,
      explain: `冪的乘方，指數相乘 ${e}×${n}=${e * n} → ${answer}`,
      distractors: [
        `${base}${sup(e + n === e * n ? e * n + 2 : e + n)}`,
        `${base}${sup(stacked === e * n ? e * n + 3 : stacked)}`,
        `${base}${sup(e * n + 1)}`,
      ],
    });
  }
  const c = pick([2, 3, 4], rng);
  const e = irand(rng, 1, 4);
  const n = pick([2, 3], rng);
  const coeff = c ** n;
  const answer = `${coeff}${v}${sup(e * n)}`;
  return pack({
    id,
    level: "advanced",
    law: "power",
    label: "冪的乘方",
    stem: `(${c}${v}${sup(e)})${sup(n)}`,
    answer,
    explain: `${c}${sup(n)}=${coeff}；指數 ${e}×${n}=${e * n} → ${answer}`,
    distractors: [
      `${c * n === coeff ? coeff + 2 : c * n}${v}${sup(e * n)}`,
      `${coeff}${v}${sup(e + n === e * n ? e * n + 2 : e + n)}`,
      `${coeff}${v}${sup(e * n + 1)}`,
    ],
  });
}

export function buildDeck(
  level: LevelMode,
  size: number,
  rng: () => number = Math.random,
  topic: Topic = "index",
): Question[] {
  if (topic === "chance") return buildChanceDeck(level, size, rng);
  const pool = QUESTIONS.filter((q) => {
    if (level === "basic") return q.level === "basic" && q.law !== "power" && q.law !== "mixed";
    return true;
  });
  if (level === "basic") {
    const shuffled = shuffle(pool, rng);
    const out: Question[] = [];
    let i = 0;
    while (out.length < size) {
      if (i < shuffled.length) out.push(shuffled[i]!);
      else out.push(generateQuestion("basic", rng, out.length));
      i++;
    }
    return out;
  }
  const basics = shuffle(
    pool.filter((q) => q.level === "basic"),
    rng,
  );
  const adv = shuffle(
    pool.filter((q) => q.level === "advanced"),
    rng,
  );
  const out: Question[] = [];
  let bi = 0;
  let ai = 0;
  while (out.length < size) {
    out.push(bi < basics.length ? basics[bi]! : generateQuestion("basic", rng, out.length));
    bi++;
    if (out.length >= size) break;
    out.push(ai < adv.length ? adv[ai]! : generateQuestion("advanced", rng, out.length));
    ai++;
    if (out.length >= size) break;
    out.push(ai < adv.length ? adv[ai]! : generateQuestion("advanced", rng, out.length));
    ai++;
  }
  return out.slice(0, size);
}

type RaceKind = "notation" | "product" | "quotient" | "adv-product" | "adv-quotient" | "power" | "power-coeff";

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

function questionOfKind(kind: RaceKind, rng: () => number, id: string): Question | null {
  if (kind === "notation" || kind === "product" || kind === "quotient") return genBasic(rng, id, kind);
  return genAdvanced(rng, id, kind);
}

export function buildRacePairs(
  level: LevelMode,
  size: number,
  rng: () => number = Math.random,
  topic: Topic = "index",
): { left: Question; right: Question }[] {
  if (topic === "chance") return buildChancePairs(level, size, rng);
  const basic: RaceKind[] = ["notation", "product", "quotient"];
  const advanced: RaceKind[] = ["adv-product", "adv-quotient", "power", "power-coeff"];
  const out: { left: Question; right: Question }[] = [];
  let n = 0;
  while (out.length < size) {
    const kind = level === "basic" || rng() < 0.28 ? pick(basic, rng) : pick(advanced, rng);
    let pair: { left: Question; right: Question } | null = null;
    for (let attempt = 0; attempt < 40; attempt++) {
      const left = questionOfKind(kind, rng, `race-L-${n}-${attempt}`);
      const right = questionOfKind(kind, rng, `race-R-${n}-${attempt}`);
      if (left && right && apart(left, right)) {
        pair = { left, right };
        break;
      }
    }
    n++;
    if (pair) out.push(pair);
    else if (n > size * 8) break;
  }
  return out;
}

export type Settle = {
  okL: boolean;
  okR: boolean;
  reasonL: Reason;
  reasonR: Reason;
  rawL: number;
  rawR: number;
  streakL: number;
  streakR: number;
  deltaAdvantage: number;
  speed: Side | null;
};

function rawPoints(reason: Reason, streakAfter: number, speed: boolean) {
  if (reason === "miss") return 0;
  if (reason === "bad") return -5;
  const combo = streakAfter >= 2 ? Math.min(4, streakAfter) : 0;
  return 10 + combo + (speed ? 3 : 0);
}

export function settlePair(input: {
  answer: string;
  pickL: string | null;
  pickR: string | null;
  atL: number | null;
  atR: number | null;
  streakL: number;
  streakR: number;
}): Settle {
  const reasonOf = (pick: string | null): Reason =>
    pick == null ? "miss" : pick === input.answer ? "ok" : "bad";
  const reasonL = reasonOf(input.pickL);
  const reasonR = reasonOf(input.pickR);
  const okL = reasonL === "ok";
  const okR = reasonR === "ok";
  const streakL = okL ? Math.min(5, input.streakL + 1) : 0;
  const streakR = okR ? Math.min(5, input.streakR + 1) : 0;
  let speed: Side | null = null;
  if (okL && okR && input.atL != null && input.atR != null) {
    if (input.atL < input.atR) speed = "L";
    else if (input.atR < input.atL) speed = "R";
  }
  let deltaAdvantage = 0;
  if (okL && !okR) deltaAdvantage += 20 + Math.min(6, streakL * 2);
  else if (okR && !okL) deltaAdvantage -= 20 + Math.min(6, streakR * 2);
  else if (speed === "L") deltaAdvantage += 12;
  else if (speed === "R") deltaAdvantage -= 12;
  else if (reasonL === "bad" && reasonR === "miss") deltaAdvantage -= 8;
  else if (reasonR === "bad" && reasonL === "miss") deltaAdvantage += 8;
  return {
    okL,
    okR,
    reasonL,
    reasonR,
    rawL: rawPoints(reasonL, streakL, speed === "L"),
    rawR: rawPoints(reasonR, streakR, speed === "R"),
    streakL,
    streakR,
    deltaAdvantage,
    speed,
  };
}

export function settleSolo(ok: boolean, streakBefore: number) {
  if (ok) {
    const streak = Math.min(5, streakBefore + 1);
    const combo = streak >= 2 ? Math.min(4, streak) : 0;
    return { raw: 10 + combo, streak, pull: 16 + Math.min(6, streak * 2), reason: "ok" as const };
  }
  return { raw: -5, streak: 0, pull: -10, reason: "bad" as const };
}

export function clampRope(n: number) {
  return Math.max(-ROPE_MAX, Math.min(ROPE_MAX, n));
}

export function runLogicSelfCheck() {
  const rng = mulberry32(7);
  for (const level of ["basic", "challenge"] as const) {
    const deck = buildDeck(level, 80, rng);
    if (deck.length !== 80) throw new Error(`deck ${level} ${deck.length}`);
    for (const q of deck) {
      if (!q.choices.includes(q.answer)) throw new Error(`answer missing ${q.id} ${q.stem}`);
      if (new Set(q.choices).size !== 4) throw new Error(`choices ${q.id} ${q.choices.join("|")}`);
    }
    const pairs = buildRacePairs(level, 40, rng);
    if (pairs.length !== 40) throw new Error(`pairs ${level} ${pairs.length}`);
    for (const pair of pairs) {
      if (!apart(pair.left, pair.right)) throw new Error(`twin ${pair.left.stem} / ${pair.right.stem}`);
      for (const q of [pair.left, pair.right]) {
        if (!q.choices.includes(q.answer) || new Set(q.choices).size !== 4) {
          throw new Error(`twin choices ${q.id}`);
        }
      }
    }
  }
  const onlyL = settlePair({
    answer: "a²",
    pickL: "a²",
    pickR: "2a",
    atL: 10,
    atR: 20,
    streakL: 1,
    streakR: 0,
  });
  if (!onlyL.okL || onlyL.okR || onlyL.rawL !== 12 || onlyL.rawR !== -5 || onlyL.deltaAdvantage <= 0) {
    throw new Error(`onlyL ${JSON.stringify(onlyL)}`);
  }
  const both = settlePair({
    answer: "a²",
    pickL: "a²",
    pickR: "a²",
    atL: 30,
    atR: 10,
    streakL: 0,
    streakR: 2,
  });
  if (both.speed !== "R" || both.rawR !== 16 || both.deltaAdvantage >= 0) {
    throw new Error(`both ${JSON.stringify(both)}`);
  }
  const slip = settlePair({
    answer: "a²",
    pickL: "no",
    pickR: null,
    atL: 5,
    atR: null,
    streakL: 3,
    streakR: 1,
  });
  if (slip.reasonL !== "bad" || slip.reasonR !== "miss" || slip.deltaAdvantage !== -8 || slip.streakL !== 0) {
    throw new Error(`slip ${JSON.stringify(slip)}`);
  }
  checkChance(rng);
  const solo = settleSolo(true, 2);
  if (solo.raw !== 13 || solo.streak !== 3) throw new Error(`solo ${JSON.stringify(solo)}`);
}

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
