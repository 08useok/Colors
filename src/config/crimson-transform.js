// 크림슨 변신 「자아분열」 (정식 테스트판 전용: beta-season.js가 IS_OFFICIAL_TEST일 때만 TRANSFORMS에 넣는다).
// splitShare: 체력 합계에서 아군 측이 가져가는 몫. 나머지는 적군 측이다. 변신해도 합계는 그대로고, 쓰러질 때까지 유지된다.
//  - 적의 공격은 적군 측만, 아군의 공격은 아군 측만 깎는다.
//  - 적군 측이 0이 되면 적의 공격에 무적이 되고, 아군 측이 0이 되면 쓰러진다.
//  - 아군이 없는 모드(골드 러쉬·쇼다운)에는 무적이 없다. 적군 측이 0이 되면 다음 공격부터 아군 측이 깎인다.
export const CRIMSON_TRANSFORM = Object.freeze({
  name: '자아분열', color: '#b3203a', duration: 6, chargeMultiplier: 1.5,
  splitShare: .5,
  avoidDistance: 7, // 변신한 6초 동안 적 봇이 유지하려는 거리(타일)
  summary: '체력의 절반은 아군 측, 나머지 절반은 적군 측이 됨 · 적군 측이 0이 되면 적의 공격에 무적(골드 러쉬·쇼다운은 제외) · 아군의 공격은 아군 측을 깎음',
});
