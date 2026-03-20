import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function InequalityInteractive() {
  const [val, setVal] = useState(3);
  const [isGreater, setIsGreater] = useState(true);
  const [includeEqual, setIncludeEqual] = useState(false);

  const width = 450;
  const margin = 50;
  const scale = (width - 2 * margin) / 20;

  const toX = (v) => margin + (v + 10) * scale;

  return (
    <div className="flex flex-col items-center gap-12 w-full max-w-lg p-6">
      <div className="text-center space-y-2">
        <div className="text-3xl font-mono font-bold text-indigo-600 bg-indigo-50 px-6 py-3 rounded-xl border border-indigo-100">
          x {isGreater ? (includeEqual ? '≥' : '>') : (includeEqual ? '≤' : '<')} {val}
        </div>
        <p className="text-sm text-slate-500">一元一次不等式的解在數線上的範圍</p>
      </div>

      <svg width={width} height="100" className="overflow-visible">
        {/* Number Line Base */}
        <line x1={margin} y1="60" x2={width - margin} y2="60" stroke="#cbd5e1" strokeWidth="2" />
        {Array.from({ length: 21 }).map((_, i) => {
          const v = i - 10;
          return <line key={v} x1={toX(v)} y1="55" x2={toX(v)} y2="65" stroke="#94a3b8" />;
        })}

        {/* Inequality Ray */}
        <motion.line 
          animate={{ x1: toX(val), x2: isGreater ? width - margin : margin }}
          y1="40" y2="40" stroke="#4f46e5" strokeWidth="4" strokeLinecap="round"
        />
        {/* Connection to axis */}
        <motion.line animate={{ x1: toX(val), x2: toX(val) }} y1="40" y2="60" stroke="#4f46e5" strokeWidth="2" strokeDasharray="2,2" />

        {/* Circular Endpoint */}
        <motion.circle
          animate={{ cx: toX(val) }}
          cy="40" r="6"
          fill={includeEqual ? "#4f46e5" : "white"}
          stroke="#4f46e5" strokeWidth="2"
        />
      </svg>

      <div className="flex flex-wrap justify-center gap-4">
         <button onClick={() => setIsGreater(!isGreater)} className="px-4 py-2 bg-slate-100 rounded-lg text-sm font-bold">
           切換方向 ({isGreater ? '>' : '<'})
         </button>
         <button onClick={() => setIncludeEqual(!includeEqual)} className="px-4 py-2 bg-slate-100 rounded-lg text-sm font-bold">
           {includeEqual ? '不包含' : '包含'} 等號
         </button>
         <div className="w-full px-10 mt-4">
           <input type="range" min="-10" max="10" value={val} onChange={e => setVal(parseInt(e.target.value))} className="w-full accent-indigo-600"/>
         </div>
      </div>
    </div>
  );
}
