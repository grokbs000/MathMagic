import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Info } from 'lucide-react';

export default function SequenceVisualizer() {
  const [a1, setA1] = useState(2);
  const [d, setD] = useState(3);
  const n = 6;

  const sequence = Array.from({ length: n }).map((_, i) => a1 + i * d);
  const sum = (n / 2) * (2 * a1 + (n - 1) * d);

  return (
    <div className="flex flex-col items-center gap-10 w-full max-w-lg p-10 bg-[#FDFBF7] rounded-[3rem] border-4 border-[#5D7B50]/10 shadow-xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#5D7B50]/5 rounded-full -mr-16 -mt-16" />
      
      {/* Title */}
      <div className="flex items-center gap-3 text-[#5D7B50] font-black mb-2 relative z-10 font-serif">
        <h3 className="text-xl tracking-tight">等差數列階梯實驗室</h3>
      </div>

      <div className="text-center space-y-3 relative z-10 w-full">
        <div className="text-3xl font-mono font-black text-[#5D7B50] bg-white/60 backdrop-blur-sm px-8 py-4 rounded-2xl border-2 border-[#E6CC88]/30 shadow-inner inline-block">
          aₙ = {a1} + (n-1) × {d}
        </div>
        <p className="text-sm text-[#5A6A5C] font-black tracking-wide">
          前 {n} 項總和 Sₙ = <span className="text-[#A67C52]">{sum}</span>
        </p>
      </div>

      <div className="flex items-end gap-3 h-56 w-full px-6 border-b-4 border-[#5D7B50]/20 relative z-10">
        {sequence.map((val, i) => (
          <div key={i} className="flex-1 flex flex-col items-center group relative">
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: `${(val / (a1 + (n-1)*Math.max(d, 1) + 10)) * 100}%` }}
              className="w-full bg-[#5D7B50] rounded-t-xl shadow-lg flex items-end justify-center pb-3 border-x-2 border-t-2 border-[#3E5235]/20"
            >
               <span className="text-[10px] font-black text-white/60 uppercase tracking-tighter">a{i+1}</span>
            </motion.div>
            <div className="absolute bottom-[-32px] font-mono font-black text-[#A67C52] text-sm">
              {val}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-8 w-full px-4 relative z-10 mt-4">
        <div className="space-y-3">
          <p className="text-[11px] font-black text-[#5D7B50] uppercase tracking-widest text-center">首項 a₁ (起點)</p>
          <input type="range" min="1" max="10" value={a1} onChange={e => setA1(parseInt(e.target.value))} className="w-full h-2 bg-[#E6CC88]/20 rounded-lg appearance-none cursor-pointer accent-[#5D7B50]"/>
        </div>
        <div className="space-y-3">
          <p className="text-[11px] font-black text-[#A67C52] uppercase tracking-widest text-center">公差 d (每步多遠)</p>
          <input type="range" min="-5" max="10" value={d} onChange={e => setD(parseInt(e.target.value))} className="w-full h-2 bg-[#E6CC88]/20 rounded-lg appearance-none cursor-pointer accent-[#A67C52]"/>
        </div>
      </div>

      {/* Teacher's Wisdom */}
      <div className="bg-[#F3E9D2] bg-opacity-80 rounded-[2rem] p-6 flex gap-4 border-2 border-[#E6CC88]/40 shadow-inner w-full relative z-10 text-left">
        <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shrink-0 shadow-sm">
          <Info size={24} className="text-[#A67C52]" />
        </div>
        <div className="space-y-1">
          <h5 className="font-serif font-black text-[#5A4A32]">老師的小提醒：</h5>
          <p className="text-sm text-[#5A4A32] font-bold leading-relaxed">
            等差數列就像是「爬階梯」。首項 a₁ 是第一階的高度，公差 d 是每一階比前一階多出來的高度。如果是負的公差，代表我們在走下坡喔！
          </p>
        </div>
      </div>
    </div>
  );
}
