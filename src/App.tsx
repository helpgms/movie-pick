import Header from "./components/Header";
import MovieInfo from "./components/MovieInfo";
import Synopsis from "./components/Synopsis";
import CastList from "./components/CastList";
import ReviewList from "./components/ReviewList";
import RecommendedMovies from "./components/RecommendedMovies";
import type { MovieList } from "./type";

import { movies, reviews } from "./data/movies";
import { useEffect, useState } from "react";
import type { from } from "node:stream/iter";

export default function App() {
  // 서버로 부터 메뉴 로딩
  const [remoteMovieList, setRemoteMovieList] = useState<MovieList[]>([]);

  // 로딩 진행 상태
  const [loading, setLoading] = useState(true);

  // 오류 메시지 상태
  const [error, setError] = useState<string>("");

  useEffect(() => {
    // 메뉴를 불러오는 로직 : 비동기 함수(async / await)
    async function load() {
      try {
        // 파이썬 서버에
        const res = await fetch("api/moviesLists.json", { cache: "no-cache" });
        // 응답 코드 확인하기
        if (!res.ok) throw new Error(`메뉴 요청 실패 (${res.status})`);
        // 응답 json 객체 배열로 변환
        const data: MovieList[] = await res.json();
        setRemoteMovieList(data);
      } catch (e) {
        // 백엔 폴더 에러 시 기존 데이터로 수납
        setRemoteMovieList(movies);
        // 오류 메시지
        setError(e instanceof Error ? e.message : "알 수 없는 오류");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  // 검색어 상태를 정의해보자 filter
  const [query, setQuery] = useState("");
  // 검색어가 포함된 메뉴만 필터링 처리
  const filtered = remoteMovieList.filter((movie) =>
    movie.name.includes(query.trim()),
  );

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <Header />

      {/* 검색창 */}
      <div className="mx-auto max-w-6xl px-6 py-6">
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

        {/* 로딩 메시지 */}
        {loading && (
          <p className="py-10 text-center text-slate-400">
            영화 정보를 불러오는 중입니다...
          </p>
        )}

        {/* 오류 메시지 */}
        {error && (
          <p className="mt-4 rounded-lg bg-red-950 p-4 text-red-400">{error}</p>
        )}
      </div>

      {/* 영화 정보 */}
      {!loading && filtered.length > 0 && (
        <>
          <MovieInfo movie={filtered[0]} />
          <Synopsis />
          <CastList cast={filtered[0].cast} />

          <ReviewList
            reviews={reviews.filter(
              (review) => review.movieName === filtered[0].name,
            )}
          />

          <RecommendedMovies movies={remoteMovieList.slice(1)} />
        </>
      )}

      {/* 검색 결과 없음 */}
      {!loading && filtered.length === 0 && (
        <div className="py-20 text-center">
          <p className="text-xl font-semibold">검색 결과가 없습니다.</p>
          <p className="mt-2 text-slate-400">
            다른 영화 제목으로 검색해 보세요.
          </p>
        </div>
      )}
    </div>
  );
}
