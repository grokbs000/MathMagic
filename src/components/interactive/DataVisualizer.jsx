import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { RefreshCw, Calculator, BarChart2 } from 'lucide-react';

export default function DataVisualizer() {
  const [data, setData] = useState([
    { label: 'A', value: 30, color: '#3b82f6' },
    { label: 'B', value: 45, color: '#10b981' },
    { label: 'C', value: 25, color: '#f59e0b' },
    { label: 'D', value: 60, color: '#ef4444' },
    { label: 'E', value: 15, color: '#8b5cf6' }
  ]);

  const updateValue = (index, newVal) => {
    setData(prev => prev.map((d, i) => i === index ? { ...d, value: Math.max(0, Math.min(100, newVal)) } : d));
  };

  const randomize = () => {
    setData(prev => prev.map(d => ({ ...d, value: Math.floor(Math.random() * 91) + 5 })));
  };

  const stats = useMemo(() => {
    const values = data.map(d => d.value).sort((a, b) => a - b);
    const sum = values.reduce((a, b) => a + b, 0);
    const mean = sum / values.length;
    const median = values[Math.floor(values.length / 2)];
    return { mean: mean.toFixed(1), median };
  }, [data]);

  return (
    <div className="flex flex-col items-center gap-10 w-full max-w-xl p-8 bg-white rounded-3xl shadow-xl border border-slate-100">
      <div className="flex justify-between items-center w-full">
        <h3 className="font-bold text-slate-800 flex items-center gap-2">
          <BarChart2 className="text-brand-500" size={20} />
          統計分佈實驗室
        </h3>
        <button 
          onClick={randomize}
          className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400 hover:text-brand-600"
        >
          <RefreshCw size={20} />
        </button>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-2 gap-4 w-full">
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex flex-col items-center">
          <div className="text-[10px] uppercase font-bold text-slate-400 mb-1">平均值 (Mean)</div>
          <div className="text-3xl font-black text-slate-800">{stats.mean}</div>
        </div>
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex flex-col items-center">
          <div className="text-[10px] uppercase font-bold text-slate-400 mb-1">中位數 (Median)</div>
          <div className="text-3xl font-black text-slate-800">{stats.median}</div>
        </div>
      </div>

      {/* Chart */}
      <div className="w-full h-48 flex items-end justify-between px-6 border-b-2 border-slate-100 gap-3">
        {data.map((d, i) => (
          <div key={i} className="flex-1 flex flex-col items-center group relative h-full justify-end">
            <motion.div 
              layout
              initial={{ height: 0 }}
              animate={{ height: `${d.value}%` }}
              className="w-full rounded-t-xl shadow-md relative group-hover:brightness-110 transition-all"
              style={{ backgroundColor: d.color }}
            >
              <div className="absolute -top-8 left-0 right-0 text-center text-xs font-bold text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
                {d.value}
              </div>
            </motion.div>
            <span className="mt-3 text-sm font-black text-slate-400">{d.label}</span>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="w-full space-y-4 pt-4 border-t border-slate-50">
        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2 mb-4">
          <Calculator size={14} /> 數據調整
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
          {data.map((d, i) => (
            <div key={i} className="space-y-1">
              <div className="flex justify-between text-[11px] font-bold text-slate-500">
                <span>組別 {d.label}</span>
                <span>{d.value}</span>
              </div>
              <input 
                type="range" min="0" max="100" value={d.value} 
                onChange={(e) => updateValue(i, parseInt(e.target.value))}
                className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer"
                style={{ accentColor: d.color }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
