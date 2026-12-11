import type { MovieList, Review } from "../type";

type Props = {
  movie: MovieList;
  reviews: Review[];
  onSelect: (id: number) => void;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
};

export default function MovieList({
  movie,
  reviews,
  onSelect,
  isFavorite,
  onToggleFavorite,
}: Props) {
  const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0);
  const averageRating =
    reviews.length > 0
      ? (totalRating / reviews.length).toFixed(1)
      : "리뷰 없음";
  return (
    <div
      onClick={() => onSelect(movie.id)}
      className="overflow-hidden rounded-xl bg-slate-800
                  shadow-lg cursor-pointer transition
                  hover:-translate-y-1 hover:shadow-xl"
    >
      <img
        src={movie.poster}
        alt={movie.name}
        className="w-full aspect-[2/3] object-cover"
      />

      <div className="p-4">
        <h3 className="text-lg font-bold text-white">{movie.name}</h3>

        <p className="mt-1 text-sm text-slate-400">{movie.genre}</p>

        <p className="mt-3 font-semibold text-yellow-400">★ {averageRating}</p>
        {/* 찜 버튼 생성 */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(movie.id);
          }}
          className={`mt-3 w-full rounded-lg px-4 py-2 font-medium transition ${
            isFavorite
              ? "bg-red-500 text-white"
              : "bg-slate-700 text-slate-300 hover:bg-slate-600"
          }`}
        >
          {isFavorite ? "♥ 찜 완료" : "♡ 찜하기"}
        </button>
      </div>
    </div>
  );
}
