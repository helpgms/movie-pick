import type { CastMember } from "../type";

type Props = {
  cast: CastMember[];
};

export default function CastList({ cast }: Props) {
  return (
    <section id="cast" className="max-w-6xl mx-auto px-6 py-8">
      <h2 className="text-2xl font-bold text-white mb-4">출연진</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {cast.map((actor) => (
          <div
            key={actor.id}
            className="bg-slate-800 rounded-xl p-5 text-center"
          >
            <div className="w-16 h-16 bg-slate-600 rounded-full mx-auto mb-3 flex items-center justify-center text-xl font-bold">
              {actor.name[0]}
            </div>

            <h3 className="text-white font-bold">{actor.name}</h3>

            <p className="text-slate-400 text-sm mt-1">{actor.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
