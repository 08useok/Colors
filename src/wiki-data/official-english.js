// English wiki text for gadgets and abilities that only have Korean descriptions in the game data.
// Each entry is [Korean sentence with every number replaced by #, English with {0}, {1}… = those numbers in order],
// so balance changes carry over by themselves. If the Korean wording changes, the wiki falls back to Korean
// and tools/test-wiki-current.mjs reports the missing entry.
const NUMBER = /\d(?:[\d,.]*\d)?/g;
const NAMES = {
  '기절 펀치': 'Stun Punch', '비열한 부메랑': 'Dirty Boomerang', '오토 트래커': 'Auto Tracker', '껍질 보호': 'Peel Guard', '전선 연결': 'Wire Link',
  '압력 배출': 'Pressure Release', '독 농축': 'Toxin Concentrate', '비상 하트': 'Emergency Heart', '인파이터': 'Infighter', '돈 뿌리기': 'Coin Toss',
  '스푼 튕기기': 'Spoon Deflect', '행운의 안전모': 'Lucky Helmet', '급속 냉각': 'Flash Freeze', '비상 부표': 'Emergency Buoy', '결정 방벽': 'Crystal Barrier',
  '장거리 캐스팅': 'Long Cast', '뿌리 도약': 'Root Leap', '그림자 걸음': 'Shadow Step', '벌레 떼': 'Bug Swarm', '향수 역풍': 'Perfume Backdraft',
  '그림자 주먹': 'Shadow Fist', '그림자 잠입': 'Shadow Strike', '향수 스프레이': 'Perfume Spray', '향기 장판': 'Fragrance Field',
  '화잇병 투척': 'White Flask', '대형 실험병': 'Giant Test Flask', '돌진': 'Dash', '아이스크림 장판': 'Ice Cream Field',
};
const TEXT = new Map([
  ['자신과 #타일 안 아군이 #초 동안 받는 피해를 #% 줄입니다. 같은 종류의 가젯 보호는 중첩되지 않습니다.', 'You and allies within {0} tiles take {2}% less damage for {1} seconds. Gadget protection of the same kind does not stack.'],
  ['자신과 #타일 안 아군이 #초 동안 받는 피해를 #% 줄이고 독에 걸리지 않게 합니다. 이미 걸린 독은 바로 사라집니다.', 'You and allies within {0} tiles take {2}% less damage and cannot be poisoned for {1} seconds. Existing poison is removed at once.'],
  ['전방 #타일 × 폭 #타일의 직사각형 범위에 # 피해를 줍니다. 벽을 통과하지 않습니다.', 'Deals {2} damage in a rectangle {0} tiles long and {1} tiles wide. Does not pass through walls.'],
  ['조준한 방향으로 #타일 빠르게 이동합니다.', 'Quickly moves {0} tiles in the aimed direction.'],
  ['#타일 안의 가까운 적 뒤로 순간이동하고 # 피해를 #회 줍니다. 벽을 통과하지 않습니다.', 'Teleports behind a nearby enemy within {0} tiles and deals {1} damage {2} times. Does not pass through walls.'],
  ['#초 동안 #타일 안의 가장 가까운 적에게 일반 공격을 자동으로 최대 #발 쏩니다. 구슬은 움직이는 적을 향해 궤도를 조금씩 고치고 피해가 #% 늘어납니다. 탄약을 쓰지 않는 대신 궁극기를 충전하지 않고, 벽 너머의 적은 조준하지 않으며 구슬도 벽을 통과하지 않습니다.', 'For {0} seconds, automatically fires up to {2} basic attacks at the nearest enemy within {1} tiles. The marbles curve slightly toward moving enemies and deal {3}% more damage. They use no ammo but do not charge the ultimate, never target enemies behind walls, and do not pass through walls.'],
  ['#초 동안 받는 피해를 #% 줄입니다. 추가 피해나 군중 제어 효과는 없습니다.', 'Take {1}% less damage for {0} seconds. Adds no damage or crowd control.'],
  ['조준한 방향으로 #타일 빠르게 이동합니다. 벽을 통과하지 않으며 피해·무적 효과는 없습니다.', 'Quickly moves {0} tiles in the aimed direction. Does not pass through walls, deal damage, or grant invulnerability.'],
  ['#초 동안 피해 #을 흡수하는 개인 보호막을 만듭니다. 지형 벽은 생성하지 않으며, 재사용 시 남은 보호막과 중첩되지 않습니다.', 'Creates a personal shield that absorbs {1} damage for {0} seconds. It is not a wall, and it does not stack with a remaining shield.'],
  ['#초 동안 주변에 압력 장을 펼쳐 #타일 안에 들어온 적을 #타일 밀어냅니다. 벽을 넘어 밀지 않으며 피해는 없습니다.', 'For {0} seconds, a pressure field pushes enemies that come within {1} tiles back {2} tiles. Does not push through walls or deal damage.'],
  ['전방 #도로 동전 #개를 던집니다. 동전은 보이는 적을 쫓아갑니다. 사거리 #타일, 피해 #이며 대상당 #회만 맞습니다. 실제 코인과 계정 기록은 소모하지 않습니다.', 'Throws {1} coins in a {0}-degree fan that chase enemies you can see. Range {2} tiles, {3} damage, {4} hit per target. Does not spend your real coins.'],
  ['전방 #도로 동전 #개를 던집니다. 사거리 #타일, 피해 #이며 대상당 #회만 맞습니다. 실제 코인과 계정 기록은 소모하지 않습니다.', 'Throws {1} coins in a {0}-degree fan. Range {2} tiles, {3} damage, {4} hit per target. Does not spend your real coins.'],
  ['다음 일반 공격의 나가는 부메랑이 적중하면 #초 표식을 남깁니다. 돌아오는 부메랑으로 다시 맞히면 추가 피해 #과 #초간 이동속도 #% 감소를 줍니다. 공격당 적 한 명에게 추가 효과 #회.', 'The outgoing boomerang of your next basic attack leaves a {0}-second mark. Hitting the marked enemy on the return deals {1} bonus damage and slows by {3}% for {2} seconds. {4} bonus per attack.'],
  ['다음 일반 공격의 피해가 #%, 적중으로 얻는 궁극기 충전량이 #% 늘어납니다. 강화된 공격을 쓸 때까지 머리 위에 표시가 뜹니다.', 'Your next basic attack deals {0}% more damage and gives {1}% more ultimate charge. A marker stays over your head until it is used.'],
  ['#초 안에 처음 닿는 직선 투사체 #개를 막고 발사자 쪽으로 피해 #의 반격탄을 보냅니다. 근접·장판·포물선 공격은 막지 않습니다.', 'Blocks the first {1} straight projectile within {0} seconds and sends a {2}-damage shot back at the attacker. Does not block melee, area, or arcing attacks.'],
  ['#초 안에 처음 닿는 직선 투사체 #개를 막고 발사자 쪽으로 피해 #의 반격탄을 #타일까지 보냅니다. 근접·장판·포물선 공격은 막지 않습니다.', 'Blocks the first {1} straight projectile within {0} seconds and sends a {2}-damage shot up to {3} tiles back at the attacker. Does not block melee, area, or arcing attacks.'],
  ['#타일 안의 적을 #타일 밀어냅니다. 사거리·피해·둔화는 추가하지 않으며 벽을 넘겨 밀지 않습니다.', 'Pushes enemies within {0} tiles back {1} tiles. Adds no range, damage, or slow, and does not push through walls.'],
  ['자신을 따라다니는 반경 #타일의 향기 장판을 #초 동안 생성합니다. 장판 안 적은 #% 느려지고 매초 # 피해를 받습니다.', 'Creates a fragrance field with a {0}-tile radius that follows you for {1} seconds. Enemies inside are slowed by {2}% and take {3} damage per second.'],
  ['다음 일반 공격이 처음 적중한 대상에게 얼음 수치 #를 추가합니다. 공격 하나당 대상별 #회이며 피해는 늘지 않습니다.', 'Your next basic attack adds {0} extra ice to the first target it hits, {1} time per target. Does not add damage.'],
  ['다음 일반 공격이 처음 적중한 대상에게 얼음 수치 #을 추가합니다. 맞은 적이 이미 얼어 있거나 이 공격으로 얼면, 풀린 뒤에도 얼음 수치 #이 남습니다. 피해는 늘지 않습니다.', 'Your next basic attack adds {0} extra ice to the first target it hits. If that enemy is already frozen, or this attack freezes it, {1} ice remains after it thaws. Does not add damage.'],
  ['#초 동안 받는 피해가 #% 줄어듭니다.', 'Take {1}% less damage for {0} seconds.'],
  ['다음 독침 공격의 독이 #초 더 오래가고, 그 독의 초당 피해가 #배가 됩니다. 독은 중첩되지 않습니다.', 'Poison from your next needle attack lasts {0} seconds longer and deals {1}× damage per second. Poison does not stack.'],
  ['조준한 방향으로 #타일 도약해 자리를 옮깁니다. 벽을 넘지 못하고 속박 중에는 사용할 수 없습니다. 피해·무적 효과는 없습니다.', 'Leaps {0} tiles in the aimed direction. Cannot cross walls or be used while rooted. Deals no damage and grants no invulnerability.'],
  ['조준한 방향으로 #타일 직선 충격파를 날려 처음 맞은 적을 #초 동안 기절시킵니다. 탄약을 쓰지 않고 피해는 없으며 벽을 통과하지 않습니다.', 'Sends a straight {0}-tile shockwave that stuns the first enemy hit for {1} seconds. Uses no ammo, deals no damage, and does not pass through walls.'],
  ['#타일 곡사 투척. 가장 가까운 적 #명에게 # 피해와 #초 포획, 주변에 # 피해. 포획 대상은 착지할 때 추가 # 피해를 받습니다. 포획 시 탄약 #발과 궁 #포인트 회복. #타일 이내 빗나간 찌는 공격 버튼으로 회수합니다.', 'Lobs a float up to {0} tiles. The nearest {1} enemy takes {2} damage and is captured for {3} seconds; others nearby take {4}. Captured targets take {5} more on landing. A capture restores {6} ammo and {7} ultimate points. Pick up a missed float within {8} tiles with the attack button.'],
  ['궁극기를 즉시 #% 충전하고, 다음 궁극기의 투척 사거리와 투척 속도가 #% 증가합니다. 포획 범위·피해·포획 시간은 그대로입니다.', 'Instantly charges {0}% of the ultimate. Your next ultimate is thrown {1}% farther and faster. Capture area, damage, and duration stay the same.'],
  ['다음 궁극기의 투척 사거리가 #%, 투척 속도가 #% 증가합니다. 포획 범위·피해·포획 시간은 그대로입니다.', 'Your next ultimate is thrown {0}% farther and {1}% faster. Capture area, damage, and duration stay the same.'],
  ['원형 테두리에 체력 #인 포획 장치 #개를 설치합니다. 접촉 시 # 피해와 #초 포획 후 해당 장치는 즉시 파괴됩니다. 포획 대상은 착지할 때 추가 # 피해를 받습니다. 투척물이 땅에 닿으면 설치 대기 없이 생성됩니다. 적은 장치를 파괴해 탈출할 수 있습니다.', 'Places {1} capture devices with {0} HP each in a ring. Touching one deals {2} damage, captures for {3} seconds, and breaks it. Captured targets take {4} more damage on landing. Devices appear as soon as the throw lands, and enemies can destroy them to escape.'],
  ['#타일 안에 병을 던져 반경 #타일에 # 피해를 주고 흰 벌레를 소환합니다.', 'Throws a flask up to {0} tiles, dealing {2} damage in a {1}-tile radius and summoning white bugs.'],
  ['#타일 안에 병을 던져 반경 #타일에 # 피해를 주고 흰 벌레를 소환합니다. 벌레는 거리와 상관없이 가장 가까운 적을 쫓아갑니다.', 'Throws a flask up to {0} tiles, dealing {2} damage in a {1}-tile radius and summoning white bugs. The bugs chase the nearest enemy at any distance.'],
  ['다음 일반 공격이 흰 벌레를 #마리 소환합니다.', 'Your next basic attack summons {0} white bugs.'],
  ['큰 병을 던져 반경 #타일에 # 피해를 주고 #초간 큰 벌레를 소환합니다.', 'Throws a large flask that deals {1} damage in a {0}-tile radius and summons a big bug for {2} seconds.'],
  ['다음 전기구슬이 적중하면 #타일 안의 가장 가까운 다른 적에게 전류가 이어져 원래 피해의 #%를 줍니다. 둔화는 처음 맞은 적에게만 걸립니다.', 'When your next orb hits, the current jumps to the nearest other enemy within {0} tiles for {1}% of the damage. Only the first enemy hit is slowed.'],
]);

