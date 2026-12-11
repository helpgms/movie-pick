import type { ReviewInput } from "../type";
import { useState } from "react";

type Props = {
  onAddReview: (review: ReviewInput) => void;
};

export default function ReviewForm({ onAddReview }: Props) {
  const [author, setAuthor] = useState<string>("");
  const [rating, setRating] = useState<number>(5);
  const [comment, setComment] = useState<string>("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!author.trim() || !comment.trim()) {
      alert("닉네임과 리뷰 내용을 입력해주세요.");
      return;
    }

    onAddReview({
      author: author.trim(),
      rating,
      comment: comment.trim(),
    });

    // 입력값 초기화
    setAuthor("");
    setRating(5);
    setComment("");
  }

  return (
    <section className="max-w-6xl mx-auto px-6 py-6">
      <form
        onSubmit={handleSubmit}
        className="bg-slate-800 rounded-xl p-6 space-y-4"
      >
        <h2 className="text-xl font-bold text-white">리뷰 작성</h2>

        <div>
          <label className="block mb-2 text-sm text-slate-300">닉네임</label>
          <input
            type="text"
            placeholder="닉네임을 입력하세요"
            className="w-full rounded-lg bg-slate-900 border border-slate-700 p-3 text-white"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
          />
        </div>

        <div>
          <label className="block mb-2 text-sm text-slate-300">평점</label>
          <select
            className="w-full rounded-lg bg-slate-900 border border-slate-700 p-3 text-yellow-400"
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
          >
            <option value={5}>★★★★★ (5점)</option>
            <option value={4}>★★★★ (4점)</option>
            <option value={3}>★★★ (3점)</option>
            <option value={2}>★★ (2점)</option>
            <option value={1}>★ (1점)</option>
          </select>
        </div>

        <div>
          <label className="block mb-2 text-sm text-slate-300">리뷰 내용</label>
          <textarea
            placeholder="영화에 대한 감상을 남겨주세요."
            rows={4}
            className="w-full rounded-lg bg-slate-900 border border-slate-700 p-3 text-white"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-yellow-400 py-3 font-bold text-slate-900 hover:bg-yellow-300 transition"
        >
          리뷰 등록
        </button>
      </form>
    </section>
  );
}
