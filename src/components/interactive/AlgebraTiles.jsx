import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function AlgebraTiles() {
  const [x, setX] = useState(3);
  const [a, setA] = useState(1);
  const [b, setB] = useState(2);

  const unit = 20;

  return (
    <div className="flex flex-col items-center gap-8 w-full max-w-lg p-6">
      <div className="text-center space-y-2">
        <div className="text-2xl font-mono font-bold text-violet-600 bg-violet-50 px-6 py-3 rounded-xl border border-violet-100 italic">
          (x + {a})(x + {b}) = x² + {a+b}x + {a*b}
        </div>
        <p className="text-sm text-slate-500 italic">利用面積模型理解多項式乘法</p>
      </div>

      <div className="relative bg-white p-8 rounded-2xl border border-slate-200 shadow-xl overflow-visible">
        <div className="grid grid-cols-[auto_1fr] grid-rows-[auto_1fr] gap-1">
          {/* Corner (label space) */}
          <div className="w-10 h-10 flex items-center justify-center font-bold text-slate-400">×</div>
          
          {/* Top Label (x + b) */}
          <div className="flex gap-1 justify-center items-end pb-2">
            <div className="bg-slate-100 rounded px-4 py-1 text-sm font-bold" style={{ width: x * unit }}>x</div>
            {Array.from({ length: b }).map((_, i) => (
              <div key={i} className="bg-slate-100 rounded px-2 py-1 text-xs font-bold" style={{ width: unit }}>1</div>
            ))}
          </div>

          {/* Left Label (x + a) */}
          <div className="flex flex-col gap-1 justify-center items-end pr-2">
            <div className="bg-slate-100 rounded py-4 px-1 text-sm font-bold flex items-center" style={{ height: x * unit }}>x</div>
            {Array.from({ length: a }).map((_, i) => (
              <div key={i} className="bg-slate-100 rounded py-2 px-1 text-xs font-bold flex items-center" style={{ height: unit }}>1</div>
            ))}
          </div>

          {/* Main Area */}
          <div className="grid gap-1" 
               style={{ 
                 gridTemplateColumns: `${x * unit}px repeat(${b}, ${unit}px)`,
                 gridTemplateRows: `${x * unit}px repeat(${a}, ${unit}px)`
               }}>
            {/* x^2 */}
            <motion.div className="bg-violet-500 rounded-sm shadow-sm flex items-center justify-center text-white font-bold" layout>x²</motion.div>
            
            {/* bx tiles */}
            {Array.from({ length: b }).map((_, i) => (
              <motion.div key={`bx-${i}`} className="bg-violet-300 rounded-sm shadow-sm flex items-center justify-center text-violet-800 text-[10px] font-bold" layout>x</motion.div>
            ))}

            {/* ax tiles */}
            {Array.from({ length: a }).map((_, i) => (
              <React.Fragment key={`ax-row-${i}`}>
                 <motion.div className="bg-violet-300 rounded-sm shadow-sm flex items-center justify-center text-violet-800 text-[10px] font-bold" layout>x</motion.div>
                 {Array.from({ length: b }).map((_, j) => (
                   <motion.div key={`ab-${i}-${j}`} className="bg-amber-400 rounded-sm shadow-sm flex items-center justify-center text-amber-900 text-[8px] font-bold" layout>1</motion.div>
                 ))}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      <div className="w-full space-y-4 px-10">
        <ControlSlider label="調整 x 的視覺長度" value={x} min={2} max={6} step={1} onChange={setX} />
        <ControlSlider label="調整 a" value={a} min={1} max={5} step={1} onChange={setA} />
        <ControlSlider label="調整 b" value={b} min={1} max={5} step={1} onChange={setB} />
      </div>
    </div>
  );
}

function ControlSlider({ label, value, min, max, step, onChange }) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs font-bold text-slate-500">
        <span>{label}</span>
        <span>{value}</span>
      </div>
      <input 
        type="range" min={min} max={max} step={step} value={value} 
        onChange={(e) => onChange(parseInt(e.target.value))}
        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-violet-600"
      />
    </div>
  );
}
