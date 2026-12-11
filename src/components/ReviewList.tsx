import type { Review } from "../type";

type Props = {
  reviews: Review[];
};

export default function ReviewList({ reviews }: Props) {
  const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0);
  const averageRating =
    reviews.length > 0 ? (totalRating / reviews.length).toFixed(1) : 0.0;
  return (
    <section id="reviews" className="max-w-6xl mx-auto px-6 py-8">
      <h2 className="text-2xl font-bold text-white mb-4">
        관객 리뷰
        <span className="text-yellow-400 text-sm ml-3">
          평균 {averageRating}
        </span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {reviews.map((review) => (
          <div key={review.id} className="bg-slate-800 rounded-xl p-5">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-white">{review.author}</h3>

              <span className="text-yellow-400 font-bold">
                ★ {review.rating}
              </span>
            </div>

            <p className="text-slate-300 mt-3">{review.comment}</p>

            <p className="text-slate-500 text-xs mt-3">
              new Date(review.date).toLocaleDateString()
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
