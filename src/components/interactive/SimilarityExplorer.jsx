import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function SimilarityExplorer() {
  const [scaleFactor, setScaleFactor] = useState(1.5);

  const basePoints = [{x: 50, y: 50}, {x: 100, y: 50}, {x: 50, y: 100}];
  const scaledPoints = basePoints.map(p => ({ x: p.x * scaleFactor, y: p.y * scaleFactor }));

  return (
    <div className="flex flex-col items-center gap-8 w-full max-w-lg p-6">
      <div className="text-center font-bold text-slate-700">相似形實驗室：比例係數 {scaleFactor.toFixed(1)}</div>

      <svg width="400" height="250" className="bg-slate-50 rounded-2xl border border-slate-200 shadow-inner">
        {/* Original Triangle */}
        <path 
           d={`M ${basePoints[0].x} ${basePoints[0].y} L ${basePoints[1].x} ${basePoints[1].y} L ${basePoints[2].x} ${basePoints[2].y} Z`} 
           fill="rgba(51, 76, 255, 0.2)" stroke="#334cff" strokeWidth="2"
        />
        {/* Scaled Triangle */}
        <motion.path 
           animate={{ d: `M ${scaledPoints[0].x} ${scaledPoints[0].y} L ${scaledPoints[1].x} ${scaledPoints[1].y} L ${scaledPoints[2].x} ${scaledPoints[2].y} Z` }}
           fill="rgba(16, 185, 129, 0.2)" stroke="#10b981" strokeWidth="2"
        />
        
        {/* Projection Lines */}
        {basePoints.map((p, i) => (
          <motion.line 
            key={i}
            x1={p.x} y1={p.y} 
            animate={{ x2: scaledPoints[i].x, y2: scaledPoints[i].y }} 
            stroke="#94a3b8" strokeWidth="1" strokeDasharray="2,2" 
          />
        ))}
        
        <text x="50" y="40" className="text-[10px] fill-blue-600 font-bold">原始圖形</text>
        <motion.text animate={{ x: scaledPoints[0].x, y: scaledPoints[0].y - 10 }} className="text-[10px] fill-emerald-600 font-bold">相似圖形</motion.text>
      </svg>

      <div className="w-full px-10">
        <div className="flex justify-between text-xs font-bold text-slate-500 mb-2"><span>調整縮放比例</span><span>{scaleFactor.toFixed(1)}x</span></div>
        <input type="range" min="0.5" max="2.5" step="0.1" value={scaleFactor} onChange={e => setScaleFactor(parseFloat(e.target.value))} className="w-full accent-emerald-500" />
      </div>

      <div className="bg-emerald-50 p-4 rounded-xl text-xs text-emerald-800 border border-emerald-100 italic">
        <strong>相似定律：</strong> 對應角相等，對應邊成比例。面積比等於邊長比的平方！
      </div>
    </div>
  );
}
