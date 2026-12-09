export default function Header() {
  return (
    <header className="bg-slate-950 border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-yellow-400 text-xl font-extrabold tracking-wider">
          MOVIE PICK
        </h1>

        <nav className="flex gap-5 text-sm text-slate-300">
          <a href="#synopsis">소개</a>
          <a href="#cast">출연진</a>
          <a href="#reviews">리뷰</a>
        </nav>
      </div>
    </header>
  );
}
