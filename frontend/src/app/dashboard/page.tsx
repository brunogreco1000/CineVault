"use client";

import { FiFilm, FiHeart, FiZap } from "react-icons/fi";
import { GiFlame } from "react-icons/gi";
import RecentMovies from "@/components/activity/RecentMovies";
import WatchedStats from "@/components/activity/WatchedStats";
import { useUserActivity } from "@/context/UserActivityContext";

function Card({
  title,
  value,
  icon,
}: {
  title: string;
  value: string | number;
  icon: React.ReactNode;
}) {
  return (
    <div className="bg-gray-800 text-white p-6 rounded-xl shadow-2xl hover:scale-105 transform transition border">
      <div className="flex items-center gap-4">
        <div className="text-3xl">{icon}</div>
        <div>
          <h3 className="text-lg font-bold uppercase">{title}</h3>
          <p className="text-2xl font-extrabold">{value}</p>
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const { watchedMovies, favorites } = useUserActivity();

  return (
    <div className="p-6 space-y-8 min-h-screen bg-black">
      {/* Welcome Section */}
      <section className="bg-black text-red-500 py-12 px-6 text-center shadow-2xl">
        <h1 className="text-4xl md:text-5xl font-black mb-4 uppercase tracking-wider">
          Welcome to CineVault
        </h1>
        <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
          You've stepped into a sanctuary for bold cinema. No watered-down
          stories, no predictable formulas—CineVault is where films hit hard,
          stay sharp, and refuse to fade away.
        </p>
      </section>

      {/* Card Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card
          title="Movies Watched"
          value={watchedMovies.length}
          icon={<FiFilm />}
        />

        <Card
          title="Favorites"
          value={favorites.length}
          icon={<FiHeart />}
        />

        <Card
          title="Wild Recommendations"
          value={Math.max(1, watchedMovies.length % 7)} // ejemplo
          icon={<FiZap />}
        />

        <Card
          title="Explosive Films"
          value={"🔥" + (watchedMovies.length % 100)}
          icon={<GiFlame />}
        />
      </div>

      {/* STATS COMPONENT */}
      <WatchedStats />

      {/* RECENT MOVIES */}
      <RecentMovies />

      {/* Cult Cinema Highlights */}
      <section className="bg-gray-900 text-white p-6 shadow-lg border-t-4 border-gray-700 rounded-2xl">
        <h2 className="text-2xl font-bold mb-4 uppercase">Latest Cult Cinema Highlights</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-300">
          <li>“Miranda” — Classic Italian sensuality</li>
          <li>“Rites of Desire” — Stylish descent into tension</li>
          <li>“Caligula” — Power, excess, raw ambition</li>
          <li>“Shadow Echoes” — Breaks all expectations</li>
        </ul>
      </section>
    </div>
  );
}
