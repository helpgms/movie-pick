type Props = {
  query: string;
  setQuery: (query: string) => void;
};

export default function SearchBar({ query, setQuery }: Props) {
  return (
    <input
      type="text"
      placeholder="영화 제목을 검색하세요."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      className="w-full rounded-xl border border-slate-700
                           bg-slate-800 px-5 py-3 text-white
                           placeholder:text-slate-400
                           focus:border-red-500 focus:outline-none"
    />
  );
}
