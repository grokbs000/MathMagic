import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, RefreshCw, Home, Sparkles } from 'lucide-react';

export default function EquationVisualizer() {
  const [step, setStep] = useState(0);
  
  const steps = [
    {
      equation: "3x + 1 = 7",
      instruction: "今天我們要解出 x 是多少。首先，把 +1 搬到等號另一邊吧！",
      action: "搬移 +1",
      highlight: "+ 1"
    },
    {
      equation: "3x = 7 - 1",
      instruction: "看到沒？跨過等號後，+1 變身成了 -1。這就是『搬家變號』魔法！",
      action: "整理數字",
      highlight: "- 1"
    },
    {
      equation: "3x = 6",
      instruction: "右邊算出來是 6 了。現在要把 x 前面的 3 去掉，3 與 x 是相乘關係...",
      action: "去除係數 3",
      highlight: "3"
    },
    {
      equation: "x = 6 / 3",
      instruction: "相乘搬過去就變成相除！x 已經快要恢復自由了！",
      action: "最後計算",
      highlight: "/ 3"
    },
    {
      equation: "x = 2",
      instruction: "太棒了！我們抓到 x 了！x = 2 就是這個方程式的答案。",
      action: "重新開始",
      highlight: "2"
    }
  ];

  const nextStep = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      setStep(0);
    }
  };

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-md p-8 bg-[#FDFBF7] rounded-[2.5rem] border-4 border-[#5D7B50]/10 shadow-xl relative overflow-hidden">
      <div className="absolute top-0 left-0 w-24 h-24 bg-[#5D7B50]/5 rounded-full -ml-12 -mt-12" />
      
      <div className="flex items-center gap-2 text-[#5D7B50] font-black mb-2 relative z-10">
        <Sparkles size={22} className="text-[#E6CC88]" />
        <span className="font-serif text-lg tracking-wider">搬家魔法演示</span>
      </div>

      <div className="h-24 flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.9 }}
            className="text-4xl font-black text-[#2D362E] tracking-wider font-mono bg-white/60 backdrop-blur-sm px-10 py-5 rounded-2xl border-2 border-[#E6CC88]/30 shadow-inner"
          >
             {steps[step].equation.split(' ').map((part, i) => (
               <span key={i} className={steps[step].highlight.includes(part) ? "text-[#D97706] underline decoration-wavy underline-offset-8" : ""}>
                 {part}{' '}
               </span>
             ))}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="bg-[#F3E9D2] bg-opacity-50 p-6 rounded-2xl border border-[#E6CC88]/40 min-h-[110px] flex items-center justify-center text-center shadow-sm">
        <motion.p 
          key={step}
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }}
          className="text-[#5A4A32] font-bold leading-relaxed ghibli-text"
        >
          {steps[step].instruction}
        </motion.p>
      </div>

      <button
        onClick={nextStep}
        className="w-full py-4 bg-[#5D7B50] text-white rounded-2xl font-black hover:bg-[#4A6240] transition-all shadow-lg shadow-[#5D7B50]/20 flex items-center justify-center gap-2 group relative overflow-hidden"
      >
        <span className="relative z-10 flex items-center gap-2">
          {step === steps.length - 1 ? (
            <><RefreshCw size={20} /> 再看一次</>
          ) : (
            <>{steps[step].action} <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} /></>
          )}
        </span>
      </button>

      <div className="flex gap-2">
        {steps.map((_, i) => (
          <div 
            key={i} 
            className={`h-2 rounded-full transition-all ${i === step ? 'w-10 bg-[#5D7B50]' : 'w-2 bg-[#5D7B50]/10'}`}
          />
        ))}
      </div>
    </div>
  );
}
