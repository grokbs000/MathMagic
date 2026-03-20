import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';

export default function GeometryLab() {
  const [points, setPoints] = useState({
    A: { x: 200, y: 100 },
    B: { x: 100, y: 300 },
    C: { x: 300, y: 300 }
  });

  const svgRef = useRef(null);
  const [draggingId, setDraggingId] = useState(null);

  const updatePoint = (id, x, y) => {
    setPoints(prev => ({
      ...prev,
      [id]: { x: Math.max(20, Math.min(380, x)), y: Math.max(20, Math.min(380, y)) }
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
    updatePoint(draggingId, x, y);
  };

  const handlePointerUp = () => setDraggingId(null);

  return (
    <div className="flex flex-col items-center gap-8 w-full max-w-lg p-4">
      <div className="flex gap-10 text-center font-mono font-bold">
        <div className="text-blue-600">a = {dist(points.B, points.C)}</div>
        <div className="text-emerald-600">b = {dist(points.A, points.C)}</div>
        <div className="text-amber-600">c = {dist(points.A, points.B)}</div>
      </div>

      <svg 
        ref={svgRef}
        width="400" height="400" 
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className="bg-slate-50 rounded-2xl border border-slate-200 shadow-inner overflow-hidden touch-none"
      >
        <path 
          d={`M ${points.A.x} ${points.A.y} L ${points.B.x} ${points.B.y} L ${points.C.x} ${points.C.y} Z`} 
          fill="rgba(59, 130, 246, 0.1)" stroke="#3b82f6" strokeWidth="3" 
        />
        
        {Object.entries(points).map(([id, p]) => (
          <motion.circle
            key={id}
            cx={p.x} cy={p.y} r="12"
            fill="#3b82f6"
            onPointerDown={handlePointerDown(id)}
            animate={{ cx: p.x, cy: p.y }}
            transition={{ type: "spring", stiffness: 600, damping: 30 }}
            className="cursor-move shadow-md"
            whileHover={{ scale: 1.2 }}
          />
        ))}
        
        {/* Labels */}
        <text x={points.A.x} y={points.A.y - 15} textAnchor="middle" className="font-bold fill-slate-600">A</text>
        <text x={points.B.x} y={points.B.y + 25} textAnchor="middle" className="font-bold fill-slate-600">B</text>
        <text x={points.C.x} y={points.C.y + 25} textAnchor="middle" className="font-bold fill-slate-600">C</text>
      </svg>
    </div>
  );
}
