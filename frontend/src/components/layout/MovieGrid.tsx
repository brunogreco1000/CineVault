// RUTA: src/components/layout/MovieGrid.tsx
"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Movie } from "@/context/MovieContext";

interface MovieGridProps {
  movies: Movie[];
  moviesPerPage?: number;
  loading?: boolean;
}

export default function MovieGrid({
  movies,
  moviesPerPage = 40,
  loading = false,
}: MovieGridProps) {
  const [page, setPage] = useState(1);

  const totalPages = Math.ceil(movies.length / moviesPerPage);

  const currentMovies = useMemo(() => {
    const start = (page - 1) * moviesPerPage;
    return movies.slice(start, start + moviesPerPage);
  }, [movies, page, moviesPerPage]);

  return (
    <div className="p-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
        {loading ? (
          [...Array(moviesPerPage)].map((_, i) => (
            <div key={i} className="bg-gray-800 rounded animate-pulse h-[240px]" />
          ))
        ) : (
          currentMovies.map((movie) => (
            <Link key={movie.id} href={`/movie/${movie.id}`}>
              <div className="bg-gray-800 rounded hover:scale-105 transition cursor-pointer">
                <img
                  src={movie.poster}
                  alt={movie.title}
                  className="w-full h-[180px] object-cover"
                />
                <p className="text-xs p-2 text-center text-white">{movie.title}</p>
              </div>
            </Link>
          ))
        )}
      </div>

      {!loading && movies.length === 0 && (
        <p className="text-center text-gray-400 py-10">No movies found.</p>
      )}

      {totalPages > 1 && (
        <div className="flex justify-center mt-4 gap-3 text-white">
          <button
            onClick={() => setPage((p) => Math.max(p - 1, 1))}
            className="px-3 py-1 bg-gray-700 rounded disabled:opacity-30"
            disabled={page === 1}
          >
            Prev
          </button>

          <span className="px-3 py-1 bg-gray-800 rounded">
            {page} / {totalPages}
          </span>

          <button
            onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
            className="px-3 py-1 bg-gray-700 rounded disabled:opacity-30"
            disabled={page === totalPages}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
