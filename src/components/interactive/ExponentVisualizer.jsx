import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ExponentVisualizer() {
  const [base, setBase] = useState(2);
  const [exp, setExp] = useState(3);

  const value = Math.pow(base, exp);

  return (
    <div className="flex flex-col items-center gap-10 w-full max-w-lg p-6 bg-white rounded-3xl shadow-xl border border-slate-100">
      <div className="flex items-baseline justify-center gap-1 text-7xl font-black text-slate-800 py-10">
        <span className="transition-all duration-200">{base}</span>
        <span className="text-3xl text-brand-600 -translate-y-8 font-bold transition-all duration-200">
          {exp}
        </span>
        <span className="text-4xl text-slate-300 mx-4">=</span>
        <span className="text-5xl text-brand-500 font-extrabold transition-all duration-200">
          {value.toLocaleString()}
        </span>
      </div>

      <div className="w-full space-y-8">
        <div className="space-y-4">
          <div className="flex justify-between text-sm font-bold text-slate-500">
            <span>底數 (Base): {base}</span>
          </div>
          <input 
            type="range" min="1" max="10" value={base} 
            onChange={(e) => setBase(parseInt(e.target.value))}
            className="w-full accent-brand-500"
          />
        </div>

        <div className="space-y-4">
          <div className="flex justify-between text-sm font-bold text-slate-500">
            <span>指數 (Exponent): {exp}</span>
          </div>
          <input 
            type="range" min="0" max="10" value={exp} 
            onChange={(e) => setExp(parseInt(e.target.value))}
            className="w-full accent-brand-500"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2 justify-center">
        {Array.from({ length: Math.min(exp, 100) }).map((_, i) => (
          <React.Fragment key={i}>
            <span className="text-2xl font-bold text-slate-400">{base}</span>
            {i < exp - 1 && <span className="text-slate-300">×</span>}
          </React.Fragment>
        ))}
        {exp > 10 && <span className="text-slate-300">...</span>}
      </div>

      <p className="text-sm text-slate-400 italic">
        提示：指數代表底數連乘的次數。
      </p>
    </div>
  );
}
