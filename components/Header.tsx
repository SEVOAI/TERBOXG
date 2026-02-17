
import React from 'react';
import { Search, ShieldAlert, User } from 'lucide-react';

interface HeaderProps {
  onAdminClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onAdminClick }) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-black via-black/80 to-transparent px-6 md:px-12 py-4 flex items-center justify-between">
      <div className="flex items-center gap-8">
        <h1 className="text-3xl font-black text-red-600 tracking-tighter cursor-pointer">TERBOX</h1>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-300">
          <a href="#" className="hover:text-red-500 transition-colors">Home</a>
          <a href="#" className="hover:text-red-500 transition-colors">Movies</a>
          <a href="#" className="hover:text-red-500 transition-colors">Categories</a>
          <a href="#" className="hover:text-red-500 transition-colors">Latest</a>
        </nav>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative hidden sm:block">
          <input 
            type="text" 
            placeholder="Search movies..." 
            className="bg-white/5 border border-white/10 rounded-full px-4 py-1.5 pl-10 text-sm focus:outline-none focus:ring-1 focus:ring-red-500 w-64"
          />
          <Search className="absolute left-3 top-2 w-4 h-4 text-zinc-400" />
        </div>
        <button 
          onClick={onAdminClick}
          className="p-2 hover:bg-white/10 rounded-full transition-colors text-zinc-300 hover:text-red-500"
          title="Admin Panel"
        >
          <ShieldAlert className="w-5 h-5" />
        </button>
        <button className="bg-red-600 hover:bg-red-700 p-1.5 rounded-full transition-all">
          <User className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
};
