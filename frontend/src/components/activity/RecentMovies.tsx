"use client";

import { useUserActivity } from "@/context/UserActivityContext";

export default function RecentMovies() {
  const { recentMovies } = useUserActivity();

  if (recentMovies.length === 0)
    return (
      <div className="text-gray-400 text-sm">
        You haven't watched any movie yet.
      </div>
    );

  return (
    <div className="space-y-3">
      <h2 className="text-xl font-bold text-red-500 uppercase">Recently Watched</h2>

      <ul className="space-y-2">
        {recentMovies.map((movie) => (
          <li key={movie.id} className="flex items-center gap-4 bg-gray-900 p-3 rounded-xl">
            <img
              src={movie.poster}
              alt={movie.title}
              className="w-12 h-16 rounded-md object-cover"
            />

            <div className="flex flex-col">
              <span className="text-white font-semibold">{movie.title}</span>
              <span className="text-gray-400 text-sm">
                Watched on: {new Date(movie.watchedAt!).toLocaleDateString()}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
