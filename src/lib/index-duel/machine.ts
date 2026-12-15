import {
  REVEAL_MS,
  COUNT_MS,
  GO_MS,
  RACE_HOLD_MS,
  buildDeck,
  buildRacePairs,
  clampRope,
  settlePair,
  settleSolo,
  shuffle,
} from "./logic";
import type { EndReason, Player, Question, Reason, ReviewItem, Settings, Side } from "./types";

export type Phase = "setup" | "countdown" | "sync" | "reveal" | "race" | "pause" | "end";
export type Yank = Side | "shake" | null;

export type Lock = { index: number; at: number };

export type SyncRound = {
  q: Question;
  choicesL: string[];
  choicesR: string[];
  lockL: Lock | null;
  lockR: Lock | null;
  startedAt: number;
};

export type Reveal = {
  until: number;
  q: Question;
  choicesL: string[];
  choicesR: string[];
  pickL: number | null;
  pickR: number | null;
  reasonL: Reason;
  reasonR: Reason;
  appliedL: number;
  appliedR: number;
  speed: Side | null;
};

export type RaceFeedback = { ok: boolean; applied: number; title: string };

export type RaceSide = {
  index: number;
  choices: string[];
  feedback: RaceFeedback | null;
  holdUntil: number | null;
  exhausted: boolean;
  shownAt: number;
};

export type State = {
  phase: Phase;
  pausedFrom: Phase | null;
  settings: Settings;
  deck: Question[];
  deckR: Question[];
  playerL: Player;
  playerR: Player;
  advantage: number;
  sync: SyncRound | null;
  reveal: Reveal | null;
  raceL: RaceSide | null;
  raceR: RaceSide | null;
  roundIndex: number;
  review: ReviewItem[];
  deadline: number;
  pausedAt: number;
  cd: number;
  cdUntil: number;
  endReason: EndReason | null;
  yank: Yank;
  yankId: number;
  ropeArmed: boolean;
};

export function freshPlayer(): Player {
  return {
    score: 0,
    streak: 0,
    maxStreak: 0,
    correct: 0,
    wrong: 0,
    miss: 0,
    answered: 0,
    timeMs: 0,
    fastest: null,
  };
}

export function createSetup(settings: Settings): State {
  return {
    phase: "setup",
    pausedFrom: null,
    settings,
    deck: [],
    deckR: [],
    playerL: freshPlayer(),
    playerR: freshPlayer(),
    advantage: 0,
    sync: null,
    reveal: null,
    raceL: null,
    raceR: null,
    roundIndex: 0,
    review: [],
    deadline: 0,
    pausedAt: 0,
    cd: 3,
    cdUntil: 0,
    endReason: null,
    yank: null,
    yankId: 0,
    ropeArmed: false,
  };
}

function withScore(player: Player, raw: number, reason: Reason, streak: number, elapsed: number | null): { player: Player; applied: number } {
  const score = Math.max(0, player.score + raw);
  const applied = score - player.score;
  const answered = player.answered + (reason === "miss" ? 0 : 1);
  const timeMs = player.timeMs + (elapsed != null && reason !== "miss" ? elapsed : 0);
  let fastest = player.fastest;
  if (reason === "ok" && elapsed != null) fastest = fastest == null ? elapsed : Math.min(fastest, elapsed);
  return {
    applied,
    player: {
      score,
      streak,
      maxStreak: Math.max(player.maxStreak, streak),
      correct: player.correct + (reason === "ok" ? 1 : 0),
      wrong: player.wrong + (reason === "bad" ? 1 : 0),
      miss: player.miss + (reason === "miss" ? 1 : 0),
      answered,
      timeMs,
      fastest,
    },
  };
}

function openSync(state: State, now: number): State {
  const q = state.deck[state.roundIndex];
  if (!q) return finish(state, "rounds");
  const sync: SyncRound = {
    q,
    choicesL: shuffle(q.choices),
    choicesR: shuffle(q.choices),
    lockL: null,
    lockR: null,
    startedAt: now,
  };
  return {
    ...state,
    phase: "sync",
    sync,
    reveal: null,
    deadline: now + state.settings.qSeconds * 1000,
    yank: null,
  };
}

function raceDeck(state: State, side: Side) {
  return side === "L" ? state.deck : state.deckR;
}

function openRaceSide(deck: Question[], index: number, now: number): RaceSide {
  const q = deck[index];
  if (!q) return { index, choices: [], feedback: null, holdUntil: null, exhausted: true, shownAt: now };
  return { index, choices: shuffle(q.choices), feedback: null, holdUntil: null, exhausted: false, shownAt: now };
}

function enterPlay(state: State, now: number): State {
  if (state.settings.play === "race") {
    return {
      ...state,
      phase: "race",
      raceL: openRaceSide(state.deck, 0, now),
      raceR: openRaceSide(state.deckR, 0, now),
      deadline: now + state.settings.matchSeconds * 1000,
      reveal: null,
      sync: null,
    };
  }
  return openSync(state, now);
}

