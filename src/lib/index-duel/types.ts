export type Law =
  | "notation"
  | "product"
  | "quotient"
  | "power"
  | "mixed"
  | "sure"
  | "count"
  | "multiple"
  | "complement"
  | "union";
export type Level = "basic" | "advanced";
export type LevelMode = "basic" | "challenge";
export type PlayMode = "sync" | "race";
export type Topic = "index" | "chance";
export type Side = "L" | "R";
export type Reason = "ok" | "bad" | "miss";
export type EndReason = "rounds" | "time" | "rope";

export type Question = {
  id: string;
  level: Level;
  law: Law;
  label: string;
  stem: string;
  choices: string[];
  answer: string;
  explain: string;
};

export type Settings = {
  topic: Topic;
  play: PlayMode;
  level: LevelMode;
  rounds: 6 | 8 | 12;
  qSeconds: 12 | 18 | 25;
  matchSeconds: 90 | 120 | 180;
  nameL: string;
  nameR: string;
  hints: boolean;
  sound: boolean;
};

export type Player = {
  score: number;
  streak: number;
  maxStreak: number;
  correct: number;
  wrong: number;
  miss: number;
  answered: number;
  timeMs: number;
  fastest: number | null;
};

export type ReviewSide = { chosen: string | null; reason: Reason };

export type ReviewItem = {
  n: number;
  stem: string;
  label: string;
  explain: string;
  answer: string;
  L?: ReviewSide;
  R?: ReviewSide;
};
