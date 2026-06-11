"use client";

import React, { useEffect, useRef } from "react";

/* ─── Train geometry constants ─────────────────────────────────────── */
const LX = 30, LW = 228, LY = 16, LH = 56;
const C1X = LX + LW + 20, C1W = 272;
const C2X = C1X + C1W + 20, C2W = 272;
const TW = C2X + C2W + 20;
const GAP = 220;

/* ─── Wheel sub-component ──────────────────────────────────────────── */
function Wheel({ cx, cy, R, spokes, dur }: {
  cx: number; cy: number; R: number; spokes: number; dur: number;
}) {
  const ri = R * 0.56, rc = R * 0.19;
  return (
    <g>
      <circle cx={cx} cy={cy} r={R} fill="url(#wg)" />
      <circle cx={cx} cy={cy} r={R - 0.7} fill="none" stroke="#999" strokeWidth={1} />
      <circle cx={cx} cy={cy} r={ri} fill="#d0d0d0" />
      {Array.from({ length: spokes }, (_, i) => {
        const a = (i * (360 / spokes) * Math.PI) / 180;
        return (
          <line key={i} x1={cx} y1={cy}
            x2={+(cx + ri * Math.cos(a)).toFixed(2)}
            y2={+(cy + ri * Math.sin(a)).toFixed(2)}
            stroke="#aaa" strokeWidth={1.3}
            style={{ transformOrigin: `${cx}px ${cy}px`, animation: `spin-wheel ${dur}s linear infinite` }}
          />
        );
      })}
      <circle cx={cx} cy={cy} r={rc} fill="#888" />
      <circle cx={cx} cy={cy} r={+(rc * 0.45).toFixed(1)} fill="#555" />
    </g>
  );
}

/* ─── Camera on roof ───────────────────────────────────────────────── */
function RoofCamera({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x} y={y} width={16} height={9} rx={2} fill="#e0e8f0" stroke="#b0c0d0" strokeWidth={0.7} />
      <circle cx={x + 8} cy={y + 4.5} r={3.5} fill="#d0d8e0" stroke="#a0b0c0" strokeWidth={0.7} />
      <circle cx={x + 8} cy={y + 4.5} r={1.8} fill="#b0b8c0" />
      <circle cx={x + 8} cy={y + 4.5} r={0.75} fill="#0066ff" opacity={0.8} />
      <circle cx={x - 2} cy={y} r={1} fill="#ff4400" opacity={0.65}
        style={{ animation: "blink-light 2.2s ease-in-out infinite" }} />
      <rect x={x + 6} y={y + 9} width={4} height={4} rx={1} fill="#e0e8f0" />
    </g>
  );
}

/* ─── LED board SVG frame ──────────────────────────────────────────── */
function LEDBoardFrame({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={2} fill="#1a1a1a" stroke="#333" strokeWidth={1.2} />
      <rect x={x + 1} y={y + 1} width={w - 2} height={h / 2 - 0.5} rx={1} fill="#0d0d0d" />
      <rect x={x + 1} y={y + h / 2} width={w - 2} height={h / 2 - 1} rx={1} fill="#0a0a0a" />
      <line x1={x + 1} y1={y + h / 2} x2={x + w - 1} y2={y + h / 2} stroke="#2a2a2a" strokeWidth={0.5} />
    </g>
  );
}

/* ─── Coach SVG ────────────────────────────────────────────────────── */
function Coach({ x, w }: { x: number; w: number }) {
  const wins = [x + 140, x + 176, x + 212];
  return (
    <g>
      <rect x={x} y={LY + LH} width={w + 2} height={16} rx={2} fill="#e0e4e8" />
      <rect x={x} y={LY} width={w} height={LH} rx={5} fill="url(#wb)" />
      <rect x={x} y={LY - 14} width={w} height={18} rx={4} fill="#d0dce8" />
      <rect x={x} y={LY + 40} width={w} height={5} rx={1} fill="url(#gd)" opacity={0.88} />
      <rect x={x} y={LY + 36} width={w} height={1.5} rx={0.5} fill="#c8a030" opacity={0.28} />

      <LEDBoardFrame x={x + 8} y={LY + 6} w={122} h={26} />

      {wins.map((wx) => (
        <g key={wx}>
          <rect x={wx} y={LY + 7} width={34} height={22} rx={3} fill="url(#lg)" stroke="#8aaccc" strokeWidth={0.5} opacity={0.8} />
          <line x1={wx + 3} y1={LY + 9} x2={wx + 7} y2={LY + 27} stroke="#666" strokeWidth={0.7} opacity={0.2} />
        </g>
      ))}

      <rect x={x + w - 12} y={LY + 5} width={8} height={LH - 8} rx={1} fill="#d0d8e0" stroke="#c8a030" strokeWidth={0.5} />
      <RoofCamera x={x + w - 30} y={LY - 22} />

      {([x+42, x+112, x+182, x+242] as number[]).map((cx) => (
        <Wheel key={cx} cx={cx} cy={78} R={9} spokes={4} dur={0.5} />
      ))}
      <rect x={x + 4} y={64} width={16} height={5} rx={1.5} fill="#d0d8e0" />
    </g>
  );
}

