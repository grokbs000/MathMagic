import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Info, MousePointer2, Circle } from 'lucide-react';

export default function CircleInteractive() {
  const [angle, setAngle] = useState(0.8); // Radians
  const radius = 100;
  const cx = 150;
  const cy = 150;

  const getPos = (ang) => ({
    x: cx + radius * Math.cos(ang),
    y: cy + radius * Math.sin(ang)
  });

  const p1 = { x: cx + radius, y: cy };
  const p2 = getPos(angle);
  const pEdge = getPos(angle / 2 + Math.PI);

  const svgRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const handlePointerMove = (e) => {
    if (!isDragging || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - (cx * (rect.width / 300));
    const y = e.clientY - rect.top - (cy * (rect.height / 300));
    setAngle(Math.atan2(y, x));
  };

  const centralDeg = (angle * 180) / Math.PI;
  const displayCentral = centralDeg < 0 ? centralDeg + 360 : centralDeg;

  return (
    <div className="flex flex-col items-center gap-10 w-full max-w-lg p-10 bg-[#FDFBF7] rounded-[3rem] border-4 border-[#5D7B50]/10 shadow-xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#4B7C8F]/5 rounded-full -mr-16 -mt-16" />
      
      {/* Title */}
      <div className="flex items-center gap-3 text-[#4B7C8F] font-black mb-2 relative z-10 font-serif">
        <Circle size={24} />
        <h3 className="text-xl tracking-tight">湖水漣漪角度實驗室</h3>
      </div>

      <div className="grid grid-cols-2 gap-6 w-full z-10">
        <div className="bg-white/40 backdrop-blur-sm p-6 rounded-[2rem] border-2 border-[#4B7C8F]/20 flex flex-col items-center shadow-inner">
          <div className="text-[10px] uppercase font-black text-[#5A6A5C] mb-2 tracking-widest">圓心角 (Central)</div>
          <div className="text-3xl font-mono font-black text-[#4B7C8F]">{displayCentral.toFixed(1)}°</div>
        </div>
        <div className="bg-white/40 backdrop-blur-sm p-6 rounded-[2rem] border-2 border-[#5D7B50]/20 flex flex-col items-center shadow-inner">
          <div className="text-[10px] uppercase font-black text-[#5A6A5C] mb-2 tracking-widest">圓周角 (Inscribed)</div>
          <div className="text-3xl font-mono font-black text-[#5D7B50]">{(displayCentral/2).toFixed(1)}°</div>
        </div>
      </div>

      <div className="relative bg-white/40 backdrop-blur-sm p-4 rounded-[2.5rem] border-2 border-[#E6CC88]/20 shadow-xl overflow-hidden z-10 group">
        <svg 
            ref={svgRef}
            width="300" height="300" viewBox="0 0 300 300"
            onPointerMove={handlePointerMove}
            onPointerUp={() => setIsDragging(false)}
            onPointerLeave={() => setIsDragging(false)}
            className="overflow-visible touch-none cursor-crosshair"
        >
            <circle cx={cx} cy={cy} r={radius} fill="none" stroke="#4B7C8F" strokeWidth="4" strokeOpacity="0.2" strokeDasharray="8,8" />
            
            {/* Central Angle Area */}
            <motion.path 
                animate={{ d: `M ${cx} ${cy} L ${cx + radius} ${cy} A ${radius} ${radius} 0 ${displayCentral > 180 ? 1 : 0} 1 ${p2.x} ${p2.y} Z` }}
                fill="rgba(75, 124, 143, 0.1)" 
            />
            
            {/* Lines */}
            <line x1={cx} y1={cy} x2={cx + radius} y2={cy} stroke="#4B7C8F" strokeWidth="3" strokeLinecap="round" />
            <motion.line x1={cx} y1={cy} animate={{ x2: p2.x, y2: p2.y }} stroke="#4B7C8F" strokeWidth="3" strokeLinecap="round" />
            
            {/* Inscribed Angle Lines */}
            <line x1={pEdge.x} y1={pEdge.y} x2={cx + radius} y2={cy} stroke="#5D7B50" strokeWidth="3" strokeDasharray="6,6" strokeLinecap="round" />
            <motion.line x1={pEdge.x} y1={pEdge.y} animate={{ x2: p2.x, y2: p2.y }} stroke="#5D7B50" strokeWidth="3" strokeDasharray="6,6" strokeLinecap="round" />

            <circle cx={cx} cy={cy} r="6" fill="#4B7C8F" className="shadow-sm" />
            <circle cx={pEdge.x} cy={pEdge.y} r="6" fill="#5D7B50" className="shadow-sm" />

            {/* Draggable Point */}
            <motion.g
                animate={{ x: p2.x, y: p2.y }}
                transition={{ type: "spring", stiffness: 600, damping: 30 }}
                onPointerDown={() => setIsDragging(true)}
                className="cursor-pointer"
            >
                <circle r="18" fill="#4B7C8F" fillOpacity="0.2" />
                <circle r="8" fill="#4B7C8F" className="shadow-lg" />
            </motion.g>
        </svg>

        {/* Helper Hint */}
        <div className="absolute bottom-6 right-6 flex items-center gap-2 text-[10px] font-black text-[#5A6A5C] bg-white/80 px-3 py-1.5 rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
            <MousePointer2 size={12} /> 拖動藍點改變角度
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
            這就是圓的魔法！不管你怎麼拖動圓周上的點，只要對著同一個弧，對到圓心的角度（圓心角）永遠是對到圓周（圓周角）的兩倍喔！
          </p>
        </div>
      </div>
    </div>
  );
}
