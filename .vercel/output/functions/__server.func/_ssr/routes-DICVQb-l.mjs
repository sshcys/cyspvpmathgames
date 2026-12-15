import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as RotateCcw, c as Minimize2, d as BookOpen, i as Timer, l as Maximize2, n as Volume2, o as Play, s as Pause, t as VolumeX, u as Flag } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DICVQb-l.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var ctx = null;
var master = null;
function context() {
	if (!ctx) {
		ctx = new AudioContext({ latencyHint: "interactive" });
		master = ctx.createGain();
		master.gain.value = .9;
		master.connect(ctx.destination);
	}
	return ctx;
}
function unlockAudio() {
	const ac = context();
	if (ac.state === "suspended") ac.resume();
}
function resumeAudio() {
	if (ctx && ctx.state === "suspended") ctx.resume();
}
function playCue(kind) {
	try {
		const ac = context();
		if (ac.state !== "running" || !master) return;
		const now = ac.currentTime;
		if (kind === "tick") tone(ac, now, 640, .07, "sine", .05);
		else if (kind === "lock") tone(ac, now, 420, .06, "triangle", .04);
		else if (kind === "go") {
			tone(ac, now, 523, .1, "sine", .06);
			tone(ac, now + .09, 784, .14, "sine", .06);
		} else if (kind === "good") {
			tone(ac, now, 196, .12, "sine", .05);
			tone(ac, now + .02, 660, .1, "triangle", .05);
			tone(ac, now + .1, 880, .14, "sine", .05);
		} else if (kind === "bad") {
			tone(ac, now, 220, .16, "sawtooth", .03);
			tone(ac, now + .05, 140, .18, "sine", .04);
		} else if (kind === "win") [
			523,
			659,
			784,
			1046
		].forEach((f, i) => tone(ac, now + i * .09, f, .16, "triangle", .05));
	} catch {}
}
function tone(ac, when, freq, dur, type, volume) {
	if (!master) return;
	const osc = ac.createOscillator();
	const gain = ac.createGain();
	osc.type = type;
	osc.frequency.setValueAtTime(freq, when);
	gain.gain.setValueAtTime(1e-4, when);
	gain.gain.exponentialRampToValueAtTime(volume, when + .015);
	gain.gain.exponentialRampToValueAtTime(1e-4, when + dur);
	osc.connect(gain);
	gain.connect(master);
	osc.start(when);
	osc.stop(when + dur + .02);
	osc.onended = () => {
		osc.disconnect();
		gain.disconnect();
	};
}
var QUESTIONS = [
	{
		"id": "t1b01",
		"level": "basic",
		"law": "notation",
		"label": "指數記數",
		"stem": "z×z×z×z",
		"choices": [
			"z⁴",
			"z³",
			"4z",
			"4z¹"
		],
		"answer": "z⁴",
		"explain": "相同底數連乘，指數為相乘次數：z⁴"
	},
	{
		"id": "t1b02",
		"level": "basic",
		"law": "notation",
		"label": "指數記數",
		"stem": "a×a×a",
		"choices": [
			"a³",
			"3a",
			"a²",
			"3a¹"
		],
		"answer": "a³",
		"explain": "a 連乘 3 次 → a³"
	},
	{
		"id": "t1b03",
		"level": "basic",
		"law": "notation",
		"label": "指數記數",
		"stem": "m×m×m×m×m",
		"choices": [
			"m⁵",
			"5m",
			"m⁴",
			"m⁶"
		],
		"answer": "m⁵",
		"explain": "m 連乘 5 次 → m⁵"
	},
	{
		"id": "t1b04",
		"level": "basic",
		"law": "notation",
		"label": "指數記數",
		"stem": "2×2×k×k×k",
		"choices": [
			"4k³",
			"2k³",
			"4k⁵",
			"2k⁵"
		],
		"answer": "4k³",
		"explain": "2×2=4，k×k×k=k³ → 4k³"
	},
	{
		"id": "t1b05",
		"level": "basic",
		"law": "notation",
		"label": "指數記數",
		"stem": "x×x×y×y×y×y",
		"choices": [
			"x²y⁴",
			"x²y²",
			"2x·4y",
			"xy⁶"
		],
		"answer": "x²y⁴",
		"explain": "x 兩次、y 四次 → x²y⁴"
	},
	{
		"id": "t1b06",
		"level": "basic",
		"law": "product",
		"label": "同底數冪相乘",
		"stem": "3²×3³",
		"choices": [
			"3⁵",
			"3⁶",
			"9⁵",
			"9⁶"
		],
		"answer": "3⁵",
		"explain": "同底相乘：指數相加 2+3=5 → 3⁵"
	},
	{
		"id": "t1b07",
		"level": "basic",
		"law": "product",
		"label": "同底數冪相乘",
		"stem": "5⁴×5²",
		"choices": [
			"5⁶",
			"5⁸",
			"25⁶",
			"5²"
		],
		"answer": "5⁶",
		"explain": "4+2=6 → 5⁶"
	},
	{
		"id": "t1b08",
		"level": "basic",
		"law": "product",
		"label": "同底數冪相乘",
		"stem": "2⁷×2³",
		"choices": [
			"2¹⁰",
			"2²¹",
			"2⁴",
			"4¹⁰"
		],
		"answer": "2¹⁰",
		"explain": "7+3=10 → 2¹⁰"
	},
	{
		"id": "t1b09",
		"level": "basic",
		"law": "product",
		"label": "同底數冪相乘",
		"stem": "7¹×7⁸",
		"choices": [
			"7⁹",
			"7⁸",
			"7⁷",
			"56"
		],
		"answer": "7⁹",
		"explain": "1+8=9 → 7⁹"
	},
	{
		"id": "t1b10",
		"level": "basic",
		"law": "product",
		"label": "同底數冪相乘",
		"stem": "m⁴×m",
		"choices": [
			"m⁵",
			"m⁴",
			"m⁸",
			"4m"
		],
		"answer": "m⁵",
		"explain": "m = m¹，4+1=5 → m⁵"
	},
	{
		"id": "t1b11",
		"level": "basic",
		"law": "product",
		"label": "同底數冪相乘",
		"stem": "q³×q⁸",
		"choices": [
			"q¹¹",
			"q²⁴",
			"q⁵",
			"q⁸"
		],
		"answer": "q¹¹",
		"explain": "3+8=11 → q¹¹"
	},
	{
		"id": "t1b12",
		"level": "basic",
		"law": "product",
		"label": "同底數冪相乘",
		"stem": "n⁶×n⁶",
		"choices": [
			"n¹²",
			"n³⁶",
			"n⁶",
			"2n⁶"
		],
		"answer": "n¹²",
		"explain": "6+6=12 → n¹²"
	},
	{
		"id": "t1b13",
		"level": "basic",
		"law": "product",
		"label": "同底數冪相乘",
		"stem": "t⁹×t²",
		"choices": [
			"t¹¹",
			"t¹⁸",
			"t⁷",
			"t⁹²"
		],
		"answer": "t¹¹",
		"explain": "9+2=11 → t¹¹"
	},
	{
		"id": "t1b14",
		"level": "basic",
		"law": "product",
		"label": "同底數冪相乘",
		"stem": "12⁵×12¹³",
		"choices": [
			"12¹⁸",
			"12⁶⁵",
			"144¹⁸",
			"12⁸"
		],
		"answer": "12¹⁸",
		"explain": "5+13=18 → 12¹⁸"
	},
	{
		"id": "t1b15",
		"level": "basic",
		"law": "product",
		"label": "同底數冪相乘",
		"stem": "4³×4⁵",
		"choices": [
			"4⁸",
			"4¹⁵",
			"16⁸",
			"4²"
		],
		"answer": "4⁸",
		"explain": "3+5=8 → 4⁸"
	},
	{
		"id": "t1a01",
		"level": "advanced",
		"law": "product",
		"label": "同底數冪相乘",
		"stem": "c¹⁰×(−c⁴)",
		"choices": [
			"−c¹⁴",
			"c¹⁴",
			"−c⁴⁰",
			"−c⁶"
		],
		"answer": "−c¹⁴",
		"explain": "指數相加 10+4=14；正×負=負 → −c¹⁴"
	},
	{
		"id": "t1a02",
		"level": "advanced",
		"law": "product",
		"label": "同底數冪相乘",
		"stem": "b³×3b²",
		"choices": [
			"3b⁵",
			"3b⁶",
			"b⁵",
			"3b¹"
		],
		"answer": "3b⁵",
		"explain": "係數 1×3=3；指數 3+2=5 → 3b⁵"
	},
	{
		"id": "t1a03",
		"level": "advanced",
		"law": "product",
		"label": "同底數冪相乘",
		"stem": "(5x⁴)(3x³)",
		"choices": [
			"15x⁷",
			"15x¹²",
			"8x⁷",
			"15x¹"
		],
		"answer": "15x⁷",
		"explain": "5×3=15；4+3=7 → 15x⁷"
	},
	{
		"id": "t1a04",
		"level": "advanced",
		"law": "product",
		"label": "同底數冪相乘",
		"stem": "4d¹⁰×(−5d⁵)",
		"choices": [
			"−20d¹⁵",
			"−20d⁵⁰",
			"20d¹⁵",
			"−9d¹⁵"
		],
		"answer": "−20d¹⁵",
		"explain": "4×(−5)=−20；10+5=15 → −20d¹⁵"
	},
	{
		"id": "t1a05",
		"level": "advanced",
		"law": "product",
		"label": "同底數冪相乘",
		"stem": "2x⁸×(−3)×(−x⁹)",
		"choices": [
			"6x¹⁷",
			"−6x¹⁷",
			"6x⁷²",
			"−6x¹"
		],
		"answer": "6x¹⁷",
		"explain": "2×(−3)×(−1)=6；8+9=17 → 6x¹⁷"
	},
	{
		"id": "t1a06",
		"level": "advanced",
		"law": "product",
		"label": "同底數冪相乘",
		"stem": "5h³×4h⁴×3h⁵",
		"choices": [
			"60h¹²",
			"60h⁶⁰",
			"12h¹²",
			"60h³"
		],
		"answer": "60h¹²",
		"explain": "5×4×3=60；3+4+5=12 → 60h¹²"
	},
	{
		"id": "t1a07",
		"level": "advanced",
		"law": "product",
		"label": "同底數冪相乘",
		"stem": "(−5h²k)(6hk³)",
		"choices": [
			"−30h³k⁴",
			"−30h²k³",
			"30h³k⁴",
			"−30hk⁴"
		],
		"answer": "−30h³k⁴",
		"explain": "(−5)×6=−30；h：2+1=3；k：1+3=4"
	},
	{
		"id": "t1a08",
		"level": "advanced",
		"law": "product",
		"label": "同底數冪相乘",
		"stem": "(−2a⁵)(−4a³)",
		"choices": [
			"8a⁸",
			"−8a⁸",
			"8a¹⁵",
			"6a⁸"
		],
		"answer": "8a⁸",
		"explain": "負×負=正；5+3=8 → 8a⁸"
	},
	{
		"id": "t1a09",
		"level": "advanced",
		"law": "product",
		"label": "同底數冪相乘",
		"stem": "6y²×(−y⁷)",
		"choices": [
			"−6y⁹",
			"−6y¹⁴",
			"6y⁹",
			"−y⁹"
		],
		"answer": "−6y⁹",
		"explain": "6×(−1)=−6；2+7=9 → −6y⁹"
	},
	{
		"id": "t1a10",
		"level": "advanced",
		"law": "product",
		"label": "同底數冪相乘",
		"stem": "(−3p⁴)(5p⁶)",
		"choices": [
			"−15p¹⁰",
			"−15p²⁴",
			"15p¹⁰",
			"−8p¹⁰"
		],
		"answer": "−15p¹⁰",
		"explain": "(−3)×5=−15；4+6=10 → −15p¹⁰"
	},
	{
		"id": "t1a11",
		"level": "advanced",
		"law": "product",
		"label": "同底數冪相乘",
		"stem": "(x²y)(xy³)",
		"choices": [
			"x³y⁴",
			"x²y³",
			"x³y³",
			"xy⁶"
		],
		"answer": "x³y⁴",
		"explain": "x：2+1=3；y：1+3=4 → x³y⁴"
	},
	{
		"id": "t1a12",
		"level": "advanced",
		"law": "product",
		"label": "同底數冪相乘",
		"stem": "2a³b×3ab⁴",
		"choices": [
			"6a⁴b⁵",
			"6a³b⁴",
			"5a⁴b⁵",
			"6a⁴b"
		],
		"answer": "6a⁴b⁵",
		"explain": "2×3=6；a：3+1；b：1+4 → 6a⁴b⁵"
	},
	{
		"id": "t1a13",
		"level": "advanced",
		"law": "product",
		"label": "同底數冪相乘",
		"stem": "(−4m²n)(−3m⁵n²)",
		"choices": [
			"12m⁷n³",
			"−12m⁷n³",
			"12m¹⁰n²",
			"7m⁷n³"
		],
		"answer": "12m⁷n³",
		"explain": "負×負=正；m：2+5；n：1+2"
	},
	{
		"id": "t1a14",
		"level": "advanced",
		"law": "product",
		"label": "同底數冪相乘",
		"stem": "7s⁵×s⁰",
		"choices": [
			"7s⁵",
			"7",
			"7s⁰",
			"s⁵"
		],
		"answer": "7s⁵",
		"explain": "任何非零底 s⁰=1；5+0=5 → 7s⁵"
	},
	{
		"id": "t1a15",
		"level": "advanced",
		"law": "product",
		"label": "同底數冪相乘",
		"stem": "(−2)³×(−2)²",
		"choices": [
			"(−2)⁵",
			"2⁵",
			"(−2)⁶",
			"−2⁶"
		],
		"answer": "(−2)⁵",
		"explain": "同底 (−2)，指數相加 3+2=5 → (−2)⁵"
	},
	{
		"id": "t1a16",
		"level": "advanced",
		"law": "product",
		"label": "同底數冪相乘",
		"stem": "3x²×5x⁴×2x",
		"choices": [
			"30x⁷",
			"30x⁸",
			"10x⁷",
			"30x⁶"
		],
		"answer": "30x⁷",
		"explain": "3×5×2=30；2+4+1=7 → 30x⁷"
	},
	{
		"id": "t1a17",
		"level": "advanced",
		"law": "product",
		"label": "同底數冪相乘",
		"stem": "(−u⁸)×u³",
		"choices": [
			"−u¹¹",
			"u¹¹",
			"−u²⁴",
			"−u⁵"
		],
		"answer": "−u¹¹",
		"explain": "負號保留；8+3=11 → −u¹¹"
	},
	{
		"id": "t1a18",
		"level": "advanced",
		"law": "product",
		"label": "同底數冪相乘",
		"stem": "(ab)²×(ab)³",
		"choices": [
			"(ab)⁵",
			"a²b³",
			"(ab)⁶",
			"ab⁵"
		],
		"answer": "(ab)⁵",
		"explain": "同底 (ab)，指數相加 2+3=5 → (ab)⁵"
	},
	{
		"id": "t1a19",
		"level": "advanced",
		"law": "product",
		"label": "同底數冪相乘",
		"stem": "−2x³×4x⁵",
		"choices": [
			"−8x⁸",
			"−8x¹⁵",
			"8x⁸",
			"−6x⁸"
		],
		"answer": "−8x⁸",
		"explain": "(−2)×4=−8；3+5=8 → −8x⁸"
	},
	{
		"id": "t1a20",
		"level": "advanced",
		"law": "product",
		"label": "同底數冪相乘",
		"stem": "(9k⁶)(k²)",
		"choices": [
			"9k⁸",
			"9k¹²",
			"k⁸",
			"9k⁴"
		],
		"answer": "9k⁸",
		"explain": "9×1=9；6+2=8 → 9k⁸"
	},
	{
		"id": "t1a21",
		"level": "advanced",
		"law": "product",
		"label": "同底數冪相乘",
		"stem": "(−5)²×(−5)⁴",
		"choices": [
			"(−5)⁶",
			"−5⁶",
			"(−5)⁸",
			"5⁴"
		],
		"answer": "(−5)⁶",
		"explain": "同底 (−5)，指數相加 2+4=6 → (−5)⁶"
	},
	{
		"id": "t1a22",
		"level": "advanced",
		"law": "product",
		"label": "同底數冪相乘",
		"stem": "2r³s²×5r⁴s",
		"choices": [
			"10r⁷s³",
			"10r¹²s²",
			"7r⁷s³",
			"10r⁷s"
		],
		"answer": "10r⁷s³",
		"explain": "2×5=10；r：3+4；s：2+1"
	},
	{
		"id": "t1a23",
		"level": "advanced",
		"law": "product",
		"label": "同底數冪相乘",
		"stem": "(−6w⁴)(2w⁰)",
		"choices": [
			"−12w⁴",
			"−12",
			"−12w⁰",
			"−8w⁴"
		],
		"answer": "−12w⁴",
		"explain": "w⁰=1；4+0=4 → −12w⁴"
	},
	{
		"id": "t1a24",
		"level": "advanced",
		"law": "product",
		"label": "同底數冪相乘",
		"stem": "(x⁵y²)(x³y⁷)",
		"choices": [
			"x⁸y⁹",
			"x¹⁵y¹⁴",
			"x⁸y⁵",
			"xy¹⁷"
		],
		"answer": "x⁸y⁹",
		"explain": "x：5+3=8；y：2+7=9"
	},
	{
		"id": "t1a25",
		"level": "advanced",
		"law": "product",
		"label": "同底數冪相乘",
		"stem": "4×(−3)×z⁵×z²",
		"choices": [
			"−12z⁷",
			"−12z¹⁰",
			"12z⁷",
			"−7z⁷"
		],
		"answer": "−12z⁷",
		"explain": "4×(−3)=−12；5+2=7"
	},
	{
		"id": "t2b01",
		"level": "basic",
		"law": "quotient",
		"label": "同底數冪相除",
		"stem": "7¹²÷7⁹",
		"choices": [
			"7³",
			"7²¹",
			"7⁴",
			"7¹⁰⁸"
		],
		"answer": "7³",
		"explain": "同底相除：指數相減 12−9=3 → 7³"
	},
	{
		"id": "t2b02",
		"level": "basic",
		"law": "quotient",
		"label": "同底數冪相除",
		"stem": "2¹⁰÷2³",
		"choices": [
			"2⁷",
			"2¹³",
			"2³⁰",
			"2³"
		],
		"answer": "2⁷",
		"explain": "10−3=7 → 2⁷"
	},
	{
		"id": "t2b03",
		"level": "basic",
		"law": "quotient",
		"label": "同底數冪相除",
		"stem": "5⁸/5²",
		"choices": [
			"5⁶",
			"5⁴",
			"5¹⁶",
			"5¹⁰"
		],
		"answer": "5⁶",
		"explain": "8−2=6 → 5⁶"
	},
	{
		"id": "t2b04",
		"level": "basic",
		"law": "quotient",
		"label": "同底數冪相除",
		"stem": "w¹⁹/w¹³",
		"choices": [
			"w⁶",
			"w³²",
			"w⁷",
			"w¹³"
		],
		"answer": "w⁶",
		"explain": "19−13=6 → w⁶"
	},
	{
		"id": "t2b05",
		"level": "basic",
		"law": "quotient",
		"label": "同底數冪相除",
		"stem": "a⁹÷a⁴",
		"choices": [
			"a⁵",
			"a¹³",
			"a³⁶",
			"a⁴"
		],
		"answer": "a⁵",
		"explain": "9−4=5 → a⁵"
	},
	{
		"id": "t2b06",
		"level": "basic",
		"law": "quotient",
		"label": "同底數冪相除",
		"stem": "3¹¹÷3¹¹",
		"choices": [
			"1",
			"0",
			"3²²",
			"3"
		],
		"answer": "1",
		"explain": "指數相同相除得 1（即 3⁰）"
	},
	{
		"id": "t2b07",
		"level": "basic",
		"law": "quotient",
		"label": "同底數冪相除",
		"stem": "k¹⁵÷k⁷",
		"choices": [
			"k⁸",
			"k²²",
			"k¹⁰⁵",
			"k⁷"
		],
		"answer": "k⁸",
		"explain": "15−7=8 → k⁸"
	},
	{
		"id": "t2b08",
		"level": "basic",
		"law": "quotient",
		"label": "同底數冪相除",
		"stem": "9⁶/9¹",
		"choices": [
			"9⁵",
			"9⁶",
			"9⁷",
			"9"
		],
		"answer": "9⁵",
		"explain": "6−1=5 → 9⁵"
	},
	{
		"id": "t2b09",
		"level": "basic",
		"law": "quotient",
		"label": "同底數冪相除",
		"stem": "p⁸÷p",
		"choices": [
			"p⁷",
			"p⁸",
			"p⁹",
			"8p"
		],
		"answer": "p⁷",
		"explain": "p＝p¹；8−1=7 → p⁷"
	},
	{
		"id": "t2b10",
		"level": "basic",
		"law": "quotient",
		"label": "同底數冪相除",
		"stem": "4⁹÷4⁵",
		"choices": [
			"4⁴",
			"4¹⁴",
			"4⁴⁵",
			"16⁴"
		],
		"answer": "4⁴",
		"explain": "9−5=4 → 4⁴"
	},
	{
		"id": "t2b11",
		"level": "basic",
		"law": "quotient",
		"label": "同底數冪相除",
		"stem": "b¹⁴/b¹⁰",
		"choices": [
			"b⁴",
			"b²⁴",
			"b¹⁴⁰",
			"b⁵"
		],
		"answer": "b⁴",
		"explain": "14−10=4 → b⁴"
	},
	{
		"id": "t2b12",
		"level": "basic",
		"law": "quotient",
		"label": "同底數冪相除",
		"stem": "6⁷÷6²",
		"choices": [
			"6⁵",
			"6⁹",
			"6¹⁴",
			"36⁵"
		],
		"answer": "6⁵",
		"explain": "7−2=5 → 6⁵"
	},
	{
		"id": "t2b13",
		"level": "basic",
		"law": "quotient",
		"label": "同底數冪相除",
		"stem": "x²⁰÷x¹²",
		"choices": [
			"x⁸",
			"x³²",
			"x²⁴⁰",
			"x¹²"
		],
		"answer": "x⁸",
		"explain": "20−12=8 → x⁸"
	},
	{
		"id": "t2b14",
		"level": "basic",
		"law": "quotient",
		"label": "同底數冪相除",
		"stem": "8⁵÷8⁴",
		"choices": [
			"8",
			"8⁹",
			"1",
			"8²⁰"
		],
		"answer": "8",
		"explain": "5−4=1 → 8¹＝8"
	},
	{
		"id": "t2b15",
		"level": "basic",
		"law": "quotient",
		"label": "同底數冪相除",
		"stem": "m⁶÷m²",
		"choices": [
			"m⁴",
			"m⁸",
			"m³",
			"m¹²"
		],
		"answer": "m⁴",
		"explain": "6−2=4 → m⁴"
	},
	{
		"id": "t2a01",
		"level": "advanced",
		"law": "quotient",
		"label": "同底數冪相除",
		"stem": "r¹⁴÷(−r¹¹)",
		"choices": [
			"−r³",
			"r³",
			"−r²⁵",
			"−r¹⁵⁴"
		],
		"answer": "−r³",
		"explain": "正÷負＝負；14−11=3 → −r³"
	},
	{
		"id": "t2a02",
		"level": "advanced",
		"law": "quotient",
		"label": "同底數冪相除",
		"stem": "k²/(4k⁹)",
		"choices": [
			"1/(4k⁷)",
			"4k⁷",
			"1/(4k¹¹)",
			"k⁷/4"
		],
		"answer": "1/(4k⁷)",
		"explain": "係數 1/4；指數 2−9=−7 → 1/(4k⁷)"
	},
	{
		"id": "t2a03",
		"level": "advanced",
		"law": "quotient",
		"label": "同底數冪相除",
		"stem": "4x¹⁰÷12x⁶",
		"choices": [
			"(1/3)x⁴",
			"3x⁴",
			"(1/3)x¹⁶",
			"(1/3)x⁶"
		],
		"answer": "(1/3)x⁴",
		"explain": "4/12=1/3；10−6=4 → (1/3)x⁴"
	},
	{
		"id": "t2a04",
		"level": "advanced",
		"law": "quotient",
		"label": "同底數冪相除",
		"stem": "8p⁷÷(−12p³)",
		"choices": [
			"−(2/3)p⁴",
			"(2/3)p⁴",
			"−(2/3)p¹⁰",
			"−(4/3)p⁴"
		],
		"answer": "−(2/3)p⁴",
		"explain": "8/−12=−2/3；7−3=4"
	},
	{
		"id": "t2a05",
		"level": "advanced",
		"law": "quotient",
		"label": "同底數冪相除",
		"stem": "(−21n⁹)/(−7n¹⁵)",
		"choices": [
			"3/n⁶",
			"3n⁶",
			"−3/n⁶",
			"3/n²⁴"
		],
		"answer": "3/n⁶",
		"explain": "負÷負＝正；21/7=3；9−15=−6 → 3/n⁶"
	},
	{
		"id": "t2a06",
		"level": "advanced",
		"law": "quotient",
		"label": "同底數冪相除",
		"stem": "(12a⁷b⁴)/(36a²b¹⁰)",
		"choices": [
			"a⁵/(3b⁶)",
			"3a⁵/b⁶",
			"a⁵b⁶/3",
			"a⁹/(3b¹⁴)"
		],
		"answer": "a⁵/(3b⁶)",
		"explain": "12/36=1/3；a：7−2；b：4−10"
	},
	{
		"id": "t2a07",
		"level": "advanced",
		"law": "quotient",
		"label": "同底數冪相除",
		"stem": "15y⁸÷5y³",
		"choices": [
			"3y⁵",
			"3y¹¹",
			"10y⁵",
			"3y²⁴"
		],
		"answer": "3y⁵",
		"explain": "15/5=3；8−3=5 → 3y⁵"
	},
	{
		"id": "t2a08",
		"level": "advanced",
		"law": "quotient",
		"label": "同底數冪相除",
		"stem": "(−18m⁹)÷6m⁴",
		"choices": [
			"−3m⁵",
			"−3m¹³",
			"3m⁵",
			"−12m⁵"
		],
		"answer": "−3m⁵",
		"explain": "(−18)/6=−3；9−4=5"
	},
	{
		"id": "t2a09",
		"level": "advanced",
		"law": "quotient",
		"label": "同底數冪相除",
		"stem": "9c⁵÷(−3c⁸)",
		"choices": [
			"−3/c³",
			"−3c³",
			"3/c³",
			"−3/c¹³"
		],
		"answer": "−3/c³",
		"explain": "9/−3=−3；5−8=−3 → −3/c³"
	},
	{
		"id": "t2a10",
		"level": "advanced",
		"law": "quotient",
		"label": "同底數冪相除",
		"stem": "(10x⁶y²)/(2x²y⁵)",
		"choices": [
			"5x⁴/y³",
			"5x⁴y³",
			"5x⁸/y⁷",
			"x⁴/(5y³)"
		],
		"answer": "5x⁴/y³",
		"explain": "10/2=5；x：6−2；y：2−5"
	},
	{
		"id": "t2a11",
		"level": "advanced",
		"law": "quotient",
		"label": "同底數冪相除",
		"stem": "t³÷(−t⁷)",
		"choices": [
			"−1/t⁴",
			"−t⁴",
			"1/t⁴",
			"−1/t¹⁰"
		],
		"answer": "−1/t⁴",
		"explain": "正÷負＝負；3−7=−4 → −1/t⁴"
	},
	{
		"id": "t2a12",
		"level": "advanced",
		"law": "quotient",
		"label": "同底數冪相除",
		"stem": "24d¹¹÷8d⁵",
		"choices": [
			"3d⁶",
			"3d¹⁶",
			"16d⁶",
			"3d⁵⁵"
		],
		"answer": "3d⁶",
		"explain": "24/8=3；11−5=6"
	},
	{
		"id": "t2a13",
		"level": "advanced",
		"law": "quotient",
		"label": "同底數冪相除",
		"stem": "(−16g⁸)/(−4g²)",
		"choices": [
			"4g⁶",
			"−4g⁶",
			"4g¹⁰",
			"12g⁶"
		],
		"answer": "4g⁶",
		"explain": "負÷負＝正；16/4=4；8−2=6"
	},
	{
		"id": "t2a14",
		"level": "advanced",
		"law": "quotient",
		"label": "同底數冪相除",
		"stem": "(6a⁴b)/(18a⁷b³)",
		"choices": [
			"1/(3a³b²)",
			"3a³b²",
			"1/(3a¹¹b⁴)",
			"a³b²/3"
		],
		"answer": "1/(3a³b²)",
		"explain": "6/18=1/3；a：4−7；b：1−3"
	},
	{
		"id": "t2a15",
		"level": "advanced",
		"law": "quotient",
		"label": "同底數冪相除",
		"stem": "5h¹²÷25h⁴",
		"choices": [
			"(1/5)h⁸",
			"5h⁸",
			"(1/5)h¹⁶",
			"(1/5)h³"
		],
		"answer": "(1/5)h⁸",
		"explain": "5/25=1/5；12−4=8"
	},
	{
		"id": "t2a16",
		"level": "advanced",
		"law": "quotient",
		"label": "同底數冪相除",
		"stem": "(−27x⁵)÷9x⁹",
		"choices": [
			"−3/x⁴",
			"−3x⁴",
			"3/x⁴",
			"−3/x¹⁴"
		],
		"answer": "−3/x⁴",
		"explain": "(−27)/9=−3；5−9=−4"
	},
	{
		"id": "t2a17",
		"level": "advanced",
		"law": "quotient",
		"label": "同底數冪相除",
		"stem": "(14s³t⁸)/(21s⁶t²)",
		"choices": [
			"2t⁶/(3s³)",
			"2s³t⁶/3",
			"2t⁶/(3s⁹)",
			"(2/3)s³t⁶"
		],
		"answer": "2t⁶/(3s³)",
		"explain": "14/21=2/3；s：3−6；t：8−2"
	},
	{
		"id": "t2a18",
		"level": "advanced",
		"law": "quotient",
		"label": "同底數冪相除",
		"stem": "u¹⁰÷(5u⁴)",
		"choices": [
			"u⁶/5",
			"5u⁶",
			"u⁶",
			"u¹⁴/5"
		],
		"answer": "u⁶/5",
		"explain": "係數 1/5；10−4=6"
	},
	{
		"id": "t2a19",
		"level": "advanced",
		"law": "quotient",
		"label": "同底數冪相除",
		"stem": "36v⁹÷(−9v⁹)",
		"choices": [
			"−4",
			"4",
			"−4v",
			"0"
		],
		"answer": "−4",
		"explain": "36/−9=−4；指數相同 → −4"
	},
	{
		"id": "t2a20",
		"level": "advanced",
		"law": "quotient",
		"label": "同底數冪相除",
		"stem": "(8x²y⁵)/(2xy)",
		"choices": [
			"4xy⁴",
			"4x²y⁵",
			"4x³y⁶",
			"6xy⁴"
		],
		"answer": "4xy⁴",
		"explain": "8/2=4；x：2−1；y：5−1"
	},
	{
		"id": "t3b01",
		"level": "basic",
		"law": "power",
		"label": "冪的乘方",
		"stem": "(3⁵)⁴",
		"choices": [
			"3²⁰",
			"3⁹",
			"3⁵⁴",
			"12⁵"
		],
		"answer": "3²⁰",
		"explain": "冪的乘方：指數相乘 5×4=20 → 3²⁰"
	},
	{
		"id": "t3b02",
		"level": "basic",
		"law": "power",
		"label": "冪的乘方",
		"stem": "(b³)⁷",
		"choices": [
			"b²¹",
			"b¹⁰",
			"b³⁷",
			"b³"
		],
		"answer": "b²¹",
		"explain": "3×7=21 → b²¹"
	},
	{
		"id": "t3b03",
		"level": "basic",
		"law": "power",
		"label": "冪的乘方",
		"stem": "(2⁴)³",
		"choices": [
			"2¹²",
			"2⁷",
			"2⁶⁴",
			"4³"
		],
		"answer": "2¹²",
		"explain": "4×3=12 → 2¹²"
	},
	{
		"id": "t3b04",
		"level": "basic",
		"law": "power",
		"label": "冪的乘方",
		"stem": "(x⁶)²",
		"choices": [
			"x¹²",
			"x⁸",
			"x³⁶",
			"x⁴"
		],
		"answer": "x¹²",
		"explain": "6×2=12 → x¹²"
	},
	{
		"id": "t3b05",
		"level": "basic",
		"law": "power",
		"label": "冪的乘方",
		"stem": "(5²)⁵",
		"choices": [
			"5¹⁰",
			"5⁷",
			"5³²",
			"25²"
		],
		"answer": "5¹⁰",
		"explain": "2×5=10 → 5¹⁰"
	},
	{
		"id": "t3b06",
		"level": "basic",
		"law": "power",
		"label": "冪的乘方",
		"stem": "(n⁸)³",
		"choices": [
			"n²⁴",
			"n¹¹",
			"n⁵¹²",
			"n⁵"
		],
		"answer": "n²⁴",
		"explain": "8×3=24 → n²⁴"
	},
	{
		"id": "t3b07",
		"level": "basic",
		"law": "power",
		"label": "冪的乘方",
		"stem": "(7³)²",
		"choices": [
			"7⁶",
			"7⁵",
			"7⁹",
			"49²"
		],
		"answer": "7⁶",
		"explain": "3×2=6 → 7⁶"
	},
	{
		"id": "t3b08",
		"level": "basic",
		"law": "power",
		"label": "冪的乘方",
		"stem": "(y¹)⁹",
		"choices": [
			"y⁹",
			"y",
			"y¹⁰",
			"9y"
		],
		"answer": "y⁹",
		"explain": "1×9=9 → y⁹"
	},
	{
		"id": "t3b09",
		"level": "basic",
		"law": "power",
		"label": "冪的乘方",
		"stem": "(4⁶)²",
		"choices": [
			"4¹²",
			"4⁸",
			"4³⁶",
			"8⁶"
		],
		"answer": "4¹²",
		"explain": "6×2=12 → 4¹²"
	},
	{
		"id": "t3b10",
		"level": "basic",
		"law": "power",
		"label": "冪的乘方",
		"stem": "(a⁵)⁵",
		"choices": [
			"a²⁵",
			"a¹⁰",
			"a⁵⁵",
			"a¹"
		],
		"answer": "a²⁵",
		"explain": "5×5=25 → a²⁵"
	},
	{
		"id": "t3a01",
		"level": "advanced",
		"law": "power",
		"label": "冪的乘方",
		"stem": "−(7⁴)⁶",
		"choices": [
			"−7²⁴",
			"7²⁴",
			"−7¹⁰",
			"−7⁴⁶"
		],
		"answer": "−7²⁴",
		"explain": "先 (7⁴)⁶=7²⁴，最外負號保留 → −7²⁴"
	},
	{
		"id": "t3a02",
		"level": "advanced",
		"law": "power",
		"label": "冪的乘方",
		"stem": "3(k⁴)⁷",
		"choices": [
			"3k²⁸",
			"3k¹¹",
			"k²⁸",
			"3k⁴⁷"
		],
		"answer": "3k²⁸",
		"explain": "4×7=28；係數 3 不變 → 3k²⁸"
	},
	{
		"id": "t3a03",
		"level": "advanced",
		"law": "mixed",
		"label": "綜合指數律",
		"stem": "(d⁸÷d²)³",
		"choices": [
			"d¹⁸",
			"d⁶",
			"d²⁴",
			"d¹⁰"
		],
		"answer": "d¹⁸",
		"explain": "先 8−2=6，再 6×3=18 → d¹⁸"
	},
	{
		"id": "t3a04",
		"level": "advanced",
		"law": "mixed",
		"label": "綜合指數律",
		"stem": "q³⁶×(q²)⁴",
		"choices": [
			"q⁴⁴",
			"q⁴⁰",
			"q²⁸⁸",
			"q³⁸"
		],
		"answer": "q⁴⁴",
		"explain": "(q²)⁴=q⁸；36+8=44 → q⁴⁴"
	},
	{
		"id": "t3a05",
		"level": "advanced",
		"law": "mixed",
		"label": "綜合指數律",
		"stem": "(x³)²/(4x⁵)",
		"choices": [
			"x/4",
			"1/(4x)",
			"x⁶/4",
			"x¹/4x⁵"
		],
		"answer": "x/4",
		"explain": "(x³)²=x⁶；x⁶/(4x⁵)=x/4"
	},
	{
		"id": "t3a06",
		"level": "advanced",
		"law": "mixed",
		"label": "綜合指數律",
		"stem": "(−3x²y⁶)³",
		"choices": [
			"−27x⁶y¹⁸",
			"−27x⁵y⁹",
			"27x⁶y¹⁸",
			"−9x⁶y¹⁸"
		],
		"answer": "−27x⁶y¹⁸",
		"explain": "(−3)³=−27；x：2×3；y：6×3"
	},
	{
		"id": "t3a07",
		"level": "advanced",
		"law": "mixed",
		"label": "綜合指數律",
		"stem": "(−2y³)⁴×(2y)²",
		"choices": [
			"64y¹⁴",
			"−64y¹⁴",
			"16y¹⁴",
			"64y¹²"
		],
		"answer": "64y¹⁴",
		"explain": "(−2)⁴=16、y¹²；2²=4、y²；16×4=64，y¹⁴"
	},
	{
		"id": "t3a08",
		"level": "advanced",
		"law": "mixed",
		"label": "綜合指數律",
		"stem": "(a⁵)²×a³",
		"choices": [
			"a¹³",
			"a¹⁰",
			"a³⁰",
			"a⁷"
		],
		"answer": "a¹³",
		"explain": "(a⁵)²=a¹⁰；10+3=13"
	},
	{
		"id": "t3a09",
		"level": "advanced",
		"law": "mixed",
		"label": "綜合指數律",
		"stem": "(m⁴n²)³",
		"choices": [
			"m¹²n⁶",
			"m⁷n⁵",
			"m¹²n²",
			"mn⁶"
		],
		"answer": "m¹²n⁶",
		"explain": "各指數×3：4×3、2×3"
	},
	{
		"id": "t3a10",
		"level": "advanced",
		"law": "mixed",
		"label": "綜合指數律",
		"stem": "2(x³)⁴÷x⁵",
		"choices": [
			"2x⁷",
			"2x¹²",
			"2x¹⁷",
			"x⁷"
		],
		"answer": "2x⁷",
		"explain": "(x³)⁴=x¹²；12−5=7；係數 2"
	},
	{
		"id": "t3a11",
		"level": "advanced",
		"law": "mixed",
		"label": "綜合指數律",
		"stem": "(−5³)²",
		"choices": [
			"5⁶",
			"−5⁶",
			"5⁵",
			"−5⁹"
		],
		"answer": "5⁶",
		"explain": "括號內是 −(5³)＝−125，再平方後負號消失 → 5⁶。注意 −5³ 不是 (−5)³。"
	},
	{
		"id": "t3a12",
		"level": "advanced",
		"law": "mixed",
		"label": "綜合指數律",
		"stem": "(2³×2²)²",
		"choices": [
			"2¹⁰",
			"2¹²",
			"2⁷",
			"4¹⁰"
		],
		"answer": "2¹⁰",
		"explain": "先 3+2=5，再 5×2=10 → 2¹⁰"
	},
	{
		"id": "t3a13",
		"level": "advanced",
		"law": "mixed",
		"label": "綜合指數律",
		"stem": "(p⁹÷p³)²",
		"choices": [
			"p¹²",
			"p⁶",
			"p¹⁸",
			"p³"
		],
		"answer": "p¹²",
		"explain": "先 9−3=6，再 6×2=12"
	},
	{
		"id": "t3a14",
		"level": "advanced",
		"law": "mixed",
		"label": "綜合指數律",
		"stem": "r²×(r⁵)³",
		"choices": [
			"r¹⁷",
			"r¹⁵",
			"r³⁰",
			"r¹⁰"
		],
		"answer": "r¹⁷",
		"explain": "(r⁵)³=r¹⁵；2+15=17"
	},
	{
		"id": "t3a15",
		"level": "advanced",
		"law": "mixed",
		"label": "綜合指數律",
		"stem": "(4x²)³",
		"choices": [
			"64x⁶",
			"12x⁶",
			"64x⁵",
			"4x⁶"
		],
		"answer": "64x⁶",
		"explain": "4³=64；2×3=6 → 64x⁶"
	},
	{
		"id": "t3a16",
		"level": "advanced",
		"law": "mixed",
		"label": "綜合指數律",
		"stem": "(−2a⁴)³",
		"choices": [
			"−8a¹²",
			"8a¹²",
			"−8a⁷",
			"−6a¹²"
		],
		"answer": "−8a¹²",
		"explain": "(−2)³=−8；4×3=12"
	},
	{
		"id": "t3a17",
		"level": "advanced",
		"law": "mixed",
		"label": "綜合指數律",
		"stem": "(x²/y³)⁴",
		"choices": [
			"x⁸/y¹²",
			"x⁶/y⁷",
			"x⁸/y³",
			"x²/y¹²"
		],
		"answer": "x⁸/y¹²",
		"explain": "分子分母指數各×4"
	},
	{
		"id": "t3a18",
		"level": "advanced",
		"law": "mixed",
		"label": "綜合指數律",
		"stem": "5(t²)³×t⁴",
		"choices": [
			"5t¹⁰",
			"5t⁹",
			"5t²⁴",
			"t¹⁰"
		],
		"answer": "5t¹⁰",
		"explain": "(t²)³=t⁶；6+4=10；×5"
	},
	{
		"id": "t3a19",
		"level": "advanced",
		"law": "mixed",
		"label": "綜合指數律",
		"stem": "(3²)³×3⁴",
		"choices": [
			"3¹⁰",
			"3¹³",
			"3²⁴",
			"3⁹"
		],
		"answer": "3¹⁰",
		"explain": "(3²)³=3⁶；6+4=10"
	},
	{
		"id": "t3a20",
		"level": "advanced",
		"law": "mixed",
		"label": "綜合指數律",
		"stem": "(−5y²)²×3y",
		"choices": [
			"75y⁵",
			"−75y⁵",
			"25y⁵",
			"75y⁴"
		],
		"answer": "75y⁵",
		"explain": "(−5)²=25、y⁴；×3y → 75y⁵"
	},
	{
		"id": "t3a21",
		"level": "advanced",
		"law": "mixed",
		"label": "綜合指數律",
		"stem": "(a⁷b³)²÷a⁵b",
		"choices": [
			"a⁹b⁵",
			"a⁹b⁶",
			"a¹⁴b⁶",
			"a⁹b"
		],
		"answer": "a⁹b⁵",
		"explain": "( )² → a¹⁴b⁶；再 ÷a⁵b → a⁹b⁵"
	},
	{
		"id": "t3a22",
		"level": "advanced",
		"law": "mixed",
		"label": "綜合指數律",
		"stem": "(2⁵÷2²)³",
		"choices": [
			"2⁹",
			"2³",
			"2¹⁵",
			"2⁶"
		],
		"answer": "2⁹",
		"explain": "先 5−2=3，再 3×3=9"
	},
	{
		"id": "t3a23",
		"level": "advanced",
		"law": "mixed",
		"label": "綜合指數律",
		"stem": "−(x²)⁵",
		"choices": [
			"−x¹⁰",
			"x¹⁰",
			"−x⁷",
			"−x²⁵"
		],
		"answer": "−x¹⁰",
		"explain": "(x²)⁵=x¹⁰，負號在外 → −x¹⁰"
	},
	{
		"id": "t3a24",
		"level": "advanced",
		"law": "mixed",
		"label": "綜合指數律",
		"stem": "(3m³n)²",
		"choices": [
			"9m⁶n²",
			"9m⁵n",
			"6m⁶n²",
			"9m⁶n"
		],
		"answer": "9m⁶n²",
		"explain": "3²=9；m：3×2；n：1×2"
	},
	{
		"id": "t3a25",
		"level": "advanced",
		"law": "mixed",
		"label": "綜合指數律",
		"stem": "w⁸÷(w²)³",
		"choices": [
			"w²",
			"w⁶",
			"w⁵",
			"1"
		],
		"answer": "w²",
		"explain": "(w²)³=w⁶；8−6=2 → w²"
	},
	{
		"id": "t1bx01",
		"level": "basic",
		"law": "notation",
		"label": "指數記數",
		"stem": "b×b",
		"choices": [
			"b²",
			"2b",
			"b¹",
			"b+b"
		],
		"answer": "b²",
		"explain": "b 連乘 2 次 → b²"
	},
	{
		"id": "t1bx02",
		"level": "basic",
		"law": "notation",
		"label": "指數記數",
		"stem": "y×y×y×y",
		"choices": [
			"y⁴",
			"3y×y",
			"y³",
			"4y"
		],
		"answer": "y⁴",
		"explain": "寫成 y×y×y×y → y⁴"
	},
	{
		"id": "t1bx03",
		"level": "basic",
		"law": "product",
		"label": "同底數冪相乘",
		"stem": "10³×10⁵",
		"choices": [
			"10⁸",
			"10¹⁵",
			"100⁸",
			"10²"
		],
		"answer": "10⁸",
		"explain": "3+5=8 → 10⁸"
	},
	{
		"id": "t1bx04",
		"level": "basic",
		"law": "product",
		"label": "同底數冪相乘",
		"stem": "s¹×s¹×s¹",
		"choices": [
			"s³",
			"3s",
			"s¹",
			"s²"
		],
		"answer": "s³",
		"explain": "1+1+1=3 → s³"
	},
	{
		"id": "t1bx05",
		"level": "basic",
		"law": "product",
		"label": "同底數冪相乘",
		"stem": "e⁴×e⁰",
		"choices": [
			"e⁴",
			"1",
			"e⁰",
			"0"
		],
		"answer": "e⁴",
		"explain": "e⁰=1；4+0=4 → e⁴"
	},
	{
		"id": "t2x01",
		"level": "basic",
		"law": "quotient",
		"label": "同底數冪相除",
		"stem": "z¹⁶÷z⁹",
		"choices": [
			"z⁷",
			"z²⁵",
			"z¹⁴⁴",
			"z⁹"
		],
		"answer": "z⁷",
		"explain": "16−9=7 → z⁷"
	},
	{
		"id": "t2x02",
		"level": "basic",
		"law": "quotient",
		"label": "同底數冪相除",
		"stem": "11⁸/11³",
		"choices": [
			"11⁵",
			"11¹¹",
			"11²⁴",
			"11³"
		],
		"answer": "11⁵",
		"explain": "8−3=5 → 11⁵"
	},
	{
		"id": "t2x03",
		"level": "advanced",
		"law": "quotient",
		"label": "同底數冪相除",
		"stem": "20f⁹÷4f³",
		"choices": [
			"5f⁶",
			"5f¹²",
			"16f⁶",
			"5f³"
		],
		"answer": "5f⁶",
		"explain": "20/4=5；9−3=6"
	},
	{
		"id": "t2x04",
		"level": "advanced",
		"law": "quotient",
		"label": "同底數冪相除",
		"stem": "(−8j⁶)÷2j²",
		"choices": [
			"−4j⁴",
			"−4j⁸",
			"4j⁴",
			"−6j⁴"
		],
		"answer": "−4j⁴",
		"explain": "(−8)/2=−4；6−2=4"
	},
	{
		"id": "t2x05",
		"level": "advanced",
		"law": "quotient",
		"label": "同底數冪相除",
		"stem": "(9x⁴y⁷)/(3x⁴y²)",
		"choices": [
			"3y⁵",
			"3xy⁵",
			"3y⁹",
			"6y⁵"
		],
		"answer": "3y⁵",
		"explain": "9/3=3；x 相消；y：7−2=5"
	},
	{
		"id": "t3x01",
		"level": "basic",
		"law": "power",
		"label": "冪的乘方",
		"stem": "(c⁴)⁴",
		"choices": [
			"c¹⁶",
			"c⁸",
			"c⁴⁴",
			"c¹"
		],
		"answer": "c¹⁶",
		"explain": "4×4=16 → c¹⁶"
	},
	{
		"id": "t3x02",
		"level": "basic",
		"law": "power",
		"label": "冪的乘方",
		"stem": "(6¹)⁵",
		"choices": [
			"6⁵",
			"6",
			"30",
			"6⁶"
		],
		"answer": "6⁵",
		"explain": "1×5=5 → 6⁵"
	},
	{
		"id": "t3x03",
		"level": "advanced",
		"law": "mixed",
		"label": "綜合指數律",
		"stem": "(h³÷h)⁴",
		"choices": [
			"h⁸",
			"h²",
			"h¹²",
			"h⁴"
		],
		"answer": "h⁸",
		"explain": "先 3−1=2，再 2×4=8 → h⁸"
	},
	{
		"id": "t3x04",
		"level": "advanced",
		"law": "mixed",
		"label": "綜合指數律",
		"stem": "(2x⁵)²÷4x³",
		"choices": [
			"x⁷",
			"4x⁷",
			"x¹⁰",
			"x²"
		],
		"answer": "x⁷",
		"explain": "(2x⁵)²=4x¹⁰；4x¹⁰/(4x³)=x⁷"
	},
	{
		"id": "t3x05",
		"level": "advanced",
		"law": "mixed",
		"label": "綜合指數律",
		"stem": "((−3)²)³",
		"choices": [
			"(−3)⁶",
			"−3⁶",
			"(−3)⁵",
			"(−3)²"
		],
		"answer": "(−3)⁶",
		"explain": "先算內層 (−3)²，冪的乘方指數相乘 2×3=6 → (−3)⁶"
	}
];
function irand$1(rng, lo, hi) {
	return lo + Math.floor(rng() * (hi - lo + 1));
}
function pick$1(arr, rng) {
	return arr[Math.floor(rng() * arr.length)];
}
function gcd(a, b) {
	let x = Math.abs(a);
	let y = Math.abs(b);
	while (y) {
		const t = x % y;
		x = y;
		y = t;
	}
	return x || 1;
}
function frac(n, d) {
	if (d <= 0) return "0";
	if (n <= 0) return "0";
	const g = gcd(n, d);
	const a = n / g;
	const b = d / g;
	if (b === 1) return String(a);
	return `${a}/${b}`;
}
function unique$1(xs) {
	const seen = /* @__PURE__ */ new Set();
	const out = [];
	for (const x of xs) {
		if (!x || seen.has(x)) continue;
		seen.add(x);
		out.push(x);
	}
	return out;
}
function pack$1(partial) {
	const choices = unique$1([partial.answer, ...partial.distractors]);
	if (choices.length < 4) return null;
	return {
		id: partial.id,
		level: partial.level,
		law: partial.law,
		label: partial.label,
		stem: partial.stem,
		answer: partial.answer,
		explain: partial.explain,
		choices: choices.slice(0, 4)
	};
}
function traps(answer, extra) {
	return unique$1(extra).filter((item) => item !== answer);
}
function sure0(rng, id) {
	const roll = rng();
	const n = pick$1([
		6,
		8,
		10,
		12
	], rng);
	const made = roll < .25 ? {
		stem: "袋中只有紅球及藍球。隨機抽出一個球，求抽出綠球的概率。",
		explain: "袋裡沒有綠球，這是不可能事件，概率是 0。"
	} : roll < .5 ? {
		stem: "擲一枚勻稱骰子一次，求擲得 7 點的概率。",
		explain: "骰子只有 1 至 6 點，擲得 7 是不可能事件，概率是 0。"
	} : roll < .75 ? {
		stem: `從 1 至 ${n}（包括 1 及 ${n}）的整數中隨機選一個數，求選得 ${n + 4} 的概率。`,
		explain: `${n + 4} 不在 1 至 ${n} 之內，概率是 0。`
	} : {
		stem: "一個空盒裡沒有任何球。求從盒中取出一個白球的概率。",
		explain: "盒裡沒有球，取出白球是不可能事件，概率是 0。"
	};
	return pack$1({
		id,
		level: "basic",
		law: "sure",
		label: "不可能事件",
		stem: made.stem,
		answer: "0",
		explain: made.explain,
		distractors: traps("0", [
			"1",
			"1/2",
			"1/6",
			"1/4"
		])
	});
}
function sure1(rng, id) {
	const roll = rng();
	const n = pick$1([
		6,
		8,
		10,
		12
	], rng);
	const red = irand$1(rng, 2, 8);
	const made = roll < .25 ? {
		stem: "擲一枚勻稱硬幣一次，求擲得正面或反面的概率。",
		explain: "硬幣只有正面和反面，一定發生，概率是 1。"
	} : roll < .5 ? {
		stem: "擲一枚勻稱骰子一次，求擲得小於 7 的點數的概率。",
		explain: "1 至 6 都小於 7，這是必然事件，概率是 1。"
	} : roll < .75 ? {
		stem: `從 1 至 ${n}（包括 1 及 ${n}）的整數中隨機選一個數，求該數不大於 ${n} 的概率。`,
		explain: `1 至 ${n} 的每個數都不大於 ${n}，概率是 1。`
	} : {
		stem: `袋中有 ${red} 個紅球，沒有其他顏色。隨機抽出一個球，求抽出紅球的概率。`,
		explain: "每個球都是紅球，這是必然事件，概率是 1。"
	};
	return pack$1({
		id,
		level: "basic",
		law: "sure",
		label: "必然事件",
		stem: made.stem,
		answer: "1",
		explain: made.explain,
		distractors: traps("1", [
			"0",
			"1/2",
			"1/6",
			"1/4"
		])
	});
}
function balls(rng, id, hard) {
	const red = irand$1(rng, 1, hard ? 5 : 6);
	const blue = irand$1(rng, 1, 6);
	const green = hard && rng() < .55 ? irand$1(rng, 1, 4) : 0;
	const total = red + blue + green;
	const answer = frac(red, total);
	const stem = green > 0 ? `袋中有 ${red} 個紅球、${blue} 個藍球及 ${green} 個綠球。隨機抽出一個球，求抽出紅球的概率。` : `袋中有 ${red} 個紅球及 ${blue} 個藍球。隨機抽出一個球，求抽出紅球的概率。`;
	return pack$1({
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
			"1"
		])
	});
}
function dieFace(rng, id) {
	return pack$1({
		id,
		level: "basic",
		law: "count",
		label: "擲骰",
		stem: `擲一枚勻稱骰子一次，求擲得 ${irand$1(rng, 1, 6)} 點的概率。`,
		answer: "1/6",
		explain: "骰子有 6 個可能結果，只有 1 個符合，概率是 1/6。",
		distractors: traps("1/6", [
			"1/2",
			"1/3",
			"1/5",
			"0",
			"1"
		])
	});
}
function dieOver(rng, id) {
	const k = irand$1(rng, 1, 5);
	const fav = 6 - k;
	const answer = frac(fav, 6);
	return pack$1({
		id,
		level: "basic",
		law: "count",
		label: "擲骰",
		stem: `擲一枚勻稱骰子一次，求擲得的點數大於 ${k} 的概率。`,
		answer,
		explain: `大於 ${k} 的有 ${fav} 個結果，一共 6 個，概率是 ${answer}。`,
		distractors: traps(answer, [
			frac(k, 6),
			frac(fav, 5),
			frac(fav + 1, 6),
			"1/6",
			"1/2",
			`${fav}/6`
		])
	});
}
function dieEven(rng, id) {
	const even = rng() < .5;
	return pack$1({
		id,
		level: "basic",
		law: "count",
		label: "擲骰",
		stem: `擲一枚勻稱骰子一次，求擲得${even ? "偶數" : "奇數"}點的概率。`,
		answer: "1/2",
		explain: even ? "2、4、6 共 3 個，一共 6 個，概率是 1/2。" : "1、3、5 共 3 個，一共 6 個，概率是 1/2。",
		distractors: traps("1/2", [
			"1/3",
			"1/6",
			"2/3",
			"0",
			"1"
		])
	});
}
function multipleOf(rng, id, hard) {
	const n = hard ? pick$1([
		10,
		12,
		15,
		16,
		18,
		20
	], rng) : pick$1([
		6,
		8,
		10,
		12
	], rng);
	const k = hard ? pick$1([
		2,
		3,
		4,
		5
	], rng) : pick$1([
		2,
		3,
		5
	], rng);
	const fav = Math.floor(n / k);
	if (fav < 1 || fav >= n) return null;
	const answer = frac(fav, n);
	return pack$1({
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
			"1/2"
		])
	});
}
function notRed(rng, id) {
	const red = irand$1(rng, 1, 6);
	const blue = irand$1(rng, 1, 6);
	const total = red + blue;
	const answer = frac(blue, total);
	return pack$1({
		id,
		level: "advanced",
		law: "complement",
		label: "不是",
		stem: `袋中有 ${red} 個紅球及 ${blue} 個藍球。隨機抽出一個球，求抽出的不是紅球的概率。`,
		answer,
		explain: `不是紅球的有 ${blue} 個，一共 ${total} 個，概率是 ${answer}。`,
		distractors: traps(answer, [
			frac(red, total),
			`${blue}/${total}`,
			"1/2",
			"0",
			"1",
			frac(blue, total + 1)
		])
	});
}
var EITHER = [
	[
		10,
		2,
		5
	],
	[
		12,
		2,
		3
	],
	[
		12,
		3,
		4
	],
	[
		8,
		2,
		3
	],
	[
		10,
		2,
		4
	]
];
function countOr(n, a, b) {
	const both = a * b / gcd(a, b);
	return Math.floor(n / a) + Math.floor(n / b) - Math.floor(n / both);
}
function either(rng, id) {
	const [n, a, b] = pick$1(EITHER, rng);
	const fav = countOr(n, a, b);
	if (fav < 1 || fav >= n) return null;
	const answer = frac(fav, n);
	return pack$1({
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
			"1/2"
		])
	});
}
function chanceQuestion(kind, rng, id, hard = false) {
	if (kind === "sure0") return sure0(rng, id);
	if (kind === "sure1") return sure1(rng, id);
	if (kind === "balls") return balls(rng, id, hard);
	if (kind === "die-face") return rng() < .45 ? dieEven(rng, id) : dieFace(rng, id);
	if (kind === "die-over") return dieOver(rng, id);
	if (kind === "multiple") return multipleOf(rng, id, hard);
	if (kind === "not") return notRed(rng, id);
	return either(rng, id);
}
function syncKind(level, rng) {
	const roll = rng();
	if (level === "basic") {
		if (roll < .22) return rng() < .5 ? "sure0" : "sure1";
		if (roll < .48) return "balls";
		if (roll < .62) return "die-face";
		if (roll < .78) return "die-over";
		return "multiple";
	}
	if (roll < .1) return rng() < .5 ? "sure0" : "sure1";
	if (roll < .28) return "balls";
	if (roll < .42) return "die-over";
	if (roll < .62) return "multiple";
	if (roll < .8) return "not";
	return "either";
}
function buildChanceDeck(level, size, rng = Math.random) {
	const out = [];
	let n = 0;
	while (out.length < size && n < size * 12) {
		const hard = level === "challenge";
		const made = chanceQuestion(syncKind(level, rng), rng, `chance-${level}-${out.length}-${n}`, hard);
		n++;
		if (made && made.choices.includes(made.answer) && new Set(made.choices).size === 4) out.push(made);
	}
	return out;
}
function apart$1(a, b) {
	return a.law === b.law && a.label === b.label && a.stem !== b.stem && a.answer !== b.answer && !b.choices.includes(a.answer) && !a.choices.includes(b.answer);
}
function raceKind(level, rng) {
	const basic = [
		"balls",
		"die-over",
		"multiple"
	];
	const extra = ["not", "either"];
	if (level === "basic" || rng() < .35) return pick$1(basic, rng);
	return pick$1([...basic, ...extra], rng);
}
function buildChancePairs(level, size, rng = Math.random) {
	const out = [];
	let n = 0;
	while (out.length < size && n < size * 10) {
		const kind = raceKind(level, rng);
		const hard = level === "challenge";
		let pair = null;
		for (let attempt = 0; attempt < 30; attempt++) {
			const left = raceQuestion(kind, rng, `chance-L-${n}-${attempt}`, hard);
			const right = raceQuestion(kind, rng, `chance-R-${n}-${attempt}`, hard);
			if (left && right && apart$1(left, right)) {
				pair = {
					left,
					right
				};
				break;
			}
		}
		n++;
		if (pair) out.push(pair);
	}
	return out;
}
function raceQuestion(kind, rng, id, hard) {
	if (kind === "balls") return balls(rng, id, hard);
	if (kind === "die-over") return dieOver(rng, id);
	if (kind === "multiple") return multipleOf(rng, id, hard);
	if (kind === "not") return notRed(rng, id);
	if (kind === "either") return either(rng, id);
	return null;
}
var REVEAL_MS = 2600;
var SETTINGS_KEY = "index-duel-settings-v1";
var DEFAULT_SETTINGS = {
	topic: "chance",
	play: "sync",
	level: "basic",
	rounds: 8,
	qSeconds: 18,
	matchSeconds: 120,
	nameL: "藍隊",
	nameR: "橙隊",
	hints: true,
	sound: true
};
var LAWS = {
	notation: {
		title: "指數記數",
		rule: "相同因數連乘，寫成底數的指數"
	},
	product: {
		title: "同底相乘",
		rule: "aᵐ × aⁿ = aᵐ⁺ⁿ　指數相加"
	},
	quotient: {
		title: "同底相除",
		rule: "aᵐ ÷ aⁿ = aᵐ⁻ⁿ　指數相減"
	},
	power: {
		title: "冪的乘方",
		rule: "(aᵐ)ⁿ = aᵐⁿ　指數相乘"
	},
	mixed: {
		title: "綜合運算",
		rule: "由內而外：先處理括號，再乘除"
	},
	sure: {
		title: "必然與不可能",
		rule: "必然事件的概率是 1，不可能事件的概率是 0"
	},
	count: {
		title: "簡單概率",
		rule: "P(E) = 符合的結果數目 / 所有可能結果的數目"
	},
	multiple: {
		title: "倍數",
		rule: "先數有多少個倍數，再寫成最簡分數"
	},
	complement: {
		title: "不是",
		rule: "先數「不是」的結果，再除以全部結果"
	},
	union: {
		title: "或",
		rule: "兩個條件分開數，重疊的只數一次，再寫最簡分數"
	}
};
var DIGITS = "⁰¹²³⁴⁵⁶⁷⁸⁹";
var VARS = [
	"a",
	"b",
	"m",
	"n",
	"x",
	"y",
	"k",
	"p",
	"t"
];
function sup(n) {
	const body = String(Math.abs(n)).split("").map((d) => DIGITS[Number(d)] ?? "").join("");
	return (n < 0 ? "⁻" : "") + body;
}
function shuffle(arr, rng = Math.random) {
	const a = arr.slice();
	for (let i = a.length - 1; i > 0; i--) {
		const j = Math.floor(rng() * (i + 1));
		const tmp = a[i];
		a[i] = a[j];
		a[j] = tmp;
	}
	return a;
}
function teamName(raw, fallback) {
	return raw.trim().slice(0, 8) || fallback;
}
function loadSettings() {
	if (typeof localStorage === "undefined") return null;
	try {
		const raw = localStorage.getItem(SETTINGS_KEY);
		if (!raw) return null;
		const data = JSON.parse(raw);
		return data && typeof data === "object" ? data : null;
	} catch {
		return null;
	}
}
function saveSettings(settings) {
	try {
		localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
	} catch {}
}
function pick(arr, rng) {
	return arr[Math.floor(rng() * arr.length)];
}
function irand(rng, lo, hi) {
	return lo + Math.floor(rng() * (hi - lo + 1));
}
function unique(xs) {
	const seen = /* @__PURE__ */ new Set();
	const out = [];
	for (const x of xs) {
		if (seen.has(x)) continue;
		seen.add(x);
		out.push(x);
	}
	return out;
}
function pack(partial) {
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
		choices: choices.slice(0, 4)
	};
}
function generateQuestion(level, rng, n) {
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
		choices: [
			"2⁷",
			"2¹²",
			"2¹",
			"4⁷"
		],
		answer: "2⁷",
		explain: "同底相乘，指數相加 3+4=7 → 2⁷"
	};
}
function genBasic(rng, id, force) {
	let roll = rng();
	if (force === "notation") roll = 0;
	else if (force === "product") roll = .5;
	else if (force === "quotient") roll = .9;
	if (roll < .34) {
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
			distractors: [
				`${k}${v}`,
				`${v}${sup(k + 1)}`,
				`${v}${sup(Math.max(1, k - 1))}`,
				`${k}${v}${sup(1)}`
			]
		});
	}
	if (roll < .72) {
		const numeric = rng() < .55;
		const base = numeric ? String(pick([
			2,
			3,
			5,
			6,
			7,
			10
		], rng)) : pick(VARS, rng);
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
				numeric ? `${Number(base) * Number(base)}${sup(a + b)}` : `${base}${sup(a + b + 2)}`
			]
		});
	}
	const base = rng() < .5 ? String(pick([
		2,
		3,
		4,
		5,
		7,
		8
	], rng)) : pick(VARS, rng);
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
			`${base}${sup(hi * lo > 36 ? hi + lo + 1 : hi * lo === diff ? diff + 4 : hi * lo)}`
		]
	});
}
function genAdvanced(rng, id, force) {
	let roll = rng();
	if (force === "adv-product") roll = 0;
	else if (force === "adv-quotient") roll = .5;
	else if (force === "power" || force === "power-coeff") roll = .9;
	const v = pick(VARS, rng);
	if (roll < .38) {
		const c1 = pick([
			2,
			3,
			4,
			5,
			6
		], rng);
		const c2 = pick([
			2,
			3,
			4,
			5
		], rng);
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
				`${coeff}${v}${sup(exp + 1)}`
			]
		});
	}
	if (roll < .7) {
		const c = pick([
			2,
			3,
			4,
			5,
			6
		], rng);
		const d = pick([
			2,
			3,
			4
		], rng);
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
				`${d === c ? c + 1 : d}${v}${sup(remain)}`
			]
		});
	}
	if (force === "power" || force !== "power-coeff" && rng() < .5) {
		const base = rng() < .5 ? String(pick([
			2,
			3,
			5,
			6
		], rng)) : v;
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
				`${base}${sup(e * n + 1)}`
			]
		});
	}
	const c = pick([
		2,
		3,
		4
	], rng);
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
			`${coeff}${v}${sup(e * n + 1)}`
		]
	});
}
function buildDeck(level, size, rng = Math.random, topic = "index") {
	if (topic === "chance") return buildChanceDeck(level, size, rng);
	const pool = QUESTIONS.filter((q) => {
		if (level === "basic") return q.level === "basic" && q.law !== "power" && q.law !== "mixed";
		return true;
	});
	if (level === "basic") {
		const shuffled = shuffle(pool, rng);
		const out = [];
		let i = 0;
		while (out.length < size) {
			if (i < shuffled.length) out.push(shuffled[i]);
			else out.push(generateQuestion("basic", rng, out.length));
			i++;
		}
		return out;
	}
	const basics = shuffle(pool.filter((q) => q.level === "basic"), rng);
	const adv = shuffle(pool.filter((q) => q.level === "advanced"), rng);
	const out = [];
	let bi = 0;
	let ai = 0;
	while (out.length < size) {
		out.push(bi < basics.length ? basics[bi] : generateQuestion("basic", rng, out.length));
		bi++;
		if (out.length >= size) break;
		out.push(ai < adv.length ? adv[ai] : generateQuestion("advanced", rng, out.length));
		ai++;
		if (out.length >= size) break;
		out.push(ai < adv.length ? adv[ai] : generateQuestion("advanced", rng, out.length));
		ai++;
	}
	return out.slice(0, size);
}
function apart(a, b) {
	return a.law === b.law && a.label === b.label && a.stem !== b.stem && a.answer !== b.answer && !b.choices.includes(a.answer) && !a.choices.includes(b.answer);
}
function questionOfKind(kind, rng, id) {
	if (kind === "notation" || kind === "product" || kind === "quotient") return genBasic(rng, id, kind);
	return genAdvanced(rng, id, kind);
}
function buildRacePairs(level, size, rng = Math.random, topic = "index") {
	if (topic === "chance") return buildChancePairs(level, size, rng);
	const basic = [
		"notation",
		"product",
		"quotient"
	];
	const advanced = [
		"adv-product",
		"adv-quotient",
		"power",
		"power-coeff"
	];
	const out = [];
	let n = 0;
	while (out.length < size) {
		const kind = level === "basic" || rng() < .28 ? pick(basic, rng) : pick(advanced, rng);
		let pair = null;
		for (let attempt = 0; attempt < 40; attempt++) {
			const left = questionOfKind(kind, rng, `race-L-${n}-${attempt}`);
			const right = questionOfKind(kind, rng, `race-R-${n}-${attempt}`);
			if (left && right && apart(left, right)) {
				pair = {
					left,
					right
				};
				break;
			}
		}
		n++;
		if (pair) out.push(pair);
		else if (n > size * 8) break;
	}
	return out;
}
function rawPoints(reason, streakAfter, speed) {
	if (reason === "miss") return 0;
	if (reason === "bad") return -5;
	return 10 + (streakAfter >= 2 ? Math.min(4, streakAfter) : 0) + (speed ? 3 : 0);
}
function settlePair(input) {
	const reasonOf = (pick) => pick == null ? "miss" : pick === input.answer ? "ok" : "bad";
	const reasonL = reasonOf(input.pickL);
	const reasonR = reasonOf(input.pickR);
	const okL = reasonL === "ok";
	const okR = reasonR === "ok";
	const streakL = okL ? Math.min(5, input.streakL + 1) : 0;
	const streakR = okR ? Math.min(5, input.streakR + 1) : 0;
	let speed = null;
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
		speed
	};
}
function settleSolo(ok, streakBefore) {
	if (ok) {
		const streak = Math.min(5, streakBefore + 1);
		return {
			raw: 10 + (streak >= 2 ? Math.min(4, streak) : 0),
			streak,
			pull: 16 + Math.min(6, streak * 2),
			reason: "ok"
		};
	}
	return {
		raw: -5,
		streak: 0,
		pull: -10,
		reason: "bad"
	};
}
function clampRope(n) {
	return Math.max(-100, Math.min(100, n));
}
function freshPlayer() {
	return {
		score: 0,
		streak: 0,
		maxStreak: 0,
		correct: 0,
		wrong: 0,
		miss: 0,
		answered: 0,
		timeMs: 0,
		fastest: null
	};
}
function createSetup(settings) {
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
		ropeArmed: false
	};
}
function withScore(player, raw, reason, streak, elapsed) {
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
			fastest
		}
	};
}
function openSync(state, now) {
	const q = state.deck[state.roundIndex];
	if (!q) return finish(state, "rounds");
	const sync = {
		q,
		choicesL: shuffle(q.choices),
		choicesR: shuffle(q.choices),
		lockL: null,
		lockR: null,
		startedAt: now
	};
	return {
		...state,
		phase: "sync",
		sync,
		reveal: null,
		deadline: now + state.settings.qSeconds * 1e3,
		yank: null
	};
}
function raceDeck(state, side) {
	return side === "L" ? state.deck : state.deckR;
}
function openRaceSide(deck, index, now) {
	const q = deck[index];
	if (!q) return {
		index,
		choices: [],
		feedback: null,
		holdUntil: null,
		exhausted: true,
		shownAt: now
	};
	return {
		index,
		choices: shuffle(q.choices),
		feedback: null,
		holdUntil: null,
		exhausted: false,
		shownAt: now
	};
}
function enterPlay(state, now) {
	if (state.settings.play === "race") return {
		...state,
		phase: "race",
		raceL: openRaceSide(state.deck, 0, now),
		raceR: openRaceSide(state.deckR, 0, now),
		deadline: now + state.settings.matchSeconds * 1e3,
		reveal: null,
		sync: null
	};
	return openSync(state, now);
}
function beginCountdown(state, now) {
	const size = state.settings.play === "race" ? 80 : state.settings.rounds;
	const pairs = state.settings.play === "race" ? buildRacePairs(state.settings.level, size, Math.random, state.settings.topic) : null;
	return {
		...createSetup(state.settings),
		phase: "countdown",
		deck: pairs ? pairs.map((pair) => pair.left) : buildDeck(state.settings.level, size, Math.random, state.settings.topic),
		deckR: pairs ? pairs.map((pair) => pair.right) : [],
		cd: 3,
		cdUntil: now + 720
	};
}
function patchSettings(state, patch) {
	if (state.phase !== "setup") return state;
	return {
		...state,
		settings: {
			...state.settings,
			...patch
		}
	};
}
function yankOf(delta) {
	if (delta > 0) return "L";
	if (delta < 0) return "R";
	return "shake";
}
function settleSync(state, now) {
	const sync = state.sync;
	if (!sync || state.phase !== "sync") return state;
	const pickText = (choices, lock) => lock ? choices[lock.index] ?? null : null;
	const pickL = pickText(sync.choicesL, sync.lockL);
	const pickR = pickText(sync.choicesR, sync.lockR);
	const settled = settlePair({
		answer: sync.q.answer,
		pickL,
		pickR,
		atL: sync.lockL?.at ?? null,
		atR: sync.lockR?.at ?? null,
		streakL: state.playerL.streak,
		streakR: state.playerR.streak
	});
	const elapsedL = sync.lockL ? Math.max(0, sync.lockL.at - sync.startedAt) : null;
	const elapsedR = sync.lockR ? Math.max(0, sync.lockR.at - sync.startedAt) : null;
	const left = withScore(state.playerL, settled.rawL, settled.reasonL, settled.streakL, elapsedL);
	const right = withScore(state.playerR, settled.rawR, settled.reasonR, settled.streakR, elapsedR);
	const advantage = clampRope(state.advantage + settled.deltaAdvantage);
	const review = state.review.slice();
	if (!(settled.okL && settled.okR)) review.push({
		n: state.roundIndex + 1,
		stem: sync.q.stem,
		label: sync.q.label,
		explain: sync.q.explain,
		answer: sync.q.answer,
		L: {
			chosen: pickL,
			reason: settled.reasonL
		},
		R: {
			chosen: pickR,
			reason: settled.reasonR
		}
	});
	const reveal = {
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
		speed: settled.speed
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
		ropeArmed: Math.abs(advantage) >= 100
	};
}
function finish(state, reason) {
	return {
		...state,
		phase: "end",
		endReason: state.ropeArmed || Math.abs(state.advantage) >= 100 ? "rope" : reason,
		pausedFrom: null,
		sync: null,
		reveal: null
	};
}
function afterReveal(state, now) {
	if (Math.abs(state.advantage) >= 100) return finish(state, "rope");
	const next = state.roundIndex + 1;
	if (next >= state.settings.rounds) return finish(state, "rounds");
	return openSync({
		...state,
		roundIndex: next,
		ropeArmed: false
	}, now);
}
function advanceRace(state, side, now) {
	const key = side === "L" ? "raceL" : "raceR";
	const current = state[key];
	if (!current) return state;
	const next = openRaceSide(raceDeck(state, side), current.index + 1, now);
	const updated = {
		...state,
		[key]: next
	};
	if (updated.ropeArmed || Math.abs(updated.advantage) >= 100) return finish(updated, "rope");
	if (updated.raceL?.exhausted && updated.raceR?.exhausted) return finish(updated, "rounds");
	return updated;
}
function pickRace(state, side, index, now) {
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
		const item = {
			n: current.index + 1,
			stem: q.stem,
			label: q.label,
			explain: q.explain,
			answer: q.answer
		};
		if (side === "L") item.L = {
			chosen,
			reason: "bad"
		};
		else item.R = {
			chosen,
			reason: "bad"
		};
		review.push(item);
	}
	const feedback = {
		ok: solo.reason === "ok",
		applied: granted.applied,
		title: q.label
	};
	return {
		...state,
		[playerKey]: granted.player,
		[key]: {
			...current,
			feedback,
			holdUntil: now + 980
		},
		advantage,
		review,
		yank: solo.reason === "ok" ? side : "shake",
		yankId: state.yankId + 1,
		ropeArmed: state.ropeArmed || Math.abs(advantage) >= 100
	};
}
function onPick(state, side, index, now) {
	if (state.phase === "sync" && state.sync) {
		if (index < 0 || index > 3) return null;
		const sync = state.sync;
		if (side === "L" && sync.lockL) return null;
		if (side === "R" && sync.lockR) return null;
		const nextSync = {
			...sync,
			lockL: side === "L" ? {
				index,
				at: now
			} : sync.lockL,
			lockR: side === "R" ? {
				index,
				at: now
			} : sync.lockR
		};
		const drafted = {
			...state,
			sync: nextSync
		};
		if (nextSync.lockL && nextSync.lockR) return settleSync(drafted, now);
		return drafted;
	}
	if (state.phase === "race") return pickRace(state, side, index, now);
	return null;
}
function step(state, now) {
	if (state.phase === "countdown") {
		if (now < state.cdUntil) return null;
		if (state.cd > 1) return {
			...state,
			cd: state.cd - 1,
			cdUntil: now + 720
		};
		if (state.cd === 1) return {
			...state,
			cd: 0,
			cdUntil: now + 460
		};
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
function pause(state, now) {
	if (state.phase !== "sync" && state.phase !== "reveal" && state.phase !== "race") return null;
	return {
		...state,
		phase: "pause",
		pausedFrom: state.phase,
		pausedAt: now
	};
}
function shiftRace(side, gap) {
	if (!side) return side;
	return {
		...side,
		shownAt: side.shownAt + gap,
		holdUntil: side.holdUntil == null ? null : side.holdUntil + gap
	};
}
function resume(state, now) {
	if (state.phase !== "pause" || !state.pausedFrom) return null;
	const gap = Math.max(0, now - state.pausedAt);
	const sync = state.sync ? {
		...state.sync,
		startedAt: state.sync.startedAt + gap,
		lockL: state.sync.lockL ? {
			...state.sync.lockL,
			at: state.sync.lockL.at + gap
		} : null,
		lockR: state.sync.lockR ? {
			...state.sync.lockR,
			at: state.sync.lockR.at + gap
		} : null
	} : null;
	return {
		...state,
		phase: state.pausedFrom,
		pausedFrom: null,
		deadline: state.deadline + gap,
		reveal: state.reveal ? {
			...state.reveal,
			until: state.reveal.until + gap
		} : null,
		sync,
		raceL: shiftRace(state.raceL, gap),
		raceR: shiftRace(state.raceR, gap)
	};
}
function quitToSetup(state) {
	return createSetup(state.settings);
}
function currentQuestion(state, side) {
	const phase = state.phase === "pause" ? state.pausedFrom : state.phase;
	if ((phase === "sync" || phase === "reveal") && (state.sync?.q || state.reveal?.q)) return state.reveal?.q ?? state.sync?.q ?? null;
	if (phase === "race") {
		const race = side === "L" ? state.raceL : state.raceR;
		if (!race || race.exhausted) return null;
		return raceDeck(state, side)[race.index] ?? null;
	}
	return null;
}
var SUP_TO_BASE = {
	"⁰": "0",
	"¹": "1",
	"²": "2",
	"³": "3",
	"⁴": "4",
	"⁵": "5",
	"⁶": "6",
	"⁷": "7",
	"⁸": "8",
	"⁹": "9",
	"⁺": "+",
	"⁻": "−"
};
function topSlash(text) {
	let depth = 0;
	let found = -1;
	for (let i = 0; i < text.length; i++) {
		const c = text[i];
		if (c === "(" || c === "（") depth++;
		else if (c === ")" || c === "）") depth = Math.max(0, depth - 1);
		else if (c === "/" && depth === 0) {
			if (found !== -1) return -1;
			found = i;
		}
	}
	return found;
}
function stripParen(text) {
	if (text.length < 2 || text[0] !== "(" || text[text.length - 1] !== ")") return text;
	let depth = 0;
	for (let i = 0; i < text.length; i++) {
		if (text[i] === "(") depth++;
		else if (text[i] === ")") depth--;
		if (depth === 0 && i < text.length - 1) return text;
	}
	return text.slice(1, -1);
}
function withSuperscripts(text, keyBase) {
	const nodes = [];
	let plain = "";
	let sup = "";
	const flushPlain = () => {
		if (!plain) return;
		nodes.push(plain);
		plain = "";
	};
	const flushSup = () => {
		if (!sup) return;
		nodes.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sup", { children: sup }, `${keyBase}-s-${nodes.length}`));
		sup = "";
	};
	for (const ch of text) if (ch in SUP_TO_BASE) {
		flushPlain();
		sup += SUP_TO_BASE[ch] ?? ch;
	} else {
		flushSup();
		plain += ch;
	}
	flushPlain();
	flushSup();
	return nodes;
}
function renderInline(text, keyBase) {
	const re = /\(([^()]+)\/([^()]+)\)/g;
	const nodes = [];
	let last = 0;
	let match;
	let n = 0;
	while (match = re.exec(text)) {
		if (match.index > last) nodes.push(...withSuperscripts(text.slice(last, match.index), keyBase + n));
		nodes.push(/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "frac",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "frac-n",
					children: withSuperscripts(match[1] ?? "", keyBase + 20 + n)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "frac-bar" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "frac-d",
					children: withSuperscripts(match[2] ?? "", keyBase + 40 + n)
				})
			]
		}, `${keyBase}-f-${n}`));
		last = match.index + match[0].length;
		n++;
	}
	if (last < text.length) nodes.push(...withSuperscripts(text.slice(last), keyBase + 80));
	return nodes;
}
function renderMath(text, keyBase) {
	const slash = topSlash(text);
	if (slash > 0 && slash < text.length - 1) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "frac",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "frac-n",
				children: renderMath(stripParen(text.slice(0, slash)), keyBase + 1)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "frac-bar" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "frac-d",
				children: renderMath(stripParen(text.slice(slash + 1)), keyBase + 2)
			})
		]
	}, keyBase);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Fragment, { children: renderInline(text, keyBase) }, keyBase);
}
function MathExpr({ text, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: className ? `math ${className}` : "math",
		children: renderMath(text, 1)
	});
}
function Rope({ advantage, yank, yankId, nameL, nameR }) {
	const videoRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const video = videoRef.current;
		if (!video) return;
		video.muted = true;
		const play = video.play();
		if (play) play.catch(() => {});
	}, []);
	const lead = Math.max(-100, Math.min(100, advantage)) / 100;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rope-wrap",
		"data-lead": advantage,
		"data-yank": yank ?? "",
		"data-yank-id": yankId,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rope-side is-blue",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "crest",
					children: "藍"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "rope-name",
					children: nameL
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rope-film",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "finish is-blue",
						children: "終點"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "finish is-orange",
						children: "終點"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
						ref: videoRef,
						src: "/tug/pull.webm",
						autoPlay: true,
						muted: true,
						loop: true,
						playsInline: true,
						style: { transform: `translateX(${(-lead * 36).toFixed(2)}%)` }
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rope-side is-orange",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "rope-name",
					children: nameR
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "crest",
					children: "橙"
				})]
			})
		]
	});
}
var LEFT_CAPS = [
	"Q",
	"W",
	"A",
	"S"
];
var RIGHT_CAPS = [
	"I",
	"O",
	"K",
	"L"
];
var LEFT_CODES = {
	KeyQ: 0,
	KeyW: 1,
	KeyA: 2,
	KeyS: 3
};
var RIGHT_CODES = {
	KeyI: 0,
	KeyO: 1,
	KeyK: 2,
	KeyL: 3
};
function sanitize(partial) {
	const out = {};
	if (partial.play === "sync" || partial.play === "race") out.play = partial.play;
	if (partial.topic === "index" || partial.topic === "chance") out.topic = partial.topic;
	if (partial.level === "basic" || partial.level === "challenge") out.level = partial.level;
	if (partial.rounds === 6 || partial.rounds === 8 || partial.rounds === 12) out.rounds = partial.rounds;
	if (partial.qSeconds === 12 || partial.qSeconds === 18 || partial.qSeconds === 25) out.qSeconds = partial.qSeconds;
	if (partial.matchSeconds === 90 || partial.matchSeconds === 120 || partial.matchSeconds === 180) out.matchSeconds = partial.matchSeconds;
	if (typeof partial.nameL === "string") out.nameL = partial.nameL.slice(0, 8);
	if (typeof partial.nameR === "string") out.nameR = partial.nameR.slice(0, 8);
	if (typeof partial.hints === "boolean") out.hints = partial.hints;
	if (typeof partial.sound === "boolean") out.sound = partial.sound;
	return out;
}
function topicCopy(topic) {
	if (topic === "chance") return {
		title: "概率拉力賽",
		en: "CHANCE DUEL",
		lead: "同一塊白板搶答概率。題目短、數字小，答案是 0、1 或最簡分數。",
		basic: "必然是 1、不可能是 0，再加抽球、擲骰、1 至 12 的倍數。",
		challenge: "要化成最簡分數，包括「不是」和兩個簡單條件。",
		hint: "公式提示"
	};
	return {
		title: "指數拉力賽",
		en: "INDEX DUEL",
		lead: "兩隊站在同一塊螢幕前。答對就把繩結拉過來；揭曉之前，看不到對方選了什麼。",
		basic: "指數意義、同底相乘為主，加少量同底相除。",
		challenge: "相乘、相除、冪的乘方交錯，約一易兩難。",
		hint: "定律提示"
	};
}
function fmt(ms) {
	const s = Math.max(0, Math.ceil(ms / 1e3));
	const m = Math.floor(s / 60);
	return `${String(m).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}
function remainingMs(state, now) {
	if (state.phase === "pause") return Math.max(0, state.deadline - state.pausedAt);
	if (state.phase === "sync" || state.phase === "race") return Math.max(0, state.deadline - now);
	return 0;
}
function pointText(reason, applied) {
	if (reason === "miss") return "逾時";
	if (reason === "bad") return applied < 0 ? `答錯 ${applied}` : "答錯 · 0 分見底";
	return `答對 +${applied}`;
}
function chosenText(side) {
	if (!side) return "—";
	if (side.reason === "miss") return "逾時";
	return side.chosen ?? "—";
}
function summary(player) {
	const seen = player.correct + player.wrong + player.miss;
	const rate = seen ? Math.round(100 * player.correct / seen) : 0;
	const fast = player.fastest == null ? "—" : `${(player.fastest / 1e3).toFixed(1)} 秒`;
	return `答對 ${player.correct}／${seen}（${rate}%）· 最高連擊 ${player.maxStreak} · 最快 ${fast}`;
}
function outcome(state) {
	const left = teamName(state.settings.nameL, "藍隊");
	const right = teamName(state.settings.nameR, "橙隊");
	let side = "tie";
	if (state.playerL.score !== state.playerR.score) side = state.playerL.score > state.playerR.score ? "L" : "R";
	else if (state.advantage !== 0) side = state.advantage > 0 ? "L" : "R";
	if (state.endReason === "rope" && state.advantage !== 0) side = state.advantage > 0 ? "L" : "R";
	const how = state.endReason === "rope" ? "繩結拉到盡頭" : state.endReason === "time" ? "時間到" : "題目完成";
	if (side === "tie") return {
		title: "平手",
		detail: `${how}，兩邊一樣強`,
		side,
		left,
		right
	};
	return {
		title: `${side === "L" ? left : right}勝出`,
		detail: how,
		side,
		left,
		right
	};
}
function Game() {
	const [state, setState] = (0, import_react.useState)(() => createSetup(DEFAULT_SETTINGS));
	const [now, setNow] = (0, import_react.useState)(0);
	const [fs, setFs] = (0, import_react.useState)(false);
	const ref = (0, import_react.useRef)(state);
	const lastSec = (0, import_react.useRef)(99);
	function cue(prev, next) {
		if (!next.settings.sound) return;
		if (next.phase === "countdown" && next.cd !== prev.cd) playCue(next.cd === 0 ? "go" : "tick");
		const prevLocks = (prev.sync?.lockL ? 1 : 0) + (prev.sync?.lockR ? 1 : 0);
		if ((next.sync?.lockL ? 1 : 0) + (next.sync?.lockR ? 1 : 0) > prevLocks) playCue("lock");
		if (next.yankId !== prev.yankId) playCue(next.yank === "shake" ? "bad" : "good");
		if (prev.phase !== "end" && next.phase === "end") playCue("win");
	}
	function commit(next) {
		if (!next || next === ref.current) return;
		const prev = ref.current;
		ref.current = next;
		setState(next);
		cue(prev, next);
	}
	(0, import_react.useEffect)(() => {
		const saved = loadSettings();
		if (!saved) return;
		commit(patchSettings(ref.current, sanitize(saved)));
	}, []);
	(0, import_react.useEffect)(() => {
		if (state.phase === "setup") saveSettings(state.settings);
	}, [state.phase, state.settings]);
	(0, import_react.useEffect)(() => {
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
	(0, import_react.useEffect)(() => {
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
					const sec = Math.ceil(remainingMs(live, t) / 1e3);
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
	}, []);
	(0, import_react.useEffect)(() => {
		const onKey = (e) => {
			const target = e.target;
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
				commit(onPick(live, "L", LEFT_CODES[e.code], t));
			} else if (e.code in RIGHT_CODES) {
				e.preventDefault();
				commit(onPick(live, "R", RIGHT_CODES[e.code], t));
			}
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, []);
	const leftName = teamName(state.settings.nameL, "藍隊");
	const rightName = teamName(state.settings.nameR, "橙隊");
	const playing = state.phase === "sync" || state.phase === "reveal" || state.phase === "race" || state.phase === "pause";
	const remain = remainingMs(state, now);
	const totalMs = state.settings.play === "race" ? state.settings.matchSeconds * 1e3 : state.settings.qSeconds * 1e3;
	const urgent = (state.phase === "sync" || state.phase === "race") && remain <= 5e3;
	function toggleFs() {
		const node = document.documentElement;
		if (!document.fullscreenElement) node.requestFullscreen?.().catch(() => void 0);
		else document.exitFullscreen?.().catch(() => void 0);
	}
	function toggleSound() {
		unlockAudio();
		const live = ref.current;
		commit({
			...live,
			settings: {
				...live.settings,
				sound: !live.settings.sound
			}
		});
	}
	const copy = topicCopy(state.settings.topic);
	(0, import_react.useEffect)(() => {
		document.title = copy.title;
	}, [copy.title]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: `shell ${playing ? "is-play" : "is-scroll"} ${state.phase === "pause" ? "is-paused" : ""} ${state.settings.topic === "chance" ? "is-chance" : ""}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "topbar",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "brand",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "brand-mark",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copy.title })]
					}),
					playing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `clock ${urgent ? "is-urgent" : ""}`,
						"aria-live": "polite",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "clock-num",
							children: state.phase === "pause" ? "暫停" : state.phase === "reveal" ? "揭曉" : fmt(remain)
						}), state.phase === "sync" || state.phase === "race" || state.phase === "pause" && (state.pausedFrom === "sync" || state.pausedFrom === "race") ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "clock-bar",
							style: { transform: `scaleX(${Math.max(0, Math.min(1, remain / totalMs))})` }
						}) : null]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "brand-en",
						children: copy.en
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "top-actions",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "icon-btn",
								onClick: toggleSound,
								"aria-label": state.settings.sound ? "關閉音效" : "開啟音效",
								children: state.settings.sound ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, {})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "icon-btn",
								onClick: toggleFs,
								"aria-label": fs ? "離開全螢幕" : "全螢幕",
								children: fs ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minimize2, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize2, {})
							}),
							playing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "icon-btn",
								onClick: () => {
									const live = ref.current;
									const t = performance.now();
									commit(live.phase === "pause" ? resume(live, t) : pause(live, t));
								},
								"aria-label": state.phase === "pause" ? "繼續" : "暫停",
								children: state.phase === "pause" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, {})
							}) : null
						]
					})
				]
			}),
			state.phase === "setup" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Setup, {
				settings: state.settings,
				copy,
				onChange: (patch) => commit(patchSettings(ref.current, patch)),
				onStart: () => {
					unlockAudio();
					const t = performance.now();
					setNow(t);
					lastSec.current = 99;
					commit(beginCountdown(ref.current, t));
				}
			}) : null,
			state.phase === "countdown" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "countdown",
				"aria-live": "assertive",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "countdown-kicker",
						children: [
							state.settings.level === "basic" ? "MODE A · 基礎熱身" : "MODE B · 綜合挑戰",
							" · ",
							state.settings.play === "sync" ? "同步拔河" : "分題競速"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "countdown-num",
						children: state.cd === 0 ? "開始" : state.cd
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "countdown-sub",
						children: [
							leftName,
							" 對 ",
							rightName
						]
					})
				]
			}) : null,
			playing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play$1, {
				state,
				leftName,
				rightName,
				onPick: (side, index) => commit(onPick(ref.current, side, index, performance.now()))
			}) : null,
			state.phase === "pause" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "overlay",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "overlay-kicker",
						children: "時間已凍結"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "暫停" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "overlay-copy",
						children: "按繼續，或按空白鍵。兩邊都準備好再開始。"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "row-actions",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "btn btn-blue",
							onClick: () => commit(resume(ref.current, performance.now())),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {}), " 繼續"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "btn btn-ghost",
							onClick: () => commit(quitToSetup(ref.current)),
							children: "返回設定"
						})]
					})
				]
			}) : null,
			state.phase === "end" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(End, {
				state,
				onAgain: () => {
					unlockAudio();
					const t = performance.now();
					setNow(t);
					lastSec.current = 99;
					commit(beginCountdown(ref.current, t));
				},
				onSetup: () => commit(quitToSetup(ref.current))
			}) : null
		]
	});
}
function Setup({ settings, copy, onChange, onStart }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "setup",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "setup-hero",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "kicker",
						children: "電子白板 · 雙人同時"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: copy.title }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "lead",
						children: copy.lead
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rope, {
				advantage: 0,
				yank: null,
				yankId: 0,
				nameL: teamName(settings.nameL, "藍隊"),
				nameR: teamName(settings.nameR, "橙隊")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lobby-deck",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mode-grid",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: `mode-card ${settings.topic === "index" ? "is-on" : ""}`,
							"aria-pressed": settings.topic === "index",
							onClick: () => onChange({ topic: "index" }),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mode-label",
									children: "遊戲一"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "指數拉力賽" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "同底相乘、相除、冪的乘方。適合指數定律。" })
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: `mode-card ${settings.topic === "chance" ? "is-on" : ""}`,
							"aria-pressed": settings.topic === "chance",
							onClick: () => onChange({ topic: "chance" }),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mode-label",
									children: "遊戲二"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "概率拉力賽" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "抽球、擲骰、小範圍倍數。答案是 0、1 或最簡分數。" })
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mode-grid",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: `mode-card ${settings.play === "sync" ? "is-on" : ""}`,
							"aria-pressed": settings.play === "sync",
							onClick: () => onChange({ play: "sync" }),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mode-label",
									children: "適合白板"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "同步拔河" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "同一題一起作答。兩人都鎖定，或單題時間到，才一起揭曉。" })
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: `mode-card ${settings.play === "race" ? "is-on" : ""}`,
							"aria-pressed": settings.play === "race",
							onClick: () => onChange({ play: "race" }),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mode-label",
									children: "保留原賽制"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "分題競速" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "各答各的，題型相同、數字不同，抄不到對方的答案。答完只顯示對錯。" })
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mode-grid",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: `mode-card ${settings.level === "basic" ? "is-on" : ""}`,
							"aria-pressed": settings.level === "basic",
							onClick: () => onChange({ level: "basic" }),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mode-label",
									children: "MODE A"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "基礎熱身" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copy.basic })
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: `mode-card ${settings.level === "challenge" ? "is-on" : ""}`,
							"aria-pressed": settings.level === "challenge",
							onClick: () => onChange({ level: "challenge" }),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mode-label",
									children: "MODE B"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "綜合挑戰" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copy.challenge })
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "setup-grid",
						children: [settings.play === "sync" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", { children: "題數" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "seg",
							children: [
								6,
								8,
								12
							].map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Seg, {
								on: settings.rounds === n,
								onClick: () => onChange({ rounds: n }),
								children: [n, " 題"]
							}, n))
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", { children: "每題秒數" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "seg",
							children: [
								12,
								18,
								25
							].map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Seg, {
								on: settings.qSeconds === n,
								onClick: () => onChange({ qSeconds: n }),
								children: [n, " 秒"]
							}, n))
						})] })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", { children: "比賽時間" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "seg",
							children: [
								90,
								120,
								180
							].map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Seg, {
								on: settings.matchSeconds === n,
								onClick: () => onChange({ matchSeconds: n }),
								children: [n, " 秒"]
							}, n))
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", { children: copy.hint }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "seg",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Seg, {
								on: settings.hints,
								onClick: () => onChange({ hints: true }),
								children: "顯示"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Seg, {
								on: !settings.hints,
								onClick: () => onChange({ hints: false }),
								children: "隱藏"
							})]
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "names",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "name name-blue",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "左 · 藍隊" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: settings.nameL,
								maxLength: 8,
								autoComplete: "off",
								onChange: (e) => onChange({ nameL: e.target.value })
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "name name-orange",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "右 · 橙隊" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: settings.nameR,
								maxLength: 8,
								autoComplete: "off",
								onChange: (e) => onChange({ nameR: e.target.value })
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "rules",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, {}), " 答對 +10，連擊再加少許；答錯 −5，分數不會低於 0。"] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Timer, {}), " 只有你對，或雙方都對但你更快，繩結才會過來。拉到盡頭即勝。"] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, {}), " 選項順序兩邊不同。鎖定後面板會蓋住，避免隔場偷看。"] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "btn btn-start",
						onClick: onStart,
						children: "開始 3、2、1"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "keys-note",
						children: "鍵盤：藍隊 Q W A S　·　橙隊 I O K L　·　空白鍵暫停。白板請橫向全螢幕。"
					})
				]
			})
		]
	});
}
function Seg({ on, onClick, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		className: on ? "is-on" : "",
		"aria-pressed": on,
		onClick,
		children
	});
}
function LawHint({ rule, className }) {
	const [formula, gloss] = rule.split("　");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "law-formula",
			children: formula
		}), gloss ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "law-gloss",
			children: gloss
		}) : null]
	});
}
function Pips({ streak, tone }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: `pips is-${tone}`,
		"aria-label": `連擊 ${streak}`,
		children: Array.from({ length: 5 }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: i < streak ? "is-on" : "" }, i))
	});
}
function Play$1({ state, leftName, rightName, onPick }) {
	const syncLike = state.phase === "sync" || state.phase === "reveal" || state.phase === "pause" && state.pausedFrom !== "race";
	const q = syncLike ? state.reveal?.q ?? state.sync?.q ?? null : null;
	const n = state.roundIndex + 1;
	const total = state.settings.play === "sync" ? state.settings.rounds : null;
	const leftQ = currentQuestion(state, "L");
	const rightQ = currentQuestion(state, "R");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: `stage ${state.settings.play === "race" && !syncLike ? "is-race" : "is-sync"}`,
		children: [
			state.reveal && q ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "ticket",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "ticket-meta",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: total ? `第 ${n}／${total} 題` : "同一題" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: q.label })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "stem",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MathExpr, { text: q.stem })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "explain",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: q.explain }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "explain-scores",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: state.reveal.reasonL === "ok" ? "is-ok" : "is-bad",
								children: [
									leftName,
									" ",
									pointText(state.reveal.reasonL, state.reveal.appliedL),
									state.reveal.speed === "L" ? " · 搶答" : ""
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: state.reveal.reasonR === "ok" ? "is-ok" : "is-bad",
								children: [
									rightName,
									" ",
									pointText(state.reveal.reasonR, state.reveal.appliedR),
									state.reveal.speed === "R" ? " · 搶答" : ""
								]
							})]
						})]
					})
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rope, {
				advantage: state.advantage,
				yank: state.yank,
				yankId: state.yankId,
				nameL: leftName,
				nameR: rightName
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "boards",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Team, {
					tone: "blue",
					name: leftName,
					player: state.playerL,
					caps: LEFT_CAPS,
					hint: "Q W · A S",
					choices: state.reveal?.choicesL ?? state.sync?.choicesL ?? state.raceL?.choices ?? [],
					answer: q?.answer ?? leftQ?.answer ?? "",
					stem: leftQ ? {
						stem: leftQ.stem,
						label: leftQ.label,
						law: leftQ.law
					} : null,
					tag: total ? `第 ${n}／${total} 題` : state.raceL ? `第 ${state.raceL.index + 1} 題` : "",
					picked: state.reveal ? state.reveal.pickL : null,
					revealed: Boolean(state.reveal),
					locked: Boolean(state.sync?.lockL) || Boolean(state.reveal) || Boolean(state.raceL?.holdUntil),
					feedback: state.phase === "race" || state.pausedFrom === "race" ? state.raceL?.feedback ?? null : null,
					exhausted: Boolean(state.raceL?.exhausted) && state.settings.play === "race" && !state.reveal,
					status: teamStatus(state, "L"),
					onPick: (index) => onPick("L", index),
					showLaw: state.settings.hints
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Team, {
					tone: "orange",
					name: rightName,
					player: state.playerR,
					caps: RIGHT_CAPS,
					hint: "I O · K L",
					choices: state.reveal?.choicesR ?? state.sync?.choicesR ?? state.raceR?.choices ?? [],
					answer: q?.answer ?? rightQ?.answer ?? "",
					stem: rightQ ? {
						stem: rightQ.stem,
						label: rightQ.label,
						law: rightQ.law
					} : null,
					tag: total ? `第 ${n}／${total} 題` : state.raceR ? `第 ${state.raceR.index + 1} 題` : "",
					picked: state.reveal ? state.reveal.pickR : null,
					revealed: Boolean(state.reveal),
					locked: Boolean(state.sync?.lockR) || Boolean(state.reveal) || Boolean(state.raceR?.holdUntil),
					feedback: state.phase === "race" || state.pausedFrom === "race" ? state.raceR?.feedback ?? null : null,
					exhausted: Boolean(state.raceR?.exhausted) && state.settings.play === "race" && !state.reveal,
					status: teamStatus(state, "R"),
					onPick: (index) => onPick("R", index),
					showLaw: state.settings.hints
				})]
			})
		]
	});
}
function teamStatus(state, side) {
	if (state.phase === "reveal" && state.reveal) return pointText(side === "L" ? state.reveal.reasonL : state.reveal.reasonR, side === "L" ? state.reveal.appliedL : state.reveal.appliedR);
	const race = side === "L" ? state.raceL : state.raceR;
	if ((state.phase === "race" || state.pausedFrom === "race") && race?.feedback) return race.feedback.ok ? `答對 +${race.feedback.applied}` : "答錯";
	if (side === "L" ? state.sync?.lockL : state.sync?.lockR) return "已鎖定";
	if (race?.exhausted) return "題目已完";
	return "作答中";
}
function Team({ tone, name, player, caps, hint, choices, answer, stem, tag, picked, revealed, locked, feedback, exhausted, status, showLaw, onPick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: `team is-${tone}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "team-head",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "team-name",
						children: name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "team-status",
						children: status
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "score",
						children: player.score
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pips, {
						streak: player.streak,
						tone
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "keyhint",
						children: hint
					})
				]
			}),
			stem ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mini-stem",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "q-kicker",
						children: showLaw ? stem.label : tag
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MathExpr, { text: stem.stem }),
					showLaw ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LawHint, {
						rule: LAWS[stem.law].rule,
						className: "law-hint"
					}) : null
				]
			}) : null,
			exhausted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "result-card",
				children: "題目已答完，等這局結束。"
			}) : feedback ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `result-card ${feedback.ok ? "is-ok" : "is-bad"}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: feedback.ok ? "答對" : "答錯" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: feedback.applied > 0 ? `+${feedback.applied}` : feedback.applied < 0 ? String(feedback.applied) : "0 分見底" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: showLaw ? feedback.title : "下一題即將出現" })
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `choices ${locked && !revealed ? "is-locked" : ""}`,
				children: [choices.map((choice, index) => {
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: `choice ${revealed && choice === answer ? "is-correct" : ""} ${revealed && picked === index && choice !== answer ? "is-wrong" : ""}`,
						onClick: () => onPick(index),
						tabIndex: locked ? -1 : 0,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "keycap",
							children: caps[index]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MathExpr, { text: choice })]
					}, `${choice}-${index}`);
				}), locked && !revealed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "veil",
					children: "已鎖定"
				}) : null]
			})
		]
	});
}
function End({ state, onAgain, onSetup }) {
	const result = outcome(state);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "end",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "end-card",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "kicker",
					children: result.detail
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: result.side === "L" ? "win-blue" : result.side === "R" ? "win-orange" : "",
					children: result.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rope, {
					advantage: state.advantage,
					yank: null,
					yankId: 0,
					nameL: result.left,
					nameR: result.right
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "stat-grid",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "stat is-blue",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: result.left }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "score",
								children: state.playerL.score
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: summary(state.playerL) })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "stat is-orange",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: result.right }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "score",
								children: state.playerR.score
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: summary(state.playerR) })
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "review-title",
					children: "錯題重溫"
				}),
				state.review.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "empty-review",
					children: "這局沒有錯題，也沒有逾時。"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "review",
					children: state.review.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "review-meta",
							children: [
								"第 ",
								item.n,
								" 題 · ",
								item.label
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "review-stem",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MathExpr, { text: item.stem })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "review-picks",
							children: [
								item.L ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: item.L.reason === "ok" ? "is-ok" : "is-bad",
									children: [
										result.left,
										"：",
										chosenText(item.L)
									]
								}) : null,
								item.R ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: item.R.reason === "ok" ? "is-ok" : "is-bad",
									children: [
										result.right,
										"：",
										chosenText(item.R)
									]
								}) : null,
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["正解 ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MathExpr, { text: item.answer })] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "review-why",
							children: item.explain
						})
					] }, `${item.n}-${item.stem}-${index}`))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "row-actions",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "btn btn-blue",
						onClick: onAgain,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {}), " 再來一局"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "btn btn-ghost",
						onClick: onSetup,
						children: "返回設定"
					})]
				})
			]
		})
	});
}
var SplitComponent = Game;
//#endregion
export { SplitComponent as component };
