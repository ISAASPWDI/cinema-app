import { MediaType, Movie } from "./CinemaService";

export interface FavouriteStats {
  total: number;
  byType: Record<MediaType, number>;
  topGenre: string | null;
  averageRating: number | null;
}

export function favouriteStats(favourites: Movie[]): FavouriteStats {
  const byType: Record<MediaType, number> = { Movies: 0, Series: 0, Tv: 0 };
  const genres = new Map<string, number>();
  for (const movie of favourites) {
    byType[movie.type]++;
    genres.set(movie.genre, (genres.get(movie.genre) ?? 0) + 1);
  }
  const topGenre = [...genres].sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;
  const averageRating = favourites.length
    ? Math.round((favourites.reduce((sum, movie) => sum + movie.rating, 0) / favourites.length) * 10) / 10
    : null;
  return { total: favourites.length, byType, topGenre, averageRating };
}
