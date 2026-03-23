import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Info, Map as MapIcon, MousePointer2 } from 'lucide-react';

export default function CoordinatePlotter() {
  const [point, setPoint] = useState({ x: 3, y: 2 });
  const width = 400;
  const height = 400;
  const scale = 20;

  const toX = (val) => width / 2 + val * scale;
  const toY = (val) => height / 2 - val * scale;
  const fromX = (x) => Math.round((x - width / 2) / scale);
  const fromY = (y) => Math.round((height / 2 - y) / scale);

  const svgRef = useRef(null);

  const handlePointerMove = (e) => {
    if (e.buttons !== 1 || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const nextX = fromX(x * (width / rect.width));
    const nextY = fromY(y * (height / rect.height));
    
    if (nextX >= -10 && nextX <= 10 && nextY >= -10 && nextY <= 10) {
      setPoint({ x: nextX, y: nextY });
    }
  };

  const quadrant = point.x > 0 && point.y > 0 ? '一' : point.x < 0 && point.y > 0 ? '二' : point.x < 0 && point.y < 0 ? '三' : point.x > 0 && point.y < 0 ? '四' : '軸上';

  return (
    <div className="flex flex-col items-center gap-10 w-full max-w-lg p-10 bg-[#FDFBF7] rounded-[3rem] border-4 border-[#5D7B50]/10 shadow-xl relative overflow-hidden">
      <div className="absolute top-0 left-0 w-32 h-32 bg-[#5D7B50]/5 rounded-full -ml-16 -mt-16" />
      
      {/* Title */}
      <div className="flex items-center gap-3 text-[#5D7B50] font-black mb-2 relative z-10 font-serif">
        <MapIcon size={24} />
        <h3 className="text-xl tracking-tight">秘密森林地圖座標實驗室</h3>
      </div>

      <div className="text-center space-y-3 relative z-10 w-full">
        <div className="text-3xl font-mono font-black text-[#5D7B50] bg-white/60 backdrop-blur-sm px-8 py-4 rounded-2xl border-2 border-[#E6CC88]/30 shadow-inner inline-block">
           P = ({point.x}, {point.y})
        </div>
        <p className="text-sm text-[#5A6A5C] font-black tracking-wide">
          位於 <span className="text-[#A67C52] text-lg">第 {quadrant} 象限</span>
        </p>
      </div>

      <div className="relative bg-[#FDFBF7] p-2 rounded-[2.5rem] border-2 border-[#E6CC88]/30 shadow-xl overflow-hidden z-10 group">
        <svg 
            ref={svgRef}
            width={width} height={height} viewBox={`0 0 ${width} ${height}`}
            onPointerMove={handlePointerMove}
            className="rounded-2xl overflow-hidden cursor-crosshair touch-none"
        >
            {/* Grid */}
            {Array.from({ length: 21 }).map((_, i) => (
                <React.Fragment key={i}>
                    <line x1={0} y1={i * scale} x2={width} y2={i * scale} stroke="#E6CC88" strokeWidth="1" strokeOpacity="0.1" />
                    <line x1={i * scale} y1={0} x2={i * scale} y2={height} stroke="#E6CC88" strokeWidth="1" strokeOpacity="0.1" />
                </React.Fragment>
            ))}
            
            {/* Axes */}
            <line x1={0} y1={height/2} x2={width} y2={height/2} stroke="#5D7B50" strokeWidth="3" strokeOpacity="0.3" />
            <line x1={width/2} y1={0} x2={width/2} y2={height} stroke="#5D7B50" strokeWidth="3" strokeOpacity="0.3" />

            {/* Origin Label */}
            <text x={width/2 + 8} y={height/2 + 20} className="text-[12px] fill-[#A67C52] font-black font-serif">O(0,0)</text>

            {/* Projection Lines */}
            <motion.line 
                animate={{ x1: width/2, y1: toY(point.y), x2: toX(point.x), y2: toY(point.y) }}
                stroke="#A67C52" strokeWidth="2" strokeDasharray="6,6" strokeOpacity="0.4" 
            />
            <motion.line 
                animate={{ x1: toX(point.x), y1: height/2, x2: toX(point.x), y2: toY(point.y) }}
                stroke="#A67C52" strokeWidth="2" strokeDasharray="6,6" strokeOpacity="0.4" 
            />

            {/* Interactive Point */}
            <motion.g
                animate={{ x: toX(point.x), y: toY(point.y) }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
            >
                <circle r="18" fill="#5D7B50" fillOpacity="0.15" />
                <circle r="8" fill="#5D7B50" className="shadow-lg" />
            </motion.g>
        </svg>

        {/* Helper Hint */}
        <div className="absolute bottom-6 right-6 flex items-center gap-2 text-[10px] font-black text-[#5A6A5C] bg-white/80 px-3 py-1.5 rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
            <MousePointer2 size={12} /> 按住拖動探索森林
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
            座標平面就像一張地圖。 X 軸是「左右」走， Y 軸是「上下」走。四個象限就像森林的四個出口，記住各個出口的正負號規律，才不會在大霧中迷路喔！
          </p>
        </div>
      </div>
    </div>
  );
}
