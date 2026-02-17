
import React, { useState } from 'react';
import { Plus, Trash2, ArrowLeft, Upload, Database, Settings } from 'lucide-react';
import { Movie, CategoryType } from '../types';
import { CATEGORIES } from '../constants';

interface AdminDashboardProps {
  movies: Movie[];
  onAddMovie: (movie: Movie) => void;
  onDeleteMovie: (id: string) => void;
  onBack: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ movies, onAddMovie, onDeleteMovie, onBack }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState<Partial<Movie>>({
    category: 'Action',
    rating: 8.0,
    year: 2024,
    servers: ['Server 1', 'Server 2', 'Server 3', 'Server 4', 'Server 5']
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.title && formData.posterUrl && formData.videoUrl) {
      const newMovie: Movie = {
        id: Math.random().toString(36).substr(2, 9),
        title: formData.title || '',
        description: formData.description || '',
        posterUrl: formData.posterUrl || '',
        videoUrl: formData.videoUrl || '',
        rating: Number(formData.rating) || 0,
        category: (formData.category as CategoryType) || 'Action',
        year: Number(formData.year) || 2024,
        servers: formData.servers || []
      };
      onAddMovie(newMovie);
      setIsAdding(false);
      setFormData({
        category: 'Action',
        rating: 8.0,
        year: 2024,
        servers: ['Server 1', 'Server 2', 'Server 3', 'Server 4', 'Server 5']
      });
    }
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h2 className="text-3xl font-black">Admin Dashboard</h2>
        </div>
        <div className="flex gap-2">
           <button 
            onClick={() => {}} // Placeholder for Firebase Setup
            className="bg-zinc-800 hover:bg-zinc-700 px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-bold"
          >
            <Settings className="w-4 h-4" /> Config Firebase
          </button>
          <button 
            onClick={() => setIsAdding(true)}
            className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-bold glow-red transition-all active:scale-95"
          >
            <Plus className="w-4 h-4" /> Add New Movie
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-zinc-900 border border-white/5 rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-white/5 flex items-center justify-between">
            <h3 className="font-bold flex items-center gap-2"><Database className="w-4 h-4 text-red-600" /> Movie Library</h3>
            <span className="text-zinc-500 text-xs">{movies.length} Total Movies</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-white/5 text-zinc-500 uppercase text-[10px] tracking-widest font-bold">
                  <th className="px-6 py-4">Title</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Year</th>
                  <th className="px-6 py-4">Rating</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {movies.map(movie => (
                  <tr key={movie.id} className="hover:bg-white/5 transition-colors group">
                    <td className="px-6 py-4 font-medium flex items-center gap-3">
                      <img src={movie.posterUrl} className="w-10 h-14 object-cover rounded" alt="" />
                      <span className="truncate max-w-[150px]">{movie.title}</span>
                    </td>
                    <td className="px-6 py-4 text-zinc-400">{movie.category}</td>
                    <td className="px-6 py-4 text-zinc-400">{movie.year}</td>
                    <td className="px-6 py-4">
                      <span className="text-yellow-500 font-bold">★ {movie.rating}</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => onDeleteMovie(movie.id)}
                        className="text-zinc-500 hover:text-red-500 transition-colors p-2"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-zinc-900 border border-white/5 rounded-2xl p-6 h-fit sticky top-24">
          <h3 className="font-bold mb-4 flex items-center gap-2"><Upload className="w-4 h-4 text-red-600" /> System Stats</h3>
          <div className="space-y-4">
             <div className="bg-white/5 p-4 rounded-lg">
                <span className="text-xs text-zinc-500 uppercase block mb-1">Total Views</span>
                <span className="text-2xl font-black">1.2M</span>
             </div>
             <div className="bg-white/5 p-4 rounded-lg">
                <span className="text-xs text-zinc-500 uppercase block mb-1">Active Users</span>
                <span className="text-2xl font-black text-green-500">4,812</span>
             </div>
             <div className="bg-red-600/10 p-4 rounded-lg border border-red-600/20">
                <span className="text-xs text-red-500 uppercase block mb-1">Storage Usage</span>
                <div className="w-full h-1.5 bg-white/10 rounded-full mt-2">
                   <div className="w-3/4 h-full bg-red-600 rounded-full" />
                </div>
                <span className="text-xs text-zinc-400 mt-2 block">750GB / 1TB Used</span>
             </div>
          </div>
        </div>
      </div>

      {isAdding && (
        <div className="fixed inset-0 z-[110] bg-black/90 flex items-center justify-center p-4 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-zinc-900 w-full max-w-2xl rounded-2xl border border-white/10 overflow-hidden">
            <div className="p-6 border-b border-white/5 flex items-center justify-between">
              <h3 className="text-xl font-bold">Add New Movie</h3>
              <button onClick={() => setIsAdding(false)} className="text-zinc-500 hover:text-white"><Plus className="rotate-45" /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 grid grid-cols-2 gap-4">
              <div className="col-span-2 space-y-1">
                <label className="text-xs font-bold text-zinc-500 uppercase">Movie Title</label>
                <input 
                  type="text" 
                  required
                  value={formData.title || ''}
                  onChange={e => setFormData({...formData, title: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:ring-1 focus:ring-red-500"
                />
              </div>
              
              <div className="space-y-1">
                <label className="text-xs font-bold text-zinc-500 uppercase">Category</label>
                <select 
                  className="w-full bg-zinc-800 border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:ring-1 focus:ring-red-500"
                  value={formData.category}
                  onChange={e => setFormData({...formData, category: e.target.value as CategoryType})}
                >
                  {CATEGORIES.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-zinc-500 uppercase">Release Year</label>
                <input 
                  type="number" 
                  required
                  value={formData.year}
                  onChange={e => setFormData({...formData, year: Number(e.target.value)})}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:ring-1 focus:ring-red-500"
                />
              </div>

              <div className="col-span-2 space-y-1">
                <label className="text-xs font-bold text-zinc-500 uppercase">Poster Image URL</label>
                <input 
                  type="url" 
                  required
                  value={formData.posterUrl || ''}
                  onChange={e => setFormData({...formData, posterUrl: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:ring-1 focus:ring-red-500"
                  placeholder="https://example.com/poster.jpg"
                />
              </div>

              <div className="col-span-2 space-y-1">
                <label className="text-xs font-bold text-zinc-500 uppercase">Video File URL</label>
                <input 
                  type="url" 
                  required
                  value={formData.videoUrl || ''}
                  onChange={e => setFormData({...formData, videoUrl: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:ring-1 focus:ring-red-500"
                  placeholder="https://example.com/video.mp4"
                />
              </div>

              <div className="col-span-2 space-y-1">
                <label className="text-xs font-bold text-zinc-500 uppercase">Movie Description</label>
                <textarea 
                  rows={3}
                  value={formData.description || ''}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:ring-1 focus:ring-red-500 resize-none"
                />
              </div>

              <div className="col-span-2 pt-4">
                <button 
                  type="submit"
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg glow-red transition-all active:scale-95"
                >
                  Publish Movie to TERBOX
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