/* ─── Full train SVG ───────────────────────────────────────────────── */
function TrainSVG() {
  const sideWins = [LX + 8, LX + 42, LX + 78, LX + 112] as number[];
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${TW} 92`}
      width={TW} height={92}
      aria-hidden="true"
      style={{ display: "block", flexShrink: 0, overflow: "visible" }}
    >
      <defs>
        <linearGradient id="lb" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#c0d4e8" /><stop offset="45%" stopColor="#a8c0d8" /><stop offset="100%" stopColor="#90a8c0" />
        </linearGradient>
        <linearGradient id="lt" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#b8cce0" /><stop offset="100%" stopColor="#98b0c8" />
        </linearGradient>
        <linearGradient id="wb" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#c8d8e8" /><stop offset="55%" stopColor="#b0c4d8" /><stop offset="100%" stopColor="#98b0c8" />
        </linearGradient>
        <linearGradient id="gd" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%"   stopColor="#c8a030" /><stop offset="35%" stopColor="#e8c860" /><stop offset="65%" stopColor="#f8e080" /><stop offset="100%" stopColor="#c8a030" />
        </linearGradient>
        <linearGradient id="wg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%"   stopColor="#c0c0c0" /><stop offset="100%" stopColor="#888888" />
        </linearGradient>
        <linearGradient id="gl" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#c8e8f8" stopOpacity={0.88} /><stop offset="100%" stopColor="#88b8d8" stopOpacity={0.62} />
        </linearGradient>
        <linearGradient id="lg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#fff0c8" stopOpacity={0.95} /><stop offset="100%" stopColor="#f0c860" stopOpacity={0.75} />
        </linearGradient>
        <radialGradient id="hb" cx="0%" cy="50%" r="100%">
          <stop offset="0%"   stopColor="#fff8e0" stopOpacity={0.92} />
          <stop offset="38%"  stopColor="#ffd870" stopOpacity={0.38} />
          <stop offset="100%" stopColor="#ffaa00" stopOpacity={0} />
        </radialGradient>
        <radialGradient id="gg" cx="50%" cy="0%" r="100%">
          <stop offset="0%"   stopColor="#e8c060" stopOpacity={0.25} />
          <stop offset="100%" stopColor="#e8c060" stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* Sleepers */}
      {Array.from({ length: Math.ceil(TW / 18) }, (_, i) => (
        <rect key={i} x={i * 18} y={78} width={9} height={7} rx={1} fill="#d0d8e0" />
      ))}
      <rect x={0} y={82} width={TW} height={3} rx={1} fill="#b8c4d0" />
      <rect x={0} y={85} width={TW} height={2} rx={1} fill="#c8d4e0" />

      {/* Headlight glow */}
      <ellipse cx={LX + 8} cy={76} rx={85} ry={7} fill="url(#gg)"
        style={{ animation: "lamp-pulse 2.8s ease-in-out infinite" }} />
      <polygon
        points={`${LX - 32},${LY + 28} ${LX},${LY + 28} ${LX},${LY + LH} ${LX - 16},${LY + LH}`}
        fill="url(#hb)" opacity={0.72} />

      {/* Loco body */}
      <rect x={LX} y={LY + LH} width={LW + 2} height={16} rx={2} fill="#e0e4e8" />
      <rect x={LX} y={LY} width={LW} height={LH} rx={5} fill="url(#lb)" />
      <path d={`M${LX} ${LY} Q${LX-14} ${LY} ${LX-18} ${LY+24} Q${LX-20} ${LY+42} ${LX-10} ${LY+LH} L${LX} ${LY+LH}Z`} fill="#d0d8e0" />
      <path d={`M${LX-15} ${LY+26} Q${LX-17} ${LY+40} ${LX-9} ${LY+52}`} stroke="#c8a030" strokeWidth={1.8} fill="none" opacity={0.65} />
      <rect x={LX + 128} y={LY - 16} width={LW - 128} height={22} rx={4} fill="url(#lt)" />
      <rect x={LX} y={LY + 40} width={LW} height={5} rx={1} fill="url(#gd)" opacity={0.95} />
      <rect x={LX} y={LY + 36} width={LW} height={1.5} rx={0.5} fill="#c8a030" opacity={0.35} />
      <rect x={LX} y={LY + 46} width={LW} height={1} rx={0.5} fill="#a08020" opacity={0.4} />

      {/* LED board frame on loco */}
      <LEDBoardFrame x={LX + 8} y={LY + 6} w={112} h={26} />

      {/* Camera on loco */}
      <rect x={LX + 152} y={LY - 28} width={18} height={10} rx={2} fill="#e0e8f0" stroke="#b0c0d0" strokeWidth={0.8} />
      <circle cx={LX + 160} cy={LY - 23} r={4} fill="#d0d8e0" stroke="#a0b0c0" strokeWidth={0.8} />
      <circle cx={LX + 160} cy={LY - 23} r={2.2} fill="#b0b8c0" stroke="#90a0b0" strokeWidth={0.5} />
      <circle cx={LX + 160} cy={LY - 23} r={0.9} fill="#0066ff" opacity={0.85} />
      <rect x={LX + 168} y={LY - 26} width={6} height={4} rx={1} fill="#d0d8e0" />
      <rect x={LX + 158} y={LY - 18} width={4} height={4} rx={1} fill="#e0e8f0" />
      {[LX + 150, LX + 170].map((ix) => (
        <circle key={ix} cx={ix} cy={LY - 27} r={1.2} fill="#ff4400" opacity={0.7}
          style={{ animation: "blink-light 1.8s ease-in-out infinite" }} />
      ))}

      {/* Pantograph */}
      <rect x={LX+60} y={LY-30} width={7} height={20} rx={2} fill="#a0b0c0" />
      <rect x={LX+55} y={LY-34} width={65} height={5} rx={2} fill="#b0c0d0" />
      <line x1={LX+63} y1={LY-30} x2={LX+54} y2={LY-23} stroke="#90a8c0" strokeWidth={1.4} />
      <line x1={LX+54} y1={LY-23} x2={LX+98} y2={LY-23} stroke="#90a8c0" strokeWidth={1.4} />
      <line x1={LX+98} y1={LY-23} x2={LX+116} y2={LY-30} stroke="#90a8c0" strokeWidth={1.4} />

      {/* Cab windows */}
      {[LX+140, LX+176].map((wx) => (
        <g key={wx}>
          <rect x={wx} y={LY+5} width={30} height={22} rx={4} fill="url(#gl)" stroke="#c8a030" strokeWidth={0.9} />
          <line x1={wx+3} y1={LY+7} x2={wx+7} y2={LY+25} stroke="#555" strokeWidth={0.9} opacity={0.26} />
        </g>
      ))}

      {/* Side windows */}
      {sideWins.map((wx) => (
        <g key={wx}>
          <rect x={wx} y={LY+8} width={26} height={16} rx={3} fill="url(#lg)" stroke="#8aaccc" strokeWidth={0.5} opacity={0.8} />
          <line x1={wx+3} y1={LY+10} x2={wx+6} y2={LY+22} stroke="#666" strokeWidth={0.7} opacity={0.22} />
        </g>
      ))}

      {/* Headlight */}
      <circle cx={LX-24} cy={44} r={14} fill="#fff8e0" opacity={0.1} />
      <circle cx={LX-24} cy={44} r={7}  fill="#fff8e0" opacity={0.62} />
      <circle cx={LX-24} cy={44} r={4}  fill="#ffffff" />
      <circle cx={LX-24} cy={44} r={2}  fill="#fff0c0" />
      <rect x={LX-14} y={56} width={10} height={18} rx={2} fill="#d0d8e0" stroke="#b0c0d0" strokeWidth={0.7} />

      {/* Loco wheels + coupling rod */}
      {([LX+42, LX+86, LX+134, LX+182] as number[]).map((cx, i) => (
        <Wheel key={cx} cx={cx} cy={78} R={i < 2 ? 10 : 9} spokes={6} dur={i < 2 ? 0.46 : 0.48} />
      ))}
      <rect x={LX+36} y={75} width={106} height={3.5} rx={1.5} fill="#aaa" />
      <rect x={LX+LW+4} y={64} width={16} height={5} rx={1.5} fill="#d0d8e0" />

      <Coach x={C1X} w={C1W} />
      <Coach x={C2X} w={C2W} />
      <rect x={C2X+C2W-2} y={56} width={10} height={18} rx={2} fill="#d0d8e0" stroke="#b0c0d0" strokeWidth={0.7} />
    </svg>
  );
}

/* ─── City silhouette layer (light theme) ──────────────────────────── */
function CityLayer({ width }: { width: number }) {
  type Blk = [number, number, boolean];
  const blocks: Array<{ x: number; b: Blk[] }> = [
    { x: 30,   b: [[24,52,true],[18,40,true],[32,68,true],[20,46,true],[28,58,true],[40,76,true],[22,48,true]] },
    { x: 540,  b: [[30,60,true],[16,36,false],[26,54,true],[38,78,true],[20,42,true],[28,56,true]] },
    { x: 1080, b: [[22,48,true],[34,64,true],[42,82,true],[26,56,true],[18,34,false],[32,60,true]] },
    { x: 1580, b: [[36,70,true],[20,44,true],[28,56,true],[16,34,true],[34,64,true],[24,50,true]] },
    { x: 2060, b: [[26,52,true],[38,72,true],[18,40,true],[30,60,true],[22,46,true]] },
  ];
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${width} 90`}
      width={width} height={90} style={{ display: "block", flexShrink: 0 }} aria-hidden="true">
      {blocks.map(({ x, b }, bi) => {
        let cx = x;
        return b.map(([w, h, lit], i) => {
          const el = (
            <g key={`${bi}-${i}`}>
              <rect x={cx} y={90 - h} width={w} height={h} fill="#d8e0e8" />
              <rect x={cx} y={90 - h} width={w} height={2.5} fill="#b8c8d8" opacity={0.7} />
              {lit && Array.from({ length: Math.floor(h / 8) }, (_, r) =>
                Array.from({ length: Math.floor(w / 5) }, (_, c) => {
                  const on = Math.sin((bi * 7 + i * 4 + r * 3 + c) * 1.618) > 0.08;
                  if (!on) return null;
                  const op = (0.22 + Math.abs(Math.sin((r + c + bi) * 2.2)) * 0.18).toFixed(2);
                  return <rect key={`${r}-${c}`} x={cx + c * 5 + 1} y={90 - h + 4 + r * 8} width={3} height={4} fill="#e8a030" opacity={+op} />;
                })
              )}
              {(bi + i) % 5 === 0 && h > 50 && (
                <g>
                  <rect x={cx + w - 6} y={90 - h + 6} width={5} height={3} rx={1} fill="#c8d8e8" />
                  <circle cx={cx + w - 8} cy={90 - h + 7.5} r={2} fill="#d0dce8" stroke="#a0b8d0" strokeWidth={0.6} />
                  <circle cx={cx + w - 8} cy={90 - h + 7.5} r={0.8} fill="#0066ff" opacity={0.7} />
                </g>
              )}
            </g>
          );
          cx += w + 2;
          return el;
        });
      })}
      {/* Trees */}
      {[360, 850, 1400, 1950].flatMap((tx, ti) =>
        Array.from({ length: 10 }, (_, i) => {
          const x = tx + i * 20 + (((ti * 5 + i) * 7919) % 7);
          const h = 16 + ((ti * 3 + i * 7) % 12);
          return (
            <g key={`t${ti}-${i}`}>
              <rect x={x} y={90 - h} width={3} height={h} fill="#a0c0a0" opacity={0.85} />
              <ellipse cx={x + 1.5} cy={90 - h} rx={6} ry={4 + (ti + i) % 3} fill="#90b890" opacity={0.9} />
            </g>
          );
        })
      )}
    </svg>
  );
}

