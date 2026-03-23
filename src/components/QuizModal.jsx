import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, XCircle, Trophy, RefreshCw, ArrowRight, Lightbulb } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function QuizModal({ isOpen, onClose, quizData, chapterTitle }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);
  const [explStep, setExplStep] = useState(0);

  if (!isOpen || !quizData) return null;

  const handleOptionClick = (index) => {
    if (selectedOption !== null) return;
    
    setSelectedOption(index);
    const correct = index === quizData[currentQuestion].answer;
    setIsCorrect(correct);
    if (correct) setScore(score + 1);
  };

  const handleNext = () => {
    if (currentQuestion < quizData.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
      setIsCorrect(null);
      setExplStep(0);
    } else {
      setShowResult(true);
      const finalScore = score;
      if (finalScore === quizData.length) {
        confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
      }
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setSelectedOption(null);
    setIsCorrect(null);
  };

  const currentQuizItem = quizData[currentQuestion];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />
          
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-lg bg-[#FDFBF7] rounded-[2.5rem] shadow-2xl overflow-hidden border-4 border-[#5D7B50]/10"
          >
            {/* Header */}
            <div className="bg-[#5D7B50] p-6 text-white flex justify-between items-center relative overflow-hidden">
              {/* Decorative Leaf Pattern or subtle gradient */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16" />
              
              <div className="relative z-10">
                <h3 className="text-xl font-black font-serif tracking-tight">{chapterTitle} · 森林挑戰</h3>
                {!showResult && <p className="text-white/80 text-xs font-bold mt-1 uppercase tracking-widest">問題 {currentQuestion + 1} / {quizData.length}</p>}
              </div>
              <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-full transition-colors relative z-10">
                <X size={24} />
              </button>
            </div>

            <div className="p-8 max-h-[80vh] overflow-y-auto">
              {!showResult ? (
                quizData.length > 0 ? (
                  <div className="space-y-6">
                    <h4 className="text-2xl font-black text-[#2D362E] leading-tight font-serif">
                      {currentQuizItem.question}
                    </h4>
                    
                    <div className="grid gap-3">
                      {currentQuizItem.options.map((option, i) => (
                        <button
                          key={i}
                          onClick={() => handleOptionClick(i)}
                          disabled={selectedOption !== null}
                          className={`w-full p-5 rounded-2xl text-left font-bold transition-all flex justify-between items-center border-2 shadow-sm ${
                            selectedOption === i 
                              ? (isCorrect ? 'bg-[#EBF2E8] border-[#5D7B50] text-[#2D362E]' : 'bg-[#FFF0F0] border-rose-400 text-rose-900')
                              : (selectedOption !== null && i === currentQuizItem.answer ? 'bg-[#EBF2E8] border-[#5D7B50] text-[#2D362E] ring-2 ring-[#5D7B50]/20' : 'bg-white border-white hover:border-[#E6CC88] text-slate-600')
                          }`}
                        >
                          <span>{option}</span>
                          {selectedOption === i && (
                            isCorrect ? <CheckCircle2 className="text-emerald-500" /> : <XCircle className="text-rose-500" />
                          )}
                          {selectedOption !== null && i === currentQuizItem.answer && i !== selectedOption && (
                            <CheckCircle2 className="text-emerald-500 opacity-50" />
                          )}
                        </button>
                      ))}
                    </div>

                    {/* Instant Feedback & Explanation */}
                    <AnimatePresence>
                      {selectedOption !== null && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`p-6 rounded-[2rem] border-2 ${
                            isCorrect ? 'bg-[#F3E9D2] border-[#E6CC88] text-[#5A4A32]' : 'bg-[#FFF0F0] border-rose-200 text-rose-900'
                          } shadow-inner bg-opacity-60 backdrop-blur-sm`}
                        >
                          <div className="flex items-start gap-3">
                            <Lightbulb className={isCorrect ? "text-emerald-500 shrink-0" : "text-rose-500 shrink-0"} size={20} />
                            <div className="flex-1 overflow-hidden">
                                <p className="font-bold mb-1">{isCorrect ? '太棒了！答對囉！' : '哎呀，沒關係，老師來教你：'}</p>
                                
                                <div className="relative min-h-[60px]">
                                  <AnimatePresence mode="wait">
                                    <motion.div
                                      key={explStep}
                                      initial={{ opacity: 0, x: 20 }}
                                      animate={{ opacity: 1, x: 0 }}
                                      exit={{ opacity: 0, x: -20 }}
                                      transition={{ duration: 0.2 }}
                                    >
                                      <p className="text-sm leading-relaxed text-slate-700">
                                        {Array.isArray(currentQuizItem.explanation) 
                                          ? currentQuizItem.explanation[explStep]
                                          : (currentQuizItem.explanation || "這題測驗你的基本觀念，再接再厲！")
                                        }
                                      </p>
                                    </motion.div>
                                  </AnimatePresence>
                                </div>

                            {Array.isArray(currentQuizItem.explanation) && (
                                  <div className="flex gap-1.5 mt-3 mb-1">
                                    {currentQuizItem.explanation.map((_, i) => (
                                      <div key={i} className={`h-1.5 rounded-full transition-all ${i === explStep ? 'w-6 bg-[#5D7B50]' : 'w-2 bg-[#5D7B50]/20'}`} />
                                    ))}
                                  </div>
                                )}
                            </div>
                          </div>

                          <div className="flex gap-3 mt-5">
                            {Array.isArray(currentQuizItem.explanation) && explStep < currentQuizItem.explanation.length - 1 ? (
                              <button 
                                onClick={() => setExplStep(explStep + 1)}
                                className="w-full py-4 bg-[#5D7B50] text-white rounded-2xl font-black hover:bg-[#4A6240] transition-all shadow-lg shadow-[#5D7B50]/20 flex items-center justify-center gap-2"
                              >
                                下一步 <ArrowRight size={20} />
                              </button>
                            ) : (
                              <button 
                                onClick={handleNext}
                                className="w-full py-4 bg-[#A67C52] text-white rounded-2xl font-black hover:bg-[#8B6845] transition-all shadow-lg shadow-[#A67C52]/20 flex items-center justify-center gap-2"
                              >
                                {currentQuestion < quizData.length - 1 ? '下一題' : '查看結果'} <ArrowRight size={20} />
                              </button>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <div className="text-center py-10 space-y-4">
                     <div className="flex justify-center text-slate-200"><XCircle size={64} /></div>
                     <h4 className="text-xl font-bold text-slate-400">目前本章節尚無測驗</h4>
                     <p className="text-sm text-slate-400">請先體驗動態演示，測驗即將推出！</p>
                     <button onClick={onClose} className="btn-primary mt-4">返回課程</button>
                  </div>
                )
              ) : (
                <div className="text-center space-y-8 py-6">
                  <div className="inline-flex p-8 bg-[#E6CC88]/20 rounded-full text-[#A67C52] relative">
                    <Trophy size={80} />
                    <motion.div 
                        initial={{ scale: 0 }} animate={{ scale: 1.2 }} 
                        className="absolute -top-2 -right-2 bg-[#5D7B50] text-white p-2 rounded-full shadow-lg"
                    >
                        <CheckCircle2 size={24} />
                    </motion.div>
                  </div>
                  <div>
                    <h4 className="text-4xl font-black text-[#2D362E] font-serif">完成挑戰！</h4>
                    <p className="text-[#5A6A5C] mt-3 font-bold text-lg">獲得了森林的智慧：<span className="text-3xl text-[#5D7B50] mx-2">{score} / {quizData.length}</span></p>
                  </div>
                  
                  <div className="flex flex-col gap-4">
                    <button 
                      onClick={resetQuiz}
                      className="w-full py-4 bg-white border-2 border-[#E6CC88] rounded-2xl font-black text-[#A67C52] hover:bg-[#FDFBF7] transition-all flex items-center justify-center gap-2"
                    >
                      <RefreshCw size={20} /> 再次挑戰
                    </button>
                    <button 
                      onClick={onClose}
                      className="w-full py-4 bg-[#5D7B50] text-white rounded-2xl font-black hover:bg-[#4A6240] transition-all shadow-xl shadow-[#5D7B50]/20"
                    >
                      帶著智慧前行
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
