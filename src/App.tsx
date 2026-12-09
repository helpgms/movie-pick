import Header from "./components/Header";
import MovieInfo from "./components/MovieInfo";
import { movies, reviews } from "./data/movies";
import Synopsis from "./components/Synopsis";
import CastList from "./components/CastList";
import ReviewList from "./components/ReviewList";
import RecommendedMovies from "./components/RecommendedMovies";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <Header />
      <MovieInfo movie={movies[0]} />
      <Synopsis />
      <CastList cast={movies[0].cast} />
      <ReviewList
        reviews={reviews.filter(
          (review) => review.movieName === movies[0].name,
        )}
      />
      <RecommendedMovies movies={movies.slice(1)} />
    </div>
  );
}
