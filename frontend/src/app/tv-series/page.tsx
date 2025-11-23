"use client";

import { useState, useEffect } from "react";
import MovieGrid from "@/components/layout/MovieGrid";
import api from "@/services/api";

interface Movie {
  id: number;
  title: string;
  poster: string;
  type: string;
}

export default function TVSeriesPage() {
  const [series, setSeries] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSeries = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const res = await api.get("/movies");

        // 🧠 Asegura que siempre trabajamos con un array
        const allMovies = Array.isArray(res.data)
          ? res.data
          : res.data?.movies || res.data?.data || [];

        const onlySeries = allMovies.filter(
          (item: Movie) => item.type === "series"
        );

        const withPoster = onlySeries.map((movie: any) => ({
          ...movie,
          poster:
            movie.poster ||
            `https://via.placeholder.com/120x180?text=${encodeURIComponent(
              movie.title
            )}`,
        }));

        setSeries(withPoster);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch TV series");
      } finally {
        setIsLoading(false);
      }
    };

    fetchSeries();
  }, []);

  if (isLoading)
    return <p className="text-center text-white py-10">Loading series...</p>;

  if (error)
    return <p className="text-center text-red-500 py-10">{error}</p>;

  return (
    <main className="bg-gray-900 min-h-screen text-white p-4">
      <h1 className="text-2xl font-bold mb-4 text-center">TV Series</h1>
      <MovieGrid movies={series} moviesPerPage={20} />
    </main>
  );
}