const CHARGES = / 쓰면 궁극기를 바로 (\d+)% 충전합니다\.$/; // 1-3에 여러 가젯 설명 끝에 붙는 문장
export function englishText(korean) {
  const charge = korean?.match(CHARGES), before = charge && englishText(korean.replace(CHARGES, ''));
  if (charge) return before && `${before} Using it instantly charges ${charge[1]}% of your ultimate.`;
  const numbers = korean?.match(NUMBER) ?? [], template = TEXT.get(korean?.replace(NUMBER, '#'));
  return template?.replace(/\{(\d)\}/g, (_, i) => numbers[i]);
}
// Fills only what is missing; never touches Korean text or numbers.
export function fillEnglish(characters) {
  for (const c of Object.values(characters)) for (const key of ['gadget', 'basicAttack', 'ultimate', 'special']) {
    const part = c[key];
    if (!part) continue;
    const extra = {}, text = part.summary ?? part.description;
    if (!part.nameEn && NAMES[part.name]) extra.nameEn = NAMES[part.name];
    if (!part.descriptionEn && !part.summaryEn && englishText(text)) extra[part.summary ? 'summaryEn' : 'descriptionEn'] = englishText(text);
    if (Object.keys(extra).length) c[key] = { ...part, ...extra };
  }
  return characters;
}
