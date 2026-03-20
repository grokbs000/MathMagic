import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Scale, Plus, Minus, Info } from 'lucide-react';

export default function BalanceScale() {
  const [leftWeight, setLeftWeight] = useState(5);
  const [rightWeight, setRightWeight] = useState(5);
  
  const balance = leftWeight - rightWeight;
  const rotation = Math.max(-15, Math.min(15, balance * 2));

  return (
    <div className="flex flex-col items-center gap-8 w-full max-w-md p-6">
      <div className="text-center font-bold text-slate-700 bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm">
        {balance === 0 ? "⚖️ 平衡中 (等量公理)" : balance > 0 ? "左邊比較重" : "右邊比較重"}
      </div>

      <div className="relative w-full h-48 flex items-end justify-center">
        {/* Base */}
        <div className="absolute bottom-0 w-32 h-4 bg-slate-800 rounded-full"></div>
        <div className="absolute bottom-0 w-4 h-32 bg-slate-700"></div>

        {/* Beam */}
        <motion.div 
          animate={{ rotate: rotation }}
          className="absolute bottom-32 w-full h-2 bg-slate-600 rounded-full flex justify-between px-4 items-start origin-bottom"
        >
          {/* Left Pan */}
          <div className="relative -mt-2">
            <div className="w-1 h-32 bg-slate-400 mx-auto"></div>
            <div className="w-32 h-4 bg-slate-200 rounded-b-xl border-t-2 border-slate-300">
               <div className="absolute -top-12 left-0 right-0 flex justify-center gap-1">
                 {Array.from({ length: leftWeight }).map((_, i) => (
                   <div key={i} className="w-4 h-4 bg-blue-500 rounded-sm shadow-sm"></div>
                 ))}
               </div>
            </div>
          </div>
          {/* Right Pan */}
          <div className="relative -mt-2">
            <div className="w-1 h-32 bg-slate-400 mx-auto"></div>
            <div className="w-32 h-4 bg-slate-200 rounded-b-xl border-t-2 border-slate-300">
                <div className="absolute -top-12 left-0 right-0 flex justify-center gap-1">
                 {Array.from({ length: rightWeight }).map((_, i) => (
                   <div key={i} className="w-4 h-4 bg-amber-500 rounded-sm shadow-sm"></div>
                 ))}
               </div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-2 gap-4 w-full mt-8">
        <div className="space-y-4">
          <p className="text-center text-sm font-bold text-blue-600">左側權重: {leftWeight}</p>
          <div className="flex justify-center gap-2">
            <button onClick={() => setLeftWeight(prev => Math.max(0, prev - 1))} className="p-2 bg-slate-100 rounded-lg hover:bg-slate-200"><Minus size={16} /></button>
            <button onClick={() => setLeftWeight(prev => prev + 1)} className="p-2 bg-slate-100 rounded-lg hover:bg-slate-200"><Plus size={16} /></button>
          </div>
        </div>
        <div className="space-y-4">
          <p className="text-center text-sm font-bold text-amber-600">右側權重: {rightWeight}</p>
          <div className="flex justify-center gap-2">
            <button onClick={() => setRightWeight(prev => Math.max(0, prev - 1))} className="p-2 bg-slate-100 rounded-lg hover:bg-slate-200"><Minus size={16} /></button>
            <button onClick={() => setRightWeight(prev => prev + 1)} className="p-2 bg-slate-100 rounded-lg hover:bg-slate-200"><Plus size={16} /></button>
          </div>
        </div>
      </div>
    </div>
  );
}
