/* ===== 이 파일만 고치면 사이트 내용이 바뀝니다 =====
   글자는 "한국어" 하나만 쓰거나 { ko: "한국어", en: "English" } 로 쓰세요.

   작품 한 개에 쓸 수 있는 항목
     title   제목            date   "2026-12-20" 형식
     views   조회수(숫자)    tool   사용한 AI 툴
     on      올린 곳 표시: IG YT X
     series  시리즈 이름     brand  광고주 이름 (있으면 '광고 작업'에 나옴)
     video   "media/파일.mp4"  또는  youtube  유튜브 영상 ID
     link    인스타 등 원본 주소
     thumb   "media/썸네일.jpg"  (없으면 art 그림이 나옴)
     art     임시 그림: run sea train snow roof forest
*/
const SITE = {
  sample: true,                       // 진짜 내용으로 바꾼 뒤 false
  name: "내 이름",
  role: { ko: "AI 영상 크리에이터", en: "AI film creator" },
  intro: {
    ko: "짧은 세로 영상으로 이야기를 만듭니다. 추격, 재난, 판타지 장면을 주로 다루고 브랜드 영상도 함께 작업합니다.",
    en: "I tell stories in short vertical films: chases, disasters and fantasy scenes, plus work with brands."
  },
  email: "hello@example.com",
  avatar: "",                         // 프로필 사진 "media/profile.jpg" (없으면 이름 첫 글자)
  featured: 0,                        // 최근 7일 안에 올린 작품이 없을 때 맨 위에 나올 작품 순서 (0이 첫 번째)
  cast: [                             // 시리즈 탭의 등장인물. img: "media/인물.jpg"
    { name: { ko: "하루", en: "Haru" }, hair: "#e58aa8", wear: "#33415f" },
    { name: { ko: "도윤", en: "Doyun" }, hair: "#20202a", wear: "#7b2f3a", short: true },
    { name: { ko: "세아", en: "Sea" }, hair: "#4a2d22", wear: "#e9e2d4" },
    { name: { ko: "이안", en: "Ian" }, hair: "#8c6a45", wear: "#2d4a43", short: true }
  ],
  channels: [
    { name: "Instagram", followers: 12000, url: "https://www.instagram.com/" },
    { name: "YouTube", followers: 4800, url: "https://www.youtube.com/" },
    { name: "X", followers: 2100, url: "https://x.com/" }
  ],
  fields: ["AI 영상·이미지 툴", "앱·플랫폼", "게임", "엔터테인먼트"],
  works: [
    { title: { ko: "막차가 떠나기 전에", en: "Before the last train" }, date: "2026-12-21", views: 184000, on: "IG", tool: "Seedance", series: "밤의 노선", art: "train" },
    { title: { ko: "옥상 끝까지 뛰어", en: "Run to the edge" }, date: "2026-12-14", views: 132000, on: "IG", tool: "Kling", art: "roof" },
    { title: { ko: "파도가 도시를 삼킨 날", en: "The day the sea came in" }, date: "2026-12-06", views: 97000, on: "IG", tool: "Seedance", art: "sea" },
    { title: { ko: "눈보라 속 케이블카", en: "Cable car in the blizzard" }, date: "2026-11-28", views: 88000, on: "IG", tool: "PixVerse", brand: "샘플 브랜드 A", art: "snow" },
    { title: { ko: "숲이 기억하는 것", en: "What the forest remembers" }, date: "2026-11-19", views: 61000, on: "IG", tool: "Kling", series: "숲의 아이", art: "forest" },
    { title: { ko: "해 질 녘 추격전", en: "Chase at sundown" }, date: "2026-11-11", views: 54000, on: "IG", tool: "Seedance", art: "run" },
    { title: { ko: "종점에서 만난 사람", en: "Someone at the terminus" }, date: "2026-12-26", views: 39000, on: "IG", tool: "Seedance", series: "밤의 노선", art: "train", hue: 150 },
    { title: { ko: "등불을 든 아이", en: "The child with a lantern" }, date: "2026-12-02", views: 33000, on: "IG", tool: "Kling", series: "숲의 아이", art: "forest", hue: 190 },
    { title: { ko: "새 신발의 첫 질주", en: "First run in new shoes" }, date: "2026-10-30", views: 27000, on: "IG", tool: "PixVerse", brand: "샘플 브랜드 B", art: "run", hue: 200 },
    { title: { ko: "등대까지 삼 분", en: "Three minutes to the lighthouse" }, date: "2026-10-22", views: 21000, on: "IG", tool: "Kling", art: "sea", hue: 60 }
  ]
};
