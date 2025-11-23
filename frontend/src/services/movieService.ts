// 🔥 C:\Users\bruno\React\CineVault\frontend\src\services\movieService.ts
import api from "./api";

export interface Movie {
  id: number;
  title: string;
  poster: string;
  genre?: string;
  country?: string;
  actors?: string;
  director?: string;
}

export const getMovies = async (): Promise<Movie[]> => {
  try {
    const res = await api.get("/movies");

    const data = Array.isArray(res.data)
      ? res.data
      : res.data?.movies || res.data?.data || [];

    return data.map((movie: any) => ({
      id: movie.id,
      title: movie.title,
      poster:
        movie.poster && movie.poster.trim() !== ""
          ? movie.poster
          : `https://via.placeholder.com/300x450?text=${encodeURIComponent(
              movie.title || "No Title"
            )}`,
      genre: movie.genre,
      country: movie.country,
      actors: movie.actors,
      director: movie.director,
    }));
  } catch (error) {
    console.error("Error fetching movies:", error);
    throw error;
  }
};

export const getMovieById = async (id: number | string): Promise<Movie> => {
  try {
    const res = await api.get(`/movies/${id}`);
    const movie = res.data;

    return {
      id: movie.id,
      title: movie.title,
      poster:
        movie.poster && movie.poster.trim() !== ""
          ? movie.poster
          : `https://via.placeholder.com/300x450?text=${encodeURIComponent(
              movie.title || "No Title"
            )}`,
      genre: movie.genre,
      country: movie.country,
      actors: movie.actors,
      director: movie.director,
    };
  } catch (error) {
    console.error("Error fetching movie by ID:", error);
    throw error;
  }
};
