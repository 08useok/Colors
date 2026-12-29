export const SEASON_SKIN_MODELS = {
  // from: 공개판에 나오는 시각(테스트판은 항상 있다). cost 코인과 gems 보석 중 하나로 산다. theme: 상점 카드에 쓰는 소속.
  // effect는 등급별 기본 입자 대신 쓰는 전용 효과(factory-skin-effects.js).
  official1_tan_factory_boss: { id: 'official1_tan_factory_boss', name: '공장장 탄', nameEn: 'Factory Boss Tan', season: 'official1', shop: true, from: '2027-02-23T00:00:00+09:00', theme: '공장', rarity: 'hero', cost: 5000, gems: 450, desc: '공구로 만든 총 다섯 자루를 쓰는 공장장 탄 · 못, 나사, 너트, 볼트를 쏩니다', descEn: 'Tan with five guns built from power tools, firing nails, screws, nuts and bolts', character: 'tan', folder: 'tan/skins/factory-boss', file: 'skin-rigged.glb', version: 1, guns: 'factory', effect: 'tools' },
  official1_black_welder: { id: 'official1_black_welder', name: '용접공 블랙', nameEn: 'Welder Black', season: 'official1', shop: true, from: '2027-01-31T00:00:00+09:00', theme: '공장', rarity: 'hero', cost: 5000, gems: 450, desc: '주먹에서 용접 불꽃이 튀는 용접공 블랙', descEn: 'Black in welding gear, with sparks flying from his fists', character: 'black', folder: 'black/skins/welder', file: 'skin-rigged.glb', version: 1, effect: 'welding' },
  official1_hacienda_ranch_owner: { id: 'official1_hacienda_ranch_owner', name: '목장 주인 하시엔다', nameEn: 'Ranch Owner Hacienda', season: 'official1', shop: true, from: '2027-02-23T00:00:00+09:00', theme: '목장', rarity: 'epic', cost: 2500, gems: 225, desc: '챙 넓은 모자와 붉은 판초를 걸친 하시엔다', descEn: 'Hacienda in a wide-brimmed hat and a red poncho', character: 'hacienda', folder: 'hacienda/skins/ranch-owner', file: 'skin-rigged.glb', version: 1 },
  official1_maroon_golden_belt: { id: 'official1_maroon_golden_belt', name: '골든 벨트 마룬', nameEn: 'Golden Belt Maroon', season: 'official1', shop: true, theme: '챔피언의 링', rarity: 'epic', cost: 2500, desc: '금빛 챔피언 벨트와 글러브를 착용한 마룬', descEn: 'Maroon with a gold championship belt and gloves', character: 'maroon', folder: 'maroon/skins/golden-belt', file: 'skin-rigged.glb', version: 2 },
  official1_red_santa: { id: 'official1_red_santa', name: '산타 레드', nameEn: 'Santa Red', season: 'official1', rarity: 'epic', cost: 0, desc: '산타 모자와 겨울 코트를 입은 레드', character: 'red', folder: 'red/skins/christmas-santa', file: 'classic-locomotion.glb', version: 1 },
  official1_green_elf: { id: 'official1_green_elf', name: '크리스마스 엘프 그린', nameEn: 'Christmas Elf Green', season: 'official1', rarity: 'epic', cost: 0, desc: '황금 종과 줄무늬 양말로 꾸민 크리스마스 엘프', character: 'green', folder: 'green/skins/christmas-elf', file: 'classic-locomotion.glb', version: 1 },
  // Official skin shop (2,500 coins): Champions outfits authored for Beta Season 9 Champions.
  beta9_raspberry_champions: { id: 'beta9_raspberry_champions', name: '챔피언스 라즈베리', nameEn: 'Champions Raspberry', season: 'beta9', shop: true, rarity: 'epic', cost: 2500, desc: '남색과 금빛 우승자 의상을 입은 라즈베리', descEn: 'Raspberry in a navy and gold champion outfit', character: 'raspberry', folder: 'raspberry/skins/champions', file: 'classic-locomotion.glb', version: 1 },
  beta9_salmon_champions: { id: 'beta9_salmon_champions', name: '챔피언스 살몬', nameEn: 'Champions Salmon', season: 'beta9', shop: true, rarity: 'epic', cost: 2500, desc: '금빛 트로피와 낚시찌 장식을 단 살몬', descEn: 'Salmon with a gold trophy and fishing-float ornaments', character: 'salmon', folder: 'salmon/skins/champions', file: 'classic-locomotion.glb', version: 1 },
};

export const seasonSkinReleased = (skin, now = Date.now()) => !skin.testOnly && (!skin.from || now >= Date.parse(skin.from));

export function seasonSkinModel(character, skinId) {
  const skin = SEASON_SKIN_MODELS[skinId];
  return skin?.character === character ? skin : null;
}
