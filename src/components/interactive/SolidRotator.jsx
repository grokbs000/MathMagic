import React, { useState } from 'react';
import { Info, Rotate3d } from 'lucide-react';

export default function SolidRotator() {
  const [rotateX, setRotateX] = useState(-25);
  const [rotateY, setRotateY] = useState(45);

  return (
    <div className="flex flex-col items-center gap-10 w-full max-w-lg p-10 bg-[#FDFBF7] rounded-[3rem] border-4 border-[#5D7B50]/10 shadow-xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#5D7B50]/5 rounded-full -mr-16 -mt-16" />
      
      {/* Title */}
      <div className="flex items-center gap-3 text-[#5D7B50] font-black mb-2 relative z-10 font-serif">
        <Rotate3d size={24} />
        <h3 className="text-xl tracking-tight">古代遺物 3D 觀察鏡</h3>
      </div>

      <div className="text-center space-y-2 relative z-10">
        <p className="text-sm text-[#5A6A5C] font-black italic">撥動滑桿旋轉這件來自森林深處的古老立方體吧！</p>
      </div>

      <div className="perspective-1000 h-64 flex items-center justify-center relative z-20">
        <div 
          className="relative w-32 h-32 preserve-3d transition-transform duration-300"
          style={{ transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)` }}
        >
          {/* Faces with ancient textures */}
          <div className="absolute inset-0 bg-[#5D7B50]/30 border-4 border-[#3E5235] flex items-center justify-center text-[#2D362E] font-black text-xl font-serif translate-z-16 bg-opacity-40 backdrop-blur-sm shadow-lg">前</div>
          <div className="absolute inset-0 bg-[#5D7B50]/30 border-4 border-[#3E5235] flex items-center justify-center text-[#2D362E] font-black text-xl font-serif -translate-z-16 rotate-y-180 bg-opacity-40 backdrop-blur-sm shadow-lg">後</div>
          <div className="absolute inset-0 bg-[#A67C52]/30 border-4 border-[#8B6845] flex items-center justify-center text-[#2D362E] font-black text-xl font-serif -translate-y-16 rotate-x-90 bg-opacity-40 backdrop-blur-sm shadow-lg">上</div>
          <div className="absolute inset-0 bg-[#A67C52]/30 border-4 border-[#8B6845] flex items-center justify-center text-[#2D362E] font-black text-xl font-serif translate-y-16 -rotate-x-90 bg-opacity-40 backdrop-blur-sm shadow-lg">下</div>
          <div className="absolute inset-0 bg-[#D97706]/30 border-4 border-[#B45309] flex items-center justify-center text-[#2D362E] font-black text-xl font-serif -translate-x-16 -rotate-y-90 bg-opacity-40 backdrop-blur-sm shadow-lg">左</div>
          <div className="absolute inset-0 bg-[#D97706]/30 border-4 border-[#B45309] flex items-center justify-center text-[#2D362E] font-black text-xl font-serif translate-x-16 rotate-y-90 bg-opacity-40 backdrop-blur-sm shadow-lg">右</div>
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

      <div className="w-full space-y-6 px-4 z-10">
        <div className="space-y-3">
          <p className="text-[10px] font-black text-[#5D7B50] uppercase tracking-widest text-center">上下旋轉 (X-Axis)</p>
          <input type="range" min="-180" max="180" value={rotateX} onChange={e => setRotateX(parseInt(e.target.value))} className="w-full h-2 bg-[#E6CC88]/20 rounded-lg appearance-none cursor-pointer accent-[#5D7B50]" />
        </div>
        <div className="space-y-3">
          <p className="text-[10px] font-black text-[#A67C52] uppercase tracking-widest text-center">左右旋轉 (Y-Axis)</p>
          <input type="range" min="-180" max="180" value={rotateY} onChange={e => setRotateY(parseInt(e.target.value))} className="w-full h-2 bg-[#E6CC88]/20 rounded-lg appearance-none cursor-pointer accent-[#A67C52]" />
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
            這是一個正方體。它有 6 個面、12 條邊和 8 個頂點。試著旋轉看看，不管怎麼轉，這些數量都不會變喔！這是看穿空間魔法的第一步。
          </p>
        </div>
      </div>
    </div>
  );
}
