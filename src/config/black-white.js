// Official Season 1 playable prototypes, from specs/characters/{black,white}.md.
export const BLACK_WHITE_CHARACTERS = {
  black: {
    maxHealth:9000, moveSpeedMultiplier:1.2, maxAmmo:3, reloadDuration:1, attackCooldown:.4,
    attackRange:3, attackShape:'rectangle', attackWidth:3, attackDamage:3000,
    description:'그림자를 다루는 근접 암살자. 공격하거나 피해를 받으면 3초 동안 드러납니다.',
    basicAttack:{name:'그림자 주먹',description:'전방 3타일 × 폭 3타일의 직사각형 범위에 3,000 피해를 줍니다. 벽을 통과하지 않습니다.'},
    ultimate:{name:'그림자 잠입',chargeRequired:5,range:9,damage:1200,count:3,interval:.2,
      description:'9타일 안의 가까운 적 뒤로 순간이동하고 1,200 피해를 3회 줍니다. 벽을 통과하지 않습니다.'},
  },
  white: {
    maxHealth:6200, moveSpeedMultiplier:1, maxAmmo:3, reloadDuration:1.4, attackCooldown:.6,
    attackRange:9, bottleSpeed:18, bottleDamage:1400, bottleRadius:1.5,
    bugHealth:600, bugSpeed:8.8, bugDamage:300, bugInterval:.8, bugRange:7, bugDuration:6, bugLimit:6,
    description:'실험병과 흰 벌레로 견제하는 원거리 소환사.',
    basicAttack:{name:'화잇병 투척',description:'9타일 안에 병을 던져 반경 1.5타일에 1,400 피해를 주고 흰 벌레를 소환합니다.'},
    ultimate:{name:'대형 실험병',chargeRequired:6,range:9,damage:2800,radius:3,
      bugHealth:3000,bugDamage:700,bugSpeed:7.2,bugDuration:10,bugInterval:1,
      description:'큰 병을 던져 반경 3타일에 2,800 피해를 주고 10초간 큰 벌레를 소환합니다.'},
  },
};
