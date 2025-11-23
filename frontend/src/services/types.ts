// src/services/types.ts
export interface Movie {
  id: number;
  title: string;
  genre: string;
  description: string;
  actors: string;
  director: string;
  country: string;
  episodes: number;
  duration: number;
  release: number;
  imdb: number;
  keywords?: string | null;
  poster?: string | null;
  type?: string;
  videoUrl?: string;
}
