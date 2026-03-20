import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function PythagoreanVisualizer() {
  const [a, setA] = useState(3);
  const [b, setB] = useState(4);
  const c = Math.sqrt(a * a + b * b);

  const scale = 30;
  // Right angle vertex position
  const rx = 150;
  const ry = 250;

  // Triangle vertices
  const pRight = { x: rx, y: ry };
  const pTop = { x: rx, y: ry - a * scale };
  const pSide = { x: rx + b * scale, y: ry };

  // Square C points (Hypotenuse)
  // Vector along hypotenuse from pTop to pSide
  const vx = pSide.x - pTop.x;
  const vy = pSide.y - pTop.y;
  // Perpendicular vector (outwards)
  const wx = vy;
  const wy = -vx;

  const pC1 = pTop;
  const pC2 = pSide;
  const pC3 = { x: pSide.x + wx, y: pSide.y + wy };
  const pC4 = { x: pTop.x + wx, y: pTop.y + wy };

  const polyC = `${pC1.x},${pC1.y} ${pC2.x},${pC2.y} ${pC3.x},${pC3.y} ${pC4.x},${pC4.y}`;

  return (
    <div className="flex flex-col items-center gap-8 w-full max-w-lg p-4">
      <div className="text-center space-y-2">
        <div className="text-2xl font-mono font-bold text-slate-700 bg-white px-8 py-4 rounded-2xl shadow-sm border border-slate-100 italic">
          <span className="text-blue-600">{a}²</span> + <span className="text-emerald-600">{b}²</span> = <span className="text-amber-600">{Number(c.toFixed(2))}²</span>
        </div>
        <div className="flex justify-center gap-4 text-sm font-bold opacity-60">
          <span className="text-blue-500">{a*a}</span> + 
          <span className="text-emerald-500">{b*b}</span> = 
          <span className="text-amber-500">{a*a + b*b}</span>
        </div>
      </div>

      <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 shadow-inner">
        <svg width="400" height="400" className="overflow-visible drop-shadow-md">
          {/* Square A */}
          <motion.rect 
            animate={{ x: rx - a * scale, y: ry - a * scale, width: a * scale, height: a * scale }}
            fill="rgba(59, 130, 246, 0.15)" stroke="#3b82f6" strokeWidth="2" strokeDasharray="4"
          />
          {/* Square B */}
          <motion.rect 
            animate={{ x: rx, y: ry, width: b * scale, height: b * scale }}
            fill="rgba(16, 185, 129, 0.15)" stroke="#10b981" strokeWidth="2" strokeDasharray="4"
          />
          {/* Square C (Hypotenuse) */}
          <motion.polygon 
            animate={{ points: polyC }}
            fill="rgba(245, 158, 11, 0.15)" stroke="#f59e0b" strokeWidth="2"
          />

          {/* Main Triangle */}
          <motion.path 
             animate={{ d: `M ${pRight.x} ${pRight.y} L ${pTop.x} ${pTop.y} L ${pSide.x} ${pSide.y} Z` }}
             fill="white" stroke="#1e293b" strokeWidth="3"
          />
          
          {/* Right Angle Mark */}
          <motion.path 
            animate={{ d: `M ${rx} ${ry-10} L ${rx+10} ${ry-10} L ${rx+10} ${ry}` }}
            fill="none" stroke="#1e293b" strokeWidth="1"
          />

          {/* Labels */}
          <motion.text animate={{ x: rx - 15, y: ry - (a*scale)/2 }} textAnchor="end" className="fill-blue-600 font-bold text-sm">a={a}</motion.text>
          <motion.text animate={{ x: rx + (b*scale)/2, y: ry + 20 }} textAnchor="middle" className="fill-emerald-600 font-bold text-sm">b={b}</motion.text>
          <motion.text animate={{ x: (pTop.x + pSide.x)/2 + wx/4, y: (pTop.y + pSide.y)/2 + wy/4 }} className="fill-amber-600 font-bold text-sm">c={Number(c.toFixed(1))}</motion.text>
        </svg>
      </div>

      <div className="w-full space-y-6 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-bold text-slate-400 uppercase tracking-wider">
            <span>股長 a (藍色)</span>
            <span className="text-blue-600 text-lg font-mono">{a}</span>
          </div>
          <input type="range" min="2" max="6" step="1" value={a} onChange={e => setA(parseInt(e.target.value))} className="w-full accent-blue-600 h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer"/>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-bold text-slate-400 uppercase tracking-wider">
            <span>股長 b (綠色)</span>
            <span className="text-emerald-600 text-lg font-mono">{b}</span>
          </div>
          <input type="range" min="2" max="6" step="1" value={b} onChange={e => setB(parseInt(e.target.value))} className="w-full accent-emerald-600 h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer"/>
        </div>
      </div>
    </div>
  );
}
