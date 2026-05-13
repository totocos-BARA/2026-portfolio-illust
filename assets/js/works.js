/* ════════════════════════════════════════════════════════════════════
 * 작품 데이터 — 이 파일만 편집하면 됩니다.
 *
 * 📝 사용법:
 *
 *  1. 작품 추가:
 *     - assets/images/game/<폴더>/ 에 이미지 파일 넣기
 *     - 아래 WORKS 또는 WORKS_FEATURED 배열에 한 줄 추가
 *
 *  2. 작품 삭제:
 *     - 배열에서 해당 줄 지우기
 *
 *  3. 순서 변경:
 *     - 배열 안 줄 순서만 바꾸기 (위쪽일수록 먼저 노출)
 *
 *  4. Featured(맨 위 크게) 작품 변경:
 *     - WORKS_FEATURED 배열에 1~3장 정도. 너무 많으면 임팩트 떨어짐.
 *
 *  5. 부가 작품(하단 작게):
 *     - WORKS_MINOR 에 NPC, 몬스터, 잡몹 같은 부수 작업 배치
 *
 *  ⚠️ 따옴표 ' " , {} [] 등은 절대 지우지 말 것!
 *  ⚠️ 한글 파일명도 OK. 폴더의 실제 파일과 똑같이 적어야 함.
 * ════════════════════════════════════════════════════════════════════ */


/* ───── FEATURED — 메인 영역 풀와이드/2단으로 크게 노출 ───── */
window.WORKS_FEATURED = [
  {
    src: 'assets/images/game/섬란카구라 폭유질주/071.jpg',
    title: '아스카 각성 일러스트',
    year: '2018–2020',
    credit: 'GRAVITY · 섬란카구라 폭유질주',
  },
  {
    src: 'assets/images/game/소울워커/038.jpg',
    title: '릴리 만우절 코스튬 일러스트',
    year: '2021',
    credit: 'LION GAMES · 소울워커',
  },
];


