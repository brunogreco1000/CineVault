// src/movie/dto/create-movie.dto.ts
export class CreateMovieDto {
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
  keywords?: string;
  poster?: string;
}
