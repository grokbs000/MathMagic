import React, { useState } from 'react';
import { motion } from 'framer-motion';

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
    <div className="flex flex-col items-center gap-6 w-full max-w-lg p-4">
      <div className="text-center space-y-2">
        <div className="text-2xl font-mono font-bold text-indigo-600 bg-indigo-50 px-4 py-2 rounded-xl border border-indigo-100 italic">
          y = {a.toFixed(1)}x² + {b.toFixed(1)}x + {c.toFixed(1)}
        </div>
        <p className="text-sm text-slate-500">頂點位置: ({vertexX.toFixed(1)}, {vertexY.toFixed(1)})</p>
      </div>

      <svg width={width} height={height} className="bg-white rounded-2xl border border-slate-200 shadow-inner overflow-hidden">
        {/* Grid Lines */}
        {Array.from({ length: 21 }).map((_, i) => (
          <React.Fragment key={i}>
            <line x1={0} y1={i * scale + (height/2 % scale)} x2={width} y2={i * scale + (height/2 % scale)} stroke="#f1f5f9" strokeWidth="1" />
            <line x1={i * scale + (width/2 % scale)} y1={0} x2={i * scale + (width/2 % scale)} y2={height} stroke="#f1f5f9" strokeWidth="1" />
          </React.Fragment>
        ))}
        {/* Axes */}
        <line x1={0} y1={height/2} x2={width} y2={height/2} stroke="#cbd5e1" strokeWidth="2" />
        <line x1={width/2} y1={0} x2={width/2} y2={height} stroke="#cbd5e1" strokeWidth="2" />

        {/* Parabola */}
        <motion.path
          d={pathData}
          fill="none"
          stroke="#4f46e5"
          strokeWidth="3"
          strokeLinecap="round"
          animate={{ d: pathData }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        />

        {/* Vertex Point */}
        <circle cx={toX(vertexX)} cy={toY(vertexY)} r="6" fill="#ef4444" shadow-lg />
      </svg>

      <div className="w-full space-y-4 px-6">
        <ControlSlider label="a (拋物線開口)" value={a} min={-1} max={1} step={0.1} onChange={setA} />
        <ControlSlider label="b (左右對稱軸)" value={b} min={-5} max={5} step={0.5} onChange={setB} />
        <ControlSlider label="c (上下平移)" value={c} min={-5} max={5} step={0.5} onChange={setC} />
      </div>
    </div>
  );
}

function ControlSlider({ label, value, min, max, step, onChange }) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs font-bold text-slate-500">
        <span>{label}</span>
        <span>{value.toFixed(1)}</span>
      </div>
      <input 
        type="range" min={min} max={max} step={step} value={value} 
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
      />
    </div>
  );
}
