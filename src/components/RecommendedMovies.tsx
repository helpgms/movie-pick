import type { MovieList } from "../type";

type Props = {
  movies: MovieList[];
};

export default function RecommendedMovies({ movies }: Props) {
  return (
    <section className="max-w-6xl mx-auto px-6 py-8">
      <h2 className="text-2xl font-bold text-white mb-4">
        함께 보면 좋은 영화
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="bg-slate-800 rounded-xl overflow-hidden"
          >
            <img
              src={movie.poster}
              alt={movie.name}
              className="w-full h-64 object-contain"
            />

            <div className="p-4">
              <h3 className="font-bold">{movie.name}</h3>
              <p className="text-slate-400 text-sm">{movie.genre}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
