import { useEffect, useRef } from "react";
import type { Yank } from "@/lib/index-duel/machine";

export function Rope({
  advantage,
  yank,
  yankId,
  nameL,
  nameR,
}: {
  advantage: number;
  yank: Yank;
  yankId: number;
  nameL: string;
  nameR: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    const play = video.play();
    if (play) play.catch(() => {});
  }, []);

  const lead = Math.max(-100, Math.min(100, advantage)) / 100;

  return (
    <div className="rope-wrap" data-lead={advantage} data-yank={yank ?? ""} data-yank-id={yankId}>
      <div className="rope-side is-blue">
        <span className="crest">藍</span>
        <span className="rope-name">{nameL}</span>
      </div>
      <div className="rope-film">
        <span className="finish is-blue">終點</span>
        <span className="finish is-orange">終點</span>
        <video
          ref={videoRef}
          src="/tug/pull.webm"
          autoPlay
          muted
          loop
          playsInline
          style={{ transform: `translateX(${(-lead * 36).toFixed(2)}%)` }}
        />
      </div>
      <div className="rope-side is-orange">
        <span className="rope-name">{nameR}</span>
        <span className="crest">橙</span>
      </div>
    </div>
  );
}