/* ─── Sky / Cloud layer (light theme) ─────────────────────────────── */
function SkyLayer({ width }: { width: number }) {
  // Soft clouds and light sky
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${width} 90`}
      width={width} height={90} style={{ display: "block", flexShrink: 0 }} aria-hidden="true">
      <rect width={width} height={90} fill="#e8f0f8" />
      {/* Soft clouds */}
      {[150, 450, 900, 1350, 1800, 2250, 2700].map((cx, idx) => (
        <g key={idx} opacity={0.6}>
          <circle cx={cx} cy={20 + idx * 3 % 15} r={18} fill="#ffffff" opacity={0.7} />
          <circle cx={cx + 15} cy={18 + idx * 2 % 12} r={22} fill="#ffffff" opacity={0.6} />
          <circle cx={cx - 12} cy={22 + idx % 10} r={16} fill="#ffffff" opacity={0.65} />
          <circle cx={cx + 5} cy={15 + idx % 8} r={14} fill="#f8fcff" opacity={0.8} />
        </g>
      ))}
      {/* Sun */}
      <circle cx={width - 200} cy={45} r={32} fill="#fff8e0" opacity={0.4} />
      <circle cx={width - 200} cy={45} r={22} fill="#ffec80" opacity={0.6} />
      <circle cx={width - 200} cy={45} r={14} fill="#ffe44d" opacity={0.8} />
    </svg>
  );
}

/* ─── LED board text data ──────────────────────────────────────────── */
const BOARDS = [
  { row1: "12301  RAJDHANI  EXP", row2: "PF 4  →  NEW DELHI", c1: "#ff3c00", c2: "#ffcc00", dur1: 7, dur2: 9 },
  { row1: "COACH  B2  |  BERTH 01-72", row2: "ON TIME  ●  22:45  ARR", c1: "#00e5ff", c2: "#00ff88", dur1: 8, dur2: 10 },
  { row1: "COACH  A1  |  AC FIRST CLASS", row2: "NEXT STOP:  KANPUR  JN", c1: "#ff3c00", c2: "#ffcc00", dur1: 7.5, dur2: 9.5 },
];

/* ─── Scrolling LED text overlay ───────────────────────────────────── */
function LEDOverlay({ trainOffset }: { trainOffset: number }) {
  const boards = [
    { left: trainOffset + LX + 8,    w: 112 },
    { left: trainOffset + C1X + 8,   w: 122 },
    { left: trainOffset + C2X + 8,   w: 122 },
  ];
  return (
    <>
      {boards.map((b, idx) => {
        const d = BOARDS[idx];
        return (
          <div key={idx} style={{ position: "absolute", left: b.left, bottom: 92 - LY - 6 - 26, width: b.w, height: 26, overflow: "hidden", borderRadius: 2 }}>
            <div style={{ height: 13, display: "flex", alignItems: "center", overflow: "hidden", padding: "0 2px" }}>
              <span style={{
                fontFamily: "monospace", fontSize: 8, fontWeight: 700, letterSpacing: ".1em",
                color: d.c1, textShadow: `0 0 5px ${d.c1}`, whiteSpace: "nowrap",
                animation: `led-scroll1 ${d.dur1}s linear infinite`,
              }}>
                {d.row1 + "   ◆   " + d.row1 + "   ◆   "}
              </span>
            </div>
            <div style={{ height: 13, display: "flex", alignItems: "center", overflow: "hidden", padding: "0 2px", borderTop: ".5px solid #2a2a2a" }}>
              <span style={{
                fontFamily: "monospace", fontSize: 8, fontWeight: 700, letterSpacing: ".08em",
                color: d.c2, textShadow: `0 0 5px ${d.c2}`, whiteSpace: "nowrap",
                animation: `led-scroll2 ${d.dur2}s linear infinite 1s`,
              }}>
                {d.row2 + "   ●   " + d.row2 + "   ●   "}
              </span>
            </div>
          </div>
        );
      })}
    </>
  );
}

/* ─── Main Component - White Background Theme ──────────────────────── */
export default function TrainMarquee() {
  const puffRef = useRef<HTMLDivElement>(null);
  const BG_W = 3200, MID_W = 2400;

  useEffect(() => {
    const el = puffRef.current;
    if (!el) return;
    const spawn = () => {
      const p = document.createElement("div");
      const sz = 6 + Math.random() * 10;
      p.style.cssText = `position:absolute;border-radius:50%;background:rgba(150,150,150,${(0.08+Math.random()*0.12).toFixed(2)});width:${sz}px;height:${sz}px;left:${1+Math.random()*14}%;bottom:${60+Math.random()*10}px;animation:puff-smoke ${(1.1+Math.random()*0.9).toFixed(1)}s ease-out forwards;pointer-events:none;z-index:4`;
      el.appendChild(p);
      setTimeout(() => p.remove(), 2000);
    };
    spawn(); spawn();
    const id = setInterval(spawn, 350);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      <style>{`
        @keyframes spin-wheel { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes train-roll { from{transform:translateX(0)} to{transform:translateX(-50%)} }
        @keyframes bg-scroll { from{transform:translateX(0)} to{transform:translateX(-50%)} }
        @keyframes city-scroll { from{transform:translateX(0)} to{transform:translateX(-50%)} }
        @keyframes puff-smoke { 0%{transform:translate(0,0) scale(0.8);opacity:0.4} 100%{transform:translate(-30px,-25px) scale(2.2);opacity:0} }
        @keyframes lamp-pulse { 0%,100%{opacity:0.15} 50%{opacity:0.28} }
        @keyframes blink-light { 0%,48%{opacity:0.9} 50%,100%{opacity:0.6} }
        @keyframes led-scroll1 { 0%{transform:translateX(100%)} 100%{transform:translateX(-100%)} }
        @keyframes led-scroll2 { 0%{transform:translateX(100%)} 100%{transform:translateX(-100%)} }
      `}</style>

      {/* White background wrapper - clean light theme */}
      <div className="w-full overflow-hidden bg-white">
        <div 
          ref={puffRef} 
          className="relative overflow-hidden border-t border-gray-200 border-b border-gray-200 bg-[#f0f4f8]"
          style={{ height: 160 }}
          aria-label="Railway product showcase"
        >
          {/* Edge fades - white gradient */}
          <div className="absolute top-0 left-0 bottom-0 w-40 z-30 pointer-events-none bg-gradient-to-r from-[#f0f4f8] via-[#f0f4f8]/80 to-transparent" />
          <div className="absolute top-0 right-0 bottom-0 w-40 z-30 pointer-events-none bg-gradient-to-l from-[#f0f4f8] via-[#f0f4f8]/80 to-transparent" />

          {/* Sky layer — clouds + sun */}
          <div className="absolute bottom-0 left-0 h-full flex items-end whitespace-nowrap animate-[bg-scroll_90s_linear_infinite]">
            <SkyLayer width={BG_W} /><SkyLayer width={BG_W} />
          </div>

          {/* Mid layer — city silhouette */}
          <div className="absolute bottom-[26px] left-0 h-[90px] flex items-end whitespace-nowrap animate-[city-scroll_38s_linear_infinite]">
            <CityLayer width={MID_W} /><CityLayer width={MID_W} />
          </div>

          {/* Static ground rail */}
          <svg className="absolute bottom-0 left-0 w-full h-[30px]" viewBox="0 0 800 30" preserveAspectRatio="none" aria-hidden="true">
            <rect x={0} y={0}  width={800} height={30} fill="#e8ecef" />
            <rect x={0} y={8}  width={800} height={3}  fill="#c8d0d8" />
            <rect x={0} y={11} width={800} height={2}  fill="#d0d8e0" />
            <rect x={0} y={20} width={800} height={3}  fill="#c8d0d8" />
            <rect x={0} y={23} width={800} height={2}  fill="#d0d8e0" />
          </svg>

          {/* Train layer */}
          <div className="absolute bottom-[28px] left-0 flex items-end whitespace-nowrap animate-[train-roll_15s_linear_infinite]">
            <TrainSVG />
            <div style={{ width: GAP, flexShrink: 0 }} />
            <TrainSVG />
            <div style={{ width: GAP, flexShrink: 0 }} />
          </div>

          {/* LED text overlays — synced to train roll */}
          <div className="absolute bottom-[28px] left-0 w-max animate-[train-roll_15s_linear_infinite] pointer-events-none z-15">
            <div style={{ position: "relative", width: TW + GAP + TW + GAP, height: 92 }}>
              <LEDOverlay trainOffset={0} />
              <LEDOverlay trainOffset={TW + GAP} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}


// "use client";

// import React, { useEffect, useRef, useState, useCallback } from "react";
// import * as THREE from "three";
// import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

// interface Building {
//   mesh: THREE.Mesh;
//   height: number;
//   width: number;
//   depth: number;
//   x: number;
//   z: number;
//   hasLight: boolean;
//   lightIntensity: number;
// }

// interface TrainPart {
//   mesh: THREE.Group;
//   xOffset: number;
//   type: "loco" | "coach";
// }

// export default function TrainMarquee3D() {
//   const containerRef = useRef<HTMLDivElement>(null);
//   const sceneRef = useRef<THREE.Scene | null>(null);
//   const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
//   const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
//   const controlsRef = useRef<OrbitControls | null>(null);
//   const buildingsRef = useRef<Building[]>([]);
//   const trainRef = useRef<THREE.Group | null>(null);
//   const trainPartsRef = useRef<TrainPart[]>([]);
//   const trainPositionRef = useRef<number>(0);
//   const lightsRef = useRef<THREE.PointLight[]>([]);
//   const smokeParticlesRef = useRef<THREE.Points | null>(null);
//   const animationFrameRef = useRef<number | null>(null);
//   const clockRef = useRef<THREE.Clock>(new THREE.Clock());

//   // Train movement direction and speed
//   const trainSpeed = 3.5;
//   const trainWidth = 35;
//   const trackLength = 120;

//   // Generate procedural buildings
//   const generateBuildings = useCallback(() => {
//     if (!sceneRef.current) return;

//     const buildings: Building[] = [];
//     const buildingColors = [0x4a6a8a, 0x5a7a9a, 0x3a5a7a, 0x6a8aaa, 0x7a9aba, 0x2a4a6a];
//     const windowColors = [0xffaa44, 0xffcc66, 0xffdd88, 0xffeeaa];

//     // Create buildings on both sides of the track
//     for (let side of [-1, 1]) {
//       for (let i = -45; i <= 45; i += 2.5 + Math.random() * 2) {
//         const height = 1.5 + Math.random() * 5;
//         const width = 0.8 + Math.random() * 1.2;
//         const depth = 0.8 + Math.random() * 1.5;
//         const x = i + (Math.random() - 0.5) * 1.2;
//         const z = side * (2.5 + Math.random() * 3.5);
        
//         const geometry = new THREE.BoxGeometry(width, height, depth);
//         const material = new THREE.MeshStandardMaterial({
//           color: buildingColors[Math.floor(Math.random() * buildingColors.length)],
//           roughness: 0.3,
//           metalness: 0.1,
//           emissive: 0x111111,
//         });
//         const building = new THREE.Mesh(geometry, material);
//         building.position.set(x, height / 2, z);
//         building.castShadow = true;
//         building.receiveShadow = true;
//         sceneRef.current.add(building);

//         // Add windows
//         const hasLights = Math.random() > 0.3;
//         const windowRows = Math.floor(height * 4);
//         const windowCols = Math.floor(width * 6);
        
//         if (windowRows > 0 && windowCols > 0) {
//           for (let r = 0; r < windowRows; r++) {
//             for (let c = 0; c < windowCols; c++) {
//               const isLit = hasLights && Math.random() > 0.4;
//               const windowGeo = new THREE.BoxGeometry(0.12, 0.18, 0.05);
//               const windowMat = new THREE.MeshStandardMaterial({
//                 color: isLit ? windowColors[Math.floor(Math.random() * windowColors.length)] : 0x1a1a2a,
//                 emissive: isLit ? 0x442200 : 0x000000,
//                 emissiveIntensity: isLit ? 0.3 + Math.random() * 0.4 : 0,
//                 roughness: 0.2,
//                 metalness: 0.8,
//               });
//               const windowMesh = new THREE.Mesh(windowGeo, windowMat);
//               const offsetX = -width/2 + 0.2 + c * (width / windowCols);
//               const offsetY = -height/2 + 0.25 + r * (height / windowRows);
//               const offsetZ = side === -1 ? depth/2 + 0.03 : -depth/2 - 0.03;
//               windowMesh.position.set(offsetX, offsetY, offsetZ);
//               building.add(windowMesh);
//             }
//           }
//         }

//         // Add roof detail
//         const roofGeo = new THREE.BoxGeometry(width + 0.1, 0.08, depth + 0.1);
//         const roofMat = new THREE.MeshStandardMaterial({ color: 0x8a6a4a, roughness: 0.6 });
//         const roof = new THREE.Mesh(roofGeo, roofMat);
//         roof.position.set(0, height/2 - 0.02, 0);
//         building.add(roof);

//         buildings.push({
//           mesh: building,
//           height,
//           width,
//           depth,
//           x,
//           z,
//           hasLight: hasLights,
//           lightIntensity: 0.3 + Math.random() * 0.5,
//         });
//       }
//     }

//     // Add taller skyscrapers in the background
//     for (let i = -50; i <= 50; i += 4) {
//       const height = 6 + Math.random() * 8;
//       const width = 1.2 + Math.random() * 1.5;
//       const depth = 1.2 + Math.random() * 1.5;
//       const x = i + (Math.random() - 0.5) * 1.5;
//       const z = (Math.random() > 0.5 ? 1 : -1) * (7 + Math.random() * 4);
      
//       const geometry = new THREE.BoxGeometry(width, height, depth);
//       const material = new THREE.MeshStandardMaterial({
//         color: 0x5a7a9a,
//         roughness: 0.2,
//         metalness: 0.3,
//       });
//       const building = new THREE.Mesh(geometry, material);
//       building.position.set(x, height / 2, z);
//       building.castShadow = true;
//       building.receiveShadow = true;
//       sceneRef.current.add(building);

//       // Spire on top
//       const spireGeo = new THREE.CylinderGeometry(0.15, 0.3, 0.6, 4);
//       const spireMat = new THREE.MeshStandardMaterial({ color: 0xccaa77, metalness: 0.8 });
//       const spire = new THREE.Mesh(spireGeo, spireMat);
//       spire.position.set(0, height/2 + 0.3, 0);
//       building.add(spire);

//       buildings.push({
//         mesh: building,
//         height,
//         width,
//         depth,
//         x,
//         z,
//         hasLight: true,
//         lightIntensity: 0.4,
//       });
//     }

//     buildingsRef.current = buildings;
//   }, []);

//   // Create detailed train with 3D components
//   const createTrain = useCallback(() => {
//     const trainGroup = new THREE.Group();
//     const parts: TrainPart[] = [];

//     // Colors
//     const locoBodyColor = 0xcc3333;
//     const locoStripeColor = 0xffcc44;
//     const coachColor = 0x3366cc;
//     const wheelColor = 0x444444;
//     const roofColor = 0x888888;

//     // Helper to create wheel
//     const createWheel = (x: number, y: number, z: number, radius: number = 0.4) => {
//       const wheelGroup = new THREE.Group();
//       const wheelGeo = new THREE.CylinderGeometry(radius, radius, 0.15, 24);
//       const wheelMat = new THREE.MeshStandardMaterial({ color: wheelColor, metalness: 0.7, roughness: 0.3 });
//       const wheel = new THREE.Mesh(wheelGeo, wheelMat);
//       wheel.rotation.z = Math.PI / 2;
//       wheelGroup.add(wheel);

//       const rimGeo = new THREE.TorusGeometry(radius - 0.08, 0.05, 16, 32);
//       const rimMat = new THREE.MeshStandardMaterial({ color: 0xccaa77, metalness: 0.9 });
//       const rim = new THREE.Mesh(rimGeo, rimMat);
//       rim.rotation.x = Math.PI / 2;
//       wheelGroup.add(rim);

//       wheelGroup.position.set(x, y, z);
//       return wheelGroup;
//     };

//     // Create Locomotive
//     const locoGroup = new THREE.Group();
    
//     // Main body
//     const bodyGeo = new THREE.BoxGeometry(3.5, 1.2, 1.8);
//     const bodyMat = new THREE.MeshStandardMaterial({ color: locoBodyColor, roughness: 0.4 });
//     const body = new THREE.Mesh(bodyGeo, bodyMat);
//     body.position.set(0, 0.6, 0);
//     locoGroup.add(body);

//     // Nose (sloped front)
//     const noseGeo = new THREE.CylinderGeometry(0.8, 1.2, 1.2, 8);
//     const noseMat = new THREE.MeshStandardMaterial({ color: locoBodyColor });
//     const nose = new THREE.Mesh(noseGeo, noseMat);
//     nose.position.set(1.9, 0.5, 0);
//     nose.rotation.z = Math.PI / 2;
//     locoGroup.add(nose);

//     // Cab roof
//     const roofGeo = new THREE.BoxGeometry(1.5, 0.3, 1.6);
//     const roofMat = new THREE.MeshStandardMaterial({ color: roofColor });
//     const cabRoof = new THREE.Mesh(roofGeo, roofMat);
//     cabRoof.position.set(-1.2, 1.0, 0);
//     locoGroup.add(cabRoof);

//     // Stripes
//     const stripeGeo = new THREE.BoxGeometry(3.2, 0.08, 1.81);
//     const stripeMat = new THREE.MeshStandardMaterial({ color: locoStripeColor });
//     const stripe = new THREE.Mesh(stripeGeo, stripeMat);
//     stripe.position.set(0, 0.25, 0);
//     locoGroup.add(stripe);

//     // Windows
//     const windowMat = new THREE.MeshStandardMaterial({ color: 0x88ccff, emissive: 0x2266aa, emissiveIntensity: 0.3 });
//     const windowGeo = new THREE.BoxGeometry(0.4, 0.4, 0.05);
//     const frontWindow = new THREE.Mesh(windowGeo, windowMat);
//     frontWindow.position.set(2.2, 0.85, 0.92);
//     locoGroup.add(frontWindow);
    
//     const sideWindow1 = new THREE.Mesh(windowGeo, windowMat);
//     sideWindow1.position.set(0.5, 0.85, 0.92);
//     locoGroup.add(sideWindow1);
    
//     const sideWindow2 = new THREE.Mesh(windowGeo, windowMat);
//     sideWindow2.position.set(-0.8, 0.85, 0.92);
//     locoGroup.add(sideWindow2);

//     // Headlight
//     const lightGeo = new THREE.SphereGeometry(0.18, 16, 16);
//     const lightMat = new THREE.MeshStandardMaterial({ color: 0xffaa66, emissive: 0xff4400, emissiveIntensity: 0.8 });
//     const headlight = new THREE.Mesh(lightGeo, lightMat);
//     headlight.position.set(2.45, 0.45, 0.65);
//     locoGroup.add(headlight);

//     // Chimney / exhaust
//     const chimneyGeo = new THREE.CylinderGeometry(0.2, 0.25, 0.5, 8);
//     const chimneyMat = new THREE.MeshStandardMaterial({ color: 0x666666 });
//     const chimney = new THREE.Mesh(chimneyGeo, chimneyMat);
//     chimney.position.set(-1.5, 1.05, 0.6);
//     locoGroup.add(chimney);

//     // Wheels for loco
//     const wheelPositions = [[-1.2, -0.15, 0.9], [-0.2, -0.15, 0.9], [0.8, -0.15, 0.9], [1.8, -0.15, 0.9]];
//     wheelPositions.forEach(pos => {
//       locoGroup.add(createWheel(pos[0], pos[1], pos[2], 0.35));
//       locoGroup.add(createWheel(pos[0], pos[1], -pos[2], 0.35));
//     });

//     trainGroup.add(locoGroup);
//     parts.push({ mesh: locoGroup, xOffset: 0, type: "loco" });

//     // Create Coaches
//     const coachPositions = [5.5, 11, 16.5];
//     coachPositions.forEach((offset, idx) => {
//       const coachGroup = new THREE.Group();
      
//       const coachBodyGeo = new THREE.BoxGeometry(4.2, 1.0, 1.9);
//       const coachBodyMat = new THREE.MeshStandardMaterial({ color: coachColor, roughness: 0.5 });
//       const coachBody = new THREE.Mesh(coachBodyGeo, coachBodyMat);
//       coachBody.position.set(0, 0.5, 0);
//       coachGroup.add(coachBody);

//       // Coach stripe
//       const coachStripeGeo = new THREE.BoxGeometry(4.0, 0.08, 1.91);
//       const coachStripeMat = new THREE.MeshStandardMaterial({ color: 0xffaa44 });
//       const coachStripe = new THREE.Mesh(coachStripeGeo, coachStripeMat);
//       coachStripe.position.set(0, 0.2, 0);
//       coachGroup.add(coachStripe);

//       // Coach roof
//       const coachRoofGeo = new THREE.BoxGeometry(4.0, 0.25, 1.8);
//       const coachRoofMat = new THREE.MeshStandardMaterial({ color: 0xaaaaaa });
//       const coachRoof = new THREE.Mesh(coachRoofGeo, coachRoofMat);
//       coachRoof.position.set(0, 0.95, 0);
//       coachGroup.add(coachRoof);

//       // Windows along the coach
//       for (let i = -1.8; i <= 1.8; i += 0.7) {
//         const winMat = new THREE.MeshStandardMaterial({ color: 0xaaddff, emissive: 0x2288cc, emissiveIntensity: 0.2 });
//         const winGeo = new THREE.BoxGeometry(0.5, 0.45, 0.05);
//         const windowMesh = new THREE.Mesh(winGeo, winMat);
//         windowMesh.position.set(i, 0.7, 0.96);
//         coachGroup.add(windowMesh);
        
//         const windowMeshBack = new THREE.Mesh(winGeo, winMat);
//         windowMeshBack.position.set(i, 0.7, -0.96);
//         coachGroup.add(windowMeshBack);
//       }

//       // Coach wheels
//       const coachWheelPos = [[-1.5, -0.1, 0.95], [-0.5, -0.1, 0.95], [0.5, -0.1, 0.95], [1.5, -0.1, 0.95]];
//       coachWheelPos.forEach(pos => {
//         coachGroup.add(createWheel(pos[0], pos[1], pos[2], 0.32));
//         coachGroup.add(createWheel(pos[0], pos[1], -pos[2], 0.32));
//       });

//       coachGroup.position.set(offset, 0, 0);
//       trainGroup.add(coachGroup);
//       parts.push({ mesh: coachGroup, xOffset: offset, type: "coach" });
//     });

//     return { trainGroup, parts };
//   }, []);

//   // Create smoke particle system
//   const createSmokeSystem = useCallback(() => {
//     const particleCount = 300;
//     const geometry = new THREE.BufferGeometry();
//     const positions = new Float32Array(particleCount * 3);
    
//     for (let i = 0; i < particleCount; i++) {
//       positions[i * 3] = (Math.random() - 0.5) * 2;
//       positions[i * 3 + 1] = Math.random() * 1.5;
//       positions[i * 3 + 2] = (Math.random() - 0.5) * 1.5;
//     }
    
//     geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    
//     const material = new THREE.PointsMaterial({
//       color: 0xccccaa,
//       size: 0.08,
//       transparent: true,
//       opacity: 0.4,
//       blending: THREE.AdditiveBlending,
//     });
    
//     const particles = new THREE.Points(geometry, material);
//     return particles;
//   }, []);

//   // Add track and ground details
//   const addTrackAndGround = useCallback(() => {
//     if (!sceneRef.current) return;

//     // Ground plane
//     const groundMat = new THREE.MeshStandardMaterial({ color: 0x2a3a2a, roughness: 0.8, metalness: 0.1 });
//     const ground = new THREE.Mesh(new THREE.PlaneGeometry(140, 30), groundMat);
//     ground.rotation.x = -Math.PI / 2;
//     ground.position.y = -0.3;
//     ground.receiveShadow = true;
//     sceneRef.current.add(ground);

//     // Track rails
//     const railMat = new THREE.MeshStandardMaterial({ color: 0x888888, metalness: 0.6 });
//     const sleeperMat = new THREE.MeshStandardMaterial({ color: 0x8a6a4a });
    
//     for (let x = -60; x <= 60; x += 1.2) {
//       // Sleepers
//       const sleeper = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.08, 1.2), sleeperMat);
//       sleeper.position.set(x, -0.15, 0);
//       sleeper.castShadow = true;
//       sceneRef.current.add(sleeper);
//     }
    
//     // Left and right rails
//     const railGeo = new THREE.BoxGeometry(140, 0.08, 0.12);
//     const leftRail = new THREE.Mesh(railGeo, railMat);
//     leftRail.position.set(0, -0.08, -0.75);
//     leftRail.castShadow = true;
//     sceneRef.current.add(leftRail);
    
//     const rightRail = new THREE.Mesh(railGeo, railMat);
//     rightRail.position.set(0, -0.08, 0.75);
//     rightRail.castShadow = true;
//     sceneRef.current.add(rightRail);

//     // Add catenary poles
//     const poleMat = new THREE.MeshStandardMaterial({ color: 0xaa9966 });
//     for (let x = -55; x <= 55; x += 8) {
//       const pole = new THREE.Mesh(new THREE.BoxGeometry(0.2, 1.8, 0.2), poleMat);
//       pole.position.set(x, 0.7, -1.4);
//       pole.castShadow = true;
//       sceneRef.current.add(pole);
      
//       const wireMat = new THREE.MeshStandardMaterial({ color: 0xccaa77 });
//       const wire = new THREE.Mesh(new THREE.BoxGeometry(7.5, 0.05, 0.05), wireMat);
//       wire.position.set(x + 4, 1.5, -1.2);
//       sceneRef.current.add(wire);
//     }
//   }, []);

//   // Add lighting
//   const addLighting = useCallback(() => {
//     if (!sceneRef.current) return;

//     // Ambient light
//     const ambientLight = new THREE.AmbientLight(0x404060);
//     sceneRef.current.add(ambientLight);

//     // Main directional light (sun)
//     const sunLight = new THREE.DirectionalLight(0xfff5e0, 1.2);
//     sunLight.position.set(15, 20, 10);
//     sunLight.castShadow = true;
//     sunLight.receiveShadow = false;
//     sunLight.shadow.mapSize.width = 1024;
//     sunLight.shadow.mapSize.height = 1024;
//     sunLight.shadow.camera.near = 0.5;
//     sunLight.shadow.camera.far = 50;
//     sunLight.shadow.camera.left = -15;
//     sunLight.shadow.camera.right = 15;
//     sunLight.shadow.camera.top = 15;
//     sunLight.shadow.camera.bottom = -15;
//     sceneRef.current.add(sunLight);

//     // Fill light from below
//     const fillLight = new THREE.PointLight(0x4466aa, 0.3);
//     fillLight.position.set(0, -2, 0);
//     sceneRef.current.add(fillLight);

//     // Back rim light
//     const rimLight = new THREE.PointLight(0xffaa66, 0.5);
//     rimLight.position.set(-10, 5, -8);
//     sceneRef.current.add(rimLight);

//     // Train headlight (will be animated)
//     const trainLight = new THREE.PointLight(0xff6600, 1.5, 25);
//     trainLight.castShadow = true;
//     sceneRef.current.add(trainLight);
//     lightsRef.current.push(trainLight);

//     // Building window lights (point lights)
//     for (let i = 0; i < 30; i++) {
//       const pointLight = new THREE.PointLight(0xffaa55, 0.2 + Math.random() * 0.3, 12);
//       pointLight.position.set(
//         (Math.random() - 0.5) * 70,
//         1 + Math.random() * 5,
//         (Math.random() > 0.5 ? 1 : -1) * (3 + Math.random() * 6)
//       );
//       sceneRef.current.add(pointLight);
//       lightsRef.current.push(pointLight);
//     }
//   }, []);

//   // Add stars / sky effect
//   const addSkyEffects = useCallback(() => {
//     if (!sceneRef.current) return;

//     // Simple starfield
//     const starGeometry = new THREE.BufferGeometry();
//     const starCount = 800;
//     const starPositions = new Float32Array(starCount * 3);
    
//     for (let i = 0; i < starCount; i++) {
//       starPositions[i * 3] = (Math.random() - 0.5) * 400;
//       starPositions[i * 3 + 1] = (Math.random() - 0.5) * 60 + 10;
//       starPositions[i * 3 + 2] = (Math.random() - 0.5) * 100 - 80;
//     }
    
//     starGeometry.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
//     const starMaterial = new THREE.PointsMaterial({ color: 0xffffff, size: 0.08, transparent: true, opacity: 0.6 });
//     const stars = new THREE.Points(starGeometry, starMaterial);
//     sceneRef.current.add(stars);
//   }, []);

//   // Animation loop
//   const animate = useCallback(() => {
//     if (!sceneRef.current || !cameraRef.current || !rendererRef.current || !trainRef.current) return;

//     const delta = clockRef.current.getDelta();
//     const time = performance.now() * 0.002;

//     // Move train along track
//     trainPositionRef.current += trainSpeed * delta;
//     if (trainPositionRef.current > trackLength) {
//       trainPositionRef.current = -trackLength;
//     }
    
//     trainRef.current.position.x = trainPositionRef.current;

//     // Animate wheels rotation
//     trainRef.current.children.forEach((child: THREE.Object3D) => {
//       if (child.isGroup) {
//         child.children.forEach((part: THREE.Object3D) => {
//           if (part.isGroup && part.children.length > 0) {
//             part.children.forEach((wheel: THREE.Object3D) => {
//               if (wheel.isGroup) {
//                 wheel.children.forEach((w: THREE.Object3D) => {
//                   if (w.isMesh && w.geometry.type === "CylinderGeometry") {
//                     w.rotation.x += 0.3;
//                   }
//                 });
//               }
//             });
//           }
//         });
//       }
//     });

//     // Animate headlight intensity
//     const trainLight = lightsRef.current[0];
//     if (trainLight) {
//       trainLight.intensity = 1.2 + Math.sin(time * 15) * 0.3;
//       trainLight.position.x = trainPositionRef.current + 2.5;
//       trainLight.position.y = 0.5;
//     }

//     // Animate building window lights flicker
//     lightsRef.current.slice(1).forEach((light, idx) => {
//       light.intensity = 0.15 + Math.sin(time * (3 + idx * 0.7)) * 0.1;
//     });

//     // Animate smoke particles if present
//     if (smokeParticlesRef.current) {
//       const positions = smokeParticlesRef.current.geometry.attributes.position.array;
//       for (let i = 0; i < positions.length / 3; i++) {
//         positions[i * 3 + 1] += 0.02;
//         positions[i * 3] += (Math.random() - 0.5) * 0.03;
//         if (positions[i * 3 + 1] > 1.5) {
//           positions[i * 3 + 1] = 0;
//           positions[i * 3] = (Math.random() - 0.5) * 1.5;
//         }
//       }
//       smokeParticlesRef.current.geometry.attributes.position.needsUpdate = true;
      
//       // Position smoke behind train
//       smokeParticlesRef.current.position.x = trainPositionRef.current - 2;
//       smokeParticlesRef.current.position.y = 0.8;
//     }

//     // Subtle camera movement for dynamism
//     if (controlsRef.current) {
//       controlsRef.current.update();
//     }

//     rendererRef.current.render(sceneRef.current, cameraRef.current);
//     animationFrameRef.current = requestAnimationFrame(animate);
//   }, [trainSpeed, trackLength]);

//   // Initialize Three.js scene
//   useEffect(() => {
//     if (!containerRef.current) return;

//     // Setup scene
//     const scene = new THREE.Scene();
//     scene.background = new THREE.Color(0x0a1030);
//     scene.fog = new THREE.FogExp2(0x0a1030, 0.008);
//     sceneRef.current = scene;

//     // Setup camera
//     const camera = new THREE.PerspectiveCamera(45, containerRef.current.clientWidth / containerRef.current.clientHeight, 0.1, 1000);
//     camera.position.set(8, 6, 12);
//     camera.lookAt(0, 1, 0);
//     cameraRef.current = camera;

//     // Setup renderer
//     const renderer = new THREE.WebGLRenderer({ antialias: true });
//     renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
//     renderer.shadowMap.enabled = true;
//     renderer.shadowMap.type = THREE.PCFSoftShadowMap;
//     renderer.setPixelRatio(window.devicePixelRatio);
//     containerRef.current.appendChild(renderer.domElement);
//     rendererRef.current = renderer;

//     // Controls
//     const controls = new OrbitControls(camera, renderer.domElement);
//     controls.enableDamping = true;
//     controls.dampingFactor = 0.05;
//     controls.autoRotate = false;
//     controls.enableZoom = true;
//     controls.enablePan = true;
//     controls.zoomSpeed = 1.2;
//     controls.target.set(0, 2, 0);
//     controlsRef.current = controls;

//     // Build the 3D world
//     addTrackAndGround();
//     generateBuildings();
//     addLighting();
//     addSkyEffects();

//     // Create and add train
//     const { trainGroup, parts } = createTrain();
//     trainGroup.position.set(0, 0.1, 0);
//     trainRef.current = trainGroup;
//     scene.add(trainGroup);
//     trainPartsRef.current = parts;

//     // Add smoke particles
//     const smokeSystem = createSmokeSystem();
//     scene.add(smokeSystem);
//     smokeParticlesRef.current = smokeSystem;

//     // Start animation
//     clockRef.current.start();
//     animationFrameRef.current = requestAnimationFrame(animate);

//     // Handle window resize
//     const handleResize = () => {
//       if (!containerRef.current || !cameraRef.current || !rendererRef.current) return;
//       const width = containerRef.current.clientWidth;
//       const height = containerRef.current.clientHeight;
//       cameraRef.current.aspect = width / height;
//       cameraRef.current.updateProjectionMatrix();
//       rendererRef.current.setSize(width, height);
//     };
//     window.addEventListener("resize", handleResize);

//     return () => {
//       window.removeEventListener("resize", handleResize);
//       if (animationFrameRef.current) {
//         cancelAnimationFrame(animationFrameRef.current);
//       }
//       if (rendererRef.current && containerRef.current) {
//         containerRef.current.removeChild(rendererRef.current.domElement);
//       }
//       if (sceneRef.current) {
//         sceneRef.current.clear();
//       }
//     };
//   }, [addTrackAndGround, generateBuildings, addLighting, addSkyEffects, createTrain, createSmokeSystem, animate]);

//   return (
//     <div className="w-full h-full relative bg-gradient-to-b from-[#0a1030] to-[#1a1a3a]">
//       {/* Header overlay */}
//       <div className="absolute top-4 left-0 right-0 z-10 pointer-events-none">
//         <div className="text-center">
//           <h1 className="text-white text-2xl md:text-3xl font-bold tracking-wider drop-shadow-lg">
//             RAJDHANI EXPRESS
//           </h1>
//           <p className="text-amber-300 text-sm md:text-base tracking-widest mt-1 drop-shadow">
//             PREMIUM 3D RAILWAY EXPERIENCE
//           </p>
//         </div>
//       </div>
      
//       {/* 3D Container */}
//       <div ref={containerRef} className="w-full h-[600px] md:h-[70vh] rounded-xl overflow-hidden shadow-2xl" />
      
//       {/* Footer overlay with controls hint */}
//       <div className="absolute bottom-4 left-0 right-0 z-10 pointer-events-none">
//         <div className="flex justify-center gap-6 text-white/50 text-xs">
//           <span>🖱️ Drag to rotate view</span>
//           <span>📜 Scroll to zoom</span>
//           <span>🚂 Train moves continuously</span>
//         </div>
//       </div>
      
//       {/* Status indicator */}
//       <div className="absolute top-4 right-4 z-10 pointer-events-none bg-black/40 backdrop-blur-sm rounded-full px-3 py-1 text-xs text-green-400">
//         ● LIVE 3D
//       </div>
//     </div>
//   );
// }