export function beginCountdown(state: State, now: number): State {
  const size = state.settings.play === "race" ? 80 : state.settings.rounds;
  const pairs = state.settings.play === "race" ? buildRacePairs(state.settings.level, size, Math.random, state.settings.topic) : null;
  return {
    ...createSetup(state.settings),
    phase: "countdown",
    deck: pairs ? pairs.map((pair) => pair.left) : buildDeck(state.settings.level, size, Math.random, state.settings.topic),
    deckR: pairs ? pairs.map((pair) => pair.right) : [],
    cd: 3,
    cdUntil: now + COUNT_MS,
  };
}

export function patchSettings(state: State, patch: Partial<Settings>): State {
  if (state.phase !== "setup") return state;
  return { ...state, settings: { ...state.settings, ...patch } };
}

function yankOf(delta: number): Yank {
  if (delta > 0) return "L";
  if (delta < 0) return "R";
  return "shake";
}

function settleSync(state: State, now: number): State {
  const sync = state.sync;
  if (!sync || state.phase !== "sync") return state;
  const pickText = (choices: string[], lock: Lock | null) => (lock ? (choices[lock.index] ?? null) : null);
  const pickL = pickText(sync.choicesL, sync.lockL);
  const pickR = pickText(sync.choicesR, sync.lockR);
  const settled = settlePair({
    answer: sync.q.answer,
    pickL,
    pickR,
    atL: sync.lockL?.at ?? null,
    atR: sync.lockR?.at ?? null,
    streakL: state.playerL.streak,
    streakR: state.playerR.streak,
  });
  const elapsedL = sync.lockL ? Math.max(0, sync.lockL.at - sync.startedAt) : null;
  const elapsedR = sync.lockR ? Math.max(0, sync.lockR.at - sync.startedAt) : null;
  const left = withScore(state.playerL, settled.rawL, settled.reasonL, settled.streakL, elapsedL);
  const right = withScore(state.playerR, settled.rawR, settled.reasonR, settled.streakR, elapsedR);
  const advantage = clampRope(state.advantage + settled.deltaAdvantage);
  const review = state.review.slice();
  if (!(settled.okL && settled.okR)) {
    review.push({
      n: state.roundIndex + 1,
      stem: sync.q.stem,
      label: sync.q.label,
      explain: sync.q.explain,
      answer: sync.q.answer,
      L: { chosen: pickL, reason: settled.reasonL },
      R: { chosen: pickR, reason: settled.reasonR },
    });
  }
  const reveal: Reveal = {
    until: now + REVEAL_MS,
    q: sync.q,
    choicesL: sync.choicesL,
    choicesR: sync.choicesR,
    pickL: sync.lockL?.index ?? null,
    pickR: sync.lockR?.index ?? null,
    reasonL: settled.reasonL,
    reasonR: settled.reasonR,
    appliedL: left.applied,
    appliedR: right.applied,
    speed: settled.speed,
  };
  return {
    ...state,
    phase: "reveal",
    sync: null,
    reveal,
    playerL: left.player,
    playerR: right.player,
    advantage,
    review,
    yank: yankOf(settled.deltaAdvantage),
    yankId: state.yankId + 1,
    ropeArmed: Math.abs(advantage) >= 100,
  };
}

function finish(state: State, reason: EndReason): State {
  return {
    ...state,
    phase: "end",
    endReason: state.ropeArmed || Math.abs(state.advantage) >= 100 ? "rope" : reason,
    pausedFrom: null,
    sync: null,
    reveal: null,
  };
}

function afterReveal(state: State, now: number): State {
  if (Math.abs(state.advantage) >= 100) return finish(state, "rope");
  const next = state.roundIndex + 1;
  if (next >= state.settings.rounds) return finish(state, "rounds");
  return openSync({ ...state, roundIndex: next, ropeArmed: false }, now);
}

function advanceRace(state: State, side: Side, now: number): State {
  const key = side === "L" ? "raceL" : "raceR";
  const current = state[key];
  if (!current) return state;
  const next = openRaceSide(raceDeck(state, side), current.index + 1, now);
  const updated: State = { ...state, [key]: next };
  if (updated.ropeArmed || Math.abs(updated.advantage) >= 100) return finish(updated, "rope");
  if (updated.raceL?.exhausted && updated.raceR?.exhausted) return finish(updated, "rounds");
  return updated;
}

