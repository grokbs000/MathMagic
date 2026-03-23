import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Info, ZoomIn, ZoomOut, MousePointer2 } from 'lucide-react';

export default function SimilarityExplorer() {
  const [scaleFactor, setScaleFactor] = useState(1.5);

  const basePoints = [{x: 50, y: 50}, {x: 100, y: 50}, {x: 50, y: 100}];
  const scaledPoints = basePoints.map(p => ({ x: p.x * scaleFactor, y: p.y * scaleFactor }));

  return (
    <div className="flex flex-col items-center gap-10 w-full max-w-lg p-10 bg-[#FDFBF7] rounded-[3rem] border-4 border-[#5D7B50]/10 shadow-xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#5D7B50]/5 rounded-full -mr-16 -mt-16" />
      
      {/* Title */}
      <div className="flex items-center gap-3 text-[#5D7B50] font-black mb-2 relative z-10 font-serif">
        <h3 className="text-xl tracking-tight">相似形影子實驗室</h3>
      </div>

      <div className="text-center space-y-3 relative z-10 w-full">
        <div className="text-3xl font-mono font-black text-[#5D7B50] bg-white/60 backdrop-blur-sm px-8 py-4 rounded-2xl border-2 border-[#E6CC88]/30 shadow-inner inline-block">
           比例係數 k = <span className="text-[#A67C52]">{scaleFactor.toFixed(1)}</span>
        </div>
        <p className="text-sm text-[#5A6A5C] font-black tracking-wide">
          邊長比 <span className="text-[#A67C52]">1 : {scaleFactor.toFixed(1)}</span>
        </p>
      </div>

      <div className="relative bg-white/40 backdrop-blur-sm p-4 rounded-[2.5rem] border-2 border-[#E6CC88]/20 shadow-xl overflow-hidden z-10 group min-h-[280px] w-full flex items-center justify-center">
        <svg width="350" height="250" viewBox="0 0 350 250" className="overflow-visible">
            {/* Original Triangle */}
            <path 
            d={`M ${basePoints[0].x} ${basePoints[0].y} L ${basePoints[1].x} ${basePoints[1].y} L ${basePoints[2].x} ${basePoints[2].y} Z`} 
            fill="rgba(93, 123, 80, 0.4)" stroke="#5D7B50" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
            />
            {/* Scaled Triangle */}
            <motion.path 
            animate={{ d: `M ${scaledPoints[0].x} ${scaledPoints[0].y} L ${scaledPoints[1].x} ${scaledPoints[1].y} L ${scaledPoints[2].x} ${scaledPoints[2].y} Z` }}
            fill="rgba(166, 124, 82, 0.2)" stroke="#A67C52" strokeWidth="3" strokeDasharray="6,6" strokeLinecap="round" strokeLinejoin="round"
            />
            
            {/* Projection Lines */}
            {basePoints.map((p, i) => (
            <motion.line 
                key={i}
                x1={p.x} y1={p.y} 
                animate={{ x2: scaledPoints[i].x, y2: scaledPoints[i].y }} 
                stroke="#5A6A5C" strokeWidth="2" strokeDasharray="4,4" strokeOpacity="0.3"
            />
            ))}
            
            <text x="50" y="35" className="text-[12px] fill-[#5D7B50] font-black font-serif">原始圖形</text>
            <motion.text animate={{ x: scaledPoints[0].x, y: scaledPoints[0].y - 15 }} className="text-[12px] fill-[#A67C52] font-black font-serif">相似影子</motion.text>
        </svg>
      </div>

      <div className="w-full space-y-6 px-4 z-10">
        <div className="flex justify-between text-xs font-black text-[#5A6A5C] uppercase tracking-widest px-2">
            <span className="flex items-center gap-1"><ZoomOut size={12} /> 縮小</span>
            <span className="flex items-center gap-1">放大 <ZoomIn size={12} /></span>
        </div>
        <div className="space-y-3">
            <input 
                type="range" min="0.5" max="2.5" step="0.1" value={scaleFactor} 
                onChange={e => setScaleFactor(parseFloat(e.target.value))} 
                className="w-full h-2 bg-[#E6CC88]/20 rounded-lg appearance-none cursor-pointer accent-[#5D7B50]" 
            />
        </div>
      </div>

      {/* Teacher's Wisdom */}
      <div className="bg-[#F3E9D2] bg-opacity-80 rounded-[2rem] p-6 flex gap-4 border-2 border-[#E6CC88]/40 shadow-inner w-full relative z-10 text-left">
        <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shrink-0 shadow-sm">
          <Info size={24} className="text-[#A67C52]" />
        </div>
        <div className="space-y-1">
          <h5 className="font-serif font-black text-[#5A4A32]">老師的小提示：</h5>
          <p className="text-sm text-[#5A4A32] font-bold leading-relaxed">
            相似形就像是圖形的「影子」。雖然長度變大或變小了，但形狀（角度）維持一模一樣喔！面積的比則是邊長比的「平方」，這點最容易被考倒，要注意喔！
          </p>
        </div>
      </div>
    </div>
  );
}
