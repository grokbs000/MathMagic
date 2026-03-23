import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Info } from 'lucide-react';

export default function InequalityInteractive() {
  const [val, setVal] = useState(3);
  const [isGreater, setIsGreater] = useState(true);
  const [includeEqual, setIncludeEqual] = useState(false);

  const width = 450;
  const margin = 50;
  const scale = (width - 2 * margin) / 20;

  const toX = (v) => margin + (v + 10) * scale;

  return (
    <div className="flex flex-col items-center gap-10 w-full max-w-lg p-10 bg-[#FDFBF7] rounded-[3rem] border-4 border-[#5D7B50]/10 shadow-xl relative overflow-hidden">
      <div className="absolute top-0 left-0 w-32 h-32 bg-[#5D7B50]/5 rounded-full -ml-16 -mt-16" />
      
      {/* Title */}
      <div className="flex items-center gap-3 text-[#5D7B50] font-black mb-2 relative z-10">
        <h3 className="font-serif text-xl tracking-tight">不等式範圍實驗室</h3>
      </div>

      <div className="text-center space-y-3 relative z-10">
        <motion.div 
            key={`${isGreater}-${includeEqual}-${val}`}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-4xl font-mono font-black text-[#5D7B50] bg-white/60 backdrop-blur-sm px-8 py-4 rounded-2xl border-2 border-[#E6CC88]/30 shadow-inner"
        >
          x {isGreater ? (includeEqual ? '≥' : '>') : (includeEqual ? '≤' : '<')} {val}
        </motion.div>
        <p className="text-sm text-[#5A6A5C] font-bold">點擊按鈕探索不等式的邊界關係</p>
      </div>

      <div className="relative py-4 z-10">
        <svg width={width} height="100" className="overflow-visible">
            {/* Number Line Base */}
            <line x1={margin} y1="60" x2={width - margin} y2="60" stroke="#5D7B50" strokeWidth="4" strokeOpacity="0.2" strokeLinecap="round" />
            {Array.from({ length: 21 }).map((_, i) => {
            const v = i - 10;
            const isMajor = v % 5 === 0;
            return (
                <g key={v}>
                    <line x1={toX(v)} y1={isMajor ? 52 : 57} x2={toX(v)} y2={isMajor ? 68 : 63} stroke="#5D7B50" strokeWidth={isMajor ? 2 : 1} strokeOpacity={isMajor ? 0.4 : 0.2} />
                    {isMajor && <text x={toX(v)} y="85" textAnchor="middle" className="text-[10px] font-black fill-[#5D7B50]/40 font-mono">{v}</text>}
                </g>
            );
            })}

            {/* Inequality Ray */}
            <motion.line 
            animate={{ x1: toX(val), x2: isGreater ? width - margin : margin }}
            y1="40" y2="40" stroke="#A67C52" strokeWidth="6" strokeLinecap="round"
            />
            
            {/* Connection to axis */}
            <motion.line animate={{ x1: toX(val), x2: toX(val) }} y1="40" y2="60" stroke="#A67C52" strokeWidth="2" strokeDasharray="4,4" strokeOpacity="0.5" />

            {/* Circular Endpoint */}
            <motion.circle
            animate={{ cx: toX(val) }}
            cy="40" r="8"
            fill={includeEqual ? "#A67C52" : "white"}
            stroke="#A67C52" strokeWidth="3"
            />
        </svg>
      </div>

      <div className="flex flex-col gap-6 w-full relative z-10">
         <div className="grid grid-cols-2 gap-4">
            <button 
                onClick={() => setIsGreater(!isGreater)} 
                className={`py-3 rounded-2xl font-black text-sm transition-all border-b-4 flex items-center justify-center gap-2 ${
                    isGreater ? 'bg-[#5D7B50] text-white border-[#3E5235]' : 'bg-[#A67C52] text-white border-[#8B6845]'
                }`}
            >
                切換方向 ({isGreater ? '>' : '<'})
            </button>
            <button 
                onClick={() => setIncludeEqual(!includeEqual)} 
                className="py-3 rounded-2xl bg-white border-2 border-[#E6CC88] text-[#A67C52] font-black text-sm hover:bg-[#FDFBF7] transition-all border-b-4 active:border-b-0 active:translate-y-1"
            >
                {includeEqual ? '取消等號' : '加入等號 (＝)'}
            </button>
         </div>
         <div className="w-full px-2">
            <p className="text-center text-[10px] font-black text-[#5A6A5C] mb-2 uppercase tracking-widest">滑動調整數值</p>
            <input type="range" min="-10" max="10" value={val} onChange={e => setVal(parseInt(e.target.value))} className="w-full h-2 bg-[#E6CC88]/20 rounded-lg appearance-none cursor-pointer accent-[#5D7B50]"/>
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
            注意圓圈圈喔！「包含」等號時我們要把圓圈塗滿（實心），「不包含」時我們就讓它空空的（空心）。實心代表「我也算在內」，空心代表「我要從你旁邊開始算」！
          </p>
        </div>
      </div>
    </div>
  );
}
