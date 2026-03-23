import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Info, MousePointer2 } from 'lucide-react';

export default function GeometryLab() {
  const [points, setPoints] = useState({
    A: { x: 200, y: 80 },
    B: { x: 80, y: 320 },
    C: { x: 320, y: 320 }
  });

  const svgRef = useRef(null);
  const [draggingId, setDraggingId] = useState(null);

  const updatePoint = (id, x, y) => {
    setPoints(prev => ({
      ...prev,
      [id]: { x: Math.max(40, Math.min(360, x)), y: Math.max(40, Math.min(360, y)) }
    }));
  };

  const dist = (p1, p2) => Math.round(Math.sqrt(Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2)));

  const handlePointerDown = (id) => (e) => {
    e.stopPropagation();
    setDraggingId(id);
  };

  const handlePointerMove = (e) => {
    if (draggingId === null || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    updatePoint(draggingId, x * (400 / rect.width), y * (400 / rect.height));
  };

  const handlePointerUp = () => setDraggingId(null);

  const a = dist(points.B, points.C);
  const b = dist(points.A, points.C);
  const c = dist(points.A, points.B);

  return (
    <div className="flex flex-col items-center gap-10 w-full max-w-lg p-10 bg-[#FDFBF7] rounded-[3rem] border-4 border-[#5D7B50]/10 shadow-xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#5D7B50]/5 rounded-full -mr-16 -mt-16" />
      
      {/* Title */}
      <div className="flex items-center gap-3 text-[#5D7B50] font-black mb-2 relative z-10 font-serif">
        <h3 className="text-xl tracking-tight">幾何三角形探險坊</h3>
      </div>

      <div className="flex justify-center gap-6 text-center font-mono font-black relative z-10 w-full">
        <div className="bg-white/60 px-4 py-2 rounded-xl border border-[#5D7B50]/20 text-[#5D7B50]">BC = {a}</div>
        <div className="bg-white/60 px-4 py-2 rounded-xl border border-[#A67C52]/20 text-[#A67C52]">AC = {b}</div>
        <div className="bg-white/60 px-4 py-2 rounded-xl border border-[#E6CC88]/20 text-[#D97706]">AB = {c}</div>
      </div>

      <div className="relative bg-white/40 backdrop-blur-sm p-4 rounded-[2.5rem] border-2 border-[#E6CC88]/20 shadow-xl overflow-hidden z-10 group">
        <svg 
            ref={svgRef}
            width="350" height="350" viewBox="0 0 400 400"
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            className="rounded-2xl overflow-hidden touch-none"
        >
            {/* Grid Helper */}
            {Array.from({ length: 9 }).map((_, i) => (
                <React.Fragment key={i}>
                    <line x1={0} y1={(i+1)*40} x2={400} y2={(i+1)*40} stroke="#E6CC88" strokeWidth="1" strokeOpacity="0.1" />
                    <line x1={(i+1)*40} y1={0} x2={(i+1)*40} y2={400} stroke="#E6CC88" strokeWidth="1" strokeOpacity="0.1" />
                </React.Fragment>
            ))}

            <path 
            d={`M ${points.A.x} ${points.A.y} L ${points.B.x} ${points.B.y} L ${points.C.x} ${points.C.y} Z`} 
            fill="rgba(93, 123, 80, 0.1)" stroke="#5D7B50" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"
            />
            
            {Object.entries(points).map(([id, p]) => (
            <motion.g
                key={id}
                animate={{ x: p.x, y: p.y }}
                transition={{ type: "spring", stiffness: 600, damping: 30 }}
                onPointerDown={handlePointerDown(id)}
                className="cursor-grab active:cursor-grabbing"
            >
                <circle r="18" fill={id === 'A' ? "#5D7B50" : (id === 'B' ? "#A67C52" : "#D97706")} fillOpacity="0.2" />
                <circle r="8" fill={id === 'A' ? "#5D7B50" : (id === 'B' ? "#A67C52" : "#D97706")} className="shadow-lg" />
                <text y="-25" textAnchor="middle" className="font-black text-xs font-serif fill-[#5A4A32]">{id}</text>
            </motion.g>
            ))}
        </svg>
        
        {/* Helper Hint */}
        <div className="absolute bottom-6 right-6 flex items-center gap-2 text-[10px] font-black text-[#5A6A5C] bg-white/80 px-3 py-1.5 rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
            <MousePointer2 size={12} /> 拖動端點改變形狀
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
            三角形是由三個頂點構成的最強形狀。試著拖動看看，兩邊長之和一定要大於第三邊，否則三角形會扁到消失喔！
          </p>
        </div>
      </div>
    </div>
  );
}
