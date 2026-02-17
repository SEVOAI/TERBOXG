
import React, { useState } from 'react';
import { X, Server, Download, Share2, Info } from 'lucide-react';
import { Movie } from '../types';

interface MoviePlayerProps {
  movie: Movie;
  onClose: () => void;
}

export const MoviePlayer: React.FC<MoviePlayerProps> = ({ movie, onClose }) => {
  const [activeServer, setActiveServer] = useState(0);

  return (
    <div className="fixed inset-0 z-[100] bg-black/95 flex flex-col backdrop-blur-sm animate-in fade-in zoom-in duration-300">
      <header className="p-4 flex items-center justify-between border-b border-white/10">
        <div className="flex items-center gap-4">
          <button 
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-full transition-colors text-zinc-400 hover:text-white"
          >
            <X className="w-6 h-6" />
          </button>
          <div>
            <h2 className="text-lg font-bold">{movie.title}</h2>
            <p className="text-xs text-red-500 font-medium">Server {activeServer + 1} Active</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-1.5 bg-white/5 hover:bg-white/10 rounded text-sm font-medium transition-colors">
            <Download className="w-4 h-4" /> Download
          </button>
          <button className="flex items-center gap-2 px-4 py-1.5 bg-white/5 hover:bg-white/10 rounded text-sm font-medium transition-colors">
            <Share2 className="w-4 h-4" /> Share
          </button>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        <div className="max-w-5xl mx-auto space-y-8">
          {/* Video Container */}
          <div className="aspect-video bg-zinc-950 rounded-xl overflow-hidden shadow-2xl relative border border-white/5 glow-red">
            <video 
              key={`${movie.id}-${activeServer}`}
              src={movie.videoUrl} 
              controls 
              autoPlay
              className="w-full h-full object-contain"
            />
          </div>

          {/* Server Selection */}
          <div className="bg-zinc-900/50 p-6 rounded-xl border border-white/5">
            <div className="flex items-center gap-2 mb-6">
              <Server className="w-5 h-5 text-red-600" />
              <h3 className="text-lg font-bold uppercase tracking-tight">Select Streaming Server</h3>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {movie.servers.map((server, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveServer(idx)}
                  className={`
                    flex items-center justify-center gap-2 py-3 rounded-lg font-bold text-sm transition-all
                    ${activeServer === idx 
                      ? 'bg-red-600 text-white shadow-lg glow-red' 
                      : 'bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white'}
                  `}
                >
                  <div className={`w-2 h-2 rounded-full ${activeServer === idx ? 'bg-white' : 'bg-red-600'}`} />
                  {server}
                </button>
              ))}
            </div>
            <p className="mt-6 text-zinc-500 text-xs flex items-center gap-2 italic">
              <Info className="w-3 h-3" /> If the current server is slow, please switch to another red server.
            </p>
          </div>

          {/* Description */}
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="flex flex-col">
                <span className="text-zinc-500 text-xs uppercase tracking-widest font-bold">Release</span>
                <span className="text-white font-medium">{movie.year}</span>
              </div>
              <div className="w-[1px] h-8 bg-white/10" />
              <div className="flex flex-col">
                <span className="text-zinc-500 text-xs uppercase tracking-widest font-bold">Category</span>
                <span className="text-white font-medium">{movie.category}</span>
              </div>
              <div className="w-[1px] h-8 bg-white/10" />
              <div className="flex flex-col">
                <span className="text-zinc-500 text-xs uppercase tracking-widest font-bold">Rating</span>
                <span className="text-yellow-500 font-black">★ {movie.rating}</span>
              </div>
            </div>
            <p className="text-zinc-300 leading-relaxed text-lg">
              {movie.description}
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};
