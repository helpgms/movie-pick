import type { MovieList, Review } from "../type";
import MovieCard from "./MovieCard";

type Props = {
  movies: MovieList[];
  reviews: Review[];
  onSelect: (id: number) => void;
  favoriteIds: number[];
  onToggleFavorite: (id: number) => void;
};

export default function MovieList({
  movies,
  reviews,
  onSelect,
  favoriteIds,
  onToggleFavorite,
}: Props) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-8">
      <h2 className="mb-6 text-2xl font-bold text-white">전체 영화</h2>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {/* map() */}
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            reviews={reviews.filter(
              (review) => review.movieName === movie.name,
            )}
            onSelect={onSelect}
            isFavorite={favoriteIds.includes(movie.id)}
            onToggleFavorite={onToggleFavorite}
          />
        ))}
      </div>
    </section>
  );
}
