import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  BookOpen,
  Flag,
  Maximize2,
  Minimize2,
  Pause,
  Play as PlayIcon,
  RotateCcw,
  Timer,
  Volume2,
  VolumeX,
} from "lucide-react";
import { playCue, resumeAudio, unlockAudio } from "@/lib/index-duel/audio";
import {
  DEFAULT_SETTINGS,
  LAWS,
  loadSettings,
  saveSettings,
  teamName,
} from "@/lib/index-duel/logic";
import {
  beginCountdown,
  createSetup,
  currentQuestion,
  onPick,
  patchSettings,
  pause,
  quitToSetup,
  resume,
  step,
  type State,
} from "@/lib/index-duel/machine";
import type { Player, Reason, ReviewSide, Settings, Side } from "@/lib/index-duel/types";
import { MathExpr } from "./math-expr";
import { Rope } from "./rope";

const LEFT_CAPS = ["Q", "W", "A", "S"];
const RIGHT_CAPS = ["I", "O", "K", "L"];
const LEFT_CODES: Record<string, number> = { KeyQ: 0, KeyW: 1, KeyA: 2, KeyS: 3 };
const RIGHT_CODES: Record<string, number> = { KeyI: 0, KeyO: 1, KeyK: 2, KeyL: 3 };

function sanitize(partial: Partial<Settings>): Partial<Settings> {
  const out: Partial<Settings> = {};
  if (partial.play === "sync" || partial.play === "race") out.play = partial.play;
  if (partial.topic === "index" || partial.topic === "chance") out.topic = partial.topic;
  if (partial.level === "basic" || partial.level === "challenge") out.level = partial.level;
  if (partial.rounds === 6 || partial.rounds === 8 || partial.rounds === 12) out.rounds = partial.rounds;
  if (partial.qSeconds === 12 || partial.qSeconds === 18 || partial.qSeconds === 25) out.qSeconds = partial.qSeconds;
  if (partial.matchSeconds === 90 || partial.matchSeconds === 120 || partial.matchSeconds === 180) {
    out.matchSeconds = partial.matchSeconds;
  }
  if (typeof partial.nameL === "string") out.nameL = partial.nameL.slice(0, 8);
  if (typeof partial.nameR === "string") out.nameR = partial.nameR.slice(0, 8);
  if (typeof partial.hints === "boolean") out.hints = partial.hints;
  if (typeof partial.sound === "boolean") out.sound = partial.sound;
  return out;
}

function topicCopy(topic: Settings["topic"]) {
  if (topic === "chance") {
    return {
      title: "簡單概率(中三)",
      en: "CHANCE DUEL",
      lead: "同一塊白板搶答概率。題目短、數字小，答案是 0、1 或最簡分數。",
      basic: "必然是 1、不可能是 0，再加抽球、擲骰、1 至 12 的倍數。",
      challenge: "要化成最簡分數，包括「不是」和兩個簡單條件。",
      hint: "公式提示",
    };
  }
  return {
    title: "指數定律(中一)",
    en: "INDEX DUEL",
    lead: "兩隊站在同一塊螢幕前。答對就把繩結拉過來；揭曉之前，看不到對方選了什麼。",
    basic: "指數意義、同底相乘為主，加少量同底相除。",
    challenge: "相乘、相除、冪的乘方交錯，約一易兩難。",
    hint: "定律提示",
  };
}

