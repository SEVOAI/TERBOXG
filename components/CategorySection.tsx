
import React from 'react';
import { Movie } from '../types';
import { MovieCard } from './MovieCard';
import { ChevronRight } from 'lucide-react';

interface CategorySectionProps {
  title: string;
  description: string;
  movies: Movie[];
  onMovieSelect: (movie: Movie) => void;
}

export const CategorySection: React.FC<CategorySectionProps> = ({ title, description, movies, onMovieSelect }) => {
  return (
    <section className="space-y-4">
      <div className="flex items-end justify-between">
        <div>
          <h3 className="text-2xl font-bold flex items-center gap-2 text-white/90">
            {title} <ChevronRight className="w-5 h-5 text-red-600" />
          </h3>
          <p className="text-zinc-500 text-sm max-w-xl">{description}</p>
        </div>
        <button className="text-xs font-semibold text-red-500 hover:underline">View All</button>
      </div>
      
      <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4 -mx-2 px-2 scroll-smooth">
        {movies.map((movie) => (
          <MovieCard 
            key={movie.id} 
            movie={movie} 
            onClick={() => onMovieSelect(movie)} 
          />
        ))}
      </div>
    </section>
  );
};
