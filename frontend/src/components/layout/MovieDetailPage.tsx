// RUTA: src/components/layout/MovieDetailPage.tsx
"use client";

import { useState } from "react";
import { Movie } from "@/context/MovieContext";
import { useUserActivity } from "@/context/UserActivityContext";

interface Props {
  movie: Movie;
}

export default function MovieDetailPage({ movie }: Props) {
  const { addWatchedMovie } = useUserActivity();
  const [processing, setProcessing] = useState(false);

  const handleWatched = async () => {
    if (processing) return;
    setProcessing(true);

    try {
      await addWatchedMovie(movie);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="flex flex-col items-center p-6 text-white min-h-[80vh]">
      <h1 className="text-5xl font-extrabold mb-6 text-center">{movie.title}</h1>

      <div className="w-full max-w-4xl aspect-video mb-8 rounded-xl overflow-hidden bg-black">
        <video controls src={movie.videoUrl || ""} className="w-full h-full" />
      </div>

      {movie.poster && (
        <img
          src={movie.poster}
          alt={movie.title}
          className="w-64 md:w-96 rounded-xl mb-6 shadow-xl"
        />
      )}

      <p className="text-gray-300 mb-6 max-w-3xl text-center">
        {movie.description}
      </p>

      <button
        onClick={handleWatched}
        disabled={processing}
        className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-lg text-white font-bold text-lg disabled:opacity-50"
      >
        {processing ? "Saving..." : "Mark as Watched"}
      </button>
    </div>
  );
}
