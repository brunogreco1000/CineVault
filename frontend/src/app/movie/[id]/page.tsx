// RUTA: src/app/movie/[id]/page.tsx

import { notFound } from "next/navigation";
import MovieDetailPage from "@/components//layout/MovieDetailPage";
import { getMovieById } from "@/services/movieService";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function MoviePage({ params }: PageProps) {
  // 🟢 IMPORTANTE → ahora params ES UNA PROMESA
  const { id } = await params;

  const movieId = Number(id);

  if (isNaN(movieId)) {
    return notFound();
  }

  const movie = await getMovieById(movieId);

  if (!movie) {
    return notFound();
  }

  return <MovieDetailPage movie={movie} />;
}
