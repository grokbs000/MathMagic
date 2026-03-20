import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function RatioInteractive() {
  const [ratioA, setRatioA] = useState(2);
  const [ratioB, setRatioB] = useState(3);
  const [total, setTotal] = useState(10);

  const partA = (ratioA / (ratioA + ratioB)) * total;
  const partB = (ratioB / (ratioA + ratioB)) * total;

  return (
    <div className="flex flex-col items-center gap-12 w-full max-w-lg p-6">
      <div className="text-center space-y-2">
        <div className="text-2xl font-mono font-bold text-emerald-600 bg-emerald-50 px-6 py-3 rounded-xl border border-emerald-100 italic">
          A : B = {ratioA} : {ratioB}
        </div>
        <p className="text-sm text-slate-500">總數 {total} 被分配成 {partA.toFixed(1)} 與 {partB.toFixed(1)}</p>
      </div>

      <div className="w-full flex flex-col gap-4">
        {/* Bar A */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs font-bold text-blue-600 uppercase"><span>項目 A</span><span>{ratioA} 份</span></div>
          <div className="w-full h-8 bg-slate-100 rounded-full overflow-hidden">
             <motion.div 
               animate={{ width: `${(ratioA / (ratioA + ratioB)) * 100}%` }}
               className="h-full bg-blue-500 shadow-inner"
             />
          </div>
        </div>
        {/* Bar B */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs font-bold text-amber-600 uppercase"><span>項目 B</span><span>{ratioB} 份</span></div>
          <div className="w-full h-8 bg-slate-100 rounded-full overflow-hidden">
             <motion.div 
               animate={{ width: `${(ratioB / (ratioA + ratioB)) * 100}%` }}
               className="h-full bg-amber-500 shadow-inner"
             />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-8 w-full px-6">
        <div className="space-y-1">
          <p className="text-[10px] font-bold text-slate-400 uppercase">調整 A 的比例</p>
          <input type="range" min="1" max="10" value={ratioA} onChange={e => setRatioA(parseInt(e.target.value))} className="w-full accent-blue-500"/>
        </div>
        <div className="space-y-1">
          <p className="text-[10px] font-bold text-slate-400 uppercase">調整 B 的比例</p>
          <input type="range" min="1" max="10" value={ratioB} onChange={e => setRatioB(parseInt(e.target.value))} className="w-full accent-amber-500"/>
        </div>
      </div>
    </div>
  );
}
