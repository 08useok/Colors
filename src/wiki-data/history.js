// 게임 역사(한·영). from이 있는 항목은 그 시각이 지나야 보인다. chars는 그날 처음 나온 캐릭터.
export const HISTORY = [
  { era: ['개발 초기', 'Early Development'], events: [
    { date: '2026.05.26', title: ['첫 발걸음', 'First steps'], text: ['마우스 조준, 그린, 캐릭터 선택 화면이 들어갔습니다.', 'Mouse aiming, Green, and the character select screen were added.'] },
    { date: '2026.05.29', title: ['로비와 트로피', 'Lobby and trophies'], text: ['로비 화면과 순위에 따른 트로피가 생겼습니다.', 'The lobby and rank-based trophies arrived.'] },
    { date: '2026.06.07', title: ['훈련장과 블루', 'Training Ground and Blue'], text: ['거대 로봇이 있는 훈련장과 세 번째 캐릭터 블루가 추가됐습니다.', 'A training ground with a giant robot and the third fighter, Blue, were added.'] },
    { date: '2026.06.14', title: ['COLORS 최초 출시 · v1.0', 'COLORS launches · v1.0'], text: ['레드·그린·블루 3명과 배틀 맵 3종으로 시작했습니다.', 'The game launched with Red, Green, and Blue and three battle maps.'], chars: ['red', 'green', 'blue'], major: true },
  ] },
  { era: ['알파 시즌', 'Alpha Seasons'], events: [
    { date: '2026.06.19', title: ['알파 시즌 1', 'Alpha Season 1'], text: ['첫 시즌이 시작되고 연승 보너스, 상성표, 한국어·영어 전환이 들어갔습니다.', 'The first season began, with win-streak bonuses, a matchup table, and Korean/English support.'], major: true },
    { date: '2026.06.21', title: ['오렌지 출시', 'Orange joins'], text: ['폭탄이 다섯 갈래로 터지는 네 번째 캐릭터입니다.', 'The fourth fighter, whose bombs burst five ways.'], chars: ['orange'] },
    { date: '2026.06.22', title: ['알파 시즌 2', 'Alpha Season 2'], text: ['쇼다운과 찹 우드를 고르는 모드 선택 화면과 리더보드가 생겼습니다.', 'Mode select (Showdown and Chop Wood) and the leaderboard arrived.'], major: true },
    { date: '2026.06.24', title: ['옐로 출시', 'Yellow joins'], text: ['전기 투사체로 적을 느리게 하는 캐릭터입니다.', 'A fighter whose electric shots slow enemies.'], chars: ['yellow'] },
    { date: '2026.06.25', title: ['알파 시즌 3 · 시안 출시', 'Alpha Season 3 · Cyan joins'], text: ['코인, 캐릭터 레벨, 마스터리가 들어갔습니다.', 'Coins, character levels, and mastery were introduced.'], chars: ['cyan'], major: true },
    { date: '2026.06.28', title: ['퍼플과 핑크 출시', 'Purple and Pink join'], text: ['스킨 시스템도 함께 시작됐습니다.', 'The skin system started alongside them.'], chars: ['purple', 'pink'] },
    { date: '2026.06.30', title: ['알파 시즌 4', 'Alpha Season 4'], text: ['보스를 상대하는 테이크다운 이벤트가 열렸습니다.', 'The boss event Take Down opened.'], major: true },
    { date: '2026.07.19', title: ['알파 시즌 마지막 패치', 'Final alpha patch'], text: ['쇼다운 멀티플레이와 글로벌 트로피 리더보드가 추가됐습니다.', 'Showdown multiplayer and a global trophy leaderboard were added.'] },
  ] },
  { era: ['베타 시즌', 'Beta Seasons'], events: [
    { date: '2026.07.27', title: ['베타 시즌 1', 'Beta Season 1'], text: ['크림슨과 함께 캐릭터 등급, 크레딧 구매가 도입됐습니다.', 'Crimson arrived with character rarities and credit purchases.'], chars: ['crimson'], major: true },
    { date: '2026.08.03', title: ['베타 시즌 2 · 골드 러쉬', 'Beta Season 2 · Gold Rush'], text: ['골드와 금 10개를 지키는 골드 러쉬가 추가됐습니다.', 'Gold and the Gold Rush mode were added.'], chars: ['gold'], major: true },
    { date: '2026.08.10', title: ['베타 시즌 3 · 아이스크림', 'Beta Season 3 · Ice Cream'], text: ['아이보리와 그린의 궁극기가 추가됐습니다.', 'Ivory and Green\'s ultimate were added.'], chars: ['ivory'], major: true },
    { date: '2026.08.24', title: ['베타 시즌 4 · 도시', 'Beta Season 4 · City'], text: ['샤르트뢰즈, 레드 가드, 도시 봉쇄 작전이 추가됐습니다.', 'Chartreuse, Red Guard, and City Lockdown were added.'], chars: ['chartreuse'], major: true },
    { date: '2026.09.07', title: ['베타 시즌 5 · 놀이공원', 'Beta Season 5 · Amusement Park'], text: ['민트와 블루의 특수 공격 돌진이 추가됐습니다.', 'Mint and Blue\'s Ricochet Dash were added.'], chars: ['mint'], major: true },
    { date: '2026.09.21', title: ['베타 시즌 6 · 여름 해변', 'Beta Season 6 · Summer Beach'], text: ['애저와 3대3 축구 모드 사커 킥이 추가됐습니다.', 'Azure and the 3v3 mode Soccer Kick were added.'], chars: ['azure'], major: true },
    { date: '2026.10.13', title: ['베타 시즌 7 · 황금 유적', 'Beta Season 7 · Golden Ruins'], text: ['크리스탈, 젬 그랩, 쇼다운+가 메인 게임에 추가됐습니다.', 'Crystal, Gem Grab, and Showdown+ came to the main game.'], chars: ['crystal'], major: true },
    { date: '2026.10.31', title: ['베타 시즌 8 · 할로윈', 'Beta Season 8 · Halloween'], text: ['라벤더와 살몬, 한 번 쓰러지면 끝인 녹아웃이 추가됐습니다.', 'Lavender, Salmon, and the no-respawn mode Knockout were added.'], chars: ['lavender', 'salmon'], major: true },
    { date: '2026.11.01', title: ['베타 시즌 9 · 챔피언스', 'Beta Season 9 · Champions'], text: ['베타의 마지막 시즌입니다. 덩굴을 쏘는 라즈베리가 합류했습니다.', 'The last beta season. The vine sniper Raspberry joined.'], chars: ['raspberry'], major: true },
    { date: '2026.11.02', title: ['베타 챔피언스 개막', 'Beta Champions opens'], text: ['캐릭터들이 살아남기를 겨루는 대회가 시작됐습니다. 메인 챔피언스는 11월 16일에 열렸습니다.', 'A survival tournament between fighters began. Main Champions followed on November 16.'] },
    { date: '2026.11.30', title: ['챔피언스 우승자 탄생', 'Champions crowned'], text: ['베타는 크림슨이 퍼플을, 메인은 퍼플이 레드를 결승에서 꺾고 우승했습니다.', 'Crimson beat Purple in the Beta final, and Purple beat Red in the Main final.'] },
  ] },
  { era: ['정식 시즌 1', 'Official Season 1'], events: [
    { date: '2026.12.01', from: '2026-12-01T00:00:00+09:00', title: ['정식 시즌 1 개막 · v2.0', 'Official Season 1 begins · v2.0'], text: ['블랙과 화잇, 가젯, 파워 1~11, 배틀 패스, 경쟁전, 핫 존과 함께 정식 게임이 열렸습니다.', 'The full game opened with Black, White, gadgets, Power 1–11, the Battle Pass, Ranked, and Hot Zone.'], chars: ['black', 'white'], major: true },
    { date: '2026.12.15', from: '2026-12-15T00:00:00+09:00', title: ['정식 시즌 1-1-1', 'Official Season 1-1-1'], text: ['로비가 크리스마스 이브의 밤으로 바뀌었습니다.', 'The lobby turned into Christmas Eve night.'] },
    { date: '2026.12.29', from: '2026-12-29T00:00:00+09:00', title: ['정식 시즌 1-2 · 챔피언의 링', "Official Season 1-2 · Champion's Ring"], text: ['근접 탱커 마룬이 합류했습니다.', 'The melee tank Maroon joined.'], chars: ['maroon'], major: true },
    { date: '2027.01.31', from: '2027-01-31T00:00:00+09:00', title: ['정식 시즌 1-3', 'Official Season 1-3'], text: ['시즌 1의 세 번째 구간이 시작됐습니다.', 'The third segment of Season 1 began.'], major: true },
    { date: '2027.02.02', from: '2027-02-02T00:00:00+09:00', title: ['브라운 출시', 'Brown joins'], text: ['톱니를 튕기고 회복 장치를 세우는 캐릭터입니다.', 'A fighter who bounces gears and sets up a healing station.'], chars: ['brown'] },
    { date: '2027.02.23', from: '2027-02-23T00:00:00+09:00', title: ['탄 출시', 'Tan joins'], text: ['권총부터 미니건까지 총 다섯 자루를 바꿔 쓰는 캐릭터입니다.', 'A fighter who upgrades through five guns, from pistol to minigun.'], chars: ['tan'] },
    { date: '2027.02.23', from: '2027-02-23T00:00:00+09:00', title: ['하시엔다 출시', 'Hacienda joins'], text: ['육각형 구역을 깔아 자리를 차지하는 목장 저택의 주인입니다.', 'The owner of a ranch estate who claims ground with hexagonal plots.'], chars: ['hacienda'] },
    { date: '2027.03.16', from: '2027-03-16T00:00:00+09:00', title: ['정식 시즌 1-4 · 봄 장터', 'Official Season 1-4 · Spring Market'], text: ['로비가 벚꽃 핀 장터로 바뀌고 새 맵 4개, 이벤트 「장터 도장」, 컬러 상자가 추가됐습니다.', 'The lobby became a market in full blossom, with four new maps, the Market Stamps event, and the Color Box.'], major: true },
    { date: '2027.03.16', from: '2027-03-16T00:00:00+09:00', title: ['베이지 출시', 'Beige joins'], text: ['바늘로 견제하고 실타래로 적을 끌어오는 굿즈샵 사장입니다.', 'A goods-shop owner who pokes with needles and reels enemies in with yarn.'], chars: ['beige'] },
    { date: '2027.03.16', from: '2027-03-16T00:00:00+09:00', title: ['크림 출시', 'Cream joins'], text: ['크림 병을 연달아 던지고 위험하면 날아서 빠져나가는 제빵사입니다.', 'A baker who tosses cream bottles and flies out of danger.'], chars: ['cream'] },
    { date: '2027.04.06', from: '2027-04-06T00:00:00+09:00', title: ['클로버 출시', 'Clover joins'], text: ['공격을 맞힐수록 행운이 쌓여 몸 주위를 도는 클로버가 늘어나는 학생입니다.', 'A student whose every hit adds luck and another clover spinning around her.'], chars: ['clover'] },
    { date: '2027.04.06', from: '2027-04-06T00:00:00+09:00', title: ['올리브 출시', 'Olive joins'], text: ['식용유를 깔고 되돌아오는 프라이팬으로 싸우는 요리사입니다.', 'A chef who spills oil and fights with a frying pan that comes back.'], chars: ['olive'] },
  ] },
];
export const historyVisible = (now = Date.now()) => HISTORY
  .map(group => ({ ...group, events: group.events.filter(e => !e.from || now >= Date.parse(e.from)) }))
  .filter(group => group.events.length);
