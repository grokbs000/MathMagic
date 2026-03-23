import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Info } from 'lucide-react';

export default function QuadraticPlotter() {
  const [a, setA] = useState(0.2);
  const [b, setB] = useState(0);
  const [c, setC] = useState(0);

  const width = 400;
  const height = 350;
  const scale = 20; // 1 unit = 20px

  const toX = (val) => width / 2 + val * scale;
  const toY = (val) => height / 2 - val * scale;

  // Generate path for the parabola
  const plotPoints = [];
  for (let x = -10; x <= 10; x += 0.2) {
    const y = a * x * x + b * x + c;
    plotPoints.push(`${toX(x)},${toY(y)}`);
  }
  const pathData = `M ${plotPoints.join(' L ')}`;

  // Find vertex: x = -b / (2a)
  const vertexX = (a === 0) ? 0 : -b / (2 * a);
  const vertexY = a * vertexX * vertexX + b * vertexX + c;

  return (
    <div className="flex flex-col items-center gap-10 w-full max-w-lg p-10 bg-[#FDFBF7] rounded-[3rem] border-4 border-[#5D7B50]/10 shadow-xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#5D7B50]/5 rounded-full -mr-16 -mt-16" />
      
      {/* Title */}
      <div className="flex items-center gap-3 text-[#5D7B50] font-black mb-2 relative z-10 font-serif">
        <h3 className="text-xl tracking-tight">二次函數森林實驗室</h3>
      </div>

      <div className="text-center space-y-3 relative z-10 w-full">
        <div className="text-3xl font-mono font-black text-[#5D7B50] bg-white/60 backdrop-blur-sm px-8 py-4 rounded-2xl border-2 border-[#E6CC88]/30 shadow-inner inline-block">
          y = {a.toFixed(1)}x² + {b.toFixed(1)}x + {c.toFixed(1)}
        </div>
        <p className="text-sm text-[#5A6A5C] font-black">頂點: ({vertexX.toFixed(1)}, {vertexY.toFixed(1)})</p>
      </div>

      <div className="relative bg-white/40 backdrop-blur-sm p-2 rounded-[2.5rem] border-2 border-[#E6CC88]/20 shadow-xl overflow-hidden z-10">
        <svg width={width} height={height} className="overflow-hidden">
            {/* Grid Lines */}
            {Array.from({ length: 21 }).map((_, i) => (
            <React.Fragment key={i}>
                <line x1={0} y1={i * scale + (height/2 % scale)} x2={width} y2={i * scale + (height/2 % scale)} stroke="#E6CC88" strokeWidth="1" strokeOpacity="0.2" />
                <line x1={i * scale + (width/2 % scale)} y1={0} x2={i * scale + (width/2 % scale)} y2={height} stroke="#E6CC88" strokeWidth="1" strokeOpacity="0.2" />
            </React.Fragment>
            ))}
            {/* Axes */}
            <line x1={0} y1={height/2} x2={width} y2={height/2} stroke="#5D7B50" strokeWidth="3" strokeOpacity="0.3" />
            <line x1={width/2} y1={0} x2={width/2} y2={height} stroke="#5D7B50" strokeWidth="3" strokeOpacity="0.3" />

            {/* Parabola */}
            <motion.path
            d={pathData}
            fill="none"
            stroke="#5D7B50"
            strokeWidth="4"
            strokeLinecap="round"
            animate={{ d: pathData }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />

            {/* Vertex Point */}
            <motion.circle 
                animate={{ cx: toX(vertexX), cy: toY(vertexY) }}
                r="8" fill="#A67C52" className="shadow-lg" 
            />
            <motion.circle 
                animate={{ cx: toX(vertexX), cy: toY(vertexY) }}
                r="12" fill="#A67C52" fillOpacity="0.2"
            />
        </svg>
      </div>

      <div className="w-full space-y-8 relative z-10 px-4">
        <ControlSlider label="a - 決定開口胖瘦" value={a} min={-1} max={1} step={0.1} onChange={setA} color="#5D7B50" />
        <ControlSlider label="b - 決定左右移動" value={b} min={-5} max={5} step={0.5} onChange={setB} color="#A67C52" />
        <ControlSlider label="c - 決定上下高低" value={c} min={-5} max={5} step={0.5} onChange={setC} color="#5D7B50" />
      </div>

      {/* Teacher's Wisdom */}
      <div className="bg-[#F3E9D2] bg-opacity-80 rounded-[2rem] p-6 flex gap-4 border-2 border-[#E6CC88]/40 shadow-inner w-full relative z-10 text-left">
        <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shrink-0 shadow-sm">
          <Info size={24} className="text-[#A67C52]" />
        </div>
        <div className="space-y-1">
          <h5 className="font-serif font-black text-[#5A4A32]">老師的小提醒：</h5>
          <p className="text-sm text-[#5A4A32] font-bold leading-relaxed">
            二次函數就像山谷或山丘。 a 是正的開口向上（像碗）， a 是負的開口向下（像山）。頂點就是這整條線最特別的轉折點喔！
          </p>
        </div>
      </div>
    </div>
  );
}

function ControlSlider({ label, value, min, max, step, onChange, color }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-xs font-black text-[#5A6A5C] uppercase tracking-widest">
        <span className="font-serif">{label}</span>
        <span className="text-[#5D7B50] font-mono">{value.toFixed(1)}</span>
      </div>
      <input 
        type="range" min={min} max={max} step={step} value={value} 
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full h-2 bg-[#E6CC88]/20 rounded-lg appearance-none cursor-pointer"
        style={{ accentColor: color }}
      />
    </div>
  );
}
