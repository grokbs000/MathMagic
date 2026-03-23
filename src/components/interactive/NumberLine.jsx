import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { Plus, Minus, RotateCcw, Info } from 'lucide-react';

export default function NumberLine() {
  const [pointX, setPointX] = useState(0); // Value from -10 to 10
  const [targetX, setTargetX] = useState(null);
  const [operation, setOperation] = useState('');
  
  const width = 600;
  const margin = 50;
  const totalRange = 20; // -10 to 10
  const step = (width - 2 * margin) / totalRange;

  const valueToPos = (val) => margin + (val + 10) * step;
  const posToValue = (pos) => Math.round((pos - margin) / step - 10);

  const svgRef = React.useRef(null);

  const handlePointerMove = (e) => {
    if (e.buttons !== 1 || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const newValue = posToValue(x);
    if (newValue >= -10 && newValue <= 10) {
      setPointX(newValue);
    }
  };

  const reset = () => {
    setPointX(0);
    setTargetX(null);
    setOperation('');
  };

  const applyJump = (amount) => {
    const newVal = pointX + amount;
    if (newVal >= -10 && newVal <= 10) {
      setTargetX(newVal);
      setOperation(`${pointX} ${amount >= 0 ? '+' : ''} ${amount} = ${newVal}`);
      // Animate jump then update pointX
      setTimeout(() => {
        setPointX(newVal);
        setTargetX(null);
      }, 600);
    }
  };

  return (
    <div className="flex flex-col items-center gap-10 w-full max-w-2xl px-8 py-12 bg-[#FDFBF7] rounded-[3rem] border-4 border-[#5D7B50]/10 shadow-xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#5D7B50]/5 rounded-full -mr-16 -mt-16" />
      
      {/* Title */}
      <div className="flex items-center gap-3 text-[#5D7B50] font-black mb-2 relative z-10">
        <div className="p-2 bg-[#5D7B50]/10 rounded-lg">
          <RotateCcw size={20} className="text-[#5D7B50]" />
        </div>
        <h3 className="font-serif text-xl tracking-tight">數線漫步實驗室</h3>
      </div>

      {/* Display */}
      <div className="text-center space-y-3 relative z-10">
        <div className="text-6xl font-mono font-black text-[#5D7B50] bg-white/60 backdrop-blur-sm px-8 py-4 rounded-2xl shadow-inner border-2 border-[#E6CC88]/30">
          {pointX}
        </div>
        <div className="h-6 text-[#5A6A5C] font-bold text-sm tracking-wide ghibli-text">
          {operation || "在森林小徑上滑動探索吧！"}
        </div>
      </div>

      {/* SVG Canvas */}
      <div className="relative w-full overflow-visible h-32 flex items-center z-10">
        <svg 
          ref={svgRef}
          width="100%" height="100%" viewBox={`0 0 ${width} 120`} 
          onPointerMove={handlePointerMove}
          className="overflow-visible touch-none cursor-crosshair"
        >
          {/* Main Axis Line */}
          <line 
            x1={margin} y1="60" x2={width - margin} y2="60" 
            stroke="#5D7B50" strokeWidth="4" strokeLinecap="round" strokeOpacity="0.3"
          />
          
          {/* Legend Arrows */}
          <path d={`M ${width - margin - 5} 50 L ${width - margin + 10} 60 L ${width - margin - 5} 70`} fill="none" stroke="#5D7B50" strokeWidth="3" strokeLinecap="round" />
          <path d={`M ${margin + 5} 50 L ${margin - 10} 60 L ${margin + 5} 70`} fill="none" stroke="#5D7B50" strokeWidth="3" strokeLinecap="round" />

          {/* Ticks and Labels */}
          {Array.from({ length: 21 }).map((_, i) => {
            const val = i - 10;
            const x = valueToPos(val);
            const isMajor = val % 5 === 0;
            return (
              <g key={val}>
                <line 
                  x1={x} y1={isMajor ? 45 : 52} x2={x} y2={isMajor ? 75 : 68} 
                  stroke={val === 0 ? '#A67C52' : '#5D7B50'} strokeWidth={val === 0 ? '4' : '2'} strokeOpacity={isMajor ? '0.6' : '0.2'}
                />
                {isMajor && (
                  <text 
                    x={x} y="105" textAnchor="middle" 
                    className={`text-sm font-black font-mono ${val === 0 ? 'fill-[#A67C52]' : 'fill-[#5D7B50]/60'}`}
                  >
                    {val}
                  </text>
                )}
              </g>
            );
          })}

          {/* Jump Animation (Arc) */}
          {targetX !== null && (
            <motion.path
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                d={`M ${valueToPos(pointX)} 60 Q ${(valueToPos(pointX) + valueToPos(targetX))/2} -20 ${valueToPos(targetX)} 60`}
                fill="none"
                stroke="#A67C52"
                strokeWidth="3"
                strokeDasharray="8,8"
            />
          )}

          {/* Point */}
          <motion.g
            animate={{ x: valueToPos(pointX) - valueToPos(0) }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
          >
            {/* Wooden Puck Shadow */}
            <circle cx={valueToPos(0)} cy="68" r="14" className="fill-black/5" />
            {/* Wooden Puck */}
            <circle cx={valueToPos(0)} cy="60" r="14" className="fill-[#A67C52]" />
            <circle cx={valueToPos(0)} cy="60" r="10" className="fill-[#8B6845] opacity-20" />
            <circle cx={valueToPos(0)} cy="60" r="5" className="fill-white/20" />
            
            {/* Marker */}
            <path d={`M ${valueToPos(0)} 40 L ${valueToPos(0)-6} 30 L ${valueToPos(0)+6} 30 Z`} fill="#A67C52" />
          </motion.g>
        </svg>
      </div>

      {/* Controls */}
      <div className="flex flex-col gap-6 w-full relative z-10">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[5, 2, 1, -1, -2, -5].map(amount => (
             <button
                key={amount}
                onClick={() => applyJump(amount)}
                className={`py-4 rounded-2xl font-black text-lg transition-all active:scale-95 shadow-lg flex items-center justify-center gap-1 border-b-4 ${
                    amount > 0 
                    ? 'bg-[#5D7B50] text-white border-[#3E5235] hover:bg-[#4A6240]' 
                    : 'bg-[#A67C52] text-white border-[#8B6845] hover:bg-[#8B6845]'
                }`}
             >
                {amount > 0 ? <Plus size={20} /> : <Minus size={20} />}
                {Math.abs(amount)}
             </button>
          ))}
          <button 
            onClick={reset}
            className="col-span-2 sm:col-span-1 py-4 rounded-2xl bg-white border-2 border-[#E6CC88] text-[#A67C52] font-black text-lg hover:bg-[#FDFBF7] transition-all active:scale-95 shadow-md flex items-center justify-center gap-2"
          >
            <RotateCcw size={20} /> 重置
          </button>
        </div>
      </div>

      {/* Teacher's Wisdom */}
      <div className="bg-[#F3E9D2] bg-opacity-80 rounded-[2rem] p-6 flex gap-4 border-2 border-[#E6CC88]/40 shadow-inner w-full relative z-10">
        <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shrink-0 shadow-sm">
          <Info size={24} className="text-[#A67C52]" />
        </div>
        <div className="space-y-1">
          <h5 className="font-serif font-black text-[#5A4A32]">老師的小提醒：</h5>
          <p className="text-sm text-[#5A4A32] font-bold leading-relaxed">
            向右跳動代表「加法」，像是在森林裡前進；向左跳動代表「減法」，是在往回走。在 0 的左邊，就是我們要認識的神祕「負數」區域喔！
          </p>
        </div>
      </div>
    </div>
  );
}
