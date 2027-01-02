// Definitions for the 18-character Season 9 counter cycle: the 17 Beta 8 fighters plus Raspberry,
// built the same way the beta page builds them (attack/ultimate release windups from the motion tables).
import {BETA_CHARACTERS} from '../src/config/beta-characters.js';
import {applyBeta7Balance} from '../src/config/beta7-balance.js';
import {applyBeta8Balance} from '../src/config/beta8-balance.js';
import {applyBeta9Balance} from '../src/config/beta9-balance.js';
import {RASPBERRY_CHARACTER} from '../src/config/raspberry.js';
import {BETA_ATTACK_MOTIONS} from '../src/config/beta-attack-motion.js';
import {MAROON} from '../src/config/maroon.js';
import {BROWN} from '../src/config/brown.js';
import {TAN} from '../src/config/tan.js';
import {HACIENDA} from '../src/config/hacienda.js';
import {BEIGE} from '../src/config/beige.js';
import {CREAM} from '../src/config/cream.js';
import {CLOVER} from '../src/config/clover.js';
import {OLIVE} from '../src/config/olive.js';
import {BETA_ULTIMATE_MOTIONS} from '../src/config/beta-ultimate-motion.js';
export function season9CycleConfig(){
  const config=applyBeta9Balance(applyBeta8Balance(applyBeta7Balance(BETA_CHARACTERS)));
  config.raspberry=structuredClone(RASPBERRY_CHARACTER);
  config.raspberry.attackWindup=BETA_ATTACK_MOTIONS.raspberry?.release??0;
  config.raspberry.ultimate.motionWindup=BETA_ULTIMATE_MOTIONS.raspberry?.release??0;
  config.maroon=structuredClone(MAROON); // 정식 테스트판 마룬(꼬리잡기 옐로 → 마룬 → 아이보리)
  config.brown=structuredClone(BROWN); // 정식 시즌 1-3 브라운(꼬리잡기 아주르 → 브라운 → 라벤더)
  config.tan=structuredClone(TAN); // 정식 시즌 1-3 탄(꼬리잡기 옐로 → 탄 → 마룬)
  config.hacienda=structuredClone(HACIENDA); // 정식 시즌 1-3 하시엔다(꼬리잡기 살몬 → 하시엔다 → 골드)
  config.beige=structuredClone(BEIGE); // 정식 시즌 1-4 베이지(꼬리잡기 브라운 → 베이지 → 라벤더)
  config.cream=structuredClone(CREAM); // 정식 시즌 1-4 크림(꼬리잡기 하시엔다 → 크림 → 골드)
  config.chartreuse.ccPull=true; // 베이지와 함께 CC탄에 끌어당김 추가(샤르트뢰즈 → 라즈베리 239-1, 사용자 승인 2027-01-02)
  config.clover=structuredClone(CLOVER); // 정식 시즌 1-4 클로버(꼬리잡기 크림 → 클로버 → 골드)
  config.olive=structuredClone(OLIVE); // 정식 시즌 1-4 올리브(꼬리잡기 살몬 → 올리브 → 하시엔다)
  return config;
}
