/* ===== 이 파일만 고치면 사이트 내용이 바뀝니다 =====
   글자는 "한국어" 하나만 쓰거나 { ko: "한국어", en: "English" } 로 쓰세요.

   작품 한 개에 쓸 수 있는 항목
     title   제목            date   "2026-12-20" 형식
     views   조회수(숫자)    tool   사용한 AI 툴
     on      올린 곳 표시: IG YT X
     series  시리즈 이름     brand  광고주 이름 (있으면 '광고 작업'에 나옴)
     video   "media/파일.mp4"  또는  youtube  유튜브 영상 ID
     link    인스타 등 원본 주소
     thumb   "media/썸네일.jpg"  (없으면 제목이 적힌 표지가 나옴)
     wide    가로 영상이면 true
     near    날짜를 모를 때 최신순 정렬에만 쓰는 날짜
     art     임시 그림: run sea train snow roof forest
*/
const SITE = {
  sample: false,                       // 진짜 내용으로 바꾼 뒤 false
  name: "wadda",
  role: { ko: "AI 드라마 · 단편 영상", en: "AI drama · Short film" },
  intro: {
    ko: "AI BL 드라마 《친구라기엔》부터 짧지만 오래 남는 이야기를 만듭니다.",
    en: "I make short AI stories that stay with you, starting with the BL drama series 친구라기엔."
  },
  email: "thru3444@gmail.com",
  avatar: "media/profile.jpg",                         // 프로필 사진 "media/profile.jpg" (없으면 이름 첫 글자)
  featured: 0,                        // 최근 7일 안에 올린 작품이 없을 때 맨 위에 나올 작품 순서 (0이 첫 번째)
  cast: [                             // 시리즈 탭의 등장인물
    { name: { ko: "서준", en: "Seojun" }, img: "media/cast-seojun.jpg" },
    { name: { ko: "도윤", en: "Doyun" }, img: "media/cast-doyun.jpg" }
  ],
  channels: [                         // followers를 적으면 숫자가 나옵니다
    { name: "Instagram", url: "https://www.instagram.com/wa.dda.ss/", followers: 30000 },
    { name: "Instagram · eili.universe", url: "https://www.instagram.com/eili.universe/", followers: 3314 },
    { name: "YouTube", url: "https://www.youtube.com/channel/UC4EKcM7Illyu65mITGunAMA", followers: 2770 },
    { name: "X", url: "https://x.com/wadda1018", followers: 15100 }
  ],
  partners: ["Pollo AI", "DomoAI", "NewTake", "Topview", "Xbrush"],
  works: [
    {"title": "친구라기엔 S2 EP.17 「소원은 아직」 예고", "date": "2026-12-28", "views": 2677, "on": "YT", "series": "친구라기엔 시즌2", "youtube": "9jy6h_Jevdo", "thumb": "media/9jy6h_Jevdo.jpg"},
    {"title": "친구를 사물함에 가뒀는데, 열 때마다 다른 애가 나온다", "date": "2026-12-28", "views": 497000, "on": "IG", "link": "https://www.instagram.com/reel/DhgjbF6SRdt/", "thumb": "media/DhgjbF6SRdt.jpg"},
    {"title": "친구라기엔 S2 EP.16 「거짓말 금지」", "date": "2026-12-26", "views": 7442, "on": "YT", "series": "친구라기엔 시즌2", "youtube": "p6VHXTl375c", "thumb": "media/p6VHXTl375c.jpg", "wide": true},
    {"title": "저는 앉으시라고만 했어요.", "date": "2026-12-26", "views": 630000, "on": "IG", "link": "https://www.instagram.com/reel/DhasoOySMUf/", "thumb": "media/DhasoOySMUf.jpg"},
    {"title": "저는 분명히 사과했어요.", "date": "2026-12-25", "views": 471000, "on": "IG", "link": "https://www.instagram.com/reel/DhZP9w0yUby/", "thumb": "media/DhZP9w0yUby.jpg"},
    {"title": "덥다고 창문 열지 마세요.", "date": "2026-12-25", "views": 372000, "on": "IG", "link": "https://www.instagram.com/reel/DhYhcceSQG2/", "thumb": "media/DhYhcceSQG2.jpg"},
    {"title": "친구라기엔 크리스마스 특별편 「산타는 없어」", "date": "2026-12-24", "views": 8330, "on": "YT", "series": "친구라기엔 시즌2", "youtube": "2QxKifecuNE", "thumb": "media/2QxKifecuNE.jpg"},
    {"title": "딸만 넷인 아빠가 접어 둔 꿈, 딸들이 다시 꺼냈다", "date": "2026-12-24", "views": 3479000, "on": "IG", "link": "https://www.instagram.com/reel/DhVj7X8TnBB/", "tool": "Topview", "thumb": "media/DhVj7X8TnBB.jpg"},
    {"title": "친구라기엔 S2 EP.15 「토요일 일곱 시」", "date": "2026-12-23", "views": 6212, "on": "YT", "series": "친구라기엔 시즌2", "youtube": "ztOQf9UtRy8", "thumb": "media/ztOQf9UtRy8.jpg", "wide": true},
    {"title": "에취!", "date": "2026-12-23", "views": 1002000, "on": "IG", "link": "https://www.instagram.com/reel/DhULjIdyRA-/", "thumb": "media/DhULjIdyRA-.jpg"},
    {"title": "장난쳐..?", "date": "2026-12-23", "views": 625000, "on": "IG", "link": "https://www.instagram.com/reel/DhSuGfNSNFI/", "thumb": "media/DhSuGfNSNFI.jpg"},
    {"title": "기어서라도, 딸만은 저 문 안으로", "date": "2026-12-22", "views": 1541000, "on": "IG", "link": "https://www.instagram.com/reel/DhQFBloTtoX/", "tool": "Higgsfield", "thumb": "media/DhQFBloTtoX.jpg"},
    {"title": "친구라기엔 S2 EP.15 「토요일 일곱 시」 예고", "date": "2026-12-21", "views": 5777, "on": "YT", "series": "친구라기엔 시즌2", "youtube": "R4BRCw4uosU", "thumb": "media/R4BRCw4uosU.jpg"},
    {"title": "친구라기엔 애니로 만들어 본 명장면 「부엌, 아침 키스」", "date": "2026-12-19", "views": 1226, "on": "YT", "series": "친구라기엔 시즌2", "youtube": "CM9B7wp3t5c", "thumb": "media/CM9B7wp3t5c.jpg", "wide": true},
    {"title": "달려오던 좀비가 멈췄다. 엄마였다.", "date": "2026-12-19", "views": 2585000, "on": "IG", "link": "https://www.instagram.com/reel/DhJ6xpZT864/", "tool": "DomoAI", "thumb": "media/DhJ6xpZT864.jpg"},
    {"title": "친구라기엔 S2 EP.14 「남자친구입니다」", "date": "2026-12-18", "views": 12013, "on": "YT", "series": "친구라기엔 시즌2", "youtube": "anUHNT2Yiyw", "thumb": "media/anUHNT2Yiyw.jpg", "wide": true},
    {"title": "극장에서 발을 올려?", "date": "2026-12-17", "views": 560000, "on": "IG", "link": "https://www.instagram.com/reel/DhEgbcgzqjY/", "thumb": "media/DhEgbcgzqjY.jpg"},
    {"title": "친구라기엔 S2 EP.13 「친구예요」", "date": "2026-12-16", "views": 10784, "on": "YT", "series": "친구라기엔 시즌2", "youtube": "lkHNbqW6b1Y", "thumb": "media/lkHNbqW6b1Y.jpg", "wide": true},
    {"title": "내 친구 머리에 비행기를 꽂아?", "date": "2026-12-16", "views": 585000, "on": "IG", "link": "https://www.instagram.com/reel/DhAv3nFS7iJ/", "thumb": "media/DhAv3nFS7iJ.jpg"},
    {"title": "친구라기엔 S2 EP.13 「친구예요」 예고", "date": "2026-12-14", "views": 7028, "on": "YT", "series": "친구라기엔 시즌2", "youtube": "jdZTPlpn2Ww", "thumb": "media/jdZTPlpn2Ww.jpg"},
    {"title": "내 식판을 건드려?", "date": "2026-12-14", "views": 1143000, "on": "IG", "link": "https://www.instagram.com/reel/Dg8wDISSW5Q/", "thumb": "media/Dg8wDISSW5Q.jpg"},
    {"title": "고마워", "date": "2026-12-13", "views": 1300000, "on": "X", "link": "https://x.com/wadda1018/status/2132049020625518759", "tool": "CapCut", "thumb": "media/2132049020625518759.jpg"},
    {"title": "강변에서 셋이 춤췄다", "date": "2026-12-12", "views": 3200, "on": "YT", "youtube": "eAZPRX1AXq0", "thumb": "media/eAZPRX1AXq0.jpg"},
    {"title": "불붙은 가방을 던졌는데 그대로 발에 걸어서 돌려줬다", "date": "2026-12-12", "views": 466000, "on": "IG", "link": "https://www.instagram.com/reel/Dg31-gfywvd/", "thumb": "media/Dg31-gfywvd.jpg"},
    {"title": "친구라기엔 S2 EP.12 그날 밤 「질투 심문」", "date": "2026-12-11", "views": 6244, "on": "YT", "series": "친구라기엔 시즌2", "youtube": "5hSuCK72IhM", "thumb": "media/5hSuCK72IhM.jpg"},
    {"title": "댐 벽을 뛰어 올라간 두 사람", "date": "2026-12-10", "views": 1626, "on": "YT", "youtube": "39cKzO_7izw", "thumb": "media/39cKzO_7izw.jpg"},
    {"title": "언니, 나 무거워?", "date": "2026-12-10", "views": 2046000, "on": "IG", "link": "https://www.instagram.com/reel/DgyqXUXzQfM/", "tool": "Dreamina", "thumb": "media/DgyqXUXzQfM.jpg"},
    {"title": "데뷔하려면 남친을 숨기래요 | 친구라기엔 S2 EP.12", "date": "2026-12-09", "views": 9890, "on": "YT", "series": "친구라기엔 시즌2", "youtube": "WNqNHCHozTY", "thumb": "media/WNqNHCHozTY.jpg", "wide": true},
    {"title": "네 거잖아 | 친구라기엔 S2 EP.11", "views": 16000, "on": "YT", "series": "친구라기엔 시즌2", "youtube": "qmlixxwQdiM", "thumb": "media/qmlixxwQdiM.jpg", "wide": true, "near": "2026-12-09"},
    {"title": "데이트 중에 나타난 기획사 남자 | 친구라기엔 S2 EP.10", "views": 10000, "on": "YT", "series": "친구라기엔 시즌2", "youtube": "LQl9nhUPv3g", "thumb": "media/LQl9nhUPv3g.jpg", "wide": true, "near": "2026-12-09"},
    {"title": "친구라기엔 S2 EP.12 「숨겨야 할 것」 예고", "date": "2026-12-07", "views": 5309, "on": "YT", "series": "친구라기엔 시즌2", "youtube": "6ChcoFtsneg", "thumb": "media/6ChcoFtsneg.jpg"},
    {"title": "끝까지 따라온다", "date": "2026-12-07", "views": 3200000, "on": "X", "link": "https://x.com/wadda1018/status/2129880830554353943", "tool": "Topview", "thumb": "media/2129880830554353943.jpg"},
    {"title": "친구라기엔 시즌2 EP.11 그 후 「서준의 속마음」", "date": "2026-12-04", "views": 9602, "on": "YT", "series": "친구라기엔 시즌2", "youtube": "ae-4zokGflE", "thumb": "media/ae-4zokGflE.jpg"},
    {"title": "\"…그 사람한테 연락할 거야?\" | 친구라기엔 S2 EP.11 예고", "date": "2026-11-30", "views": 17000, "on": "YT", "series": "친구라기엔 시즌2", "youtube": "PuDrG4vjU3o", "thumb": "media/PuDrG4vjU3o.jpg"},
    {"title": "도윤이 거짓말한 진짜 이유 | 친구라기엔 S2", "date": "2026-11-26", "views": 9800, "on": "YT", "series": "친구라기엔 시즌2", "youtube": "E3fp3yacKiA", "thumb": "media/E3fp3yacKiA.jpg"},
    {"title": "오늘도 놀이공원은 영업 중", "date": "2026-11-26", "views": 1912000, "on": "IG", "link": "https://www.instagram.com/reel/DgODwoSTfXR/", "tool": "Pollo AI", "thumb": "media/DgODwoSTfXR.jpg"},
    {"title": "친구라기엔 시즌2 EP.10 예고편 「데이트 중에 나타난 기획사 남자」", "date": "2026-11-23", "views": 14000, "on": "YT", "series": "친구라기엔 시즌2", "youtube": "Jra1xWXlqzM", "thumb": "media/Jra1xWXlqzM.jpg"},
    {"title": "친구라기엔 시즌2 SIDE.02 「7화, 그 이후」", "views": 0, "on": "YT", "series": "친구라기엔 시즌2", "youtube": "mtDpLz7mG08", "thumb": "media/mtDpLz7mG08.jpg", "near": "2026-11-23"},
    {"title": "…따…뜻…해…", "date": "2026-11-23", "views": 2149000, "on": "IG", "link": "https://www.instagram.com/reel/DgFbT0DzNc5/", "tool": "DomoAI", "thumb": "media/DgFbT0DzNc5.jpg"},
    {"title": "하나 둘 셋, 김치!", "date": "2026-11-22", "views": 480000, "on": "X", "link": "https://x.com/wadda1018/status/2124454764654338070", "tool": "Topview", "thumb": "media/2124454764654338070.jpg"},
    {"title": "친구라기엔 시즌2 몰아보기 EP.07–09 「엄마가 온대」", "date": "2026-11-21", "views": 4600, "on": "YT", "series": "친구라기엔 시즌2", "youtube": "3eaJhzb_nsA", "thumb": "media/3eaJhzb_nsA.jpg", "wide": true},
    {"title": "친구라기엔 시즌2 EP.09 「엄마가 왔다」", "date": "2026-11-20", "views": 7700, "on": "YT", "series": "친구라기엔 시즌2", "youtube": "udAEzrU1wiE", "thumb": "media/udAEzrU1wiE.jpg", "wide": true},
    {"title": "친구라기엔 시즌2 EP.08 「리허설」", "views": 7100, "on": "YT", "series": "친구라기엔 시즌2", "youtube": "sQD0eCYRvII", "thumb": "media/sQD0eCYRvII.jpg", "wide": true, "near": "2026-11-20"},
    {"title": "친구라기엔 시즌2 EP.07 「엄마가 온대」", "date": "2026-11-16", "views": 10000, "on": "YT", "series": "친구라기엔 시즌2", "youtube": "5IUvbn01EKw", "thumb": "media/5IUvbn01EKw.jpg", "wide": true},
    {"title": "친구라기엔 시즌2 몰아보기 「EP.01~06 + SIDE + MV」", "views": 15000, "on": "YT", "series": "친구라기엔 시즌2", "youtube": "yhlLX-7vldk", "thumb": "media/yhlLX-7vldk.jpg", "wide": true, "near": "2026-11-16"},
    {"title": "친구라기엔 시즌2 EP.06 「더 불러」", "date": "2026-11-12", "views": 9600, "on": "YT", "series": "친구라기엔 시즌2", "youtube": "jCjFmsKxT24", "thumb": "media/jCjFmsKxT24.jpg", "wide": true},
    {"title": "친구라기엔 시즌2 EP.05 「한 판 더」", "views": 12000, "on": "YT", "series": "친구라기엔 시즌2", "youtube": "bSIn9XgWOFA", "thumb": "media/bSIn9XgWOFA.jpg", "wide": true, "near": "2026-11-12"},
    {"title": "친구라기엔 시즌2 EP.04 「옷 바뀌었네요?」", "views": 21000, "on": "YT", "series": "친구라기엔 시즌2", "youtube": "O442dzXYJIY", "thumb": "media/O442dzXYJIY.jpg", "wide": true, "near": "2026-11-12"},
    {"title": "친구라기엔 시즌2 EP.03 「먼저 좋아한 사람」", "views": 17000, "on": "YT", "series": "친구라기엔 시즌2", "youtube": "OFtIC4HmAyQ", "thumb": "media/OFtIC4HmAyQ.jpg", "wide": true, "near": "2026-11-12"},
    {"title": "친구라기엔 시즌2 SIDE.01 「동거 인터뷰」", "date": "2026-11-10", "views": 7500, "on": "YT", "series": "친구라기엔 시즌2", "youtube": "GvMMlOSsYWM", "thumb": "media/GvMMlOSsYWM.jpg"},
    {"title": "알바생 뺨 때린 문신남", "date": "2026-11-09", "views": 1765000, "on": "IG", "link": "https://www.instagram.com/reel/Dfitq-xTZX9/", "tool": "NewTake", "thumb": "media/Dfitq-xTZX9.jpg"},
    {"title": "친구라기엔 시즌2 EP.02 「아랫집 남자」", "date": "2026-11-04", "views": 14000, "on": "YT", "series": "친구라기엔 시즌2", "youtube": "3XFfBnPFZ6I", "thumb": "media/3XFfBnPFZ6I.jpg", "wide": true},
    {"title": "친구라기엔 시즌2 EP.01 「침대는 하나」", "views": 14000, "on": "YT", "series": "친구라기엔 시즌2", "youtube": "3ee9cURrv-s", "thumb": "media/3ee9cURrv-s.jpg", "wide": true, "near": "2026-11-04"},
    {"title": "친구라기엔 몰아보기 4탄 「EP.25~33 + SIDE.03」 | 시즌1 완결", "views": 20000, "on": "YT", "series": "친구라기엔 시즌1", "youtube": "mPCIO3uKMNw", "thumb": "media/mPCIO3uKMNw.jpg", "wide": true, "near": "2026-11-04"},
    {"title": "친구라기엔 몰아보기 3탄 | EP.18–24 + BONUS", "views": 15000, "on": "YT", "series": "친구라기엔 시즌1", "youtube": "raiS5-xYzwQ", "thumb": "media/raiS5-xYzwQ.jpg", "wide": true, "near": "2026-11-04"},
    {"title": "친구라기엔 SIDE.03 「물어도 돼?」", "date": "2026-10-30", "views": 9400, "on": "YT", "series": "친구라기엔 시즌1", "youtube": "kSViU4i3UIE", "thumb": "media/kSViU4i3UIE.jpg"},
    {"title": "딸을 달래려고 이번에도 괜찮다는 엄마", "date": "2026-10-30", "views": 1044000, "on": "IG", "link": "https://www.instagram.com/reel/DfIDgtYz4Zp/", "tool": "DomoAI", "thumb": "media/DfIDgtYz4Zp.jpg"},
    {"title": "친구라기엔 EP.33 「눈 감아봐」", "date": "2026-10-29", "views": 10000, "on": "YT", "series": "친구라기엔 시즌1", "youtube": "ZH3whjRb82k", "thumb": "media/ZH3whjRb82k.jpg"},
    {"title": "친구라기엔 EP.32 「같이 살자」", "date": "2026-10-28", "views": 24000, "on": "YT", "series": "친구라기엔 시즌1", "youtube": "SRXDUVj_Fk4", "thumb": "media/SRXDUVj_Fk4.jpg"},
    {"title": "친구라기엔 EP.31 「안전벨트 매줄게」", "date": "2026-10-27", "views": 9900, "on": "YT", "series": "친구라기엔 시즌1", "youtube": "Ps0-z6u2EXE", "thumb": "media/Ps0-z6u2EXE.jpg"},
    {"title": "친구라기엔 EP.30 「그래도 서준이요」", "date": "2026-10-26", "views": 30000, "on": "YT", "series": "친구라기엔 시즌1", "youtube": "y73JVDLlA5M", "thumb": "media/y73JVDLlA5M.jpg"},
    {"title": "좀비가 되어서도 딸 걱정뿐인 엄마", "date": "2026-10-26", "views": 4299000, "on": "IG", "link": "https://www.instagram.com/reel/De9ZxRNTyIl/", "tool": "Topview", "thumb": "media/De9ZxRNTyIl.jpg"},
    {"title": "친구라기엔 EP.29 「사람 많잖아」", "date": "2026-10-25", "views": 49000, "on": "YT", "series": "친구라기엔 시즌1", "youtube": "SKOiKlgKa10", "thumb": "media/SKOiKlgKa10.jpg"},
    {"title": "친구라기엔 EP.28 「난 너 보러 왔는데」", "date": "2026-10-24", "views": 21000, "on": "YT", "series": "친구라기엔 시즌1", "youtube": "zp90-PHSjw4", "thumb": "media/zp90-PHSjw4.jpg"},
    {"title": "친구라기엔 EP.27 「아직 놓지 마세요」", "date": "2026-10-23", "views": 35000, "on": "YT", "series": "친구라기엔 시즌1", "youtube": "_WOxvN9YvjY", "thumb": "media/_WOxvN9YvjY.jpg"},
    {"title": "급식실 새치기에 라이터 불까지 들이밀어?", "date": "2026-10-23", "views": 941000, "on": "IG", "link": "https://www.instagram.com/reel/De2yIsKTEPY/", "tool": "DomoAI", "thumb": "media/De2yIsKTEPY.jpg"},
    {"title": "친구라기엔 EP.26 「볼수록 괜찮던데?」", "date": "2026-10-22", "views": 22000, "on": "YT", "series": "친구라기엔 시즌1", "youtube": "kTPa73Vk9B4", "thumb": "media/kTPa73Vk9B4.jpg"},
    {"title": "친구라기엔 EP.25 「오빠도 있었네?」", "date": "2026-10-21", "views": 13000, "on": "YT", "series": "친구라기엔 시즌1", "youtube": "Uz3W6TEE1Dc", "thumb": "media/Uz3W6TEE1Dc.jpg"},
    {"title": "친구라기엔 EP.24 「운동 끝나고 시간 있어요?」", "date": "2026-10-20", "views": 19000, "on": "YT", "series": "친구라기엔 시즌1", "youtube": "dbX94xB3hMM", "thumb": "media/dbX94xB3hMM.jpg"},
    {"title": "친구라기엔 EP.23 「오늘 너 언제 끝나?」", "date": "2026-10-19", "views": 20000, "on": "YT", "series": "친구라기엔 시즌1", "youtube": "DrDn3bHtwKQ", "thumb": "media/DrDn3bHtwKQ.jpg"},
    {"title": "친구라기엔 EP.22 「그 말까지 들렸어」", "date": "2026-10-18", "views": 26000, "on": "YT", "series": "친구라기엔 시즌1", "youtube": "zL7TZ1FxGws", "thumb": "media/zL7TZ1FxGws.jpg"},
    {"title": "친구라기엔 EP.21 「나 빼고 정하지 마」", "date": "2026-10-17", "views": 20000, "on": "YT", "series": "친구라기엔 시즌1", "youtube": "lQE3VmE1qdE", "thumb": "media/lQE3VmE1qdE.jpg"},
    {"title": "친구라기엔 EP.20 「우리 싸운 거 아니야」", "date": "2026-10-16", "views": 29000, "on": "YT", "series": "친구라기엔 시즌1", "youtube": "MmINFVW_01E", "thumb": "media/MmINFVW_01E.jpg"},
    {"title": "친구라기엔 몰아보기 2탄 | EP.10–17 + SIDE.2", "date": "2026-10-16", "views": 29000, "on": "YT", "series": "친구라기엔 시즌1", "youtube": "RG2eDsWGy24", "thumb": "media/RG2eDsWGy24.jpg", "wide": true},
    {"title": "친구라기엔 너무 가까운 우리 | EP.1~9 + SIDE.1 몰아보기", "views": 59000, "on": "YT", "series": "친구라기엔 시즌1", "youtube": "dHBHbG1-kaI", "thumb": "media/dHBHbG1-kaI.jpg", "wide": true, "near": "2026-10-16"},
    {"title": "친구라기엔 EP.19 「내가 지켜줄게」", "date": "2026-10-15", "views": 26000, "on": "YT", "series": "친구라기엔 시즌1", "youtube": "9wwhvDwAz3c", "thumb": "media/9wwhvDwAz3c.jpg"},
    {"title": "친구라기엔 EP.18 「번호 좀 주실래요?」", "date": "2026-10-14", "views": 25000, "on": "YT", "series": "친구라기엔 시즌1", "youtube": "G_YTMfOLqUs", "thumb": "media/G_YTMfOLqUs.jpg"},
    {"title": "친구라기엔 EP.17 「너 때문에 못 자」", "date": "2026-10-13", "views": 7000, "on": "YT", "series": "친구라기엔 시즌1", "youtube": "4XZwn5xvJfE", "thumb": "media/4XZwn5xvJfE.jpg"},
    {"title": "친구라기엔 EP.16 「너 안 무섭다며?」", "date": "2026-10-12", "views": 21000, "on": "YT", "series": "친구라기엔 시즌1", "youtube": "dQa3i59VhfY", "thumb": "media/dQa3i59VhfY.jpg"},
    {"title": "친구라기엔 EP.15 「침대가 하나라고?」", "date": "2026-10-11", "views": 26000, "on": "YT", "series": "친구라기엔 시즌1", "youtube": "8EieVkvRM-s", "thumb": "media/8EieVkvRM-s.jpg"},
    {"title": "친구라기엔 EP.14 「헤어지자고?」", "date": "2026-10-10", "views": 26000, "on": "YT", "series": "친구라기엔 시즌1", "youtube": "0FtBZs5d2eY", "thumb": "media/0FtBZs5d2eY.jpg"},
    {"title": "친구라기엔 SIDE.02 「싸우다 말고」", "date": "2026-10-09", "views": 24000, "on": "YT", "series": "친구라기엔 시즌1", "youtube": "xfkNi4t1ZM8", "thumb": "media/xfkNi4t1ZM8.jpg"},
    {"title": "친구라기엔 EP.13 「너도 힘들 때가 있구나」", "date": "2026-10-08", "views": 9100, "on": "YT", "series": "친구라기엔 시즌1", "youtube": "3o4GqaUNWS0", "thumb": "media/3o4GqaUNWS0.jpg"},
    {"title": "친구라기엔 EP.12 「좀 더 붙어」", "date": "2026-10-07", "views": 23000, "on": "YT", "series": "친구라기엔 시즌1", "youtube": "JnnzCoXqOGs", "thumb": "media/JnnzCoXqOGs.jpg"},
    {"title": "친구라기엔 EP.11 「다음 거 타지 뭐」", "date": "2026-10-06", "views": 20000, "on": "YT", "series": "친구라기엔 시즌1", "youtube": "AxlOqCJx9f8", "thumb": "media/AxlOqCJx9f8.jpg"},
    {"title": "친구라기엔 EP.10 「언제부터였어?」", "date": "2026-10-05", "views": 39000, "on": "YT", "series": "친구라기엔 시즌1", "youtube": "00-AcPh7B8o", "thumb": "media/00-AcPh7B8o.jpg"},
    {"title": "친구라기엔 EP.09 「사실인데」", "date": "2026-10-04", "views": 27000, "on": "YT", "series": "친구라기엔 시즌1", "youtube": "EECb5XDOAgY", "thumb": "media/EECb5XDOAgY.jpg"},
    {"title": "친구라기엔 EP.08 「데이트 맞지?」", "date": "2026-10-03", "views": 22000, "on": "YT", "series": "친구라기엔 시즌1", "youtube": "1YKfS8kjipA", "thumb": "media/1YKfS8kjipA.jpg"},
    {"title": "친구라기엔 EP.07 「친구 말고」 결국 여기까지 왔다.", "date": "2026-10-02", "views": 26000, "on": "YT", "series": "친구라기엔 시즌1", "youtube": "pZFlB4BDkaM", "thumb": "media/pZFlB4BDkaM.jpg"},
    {"title": "친구라기엔 EP.06 「한 시간도 안 됐는데」 이정도면 사귀는 거 아닌가요?", "date": "2026-10-01", "views": 33000, "on": "YT", "series": "친구라기엔 시즌1", "youtube": "yLhXhfV5WAg", "thumb": "media/yLhXhfV5WAg.jpg"},
    {"title": "친구라기엔 SIDE.01 「난 잘 모르겠어」", "date": "2026-09-30", "views": 15000, "on": "YT", "series": "친구라기엔 시즌1", "youtube": "FDvP_N1Sfyg", "thumb": "media/FDvP_N1Sfyg.jpg"},
    {"title": "친구라기엔 EP.05 「안 놓냐고」", "date": "2026-09-29", "views": 33000, "on": "YT", "series": "친구라기엔 시즌1", "youtube": "vI3YttKQ2Mk", "thumb": "media/vI3YttKQ2Mk.jpg"},
    {"title": "친구라기엔 EP.04 「대리 체험」", "date": "2026-09-27", "views": 11000, "on": "YT", "series": "친구라기엔 시즌1", "youtube": "Xf76kQNA_o0", "thumb": "media/Xf76kQNA_o0.jpg"},
    {"title": "친구라기엔 EP.03 「내 자리」", "date": "2026-09-26", "views": 18000, "on": "YT", "series": "친구라기엔 시즌1", "youtube": "EcXcJnx_K4s", "thumb": "media/EcXcJnx_K4s.jpg"},
    {"title": "《여보, 살살하랬지》 EP.01 장만 보고 가자", "date": "2026-09-26", "views": 6500, "on": "YT", "series": "여보, 살살하랬지", "youtube": "8HmV9EJrkSg", "thumb": "media/8HmV9EJrkSg.jpg"},
    {"title": "친구라기엔 EP.02 「가만있어」", "date": "2026-09-25", "views": 17000, "on": "YT", "series": "친구라기엔 시즌1", "youtube": "Xk5SBHNgFf8", "thumb": "media/Xk5SBHNgFf8.jpg"},
    {"title": "친구라기엔 EP.01 「너 왜 화났어?」", "date": "2026-09-24", "views": 28000, "on": "YT", "series": "친구라기엔 시즌1", "youtube": "wW84Vaub-Vo", "thumb": "media/wW84Vaub-Vo.jpg"},
    {"title": "추억의 인터넷 소설 Ep.10「은형아, 사랑해」", "date": "2026-09-23", "views": 2700, "on": "YT", "series": "추억의 인터넷 소설", "youtube": "sM90daaNTW0", "thumb": "media/sM90daaNTW0.jpg"},
    {"title": "추억의 인터넷 소설 Ep.9「그 말 듣고 가야 하는데」", "date": "2026-09-22", "views": 1700, "on": "YT", "series": "추억의 인터넷 소설", "youtube": "x6pcEEEWf3s", "thumb": "media/x6pcEEEWf3s.jpg"},
    {"title": "추억의 인터넷 소설 Ep.8「땅에 있는 별」", "date": "2026-09-21", "views": 1800, "on": "YT", "series": "추억의 인터넷 소설", "youtube": "1GQ1NEl0GHQ", "thumb": "media/1GQ1NEl0GHQ.jpg"},
    {"title": "추억의 인터넷 소설 Ep.7「약속했잖아」", "date": "2026-09-20", "views": 2900, "on": "YT", "series": "추억의 인터넷 소설", "youtube": "x7XOiHdgg4I", "thumb": "media/x7XOiHdgg4I.jpg"},
    {"title": "추억의 인터넷 소설 Ep.6 “영원히”", "date": "2026-09-19", "views": 2200, "on": "YT", "series": "추억의 인터넷 소설", "youtube": "oLTM0yMZDh8", "thumb": "media/oLTM0yMZDh8.jpg"},
    {"title": "추억의 인터넷 소설 Ep.5 “왜 이렇게 아프니”", "date": "2026-09-18", "views": 2300, "on": "YT", "series": "추억의 인터넷 소설", "youtube": "VaSkg8mJelg", "thumb": "media/VaSkg8mJelg.jpg"},
    {"title": "추억의 인터넷 소설 Ep.4 “난 너 안 놔”", "date": "2026-09-17", "views": 2200, "on": "YT", "series": "추억의 인터넷 소설", "youtube": "Gv3FixDk7NA", "thumb": "media/Gv3FixDk7NA.jpg"},
    {"title": "추억의 인터넷 소설 Ep.3 \"미치겠습니다\"", "date": "2026-09-16", "views": 1400, "on": "YT", "series": "추억의 인터넷 소설", "youtube": "yxAd6ODoruU", "thumb": "media/yxAd6ODoruU.jpg"},
    {"title": "추억의 인터넷 소설 Ep.2 \"사랑을 탔어\"", "date": "2026-09-15", "views": 2100, "on": "YT", "series": "추억의 인터넷 소설", "youtube": "cXo23E2iV1U", "thumb": "media/cXo23E2iV1U.jpg"},
    {"title": "추억속 인터넷 소설Ep.1 이강순, 내가 니 별이다!", "date": "2026-09-15", "views": 3600, "on": "YT", "series": "추억의 인터넷 소설", "youtube": "csGNokPiU08", "thumb": "media/csGNokPiU08.jpg"}
  ]
};
