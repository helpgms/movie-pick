import type { MovieList } from "../types";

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
        {/* 스파이더맨 */}
        <div className="bg-slate-800 rounded-xl overflow-hidden">
          <div className="h-32 bg-linear-to-br from-cyan-500 to-teal-700" />
          <div className="p-4">
            <h3 className="font-bold">{movies[0].name}</h3>
            <p className="text-slate-400 text-sm">{movies[0].genre}</p>
          </div>
        </div>

        {/* 극한직업 */}
        <div className="bg-slate-800 rounded-xl overflow-hidden">
          <div className="h-32 bg-linear-to-br from-red-500 to-orange-700" />
          <div className="p-4">
            <h3 className="font-bold">{movies[1].name}</h3>
            <p className="text-slate-400 text-sm">{movies[1].genre}</p>
          </div>
        </div>

        {/* 어바웃 타임 */}
        <div className="bg-slate-800 rounded-xl overflow-hidden">
          <div className="h-32 bg-linear-to-br from-yellow-400 to-pink-600" />
          <div className="p-4">
            <h3 className="font-bold">{movies[2].name}</h3>
            <p className="text-slate-400 text-sm">{movies[2].genre}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