/* ───── WORKS — 메인 마사노리 갤러리 (캐릭터 일러스트 중심) ───── */
window.WORKS = [

  // ───── 섬란카구라 폭유질주 (캐릭터 일러스트) ─────
  { src: 'assets/images/game/섬란카구라 폭유질주/066.jpg', title: '유미 레이드 컷씬 일러스트',     year: '2018–2020', credit: 'GRAVITY · 섬란카구라 폭유질주' },
  { src: 'assets/images/game/섬란카구라 폭유질주/067.jpg', title: '유미 파자마 파티 일러스트',     year: '2018–2020', credit: 'GRAVITY · 섬란카구라 폭유질주' },
  { src: 'assets/images/game/섬란카구라 폭유질주/072.jpg', title: '유미 화이트데이 일러스트',     year: '2018–2020', credit: 'GRAVITY · 섬란카구라 폭유질주' },
  { src: 'assets/images/game/섬란카구라 폭유질주/068.jpg', title: '미라이 소공녀 일러스트',       year: '2018–2020', credit: 'GRAVITY · 섬란카구라 폭유질주' },
  { src: 'assets/images/game/섬란카구라 폭유질주/069.jpg', title: '무라사키 찜질방 일러스트',     year: '2018–2020', credit: 'GRAVITY · 섬란카구라 폭유질주' },
  { src: 'assets/images/game/섬란카구라 폭유질주/070.jpg', title: '카츠라기 바캉스 일러스트',     year: '2018–2020', credit: 'GRAVITY · 섬란카구라 폭유질주' },
  { src: 'assets/images/game/섬란카구라 폭유질주/073.jpg', title: '히카게 절대비전인법 일러스트', year: '2018–2020', credit: 'GRAVITY · 섬란카구라 폭유질주' },
  { src: 'assets/images/game/섬란카구라 폭유질주/076.jpg', title: '보스 레이드 컷씬',             year: '2018–2020', credit: 'GRAVITY · 섬란카구라 폭유질주' },

  // ───── 소울워커 (코스튬 · 아카식 · 컷씬) ─────
  { src: 'assets/images/game/소울워커/039.jpg', title: '치이 만우절 코스튬 일러스트',         year: '2021', credit: 'LION GAMES · 소울워커' },
  { src: 'assets/images/game/소울워커/042.jpg', title: '아카식레코드 "아나시스" 카드 일러스트', year: '2021', credit: 'LION GAMES · 소울워커' },
  { src: 'assets/images/game/소울워커/041.jpg', title: '하루 · 켄트 컷씬 일러스트',           year: '2021', credit: 'LION GAMES · 소울워커' },
  { src: 'assets/images/game/소울워커/040.jpg', title: '전략전 프로모션 일러스트',            year: '2021', credit: 'LION GAMES · 소울워커' },
  { src: 'assets/images/game/소울워커/049.jpg', title: '보스 데자이어 일러스트 #1',           year: '2021', credit: 'LION GAMES · 소울워커' },
  { src: 'assets/images/game/소울워커/050.jpg', title: '보스 데자이어 일러스트 #2',           year: '2021', credit: 'LION GAMES · 소울워커' },
  { src: 'assets/images/game/소울워커/051.jpg', title: '이나비 여름무기 아바타 컨셉',         year: '2021', credit: 'LION GAMES · 소울워커' },
  { src: 'assets/images/game/소울워커/052.jpg', title: '이나비 프리스트 무기 아바타 원화',    year: '2021', credit: 'LION GAMES · 소울워커' },
  { src: 'assets/images/game/소울워커/037.jpg', title: '이나비 유치원 SD 일러스트',           year: '2021', credit: 'LION GAMES · 소울워커' },

  // ───── 테르비스 (다이얼로그 일러스트 · 코스튬) ─────
  { src: 'assets/images/game/테르비스/008.jpg',   title: '미셸 다이얼로그 일러스트',     year: '2022–2024', credit: 'WEBZEN NOVA · 테르비스' },
  { src: 'assets/images/game/테르비스/009.jpg',   title: '세실리아 다이얼로그 일러스트', year: '2022–2024', credit: 'WEBZEN NOVA · 테르비스' },
  { src: 'assets/images/game/테르비스/010.jpg',   title: '유디트 다이얼로그 일러스트',   year: '2022–2024', credit: 'WEBZEN NOVA · 테르비스' },
  { src: 'assets/images/game/테르비스/032_2.jpg', title: '수영복 리디아 코스튬',         year: '2022–2024', credit: 'WEBZEN NOVA · 테르비스' },
  { src: 'assets/images/game/테르비스/033.jpg',   title: '수영복 이자벨 코스튬',         year: '2022–2024', credit: 'WEBZEN NOVA · 테르비스' },

  // ───── Original Designs ─────
  { src: 'assets/images/game/original/003.jpg',    title: '오리지널 캐릭터 시트',     year: 'Personal', credit: 'Original Designs' },
  { src: 'assets/images/game/original/004_01.jpg', title: '오리지널 캐릭터',          year: 'Personal', credit: 'Original Designs' },
  { src: 'assets/images/game/original/005_2.jpg',  title: '오리지널 캐릭터 시리즈',   year: 'Personal', credit: 'Original Designs' },
  { src: 'assets/images/game/original/005_3.jpg',  title: '오리지널 캐릭터 시리즈',   year: 'Personal', credit: 'Original Designs' },
  { src: 'assets/images/game/original/006_01.jpg', title: '오리지널 캐릭터 컨셉',     year: 'Personal', credit: 'Original Designs' },
  { src: 'assets/images/game/original/006_02.jpg', title: '오리지널 캐릭터 컨셉',     year: 'Personal', credit: 'Original Designs' },
  { src: 'assets/images/game/original/082.jpg',    title: '오리지널 일러스트',        year: 'Personal', credit: 'Original Designs' },
  { src: 'assets/images/game/original/084.jpg',    title: '오리지널 일러스트',        year: 'Personal', credit: 'Original Designs' },
  { src: 'assets/images/game/original/089.jpg',    title: '오리지널 일러스트',        year: 'Personal', credit: 'Original Designs' },
  { src: 'assets/images/game/original/091.jpg',    title: '오리지널 일러스트',        year: 'Personal', credit: 'Original Designs' },
  { src: 'assets/images/game/original/092.jpg',    title: '오리지널 일러스트',        year: 'Personal', credit: 'Original Designs' },

  // ───── 로봇걸즈 R&D ─────
  { src: 'assets/images/game/로봇걸즈/056.jpg', title: '"그레짱" 리뉴얼 일러스트',          year: '2017–2020 R&D', credit: 'GRAVITY · 로봇걸즈 Z' },
  { src: 'assets/images/game/로봇걸즈/057.jpg', title: '"겟짱(겟타2)" 리뉴얼 일러스트',     year: '2017–2020 R&D', credit: 'GRAVITY · 로봇걸즈 Z' },
  { src: 'assets/images/game/로봇걸즈/058.jpg', title: '"첩보장관 아르고스" 일러스트',      year: '2017–2020 R&D', credit: 'GRAVITY · 로봇걸즈 Z' },
  { src: 'assets/images/game/로봇걸즈/061.jpg', title: '티저 영상 컷씬 원화',               year: '2017–2020 R&D', credit: 'GRAVITY · 로봇걸즈 Z' },
  { src: 'assets/images/game/로봇걸즈/063.jpg', title: '"그레이트 마징카이저" 코스튬 컨셉', year: '2017–2020 R&D', credit: 'GRAVITY · 로봇걸즈 Z' },
  { src: 'assets/images/game/로봇걸즈/064.jpg', title: '"그레이트 마징카이저" 컨셉 R&D',   year: '2017–2020 R&D', credit: 'GRAVITY · 로봇걸즈 Z' },

];


