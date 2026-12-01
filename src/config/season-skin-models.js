export const SEASON_SKIN_MODELS = {
  official1_red_santa: { id: 'official1_red_santa', name: '산타 레드', nameEn: 'Santa Red', season: 'official1', rarity: 'epic', cost: 0, desc: '산타 모자와 겨울 코트를 입은 레드', character: 'red', folder: 'red/skins/christmas-santa', file: 'classic-locomotion.glb', version: 1 },
  official1_green_elf: { id: 'official1_green_elf', name: '크리스마스 엘프 그린', nameEn: 'Christmas Elf Green', season: 'official1', rarity: 'epic', cost: 0, desc: '황금 종과 줄무늬 양말로 꾸민 크리스마스 엘프', character: 'green', folder: 'green/skins/christmas-elf', file: 'classic-locomotion.glb', version: 1 },
};

export function seasonSkinModel(character, skinId) {
  const skin = SEASON_SKIN_MODELS[skinId];
  return skin?.character === character ? skin : null;
}
