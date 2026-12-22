export const SEASON_SKIN_MODELS = {
  official1_maroon_golden_belt: { id: 'official1_maroon_golden_belt', name: '골든 벨트 마룬', nameEn: 'Golden Belt Maroon', season: 'official1', testOnly: true, rarity: 'epic', cost: 0, desc: '금빛 챔피언 벨트와 글러브를 착용한 마룬', descEn: 'Maroon with a gold championship belt and gloves', character: 'maroon', folder: 'maroon/skins/golden-belt', file: 'skin-rigged.glb', version: 2 },
  official1_red_santa: { id: 'official1_red_santa', name: '산타 레드', nameEn: 'Santa Red', season: 'official1', rarity: 'epic', cost: 0, desc: '산타 모자와 겨울 코트를 입은 레드', character: 'red', folder: 'red/skins/christmas-santa', file: 'classic-locomotion.glb', version: 1 },
  official1_green_elf: { id: 'official1_green_elf', name: '크리스마스 엘프 그린', nameEn: 'Christmas Elf Green', season: 'official1', rarity: 'epic', cost: 0, desc: '황금 종과 줄무늬 양말로 꾸민 크리스마스 엘프', character: 'green', folder: 'green/skins/christmas-elf', file: 'classic-locomotion.glb', version: 1 },
  // Official skin shop (2,500 coins): Champions outfits authored for Beta Season 9 Champions.
  beta9_raspberry_champions: { id: 'beta9_raspberry_champions', name: '챔피언스 라즈베리', nameEn: 'Champions Raspberry', season: 'beta9', shop: true, rarity: 'epic', cost: 2500, desc: '남색과 금빛 우승자 의상을 입은 라즈베리', descEn: 'Raspberry in a navy and gold champion outfit', character: 'raspberry', folder: 'raspberry/skins/champions', file: 'classic-locomotion.glb', version: 1 },
  beta9_salmon_champions: { id: 'beta9_salmon_champions', name: '챔피언스 살몬', nameEn: 'Champions Salmon', season: 'beta9', shop: true, rarity: 'epic', cost: 2500, desc: '금빛 트로피와 낚시찌 장식을 단 살몬', descEn: 'Salmon with a gold trophy and fishing-float ornaments', character: 'salmon', folder: 'salmon/skins/champions', file: 'classic-locomotion.glb', version: 1 },
};

export function seasonSkinModel(character, skinId) {
  const skin = SEASON_SKIN_MODELS[skinId];
  return skin?.character === character ? skin : null;
}
