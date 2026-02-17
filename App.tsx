
import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CategorySection } from './components/CategorySection';
import { MoviePlayer } from './components/MoviePlayer';
import { AdminDashboard } from './components/AdminDashboard';
import { AdminLogin } from './components/AdminLogin';
import { Movie, CategoryType } from './types';
import { CATEGORIES } from './constants';

const App: React.FC = () => {
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [movies, setMovies] = useState<Movie[]>([]);

  // Simulate loading from storage/firebase
  useEffect(() => {
    const savedMovies = localStorage.getItem('terbox_movies');
    if (savedMovies) {
      setMovies(JSON.parse(savedMovies));
    } else {
      // Mock data for initial look
      const mockMovies: Movie[] = [
        {
          id: '1',
          title: 'The Crimson Void',
          description: 'A psychological thriller that pushes the boundaries of reality and sanity in a world where dreams can kill.',
          posterUrl: 'https://picsum.photos/id/10/800/1200',
          videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
          rating: 8.5,
          category: 'Thriller',
          year: 2024,
          servers: ['Server 1', 'Server 2', 'Server 3', 'Server 4', 'Server 5']
        },
        {
          id: '2',
          title: 'Galactic Horizon',
          description: 'Humanity\'s last hope lies in a derelict starship drifting towards a black hole.',
          posterUrl: 'https://picsum.photos/id/11/800/1200',
          videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
          rating: 7.9,
          category: 'Sci-Fi',
          year: 2023,
          servers: ['Server 1', 'Server 2', 'Server 3', 'Server 4', 'Server 5']
        }
      ];
      setMovies(mockMovies);
      localStorage.setItem('terbox_movies', JSON.stringify(mockMovies));
    }
  }, []);

  const handleAddMovie = (newMovie: Movie) => {
    const updatedMovies = [...movies, newMovie];
    setMovies(updatedMovies);
    localStorage.setItem('terbox_movies', JSON.stringify(updatedMovies));
  };

  const handleDeleteMovie = (id: string) => {
    const updatedMovies = movies.filter(m => m.id !== id);
    setMovies(updatedMovies);
    localStorage.setItem('terbox_movies', JSON.stringify(updatedMovies));
  };

  return (
    <div className="min-h-screen pb-20">
      <Header onAdminClick={() => setIsAdminOpen(true)} />
      
      {!isAdminOpen ? (
        <>
          <Hero movie={movies[0]} onWatch={(m) => setSelectedMovie(m)} />
          
          <main className="px-6 md:px-12 py-8 space-y-12">
            {CATEGORIES.map(cat => {
              const categoryMovies = movies.filter(m => m.category === cat.name);
              if (categoryMovies.length === 0) return null;
              return (
                <CategorySection 
                  key={cat.name}
                  title={cat.name} 
                  description={cat.description} 
                  movies={categoryMovies}
                  onMovieSelect={setSelectedMovie}
                />
              );
            })}
          </main>
        </>
      ) : (
        <div className="pt-24 px-6 max-w-6xl mx-auto">
          {isLoggedIn ? (
            <AdminDashboard 
              movies={movies}
              onAddMovie={handleAddMovie}
              onDeleteMovie={handleDeleteMovie}
              onBack={() => setIsAdminOpen(false)} 
            />
          ) : (
            <AdminLogin 
              onSuccess={() => setIsLoggedIn(true)} 
              onCancel={() => setIsAdminOpen(false)} 
            />
          )}
        </div>
      )}

      {selectedMovie && (
        <MoviePlayer 
          movie={selectedMovie} 
          onClose={() => setSelectedMovie(null)} 
        />
      )}

      <footer className="mt-20 border-t border-white/5 py-12 text-center">
        <h2 className="text-3xl font-black text-red-600 tracking-tighter mb-4">TERBOX</h2>
        <p className="text-zinc-500 text-sm">© 2026 TERBOX Streaming. All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default App;
