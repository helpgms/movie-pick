import Header from "./components/Header";
import MovieInfo from "./components/MovieInfo";
import Synopsis from "./components/Synopsis";
import CastList from "./components/CastList";
import ReviewList from "./components/ReviewList";
import RecommendedMovies from "./components/RecommendedMovies";
import type { MovieList, LoadStatus, Review, Genre, ReviewInput } from "./type";
import { useEffect, useState } from "react";
import MovieListView from "./components/MovieList";
import GenreFilter from "./components/GenreFilter";
import SearchBar from "./components/SearchBar";
import ReviewForm from "./components/ReviewForm";

export default function App() {
  // 서버로 부터 메뉴 로딩
  const [remoteMovieList, setRemoteMovieList] = useState<MovieList[]>([]);
  const [remoteReviewList, setRemoteReviewList] = useState<Review[]>([]);

  // 로딩 상태 불러오기
  const [status, setStatus] = useState<LoadStatus>("loading");

  async function load() {
    setStatus("loading");
    try {
      // 파이썬 서버에
      const res = await fetch("api/moviesLists.json", { cache: "no-cache" });
      const resreviw = await fetch("api/reviews.json", { cache: "no-cache" });
      // 응답 코드 확인하기
      if (!res.ok) throw new Error(`영화 포스터 요청 실패 (${res.status})`);
      if (!resreviw.ok) throw new Error(`리뷰 요청 실패 (${resreviw.status})`);
      // 응답 json 객체 배열로 변환
      const data: MovieList[] = await res.json();
      const dataReview: Review[] = await resreviw.json();

      setRemoteMovieList(data);
      setRemoteReviewList(dataReview);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  useEffect(() => {
    // 메뉴를 불러오는 로직 : 비동기 함수(async / await)
    load();
  }, []);

  // 검색어 상태를 정의해보자 filter
  const [query, setQuery] = useState("");

  // 장르 상태 추가해보자
  const [genre, setGenre] = useState<Genre | "전체">("전체");

  // ID 상태 관리
  const [selectedId, setSelectedId] = useState<number | null>(null);

  // 찜 목록 관리
  const [favoriteIds, setFavoriteIds] = useState<number[]>(() => {
    const saved = localStorage.getItem("movie-pick-favorites");

    return saved ? JSON.parse(saved) : [];
  });

  // 찜 목록 상태 관리
  const [showFavorites, setShowFavorites] = useState<boolean>(false);

  useEffect(() => {
    localStorage.setItem("movie-pick-favorites", JSON.stringify(favoriteIds));
  }, [favoriteIds]);

  // 찜 추가 및 해제 함수
  function toggleFavorite(id: number) {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }

  // 검색어가 포함된 메뉴만 필터링 처리 + 장르 검색
  const filtered = remoteMovieList.filter((movie) => {
    const matchName = movie.name
      .toLowerCase()
      .includes(query.trim().toLowerCase());
    const matchGenre = genre === "전체" || movie.genre === genre;
    const matchFavorite = !showFavorites || favoriteIds.includes(movie.id);

    return matchName && matchGenre && matchFavorite;
  });
  const selectedMovie = remoteMovieList.find(
    (movie) => movie.id === selectedId,
  );

  function addReview(input: ReviewInput) {
    if (!selectedMovie) return;

    const newReview: Review = {
      id: Date.now(),
      movieName: selectedMovie.name,
      author: input.author,
      rating: input.rating,
      comment: input.comment,
      date: new Date(),
    };

    setRemoteReviewList((prev) => [...prev, newReview]);
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <Header
        favoriteCount={favoriteIds.length}
        showFavorites={showFavorites}
        onToggleFavorites={() => {
          setShowFavorites((prev) => !prev);
          setSelectedId(null);
        }}
      />

      {/* 검색창 */}
      <div className="mx-auto max-w-6xl px-6 py-6">
        <SearchBar query={query} setQuery={setQuery} />
        <GenreFilter genre={genre} setGenre={setGenre} />

        {/* 로딩 메시지 */}
        {status === "loading" && (
          <p className="py-10 text-center text-slate-400">
            영화 정보를 불러오는 중입니다...
          </p>
        )}

        {/* 오류 메시지 */}
        {status === "error" && (
          <div>
            <p className="mt-4 rounded-lg bg-red-950 p-4 text-red-400">
              영화를 불러오지 못했습니다..
            </p>
            <button
              onClick={load}
              className="cursor-pointer mt-3 rounded-lg bg-red-500 px-4 py-2 text-white hover:bg-red-700"
            >
              다시 시도
            </button>
          </div>
        )}
      </div>
      {/* 영화 목록 */}
      {status === "success" && selectedId === null && filtered.length > 0 && (
        <MovieListView
          movies={filtered}
          reviews={remoteReviewList}
          onSelect={setSelectedId}
          favoriteIds={favoriteIds}
          onToggleFavorite={toggleFavorite}
        />
      )}

      {/* 영화 정보 */}
      {status === "success" && selectedMovie && (
        <>
          <div className="mx-auto max-w-6xl px-6 pt-4">
            <button
              onClick={() => setSelectedId(null)}
              className="rounded-lg bg-slate-800 px-5 py-3 text-white transition hover:bg-slate-700"
            >
              ⬅️ 목록으로 돌아가기
            </button>
          </div>

          <MovieInfo movie={selectedMovie} />

          <div className="mx-auto max-w-6xl px-6">
            <button
              onClick={() => toggleFavorite(selectedMovie.id)}
              className={`rounded-lg px-5 py-3 font-medium transition ${
                favoriteIds.includes(selectedMovie.id)
                  ? "bg-red-500 text-white"
                  : "bg-slate-700 text-slate-300"
              }`}
            >
              {favoriteIds.includes(selectedMovie.id)
                ? "♥ 찜 완료"
                : "♡ 찜하기"}
            </button>
          </div>

          <Synopsis />

          <CastList cast={selectedMovie.cast} />

          <ReviewForm onAddReview={addReview} />

          <ReviewList
            reviews={remoteReviewList.filter(
              (review) => review.movieName === selectedMovie.name,
            )}
          />

          <RecommendedMovies
            movies={remoteMovieList.filter((movie) => movie.id !== selectedId)}
          />
        </>
      )}

      {/* 검색 결과 없음 */}
      {status === "success" && filtered.length === 0 && (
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