function fmt(ms: number) {
  const s = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(s / 60);
  return `${String(m).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

function remainingMs(state: State, now: number) {
  if (state.phase === "pause") return Math.max(0, state.deadline - state.pausedAt);
  if (state.phase === "sync" || state.phase === "race") return Math.max(0, state.deadline - now);
  return 0;
}

function pointText(reason: Reason, applied: number) {
  if (reason === "miss") return "逾時";
  if (reason === "bad") return applied < 0 ? `答錯 ${applied}` : "答錯 · 0 分見底";
  return `答對 +${applied}`;
}

function chosenText(side?: ReviewSide) {
  if (!side) return "—";
  if (side.reason === "miss") return "逾時";
  return side.chosen ?? "—";
}

function summary(player: Player) {
  const seen = player.correct + player.wrong + player.miss;
  const rate = seen ? Math.round((100 * player.correct) / seen) : 0;
  const fast = player.fastest == null ? "—" : `${(player.fastest / 1000).toFixed(1)} 秒`;
  return `答對 ${player.correct}／${seen}（${rate}%）· 最高連擊 ${player.maxStreak} · 最快 ${fast}`;
}

function outcome(state: State) {
  const left = teamName(state.settings.nameL, "藍隊");
  const right = teamName(state.settings.nameR, "橙隊");
  let side: Side | "tie" = "tie";
  if (state.playerL.score !== state.playerR.score) side = state.playerL.score > state.playerR.score ? "L" : "R";
  else if (state.advantage !== 0) side = state.advantage > 0 ? "L" : "R";
  if (state.endReason === "rope" && state.advantage !== 0) side = state.advantage > 0 ? "L" : "R";
  const how =
    state.endReason === "rope" ? "繩結拉到盡頭" : state.endReason === "time" ? "時間到" : "題目完成";
  if (side === "tie") return { title: "平手", detail: `${how}，兩邊一樣強`, side, left, right };
  return { title: `${side === "L" ? left : right}勝出`, detail: how, side, left, right };
}

export function Game() {
  const [state, setState] = useState<State>(() => createSetup(DEFAULT_SETTINGS));
  const [now, setNow] = useState(0);
  const [fs, setFs] = useState(false);
  const ref = useRef(state);
  const lastSec = useRef(99);

  function cue(prev: State, next: State) {
    if (!next.settings.sound) return;
    if (next.phase === "countdown" && next.cd !== prev.cd) playCue(next.cd === 0 ? "go" : "tick");
    const prevLocks = (prev.sync?.lockL ? 1 : 0) + (prev.sync?.lockR ? 1 : 0);
    const nextLocks = (next.sync?.lockL ? 1 : 0) + (next.sync?.lockR ? 1 : 0);
    if (nextLocks > prevLocks) playCue("lock");
    if (next.yankId !== prev.yankId) playCue(next.yank === "shake" ? "bad" : "good");
    if (prev.phase !== "end" && next.phase === "end") playCue("win");
  }

  function commit(next: State | null) {
    if (!next || next === ref.current) return;
    const prev = ref.current;
    ref.current = next;
    setState(next);
    cue(prev, next);
  }

  useEffect(() => {
    const saved = loadSettings();
    if (!saved) return;
    commit(patchSettings(ref.current, sanitize(saved)));
    // hydrate once
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (state.phase === "setup") saveSettings(state.settings);
  }, [state.phase, state.settings]);

  useEffect(() => {
    const unlock = () => unlockAudio();
    const onVis = () => {
      if (document.visibilityState === "visible") resumeAudio();
    };
    const onFs = () => setFs(Boolean(document.fullscreenElement));
    window.addEventListener("pointerdown", unlock);
    document.addEventListener("visibilitychange", onVis);
    document.addEventListener("fullscreenchange", onFs);
    return () => {
      window.removeEventListener("pointerdown", unlock);
      document.removeEventListener("visibilitychange", onVis);
      document.removeEventListener("fullscreenchange", onFs);
    };
  }, []);

  useEffect(() => {
    let raf = 0;
    let lastUi = 0;
    const loop = () => {
      const t = performance.now();
      const prev = ref.current;
      const next = step(prev, t);
      if (next && next !== prev) commit(next);
      if (t - lastUi > 100) {
        lastUi = t;
        setNow(t);
        const live = ref.current;
        if ((live.phase === "sync" || live.phase === "race") && live.settings.sound) {
          const sec = Math.ceil(remainingMs(live, t) / 1000);
          if (sec !== lastSec.current) {
            if (sec > 0 && sec <= 5) playCue("tick");
            lastSec.current = sec;
          }
        }
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
    // commit is stable enough via ref.current
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) return;
      const live = ref.current;
      if (e.code === "Space" || e.code === "KeyP") {
        if (live.phase === "sync" || live.phase === "reveal" || live.phase === "race") {
          e.preventDefault();
          commit(pause(live, performance.now()));
        } else if (live.phase === "pause") {
          e.preventDefault();
          commit(resume(live, performance.now()));
        }
        return;
      }
      const t = performance.now();
      if (e.code in LEFT_CODES) {
        e.preventDefault();
        commit(onPick(live, "L", LEFT_CODES[e.code]!, t));
      } else if (e.code in RIGHT_CODES) {
        e.preventDefault();
        commit(onPick(live, "R", RIGHT_CODES[e.code]!, t));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const leftName = teamName(state.settings.nameL, "藍隊");
  const rightName = teamName(state.settings.nameR, "橙隊");
  const playing = state.phase === "sync" || state.phase === "reveal" || state.phase === "race" || state.phase === "pause";
  const remain = remainingMs(state, now);
  const totalMs =
    state.settings.play === "race" ? state.settings.matchSeconds * 1000 : state.settings.qSeconds * 1000;
  const urgent = (state.phase === "sync" || state.phase === "race") && remain <= 5000;

  function toggleFs() {
    const node = document.documentElement;
    if (!document.fullscreenElement) void node.requestFullscreen?.().catch(() => undefined);
    else void document.exitFullscreen?.().catch(() => undefined);
  }

  function toggleSound() {
    unlockAudio();
    const live = ref.current;
    commit({ ...live, settings: { ...live.settings, sound: !live.settings.sound } });
  }

  const [lobby, setLobby] = useState<"pick" | "options">("pick");
  const copy = topicCopy(state.settings.topic);
  const onCover = state.phase === "setup" && lobby === "pick";

  useEffect(() => {
    document.title = onCover ? "拔河遊戲" : copy.title;
  }, [onCover, copy.title]);

  return (
    <main className={`shell ${playing ? "is-play" : "is-scroll"} ${state.phase === "pause" ? "is-paused" : ""} ${state.settings.topic === "chance" ? "is-chance" : ""}`}>
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true" />
          <span>{onCover ? "拔河遊戲" : copy.title}</span>
        </div>
        {playing ? (
          <div className={`clock ${urgent ? "is-urgent" : ""}`} aria-live="polite">
            <span className="clock-num">
              {state.phase === "pause" ? "暫停" : state.phase === "reveal" ? "揭曉" : fmt(remain)}
            </span>
            {state.phase === "sync" ||
            state.phase === "race" ||
            (state.phase === "pause" && (state.pausedFrom === "sync" || state.pausedFrom === "race")) ? (
              <span
                className="clock-bar"
                style={{ transform: `scaleX(${Math.max(0, Math.min(1, remain / totalMs))})` }}
              />
            ) : null}
          </div>
        ) : (
          <p className="brand-en">{onCover ? "TUG DUEL" : copy.en}</p>
        )}
        <div className="top-actions">
          <button type="button" className="icon-btn" onClick={toggleSound} aria-label={state.settings.sound ? "關閉音效" : "開啟音效"}>
            {state.settings.sound ? <Volume2 /> : <VolumeX />}
          </button>
          <button type="button" className="icon-btn" onClick={toggleFs} aria-label={fs ? "離開全螢幕" : "全螢幕"}>
            {fs ? <Minimize2 /> : <Maximize2 />}
          </button>
          {playing ? (
            <button
              type="button"
              className="icon-btn"
              onClick={() => {
                const live = ref.current;
                const t = performance.now();
                commit(live.phase === "pause" ? resume(live, t) : pause(live, t));
              }}
              aria-label={state.phase === "pause" ? "繼續" : "暫停"}
            >
              {state.phase === "pause" ? <PlayIcon /> : <Pause />}
            </button>
          ) : null}
        </div>
      </header>

      {state.phase === "setup" ? (
        <Setup
          settings={state.settings}
          copy={copy}
          lobby={lobby}
          onEnter={(topic) => {
            commit(patchSettings(ref.current, { topic }));
            setLobby("options");
          }}
          onBack={() => setLobby("pick")}
          onChange={(patch) => commit(patchSettings(ref.current, patch))}
          onStart={() => {
            unlockAudio();
            const t = performance.now();
            setNow(t);
            lastSec.current = 99;
            commit(beginCountdown(ref.current, t));
          }}
        />
      ) : null}

      {state.phase === "countdown" ? (
        <section className="countdown" aria-live="assertive">
          <p className="countdown-kicker">
            {copy.title}
            {" · "}
            {state.settings.level === "basic" ? "MODE A · 基礎熱身" : "MODE B · 綜合挑戰"}
            {" · "}
            {state.settings.play === "sync" ? "同步拔河" : "分題競速"}
          </p>
          <p className="countdown-num">{state.cd === 0 ? "開始" : state.cd}</p>
          <p className="countdown-sub">
            {leftName} 對 {rightName}
          </p>
        </section>
      ) : null}

      {playing ? (
        <Play
          state={state}
          leftName={leftName}
          rightName={rightName}
          onPick={(side, index) => commit(onPick(ref.current, side, index, performance.now()))}
        />
      ) : null}

      {state.phase === "pause" ? (
        <PauseTeach
          state={state}
          leftName={leftName}
          rightName={rightName}
          onResume={() => commit(resume(ref.current, performance.now()))}
          onSetup={() => commit(quitToSetup(ref.current))}
        />
      ) : null}

      {state.phase === "end" ? <End state={state} onAgain={() => {
        unlockAudio();
        const t = performance.now();
        setNow(t);
        lastSec.current = 99;
        commit(beginCountdown(ref.current, t));
      }} onSetup={() => commit(quitToSetup(ref.current))} /> : null}
    </main>
  );
}

function Setup({
  settings,
  copy,
  lobby,
  onEnter,
  onBack,
  onChange,
  onStart,
}: {
  settings: Settings;
  copy: ReturnType<typeof topicCopy>;
  lobby: "pick" | "options";
  onEnter: (topic: Settings["topic"]) => void;
  onBack: () => void;
  onChange: (patch: Partial<Settings>) => void;
  onStart: () => void;
}) {
  return (
    <section className="setup">
      <div className="setup-hero">
        <p className="kicker">電子白板 · 雙人同時</p>
        <h1>{lobby === "pick" ? "拔河遊戲" : copy.title}</h1>
        <p className="lead">
          {lobby === "pick" ? "先揀課題。入去之後先再揀同步拔河或分題競速。" : copy.lead}
        </p>
      </div>
      <Rope
        advantage={0}
        yank={null}
        yankId={0}
        nameL={teamName(settings.nameL, "藍隊")}
        nameR={teamName(settings.nameR, "橙隊")}
      />
      <div className="lobby-deck">
      {lobby === "pick" ? (
        <div className="mode-grid">
          <button type="button" className="mode-card" onClick={() => onEnter("index")}>
            <span className="mode-label">課題</span>
            <strong>指數定律(中一)</strong>
            <span>同底相乘、相除、冪的乘方。適合指數定律。</span>
          </button>
          <button type="button" className="mode-card" onClick={() => onEnter("chance")}>
            <span className="mode-label">課題</span>
            <strong>簡單概率(中三)</strong>
            <span>抽球、擲骰、小範圍倍數。答案是 0、1 或最簡分數。</span>
          </button>
        </div>
      ) : (
        <>
      <button type="button" className="btn btn-ghost back-link" onClick={onBack}>
        返回課題
      </button>

      <div className="mode-grid">
        <button
          type="button"
          className={`mode-card ${settings.play === "sync" ? "is-on" : ""}`}
          aria-pressed={settings.play === "sync"}
          onClick={() => onChange({ play: "sync" })}
        >
          <span className="mode-label">適合白板</span>
          <strong>同步拔河</strong>
          <span>同一題一起作答。兩人都鎖定，或單題時間到，才一起揭曉。</span>
        </button>
        <button
          type="button"
          className={`mode-card ${settings.play === "race" ? "is-on" : ""}`}
          aria-pressed={settings.play === "race"}
          onClick={() => onChange({ play: "race" })}
        >
          <span className="mode-label">保留原賽制</span>
          <strong>分題競速</strong>
          <span>各答各的，題型相同、數字不同，抄不到對方的答案。答完只顯示對錯。</span>
        </button>
      </div>

      <div className="mode-grid">
        <button
          type="button"
          className={`mode-card ${settings.level === "basic" ? "is-on" : ""}`}
          aria-pressed={settings.level === "basic"}
          onClick={() => onChange({ level: "basic" })}
        >
          <span className="mode-label">MODE A</span>
          <strong>基礎熱身</strong>
          <span>{copy.basic}</span>
        </button>
        <button
          type="button"
          className={`mode-card ${settings.level === "challenge" ? "is-on" : ""}`}
          aria-pressed={settings.level === "challenge"}
          onClick={() => onChange({ level: "challenge" })}
        >
          <span className="mode-label">MODE B</span>
          <strong>綜合挑戰</strong>
          <span>{copy.challenge}</span>
        </button>
      </div>

      <div className="setup-grid">
        {settings.play === "sync" ? (
          <>
            <fieldset>
              <legend>題數</legend>
              <div className="seg">
                {([6, 8, 12] as const).map((n) => (
                  <Seg key={n} on={settings.rounds === n} onClick={() => onChange({ rounds: n })}>
                    {n} 題
                  </Seg>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend>每題秒數</legend>
              <div className="seg">
                {([12, 18, 25] as const).map((n) => (
                  <Seg key={n} on={settings.qSeconds === n} onClick={() => onChange({ qSeconds: n })}>
                    {n} 秒
                  </Seg>
                ))}
              </div>
            </fieldset>
          </>
        ) : (
          <fieldset>
            <legend>比賽時間</legend>
            <div className="seg">
              {([90, 120, 180] as const).map((n) => (
                <Seg key={n} on={settings.matchSeconds === n} onClick={() => onChange({ matchSeconds: n })}>
                  {n} 秒
                </Seg>
              ))}
            </div>
          </fieldset>
        )}

        <fieldset>
          <legend>{copy.hint}</legend>
          <div className="seg">
            <Seg on={settings.hints} onClick={() => onChange({ hints: true })}>顯示</Seg>
            <Seg on={!settings.hints} onClick={() => onChange({ hints: false })}>隱藏</Seg>
          </div>
        </fieldset>
      </div>

      <div className="names">
        <label className="name name-blue">
          <span>左 · 藍隊</span>
          <input
            value={settings.nameL}
            maxLength={8}
            autoComplete="off"
            onChange={(e) => onChange({ nameL: e.target.value })}
          />
        </label>
        <label className="name name-orange">
          <span>右 · 橙隊</span>
          <input
            value={settings.nameR}
            maxLength={8}
            autoComplete="off"
            onChange={(e) => onChange({ nameR: e.target.value })}
          />
        </label>
      </div>

      <ul className="rules">
        <li><Flag /> 答對 +10，連擊再加少許；答錯 −5，分數不會低於 0。</li>
        <li><Timer /> 只有你對，或雙方都對但你更快，繩結才會過來。拉到盡頭即勝。</li>
        <li><BookOpen /> 選項順序兩邊不同。鎖定後面板會蓋住，避免隔場偷看。</li>
      </ul>

      <button type="button" className="btn btn-start" onClick={onStart}>
        開始 3、2、1
      </button>
      <p className="keys-note">鍵盤：藍隊 Q W A S　·　橙隊 I O K L　·　空白鍵暫停。白板請橫向全螢幕。</p>
        </>
      )}
      </div>
    </section>
  );
}

function PauseTeach({
  state,
  leftName,
  rightName,
  onResume,
  onSetup,
}: {
  state: State;
  leftName: string;
  rightName: string;
  onResume: () => void;
  onSetup: () => void;
}) {
  const revealed = state.pausedFrom === "reveal";
  const left = currentQuestion(state, "L");
  const right = currentQuestion(state, "R");
  const split = Boolean(left && right && left.stem !== right.stem);
  const cards = split
    ? [
        { name: leftName, q: left },
        { name: rightName, q: right },
      ]
    : [{ name: "", q: left ?? right }];

  return (
    <div className="overlay is-teach">
      <p className="overlay-kicker">時間已凍結 · 講解題目</p>
      <div className={split ? "teach-grid" : "teach-single"}>
        {cards.map((card) =>
          card.q ? (
            <article className="teach-card" key={card.q.id + card.name}>
              <p className="q-kicker">
                {card.name ? `${card.name} · ` : ""}
                {card.q.label}
              </p>
              <div className="stem">
                <MathExpr text={card.q.stem} />
              </div>
              {state.settings.hints ? <LawHint rule={LAWS[card.q.law].rule} className="law-hint" /> : null}
              {revealed ? <p className="teach-explain">{card.q.explain}</p> : <p className="teach-note">答案未揭曉</p>}
            </article>
          ) : null,
        )}
      </div>
      <p className="overlay-copy">講解完按繼續，或按空白鍵。兩邊都準備好再開始。</p>
      <div className="row-actions">
        <button type="button" className="btn btn-blue" onClick={onResume}>
          <PlayIcon /> 繼續
        </button>
        <button type="button" className="btn btn-ghost" onClick={onSetup}>
          返回設定
        </button>
      </div>
    </div>
  );
}

function Seg({ on, onClick, children }: { on: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" className={on ? "is-on" : ""} aria-pressed={on} onClick={onClick}>
      {children}
    </button>
  );
}

function LawHint({ rule, className }: { rule: string; className: string }) {
  const [formula, gloss] = rule.split("　");
  return (
    <p className={className}>
      <span className="law-formula">
        {formula.includes("/") ? formula : <MathExpr text={formula} />}
      </span>
      {gloss ? <span className="law-gloss">{gloss}</span> : null}
    </p>
  );
}

function Pips({ streak, tone }: { streak: number; tone: "blue" | "orange" }) {
  return (
    <span className={`pips is-${tone}`} aria-label={`連擊 ${streak}`}>
      {Array.from({ length: 5 }, (_, i) => (
        <i key={i} className={i < streak ? "is-on" : ""} />
      ))}
    </span>
  );
}

function Play({
  state,
  leftName,
  rightName,
  onPick,
}: {
  state: State;
  leftName: string;
  rightName: string;
  onPick: (side: Side, index: number) => void;
}) {
  const syncLike = state.phase === "sync" || state.phase === "reveal" || (state.phase === "pause" && state.pausedFrom !== "race");
  const q = syncLike ? (state.reveal?.q ?? state.sync?.q ?? null) : null;
  const n = state.roundIndex + 1;
  const total = state.settings.play === "sync" ? state.settings.rounds : null;
  const leftQ = currentQuestion(state, "L");
  const rightQ = currentQuestion(state, "R");

  return (
    <section className={`stage ${state.settings.play === "race" && !syncLike ? "is-race" : "is-sync"}`}>
      {state.reveal && q ? (
        <div className="ticket">
          <div className="ticket-meta">
            <span>{total ? `第 ${n}／${total} 題` : "同一題"}</span>
            <span>{q.label}</span>
          </div>
          <div className="stem">
            <MathExpr text={q.stem} />
          </div>
          <div className="explain">
            <p>{q.explain}</p>
            <p className="explain-scores">
              <span className={state.reveal.reasonL === "ok" ? "is-ok" : "is-bad"}>
                {leftName} {pointText(state.reveal.reasonL, state.reveal.appliedL)}
                {state.reveal.speed === "L" ? " · 搶答" : ""}
              </span>
              <span className={state.reveal.reasonR === "ok" ? "is-ok" : "is-bad"}>
                {rightName} {pointText(state.reveal.reasonR, state.reveal.appliedR)}
                {state.reveal.speed === "R" ? " · 搶答" : ""}
              </span>
            </p>
          </div>
        </div>
      ) : null}

      <Rope
        advantage={state.advantage}
        yank={state.yank}
        yankId={state.yankId}
        nameL={leftName}
        nameR={rightName}
      />
      <div className="boards">
        <Team
          tone="blue"
          name={leftName}
          player={state.playerL}
          caps={LEFT_CAPS}
          hint="Q W · A S"
          choices={
            state.reveal?.choicesL ??
            state.sync?.choicesL ??
            state.raceL?.choices ??
            []
          }
          answer={q?.answer ?? leftQ?.answer ?? ""}
          stem={leftQ ? { stem: leftQ.stem, label: leftQ.label, law: leftQ.law } : null}
          tag={total ? `第 ${n}／${total} 題` : state.raceL ? `第 ${state.raceL.index + 1} 題` : ""}
          picked={state.reveal ? state.reveal.pickL : null}
          revealed={Boolean(state.reveal)}
          locked={Boolean(state.sync?.lockL) || Boolean(state.reveal) || Boolean(state.raceL?.holdUntil)}
          feedback={state.phase === "race" || state.pausedFrom === "race" ? state.raceL?.feedback ?? null : null}
          exhausted={Boolean(state.raceL?.exhausted) && state.settings.play === "race" && !state.reveal}
          status={teamStatus(state, "L")}
          onPick={(index) => onPick("L", index)}
          showLaw={state.settings.hints}
        />
        <Team
          tone="orange"
          name={rightName}
          player={state.playerR}
          caps={RIGHT_CAPS}
          hint="I O · K L"
          choices={
            state.reveal?.choicesR ??
            state.sync?.choicesR ??
            state.raceR?.choices ??
            []
          }
          answer={q?.answer ?? rightQ?.answer ?? ""}
          stem={rightQ ? { stem: rightQ.stem, label: rightQ.label, law: rightQ.law } : null}
          tag={total ? `第 ${n}／${total} 題` : state.raceR ? `第 ${state.raceR.index + 1} 題` : ""}
          picked={state.reveal ? state.reveal.pickR : null}
          revealed={Boolean(state.reveal)}
          locked={Boolean(state.sync?.lockR) || Boolean(state.reveal) || Boolean(state.raceR?.holdUntil)}
          feedback={state.phase === "race" || state.pausedFrom === "race" ? state.raceR?.feedback ?? null : null}
          exhausted={Boolean(state.raceR?.exhausted) && state.settings.play === "race" && !state.reveal}
          status={teamStatus(state, "R")}
          onPick={(index) => onPick("R", index)}
          showLaw={state.settings.hints}
        />
      </div>
    </section>
  );
}

function teamStatus(state: State, side: Side) {
  if (state.phase === "reveal" && state.reveal) {
    const reason = side === "L" ? state.reveal.reasonL : state.reveal.reasonR;
    const applied = side === "L" ? state.reveal.appliedL : state.reveal.appliedR;
    return pointText(reason, applied);
  }
  const race = side === "L" ? state.raceL : state.raceR;
  if ((state.phase === "race" || state.pausedFrom === "race") && race?.feedback) {
    return race.feedback.ok ? `答對 +${race.feedback.applied}` : "答錯";
  }
  const lock = side === "L" ? state.sync?.lockL : state.sync?.lockR;
  if (lock) return "已鎖定";
  if (race?.exhausted) return "題目已完";
  return "作答中";
}

function Team({
  tone,
  name,
  player,
  caps,
  hint,
  choices,
  answer,
  stem,
  tag,
  picked,
  revealed,
  locked,
  feedback,
  exhausted,
  status,
  showLaw,
  onPick,
}: {
  tone: "blue" | "orange";
  name: string;
  player: Player;
  caps: string[];
  hint: string;
  choices: string[];
  answer: string;
  stem: { stem: string; label: string; law: keyof typeof LAWS } | null;
  tag: string;
  picked: number | null;
  revealed: boolean;
  locked: boolean;
  feedback: { ok: boolean; applied: number; title: string } | null;
  exhausted: boolean;
  status: string;
  showLaw: boolean;
  onPick: (index: number) => void;
}) {
  return (
    <section className={`team is-${tone}`}>
      <header className="team-head">
        <div>
          <p className="team-name">{name}</p>
          <p className="team-status">{status}</p>
        </div>
        <p className="score">{player.score}</p>
        <Pips streak={player.streak} tone={tone} />
        <p className="keyhint">{hint}</p>
      </header>
      {stem ? (
        <div className="mini-stem">
          <span className="q-kicker">{showLaw ? stem.label : tag}</span>
          <MathExpr text={stem.stem} />
          {showLaw ? <LawHint rule={LAWS[stem.law].rule} className="law-hint" /> : null}
        </div>
      ) : null}
      {exhausted ? (
        <div className="result-card">題目已答完，等這局結束。</div>
      ) : feedback ? (
        <div className={`result-card ${feedback.ok ? "is-ok" : "is-bad"}`}>
          <strong>{feedback.ok ? "答對" : "答錯"}</strong>
          <span>{feedback.applied > 0 ? `+${feedback.applied}` : feedback.applied < 0 ? String(feedback.applied) : "0 分見底"}</span>
          <small>{showLaw ? feedback.title : "下一題即將出現"}</small>
        </div>
      ) : (
        <div className={`choices ${locked && !revealed ? "is-locked" : ""}`}>
          {choices.map((choice, index) => {
            const correct = revealed && choice === answer;
            const wrong = revealed && picked === index && choice !== answer;
            return (
              <button
                key={`${choice}-${index}`}
                type="button"
                className={`choice ${correct ? "is-correct" : ""} ${wrong ? "is-wrong" : ""}`}
                onClick={() => onPick(index)}
                tabIndex={locked ? -1 : 0}
              >
                <span className="keycap">{caps[index]}</span>
                <MathExpr text={choice} />
              </button>
            );
          })}
          {locked && !revealed ? <div className="veil">已鎖定</div> : null}
        </div>
      )}
    </section>
  );
}

function End({ state, onAgain, onSetup }: { state: State; onAgain: () => void; onSetup: () => void }) {
  const result = outcome(state);
  return (
    <section className="end">
      <div className="end-card">
        <p className="kicker">{result.detail}</p>
        <h2 className={result.side === "L" ? "win-blue" : result.side === "R" ? "win-orange" : ""}>{result.title}</h2>
        <Rope advantage={state.advantage} yank={null} yankId={0} nameL={result.left} nameR={result.right} />
        <div className="stat-grid">
          <article className="stat is-blue">
            <h3>{result.left}</h3>
            <p className="score">{state.playerL.score}</p>
            <p>{summary(state.playerL)}</p>
          </article>
          <article className="stat is-orange">
            <h3>{result.right}</h3>
            <p className="score">{state.playerR.score}</p>
            <p>{summary(state.playerR)}</p>
          </article>
        </div>
        <h3 className="review-title">錯題重溫</h3>
        {state.review.length === 0 ? (
          <p className="empty-review">這局沒有錯題，也沒有逾時。</p>
        ) : (
          <ol className="review">
            {state.review.map((item, index) => (
              <li key={`${item.n}-${item.stem}-${index}`}>
                <p className="review-meta">第 {item.n} 題 · {item.label}</p>
                <p className="review-stem"><MathExpr text={item.stem} /></p>
                <p className="review-picks">
                  {item.L ? (
                    <span className={item.L.reason === "ok" ? "is-ok" : "is-bad"}>
                      {result.left}：{chosenText(item.L)}
                    </span>
                  ) : null}
                  {item.R ? (
                    <span className={item.R.reason === "ok" ? "is-ok" : "is-bad"}>
                      {result.right}：{chosenText(item.R)}
                    </span>
                  ) : null}
                  <span>正解 <MathExpr text={item.answer} /></span>
                </p>
                <p className="review-why">{item.explain}</p>
              </li>
            ))}
          </ol>
        )}
        <div className="row-actions">
          <button type="button" className="btn btn-blue" onClick={onAgain}>
            <RotateCcw /> 再來一局
          </button>
          <button type="button" className="btn btn-ghost" onClick={onSetup}>
            返回設定
          </button>
        </div>
      </div>
    </section>
  );
}
