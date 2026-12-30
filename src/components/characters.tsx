"use client";
import { useEffect, useRef, useState } from "react";

export type GuardMood = "idle" | "checking" | "welcome" | "stop";
export type OwlMood = "calm" | "curious" | "alert";

/** Returns a small eye offset that follows the pointer. */
function useGaze(max = 3) {
  const ref = useRef<SVGSVGElement>(null);
  const [gaze, setGaze] = useState({ x: 0, y: 0 });
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = (e: PointerEvent) => {
      const box = ref.current?.getBoundingClientRect();
      if (!box) return;
      const dx = e.clientX - (box.left + box.width / 2);
      const dy = e.clientY - (box.top + box.height / 3);
      const d = Math.hypot(dx, dy) || 1;
      const k = Math.min(1, d / 200) * max;
      setGaze({ x: (dx / d) * k, y: (dy / d) * k });
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [max]);
  return { ref, gaze };
}

const SKIN = "#8a5536";
const SKIN_DEEP = "#6e4129";
const HAIR = "#231a17";

/** Mr. Bello, the gate officer. */
export function Guard({ mood = "idle", className = "" }: { mood?: GuardMood; className?: string }) {
  const { ref, gaze } = useGaze();
  const mouth = {
    idle: "M108 122q12 7 24 0",
    checking: "M112 124h16",
    welcome: "M104 119q16 18 32 0",
    stop: "M109 127q11-7 22 0",
  }[mood];
  return (
    <svg ref={ref} viewBox="0 0 240 300" className={className} role="img" aria-label={`Gate officer, ${mood}`}>
      <ellipse cx="120" cy="290" rx="78" ry="7" fill="#1d2b28" opacity=".12" />
      <g className="ch-breathe">
        {/* legs */}
        <path d="M90 232h26l-2 54H92zM124 232h26l-2 54h-22z" fill="var(--art-navy)" />
        <path d="M84 282h32v10H84zM124 282h32v10h-32z" fill="var(--art-black)" />
        {/* body */}
        <path d="M66 178c4-24 24-34 54-34s50 10 54 34l6 60H60z" fill="var(--art-slate)" />
        <path d="M104 144l16 20 16-20z" fill="#e8eef1" />
        <path d="M115 158h10l4 44-9 10-9-10z" fill="var(--art-green)" />
        <path d="M60 224h120v14H60z" fill="var(--art-navy)" />
        <path d="M140 176l13-4 13 4v10c0 8-6 13-13 16-7-3-13-8-13-16z" fill="#d8b96a" />
        {/* arms */}
        <path d="M70 168c-18 12-22 44-18 68l16-2c0-20 4-34 14-44z" fill="var(--art-slate)" />
        <circle cx="60" cy="240" r="10" fill={SKIN} />
        {mood === "stop" ? (
          <g>
            <path d="M170 170c18 4 30 0 36-22l-14-6c-4 12-12 16-28 12z" fill="var(--art-slate)" />
            <rect x="189" y="112" width="24" height="34" rx="10" fill={SKIN} />
          </g>
        ) : (
          <g className={mood === "welcome" ? "ch-wave" : undefined}>
            <path d="M170 168c18 12 22 44 18 68l-16-2c0-20-4-34-14-44z" fill="var(--art-slate)" />
            <circle cx="180" cy="240" r="10" fill={SKIN} />
          </g>
        )}
        {/* head */}
        <g className={mood === "welcome" ? "ch-nod" : undefined}>
          <path d="M108 128h24v22q-12 9-24 0z" fill={SKIN_DEEP} />
          <circle cx="80" cy="96" r="8" fill={SKIN} />
          <circle cx="160" cy="96" r="8" fill={SKIN} />
          <rect x="82" y="58" width="76" height="82" rx="34" fill={SKIN} />
          <path d="M82 92V76h76v16l-8-12H90z" fill={HAIR} />
          {/* cap */}
          <path d="M80 70c0-26 18-36 40-36s40 10 40 36z" fill="var(--art-navy)" />
          <path d="M76 68h88v10H76z" fill="var(--art-black)" />
          <path d="M112 46h16v8q-3 8-8 10-5-2-8-10z" fill="#d8b96a" />
          {/* face */}
          <g stroke={HAIR} strokeWidth="3.5" strokeLinecap="round">
            <path d={mood === "checking" ? "M95 85l18 3" : "M95 87h18"} />
            <path d={mood === "checking" ? "M127 84l18-3" : "M127 87h18"} />
          </g>
          {[104, 136].map((x) => (
            <g key={x} className="ch-blink">
              <ellipse cx={x} cy="99" rx="8" ry="7" fill="#fff" />
              <circle cx={x + gaze.x} cy={99 + gaze.y} r="3.8" fill={HAIR} />
            </g>
          ))}
          <path d="M119 102q-3 10 3 11" stroke={SKIN_DEEP} strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d={mouth} stroke={HAIR} strokeWidth="3.5" fill="none" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}

type StudentProps = { x: number; top: string; skin: string; hair: "puffs" | "crop" | "wrap"; delay: number; wave?: boolean };

function Student({ x, top, skin, hair, delay, wave }: StudentProps) {
  return (
    <g transform={`translate(${x} 0)`}>
      <g className="ch-breathe" style={{ animationDelay: `${delay}s` }}>
        <path d="M24 150h18l-2 46H27zM50 150h18l-3 46H52z" fill="var(--art-navy)" />
        <path d="M22 193h20v8H22zM50 193h20v8H50z" fill="var(--art-black)" />
        <path d="M16 104c2-18 14-26 30-26s28 8 30 26l3 52H13z" fill={top} />
        <path d="M18 96c-12 10-15 30-12 48l11-1c0-14 3-24 9-31z" fill={top} />
        <circle cx="11" cy="148" r="7" fill={skin} />
        {wave ? (
          <g className="ch-wave">
            <path d="M70 98c14 0 22-12 24-32l-11-2c-2 13-8 20-18 21z" fill={top} />
            <circle cx="89" cy="60" r="8" fill={skin} />
          </g>
        ) : (
          <g>
            <path d="M74 96c12 10 15 30 12 48l-11-1c0-14-3-24-9-31z" fill={top} />
            <circle cx="81" cy="148" r="7" fill={skin} />
          </g>
        )}
        {hair === "puffs" && (<g fill={HAIR}><circle cx="24" cy="32" r="13" /><circle cx="68" cy="32" r="13" /></g>)}
        <rect x="23" y="28" width="46" height="52" rx="21" fill={skin} />
        {hair === "crop" && <path d="M22 50c-2-20 10-28 24-28s26 8 24 28c-6-10-14-13-24-13s-18 3-24 13z" fill={HAIR} />}
        {hair === "puffs" && <path d="M23 50c0-17 10-25 23-25s23 8 23 25c-8-9-38-9-46 0z" fill={HAIR} />}
        {hair === "wrap" && (<g fill="#d8b96a"><path d="M20 52c-4-24 10-36 26-36s30 12 26 36c-8-12-44-12-52 0z" /><ellipse cx="60" cy="17" rx="13" ry="9" /></g>)}
        {[37, 55].map((cx) => <circle key={cx} className="ch-blink" style={{ animationDelay: `${delay}s` }} cx={cx} cy="54" r="3.2" fill={HAIR} />)}
        <path d="M38 67q8 7 16 0" stroke={HAIR} strokeWidth="2.8" fill="none" strokeLinecap="round" />
      </g>
    </g>
  );
}

export function Students({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 210" className={className} role="img" aria-label="Three students, one waving">
      <ellipse cx="150" cy="202" rx="140" ry="6" fill="#1d2b28" opacity=".1" />
      <Student x={8} top="var(--art-slate)" skin="#9a6340" hair="puffs" delay={0} />
      <Student x={104} top="var(--art-green)" skin="#6e4129" hair="crop" delay={1.1} />
      <Student x={200} top="var(--art-plum)" skin="#8a5536" hair="wrap" delay={2} wave />
    </svg>
  );
}

/** Pip, the owl that shows how confident the portal is that it is still you. */
export function Owl({ mood = "calm", className = "size-18" }: { mood?: OwlMood; className?: string }) {
  const { ref, gaze } = useGaze(2.5);
  const lid = mood === "calm" ? 8 : 0;
  const body = `var(--owl-${mood})`;
  return (
    <svg ref={ref} viewBox="0 0 100 100" role="img" aria-label={`Pip the owl, ${mood}`} className={`shrink-0 ${className}`}>
      <g className="ch-breathe">
        <g className="ch-tilt" style={{ transform: mood === "curious" ? "rotate(-11deg)" : "none" }}>
          <path d={mood === "alert" ? "M20 34L14 4l24 18zM80 34l6-30-24 18z" : "M20 36l-2-22 20 10zM80 36l2-22-20 10z"} fill={body} />
          <ellipse cx="50" cy="56" rx="36" ry="38" fill={body} />
          <ellipse cx="50" cy="72" rx="21" ry="20" fill="#e2ede7" />
          {[34, 66].map((x) => (
            <g key={x}>
              <circle cx={x} cy="44" r="15" fill="#fff" />
              <g className="ch-blink">
                <circle cx={x + gaze.x} cy={45 + gaze.y} r={mood === "alert" ? 8 : 6} fill="#1d2b28" />
                <circle cx={x + gaze.x + 2} cy={43 + gaze.y} r="2" fill="#fff" />
              </g>
              <path d={`M${x - 15} 44a15 15 0 0 1 30 0v${lid - 8}H${x - 15}z`} fill={body} opacity={mood === "calm" ? 1 : 0} />
            </g>
          ))}
          <path d="M44 55h12l-6 11z" fill="#d8b96a" />
        </g>
      </g>
      <path d="M38 94h8m8 0h8" stroke="#d8b96a" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export function Gate({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 520 320" className={className} aria-hidden="true" preserveAspectRatio="xMidYMax meet">
      <path d="M0 300h520v20H0z" fill="var(--art-ground)" />
      <g fill="var(--art-pillar)"><rect x="40" y="110" width="46" height="190" /><rect x="434" y="110" width="46" height="190" /><path d="M32 96h62v16H32zM426 96h62v16h-62z" /></g>
      <path d="M63 100Q260-10 457 100" fill="none" stroke="var(--art-pillar)" strokeWidth="14" />
      <g stroke="var(--art-bar)" strokeWidth="5">
        {[104, 130, 156, 182, 338, 364, 390, 416].map((x) => <path key={x} d={`M${x} 190v110`} />)}
        <path d="M86 204h112M322 204h112" />
      </g>
      <path d="M457 96V52" stroke="var(--art-green)" strokeWidth="4" />
      <path className="ch-flag" d="M459 52h34l-8 10 8 10h-34z" fill="var(--art-green)" />
    </svg>
  );
}
