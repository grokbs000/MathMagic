import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';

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
    const x = e.clientX - rect.left - cx;
    const y = e.clientY - rect.top - cy;
    setAngle(Math.atan2(y, x));
  };

  const centralDeg = (angle * 180) / Math.PI;
  const displayCentral = centralDeg < 0 ? centralDeg + 360 : centralDeg;

  return (
    <div className="flex flex-col items-center gap-8 w-full max-w-lg p-6">
      <div className="grid grid-cols-2 gap-4 w-full text-center">
        <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
          <div className="text-xs font-bold text-blue-400 uppercase">圓心角</div>
          <div className="text-2xl font-mono font-bold text-blue-600">{displayCentral.toFixed(1)}°</div>
        </div>
        <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100">
          <div className="text-xs font-bold text-emerald-400 uppercase">圓周角</div>
          <div className="text-2xl font-mono font-bold text-emerald-600">{(displayCentral/2).toFixed(1)}°</div>
        </div>
      </div>

      <svg 
        ref={svgRef}
        width="300" height="300" 
        onPointerMove={handlePointerMove}
        onPointerUp={() => setIsDragging(false)}
        onPointerLeave={() => setIsDragging(false)}
        className="overflow-visible touch-none cursor-crosshair"
      >
        <circle cx={cx} cy={cy} r={radius} fill="none" stroke="#e2e8f0" strokeWidth="2" />
        
        {/* Central Angle Area */}
        <path d={`M ${cx} ${cy} L ${cx + radius} ${cy} A ${radius} ${radius} 0 ${displayCentral > 180 ? 1 : 0} 1 ${p2.x} ${p2.y} Z`} fill="rgba(59, 130, 246, 0.1)" />
        
        {/* Lines */}
        <line x1={cx} y1={cy} x2={cx + radius} y2={cy} stroke="#3b82f6" strokeWidth="2" />
        <motion.line x1={cx} y1={cy} animate={{ x2: p2.x, y2: p2.y }} stroke="#3b82f6" strokeWidth="2" />
        
        {/* Inscribed Angle Lines */}
        <line x1={pEdge.x} y1={pEdge.y} x2={cx + radius} y2={cy} stroke="#10b981" strokeWidth="2" strokeDasharray="4,4" />
        <motion.line x1={pEdge.x} y1={pEdge.y} animate={{ x2: p2.x, y2: p2.y }} stroke="#10b981" strokeWidth="2" strokeDasharray="4,4" />

        <circle cx={cx} cy={cy} r="4" fill="#3b82f6" />
        <circle cx={pEdge.x} cy={pEdge.y} r="4" fill="#10b981" />

        {/* Draggable Point on Circle */}
        <motion.circle 
          cx={p2.x} cy={p2.y} r="12" fill="#3b82f6" 
          onPointerDown={() => setIsDragging(true)}
          animate={{ cx: p2.x, cy: p2.y }}
          transition={{ type: "spring", stiffness: 600, damping: 30 }}
          className="cursor-move shadow-lg"
          whileHover={{ scale: 1.2 }}
        />
      </svg>
      
      <div className="text-sm text-slate-500 italic text-center">
        * 拖動藍色圓點來觀察角度變化。<br/>
        <strong>定理：</strong> 圓周角是其對應圓心角的一半。
      </div>
    </div>
  );
}
