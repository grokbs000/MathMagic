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
    <div className="flex flex-col items-center gap-12 w-full max-w-2xl px-4 py-10">
      {/* Display */}
      <div className="text-center space-y-2">
        <div className="text-5xl font-mono font-bold text-brand-600 bg-brand-50 px-6 py-3 rounded-2xl shadow-inner border border-brand-100">
          {pointX}
        </div>
        <div className="h-6 text-slate-400 font-medium">
          {operation || "在數線上滑動或點擊按鈕探索"}
        </div>
      </div>

      {/* SVG Canvas */}
      <div className="relative w-full overflow-visible h-32 flex items-center">
        <svg 
          ref={svgRef}
          width="100%" height="100%" viewBox={`0 0 ${width} 120`} 
          onPointerMove={handlePointerMove}
          className="overflow-visible touch-none cursor-crosshair"
        >
          {/* Main Axis Line */}
          <line 
            x1={margin} y1="60" x2={width - margin} y2="60" 
            stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" 
          />
          
          {/* Legend Arrows */}
          <path d={`M ${width - margin - 5} 50 L ${width - margin + 10} 60 L ${width - margin - 5} 70`} fill="none" stroke="#94a3b8" strokeWidth="2" />
          <path d={`M ${margin + 5} 50 L ${margin - 10} 60 L ${margin + 5} 70`} fill="none" stroke="#94a3b8" strokeWidth="2" />

          {/* Ticks and Labels */}
          {Array.from({ length: 21 }).map((_, i) => {
            const val = i - 10;
            const x = valueToPos(val);
            const isMajor = val % 5 === 0;
            return (
              <g key={val}>
                <line 
                  x1={x} y1={isMajor ? 48 : 55} x2={x} y2={isMajor ? 72 : 65} 
                  stroke={val === 0 ? '#334cff' : '#94a3b8'} strokeWidth={val === 0 ? '3' : '1.5'} 
                />
                {isMajor && (
                  <text 
                    x={x} y="95" textAnchor="middle" 
                    className={`text-xs font-bold font-mono ${val === 0 ? 'fill-brand-600' : 'fill-slate-400'}`}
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
                d={`M ${valueToPos(pointX)} 60 Q ${(valueToPos(pointX) + valueToPos(targetX))/2} 0 ${valueToPos(targetX)} 60`}
                fill="none"
                stroke="#334cff"
                strokeWidth="2"
                strokeDasharray="5,5"
            />
          )}

          {/* Point */}
          <motion.g
            animate={{ x: valueToPos(pointX) - valueToPos(0) }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
          >
            <circle cx={valueToPos(0)} cy="60" r="12" className="fill-brand-600 shadow-xl" />
            <circle cx={valueToPos(0)} cy="60" r="16" className="fill-brand-600/20" />
            
            {/* Tooltip on hover */}
            <g className="pointer-events-none">
                <rect x={valueToPos(0) - 15} y="25" width="30" height="20" rx="4" className="fill-slate-900" />
                <text x={valueToPos(0)} y="39" textAnchor="middle" className="fill-white text-[10px] font-bold">{pointX}</text>
            </g>
          </motion.g>
        </svg>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap justify-center gap-4">
        {[1, 2, 5].map(v => (
          <button 
            key={v}
            onClick={() => applyJump(v)}
            className="flex items-center gap-1 px-4 py-2 bg-emerald-50 text-emerald-700 rounded-lg hover:bg-emerald-100 transition-colors font-bold"
          >
            <Plus size={16} /> {v}
          </button>
        ))}
        {[-1, -2, -5].map(v => (
          <button 
            key={v}
            onClick={() => applyJump(v)}
            className="flex items-center gap-1 px-4 py-2 bg-rose-50 text-rose-700 rounded-lg hover:bg-rose-100 transition-colors font-bold"
          >
            <Minus size={16} /> {Math.abs(v)}
          </button>
        ))}
        <button 
          onClick={reset}
          className="flex items-center gap-1 px-4 py-2 bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200 transition-colors font-bold"
        >
          <RotateCcw size={16} /> 重置
        </button>
      </div>

      {/* Educational Tooltip */}
      <div className="bg-amber-50 rounded-xl p-4 flex gap-3 border border-amber-100">
        <div className="text-amber-500"><Info size={20} /></div>
        <p className="text-sm text-amber-800">
          <strong>老師的小提醒：</strong> 向右跳動是「加法」，向左跳動是「減法」。在 0 的左邊就是「負數」喔！
        </p>
      </div>

      {/* Controls */}
      <div className="flex flex-col gap-6 w-full">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[1, 2, 5, -1, -2, -5].sort((a,b) => b-a).map(amount => (
             <button
                key={amount}
                onClick={() => applyJump(amount)}
                className={`py-3 rounded-xl font-bold transition-all active:scale-95 shadow-sm border ${
                    amount > 0 
                    ? 'bg-blue-50 text-blue-600 border-blue-100 hover:bg-blue-100' 
                    : 'bg-rose-50 text-rose-600 border-rose-100 hover:bg-rose-100'
                }`}
             >
                {amount > 0 ? '+' : ''}{amount}
             </button>
          ))}
          <button 
            onClick={reset}
            className="col-span-2 sm:col-span-1 py-3 rounded-xl bg-slate-100 text-slate-600 font-bold border border-slate-200 hover:bg-slate-200 transition-all active:scale-95"
          >
            歸零
          </button>
        </div>
        
        <div className="bg-slate-50 p-4 rounded-xl text-sm text-slate-500 border border-slate-100 italic">
          <strong>提示：</strong> 您可以直接在數線上拖動圓點，或使用上方的按鈕進行加減運算演示。
        </div>
      </div>
    </div>
  );
}
