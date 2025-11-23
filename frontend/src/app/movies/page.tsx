"use client";

import Link from "next/link";
import { useMovies } from "@/hooks/useMovies";

export default function MoviesPage() {
  const { movies, loading, error } = useMovies();

  if (loading)
    return <p className="text-center text-gray-400 py-10">Loading movies...</p>;

  if (error)
    return <p className="text-center text-red-500 py-10">{error}</p>;

  return (
    <main className="bg-gray-900 min-h-screen text-white p-4">
      <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {movies.length > 0 ? (
          movies.map((movie) => (
            <li
              key={movie.id}
              className="bg-gray-800 rounded overflow-hidden shadow-md hover:scale-105 transform transition cursor-pointer"
            >
              <Link href={`/movie/${movie.id}`} className="block">
                <img
                  src={movie.poster}
                  alt={movie.title}
                  className="w-full h-[180px] object-cover"
                />
                <p className="text-sm text-center mt-2 mb-2 px-1">{movie.title}</p>
              </Link>
            </li>
          ))
        ) : (
          <p className="col-span-full text-center text-gray-400 py-10">
            No movies found
          </p>
        )}
      </ul>
    </main>
  );
}
