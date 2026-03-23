import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Info } from 'lucide-react';

export default function ExponentVisualizer() {
  const [base, setBase] = useState(2);
  const [exp, setExp] = useState(3);

  const value = Math.pow(base, exp);

  return (
    <div className="flex flex-col items-center gap-10 w-full max-w-lg p-10 bg-[#FDFBF7] rounded-[3rem] border-4 border-[#5D7B50]/10 shadow-xl relative overflow-hidden">
      <div className="absolute top-0 left-0 w-32 h-32 bg-[#5D7B50]/5 rounded-full -ml-16 -mt-16" />
      
      {/* Title */}
      <div className="flex items-center gap-3 text-[#5D7B50] font-black mb-2 relative z-10">
        <h3 className="font-serif text-xl tracking-tight">指數疊羅漢實驗室</h3>
      </div>

      <div className="flex items-baseline justify-center gap-1 text-8xl font-black text-[#2D362E] py-8 relative z-10 font-serif">
        <motion.span key={base} initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="transition-all duration-200">{base}</motion.span>
        <motion.span key={exp} initial={{ y: -10, opacity: 0 }} animate={{ y: -35, opacity: 1 }} className="text-4xl text-[#5D7B50] font-black tracking-tighter">
          {exp}
        </motion.span>
        <span className="text-4xl text-[#E6CC88] mx-6 font-mono">=</span>
        <motion.span key={value} initial={{ scale: 1.2, color: "#E6CC88" }} animate={{ scale: 1, color: "#2D362E" }} className="text-6xl text-[#2D362E] font-black transition-all duration-200">
          {value.toLocaleString()}
        </motion.span>
      </div>

      <div className="w-full space-y-10 relative z-10">
        <div className="space-y-4">
          <div className="flex justify-between text-sm font-black text-[#5A6A5C]">
            <span className="font-serif">底數 (Base) - 大力士:</span>
            <span className="text-lg text-[#5D7B50]">{base}</span>
          </div>
          <input 
            type="range" min="1" max="10" value={base} 
            onChange={(e) => setBase(parseInt(e.target.value))}
            className="w-full h-2 bg-[#E6CC88]/20 rounded-lg appearance-none cursor-pointer accent-[#5D7B50]"
          />
        </div>

        <div className="space-y-4">
          <div className="flex justify-between text-sm font-black text-[#5A6A5C]">
            <span className="font-serif">指數 (Exponent) - 小幫手:</span>
            <span className="text-lg text-[#5D7B50]">{exp}</span>
          </div>
          <input 
            type="range" min="0" max="10" value={exp} 
            onChange={(e) => setExp(parseInt(e.target.value))}
            className="w-full h-2 bg-[#E6CC88]/20 rounded-lg appearance-none cursor-pointer accent-[#5D7B50]"
          />
        </div>
      </div>

      <div className="bg-white/40 backdrop-blur-sm p-6 rounded-2xl border-2 border-[#E6CC88]/20 w-full min-h-[80px] flex flex-wrap gap-2 justify-center items-center relative z-10">
        <AnimatePresence>
          {exp === 0 ? (
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-3xl font-black text-[#5D7B50]">1</motion.span>
          ) : (
            Array.from({ length: Math.min(exp, 100) }).map((_, i) => (
              <motion.div 
                key={i}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-2"
              >
                <span className="text-3xl font-black text-[#2D362E] font-serif">{base}</span>
                {i < exp - 1 && <span className="text-[#E6CC88] text-xl font-bold">×</span>}
              </motion.div>
            ))
          )}
        </AnimatePresence>
        {exp > 10 && <span className="text-[#E6CC88] font-bold">...</span>}
      </div>

      {/* Teacher's Wisdom */}
      <div className="bg-[#F3E9D2] bg-opacity-80 rounded-[2rem] p-6 flex gap-4 border-2 border-[#E6CC88]/40 shadow-inner w-full relative z-10 text-left">
        <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shrink-0 shadow-sm">
          <Info size={24} className="text-[#A67C52]" />
        </div>
        <div className="space-y-1">
          <h5 className="font-serif font-black text-[#5A4A32]">老師的小提醒：</h5>
          <p className="text-sm text-[#5A4A32] font-bold leading-relaxed">
            指數就像是「疊羅漢」。底數是下面出力的人，指數則告訴我們「有多少個人在連乘」。記住，任何數字的 0 次方都是神奇的 1 喔！
          </p>
        </div>
      </div>
    </div>
  );
}
