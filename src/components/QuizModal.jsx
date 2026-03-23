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
            className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="bg-brand-600 p-6 text-white flex justify-between items-center">
              <div>
                <h3 className="text-xl font-bold">{chapterTitle} - 實力挑戰</h3>
                {!showResult && <p className="text-brand-100 text-sm">問題 {currentQuestion + 1} / {quizData.length}</p>}
              </div>
              <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-full transition-colors">
                <X size={24} />
              </button>
            </div>

            <div className="p-8 max-h-[80vh] overflow-y-auto">
              {!showResult ? (
                quizData.length > 0 ? (
                  <div className="space-y-6">
                    <h4 className="text-xl font-bold text-slate-800 leading-tight">
                      {currentQuizItem.question}
                    </h4>
                    
                    <div className="grid gap-3">
                      {currentQuizItem.options.map((option, i) => (
                        <button
                          key={i}
                          onClick={() => handleOptionClick(i)}
                          disabled={selectedOption !== null}
                          className={`w-full p-4 rounded-2xl text-left font-medium transition-all flex justify-between items-center border-2 ${
                            selectedOption === i 
                              ? (isCorrect ? 'bg-emerald-50 border-emerald-500 text-emerald-700' : 'bg-rose-50 border-rose-500 text-rose-700')
                              : (selectedOption !== null && i === currentQuizItem.answer ? 'bg-emerald-50 border-emerald-500 text-emerald-700 font-bold' : 'bg-slate-50 border-slate-100 hover:border-brand-200 text-slate-700')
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
                          className={`p-5 rounded-2xl border-l-4 ${
                            isCorrect ? 'bg-emerald-50 border-emerald-500 text-emerald-800' : 'bg-rose-50 border-rose-500 text-rose-800'
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <Lightbulb className={isCorrect ? "text-emerald-500 shrink-0" : "text-rose-500 shrink-0"} size={20} />
                            <div>
                                <p className="font-bold mb-1">{isCorrect ? '太棒了！答對囉！' : '哎呀，沒關係，老師來教你：'}</p>
                                <p className="text-sm leading-relaxed">{currentQuizItem.explanation || "這題測驗你的基本觀念，再接再厲！"}</p>
                            </div>
                          </div>
                          <button 
                            onClick={handleNext}
                            className="mt-4 w-full py-3 bg-brand-600 text-white rounded-xl font-bold hover:bg-brand-700 transition-shadow shadow-lg shadow-brand-200 flex items-center justify-center gap-2"
                          >
                            {currentQuestion < quizData.length - 1 ? '下一題' : '查看結果'} <ArrowRight size={18} />
                          </button>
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
                <div className="text-center space-y-6 py-4">
                  <div className="inline-flex p-6 bg-brand-50 rounded-full text-brand-600 mb-2">
                    <Trophy size={64} />
                  </div>
                  <div>
                    <h4 className="text-3xl font-black text-slate-900">恭喜完成挑戰！</h4>
                    <p className="text-slate-500 mt-2">你的得分：<span className="font-bold text-brand-600">{score} / {quizData.length}</span></p>
                  </div>
                  
                  <div className="flex gap-4">
                    <button 
                      onClick={resetQuiz}
                      className="flex-1 py-4 bg-slate-100 rounded-2xl font-bold text-slate-700 hover:bg-slate-200 transition-colors flex items-center justify-center gap-2"
                    >
                      <RefreshCw size={20} /> 再次挑戰
                    </button>
                    <button 
                      onClick={onClose}
                      className="flex-1 py-4 bg-brand-600 text-white rounded-2xl font-bold hover:bg-brand-700 transition-colors shadow-lg shadow-brand-200"
                    >
                      返回課程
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
