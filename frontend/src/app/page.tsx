"use client";

import MovieGrid from "@/components/layout/MovieGrid";
import { useMovieContext } from "@/context/MovieContext";
import { useAuth } from "@/context/AuthContext";
import { useUserActivity } from "@/context/UserActivityContext";
import RecentMovies from "@/components/activity/RecentMovies";

export default function HomePage() {
  const { movies, loading, error } = useMovieContext();
  const { user } = useAuth();
  const { recentMovies, favorites } = useUserActivity();

  if (error)
    return <p className="text-center text-red-500 py-10">{error}</p>;

  return (
    <main className="bg-gray-900 min-h-screen text-white p-4 space-y-12">
      
      {user && (
        <>
          {recentMovies.length > 0 && (
            <section className="max-w-6xl mx-auto">
              <h2 className="text-2xl font-bold mb-4">Recently Watched</h2>
              <RecentMovies />  
            </section>
          )}

          {favorites.length > 0 && (
            <section className="max-w-6xl mx-auto">
              <h2 className="text-2xl font-bold mb-4">Your Favorites</h2>
              <MovieGrid movies={favorites} moviesPerPage={10} loading={false} />
            </section>
          )}
        </>
      )}

      <section className="max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">Movies</h2>
        <MovieGrid movies={movies} moviesPerPage={40} loading={loading} />
      </section>
    </main>
  );
}
