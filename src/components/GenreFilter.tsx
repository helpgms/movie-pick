import type { Genre } from "../type";

type Props = {
  genre: Genre | "전체";
  setGenre: (gerne: Genre | "전체") => void;
};

const genres: (Genre | "전체")[] = ["전체", "action", "comedy", "romance"];

export default function GenreFilter({ genre, setGenre }: Props) {
  return (
    <div className="flex flex-wrap gap-3 py-4">
      {genres.map((item) => (
        <button
          key={item}
          onClick={() => setGenre(item)}
          className={`rounded-lg px-5 py-2 font-medium transition ${
            genre === item
              ? "bg-red-500 text-white"
              : "bg-slate-800 text-slate-400 hover:bg-slate-700"
          }`}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
