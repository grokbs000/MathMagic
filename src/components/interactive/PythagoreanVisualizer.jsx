import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Info } from 'lucide-react';

export default function PythagoreanVisualizer() {
  const [a, setA] = useState(3);
  const [b, setB] = useState(4);
  const c = Math.sqrt(a * a + b * b);

  const scale = 30;
  // Right angle vertex position
  const rx = 150;
  const ry = 250;

  // Triangle vertices
  const pRight = { x: rx, y: ry };
  const pTop = { x: rx, y: ry - a * scale };
  const pSide = { x: rx + b * scale, y: ry };

  // Square C points (Hypotenuse)
  // Vector along hypotenuse from pTop to pSide
  const vx = pSide.x - pTop.x;
  const vy = pSide.y - pTop.y;
  // Perpendicular vector (outwards)
  const wx = vy;
  const wy = -vx;

  const pC1 = pTop;
  const pC2 = pSide;
  const pC3 = { x: pSide.x + wx, y: pSide.y + wy };
  const pC4 = { x: pTop.x + wx, y: pTop.y + wy };

  const polyC = `${pC1.x},${pC1.y} ${pC2.x},${pC2.y} ${pC3.x},${pC3.y} ${pC4.x},${pC4.y}`;

  return (
    <div className="flex flex-col items-center gap-10 w-full max-w-lg p-10 bg-[#FDFBF7] rounded-[3rem] border-4 border-[#5D7B50]/10 shadow-xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#5D7B50]/5 rounded-full -mr-16 -mt-16" />
      
      {/* Title */}
      <div className="flex items-center gap-3 text-[#5D7B50] font-black mb-2 relative z-10 font-serif">
        <h3 className="text-xl tracking-tight">勾股定理面積實驗室</h3>
      </div>

      <div className="text-center space-y-3 relative z-10 w-full">
        <div className="text-4xl font-mono font-black text-[#2D362E] bg-white/60 backdrop-blur-sm px-8 py-4 rounded-2xl border-2 border-[#E6CC88]/30 shadow-inner inline-block">
          <span className="text-[#5D7B50]">{a}²</span> + <span className="text-[#A67C52]">{b}²</span> = <span className="text-[#D97706]">{Number(c.toFixed(2))}²</span>
        </div>
        <div className="flex justify-center gap-4 text-sm font-black text-[#5A6A5C]">
          <span>{a*a}</span> + <span>{b*b}</span> = <span>{a*a + b*b}</span>
        </div>
      </div>

      <div className="bg-white/40 backdrop-blur-sm p-8 rounded-[2.5rem] border-2 border-[#E6CC88]/20 shadow-xl relative z-10">
        <svg width="350" height="350" viewBox="0 0 400 400" className="overflow-visible drop-shadow-md">
          {/* Square A */}
          <motion.rect 
            animate={{ x: rx - a * scale, y: ry - a * scale, width: a * scale, height: a * scale }}
            fill="rgba(93, 123, 80, 0.1)" stroke="#5D7B50" strokeWidth="3" strokeDasharray="6,6"
          />
          {/* Square B */}
          <motion.rect 
            animate={{ x: rx, y: ry, width: b * scale, height: b * scale }}
            fill="rgba(166, 124, 82, 0.1)" stroke="#A67C52" strokeWidth="3" strokeDasharray="6,6"
          />
          {/* Square C (Hypotenuse) */}
          <motion.polygon 
            animate={{ points: polyC }}
            fill="rgba(217, 119, 6, 0.1)" stroke="#D97706" strokeWidth="3"
          />

          {/* Main Triangle */}
          <motion.path 
             animate={{ d: `M ${pRight.x} ${pRight.y} L ${pTop.x} ${pTop.y} L ${pSide.x} ${pSide.y} Z` }}
             fill="white" stroke="#2D362E" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"
          />
          
          {/* Right Angle Mark */}
          <motion.path 
            animate={{ d: `M ${rx} ${ry-15} L ${rx+15} ${ry-15} L ${rx+15} ${ry}` }}
            fill="none" stroke="#2D362E" strokeWidth="2"
          />

          {/* Labels */}
          <motion.text animate={{ x: rx - 20, y: ry - (a*scale)/2 }} textAnchor="end" className="fill-[#5D7B50] font-black text-sm font-serif">a = {a}</motion.text>
          <motion.text animate={{ x: rx + (b*scale)/2, y: ry + 30 }} textAnchor="middle" className="fill-[#A67C52] font-black text-sm font-serif">b = {b}</motion.text>
          <motion.text animate={{ x: (pTop.x + pSide.x)/2 + wx/3, y: (pTop.y + pSide.y)/2 + wy/3 }} className="fill-[#D97706] font-black text-sm font-serif">c = {Number(c.toFixed(1))}</motion.text>
        </svg>
      </div>

      <div className="w-full space-y-8 relative z-10 px-4">
        <div className="space-y-3">
          <div className="flex justify-between text-xs font-black text-[#5A6A5C] uppercase tracking-widest">
            <span className="font-serif text-[#5D7B50]">股長 a</span>
            <span className="text-[#5D7B50] text-lg font-mono">{a}</span>
          </div>
          <input type="range" min="2" max="6" step="1" value={a} onChange={e => setA(parseInt(e.target.value))} className="w-full h-2 bg-[#E6CC88]/20 rounded-lg appearance-none cursor-pointer accent-[#5D7B50]"/>
        </div>
        <div className="space-y-3">
          <div className="flex justify-between text-xs font-black text-[#5A6A5C] uppercase tracking-widest">
            <span className="font-serif text-[#A67C52]">股長 b</span>
            <span className="text-[#A67C52] text-lg font-mono">{b}</span>
          </div>
          <input type="range" min="2" max="6" step="1" value={b} onChange={e => setB(parseInt(e.target.value))} className="w-full h-2 bg-[#E6CC88]/20 rounded-lg appearance-none cursor-pointer accent-[#A67C52]"/>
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
            這就是傳說中的「勾股定理」。直角三角形兩條腿（股）的面積加起來，剛好會等於斜邊那塊大布料的面積喔！ a² + b² = c²，記住這個神奇的組合吧！
          </p>
        </div>
      </div>
    </div>
  );
}
