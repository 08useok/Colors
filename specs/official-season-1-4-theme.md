# 정식 시즌 1-4 테마 「봄 장터」

기간 2027-03-16 ~ 04-26. **테마는 사용자 확정(2027-01-02)**, 아래 세부 내용은 모두 제안이며 만들면서 확인받는다.

## 콘셉트
벚꽃이 핀 거리에 가게와 노점이 늘어선 야외 시장. 1-4에 나오는 네 명의 직업을 한곳에 담는다.

| 캐릭터 | 출시 | 장터에서의 자리 |
|---|---|---|
| 베이지 (굿즈샵 사장) | 03/16 | 실과 바늘이 걸린 공예품 가게 |
| 크림 (제빵사) | 03/16 | 빵집과 크림 병 진열대 |
| 올리브 (요리사) | 04/06 | 프라이팬을 돌리는 음식 노점 |
| 클로버 (행운의 학생) | 04/06 | 네잎클로버 뽑기 노점 |

- 올리브와 클로버의 노점은 04/06까지 천막을 내려 두고 「4월 6일 개점」 팻말을 건다.
- 색: 연분홍(벚꽃) · 연두(잔디) · 크림색(천막과 바닥). 포인트는 따뜻한 빨강 줄무늬. 캐릭터와 경고 표시가 묻히지 않게 바닥은 채도를 낮춘다.
- 새 장치(밟으면 움직이는 바닥 등)는 넣지 않는다.

## 로비
벚꽃나무, 줄무늬 천막 가게 네 곳, 꼬마전구, 가운데 분수, 천천히 떨어지는 꽃잎. 공장 로비와 같은 방식으로 `src/visuals/`에 새 파일을 만든다. 꽃잎은 낮음·모바일 그래픽에서 줄이거나 끈다.

## 새 맵 4종
공장 때 새 맵이 없던 모드를 먼저 한다. 벽은 나무 상자와 진열대, 풀숲은 꽃밭, 물은 분수와 개울.

| 모드 | 이름(가칭) | 특징 |
|---|---|---|
| 젬 그랩 | 분수 광장 | 가운데 분수 둘레에서 보석이 나오고 양옆 가게 뒤로 돌아가는 길 |
| 핫 존 | 먹자골목 | 구역 2개가 노점 줄 양쪽에 있어 나눠 지킬지 몰려갈지 고른다 |
| 찹 우드 | 벚나무 길 | 벚나무 길을 따라 긴 직선과 짧은 샛길 |
| 녹아웃 | 꽃 시장 | 꽃밭이 많고 벽은 적은 맵 |

- 1-4 기간에만 공개 로테이션에 들어간다(공장 맵의 `from`/`until`과 같은 방식).
- 나머지 맵은 색만 바꾼다. 봇이 막히는 곳이 없는지와 승률을 모드마다 잰다.

## 이벤트 「장터 도장」
매일 미션으로 도장을 모아 가게마다 보상을 연다. 6주짜리이고 보상 합계는 「공장 가동」과 비슷하게 맞춘다. 세부 수치는 따로 확정받는다.

## 음악
새로 3곡. 핫 존과 찹 우드는 아직 겨울 분위기의 곡(The December Offensive, Timber and Tinsel)을 쓰고 있어 이 두 모드를 먼저 바꾼다.

| 쓰는 곳 | 프롬프트 |
|---|---|
| 로비 | Instrumental, cheerful spring street market, acoustic guitar, accordion, glockenspiel and light hand claps, warm and breezy, 108 BPM, major key, seamless loop, no vocals |
| 젬 그랩 · 핫 존 | Instrumental, playful but competitive game battle music, busy marketplace, pizzicato strings, brass stabs, punchy drums and marimba, 138 BPM, driving energy, seamless loop, no vocals |
| 찹 우드 · 녹아웃 | Instrumental, tense upbeat duel in a blooming flower market, fast acoustic guitar strums, violin lead, cajon and electronic bass, 146 BPM, minor key with bright turns, seamless loop, no vocals |

골드 러쉬, 쇼다운, 사커 킥은 지금 곡을 이어 쓴다.

## 만드는 순서
1. 로비와 색 (테스트판에서 먼저 보여 주고 확인받기)
2. 새 맵 4종
3. 이벤트
4. 음악 연결 (곡은 사용자가 준비)
5. 공개판 날짜 잠금, 패치 노트, 영어, 위키, 공지 — 늦어도 03/09까지

테마를 넣지 않으면 03/16부터 로비는 공장 그대로이고 제목만 「정식 시즌 1」이 된다(`season13Active`, `themeSegment`).
