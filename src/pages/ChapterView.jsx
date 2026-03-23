import React, { useMemo, useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { PencilLine, Lightbulb, PlayCircle, BookOpen, ArrowLeft, Trophy, Package } from 'lucide-react';
import curriculum from '../data/curriculum.json';
import NumberLine from '../components/interactive/NumberLine';
import GeometryLab from '../components/interactive/GeometryLab';
import QuadraticPlotter from '../components/interactive/QuadraticPlotter';
import CircleInteractive from '../components/interactive/CircleInteractive';
import CoordinatePlotter from '../components/interactive/CoordinatePlotter';
import PythagoreanVisualizer from '../components/interactive/PythagoreanVisualizer';
import AlgebraTiles from '../components/interactive/AlgebraTiles';
import DataVisualizer from '../components/interactive/DataVisualizer';
import SequenceVisualizer from '../components/interactive/SequenceVisualizer';
import SolidRotator from '../components/interactive/SolidRotator';
import RatioInteractive from '../components/interactive/RatioInteractive';
import InequalityInteractive from '../components/interactive/InequalityInteractive';
import SimilarityExplorer from '../components/interactive/SimilarityExplorer';
import ExponentVisualizer from '../components/interactive/ExponentVisualizer';
import EquationVisualizer from '../components/interactive/EquationVisualizer';
import QuizModal from '../components/QuizModal';
import detailedChapters from '../data/chapters.json';

// Mock content generator based on chapter ID
const getChapterContent = (chapterId) => {
  switch(chapterId) {
    case '7-1':
      return {
        description: "理解正負數的概念，並學會在數線上表示這些數字。這是一切代數運算的基礎。",
        concepts: [
          { title: "數線的三要素", detail: "原點、正方向（通常向右）、單位長。" },
          { title: "相反數", detail: "在原點兩側，到原點距離相等的兩個數。" }
        ],
        interactiveType: 'number-line'
      };
    case '7-2':
      return {
        description: "掌握分數的運算規律與指數律的變化。這能幫你處理極大或極小的數字。",
        concepts: [
          { title: "指數律", detail: "指數代表底數連乘的次數。例如 2³ = 2 × 2 × 2 = 8。" },
          { title: "科學記號", detail: "用 a × 10ⁿ 的形式簡潔表示數字。" }
        ],
        interactiveType: 'exponent-visualizer'
      };
    case '7-3':
      return {
        description: "利用等量公理與移項法則，解決未知數的問題。這裡我們要學習如何讓未知數變回自由之身！",
        concepts: [
          { title: "代數式簡記", detail: "了解如何簡化含字母的算式。" },
          { title: "搬家魔法（移項）", detail: "左加右減、左乘右除的變身規律。" }
        ],
        interactiveType: 'equation-visualizer'
      };
    case '7-4':
      return {
        description: "認識座標平面，學習如何點出位置並觀察二元一次方程式的圖形。",
        concepts: [
          { title: "座標與象限", detail: "x 軸與 y 軸將平面分成四個象限。" },
          { title: "二元一次方程式", detail: "在座標平面上，它呈現一條直線。" }
        ],
        interactiveType: 'coordinate-plotter'
      };
    case '8-2':
      return {
        description: "直角三角形中最強大的定理：兩股平方和等於斜邊平方。動眼看看面積的關係！",
        concepts: [
          { title: "勾股定理", detail: "a² + b² = c²，這是直角三角形專屬的規律。" },
          { title: "平方根概念", detail: "斜邊長度 c 等於 (a² + b²) 的正平方根。" }
        ],
        interactiveType: 'pythagorean-visualizer'
      };
    case '8-1':
      return {
        description: "認識乘法公式與多項式運算。讓我們用「面積」來看看多項式是怎麼乘起來的！",
        concepts: [
          { title: "乘法公式", detail: "平方差、完全平方公式。視覺化後非常直觀！" },
          { title: "多項式加減", detail: "同類項合併，就像把形狀相同的磁鐵分在一起。" }
        ],
        interactiveType: 'algebra-tiles'
      };
    case '8-3':
      return {
        description: "將多項式還原成乘積的形式。這是解方程式最關鍵的一步。",
        concepts: [
          { title: "提公因式", detail: "找出所有項都有的共通因數。" },
          { title: "十字相乘", detail: "尋找係數間的數字組合魔法。" }
        ],
        interactiveType: 'algebra-tiles'
      };
    case '9-5':
      return {
        description: "學習如何解讀與繪製統計圖表，感受數據背後傳遞的訊息。",
        concepts: [
          { title: "統計圖表", detail: "直方圖、圓形圖、折線圖。不同的圖形適合呈現不同的訊息。" },
          { title: "資料特徵值", detail: "平均數、中位數、众數，幫我們快速理解整體數據。" }
        ],
        interactiveType: 'data-visualizer'
      };
    case '8-5':
      return {
        description: "探索數字的規律，理解等差數列的增長或減少，並學習如何計算總和。",
        concepts: [
          { title: "等差數列", detail: "每一項與其前一項的差都相等的數列。" },
          { title: "數列求和", detail: "梯形公式：(上底 + 下底) × 高 / 2 的數字版。" }
        ],
        interactiveType: 'sequence-visualizer'
      };
    case '9-6':
      return {
        description: "從平面進入立體的世界，學習計算表面積與體積，並觀察幾何體的展開圖。",
        concepts: [
          { title: "柱體與錐體", detail: "理解底面與側面的關係。" },
          { title: "視角與透視", detail: "學習從不同的觀察方向來看立體圖形。" }
        ],
        interactiveType: 'solid-rotator'
      };
    case '7-5':
      return {
        description: "理解比與比例式的概念，並學會處理正比與反比的實際問題。",
        concepts: [
          { title: "比與比值", detail: "用除法來比較兩個數的大小關係。" },
          { title: "比例式", detail: "兩個比相等時，內項乘積等於外項乘積。" }
        ],
        interactiveType: 'ratio-interactive'
      };
    case '7-6':
      return {
        description: "學習一元一次不等式，理解範圍的概念與數線上的表示法。",
        concepts: [
          { title: "不等號性質", detail: "兩邊同乘或同除負數時，不等號要變換方向。" },
          { title: "解的圖形", detail: "空心圓代表不包含，實心圓代表包含。" }
        ],
        interactiveType: 'inequality-interactive'
      };
    case '9-1':
      return {
        description: "認識相似形，理解比例線段與相似三角形的判定性質。",
        concepts: [
          { title: "比例線段", detail: "平行線截等比例線段性質。" },
          { title: "相似判定", detail: "AA, SAS, SSS 相似性質。" }
        ],
        interactiveType: 'similarity-explorer'
      };
    case '8-7':
      return {
        description: "探索三角形的性質，包含內角和、邊角關係與全等。試著動動看頂點！",
        concepts: [
          { title: "三角形內角和", detail: "任意三角形的三個內角加起來一定是 180 度。" },
          { title: "大邊對大角", detail: "在一個三角形中，較長的邊所對應的角也會較大。" }
        ],
        interactiveType: 'geometry-lab'
      };
    case '9-4':
      return {
        description: "理解二次函數的圖形特性，包括開口方向、頂點與平移。試著調整參數看看！",
        concepts: [
          { title: "開口與 a", detail: "a > 0 開口向上，a < 0 開口向下。|a| 越大，開口越狹窄。" },
          { title: "頂點位置", detail: "二次函數的最低點或最高點稱為頂點。" }
        ],
        interactiveType: 'quadratic-plotter'
      };
    case '9-2':
      return {
        description: "探索圓形的幾何秘密，了解弧、弦與角度之間的巧妙關係。",
        concepts: [
          { title: "圓心角與弧", detail: "圓心角的大小等於其所對應弧的度數。" },
          { title: "圓周角定理", detail: "同弧所對的圓周角，是其圓心角的一半。" }
        ],
        interactiveType: 'circle-interactive'
      };
    case '8-4':
      return {
        description: "解一元二次方程式，找出拋物線與 x 軸的交點。這在工程與物理中非常有用。",
        concepts: [
          { title: "公式解", detail: "利用判別式來判斷根的特性。" },
          { title: "配方法", detail: "將方程式改寫成完全平方式的過程。" }
        ],
        interactiveType: 'quadratic-plotter'
      };
    case '8-6':
      return {
        description: "從點、線、面開始，學習基本的尺規作圖與三角形全等性質。",
        concepts: [
          { title: "尺規作圖", detail: "僅使用直尺與圓規繪製圖形。" },
          { title: "全等性質", detail: "SSS, SAS, ASA, AAS, RHS。" }
        ],
        interactiveType: 'geometry-lab'
      };
    case '8-8':
      return {
        description: "研究平行線的性質與各式四邊形的定義，這在生活建築中隨處可見。",
        concepts: [
          { title: "平行線截角", detail: "同位角相等、內錯角相等、同側內角互補。" },
          { title: "特殊四邊形", detail: "平行四邊形、菱形、矩形、正方形與梯形。" }
        ],
        interactiveType: 'geometry-lab'
      };
    case '9-3':
      return {
        description: "深入探討三角形的外心、內心與重心，並學習嚴謹的幾何推理證明。",
        concepts: [
          { title: "三心定義", detail: "垂直平分線、角平分線與中線的交點。" },
          { title: "證明邏輯", detail: "利用已知性質推導出未知的結論。" }
        ],
        interactiveType: 'geometry-lab'
      };
    default:
      return {
        description: "本章節內容正在充實中，敬請期待更多的互動圖示！",
        concepts: [],
        interactiveType: 'placeholder'
      };
  }
};

export default function ChapterView() {
  const { chapterId } = useParams();
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  
  // Find chapter in curriculum
  const chapter = useMemo(() => {
    for (const grade of curriculum.grades) {
      const found = grade.chapters.find(c => c.id === chapterId);
      if (found) return found;
    }
    return null;
  }, [chapterId]);

  if (!chapter) return <Navigate to="/" />;

  const content = getChapterContent(chapterId);
  const chapterData = detailedChapters[chapterId] || (detailedChapters.default && detailedChapters.default[chapterId]);
  const details = {
    fullDescription: chapterData?.fullDescription || content.description,
    extendedConcepts: chapterData?.extendedConcepts || content.concepts || [],
    studyTips: chapterData?.studyTips || "多加練習是掌握數學的不二法門！",
    quiz: chapterData?.quiz || []
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-20 px-4">
      {/* Header */}
      <header className="space-y-6 pt-8">
        <div className="flex items-center gap-3 text-[#5D7B50] font-bold uppercase tracking-wider text-sm font-serif">
          <BookOpen className="animate-pulse" size={18} />
          <span>第 {chapter.id} 站探險</span>
        </div>
        <h1 className="text-5xl font-bold text-[#2D362E] leading-tight">{chapter.title}</h1>
        <p className="text-xl text-[#5A6A5C] leading-relaxed font-medium">
          {details.fullDescription}
        </p>
        {details.studyTips && (
          <div className="bg-[#E6CC88]/20 border-l-8 border-[#E6CC88] p-6 rounded-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-2 opacity-10">
              <Lightbulb size={48} />
            </div>
            <p className="text-[#A67C52] font-bold">
              <strong className="text-lg">📜 森林筆記：</strong> {details.studyTips}
            </p>
          </div>
        )}
      </header>

      {/* Interactive Section */}
      <section className="ghibli-card p-4 sm:p-8 bg-white/60 relative overflow-hidden ring-8 ring-[#5D7B50]/5">
        <div className="flex items-center justify-between mb-8 px-2">
          <div className="flex items-center gap-3 font-bold text-[#2D362E]">
            <PlayCircle className="text-[#5D7B50]" size={24} />
            <span className="text-xl font-serif">動態實驗室：{chapter.title}</span>
          </div>
          <div className="flex gap-2 text-xs font-bold font-serif">
            <span className="px-3 py-1.5 rounded-full bg-[#5D7B50]/10 text-[#5D7B50]">可拖動互動</span>
            <span className="px-3 py-1.5 rounded-full bg-[#8BB9D9]/10 text-[#8BB9D9]">即時魔法</span>
          </div>
        </div>

        {/* Widget Container */}
        <div className="min-h-[400px] flex items-center justify-center bg-white/40 rounded-xl border border-white/60 p-4">
          {content.interactiveType === 'number-line' ? (
            <NumberLine />
          ) : content.interactiveType === 'equation-visualizer' ? (
            <EquationVisualizer />
          ) : content.interactiveType === 'geometry-lab' ? (
            <GeometryLab />
          ) : content.interactiveType === 'quadratic-plotter' ? (
            <QuadraticPlotter />
          ) : content.interactiveType === 'circle-interactive' ? (
            <CircleInteractive />
          ) : content.interactiveType === 'coordinate-plotter' ? (
            <CoordinatePlotter />
          ) : content.interactiveType === 'pythagorean-visualizer' ? (
            <PythagoreanVisualizer />
          ) : content.interactiveType === 'algebra-tiles' ? (
            <AlgebraTiles />
          ) : content.interactiveType === 'data-visualizer' ? (
            <DataVisualizer />
          ) : content.interactiveType === 'sequence-visualizer' ? (
            <SequenceVisualizer />
          ) : content.interactiveType === 'solid-rotator' ? (
            <SolidRotator />
          ) : content.interactiveType === 'ratio-interactive' ? (
            <RatioInteractive />
          ) : content.interactiveType === 'inequality-interactive' ? (
            <InequalityInteractive />
          ) : content.interactiveType === 'similarity-explorer' ? (
            <SimilarityExplorer />
          ) : content.interactiveType === 'exponent-visualizer' ? (
            <ExponentVisualizer />
          ) : (
            <div className="text-center space-y-4 opacity-50">
               <div className="flex justify-center"><Package size={48} /></div>
               <p>互動功能 [{content.interactiveType}] 開發中...</p>
            </div>
          )}
        </div>
      </section>

      {/* Concept Points */}
      <section className="grid sm:grid-cols-2 gap-8">
        {details.extendedConcepts.map((concept, i) => (
          <div key={i} className="ghibli-card p-8 bg-white/40 border-[#5D7B50]/5">
            <div className="flex items-center gap-3 mb-4 text-[#2D362E] font-bold">
              <div className="h-8 w-8 rounded-lg bg-[#E6CC88]/20 flex items-center justify-center">
                <Lightbulb className="text-[#A67C52]" size={20} />
              </div>
              <h4 className="text-lg font-serif">{concept.title}</h4>
            </div>
            <p className="text-[#5A6A5C] font-medium leading-relaxed">{concept.detail}</p>
          </div>
        ))}
      </section>

      {/* Action Footer */}
      <footer className="border-t-2 border-[#5D7B50]/10 pt-12 flex justify-between items-center">
        <button className="flex items-center gap-2 text-[#5A6A5C] font-bold hover:text-[#5D7B50] transition-colors font-serif">
          <ArrowLeft size={20} /> 回到上一站
        </button>
        <button 
          onClick={() => setIsQuizOpen(true)}
          className="btn-ghibli"
        >
          接受森林挑戰 <Trophy size={20} />
        </button>
      </footer>

      <QuizModal 
        isOpen={isQuizOpen} 
        onClose={() => setIsQuizOpen(false)}
        chapterTitle={chapter.title}
        quizData={details.quiz}
      />
    </div>
  );
}

