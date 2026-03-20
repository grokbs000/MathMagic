import React, { useState } from 'react';
import { ChevronRight, ChevronDown, GraduationCap, Calculator, Ruler, Shapes, BarChart3, Package } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import curriculum from '../data/curriculum.json';

const gradeIcons = {
  7: Calculator,
  8: Shapes,
  9: Ruler
};

export default function Sidebar({ isOpen, onClose }) {
  const [expandedGrades, setExpandedGrades] = useState(['7', '8', '9']);

  const toggleGrade = (gradeId) => {
    setExpandedGrades(prev => 
      prev.includes(gradeId) ? prev.filter(id => id !== gradeId) : [...prev, gradeId]
    );
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-[#2D362E]/40 backdrop-blur-sm lg:hidden transition-opacity duration-300"
          onClick={onClose}
        />
      )}

      <aside className={`
        fixed inset-y-0 left-0 z-50 w-80 bg-[#FAFAF5] shadow-2xl transform transition-all duration-300 ease-in-out
        lg:translate-x-0 lg:static lg:block lg:shadow-none lg:bg-[#FAFAF5]/50 lg:border-r lg:border-[#5D7B50]/10
        ${isOpen ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0 lg:opacity-100'}
        h-full lg:h-[calc(100vh-80px)] lg:sticky lg:top-20 overflow-y-auto
      `}>
        <div className="p-6">
          {/* Mobile Header (only visible on mobile) */}
          <div className="flex items-center justify-between mb-8 lg:hidden">
            <span className="text-xl font-bold text-[#5D7B50]">課程選單</span>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-[#5D7B50]/10 rounded-xl text-[#5D7B50]"
            >
              <ChevronRight className="rotate-180" size={24} />
            </button>
          </div>

          {curriculum.grades.map((grade) => {
            const Icon = gradeIcons[grade.id] || Package;
            const isExpanded = expandedGrades.includes(grade.id);

            return (
              <div key={grade.id} className="mb-6">
                <button 
                  onClick={() => toggleGrade(grade.id)}
                  className="flex w-full items-center justify-between rounded-2xl p-3 text-[#2D362E] hover:bg-white/80 hover:shadow-md transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${isExpanded ? 'bg-[#5D7B50] text-[#E6CC88]' : 'bg-[#5D7B50]/10 text-[#5D7B50] group-hover:bg-[#5D7B50]/20'}`}>
                      <Icon size={20} />
                    </div>
                    <span className="font-bold text-lg">{grade.title}</span>
                  </div>
                  {isExpanded ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                </button>

                {isExpanded && (
                  <div className="mt-3 ml-5 space-y-1.5 border-l-2 border-[#5D7B50]/10 pl-5">
                    {grade.chapters.map((chapter) => (
                      <NavLink
                        key={chapter.id}
                        to={`/chapter/${chapter.id}`}
                        onClick={() => {
                          if (window.innerWidth < 1024) onClose();
                        }}
                        className={({ isActive }) => `
                          block rounded-xl px-4 py-2.5 text-sm font-bold transition-all
                          ${isActive 
                             ? 'bg-[#5D7B50] text-white shadow-md' 
                             : 'text-[#5A6A5C] hover:bg-[#5D7B50]/5 hover:text-[#5D7B50]'}
                        `}
                      >
                        <div className="flex items-center justify-between">
                          <span>{chapter.id} {chapter.title}</span>
                        </div>
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </aside>
    </>
  );
}