function pickRace(state: State, side: Side, index: number, now: number): State | null {
  const key = side === "L" ? "raceL" : "raceR";
  const current = state[key];
  if (!current || current.exhausted || current.holdUntil) return null;
  const q = raceDeck(state, side)[current.index];
  if (!q) return null;
  const chosen = current.choices[index];
  if (chosen == null) return null;
  const playerKey = side === "L" ? "playerL" : "playerR";
  const player = state[playerKey];
  const solo = settleSolo(chosen === q.answer, player.streak);
  const elapsed = Math.max(0, now - current.shownAt);
  const granted = withScore(player, solo.raw, solo.reason, solo.streak, elapsed);
  const sign = side === "L" ? 1 : -1;
  const advantage = clampRope(state.advantage + sign * solo.pull);
  const review = state.review.slice();
  if (solo.reason === "bad") {
    const item: ReviewItem = {
      n: current.index + 1,
      stem: q.stem,
      label: q.label,
      explain: q.explain,
      answer: q.answer,
    };
    if (side === "L") item.L = { chosen, reason: "bad" };
    else item.R = { chosen, reason: "bad" };
    review.push(item);
  }
  const feedback: RaceFeedback = {
    ok: solo.reason === "ok",
    applied: granted.applied,
    title: q.label,
  };
  return {
    ...state,
    [playerKey]: granted.player,
    [key]: { ...current, feedback, holdUntil: now + RACE_HOLD_MS },
    advantage,
    review,
    yank: solo.reason === "ok" ? side : "shake",
    yankId: state.yankId + 1,
    ropeArmed: state.ropeArmed || Math.abs(advantage) >= 100,
  };
}

export function onPick(state: State, side: Side, index: number, now: number): State | null {
  if (state.phase === "sync" && state.sync) {
    if (index < 0 || index > 3) return null;
    const sync = state.sync;
    if (side === "L" && sync.lockL) return null;
    if (side === "R" && sync.lockR) return null;
    const nextSync: SyncRound = {
      ...sync,
      lockL: side === "L" ? { index, at: now } : sync.lockL,
      lockR: side === "R" ? { index, at: now } : sync.lockR,
    };
    const drafted = { ...state, sync: nextSync };
    if (nextSync.lockL && nextSync.lockR) return settleSync(drafted, now);
    return drafted;
  }
  if (state.phase === "race") return pickRace(state, side, index, now);
  return null;
}

export function step(state: State, now: number): State | null {
  if (state.phase === "countdown") {
    if (now < state.cdUntil) return null;
    if (state.cd > 1) return { ...state, cd: state.cd - 1, cdUntil: now + COUNT_MS };
    if (state.cd === 1) return { ...state, cd: 0, cdUntil: now + GO_MS };
    return enterPlay(state, now);
  }
  if (state.phase === "sync") {
    if (now < state.deadline) return null;
    return settleSync(state, now);
  }
  if (state.phase === "reveal") {
    if (!state.reveal || now < state.reveal.until) return null;
    return afterReveal(state, now);
  }
  if (state.phase === "race") {
    let next = state;
    let changed = false;
    if (next.raceL?.holdUntil != null && now >= next.raceL.holdUntil) {
      next = advanceRace(next, "L", now);
      changed = true;
    }
    if (next.phase === "race" && next.raceR?.holdUntil != null && now >= next.raceR.holdUntil) {
      next = advanceRace(next, "R", now);
      changed = true;
    }
    if (next.phase !== "race") return next;
    if (now >= next.deadline) return finish(next, "time");
    return changed ? next : null;
  }
  return null;
}

export function pause(state: State, now: number): State | null {
  if (state.phase !== "sync" && state.phase !== "reveal" && state.phase !== "race") return null;
  return { ...state, phase: "pause", pausedFrom: state.phase, pausedAt: now };
}

function shiftRace(side: RaceSide | null, gap: number): RaceSide | null {
  if (!side) return side;
  return {
    ...side,
    shownAt: side.shownAt + gap,
    holdUntil: side.holdUntil == null ? null : side.holdUntil + gap,
  };
}

export function resume(state: State, now: number): State | null {
  if (state.phase !== "pause" || !state.pausedFrom) return null;
  const gap = Math.max(0, now - state.pausedAt);
  const sync = state.sync
    ? {
        ...state.sync,
        startedAt: state.sync.startedAt + gap,
        lockL: state.sync.lockL ? { ...state.sync.lockL, at: state.sync.lockL.at + gap } : null,
        lockR: state.sync.lockR ? { ...state.sync.lockR, at: state.sync.lockR.at + gap } : null,
      }
    : null;
  return {
    ...state,
    phase: state.pausedFrom,
    pausedFrom: null,
    deadline: state.deadline + gap,
    reveal: state.reveal ? { ...state.reveal, until: state.reveal.until + gap } : null,
    sync,
    raceL: shiftRace(state.raceL, gap),
    raceR: shiftRace(state.raceR, gap),
  };
}

export function quitToSetup(state: State): State {
  return createSetup(state.settings);
}

export function currentQuestion(state: State, side: Side): Question | null {
  const phase = state.phase === "pause" ? state.pausedFrom : state.phase;
  if ((phase === "sync" || phase === "reveal") && (state.sync?.q || state.reveal?.q)) {
    return state.reveal?.q ?? state.sync?.q ?? null;
  }
  if (phase === "race") {
    const race = side === "L" ? state.raceL : state.raceR;
    if (!race || race.exhausted) return null;
    return raceDeck(state, side)[race.index] ?? null;
  }
  return null;
}
