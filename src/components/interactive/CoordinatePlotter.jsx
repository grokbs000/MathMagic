import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function CoordinatePlotter() {
  const [point, setPoint] = useState({ x: 3, y: 2 });
  const width = 400;
  const height = 400;
  const scale = 20;

  const toX = (val) => width / 2 + val * scale;
  const toY = (val) => height / 2 - val * scale;
  const fromX = (x) => Math.round((x - width / 2) / scale);
  const fromY = (y) => Math.round((height / 2 - y) / scale);

  const svgRef = React.useRef(null);

  const handlePointerMove = (e) => {
    if (e.buttons !== 1 || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const nextX = fromX(x);
    const nextY = fromY(y);
    
    if (nextX >= -10 && nextX <= 10 && nextY >= -10 && nextY <= 10) {
      setPoint({ x: nextX, y: nextY });
    }
  };

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-lg p-4">
      <div className="text-center">
        <div className="text-3xl font-mono font-bold text-blue-600 bg-blue-50 px-6 py-3 rounded-2xl border border-blue-100 shadow-inner">
           P = ({point.x}, {point.y})
        </div>
        <p className="mt-2 text-sm text-slate-500 font-medium">
          位於第 {point.x > 0 && point.y > 0 ? '一' : point.x < 0 && point.y > 0 ? '二' : point.x < 0 && point.y < 0 ? '三' : '四'} 象限
        </p>
      </div>

      <svg 
        ref={svgRef}
        width={width} height={height} 
        onPointerMove={handlePointerMove}
        className="bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden cursor-crosshair touch-none"
      >
        {/* Grid */}
        {Array.from({ length: 21 }).map((_, i) => (
          <React.Fragment key={i}>
            <line x1={0} y1={i * scale} x2={width} y2={i * scale} stroke="#f1f5f9" strokeWidth="1" />
            <line x1={i * scale} y1={0} x2={i * scale} y2={height} stroke="#f1f5f9" strokeWidth="1" />
          </React.Fragment>
        ))}
        
        {/* Axes */}
        <line x1={0} y1={height/2} x2={width} y2={height/2} stroke="#cbd5e1" strokeWidth="2" />
        <line x1={width/2} y1={0} x2={width/2} y2={height} stroke="#cbd5e1" strokeWidth="2" />

        {/* Origin Label */}
        <text x={width/2 + 5} y={height/2 + 15} className="text-[10px] fill-slate-400 font-bold">O(0,0)</text>

        {/* Projection Lines */}
        <motion.line x1={width/2} y1={toY(point.y)} x2={toX(point.x)} y2={toY(point.y)} stroke="#3b82f6" strokeWidth="1" strokeDasharray="4,4" />
        <motion.line x1={toX(point.x)} y1={height/2} x2={toX(point.x)} y2={toY(point.y)} stroke="#3b82f6" strokeWidth="1" strokeDasharray="4,4" />

        {/* Interactive Point */}
        <motion.circle
          cx={toX(point.x)}
          cy={toY(point.y)}
          r="12"
          fill="#2563eb"
          animate={{ cx: toX(point.x), cy: toY(point.y) }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          className="cursor-pointer shadow-lg"
          whileHover={{ scale: 1.2 }}
        />
      </svg>
      
      <div className="bg-blue-50/50 p-4 rounded-xl text-sm text-blue-800 border border-blue-100 italic">
        <strong>提示：</strong> 座標平面由 X 軸與 Y 軸組成。試著將點移動到不同的象限，觀察正負號的變化！
      </div>
    </div>
  );
}
