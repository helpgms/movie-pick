type Props = {
  favoriteCount: number;
  showFavorites: boolean;
  onToggleFavorites: () => void;
};

export default function Header({
  favoriteCount,
  showFavorites,
  onToggleFavorites,
}: Props) {
  return (
    <header className="bg-slate-950 border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-yellow-400 text-xl font-extrabold tracking-wider">
          MOVIE PICK
        </h1>

        <nav className="flex items-center gap-5 text-sm text-slate-300">
          <a href="#synopsis">소개</a>
          <a href="#cast">출연진</a>
          <a href="#reviews">리뷰</a>
          <button
            onClick={onToggleFavorites}
            className={`rounded-lg px-4 py-2 font-medium transition ${
              showFavorites
                ? "bg-red-500 text-white"
                : "bg-slate-800 text-white hover:bg-slate-700"
            }`}
          >
            {showFavorites
              ? "전체 영화 보기"
              : `♥ 찜한 영화 (${favoriteCount})`}
          </button>
        </nav>
      </div>
    </header>
  );
}
