import React from 'react';
import { ArrowRight, BookMarked, Sparkles, Trophy, MousePointer2, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import curriculum from '../data/curriculum.json';

export default function Home() {
  return (
    <div className="max-w-6xl mx-auto space-y-24 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-[3rem] p-12 sm:p-20 text-center space-y-8 bg-[#FDF6E3]">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 opacity-40 mix-blend-multiply bg-cover bg-center transition-opacity duration-1000"
          style={{ backgroundImage: `url('/src/assets/ghibli_hero.png')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#FDF6E3]/20 to-[#FDF6E3]"></div>

        <div className="relative z-10 space-y-8">
          <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-[#5D7B50]/10 text-[#5D7B50] text-sm font-bold animate-pulse">
            <Sparkles size={18} />
            <span>像魔法一樣直觀的數學！</span>
          </div>
          <h1 className="text-6xl md:text-7xl font-bold tracking-tight text-[#2D362E] leading-tight font-serif ghibli-gradient-text">
            感受數學的 <br />
            <span className="text-[#5D7B50]">自然之美</span>
          </h1>
          <p className="text-xl text-[#5A6A5C] max-w-2xl mx-auto font-medium leading-relaxed">
            透過溫暖的視覺化互動，將繁瑣的公式轉化為一段奇幻的探索旅程。在 MathMagic 的森林裡，每個概念都觸手可及。
          </p>
          <div className="flex justify-center gap-6">
            <Link to="/chapter/7-1" className="btn-ghibli text-lg">
              進入森林 <ArrowRight size={22} />
            </Link>
            <button className="px-8 py-3 rounded-2xl border-2 border-[#5D7B50]/20 font-bold text-[#5D7B50] hover:bg-white/50 transition-all font-serif">
              探索地圖
            </button>
          </div>
        </div>
      </section>

      {/* Grade Overview Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
        {curriculum.grades.map((grade) => (
          <div key={grade.id} className="ghibli-card p-10 group bg-white/60">
            <div className="flex h-16 w-16 items-center justify-center rounded-[1.5rem] bg-[#5D7B50]/10 text-[#5D7B50] mb-8 group-hover:bg-[#5D7B50] group-hover:text-[#E6CC88] transition-all duration-500 shadow-sm">
              <BookMarked size={32} />
            </div>
            <h3 className="text-3xl font-bold text-[#2D362E] mb-4">{grade.title}</h3>
            <p className="text-[#5A6A5C] mb-8 leading-relaxed font-medium">
              在森林的第一層，我們將探索 {grade.chapters.length} 個神奇章節，包含
              {grade.chapters.slice(0, 2).map(c => ` ${c.title}`).join('、')}等必經之路。
            </p>
            <Link 
              to={`/chapter/${grade.chapters[0].id}`}
              className="inline-flex items-center gap-2 text-[#5D7B50] font-bold hover:gap-4 transition-all"
            >
              開啟旅程 <ChevronRight size={22} />
            </Link>
          </div>
        ))}
      </section>

      {/* Feature Section */}
      <section className="bg-gradient-to-br from-[#5D7B50] to-[#4A6340] rounded-[3rem] p-12 sm:p-20 text-white overflow-hidden relative shadow-2xl">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Sparkles size={200} />
        </div>
        <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h2 className="text-5xl font-bold leading-tight">為何選擇 <br/><span className="text-[#E6CC88]">MathMagic？</span></h2>
            <div className="space-y-6">
              <FeatureItem 
                icon={<MousePointer2 />} 
                title="身臨其境的互動" 
                desc="數學不再是冰冷的墨水，而是可以用手撥動的雲朵與大地的律動。" 
              />
              <FeatureItem 
                icon={<Trophy />} 
                title="與森林一同成長" 
                desc="從種子到參天大樹，完整規劃的國中數學地圖，引領你步步登頂。" 
              />
            </div>
          </div>
          <div className="aspect-square bg-white/10 backdrop-blur-md rounded-[2.5rem] shadow-inner flex items-center justify-center p-8 border border-white/20">
             <div className="text-center">
                <div className="text-8xl font-bold mb-6 text-[#E6CC88]">100%</div>
                <div className="text-2xl font-bold opacity-90 font-serif">溫暖人心．絕不冰冷</div>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureItem({ icon, title, desc }) {
  return (
    <div className="flex gap-4">
      <div className="flex-shrink-0 h-10 w-10 rounded-lg bg-white/10 flex items-center justify-center">
        {React.cloneElement(icon, { size: 20 })}
      </div>
      <div>
        <h4 className="font-bold text-lg">{title}</h4>
        <p className="opacity-70">{desc}</p>
      </div>
    </div>
  );
}

