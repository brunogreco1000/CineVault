"use client";

import { useUserActivity } from "@/context/UserActivityContext";

export default function WatchedStats() {
  const { stats} = useUserActivity();

  return (
    <div className="bg-gray-800 p-6 rounded-xl shadow-xl border border-gray-700 text-white">
      <h2 className="text-xl font-bold text-red-500 uppercase mb-4">Your Stats</h2>

      <div className="space-y-2">
        <p><strong>Total Movies Watched:</strong> {stats.totalWatched}</p>

        <p>
          <strong>Last Watched:</strong>{" "}
          {stats.lastWatchedDate
            ? new Date(stats.lastWatchedDate).toLocaleDateString()
            : "—"}
        </p>

        <p>
          <strong>Favorite Genres:</strong>{" "}
          {stats.favoriteGenres.length > 0 ? stats.favoriteGenres.join(", ") : "—"}
        </p>
      </div>
    </div>
  );
}
