"use client";

import { useState, useEffect } from "react";
import MovieGrid from "@/components/layout/MovieGrid";
import api from "@/services/api";

interface Movie {
  id: number;
  title: string;
  poster: string;
  imdb: number;
}

export default function TopImdbPage() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTopMovies = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const res = await api.get("/movies");

        // ✅ Aseguramos que la data sea un array (evita "sort is not a function")
        const data = Array.isArray(res.data)
          ? res.data
          : res.data?.movies || res.data?.data || [];

        const sorted = data
          .sort((a: Movie, b: Movie) => b.imdb - a.imdb) // Orden descendente
          .slice(0, 20) // Top 20
          .map((movie: any) => ({
            ...movie,
            poster:
              movie.poster ||
              `https://via.placeholder.com/120x180?text=${encodeURIComponent(
                movie.title
              )}`,
          }));

        setMovies(sorted);
      } catch (err: any) {
        console.error(err);
        setError("Failed to fetch top IMDb movies");
      } finally {
        setIsLoading(false);
      }
    };

    fetchTopMovies();
  }, []);

  if (isLoading)
    return <p className="text-center text-white py-10">Loading top movies...</p>;

  if (error)
    return <p className="text-center text-red-500 py-10">{error}</p>;

  return (
    <main className="bg-gray-900 min-h-screen text-white p-4">
      <h1 className="text-2xl font-bold mb-4 text-center">Top 20 IMDb Movies</h1>
      <MovieGrid movies={movies} moviesPerPage={20} />
    </main>
  );
}
