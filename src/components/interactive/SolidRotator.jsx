import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function SolidRotator() {
  const [rotateX, setRotateX] = useState(-25);
  const [rotateY, setRotateY] = useState(45);

  return (
    <div className="flex flex-col items-center gap-12 w-full max-w-lg p-6">
      <div className="text-center">
        <h3 className="text-xl font-bold text-slate-800">立體圖形觀察 (正方體)</h3>
        <p className="text-sm text-slate-500 italic">拖動滑桿旋轉圖形，觀察頂點與邊的關係</p>
      </div>

      <div className="perspective-1000 h-64 flex items-center justify-center">
        <div 
          className="relative w-32 h-32 preserve-3d transition-transform duration-300"
          style={{ transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)` }}
        >
          {/* Faces */}
          <div className="absolute inset-0 bg-blue-500/20 border-2 border-blue-500 flex items-center justify-center text-blue-700 font-bold translate-z-16">前</div>
          <div className="absolute inset-0 bg-blue-500/20 border-2 border-blue-500 flex items-center justify-center text-blue-700 font-bold -translate-z-16 rotate-y-180">後</div>
          <div className="absolute inset-0 bg-blue-500/20 border-2 border-blue-500 flex items-center justify-center text-blue-700 font-bold -translate-y-16 rotate-x-90">上</div>
          <div className="absolute inset-0 bg-blue-500/20 border-2 border-blue-500 flex items-center justify-center text-blue-700 font-bold translate-y-16 -rotate-x-90">下</div>
          <div className="absolute inset-0 bg-blue-500/20 border-2 border-blue-500 flex items-center justify-center text-blue-700 font-bold -translate-x-16 -rotate-y-90">左</div>
          <div className="absolute inset-0 bg-blue-500/20 border-2 border-blue-500 flex items-center justify-center text-blue-700 font-bold translate-x-16 rotate-y-90">右</div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .perspective-1000 { perspective: 1000px; }
        .preserve-3d { transform-style: preserve-3d; }
        .translate-z-16 { transform: translateZ(64px); }
        .-translate-z-16 { transform: translateZ(-64px); }
        .rotate-y-180 { transform: rotateY(180deg) translateZ(64px); }
        .rotate-x-90 { transform: rotateX(90deg) translateZ(64px); }
        .-rotate-x-90 { transform: rotateX(-90deg) translateZ(64px); }
        .-rotate-y-90 { transform: rotateY(-90deg) translateZ(64px); }
        .rotate-y-90 { transform: rotateY(90deg) translateZ(64px); }
      `}} />

      <div className="w-full space-y-4 px-10">
        <input type="range" min="-180" max="180" value={rotateX} onChange={e => setRotateX(parseInt(e.target.value))} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-500" />
        <input type="range" min="-180" max="180" value={rotateY} onChange={e => setRotateY(parseInt(e.target.value))} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-500" />
      </div>
    </div>
  );
}
