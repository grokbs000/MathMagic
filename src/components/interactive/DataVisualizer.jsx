import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Info, RefreshCw, BarChart2, Calculator } from 'lucide-react';

export default function DataVisualizer() {
  const [data, setData] = useState([
    { label: '森林', value: 30, color: '#5D7B50' },
    { label: '湖泊', value: 45, color: '#4B7C8F' },
    { label: '山丘', value: 25, color: '#A67C52' },
    { label: '花園', value: 60, color: '#D97706' },
    { label: '溪流', value: 15, color: '#7E916F' }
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
    <div className="flex flex-col items-center gap-10 w-full max-w-xl p-10 bg-[#FDFBF7] rounded-[3rem] border-4 border-[#5D7B50]/10 shadow-xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#5D7B50]/5 rounded-full -mr-16 -mt-16" />
      
      <div className="flex justify-between items-center w-full z-10">
        <h3 className="font-serif font-black text-[#5D7B50] flex items-center gap-2 text-xl">
          <BarChart2 size={24} />
          森林普查數據實驗室
        </h3>
        <button 
          onClick={randomize}
          className="p-3 bg-white/60 hover:bg-white rounded-2xl border border-[#E6CC88]/20 transition-all text-[#A67C52] active:scale-90 shadow-sm"
        >
          <RefreshCw size={20} />
        </button>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-2 gap-6 w-full z-10">
        <div className="bg-white/40 backdrop-blur-sm p-6 rounded-[2rem] border-2 border-[#E6CC88]/20 flex flex-col items-center shadow-inner">
          <div className="text-[10px] uppercase font-black text-[#5A6A5C] mb-2 tracking-widest">平均值 (Mean)</div>
          <div className="text-4xl font-mono font-black text-[#5D7B50]">{stats.mean}</div>
        </div>
        <div className="bg-white/40 backdrop-blur-sm p-6 rounded-[2rem] border-2 border-[#E6CC88]/20 flex flex-col items-center shadow-inner">
          <div className="text-[10px] uppercase font-black text-[#5A6A5C] mb-2 tracking-widest">中位數 (Median)</div>
          <div className="text-4xl font-mono font-black text-[#A67C52]">{stats.median}</div>
        </div>
      </div>

      {/* Chart */}
      <div className="w-full h-56 flex items-end justify-between px-8 border-b-4 border-[#5D7B50]/10 gap-4 z-10 relative group">
        {data.map((d, i) => (
          <div key={i} className="flex-1 flex flex-col items-center group relative h-full justify-end">
            <motion.div 
              layout
              initial={{ height: 0 }}
              animate={{ height: `${d.value}%` }}
              className="w-full rounded-t-2xl shadow-lg relative group-hover:brightness-105 transition-all border-x-2 border-t-2 border-[#3E5235]/10"
              style={{ backgroundColor: d.color }}
            >
              <div className="absolute -top-10 left-0 right-0 text-center text-xs font-black text-[#5D7B50] opacity-0 group-hover:opacity-100 transition-opacity bg-white/80 rounded-full py-1 shadow-sm">
                {d.value}
              </div>
            </motion.div>
            <span className="mt-4 text-xs font-black text-[#5A6A5C] uppercase tracking-tighter mb-[-12px]">{d.label}</span>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="w-full space-y-6 pt-6 z-10">
        <div className="text-[10px] font-black text-[#A67C52] uppercase tracking-[0.2em] flex items-center gap-2 mb-4">
          <Calculator size={14} /> 手動調整森林資源
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-6">
          {data.map((d, i) => (
            <div key={i} className="space-y-3">
              <div className="flex justify-between text-[11px] font-black text-[#5D7B50] uppercase">
                <span className="font-serif">{d.label}</span>
                <span className="font-mono text-sm">{d.value}</span>
              </div>
              <input 
                type="range" min="0" max="100" value={d.value} 
                onChange={(e) => updateValue(i, parseInt(e.target.value))}
                className="w-full h-2 bg-[#E6CC88]/20 rounded-lg appearance-none cursor-pointer"
                style={{ accentColor: d.color }}
              />
            </div>
          ))}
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
            統計是為了解讀大自然的規律。平均值（Mean）代表大家的平衡點，而中位數（Median）則是站在隊伍正中間的那個人。當有極端巨大的數值出現時，中位數通常更具參考價值喔！
          </p>
        </div>
      </div>
    </div>
  );
}
