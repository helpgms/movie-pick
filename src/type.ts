// 타입 구성
export type Genre = "action" | "comedy" | "romance";
// 관람 등급
export type AgeRating =
  | "12세 이상 가능"
  | "15세 이상 가능"
  | "청소년 관람 불가";

// 영화 상태
export type ShowStatus = "상영 중" | "개봉 예정" | "상영 종료";

// 로딩 타입 설정
export type LoadStatus = "loading" | "success" | "error";

// 뷰 모드
export type ViewMode = "list" | "detail";

// 리뷰 작성 -> 키워드 pick를 이용해서 밑에 리뷰 타입에서 빼오기.
export type ReviewInput = Pick<Review, "author" | "rating" | "comment">;

// 영화 상영표
export type MovieList = {
  id: number;
  name: string;
  ageRating: AgeRating;
  genre: Genre;
  cast: CastMember[];
  status: ShowStatus;
  poster: string;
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
