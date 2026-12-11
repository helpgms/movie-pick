import type { MovieList, Review } from "../type";

export const movies: MovieList[] = [
  {
    id: 1,
    name: "어벤져스: 엔드게임",
    ageRating: "12세 이상 가능",
    genre: "action",
    cast: [
      { id: 1, name: "톰 홀랜드", role: "스파이더맨" },
      { id: 2, name: "로버트 다우니 주니어", role: "아이언맨" },
      { id: 3, name: "크림슨 햄스워스", role: "토르" },
    ],
    status: "상영 중",
    poster: "/images/avengers.jpg",
  },
  {
    id: 2,
    name: "스파이더맨 노 웨이 홈",
    ageRating: "12세 이상 가능",
    genre: "action",
    cast: [
      { id: 1, name: "톰 홀랜드", role: "스파이더 맨" },
      { id: 2, name: "젠데이아", role: "MJ" },
      { id: 1, name: "토비 매과이어", role: "스파이더 맨2" },
    ],
    status: "상영 중",
    poster: "/images/spiderman.jpg",
  },

  {
    id: 3,
    name: "극한 직업",
    ageRating: "15세 이상 가능",
    genre: "comedy",
    cast: [
      { id: 1, name: "류승룡", role: "고반장" },
      { id: 2, name: "이하늬", role: "장형사" },
      { id: 1, name: "진선규", role: "마형사" },
    ],
    status: "상영 종료",
    poster: "/images/hardjobs.jpg",
  },
  {
    id: 4,
    name: "어바웃 타임",
    ageRating: "15세 이상 가능",
    genre: "romance",
    cast: [
      { id: 1, name: "도널 글리슨", role: "팀" },
      { id: 2, name: "레이첼 맥아담스", role: "메리" },
      { id: 1, name: "빌 나이", role: "팀 아빠" },
    ],
    status: "개봉 예정",
    poster: "/images/abouttime.jpg",
  },
];

export const reviews: Review[] = [
  {
    id: 1,
    movieName: "어벤져스: 엔드게임",
    author: "손흥민",
    rating: 5,
    comment: "재밌다",
    date: new Date("2026-12-09"),
  },
  {
    id: 2,
    movieName: "어벤져스: 엔드게임",
    author: "토트넘",
    rating: 4,
    comment: "조금 재밌다",
    date: new Date("2026-12-09"),
  },
  {
    id: 3,
    movieName: "어벤져스: 엔드게임",
    author: "레버쿠젠",
    rating: 4.3,
    comment: "주인공들이 다 나와서 재밌다",
    date: new Date("2026-12-09"),
  },
];