/* ───── WORKS_MINOR — 부가 작업 (NPC, 몬스터, 기타) ───── */
/* 메인보다 작은 사이즈로 페이지 하단에 배치됩니다.        */
window.WORKS_MINOR = [

  // 섬란카구라 보스·몬스터 일러스트
  { src: 'assets/images/game/섬란카구라 폭유질주/075.jpg', title: '보스 몬스터 일러스트', year: '2018–2020', credit: 'GRAVITY · 섬란카구라' },
  { src: 'assets/images/game/섬란카구라 폭유질주/074.jpg', title: '몬스터 일러스트',     year: '2018–2020', credit: 'GRAVITY · 섬란카구라' },

  // 소울워커 NPC 일러스트
  { src: 'assets/images/game/소울워커/043.jpg', title: 'NPC "스미스" 일러스트',          year: '2021', credit: 'LION GAMES · 소울워커' },
  { src: 'assets/images/game/소울워커/044.jpg', title: 'NPC "알피" 일러스트',            year: '2021', credit: 'LION GAMES · 소울워커' },
  { src: 'assets/images/game/소울워커/045.jpg', title: 'NPC "하이푸" 일러스트',          year: '2021', credit: 'LION GAMES · 소울워커' },
  { src: 'assets/images/game/소울워커/046.jpg', title: 'NPC "별숲리그 병사 A"',          year: '2021', credit: 'LION GAMES · 소울워커' },
  { src: 'assets/images/game/소울워커/047.jpg', title: 'NPC "별숲리그 병사 B"',          year: '2021', credit: 'LION GAMES · 소울워커' },

  // 테르비스 인게임 캐릭터 리소스
  { src: 'assets/images/game/테르비스/011.jpg', title: '미셸 인게임 캐릭터 리소스',    year: '2022–2024', credit: 'WEBZEN NOVA · 테르비스' },
  { src: 'assets/images/game/테르비스/012.jpg', title: '도로시 인게임 캐릭터 리소스',  year: '2022–2024', credit: 'WEBZEN NOVA · 테르비스' },
  { src: 'assets/images/game/테르비스/013.jpg', title: '세실리아 인게임 캐릭터 리소스', year: '2022–2024', credit: 'WEBZEN NOVA · 테르비스' },
  { src: 'assets/images/game/테르비스/014.jpg', title: '이자벨 인게임 캐릭터 리소스',  year: '2022–2024', credit: 'WEBZEN NOVA · 테르비스' },
  { src: 'assets/images/game/테르비스/015.jpg', title: '유디트 인게임 캐릭터 리소스',  year: '2022–2024', credit: 'WEBZEN NOVA · 테르비스' },
  { src: 'assets/images/game/테르비스/016.jpg', title: '니왈레 인게임 캐릭터 리소스',  year: '2022–2024', credit: 'WEBZEN NOVA · 테르비스' },
  { src: 'assets/images/game/테르비스/017.jpg', title: '슈벨라 인게임 캐릭터 리소스',  year: '2022–2024', credit: 'WEBZEN NOVA · 테르비스' },
  { src: 'assets/images/game/테르비스/018.jpg', title: '레오 인게임 캐릭터 리소스',    year: '2022–2024', credit: 'WEBZEN NOVA · 테르비스' },
  { src: 'assets/images/game/테르비스/019.jpg', title: '칼리오페 인게임 캐릭터 리소스', year: '2022–2024', credit: 'WEBZEN NOVA · 테르비스' },
  { src: 'assets/images/game/테르비스/020.jpg', title: '린 인게임 캐릭터 리소스',      year: '2022–2024', credit: 'WEBZEN NOVA · 테르비스' },
  { src: 'assets/images/game/테르비스/021.jpg', title: '앨리스 인게임 캐릭터 리소스',  year: '2022–2024', credit: 'WEBZEN NOVA · 테르비스' },
  { src: 'assets/images/game/테르비스/022.jpg', title: '로잘린 인게임 캐릭터 리소스',  year: '2022–2024', credit: 'WEBZEN NOVA · 테르비스' },
  { src: 'assets/images/game/테르비스/023.jpg', title: '데이지 인게임 캐릭터 리소스',  year: '2022–2024', credit: 'WEBZEN NOVA · 테르비스' },
  { src: 'assets/images/game/테르비스/024.jpg', title: '리디아 인게임 캐릭터 리소스',  year: '2022–2024', credit: 'WEBZEN NOVA · 테르비스' },
  { src: 'assets/images/game/테르비스/025.jpg', title: '코코 인게임 캐릭터 리소스',    year: '2022–2024', credit: 'WEBZEN NOVA · 테르비스' },
  { src: 'assets/images/game/테르비스/026.jpg', title: '플로이드 인게임 캐릭터 리소스', year: '2022–2024', credit: 'WEBZEN NOVA · 테르비스' },
  { src: 'assets/images/game/테르비스/027.jpg', title: '샬롯 인게임 캐릭터 리소스',    year: '2022–2024', credit: 'WEBZEN NOVA · 테르비스' },
  { src: 'assets/images/game/테르비스/031.jpg', title: '판도라 인게임 캐릭터 리소스',  year: '2022–2024', credit: 'WEBZEN NOVA · 테르비스' },
  { src: 'assets/images/game/테르비스/032.jpg', title: '가넷 인게임 캐릭터 리소스',    year: '2022–2024', credit: 'WEBZEN NOVA · 테르비스' },
  { src: 'assets/images/game/테르비스/028.jpg', title: 'NPC "소년 상인" 리소스',       year: '2022–2024', credit: 'WEBZEN NOVA · 테르비스' },
  { src: 'assets/images/game/테르비스/029.jpg', title: 'NPC "토끼 수인" 리소스',       year: '2022–2024', credit: 'WEBZEN NOVA · 테르비스' },
  { src: 'assets/images/game/테르비스/030.jpg', title: '엘리트 몬스터 "방랑기사"',     year: '2022–2024', credit: 'WEBZEN NOVA · 테르비스' },
  { src: 'assets/images/game/테르비스/034.jpg', title: 'NPC 경비병 리소스',            year: '2022–2024', credit: 'WEBZEN NOVA · 테르비스' },
  { src: 'assets/images/game/테르비스/035.jpg', title: '몬스터 "해적선원 칼잡이"',     year: '2022–2024', credit: 'WEBZEN NOVA · 테르비스' },

  // 로봇걸즈 부수 자료
  { src: 'assets/images/game/로봇걸즈/059.jpg', title: '"아르고스" SD 버전',      year: '2017–2020 R&D', credit: 'GRAVITY · 로봇걸즈 Z' },
  { src: 'assets/images/game/로봇걸즈/060.jpg', title: '티저 영상 간판 디자인',   year: '2017–2020 R&D', credit: 'GRAVITY · 로봇걸즈 Z' },
  { src: 'assets/images/game/로봇걸즈/062.jpg', title: '"마징가 주먹" 리소스',    year: '2017–2020 R&D', credit: 'GRAVITY · 로봇걸즈 Z' },

];
