"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import api from "@/services/api";

export interface Movie {
  id: number;
  title: string;
  poster: string;
  genre?: string;
  country?: string;
  actors?: string;
  director?: string;
  watchedAt?: string;
  description?: string;
  release?: number;
  duration?: number;
  imdb?: number;
  videoUrl?: string;
}

interface MovieContextProps {
  selectedGenre: string | null;
  selectedCountry: string | null;
  search: string;
  movies: Movie[];
  loading: boolean;
  error: string | null;
  selectedMovie: Movie | null;
  setSelectedGenre: (genre: string | null) => void;
  setSelectedCountry: (country: string | null) => void;
  setSearch: (term: string) => void;
  setSelectedMovie: (movie: Movie | null) => void;
  refreshMovies: () => void;
}

const MovieContext = createContext<MovieContextProps | undefined>(undefined);

export const MovieProvider = ({ children }: { children: ReactNode }) => {
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const [search, setSearch] = useState<string>("");
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  const fetchMovies = async () => {
    setLoading(true);
    setError(null);

    try {
      const query = new URLSearchParams();
      if (selectedGenre) query.append("genre", selectedGenre);
      if (selectedCountry) query.append("country", selectedCountry);
      if (search) query.append("search", search);

      const res = await api.get(`/movies?${query.toString()}`);
      const data = Array.isArray(res.data) ? res.data : res.data?.movies || res.data?.data || [];

      const moviesWithPoster: Movie[] = data.map((movie: any) => ({
        ...movie,
        poster: movie.poster || `https://via.placeholder.com/120x180?text=${encodeURIComponent(movie.title)}`,
      }));

      setMovies(moviesWithPoster);
    } catch (err: any) {
      console.error(err);
      setError("Failed to fetch movies");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, [selectedGenre, selectedCountry, search]);

  return (
    <MovieContext.Provider
      value={{
        selectedGenre,
        selectedCountry,
        search,
        movies,
        loading,
        error,
        selectedMovie,
        setSelectedGenre,
        setSelectedCountry,
        setSearch,
        setSelectedMovie,
        refreshMovies: fetchMovies,
      }}
    >
      {children}
    </MovieContext.Provider>
  );
};

export const useMovieContext = () => {
  const context = useContext(MovieContext);
  if (!context) throw new Error("useMovieContext must be used within a MovieProvider");
  return context;
};
   
