// 타입 구성
export type Genre = "action" | "comedy" | "romance";
export type AgeRating =
  | "12세 이상 가능"
  | "15세 이상 가능"
  | "청소년 관람 불가";
export type ShowStatus = "상영 중" | "개봉 예정" | "상영 종료";

// 영화 상영표
export type MovieList = {
  id: number;
  name: string;
  ageRating: AgeRating;
  genre: Genre;
  cast: CastMember[];
  status: ShowStatus;
};

// 출연진 정보
export type CastMember = {
  id: number;
  name: string;
  role: string;
};

// 리뷰
export type Review = {
  id: number;
  movieName: string;
  author: string;
  rating: number;
  comment: string;
  date: Date;
};
