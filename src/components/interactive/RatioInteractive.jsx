import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Info } from 'lucide-react';

export default function RatioInteractive() {
  const [ratioA, setRatioA] = useState(2);
  const [ratioB, setRatioB] = useState(3);
  const [total, setTotal] = useState(10);

  const partA = (ratioA / (ratioA + ratioB)) * total;
  const partB = (ratioB / (ratioA + ratioB)) * total;

  return (
    <div className="flex flex-col items-center gap-10 w-full max-w-lg p-10 bg-[#FDFBF7] rounded-[3rem] border-4 border-[#5D7B50]/10 shadow-xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#5D7B50]/5 rounded-full -mr-16 -mt-16" />
      
      {/* Title */}
      <div className="flex items-center gap-3 text-[#5D7B50] font-black mb-2 relative z-10">
        <h3 className="font-serif text-xl tracking-tight">魔法藥水比例實驗室</h3>
      </div>

      <div className="text-center space-y-3 relative z-10">
        <div className="text-4xl font-mono font-black text-[#5D7B50] bg-white/60 backdrop-blur-sm px-8 py-4 rounded-2xl border-2 border-[#E6CC88]/30 shadow-inner">
          {ratioA} : {ratioB}
        </div>
        <p className="text-sm text-[#5A6A5C] font-bold">如果總共有 {total} 毫升，藥水將被分成：</p>
      </div>

      <div className="w-full flex flex-col gap-6 relative z-10">
        {/* Bar A */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm font-black text-[#5D7B50] uppercase tracking-wide">
            <span className="font-serif">翡翠精華 (A)</span>
            <span>{ratioA} 份 ({partA.toFixed(1)} ml)</span>
          </div>
          <div className="w-full h-10 bg-white/50 rounded-2xl border-2 border-[#5D7B50]/20 overflow-hidden shadow-inner">
             <motion.div 
               animate={{ width: `${(ratioA / (ratioA + ratioB)) * 100}%` }}
               className="h-full bg-[#5D7B50] shadow-lg opacity-80"
             />
          </div>
        </div>
        {/* Bar B */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm font-black text-[#A67C52] uppercase tracking-wide">
            <span className="font-serif">琥珀原液 (B)</span>
            <span>{ratioB} 份 ({partB.toFixed(1)} ml)</span>
          </div>
          <div className="w-full h-10 bg-white/50 rounded-2xl border-2 border-[#A67C52]/20 overflow-hidden shadow-inner">
             <motion.div 
               animate={{ width: `${(ratioB / (ratioA + ratioB)) * 100}%` }}
               className="h-full bg-[#A67C52] shadow-lg opacity-80"
             />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-8 w-full px-4 relative z-10">
        <div className="space-y-3">
          <p className="text-[11px] font-black text-[#5D7B50] uppercase tracking-tighter">調整精華比例</p>
          <input type="range" min="1" max="10" value={ratioA} onChange={e => setRatioA(parseInt(e.target.value))} className="w-full h-2 bg-[#E6CC88]/20 rounded-lg appearance-none cursor-pointer accent-[#5D7B50]"/>
        </div>
        <div className="space-y-3">
          <p className="text-[11px] font-black text-[#A67C52] uppercase tracking-tighter">調整原液比例</p>
          <input type="range" min="1" max="10" value={ratioB} onChange={e => setRatioB(parseInt(e.target.value))} className="w-full h-2 bg-[#E6CC88]/20 rounded-lg appearance-none cursor-pointer accent-[#A67C52]"/>
        </div>
      </div>

      <div className="w-full pt-4 relative z-10">
        <div className="space-y-3">
          <p className="text-[11px] font-black text-[#5A6A5C] uppercase text-center">調整總毫升數</p>
          <input type="range" min="10" max="100" step="10" value={total} onChange={e => setTotal(parseInt(e.target.value))} className="w-full h-2 bg-[#E6CC88]/20 rounded-lg appearance-none cursor-pointer accent-[#5A6A5C]"/>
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
            比例就像是調配果汁。 A:B = 2:3 代表每 5 份裡面，A 佔了 2 份，B 佔了 3 份。不管你調一大桶還是一小杯，味道（比例）都是一樣的喔！
          </p>
        </div>
      </div>
    </div>
  );
}
