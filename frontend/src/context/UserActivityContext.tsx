"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Movie } from "./MovieContext";

interface UserActivityContextProps {
  watchedMovies: Movie[];
  recentMovies: Movie[];
  favorites: Movie[];
  stats: {
    totalWatched: number;
    lastWatchedDate: string | null;
    favoriteGenres: string[];
  };
  addWatchedMovie: (movie: Movie) => void;
  toggleFavorite: (movie: Movie) => void;
}

const UserActivityContext = createContext<UserActivityContextProps | undefined>(undefined);

export const UserActivityProvider = ({ children }: { children: ReactNode }) => {
  const [watchedMovies, setWatchedMovies] = useState<Movie[]>([]);
  const [recentMovies, setRecentMovies] = useState<Movie[]>([]);
  const [favorites, setFavorites] = useState<Movie[]>([]);

  // Load everything from localStorage
  useEffect(() => {
    const savedWatched = localStorage.getItem("watchedMovies");
    const savedFavs = localStorage.getItem("favoriteMovies");

    if (savedWatched) {
      const parsed = JSON.parse(savedWatched);
      setWatchedMovies(parsed);
      setRecentMovies(parsed.slice(0, 5));
    }

    if (savedFavs) {
      setFavorites(JSON.parse(savedFavs));
    }
  }, []);

  // Save watched
  useEffect(() => {
    localStorage.setItem("watchedMovies", JSON.stringify(watchedMovies));
  }, [watchedMovies]);

  // Save favorites
  useEffect(() => {
    localStorage.setItem("favoriteMovies", JSON.stringify(favorites));
  }, [favorites]);

  const addWatchedMovie = (movie: Movie) => {
    const already = watchedMovies.find((m) => m.id === movie.id);
    if (already) return; // prevent duplicates

    const movieWithDate = {
      ...movie,
      watchedAt: new Date().toISOString(),
    };

    const updated = [movieWithDate, ...watchedMovies];

    setWatchedMovies(updated);
    setRecentMovies(updated.slice(0, 5));
  };

  const toggleFavorite = (movie: Movie) => {
    const exists = favorites.find((m) => m.id === movie.id);

    if (exists) {
      setFavorites(favorites.filter((m) => m.id !== movie.id));
    } else {
      setFavorites([movie, ...favorites]);
    }
  };

  const stats = {
    totalWatched: watchedMovies.length,
    lastWatchedDate: watchedMovies[0]?.watchedAt || null,
    favoriteGenres: getFavoriteGenres(watchedMovies),
  };

  return (
    <UserActivityContext.Provider
      value={{
        watchedMovies,
        recentMovies,
        favorites,
        stats,
        addWatchedMovie,
        toggleFavorite,
      }}
    >
      {children}
    </UserActivityContext.Provider>
  );
};

const getFavoriteGenres = (movies: any[]) => {
  const genreCount: Record<string, number> = {};

  movies.forEach((m) => {
    if (m.genre) {
      const g = m.genre;
      genreCount[g] = (genreCount[g] || 0) + 1;
    }
  });

  return Object.entries(genreCount)
    .sort((a, b) => b[1] - a[1])
    .map(([genre]) => genre)
    .slice(0, 3);
};

export const useUserActivity = () => {
  const ctx = useContext(UserActivityContext);
  if (!ctx) throw new Error("useUserActivity must be used within UserActivityProvider");
  return ctx;
};
