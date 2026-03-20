import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function SequenceVisualizer() {
  const [a1, setA1] = useState(2);
  const [d, setD] = useState(3);
  const n = 6;

  const sequence = Array.from({ length: n }).map((_, i) => a1 + i * d);
  const sum = (n / 2) * (2 * a1 + (n - 1) * d);

  return (
    <div className="flex flex-col items-center gap-8 w-full max-w-lg p-6">
      <div className="text-center space-y-2">
        <div className="text-2xl font-mono font-bold text-rose-600 bg-rose-50 px-6 py-3 rounded-xl border border-rose-100 italic">
          aₙ = {a1} + (n-1) × {d}
        </div>
        <p className="text-sm text-slate-500">前 {n} 項之和 Sₙ = {sum}</p>
      </div>

      <div className="flex items-end gap-2 h-48 w-full px-4 border-b-2 border-slate-200">
        {sequence.map((val, i) => (
          <div key={i} className="flex-1 flex flex-col items-center group">
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: `${(val / (a1 + (n-1)*d + 5)) * 100}%` }}
              className="w-full bg-rose-400 rounded-t-lg shadow-md flex items-end justify-center pb-2"
            >
               <span className="text-[10px] font-bold text-white uppercase tracking-tighter">a{i+1}</span>
            </motion.div>
            <span className="mt-2 text-xs font-mono font-bold text-slate-400">{val}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-8 w-full px-6">
        <div className="space-y-1">
          <p className="text-[10px] font-bold text-slate-400 uppercase">首項 a₁</p>
          <input type="range" min="1" max="10" value={a1} onChange={e => setA1(parseInt(e.target.value))} className="w-full accent-rose-500"/>
        </div>
        <div className="space-y-1">
          <p className="text-[10px] font-bold text-slate-400 uppercase">公差 d</p>
          <input type="range" min="-5" max="10" value={d} onChange={e => setD(parseInt(e.target.value))} className="w-full accent-rose-500"/>
        </div>
      </div>
    </div>
  );
}
