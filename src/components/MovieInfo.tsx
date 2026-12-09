import type { MovieList } from "../type";

type Props = {
  movie: MovieList;
};

export default function MovieInfo({ movie }: Props) {
  return (
    <section className="max-w-6xl mx-auto px-6 py-10">
      <div className="flex flex-col md:flex-row items-center gap-8">
        {/* 영화 포스터 */}
        <div className="w-48 h-72 shrink-0 bg-linear-to-br from-indigo-600 to-purple-900 rounded-xl flex items-end p-4">
          <span className="text-white font-bold">{movie.name}</span>
        </div>

        {/* 영화 정보 */}
        <div className="flex flex-col gap-3">
          {/* 관람 등급 */}
          <span className="bg-sky-600 text-white text-xs font-bold px-3 py-1 rounded-full w-fit">
            {movie.ageRating}
          </span>

          {/* 영화 제목 */}
          <h2 className="text-3xl font-bold text-white">{movie.name}</h2>

          {/* 장르 */}
          <p className="text-slate-400 text-sm">{movie.genre}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="bg-sky-600 text-white text-xs font-bold px-3 py-1 rounded-full">
            {movie.ageRating}
          </span>

          <span className="bg-yellow-400 text-slate-900 text-xs font-bold px-3 py-1 rounded-full">
            {movie.status}
          </span>
        </div>
      </div>
    </section>
  );
}
