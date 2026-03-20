import React from 'react';
import { BookOpen, Search, Menu, User } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Navbar({ toggleSidebar }) {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-[#5D7B50]/10 bg-[#FAFAF5]/80 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#5D7B50] text-[#E6CC88] shadow-lg transition-transform group-hover:rotate-12 group-hover:scale-110">
              <BookOpen size={28} />
            </div>
            <span className="text-2xl font-bold tracking-tight text-[#2D362E]">
              MathMagic <span className="text-[#5D7B50]">School</span>
            </span>
          </Link>
        </div>

        <div className="hidden md:flex flex-1 max-w-md mx-8 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#5A6A5C]" size={18} />
          <input 
            type="text" 
            placeholder="搜尋知識或章節..." 
            className="w-full rounded-2xl border-2 border-[#5D7B50]/10 bg-white/50 py-2.5 pl-10 pr-4 outline-none focus:border-[#5D7B50]/30 focus:ring-4 focus:ring-[#5D7B50]/5 transition-all"
          />
        </div>

        <div className="flex items-center gap-4">
          <button className="hidden sm:inline-flex px-4 py-2 text-sm font-bold text-[#5D7B50] hover:bg-[#5D7B50]/5 rounded-xl transition-colors font-serif">
            關於我們
          </button>
          <button className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#5D7B50]/10 text-[#5D7B50] hover:bg-[#5D7B50]/20 transition-colors">
            <User size={22} />
          </button>
          <button 
            onClick={toggleSidebar}
            className="lg:hidden text-[#5D7B50] p-2 hover:bg-[#5D7B50]/10 rounded-xl transition-colors"
          >
            <Menu size={28} />
          </button>
        </div>
      </div>
    </nav>
  );
}
