import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Info } from 'lucide-react';

export default function AlgebraTiles() {
  const [x, setX] = useState(3);
  const [a, setA] = useState(1);
  const [b, setB] = useState(2);

  const unit = 20;

  return (
    <div className="flex flex-col items-center gap-8 w-full max-w-lg p-10 bg-[#FDFBF7] rounded-[3rem] border-4 border-[#5D7B50]/10 shadow-xl relative overflow-hidden">
      <div className="absolute top-0 left-0 w-32 h-32 bg-[#5D7B50]/5 rounded-full -ml-16 -mt-16" />
      
      {/* Title */}
      <div className="flex items-center gap-3 text-[#5D7B50] font-black mb-2 relative z-10 font-serif">
        <h3 className="text-xl tracking-tight">多項式面積實驗室</h3>
      </div>

      <div className="text-center space-y-3 relative z-10 w-full">
        <div className="text-2xl font-mono font-black text-[#5D7B50] bg-white/60 backdrop-blur-sm px-6 py-4 rounded-2xl border-2 border-[#E6CC88]/30 shadow-inner inline-block">
          (x + {a})(x + {b}) = x² + {a+b}x + {a*b}
        </div>
      </div>

      <div className="relative bg-white/40 backdrop-blur-sm p-10 rounded-[2.5rem] border-2 border-[#E6CC88]/20 shadow-xl overflow-visible z-10">
        <div className="grid grid-cols-[auto_1fr] grid-rows-[auto_1fr] gap-1.5">
          {/* Corner (label space) */}
          <div className="w-10 h-10 flex items-center justify-center font-black text-[#A67C52] text-xl font-serif">×</div>
          
          {/* Top Label (x + b) */}
          <div className="flex gap-1.5 justify-center items-end pb-3">
            <div className="bg-[#5D7B50] text-white rounded-lg px-4 py-2 text-sm font-black shadow-md" style={{ width: x * unit }}>x</div>
            {Array.from({ length: b }).map((_, i) => (
              <div key={i} className="bg-[#A67C52] text-white rounded-lg px-2 py-2 text-xs font-black shadow-md" style={{ width: unit }}>1</div>
            ))}
          </div>
 
          {/* Left Label (x + a) */}
          <div className="flex flex-col gap-1.5 justify-center items-end pr-3">
            <div className="bg-[#5D7B50] text-white rounded-lg py-4 px-2 text-sm font-black flex items-center shadow-md leading-none" style={{ height: x * unit }}><span className="origin-center -rotate-90">x</span></div>
            {Array.from({ length: a }).map((_, i) => (
              <div key={i} className="bg-[#A67C52] text-white rounded-lg py-2 px-2 text-xs font-black flex items-center shadow-md" style={{ height: unit }}>1</div>
            ))}
          </div>

          {/* Main Area */}
          <div className="grid gap-1.5" 
               style={{ 
                 gridTemplateColumns: `${x * unit}px repeat(${b}, ${unit}px)`,
                 gridTemplateRows: `${x * unit}px repeat(${a}, ${unit}px)`
               }}>
            {/* x^2 */}
            <motion.div className="bg-[#5D7B50] rounded-xl shadow-lg border-2 border-[#3E5235] flex items-center justify-center text-white font-black text-xl font-serif" layout>x²</motion.div>
            
            {/* bx tiles */}
            {Array.from({ length: b }).map((_, i) => (
              <motion.div key={`bx-${i}`} className="bg-[#5D7B50]/60 rounded-lg shadow-md border border-[#5D7B50]/20 flex items-center justify-center text-white text-xs font-black" layout>x</motion.div>
            ))}

            {/* ax tiles */}
            {Array.from({ length: a }).map((_, i) => (
              <React.Fragment key={`ax-row-${i}`}>
                 <motion.div className="bg-[#5D7B50]/60 rounded-lg shadow-md border border-[#5D7B50]/20 flex items-center justify-center text-white text-xs font-black" layout>x</motion.div>
                 {Array.from({ length: b }).map((_, j) => (
                   <motion.div key={`ab-${i}-${j}`} className="bg-[#E6CC88] rounded-md shadow-sm border border-[#C5A964] flex items-center justify-center text-[#5A4A32] text-[10px] font-black" layout>1</motion.div>
                 ))}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      <div className="w-full space-y-6 px-4 z-10">
        <ControlSlider label="x 的長度" value={x} min={2} max={6} step={1} onChange={setX} color="#5D7B50" />
        <ControlSlider label="項數 a" value={a} min={1} max={5} step={1} onChange={setA} color="#A67C52" />
        <ControlSlider label="項數 b" value={b} min={1} max={5} step={1} onChange={setB} color="#A67C52" />
      </div>

      {/* Teacher's Wisdom */}
      <div className="bg-[#F3E9D2] bg-opacity-80 rounded-[2rem] p-6 flex gap-4 border-2 border-[#E6CC88]/40 shadow-inner w-full relative z-10 text-left">
        <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shrink-0 shadow-sm">
          <Info size={24} className="text-[#A67C52]" />
        </div>
        <div className="space-y-1">
          <h5 className="font-serif font-black text-[#5A4A32]">老師的小提示：</h5>
          <p className="text-sm text-[#5A4A32] font-bold leading-relaxed">
            把多項式乘法看成「土地分配」。這塊大地的長是 (x + a)，寬是 (x + b)。算出來的每一塊小面積加起來，就是我們要的答案喔！
          </p>
        </div>
      </div>
    </div>
  );
}

function ControlSlider({ label, value, min, max, step, onChange, color }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-xs font-black text-[#5A6A5C] uppercase tracking-widest">
        <span className="font-serif">{label}</span>
        <span className="text-[#5D7B50]">{value}</span>
      </div>
      <input 
        type="range" min={min} max={max} step={step} value={value} 
        onChange={(e) => onChange(parseInt(e.target.value))}
        className="w-full h-2 bg-[#E6CC88]/20 rounded-lg appearance-none cursor-pointer"
        style={{ accentColor: color }}
      />
    </div>
  );
}
