import { createLearnedPilot, createUltimateJudge, learnedUltimateIds } from "./combat/learned-bot.js?v=3";
import { AI_DUEL_STAGES, aiDuelOpen, aiDuelRewardText, clearAiDuelStage, freeDuel, markAiBeaten, rollStarGadget, STAR_GADGET_CHANCE } from "./official/ai-duel.js?v=12";
import { aiDuelTips } from "./config/ai-duel-tips.js?v=10";
import { AI_DUEL_MAPS, aiDuelMap, duelTerrain } from "./config/ai-duel-maps.js?v=2";
import { createCrystalTelegraphEffects } from './visuals/crystal-telegraph.js';
import { BETA8_QUEST_GOALS, BETA8_QUEST_REWARDS, questClaims, claimQuestReward, questStats, questPoints, addQuestStats } from './config/beta8-quests.js';
import { createBetaRecords } from './beta-records.js?v=8';
import { BETA_ULTIMATE_MOTIONS } from './config/beta-ultimate-motion.js';
import { initBetaAccount } from "./beta-account.js?v=2";
import { createSkinEffects } from "./visuals/skin-effects.js?v=1";
import { skinEffectProfile } from "./config/skin-effects.js?v=1";
import { createSalmonMotion } from "./visuals/salmon-motion.js?v=1";
import { createSalmonVisuals } from "./visuals/salmon-combat.js?v=1";
import { createRaspberryVisuals } from "./visuals/raspberry-vines.js?v=1";
import { RASPBERRY_CHARACTER } from "./config/raspberry.js?v=10";
import { BETA_ATTACK_MOTIONS } from "./config/beta-attack-motion.js";
import { RIG_ATTACK_PROFILES as LEGACY_ATTACK_PROFILES, applyRigAttackPose as applyLegacyAttackPose, restoreRigAttackPose as restoreLegacyAttackPose } from "./visuals/rig-attack-motion.js?v=2";
import { BETA_ATTACK_PROFILES, applyBetaAttackPose, restoreBetaAttackPose } from "./visuals/beta-attack-motion.js?v=1";
import { crystalWalkInPlace } from "./visuals/crystal-motion.js?v=1";
import { betaShowdownProfile, safeShowdownSpawn } from "./config/beta-showdown.js?v=1";
import { createSalmonPreview } from "./visuals/salmon-preview.js?v=9";
import { createModelLoadingScreen } from "./visuals/model-loading.js?v=3";
import { createRespawnShields, RESPAWN_PROTECTION_SECONDS } from "./visuals/respawn-shield.js?v=1";
import { createChampionsLobby } from "./visuals/beta9-champions.js?v=1";
import { createChristmasLobby } from "./visuals/christmas-lobby.js?v=4";
import { SEASON_1_1_1, SEASON_1_2, SEASON_1_3, SEASON_1_4, season111Active, season12Active, season13Active, season14Active, themeSegment, themeNow } from "./official/season-theme.js?v=10";
import { createChampionRingLobby } from "./visuals/champion-ring-lobby.js?v=1";
import { themeChampionRingArena, addChampionRingDecor } from "./visuals/champion-ring-arenas.js?v=3";
import { themeFactoryArena, addFactoryDecor } from "./visuals/factory-arenas.js?v=2";
import { createFactoryLobby } from "./visuals/factory-lobby.js?v=1";
import { SPRING_COLORS, themeSpringArena, addSpringDecor, dressSpringMap } from "./visuals/spring-arenas.js?v=2";
import { createSpringLobby } from "./visuals/spring-lobby.js?v=2";
import { BETA8_LOBBY_ROOMS, beta8LobbyRoomAt, createBeta8LobbyRooms } from "./visuals/beta8-lobby-rooms.js?v=1";
import { KNOCKOUT_RULES, createKnockoutMatch, advanceKnockout } from "./config/knockout.js?v=3";
import { DUO_ARENA, DUO_BORDER, DUO_MAPS, DUO_RULES, DUO_SPAWNS, duoSafeArea } from "./config/duo-ring.js?v=1";
import { TEAM_ARENA, TEAM_ARENA_RESERVED, BETA9_GEM_RULES, teamArenaMap, knockoutSafeArea } from "./config/beta9-team-arena.js?v=1";
import { attackGuide, ultimateGuide } from "./config/aim-guides.js?v=10";
import { createAimGuide } from "./visuals/aim-guide.js?v=1";
import { eventMap, insideMapRect, mapBlocked, mapSightBlocked, navigateEventMap, bounceMapBall } from "./config/event-maps.js?v=6";
import { canyonKnockoutMap } from './config/beta-canyon-map.js?v=1';
import { drawnEventMap } from './config/drawn-event-maps.js?v=5';
import * as THREE from "three";
const modelLoading = createModelLoadingScreen(new THREE.LoadingManager());
const respawnShields = createRespawnShields();

function grantBetaRespawnProtection(owner, mesh) {
  owner.invulnerableUntil = Math.max(owner.invulnerableUntil ?? 0, clock.elapsedTime + RESPAWN_PROTECTION_SECONDS);
  const boss = mesh.userData.kind === "alphaBoss";
  respawnShields.show(mesh, owner.invulnerableUntil, boss ? { radius: 5, height: 4 } : undefined);
}
import { AXES, resetAxe, upgradeAxe, chopTree, CHOP_WOOD_COVER, chopWoodDestination } from "./config/beta-chop-wood.js?v=2";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { FBXLoader } from "three/addons/loaders/FBXLoader.js";
import { clone as skeletonClone } from "three/addons/utils/SkeletonUtils.js";
import { BETA_CHARACTERS as BASE_BETA_CHARACTERS, BETA5_BALANCE_OVERRIDES } from "./config/beta-characters.js?v=0.5.27";
import { applyBeta6Balance } from "./config/beta6-balance.js?v=3";
import { applyBeta7Balance } from "./config/beta7-balance.js?v=20";
import { applyBeta8Balance } from "./config/beta8-balance.js?v=10";
import { applyBeta9Balance, applyOfficialBalance, applyOfficial12Balance, applyOfficial13Balance } from "./config/beta9-balance.js?v=69";
import { SALMON_THROW } from "./config/salmon-animation.js";
import { BETA9_PATCH_NOTES } from "./config/beta9-patch-notes.js?v=242";
import { createBeta6Combat } from "./combat/beta6-combat.js?v=125";
import { createBetaTransform } from "./beta-transform.js?v=7";
import { createGadgetUi } from "./gadget-ui.js?v=2";
import { GADGETS } from "./config/gadgets.js?v=20261223";
import { activeRotation, modeOpen, MODE_NAMES } from "./config/mode-rotation.js?v=1";
import { normalizeOfficial, migrateOfficialPassSkins, powerOf, powerMultiplier, POWER_MAX, GADGET_POWER, TRANSFORM_POWER, STAR_REWARD_TIERS, STAR_EXTRA_JUMPS, gadgetOwned, gadgetEarly, gadgetReleased, blackWhiteAcquired, newCharacterReleased, buyShopSkin } from "./official/progression.js?v=35";
import { createOfficialUi } from "./official/official-ui.js?v=42";
import { DUO_SEGMENT, duoOpeningActive } from "./official/duo-opening.js?v=1";
import { MAIN_CHAMPIONS_CROWN, grantMainChampionsCrown } from "./official/champions-carryover.js?v=1";
import { carryMainAccount, lastMainAccount } from "./official/main-carryover.js?v=2";
import { loadProfile, saveProfile, cleanNickname, NICKNAME_MAX } from "./official/player-profile.js?v=1";
import { plazaArenaMap } from "./official/plaza-maps.js?v=1";
import { createLobbyPlay } from "./official/lobby-play.js?v=26";
import { createRankedSession, packFighter, packStation, packLuck, applyLuck, acceptGuestWallBreak, targetAtPoint, TARGETED_ULTIMATES } from "./official/ranked-net.js?v=11";
import { HOT_ZONE_RULES, createHotZone, tickHotZone, hotZoneTimeResult, hotZoneGoal, hotZoneNames } from "./config/hot-zone.js?v=4";
import { createTransformModels } from "./visuals/transform-models.js?v=14";
import { TRANSFORMS, TRANSFORM_STATS } from "./config/transforms.js";
import { CRIMSON_TRANSFORM } from "./config/crimson-transform.js?v=4";
import { SKINS, getSkinsForSeason, migrateSkinId } from "./config/skins.js?v=0.8.4";
import { CLASSIC_LOCOMOTION } from './config/classic-locomotion.js?v=3';
import { SEASON_SKIN_MODELS, seasonSkinModel, seasonSkinReleased } from './config/season-skin-models.js?v=12';
import { BLACK_WHITE_CHARACTERS } from './config/black-white.js?v=1';
import { MAROON, MAROON_MODEL } from './config/maroon.js?v=7';
import { BROWN, BROWN_MODEL } from './config/brown.js?v=7';
import { createBrownGear, createBrownVisuals } from './visuals/brown-visuals.js?v=1';
import { TAN, TAN_GUNS, TAN_MODEL } from './config/tan.js?v=6';
import { createTanBullet, createTanPracticeVisuals } from './visuals/tan-visuals.js?v=3';
import { attachTanGuns, loadTanGuns } from './visuals/tan-guns.js?v=11';
import { HACIENDA, HACIENDA_MODEL } from './config/hacienda.js?v=8';
import { BEIGE, BEIGE_MODEL } from './config/beige.js?v=5';
import { CREAM, CREAM_MODEL } from './config/cream.js?v=8';
import { CLOVER } from './config/clover.js?v=2';
import { OLIVE } from './config/olive.js?v=3';
import { cloverOliveProjectile, createCloverOliveVisuals } from './visuals/clover-olive-visuals.js?v=3';
import { beigeCreamProjectile, createBeigeCreamVisuals } from './visuals/beige-cream-visuals.js?v=3';
import { createHaciendaVisuals, createHexAim, updateHexAim } from './visuals/hacienda-visuals.js?v=4';
import { createFactoryBullet, createFactorySkinEffects } from './visuals/factory-skin-effects.js?v=1';
import { createBlackWhiteVisuals, createWhiteBottle } from './visuals/black-white-visuals.js?v=1';
import { createSeasonSkinMotion, prepareSeasonSkin } from './visuals/season-skin-motion.js?v=7';
import { LANGS } from "./LANGS/langs.js?v=1.5.141";
import { addEnglishSource, isEnglish, setLanguage } from "./official/english.js?v=18";
import { createHighPolyCrown, fitCrownToHead, getCrownVariant } from "./visuals/crown.js";
import { createYellowCircuitDeviceMesh, createYellowCircuitWireMesh, updateYellowCircuitDeviceMesh } from "./visuals/yellow-circuit.js?v=1";

import { applyBetaObeliskModel } from "./visuals/beta-obelisk.js?v=12";
import { applyBetaWallModel } from "./visuals/beta-wall.js?v=14";

import { createBetaStairs } from "./visuals/beta-stairs.js?v=12";
import { lightFbxLoader, modelUrl, setLightModels } from "./visuals/model-quality.js?v=10";
import { createModelCache, createModelLoader } from "./visuals/model-cache.js?v=1";
import { createTouchControls } from "./touch-controls.js?v=1";
import { BETA_LOBBY_FLOORS, BETA_LOBBY_STAIRS, lobbyStairAt, lobbyFloorHeight, betaLobbyWallSegments, canStandInBetaLobby } from "./config/beta-lobby-layout.js?v=1";

const canvas = document.getElementById("beta-canvas");
let azureWaveState = null;
const betaSearchParams = new URLSearchParams(location.search);
// official.html runs this same code as Official Season 1 with its own saves; Season 1 features
// switch on with IS_OFFICIAL_SEASON. It always uses the current (beta8) code path.
const IS_OFFICIAL_SEASON = document.documentElement.dataset.officialSeason === "1";
const IS_OFFICIAL_TEST = IS_OFFICIAL_SEASON && document.documentElement.hasAttribute("data-official-test");
// Season segment themes (official/season-theme.js): 정식 시즌 1-1-1 Christmas Eve, 정식 시즌 1-2 Maroon's launch.
// Dated on the test page (preview with ?xmasDate=), off on the public page until each is switched on.
const OFFICIAL_THEME_NOW = themeNow({ test: IS_OFFICIAL_TEST, search: location.search });
const OFFICIAL_THEME_1_1_1 = IS_OFFICIAL_SEASON && season111Active(OFFICIAL_THEME_NOW, { test: IS_OFFICIAL_TEST });
const OFFICIAL_THEME_1_2 = IS_OFFICIAL_SEASON && season12Active(OFFICIAL_THEME_NOW, { test: IS_OFFICIAL_TEST });
const OFFICIAL_THEME_1_3 = IS_OFFICIAL_SEASON && season13Active(OFFICIAL_THEME_NOW);
const OFFICIAL_THEME_1_4 = IS_OFFICIAL_SEASON && season14Active(OFFICIAL_THEME_NOW);
// 1-3 has its own lobby, Knockout, Showdown, Soccer Kick and Gold Rush tracks; the other modes keep the 1-2 tracks.
// 1-4 has its own lobby, Gem Grab, Hot Zone, Knockout and Chop Wood tracks; the other modes keep the 1-3 tracks.
const OFFICIAL_FACTORY_MUSIC = OFFICIAL_THEME_1_3 || OFFICIAL_THEME_1_4;
const OFFICIAL_RING_MUSIC = OFFICIAL_THEME_1_2 || OFFICIAL_FACTORY_MUSIC;
// Maroon (정식 시즌 1-2): always on the test page; on the public page from its release (2026-12-29 00:00 KST, checked at load).
const OFFICIAL_1_2_BALANCE_ACTIVE = IS_OFFICIAL_SEASON && (IS_OFFICIAL_TEST || Date.now() >= SEASON_1_2.start);
// 정식 시즌 1-3 balance (Pink): on the test page now, on the public page from 2027-01-31 00:00 KST (checked at load).
const OFFICIAL_1_3_BALANCE_ACTIVE = IS_OFFICIAL_SEASON && (IS_OFFICIAL_TEST || Date.now() >= SEASON_1_3.start);
const MAROON_AVAILABLE = IS_OFFICIAL_SEASON && (IS_OFFICIAL_TEST || newCharacterReleased("maroon"));
// Brown (정식 시즌 1-3): always on the test page; on the public page from its release (2027-02-02 00:00 KST, checked at load).
const BROWN_AVAILABLE = IS_OFFICIAL_SEASON && (IS_OFFICIAL_TEST || newCharacterReleased("brown"));
// Ranked shares one server between the test page and the public page, so a character the public page does not have yet
// cannot be picked there. A local server (localhost) has no public players, so it is allowed for testing.
const rankedLocked = id => !newCharacterReleased(id) && !["localhost", "127.0.0.1"].includes(location.hostname);
// Tan (정식 시즌 1-3): same rule as Brown, from 2027-02-23 00:00 KST.
const TAN_AVAILABLE = IS_OFFICIAL_SEASON && (IS_OFFICIAL_TEST || newCharacterReleased("tan"));
// Hacienda (정식 시즌 1-3): same rule as Tan, from 2027-02-23 00:00 KST.
const HACIENDA_AVAILABLE = IS_OFFICIAL_SEASON && (IS_OFFICIAL_TEST || newCharacterReleased("hacienda"));
// Beige and Cream (정식 시즌 1-4): same rule as Hacienda, both from 2027-03-16 00:00 KST.
const BEIGE_CREAM_AVAILABLE = IS_OFFICIAL_SEASON && (IS_OFFICIAL_TEST || newCharacterReleased("beige"));
// Clover and Olive (정식 시즌 1-4): same rule as Hacienda, both from 2027-04-06 00:00 KST.
const CLOVER_OLIVE_AVAILABLE = IS_OFFICIAL_SEASON && (IS_OFFICIAL_TEST || newCharacterReleased("clover"));
const CLOVER_OLIVE_MODELS = CLOVER_OLIVE_AVAILABLE ? { clover: 'clover/normal/model-motions.glb', olive: 'olive/normal/model-motions.glb' } : {};
// 크림슨 변신 「자아분열」: 정식 테스트판에서만 쓴다.
if (IS_OFFICIAL_TEST) TRANSFORMS.crimson = CRIMSON_TRANSFORM;
const ENGINE_PRACTICE_CHARACTERS = new Set(["black", "white", ...(MAROON_AVAILABLE ? ["maroon"] : []), ...(BROWN_AVAILABLE ? ["brown"] : []), ...(TAN_AVAILABLE ? ["tan"] : []), ...(HACIENDA_AVAILABLE ? ["hacienda"] : []), ...(BEIGE_CREAM_AVAILABLE ? ["beige", "cream"] : []), ...(CLOVER_OLIVE_AVAILABLE ? ["clover", "olive"] : [])]);
const requestedBetaSeason = IS_OFFICIAL_SEASON ? "beta8" : betaSearchParams.get("test");
const BETA_SEASON_ID = ["beta5", "beta6", "beta7", "beta8"].includes(requestedBetaSeason) ? requestedBetaSeason : "beta8";
const HAS_BETA6_CONTENT = ["beta6", "beta7", "beta8"].includes(BETA_SEASON_ID);
const seasonCharacters = ["beta7", "beta8"].includes(BETA_SEASON_ID) ? applyBeta7Balance(BASE_BETA_CHARACTERS) : HAS_BETA6_CONTENT ? applyBeta6Balance(BASE_BETA_CHARACTERS) : structuredClone(BASE_BETA_CHARACTERS);
const BETA_CHARACTERS = BETA_SEASON_ID === "beta8" ? applyBeta8Balance(seasonCharacters) : seasonCharacters;
const RIG_ATTACK_PROFILES = BETA_SEASON_ID === "beta8" ? BETA_ATTACK_PROFILES : LEGACY_ATTACK_PROFILES;
const applyRigAttackPose = (...args) => BETA_SEASON_ID === "beta8" ? applyBetaAttackPose(...args) : applyLegacyAttackPose(...args);
const restoreRigAttackPose = saved => BETA_SEASON_ID === "beta8" ? restoreBetaAttackPose(saved) : restoreLegacyAttackPose(saved);
if (BETA_SEASON_ID === "beta8") {
  // Season 9 Champions newcomer. Kept out of applyBeta8Balance so main and the 17-character cycle stay unchanged.
  BETA_CHARACTERS.raspberry = structuredClone(RASPBERRY_CHARACTER);
  BETA_CHARACTERS.raspberry.attackWindup = BETA_ATTACK_MOTIONS.raspberry?.release ?? 0;
  BETA_CHARACTERS.raspberry.ultimate.motionWindup = BETA_ULTIMATE_MOTIONS.raspberry?.release ?? 0;
  BETA_CHARACTERS.orange.orangeUltimateEnabled = true;
  BETA_CHARACTERS.purple.purpleUltimateEnabled = true;
  // Season 9 emergency 3v3 balance (beta only; main Season 8 is unchanged).
  applyBeta9Balance(BETA_CHARACTERS);
  Object.assign(BETA_CHARACTERS, structuredClone(BLACK_WHITE_CHARACTERS));
  if (IS_OFFICIAL_SEASON) applyOfficialBalance(BETA_CHARACTERS);
  if (MAROON_AVAILABLE) BETA_CHARACTERS.maroon = structuredClone(MAROON);
  // 정식 시즌 1-2 balance: on the test page now, on the public page from 12.29 00:00 KST (reload picks it up).
  if (OFFICIAL_1_2_BALANCE_ACTIVE) applyOfficial12Balance(BETA_CHARACTERS);
  if (OFFICIAL_1_3_BALANCE_ACTIVE) applyOfficial13Balance(BETA_CHARACTERS);
  // Brown's numbers are final as written (the 1-2 charge and ultimate changes do not apply to him).
  if (BROWN_AVAILABLE) BETA_CHARACTERS.brown = structuredClone(BROWN);
  if (TAN_AVAILABLE) BETA_CHARACTERS.tan = structuredClone(TAN);
  if (HACIENDA_AVAILABLE) BETA_CHARACTERS.hacienda = structuredClone(HACIENDA);
  if (CLOVER_OLIVE_AVAILABLE) { BETA_CHARACTERS.clover = structuredClone(CLOVER); BETA_CHARACTERS.olive = structuredClone(OLIVE); }
  if (BEIGE_CREAM_AVAILABLE) { BETA_CHARACTERS.beige = structuredClone(BEIGE); BETA_CHARACTERS.cream = structuredClone(CREAM); BETA_CHARACTERS.chartreuse.ccPull = true; /* CC탄에 끌어당김 추가 */ }
  // 그린·골드 봇의 움직임 변경은 크림 상성에 맞춘 것이라 크림과 함께 공개한다. 그 전까지 공개판 봇은 그대로다.
  else { delete BETA_CHARACTERS.green.pursuesWhileLowHealth; delete BETA_CHARACTERS.gold.botAimWindupLeadFactor; }
}
// Salmon's throw clip releases at 0.36 s; play it faster when the balance shortens throwWindup so the bobber leaves the hand on time.
const attackMotionTimeScale = id => id === "salmon" ? SALMON_THROW.release / (BETA_CHARACTERS.salmon?.throwWindup || SALMON_THROW.release) : 1;
// 시즌별 로비 음악. 기본 베타(시즌 9 챔피언스)는 The Final Ascent를 쓴다. 지난 시즌 곡은 assets/unused/에 보관한다.
const GAME_SETTINGS_KEY = "colorsOfficialSettings";
// lightModels: 가벼운 모델(assets/3d-lite)을 쓴다. mobile은 여기에 눈 입자·계단 현상 보정을 줄이고 화면 조작을 켠다.
const GRAPHICS_QUALITY = {
  mobile: { pixelRatioScale: 1, maxPixelRatio: 1.5, shadowSize: 0, lightModels: true, antialias: false, snowDensity: .35 },
  low: { pixelRatioScale: .75, maxPixelRatio: 1, shadowSize: 0, lightModels: true },
  medium: { pixelRatioScale: 1, maxPixelRatio: 1.5, shadowSize: 1024 },
  high: { pixelRatioScale: 1, maxPixelRatio: 2, shadowSize: 2048 },
};

// 손가락으로 조작하는 기기. 설정을 저장한 적이 없으면 모바일 품질로 시작한다.
const TOUCH_DEVICE = matchMedia("(hover: none) and (pointer: coarse)").matches;

function loadGameSettings() {
  let saved;
  try {
    saved = JSON.parse(localStorage.getItem(GAME_SETTINGS_KEY));
  } catch {
    // Unavailable storage or an invalid save falls back to the defaults.
  }
  const volume = value => Number.isFinite(value) ? Math.round(THREE.MathUtils.clamp(value, 0, 100)) : 100;
  return {
    music: volume(saved?.music),
    effects: volume(saved?.effects),
    quality: typeof saved?.quality === "string" && Object.hasOwn(GRAPHICS_QUALITY, saved.quality) ? saved.quality : TOUCH_DEVICE ? "mobile" : "high",
  };
}

const gameSettings = loadGameSettings();
setLightModels(GRAPHICS_QUALITY[gameSettings.quality].lightModels);

function saveGameSettings() {
  try {
    localStorage.setItem(GAME_SETTINGS_KEY, JSON.stringify(gameSettings));
  } catch {
    // The controls still work for this session if storage is unavailable.
  }
}
const BETA_SEASON_BGM = {
  beta5: "./assets/unused/beta5-clockwork-midway.mp3?v=1",
  beta6: "./assets/unused/beta6-high-noon-tide.mp3?v=1",
  beta7: "./assets/unused/beta7-beneath-sun-bleached-stone.mp3?v=1",
  beta8: "./assets/beta9-the-final-ascent.mp3?v=1",
};
const betaSeasonBgm = new Audio(
  OFFICIAL_THEME_1_4
    ? "./assets/official-sunlight-on-the-stalls.mp3?v=1"
    : OFFICIAL_FACTORY_MUSIC
    ? "./assets/official-gearbox-carnival.mp3?v=1"
    : OFFICIAL_RING_MUSIC
    ? "./assets/official-under-the-ring-lights.mp3?v=1"
    : (BETA_SEASON_BGM[BETA_SEASON_ID] ?? BETA_SEASON_BGM.beta6)
);
betaSeasonBgm.loop = true;
betaSeasonBgm.preload = "auto";
// 모든 이벤트에 전용곡이 있어 평소엔 쓰이지 않는 예비 전투 음악.
const betaBattleBgm = BETA_SEASON_ID === "beta8" ? new Audio(BETA_SEASON_BGM.beta6) : null;
if (betaBattleBgm) { betaBattleBgm.loop = true; betaBattleBgm.preload = "metadata"; }
const beta8MatchBgm = BETA_SEASON_ID === "beta8" ? Object.fromEntries(Object.entries({
  // 시즌 9 신곡
  knockout: OFFICIAL_THEME_1_4 ? "official-petals-under-steel" : OFFICIAL_FACTORY_MUSIC ? "official-iron-pendulum" : OFFICIAL_RING_MUSIC ? "official-iron-stance" : "beta9-one-round-remains",
  soccer: "beta9-the-final-kick",
  gemGrab: "beta9-gilded-apex",
  chopWood: "beta9-victory-at-timber-peak",
  // 이번 시즌에도 이어지는 이벤트는 시즌 8 곡을 다시 재생한다.
  showdown: OFFICIAL_FACTORY_MUSIC ? "official-iron-pendulum" : "beta8-graveyard-gambit",
  goldRush: "beta8-vault-of-the-greedy-phantom",
  training: "beta8-violet-courtyard-study",
  // 정식 시즌 1 핫 존
  hotZone: OFFICIAL_THEME_1_4 ? "official-bazaar-sprint" : "official-the-december-offensive",
  // 정식 시즌 1 찹 우드 (베타는 위의 chopWood 곡 그대로)
  officialChopWood: OFFICIAL_THEME_1_4 ? "official-petals-under-steel" : "official-timber-and-tinsel",
  officialGemGrab: OFFICIAL_THEME_1_4 ? "official-bazaar-sprint" : OFFICIAL_RING_MUSIC ? "official-center-court-rush" : "official-victory-under-snowfall",
  officialSoccer: OFFICIAL_FACTORY_MUSIC ? "official-anvil-brass-blitz" : "official-championship-sleigh-ride",
  ...(OFFICIAL_RING_MUSIC ? { ringTempo: "official-ring-tempo" } : {}),
  // 정식 시즌 1-3 골드 러쉬: 베타 시즌 2(골드 러쉬 테마) 로비 곡
  ...(OFFICIAL_FACTORY_MUSIC ? { factoryGoldRush: "unused/beta2-lobby-bgm" } : {}),
}).map(([mode, name]) => {
  const track = new Audio(`./assets/${name}.mp3?v=1`);
  track.loop = true;
  track.preload = "metadata";
  return [mode, track];
})) : {};
let betaSeasonMusicStarted = false;
// The lobby start point is inside the training ground. Its music starts only when the player goes there on purpose
// (a training button, or walking out and back in), so arriving in the lobby plays the lobby track.
let trainingMusicOn = false;
// 젬 그랩 경기 동안만 흐르는 전용 음악. 경기가 끝나면 로비 음악으로 돌아간다.
const gemGrabBgm = new Audio("./assets/unused/beta7-before-the-vault-closes.mp3?v=1");
gemGrabBgm.loop = true;
gemGrabBgm.preload = "auto";
let activeBetaBgm = betaSeasonBgm;
const betaMusicTracks = [betaSeasonBgm, betaBattleBgm, gemGrabBgm, ...Object.values(beta8MatchBgm)].filter(Boolean);

// 효과음은 파일 없이 오실레이터로 합성한다 (메인 게임과 같은 방식).
// 브라우저 정책상 첫 클릭·키 입력에서 unlock()으로 켠다.
const betaSfx = {
  ctx: null,
  output: null,
  unlock() {
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      this.ctx = new AudioContextClass();
      this.output = this.ctx.createGain();
      this.output.gain.value = gameSettings.effects / 100;
      this.output.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
  },
  recipes: {
    // 사커 킥
    soccerKick: [
      { wave: "sine", from: 190, to: 70, duration: 0.11, peak: 0.3 },
      { wave: "triangle", from: 1000, to: 450, duration: 0.045, peak: 0.12 },
    ],
    soccerPost: [
      { wave: "sine", from: 1300, to: 950, duration: 0.2, peak: 0.2 },
      { wave: "triangle", from: 2600, to: 1900, duration: 0.12, peak: 0.08 },
    ],
    soccerWhistle: [
      { wave: "sine", from: 2100, to: 2250, duration: 0.22, peak: 0.16 },
      { wave: "sine", from: 2100, to: 2250, duration: 0.3, peak: 0.16, delay: 0.28 },
    ],
    soccerGoal: [
      { wave: "triangle", from: 440, to: 660, duration: 0.12, peak: 0.22 },
      { wave: "triangle", from: 660, to: 880, duration: 0.14, peak: 0.22, delay: 0.1 },
      { wave: "triangle", from: 880, to: 1100, duration: 0.22, peak: 0.2, delay: 0.22 },
      { wave: "sawtooth", from: 220, to: 330, duration: 0.35, peak: 0.1 },
    ],
    soccerConceded: [
      { wave: "triangle", from: 330, to: 220, duration: 0.2, peak: 0.2 },
      { wave: "triangle", from: 220, to: 140, duration: 0.28, peak: 0.18, delay: 0.16 },
    ],
    // 젬 그랩
    gemPickup: [
      { wave: "sine", from: 1200, to: 1800, duration: 0.08, peak: 0.2 },
      { wave: "sine", from: 1600, to: 2400, duration: 0.1, peak: 0.15, delay: 0.06 },
    ],
    gemDrop: [
      { wave: "triangle", from: 900, to: 300, duration: 0.2, peak: 0.2 },
      { wave: "triangle", from: 700, to: 250, duration: 0.18, peak: 0.16, delay: 0.05 },
      { wave: "triangle", from: 500, to: 200, duration: 0.16, peak: 0.12, delay: 0.1 },
    ],
    gemEscapeStart: [
      { wave: "square", from: 330, to: 495, duration: 0.16, peak: 0.2 },
      { wave: "square", from: 495, to: 660, duration: 0.2, peak: 0.2, delay: 0.14 },
    ],
    gemEscapeThreat: [
      { wave: "sawtooth", from: 300, to: 200, duration: 0.18, peak: 0.22 },
      { wave: "sawtooth", from: 300, to: 200, duration: 0.18, peak: 0.22, delay: 0.22 },
    ],
    // 공통 결과
    win: [
      { wave: "triangle", from: 440, to: 660, duration: 0.12, peak: 0.22 },
      { wave: "triangle", from: 660, to: 880, duration: 0.15, peak: 0.22, delay: 0.1 },
      { wave: "triangle", from: 880, to: 1100, duration: 0.18, peak: 0.2, delay: 0.25 },
    ],
    lose: [
      { wave: "triangle", from: 440, to: 220, duration: 0.3, peak: 0.2 },
      { wave: "triangle", from: 220, to: 110, duration: 0.35, peak: 0.18, delay: 0.2 },
    ],
  },
  play(type) {
    const ctx = this.ctx;
    const recipe = this.recipes[type];
    if (!ctx || ctx.state !== "running" || !recipe) return;
    const now = ctx.currentTime;
    for (const { wave = "triangle", from, to, duration, peak, attack = 0.005, delay = 0 } of recipe) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const startAt = now + delay;
      osc.type = wave;
      osc.frequency.setValueAtTime(from, startAt);
      if (to !== from) osc.frequency.exponentialRampToValueAtTime(Math.max(20, to), startAt + duration);
      gain.gain.setValueAtTime(0.001, startAt);
      gain.gain.exponentialRampToValueAtTime(peak, startAt + attack);
      gain.gain.exponentialRampToValueAtTime(0.001, startAt + duration);
      osc.connect(gain);
      gain.connect(this.output);
      osc.start(startAt);
      osc.stop(startAt + duration + 0.02);
    }
  },
};

function applyAudioSettings() {
  for (const track of betaMusicTracks) track.volume = .45 * gameSettings.music / 100;
  betaSfx.output?.gain.setValueAtTime(gameSettings.effects / 100, betaSfx.ctx.currentTime);
}
applyAudioSettings();

// track이 null이면 로비 음악으로 되돌린다.
function setBetaMatchMusic(track) {
  const next = track ?? betaSeasonBgm;
  if (next === activeBetaBgm) return;
  activeBetaBgm.pause();
  activeBetaBgm.currentTime = 0;
  activeBetaBgm = next;
  if (betaSeasonMusicStarted && !document.hidden) activeBetaBgm.play().catch(() => {});
}

function startBetaSeasonMusic() {
  betaSeasonMusicStarted = true;
  betaSfx.unlock();
  activeBetaBgm.play().catch(() => {});
  window.removeEventListener("pointerdown", startBetaSeasonMusic, true);
  window.removeEventListener("keydown", startBetaSeasonMusic, true);
}

window.addEventListener("pointerdown", startBetaSeasonMusic, { once: true, capture: true });
window.addEventListener("keydown", startBetaSeasonMusic, { once: true, capture: true });
document.addEventListener("visibilitychange", () => {
  if (document.hidden) activeBetaBgm.pause();
  else if (betaSeasonMusicStarted) activeBetaBgm.play().catch(() => {});
});
const galeStrikeTexture = new THREE.TextureLoader().load("./assets/vfx/gale-strike.png");
galeStrikeTexture.colorSpace = THREE.SRGBColorSpace;
// 원본 PNG의 실제 바람은 Y=416~471px에만 있다. 투명 여백을 제외하고 바람 부분만 확대한다.
galeStrikeTexture.repeat.set(1, 55 / 887);
galeStrikeTexture.offset.set(0, 416 / 887);
galeStrikeTexture.needsUpdate = true;
const locationName = document.getElementById("location-name");
const bossHealthHud = document.getElementById("beta-boss-health");
const bossHealthText = document.getElementById("beta-boss-health-text");
const bossHealthMeter = document.getElementById("beta-boss-health-meter");
const bossHealthFill = document.getElementById("beta-boss-health-fill");
const creditValue = document.getElementById("credit-value");
const modal = document.getElementById("beta-modal");
const modalTitle = document.getElementById("modal-title");
const modalContent = document.getElementById("modal-content");
const toast = document.getElementById("beta-toast");
const crimsonControls = document.getElementById("crimson-controls");
const crimsonAttackButton = document.getElementById("crimson-attack-btn");
const attackComboState = document.getElementById("attack-combo-state");
const attackTitle = crimsonAttackButton.querySelector("strong");
const attackHint = crimsonAttackButton.querySelector("small");
const ultimateButton = document.getElementById("ultimate-btn");
const betaThumbdownEmoteButton = document.getElementById("beta-emote-thumbdown-btn");
const betaPinButton = document.getElementById("beta-pin-btn");
const betaSprayButton = document.getElementById("beta-spray-btn");
const seaPropIconEl = document.getElementById("sea-prop-icon");
const seaPropBannerEl = document.getElementById("sea-prop-banner");
const seaPropBackgroundEl = document.querySelector(".beta-modal-card");
const aimModeButton = document.getElementById("aim-mode-btn");
const ultimateState = document.getElementById("ultimate-state");
const goldRushToggle = document.getElementById("gold-rush-toggle");
const gemGrabToggle = document.getElementById("gem-grab-toggle");
const showdownPlusToggle = document.getElementById("showdown-plus-toggle");
const showdownToggle = document.getElementById("showdown-toggle");
const soccerToggle = document.getElementById("soccer-toggle");
const chopWoodOpen = document.getElementById("chop-wood-open");
const chopWoodHud = document.getElementById("chop-wood-hud");
const chopWoodClose = document.getElementById("chop-wood-close");
const goldRushHud = document.getElementById("gold-rush-hud");
const goldCountEl = document.getElementById("gold-count");
const goldRushPlayerPanel = document.getElementById("gold-rush-player-panel");
const goldRushHealthEl = document.getElementById("gold-rush-health");
const goldRushHealthFill = document.getElementById("gold-rush-health-fill");
const goldRushHealthValue = document.getElementById("gold-rush-health-value");
const goldRushReloadState = document.getElementById("gold-rush-reload-state");
const goldRushReloadBar = document.getElementById("gold-rush-reload-bar");
const goldRushAmmoFan = document.getElementById("gold-rush-ammo-fan");
const goldRushTimerEl = document.getElementById("gold-rush-timer");
const goldRushStatusEl = document.getElementById("gold-rush-status");
const goldRushRivalsEl = document.getElementById("gold-rush-rivals");
const respawnOverlay = document.getElementById("respawn-overlay");
const respawnCountdownEl = document.getElementById("respawn-countdown");
const dailyRewardReveal = document.getElementById("daily-reward-reveal");
const dailyRewardGrade = document.getElementById("daily-reward-grade");
const dailyRewardStar = document.getElementById("daily-reward-star");
const dailyRewardAttempts = document.getElementById("daily-reward-attempts");
const dailyRewardMessage = document.getElementById("daily-reward-message");
const dailyRewardReturn = document.getElementById("daily-reward-return");
const dailyRewardUpgradeAll = document.getElementById("daily-reward-upgrade-all");
const dailyRewardFx = document.getElementById("daily-reward-fx");
const dailyRewardHelp = document.getElementById("daily-reward-help");
const dailyRewardOdds = document.getElementById("daily-reward-odds");
const dailyRewardOddsClose = document.getElementById("daily-reward-odds-close");
const dailyRewardUpgradeOddsBody = document.getElementById("daily-reward-upgrade-odds-body");
const dailyRewardJumpOddsBody = document.getElementById("daily-reward-jump-odds-body");
const IS_BETA5_TEST = BETA_SEASON_ID === "beta5";
const IS_BETA6_TEST = BETA_SEASON_ID === "beta6";
const IS_BETA7_TEST = BETA_SEASON_ID === "beta7";
const IS_BETA8_TEST = BETA_SEASON_ID === "beta8";
// Season 9 Champions dresses the Season 8 beta: visuals change, combat rules and modes stay Season 8.
const IS_CHAMPIONS_THEME = IS_BETA8_TEST;
const showdownProfile = betaShowdownProfile(IS_BETA8_TEST);
let knockoutMatch = null;
// AI 대결(테스트판): 스스로 배운 봇과 맵 4종에서 1대1. 녹아웃 규칙을 쓰고 트로피·퀘스트·기록은 바뀌지 않는다.
let aiDuel = null, aiDuelNext = null, aiDuelPilot = null;
// 듀오 링(2대2, 테스트판): 녹아웃 위에서 규칙·경기장·인원만 바꾼다. 지금 경기의 맵, 아니면 null.
let duoRing = null, duoNext = null;
// 1-3부터 녹아웃에서도 핑크의 「앙코르!」로 부활한다(사용자 2027-01-01). 듀오 링은 부활 없는 모드로 정했다.
const knockoutRevives = () => OFFICIAL_1_3_BALANCE_ACTIVE && !duoRing;
const knockoutRules = () => duoRing ? DUO_RULES : KNOCKOUT_RULES, knockoutField = () => duoRing ? DUO_ARENA : TEAM_ARENA, knockoutName = () => duoRing ? "듀오 링" : "KNOCKOUT";
document.getElementById("knockout-toggle").classList.toggle("hidden", !IS_BETA8_TEST);
if (IS_BETA8_TEST) canvas.dataset.seasonTheme = "champions";
if (IS_BETA5_TEST) {
  for (const [characterId, override] of Object.entries(BETA5_BALANCE_OVERRIDES)) {
    const definition = BETA_CHARACTERS[characterId];
    if (!definition) continue;
    const { ultimate, ...baseOverride } = override;
    Object.assign(definition, baseOverride);
    if (ultimate) Object.assign(definition.ultimate, ultimate);
  }
}
const beta5LoadingScreen = document.getElementById("beta5-loading-screen");
const beta6LoadingScreen = document.getElementById("beta6-loading-screen");

function finishBeta5LoadingScreen() {
  if (!IS_BETA5_TEST || !beta5LoadingScreen || beta5LoadingScreen.classList.contains("is-complete")) return;
  beta5LoadingScreen.classList.add("is-complete");
  setTimeout(() => {
    beta5LoadingScreen.remove();
    document.documentElement.classList.remove("beta5-loading");
  }, 700);
}

if (IS_BETA5_TEST) {
  const finishAfterMinimumDisplay = () => setTimeout(finishBeta5LoadingScreen, 850);
  if (document.readyState === "complete") finishAfterMinimumDisplay();
  else window.addEventListener("load", finishAfterMinimumDisplay, { once: true });
}
if (!IS_BETA5_TEST && beta6LoadingScreen) {
  const finishBeta6Loading = () => setTimeout(() => {
    beta6LoadingScreen.classList.add("is-complete");
    setTimeout(() => {
      beta6LoadingScreen.remove();
      document.documentElement.classList.remove("beta6-loading", "beta7-loading", "beta8-loading");
    }, 700);
  }, 850);
  if (document.readyState === "complete") finishBeta6Loading();
  else window.addEventListener("load", finishBeta6Loading, { once: true });
}
// The public Official Season 1 page (index.html from 12.1) keeps its own save, apart from the official test page.
const IS_OFFICIAL_PUBLIC = IS_OFFICIAL_SEASON && !IS_OFFICIAL_TEST;
const BASE_BETA_STORAGE_KEY = IS_OFFICIAL_SEASON
  ? (IS_OFFICIAL_PUBLIC ? "colorsOfficialSeason1Live" : "colorsOfficialSeason1")
  : IS_BETA8_TEST
  ? "colorsBetaSeason8Test"
  : IS_BETA7_TEST
    ? "colorsBetaSeason7Test"
    : IS_BETA6_TEST
      ? "colorsBetaSeason6Test"
  : IS_BETA5_TEST
    ? "colorsBetaSeason5Test"
    : "colorsBetaSeasonTest";
// The beta account server (local test server only) is not used by the public page, so its saves stay in this browser.
const betaAccount = IS_BETA8_TEST && !IS_OFFICIAL_PUBLIC ? await initBetaAccount(BASE_BETA_STORAGE_KEY) : {storageKey:BASE_BETA_STORAGE_KEY,queueSave(){},isOpen:false};
const BETA_STORAGE_KEY = betaAccount.storageKey;
const officialTestSkinKey = BETA_STORAGE_KEY + ":test-skins";
const CHARACTER_MODEL_VERSION = "86";
const CHARACTERS = [
  // noBots: the public page keeps Maroon out of bot rosters until its bot AI is ready (the test page keeps it).
  ...(MAROON_AVAILABLE ? [{ id: "maroon", name: "마룬", rarity: "hero", price: 0, color: 0x800000, noBots: !IS_OFFICIAL_TEST, rankedLocked: rankedLocked("maroon") }] : []),
  ...(BROWN_AVAILABLE ? [{ id: "brown", name: "브라운", rarity: "hero", price: 0, color: 0x653700, rankedLocked: rankedLocked("brown") }] : []),
  ...(TAN_AVAILABLE ? [{ id: "tan", name: "탄", rarity: "mythic", price: 0, color: 0xc9a06a, rankedLocked: rankedLocked("tan") }] : []),
  ...(HACIENDA_AVAILABLE ? [{ id: "hacienda", name: "하시엔다", rarity: "mythic", price: 0, color: 0x9e8022, rankedLocked: rankedLocked("hacienda") }] : []),
  ...(BEIGE_CREAM_AVAILABLE ? [{ id: "beige", name: "베이지", rarity: "mythic", price: 0, color: 0xe6daa6, rankedLocked: rankedLocked("beige") }, { id: "cream", name: "크림", rarity: "mythic", price: 0, color: 0xffffc2, rankedLocked: rankedLocked("cream") }] : []),
  ...(CLOVER_OLIVE_AVAILABLE ? [{ id: "clover", name: "클로버", rarity: "hero", price: 0, color: 0x4fae55, rankedLocked: rankedLocked("clover") }, { id: "olive", name: "올리브", rarity: "mythic", price: 0, color: 0x808010, rankedLocked: rankedLocked("olive") }] : []),
  // Black and White are Official Season 1 characters only.
  ...(IS_OFFICIAL_SEASON ? [{id:'black',name:'블랙',rarity:'hero',price:0,color:0x111111},{id:'white',name:'화잇',rarity:'hero',price:0,color:0xffffff}] : []),
  { id: "red", name: "Red", rarity: "common", price: 0, color: 0xef3c58 },
  { id: "green", name: "Green", rarity: "common", price: 0, color: 0x42d66b },
  { id: "blue", name: "Blue", rarity: "common", price: 0, color: 0x3d72ee },
  { id: "orange", name: "Orange", rarity: "rare", price: 200, color: 0xf29a38 },
  { id: "yellow", name: "Yellow", rarity: "rare", price: 200, color: 0xf1dd42 },
  { id: "cyan", name: "Cyan", rarity: "rare", price: 200, color: 0x33d8e5 },
  { id: "purple", name: "Purple", rarity: "rare", price: 200, color: 0x9252d7 },
  { id: "pink", name: "Pink", rarity: "rare", price: 200, color: 0xf28cba },
  { id: "crimson", name: "Crimson", rarity: "legendary", price: 900, color: 0xa00000 },
  { id: "gold", name: "Gold", rarity: "legendary", price: 900, color: 0xffd700 },
  { id: "ivory", name: "Ivory", rarity: "legendary", price: 900, color: 0xfffff0 },
  { id: "chartreuse", name: "Chartreuse", rarity: "hero", price: 900, color: 0xc1f80a },
  ...((IS_BETA5_TEST || HAS_BETA6_CONTENT) ? [{ id: "mint", name: "Mint", rarity: "hero", price: 0, color: 0x98ffcc }] : []),
  ...(HAS_BETA6_CONTENT ? [{ id: "azure", name: "Azure", rarity: "hero", price: 0, color: 0x007fff }] : []),
  ...((IS_BETA7_TEST || IS_BETA8_TEST) ? [{ id: "crystal", name: "Crystal", rarity: "hero", price: 0, color: 0x6ee7ff }] : []),
  ...(IS_BETA8_TEST ? [{ id: "lavender", name: "라벤더", rarity: "hero", price: 0, color: 0xb48be8 }, { id:"salmon", name:"살몬", rarity:"hero", price:0, color:0xfe7974 }, { id:"raspberry", name:"라즈베리", rarity:"hero", price:0, color:0xd6336c }] : []),
];
// 정식 시즌 1(공개판·테스트판)은 캐릭터 이름을 모두 한글로 보여 준다. 베타는 기존 영어 이름을 유지한다.
const OFFICIAL_CHARACTER_NAMES = { red: '레드', green: '그린', blue: '블루', orange: '오렌지', yellow: '옐로', cyan: '시안', purple: '퍼플', pink: '핑크',
  crimson: '크림슨', gold: '골드', ivory: '아이보리', chartreuse: '샤르트뢰즈', mint: '민트', azure: '애저', crystal: '크리스탈' };
if (IS_OFFICIAL_SEASON) for (const character of CHARACTERS) character.name = OFFICIAL_CHARACTER_NAMES[character.id] ?? character.name;
// 이 페이지는 베타 시즌 4 테스트 샌드박스다. 기존 시즌 2 콘텐츠는
// 시즌 4 이식 전 회귀 테스트를 위해 유지한다.
const BETA_SEASON_ACTIVE = true;
// Maroon's model skins open with the character and stay available after the theme ends.
const seasonModelSkinAvailable = skin => (IS_OFFICIAL_TEST || seasonSkinReleased(skin))
  && (skin.character !== "maroon" || MAROON_AVAILABLE);
const wornModelSkin = (characterId, skinId) => { const skin = seasonSkinModel(characterId, skinId); return skin && seasonModelSkinAvailable(skin) ? skin : null; };
// Repainted beta skins (walkRig) keep their old rig and motions, so they still go through the older loading path.
const authoredModelSkin = (characterId, skinId) => { const skin = wornModelSkin(characterId, skinId); return skin && !skin.walkRig ? skin : null; };
const officialModelSkins = IS_OFFICIAL_SEASON ? Object.values(SEASON_SKIN_MODELS).filter(seasonModelSkinAvailable) : [];
// Main Champions winner crown (Purple): known to the official skin table so a carried-over crown survives loading.
if (IS_OFFICIAL_SEASON) {
  SKINS[MAIN_CHAMPIONS_CROWN.id] ??= MAIN_CHAMPIONS_CROWN;
  for (const skin of officialModelSkins) {
    if (skin.season === "official1" || skin.shop) SKINS[skin.id] = skin;
  }
}
const BETA_SKINS = IS_OFFICIAL_TEST ? Object.values(SKINS) : BETA_SEASON_ACTIVE ? [...getSkinsForSeason(BETA_SEASON_ID), ...(IS_BETA8_TEST ? getSkinsForSeason("beta7") : []), ...(IS_OFFICIAL_SEASON ? officialModelSkins.filter(skin => skin.shop) : [])] : [];
if (IS_BETA6_TEST) {
  document.title = "Colors - Beta Season 6 Test";
  document.querySelector(".beta-header h1").textContent = "베타 시즌 6 테스트";
  document.querySelector(".rank-chip").textContent = "베타 시즌 6 테스트";
  const status = document.querySelector(".beta6-loading-status");
  status.querySelector("strong").textContent = "BETA SEASON 6";
  status.querySelector("b").textContent = "HIGH NOON TIDE";
  status.querySelector("span").textContent = "애저 해변으로 이동 중…";
  beta6LoadingScreen?.setAttribute("aria-label", "베타 시즌 6 불러오는 중");
}
if (IS_BETA5_TEST) {
  document.body.classList.add("beta-season-5-theme");
  document.title = "Colors - Beta Season 5 Test";
  const heading = document.querySelector(".beta-header h1");
  const rankChip = document.querySelector(".rank-chip");
  if (heading) heading.textContent = "베타 시즌 5 테스트";
  if (rankChip) rankChip.textContent = "베타 시즌 5 테스트";
  if (locationName) locationName.textContent = "컬러 놀이공원";
}
if (IS_BETA6_TEST) {
  document.body.classList.add("beta-season-6-theme");
  document.title = "Colors - Beta Season 6 Test";
  const heading = document.querySelector(".beta-header h1");
  const rankChip = document.querySelector(".rank-chip");
  if (heading) heading.textContent = "베타 시즌 6 테스트";
  if (rankChip) rankChip.textContent = "베타 시즌 6 테스트";
  if (locationName) locationName.textContent = "애저 해변";
}
if (IS_BETA7_TEST) {
  document.body.classList.add("beta-season-7-theme");
  document.title = "Colors - Beta Season 7 Test";
  const heading = document.querySelector(".beta-header h1");
  const rankChip = document.querySelector(".rank-chip");
  if (heading) heading.textContent = "베타 시즌 7 테스트";
  if (rankChip) rankChip.textContent = "베타 시즌 7 테스트";
  if (locationName) locationName.textContent = "잃어버린 황금 유적";
  const loading = document.querySelector(".beta6-loading-status");
  if (loading) {
    loading.querySelector("strong").textContent = "BETA SEASON 7";
    loading.querySelector("b").textContent = "LOST GOLDEN RUINS";
    loading.querySelector("span").textContent = "모래 아래 잠든 신전을 발굴하는 중…";
  }
  beta6LoadingScreen?.setAttribute("aria-label", "베타 시즌 7 불러오는 중");
}
if (IS_BETA8_TEST) {
  document.body.classList.add("beta-season-8-theme", "beta-season-9-theme");
  document.title = "Colors - Beta Season 9 Champions";
  const heading = document.querySelector(".beta-header h1");
  const rankChip = document.querySelector(".rank-chip");
  const tagline = document.querySelector(".beta-header p");
  if (heading) heading.textContent = "베타 시즌 9 · CHAMPIONS";
  if (rankChip) rankChip.textContent = "BETA FINAL EVENT";
  if (tagline) tagline.textContent = `🏆 베타의 마지막 시즌 · 11월 BETA FINAL EVENT · ${CHARACTERS.length}종 전투`;
  const seasonOverview = document.querySelector('[data-panel="quests"]');
  if (seasonOverview) seasonOverview.textContent = "시즌 퀘스트";
  const archivedProps = document.querySelector('[data-panel="seaprops"]');
  if (archivedProps) archivedProps.textContent = "이전 시즌 소품";
  if (locationName) locationName.textContent = "챔피언스 광장";
  const loading = document.querySelector(".beta6-loading-status");
  if (loading) {
    loading.querySelector("strong").textContent = "BETA SEASON 9";
    loading.querySelector("b").textContent = "CHAMPIONS · BETA FINAL";
    loading.querySelector("span").textContent = "챔피언스 광장으로 입장하는 중…";
  }
  beta6LoadingScreen?.setAttribute("aria-label", "베타 시즌 9 챔피언스 불러오는 중");
}
if (IS_OFFICIAL_SEASON) {
  document.body.classList.add("official-season-1");
  const releaseVersion = document.documentElement.dataset.releaseVersion;
  document.title = releaseVersion ? "Colors - 정식 시즌 1 · " + releaseVersion : "Colors - 정식 시즌 1";
  const chip = document.querySelector(".beta-header .test-chip");
  const heading = document.querySelector(".beta-header h1");
  const tagline = document.querySelector(".beta-header p");
  const rankChip = document.querySelector(".rank-chip");
  if (rankChip) rankChip.textContent = OFFICIAL_THEME_1_2 || OFFICIAL_THEME_1_3 || OFFICIAL_THEME_1_4 ? themeSegment(OFFICIAL_THEME_NOW).label : "SEASON 1";
  if (chip) chip.textContent = releaseVersion ?? "SEASON 1";
  if (heading) heading.textContent = "정식 시즌 1";
  if (tagline) tagline.textContent = `🎄 크리스마스 시즌 · 정식 시즌 1 · ${CHARACTERS.length}종 전투`;
  const loading = document.querySelector(".beta6-loading-status");
  if (loading) {
    loading.querySelector("strong").textContent = "SEASON 1";
    loading.querySelector("b").textContent = "CHRISTMAS · OFFICIAL";
    loading.querySelector("span").textContent = "눈 내리는 크리스마스 광장으로 입장하는 중…";
  }
  // 정식 시즌 1-1-1 (12.15 – 12.28): Christmas Eve night look (official/season-theme.js).
  if (OFFICIAL_THEME_1_1_1) {
    document.documentElement.classList.add("official-season-1-1-1"); document.body.classList.add("official-season-1-1-1");
    if (heading) heading.textContent = SEASON_1_1_1.name;
    if (tagline) tagline.textContent = `🌙 크리스마스 이브 · ${SEASON_1_1_1.name} · 새 가젯: ${SEASON_1_1_1.gadgets.join("·")}`;
    if (loading) {
      loading.querySelector("strong").textContent = "SEASON 1-1-1";
      loading.querySelector("b").textContent = "CHRISTMAS EVE · OFFICIAL";
      loading.querySelector("span").textContent = "별빛 내리는 크리스마스 이브 광장으로 입장하는 중…";
    }
  }
  // 정식 시즌 1-2 (12.29 – 1.30): Maroon's launch, 「챔피언의 링」 — Christmas lobby decor gives way to a boxing ring.
  if (OFFICIAL_THEME_1_2) {
    document.documentElement.classList.add("official-season-1-2"); document.body.classList.add("official-season-1-2");
    const segment = themeSegment(OFFICIAL_THEME_NOW);
    if (heading) heading.textContent = segment.name;
    if (tagline) tagline.textContent = `🥊 새 챔피언 ${segment.launch} 등장 · ${segment.name} · ${CHARACTERS.length}종 전투`;
    if (loading) {
      loading.querySelector("strong").textContent = segment.label;
      loading.querySelector("b").textContent = "CHAMPION'S RING · OFFICIAL";
      loading.querySelector("span").textContent = "새 챔피언 마룬이 기다리는 링으로 입장하는 중…";
    }
  }
  // 정식 시즌 1-3 (1.31 – ): 「공장」 — steel, orange and hazard yellow.
  if (OFFICIAL_THEME_1_3) {
    document.documentElement.classList.add("official-season-1-3"); document.body.classList.add("official-season-1-3");
    const segment = themeSegment(OFFICIAL_THEME_NOW);
    if (heading) heading.textContent = segment.name;
    if (tagline) tagline.textContent = `🏭 공장 가동 중 · ${segment.name} · ${CHARACTERS.length}종 전투`;
    if (loading) {
      loading.querySelector("strong").textContent = segment.label;
      loading.querySelector("b").textContent = "THE FACTORY · OFFICIAL";
      loading.querySelector("span").textContent = "기계가 돌아가는 공장으로 입장하는 중…";
    }
    // 정식 시즌 1-3-2 (3.2 – 3.15): same factory look, only the words announce the Duo Ring event.
    if (duoOpeningActive(OFFICIAL_THEME_NOW, { test: IS_OFFICIAL_TEST })) {
      if (rankChip) rankChip.textContent = DUO_SEGMENT.label;
      if (heading) heading.textContent = DUO_SEGMENT.name;
      if (tagline) tagline.textContent = `👥 듀오 링 개막전 · ${DUO_SEGMENT.name} · ${CHARACTERS.length}종 전투`;
      if (loading) loading.querySelector("strong").textContent = DUO_SEGMENT.label;
    }
  }
  // 정식 시즌 1-4 (3.16 – ): 「봄 장터」 — blossoms, striped awnings and a sunny sky.
  if (OFFICIAL_THEME_1_4) {
    document.documentElement.classList.add("official-season-1-4"); document.body.classList.add("official-season-1-4");
    const segment = themeSegment(OFFICIAL_THEME_NOW);
    if (heading) heading.textContent = segment.name;
    if (tagline) tagline.textContent = `🌸 봄 장터 개장 · ${segment.name} · ${CHARACTERS.length}종 전투`;
    if (loading) {
      loading.querySelector("strong").textContent = segment.label;
      loading.querySelector("b").textContent = "SPRING MARKET · OFFICIAL";
      loading.querySelector("span").textContent = "벚꽃 흩날리는 봄 장터로 입장하는 중…";
    }
  }
  beta6LoadingScreen?.setAttribute("aria-label", "정식 시즌 1 불러오는 중");
}

// 시즌 한정 꾸미기 소품: 캐릭터 성능과 무관, 이번 시즌 참여를 보여주는 장식물.
// 프로필 아이콘/배너/배경은 로비 화면에 고정 표시되고, 스프레이/핀은 인게임에서 직접 사용한다.
const SEA_SEASON_PROPS = {
  beta6_icon_wave: { id: "beta6_icon_wave", category: "icon", name: "파도 조가비 아이콘", season: "beta6", image: "./assets/beta6-loading-badge-wave.png" },
  beta6_spray_splash: { id: "beta6_spray_splash", category: "spray", name: "파도 스프레이", season: "beta6", image: "./assets/beta6-loading-splash.png" },
  beta6_pin_shark: { id: "beta6_pin_shark", category: "pin", name: "상어 핀", season: "beta6", image: "./assets/beta6-loading-badge-shark.png" },
  beta6_pin_pufferfish: { id: "beta6_pin_pufferfish", category: "pin", name: "복어 핀", season: "beta6", image: "./assets/beta6-loading-badge-pufferfish.png" },
  beta6_banner_surfboard: { id: "beta6_banner_surfboard", category: "banner", name: "서프보드 배너", season: "beta6", image: "./assets/beta6-loading-banner.png" },
  beta6_background_beach: { id: "beta6_background_beach", category: "background", name: "애저 해변 배경", season: "beta6", image: "./assets/beta6-loading-bg.jpg" },
};
const SEA_SEASON_PROP_CATEGORIES = [
  { id: "icon", name: "프로필 아이콘" },
  { id: "banner", name: "배너" },
  { id: "background", name: "배경" },
  { id: "pin", name: "핀" },
  { id: "spray", name: "스프레이" },
];

function loadBetaState() {
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(BETA_STORAGE_KEY) || "{}"); } catch { saved = {}; }
  const selectedSkins = {};
  for (const [characterId, skinId] of Object.entries(saved.selectedSkins || {})) {
    const migratedId = migrateSkinId(skinId);
    const migratedCharacterId = SKINS[migratedId]?.character;
    if (migratedCharacterId && (migratedCharacterId === characterId || skinId === "beta7_pink_ruin_explorer")) {
      selectedSkins[migratedCharacterId] = migratedId;
    }
  }
  const ownedSkins = [...new Set((saved.ownedSkins || []).map(migrateSkinId))]
    .filter((skinId) => Boolean(SKINS[skinId]));
  const recordedCharacter = saved.selectedCharacter || "red";
  const selectedCharacter = CHARACTERS.some((character) => character.id === recordedCharacter) ? recordedCharacter : "red";
  const characterTrophies = { ...saved.characterTrophies, ...Object.fromEntries(CHARACTERS.map((character) => [
    character.id,
    Math.max(0, Math.floor(Number(saved.characterTrophies?.[character.id]) || 0)),
  ])) };
  const characterShowdownWins = { ...saved.characterShowdownWins, ...Object.fromEntries(CHARACTERS.map((character) => [
    character.id,
    Math.max(0, Math.floor(Number(saved.characterShowdownWins?.[character.id]) || 0)),
  ])) };
  const characterShowdownKills = { ...saved.characterShowdownKills, ...Object.fromEntries(CHARACTERS.map((character) => [
    character.id,
    Math.max(0, Math.floor(Number(saved.characterShowdownKills?.[character.id]) || 0)),
  ])) };
  const existingShowdownWins = Math.max(0, Math.floor(Number(saved.oneVsOne?.wins) || 0));
  if (!saved.characterTrophyRankMigration) {
    characterShowdownWins[selectedCharacter] += existingShowdownWins;
    characterTrophies[selectedCharacter] += existingShowdownWins * 4;
  }
  const state = {
    beta8Records: saved.beta8Records || {},
    beta8ActiveRecord: saved.beta8ActiveRecord || null,
    beta8RecordPending: Array.isArray(saved.beta8RecordPending) ? saved.beta8RecordPending : [],
    beta8RecordFailed: Array.isArray(saved.beta8RecordFailed) ? saved.beta8RecordFailed : [],
    beta8Quests: questStats(saved.beta8Quests),
    beta8QuestClaimed: questClaims(saved.beta8QuestClaimed),
    knockout: Object.fromEntries(["games","wins","losses"].map(key => [key, Math.max(0,Math.floor(Number(saved.knockout?.[key])||0))])),
    credits: Number.isFinite(saved.credits) ? saved.credits : 1500,
    coins: Number.isFinite(saved.coins) ? saved.coins : 3000,
    selectedCharacter,
    ownedCharacters: saved.ownedCharacters || ["red", "green", "blue"],
    characterTrophies,
    characterShowdownWins,
    characterShowdownKills,
    bestShowdownKills: Math.max(0, Math.floor(Number(saved.bestShowdownKills) || 0)),
    characterTrophyRankMigration: true,
    showdownWinStreak: Math.max(0, Math.floor(Number(saved.showdownWinStreak) || 0)),
    ownedSkins,
    selectedSkins,
    oneVsOne: {
      wins: Math.max(0, Number(saved.oneVsOne?.wins) || 0),
      losses: Math.max(0, Number(saved.oneVsOne?.losses) || 0),
    },
    soccerKick: {
      wins: Math.max(0, Number(saved.soccerKick?.wins) || 0),
      losses: Math.max(0, Number(saved.soccerKick?.losses) || 0),
      goals: Math.max(0, Number(saved.soccerKick?.goals) || 0),
      games: Math.max(0, Number(saved.soccerKick?.games) || 0),
    },
    orderEvent: {
      progress: Math.max(0, Number(saved.orderEvent?.progress) || 0),
      claimed: saved.orderEvent?.claimed || [],
      cosmetics: { ...(saved.orderEvent?.cosmetics || {}) },
    },
    seasonProps: {
      owned: [...new Set(saved.seasonProps?.owned || [])].filter((id) => Boolean(SEA_SEASON_PROPS[id])),
      equipped: { ...(saved.seasonProps?.equipped || {}) },
    },
    daily: {
      winRewards: Math.max(0, Number(saved.daily?.winRewards) || 0),
      pendingRewards: Math.max(0, Number(saved.daily?.pendingRewards) || 0),
      rewardGrade: saved.daily?.rewardGrade,
      rewardType: saved.daily?.rewardType,
      rewardAmount: saved.daily?.rewardAmount,
      rewardCurrency: saved.daily?.rewardCurrency,
      lastRewardTierId: saved.daily?.lastRewardTierId,
      topRewards: Math.max(0, Number(saved.daily?.topRewards) || 0),
    },
  };
  // Official Season 1: power, gems, battle pass and ranked live in their own save block.
  if (IS_OFFICIAL_SEASON) {
    state.official = normalizeOfficial(saved.official);
    migrateOfficialPassSkins(state);
  }
  // 베타 테스트 전용 캐릭터는 구매 없이 바로 시험할 수 있게 한다.
  // 정식은 캐릭터 로드에서만 사므로 이 무료 지급은 베타 전용으로 보관한다(이미 받은 캐릭터는 그대로).
  if (!IS_OFFICIAL_SEASON) for (const testCharacterId of ["ivory", "chartreuse", ...((IS_BETA5_TEST || HAS_BETA6_CONTENT) ? ["mint"] : []), ...(HAS_BETA6_CONTENT ? ["azure"] : []), ...((IS_BETA7_TEST || IS_BETA8_TEST) ? ["crystal"] : []), ...(IS_BETA8_TEST ? ["lavender", "salmon", "raspberry"] : [])]) {
    if (!state.ownedCharacters.includes(testCharacterId)) state.ownedCharacters.push(testCharacterId);
  }
  // 시즌 6 바다 소품은 아직 정식 획득 조건이 없어 베타 테스트에서는 바로 보유시킨다.
  if (IS_OFFICIAL_SEASON) {
    // 정식 테스트판은 블랙·화이트를 무료로 지급한다(시험용). 공개판은 30승 도전·12/8부터 크레딧 구매로 얻은 것만 보유한다
    // (official/progression.js). 테스트판과 저장 키가 같아서, 공개판에서는 그렇게 얻지 않은 블랙·화이트를 뺀다.
    const acquired = blackWhiteAcquired(state.official);
    for (const id of ['black','white']) {
      if (IS_OFFICIAL_TEST || acquired.includes(id)) { if (!state.ownedCharacters.includes(id)) state.ownedCharacters.push(id); }
      else state.ownedCharacters = state.ownedCharacters.filter(owned => owned !== id);
    }
    // 마룬: 테스트판은 무료, 공개판은 12/29부터 900크레딧으로 산 경우에만 보유한다(official.charactersBought).
    if (IS_OFFICIAL_TEST || (MAROON_AVAILABLE && state.official.charactersBought.includes('maroon'))) {
      if (!state.ownedCharacters.includes('maroon')) state.ownedCharacters.push('maroon');
    } else state.ownedCharacters = state.ownedCharacters.filter(id => id !== 'maroon');
    // 브라운: 마룬과 같은 규칙. 공개판은 2027-02-02부터 900크레딧.
    if (IS_OFFICIAL_TEST || (BROWN_AVAILABLE && state.official.charactersBought.includes('brown'))) { if (!state.ownedCharacters.includes('brown')) state.ownedCharacters.push('brown'); }
    else state.ownedCharacters = state.ownedCharacters.filter(id => id !== 'brown');
    // 탄: 마룬과 같은 규칙. 공개판은 2027-02-23부터 1,900크레딧.
    if (IS_OFFICIAL_TEST || (TAN_AVAILABLE && state.official.charactersBought.includes('tan'))) { if (!state.ownedCharacters.includes('tan')) state.ownedCharacters.push('tan'); }
    else state.ownedCharacters = state.ownedCharacters.filter(id => id !== 'tan');
    // 하시엔다: 탄과 같은 규칙. 공개판은 2027-02-23부터 1,900크레딧.
    if (IS_OFFICIAL_TEST || (HACIENDA_AVAILABLE && state.official.charactersBought.includes('hacienda'))) { if (!state.ownedCharacters.includes('hacienda')) state.ownedCharacters.push('hacienda'); }
    else state.ownedCharacters = state.ownedCharacters.filter(id => id !== 'hacienda');
    // 클로버·올리브: 탄과 같은 규칙. 공개판은 2027-04-06부터 클로버 900, 올리브 1,900크레딧.
    for (const id of ['clover', 'olive']) {
      if (IS_OFFICIAL_TEST || (CLOVER_OLIVE_AVAILABLE && state.official.charactersBought.includes(id))) { if (!state.ownedCharacters.includes(id)) state.ownedCharacters.push(id); }
      else state.ownedCharacters = state.ownedCharacters.filter(owned => owned !== id);
    }
    // 베이지·크림: 탄과 같은 규칙. 공개판은 2027-03-16부터 각각 1,900크레딧.
    for (const id of ['beige', 'cream']) {
      if (IS_OFFICIAL_TEST || (BEIGE_CREAM_AVAILABLE && state.official.charactersBought.includes(id))) { if (!state.ownedCharacters.includes(id)) state.ownedCharacters.push(id); }
      else state.ownedCharacters = state.ownedCharacters.filter(owned => owned !== id);
    }
    if (!state.ownedCharacters.includes(state.selectedCharacter)) state.selectedCharacter = 'red';
  }
  else {
    // Beta saves may still list them from before; drop them so the beta never selects an Official-only character.
    state.ownedCharacters = state.ownedCharacters.filter(id => !['black','white'].includes(id));
    if (['black','white'].includes(state.selectedCharacter)) state.selectedCharacter = 'red';
  }
  if (IS_BETA6_TEST) {
    for (const propId of Object.keys(SEA_SEASON_PROPS)) {
      if (!state.seasonProps.owned.includes(propId)) state.seasonProps.owned.push(propId);
    }
  }
  if (IS_BETA8_TEST) {
    const granted = new Set(Array.isArray(saved.beta8HalloweenGrantedSkinIds)
      ? saved.beta8HalloweenGrantedSkinIds
      : saved.beta8HalloweenSkinsGranted ? ["beta8_orange_jack_o_lantern", "beta8_purple_potion_witch", "beta8_lavender_ghost_bride"] : []);
    for (const skin of BETA_SKINS.filter(skin => skin.season === "beta8")) {
      if (granted.has(skin.id)) continue;
      if (!state.ownedSkins.includes(skin.id)) state.ownedSkins.push(skin.id);
      if (!state.selectedSkins[skin.character]) state.selectedSkins[skin.character]=skin.id;
      granted.add(skin.id);
    }
    state.beta8HalloweenGrantedSkinIds = [...granted];
    state.beta8HalloweenSkinsGranted = true;
  }
  localStorage.setItem(BETA_STORAGE_KEY, JSON.stringify(state));
  betaAccount.queueSave(state);
  return state;
}
const betaState = loadBetaState();
const accountSelectedSkins = betaState.selectedSkins;
if (IS_OFFICIAL_TEST) {
  betaState.selectedSkins = { ...accountSelectedSkins };
  try {
    const saved = JSON.parse(localStorage.getItem(officialTestSkinKey));
    if (saved && typeof saved === "object" && !Array.isArray(saved)) {
      betaState.selectedSkins = Object.fromEntries(Object.entries(saved)
        .filter(([characterId, skinId]) => SKINS[skinId]?.character === characterId));
    }
  } catch {}
}
function saveBetaState() {
  const state = IS_OFFICIAL_TEST ? { ...betaState, selectedSkins: accountSelectedSkins } : betaState;
  localStorage.setItem(BETA_STORAGE_KEY, JSON.stringify(state));
  betaAccount.queueSave(state);
  updateWallet();
}
function saveSkinSelection() {
  if (IS_OFFICIAL_TEST) localStorage.setItem(officialTestSkinKey, JSON.stringify(betaState.selectedSkins));
  else saveBetaState();
}
// Main Champions (ended 11.30, champion Purple): main accounts in this browser that played an event match bring
// Purple's crown into the official save. It is listed among the skins only once owned (never sold).
if (IS_OFFICIAL_SEASON && grantMainChampionsCrown(betaState, localStorage)) {
  setTimeout(() => { saveBetaState(); showToast("🏆 메인 챔피언스 참가 보상 · 퍼플 「챔피언스 왕관」을 받았습니다!"); }, 0);
}
// Main account carry-over (12.1): the main account last used in this browser brings its characters, skins, power,
// trophies and coins/credits (up to 25,000 / 10,000) into the official save once (not on the official test page).
const mainCarry = IS_OFFICIAL_SEASON && !IS_OFFICIAL_TEST
  ? carryMainAccount(betaState, lastMainAccount(localStorage, sessionStorage), { characters: CHARACTERS.map(c => c.id), skins: Object.keys(SKINS) }) : null;
if (mainCarry) setTimeout(() => {
  saveBetaState();
  const parts = [mainCarry.characters.length && `캐릭터 ${mainCarry.characters.length}`, mainCarry.skins.length && `스킨 ${mainCarry.skins.length}`,
    Object.keys(mainCarry.powers).length && `파워 ${Object.keys(mainCarry.powers).length}`, mainCarry.trophies && `트로피 ${mainCarry.trophies.toLocaleString("ko-KR")}`,
    mainCarry.coins && `코인 ${mainCarry.coins.toLocaleString("ko-KR")}`, mainCarry.credits && `크레딧 ${mainCarry.credits.toLocaleString("ko-KR")}`].filter(Boolean);
  showToast(`메인 계정 「${mainCarry.account}」 진행도를 가져왔습니다${parts.length ? ` · ${parts.join(" · ")}` : ""} (코인 25,000 · 크레딧 10,000까지 이월)`);
}, 1800);
// 로비 「내 정보」 (12.17): nickname and player ID kept in this browser. Ranked shows this nickname to other players.
const PLAYER_PROFILE_KEY = BETA_STORAGE_KEY + ":profile";
const playerProfile = IS_OFFICIAL_SEASON ? loadProfile(localStorage, PLAYER_PROFILE_KEY, lastMainAccount(localStorage, sessionStorage)?.nickname) : null;
if (playerProfile) {
  const button = document.createElement("button");
  button.type = "button"; button.id = "official-profile-button";
  const label = () => { button.textContent = `👤 ${playerProfile.nickname}`; button.title = `내 정보 · 플레이어 ID ${playerProfile.id}`; };
  label();
  document.querySelector(".beta-header .beta-nav")?.append(button);
  const dialog = document.createElement("dialog");
  dialog.className = "beta-account-dialog"; dialog.id = "official-profile-dialog";
  dialog.innerHTML = `<form method="dialog">
    <div class="beta-account-title"><h2>내 정보</h2><button type="button" data-profile-close aria-label="닫기">×</button></div>
    <p>플레이어 ID <strong data-profile-id></strong></p>
    <label>닉네임<input name="nickname" maxlength="${NICKNAME_MAX}" autocomplete="nickname" placeholder="1~${NICKNAME_MAX}자" required></label>
    <p class="beta-account-note" data-profile-carry hidden></p>
    <p class="beta-account-note">닉네임과 플레이어 ID는 이 브라우저에만 저장되고 다른 기기와 공유되지 않습니다. 경쟁전에서는 이 닉네임이 상대에게 보입니다.</p>
    <p data-profile-status role="status" aria-live="polite"></p>
    <button type="submit">저장</button>
    <button type="button" data-profile-close>게임으로 돌아가기</button>
  </form>`;
  document.body.append(dialog);
  const form = dialog.querySelector("form"), input = form.elements.nickname, status = dialog.querySelector("[data-profile-status]");
  dialog.querySelector("[data-profile-id]").textContent = playerProfile.id;
  const carried = betaState.official?.mainCarryover ?? [];
  if (carried.length) { const note = dialog.querySelector("[data-profile-carry]"); note.hidden = false; note.textContent = `가져온 메인 계정: ${carried.join(", ")}`; }
  button.addEventListener("click", () => { input.value = playerProfile.nickname; status.textContent = ""; dialog.showModal(); input.focus(); });
  for (const close of dialog.querySelectorAll("[data-profile-close]")) close.addEventListener("click", () => dialog.close());
  form.addEventListener("submit", event => {
    event.preventDefault();
    const nickname = cleanNickname(input.value);
    if (!nickname) { status.textContent = "닉네임을 1자 이상 입력하세요."; return; }
    playerProfile.nickname = nickname;
    status.textContent = saveProfile(localStorage, PLAYER_PROFILE_KEY, playerProfile) ? "저장했습니다." : "이 브라우저에 저장하지 못했습니다. 이번 접속 동안만 적용됩니다.";
    label();
  });
}
// Only show earned skins in the public shop. Refresh the list after rewards and carry-over.
function syncOfficialOwnedSkins() {
  if (!IS_OFFICIAL_PUBLIC) return;
  for (const id of betaState.ownedSkins) {
    if (SKINS[id] && !BETA_SKINS.some(skin => skin.id === id)) BETA_SKINS.push(SKINS[id]);
  }
}
syncOfficialOwnedSkins();
const betaRecords = IS_BETA8_TEST ? createBetaRecords({state:betaState,save:saveBetaState,storageKey:BETA_STORAGE_KEY,account:betaAccount,characters:CHARACTERS,official:IS_OFFICIAL_SEASON,title:modalTitle,content:modalContent,open:()=>openPanel('records')}) : null;
// Official Season 1 screens (battle pass, gem shop, ranked, season events, power on character cards).
// official.html?xmasDate=2027-02-05 shifts the event clock to that KST day, to try an event before it opens.
// Test page only: on the public page it would open rewards ahead of their day.
const christmasNow = (() => {
  const day = IS_OFFICIAL_TEST ? new URLSearchParams(location.search).get('xmasDate') : null;
  const offset = day ? Date.parse(`${day}T12:00:00+09:00`) - Date.now() : 0;
  return () => Date.now() + (Number.isFinite(offset) ? offset : 0);
})();
const officialUi = IS_OFFICIAL_SEASON ? createOfficialUi({ state: betaState, save: saveBetaState, title: modalTitle, content: modalContent,
  toast: message => showToast(message), characters: CHARACTERS, startRanked: (mode, id) => startOfficialRanked(mode, id), now: christmasNow,
  openDuoRing: IS_OFFICIAL_TEST ? () => openDuoRing() : null,
  boxGadgets: CHARACTERS.filter(c => GADGETS[c.id] || BETA_CHARACTERS[c.id]?.gadget).map(c => c.id),
  boxSkins: BETA_SKINS.filter(s => s.shop || s.season === "beta7"), skinName: getSkinName,
  onChange: () => {
    syncOfficialOwnedSkins();
    if (modalContent.querySelector('[data-official-upgrade], [data-official-gadget]')) renderCharacters();
    updateEventButtons();
  } }) : null;
// Lobby event buttons: a red dot while something is waiting to be claimed, hidden outside the event.
function updateEventButtons() {
  const button = document.getElementById('official-christmas-open');
  button?.classList.toggle('has-reward', !!officialUi?.christmasReady());
  if (button) button.hidden = !officialUi?.christmasReady();
  const factory = document.getElementById('official-factory-open');
  factory?.classList.toggle('has-reward', !!officialUi?.factoryReady());
  if (factory) factory.hidden = !officialUi?.factoryVisible();
  const duoOpening = document.getElementById('official-duo-opening-open');
  duoOpening?.classList.toggle('has-reward', !!officialUi?.duoOpeningReady());
  if (duoOpening) duoOpening.hidden = !officialUi?.duoOpeningVisible();
  const spring = document.getElementById('official-spring-open');
  spring?.classList.toggle('has-reward', !!officialUi?.springReady());
  if (spring) spring.hidden = !officialUi?.springVisible();
}
if (officialUi) { updateEventButtons(); setInterval(updateEventButtons, 60000); }
// Power level used in matches: the chosen character's power (bots match it); ranked is power 11 for everyone.
const officialPowerLevel = () => !IS_OFFICIAL_SEASON ? 1 : goldRushState.ranked ? POWER_MAX : powerOf(betaState.official, betaState.selectedCharacter);
const officialHealth = base => IS_OFFICIAL_SEASON ? Math.round(base * powerMultiplier(officialPowerLevel())) : base;
// Engine data for a fighter: power multiplier, and no gadget below power 7 / no transform below power 11.
// The player also needs to have bought the gadget, except in ranked (everyone power 11 with gadgets).
// The Beta Champions winner (Crimson) has its gadget from power 1 during Season 1, for the player and bots alike.
// In normal matches on the public page every gadget, the player's and the bots' alike (12.23), also waits for its
// rollout stage; ranked lets everyone use every gadget (12.09 decision).
function officialActorData(player = false, id = betaState.selectedCharacter) {
  if (!IS_OFFICIAL_SEASON) return {};
  const level = officialPowerLevel(), data = { powerMultiplier: powerMultiplier(level) };
  if (IS_OFFICIAL_TEST && ["maroon", "brown", "tan", "hacienda", "beige", "cream", "clover", "olive"].includes(id)) return data;
  if ((level < GADGET_POWER && !gadgetEarly(id)) || (player && !goldRushState.ranked && !gadgetOwned(betaState.official, id))
    || (!goldRushState.ranked && !gadgetReleased(id, Date.now(), IS_OFFICIAL_TEST))) data.g = null;
  // The split transform stays out of ranked: public players do not have it and snapshots carry only total health.
  if (level < TRANSFORM_POWER || (id === "crimson" && goldRushState.ranked)) data.t = null;
  return data;
}
function startOfficialRanked(mode, id) {
  if (betaState.selectedCharacter !== id) selectCharacter(id);
  if (betaState.selectedCharacter !== id) return;
  if (rankedSession?.active) { showToast('경쟁전 경기가 이미 진행 중입니다.'); return; }
  closeBetaModal();
  rankedSession.queue({ mode, charType: id, points: betaState.official.ranked.points, nickname: betaAccount.user?.nickname ?? playerProfile?.nickname ?? CHARACTERS.find(c => c.id === id)?.name ?? '플레이어' });
}

// ===== Official Season 1 ranked: real-player matchmaking (src/official/ranked-net.js) =====
// The host runs the match as usual, with other people's fighters as non-automatic engine actors driven by
// their inputs. A guest's page runs the same arena and engine for visuals only: every fighter except its own
// follows the host's snapshots, damage is not applied locally, and objectives and the result come from the host.
let rankedMatch = null, rankedEnding = false, rankedLife = 0, rankedPrevMapVariant = null;
const rankedInputs = new Map(), rankedTargets = new Map();
const rankedGuest = () => !!rankedMatch && rankedMatch.role === 'guest' && goldRushState.active;
const rankedHost = () => !!rankedMatch && rankedMatch.role === 'host' && goldRushState.active;
const rankedBot = seat => goldRushBots.find(bot => bot.netSeat === seat);
// Bots run their AI except people's fighters on the host, and every fighter on a guest's page.
const rankedBotAutomatic = bot => !(rankedMatch && (rankedMatch.role === 'guest' || bot.netHuman));
const rankedQueueBox = IS_OFFICIAL_SEASON ? Object.assign(document.createElement('div'), { id: 'official-ranked-queue', hidden: true }) : null;
if (rankedQueueBox) {
  rankedQueueBox.innerHTML = '<span></span><button type="button">취소</button>';
  rankedQueueBox.querySelector('button').addEventListener('click', () => rankedSession.cancel());
  document.body.append(rankedQueueBox);
}
const rankedSession = IS_OFFICIAL_SEASON ? createRankedSession({ roster: CHARACTERS.filter(c => !["maroon", "brown", "tan", "hacienda", "beige", "cream", "clover", "olive"].includes(c.id) && BETA_CHARACTERS[c.id]).map(c => c.id), adapter: {
  status(text) { rankedQueueBox.hidden = !text; rankedQueueBox.querySelector('span').textContent = text ?? ''; canvas.dataset.rankedQueue = text ? 'waiting' : ''; },
  startOffline(mode, note) { if (note) showToast(note); startGoldRush(mode, false, true); },
  startMatch(match) {
    // A tab opened before a new character's release does not have it yet.
    if (match.seats.some(s => !BETA_CHARACTERS[s.charType])) { rankedSession.leave(); showToast('새 캐릭터가 나온 경기입니다. 새로고침한 뒤 다시 매칭해 주세요.'); return; }
    rankedMatch = match; rankedLife = 0; rankedInputs.clear(); rankedTargets.clear();
    const variant = document.getElementById('beta-event-map-variant');
    rankedPrevMapVariant = variant.value; variant.value = String(match.mapId);
    startGoldRush(match.mode, false, true);
    canvas.dataset.rankedRole = match.role; canvas.dataset.rankedSeat = String(match.mySeat);
    showToast(`경쟁전 매칭 완료 · ${match.seats.filter(s => s.playerId).length}명 + 봇 ${match.seats.filter(s => !s.playerId).length} · ${match.myTeam === 'a' ? 'BLUE' : 'RED'} 팀`);
  },
  hostSnapshot: rankedHostSnapshot,
  guestInput: () => ({ x: player.position.x, z: player.position.z, angle: Math.PI / 2 - player.rotation.y, dead: goldRushState.dead, life: rankedLife,
    ...(rankedGuestBrokenWalls.length ? { bw: rankedGuestBrokenWalls.map(w => [Math.round(w.x * 100) / 100, Math.round(w.z * 100) / 100, w.seq]) } : {}) }),
  applySnapshot: rankedApplySnapshot,
  applyInput(seat, input) {
    const bot = rankedBot(seat); if (!bot?.netHuman) return;
    if ((input.life | 0) >= (bot.netLife | 0)) rankedInputs.set(seat, input);
    if (input.bw) rankedAcceptGuestWalls(seat, input.bw);
  },
  remoteAction: rankedRemoteAction,
  seatLeft(seat) {
    const bot = rankedBot(seat); if (!bot) return;
    showToast(`${bot.name} 님이 나갔습니다 · 봇이 이어받습니다`);
    bot.netHuman = false; rankedInputs.delete(seat); rankedTargets.delete(seat);
    if (rankedMatch?.role === 'host' && bot.combatActor) bot.combatActor.automatic = true;
  },
  endMatch({ outcome, score }) {
    const label = { gemGrab: '젬 그랩', knockout: 'KNOCKOUT', hotZone: '핫 존' }[rankedMatch?.mode] ?? '경쟁전', unit = rankedMatch?.mode === 'hotZone' ? '%' : '';
    rankedEnding = true;
    endGoldRush(`${label} ${outcome === 'win' ? '승리!' : outcome === 'draw' ? '무승부' : '패배'} · ${score.a}${unit}:${score.b}${unit}`, outcome === 'win');
    rankedEnding = false;
  },
  hostSilent: text => showToast(text, 4000),
  voidMatch(reason) {
    betaRecords.discard(goldRushState.recordMatch); goldRushState.recordMatch = null;
    goldRushState.ranked = false; rankedEnding = true;
    endGoldRush('경쟁전 무효', false, null, true);
    rankedEnding = false;
    showToast(reason, 5000); // after the end message, which would cover it
  },
} }) : null;

function rankedHostSnapshot() {
  const now = clock.elapsedTime, m = rankedMatch;
  const snap = {
    t: now - goldRushState.startedAt,
    f: [packFighter({ seat: m.mySeat, x: player.position.x, z: player.position.z, angle: beta6PlayerActor?.angle ?? Math.PI / 2 - player.rotation.y, hp: goldRushState.health, maxHp: goldRushState.maxHealth,
      dead: goldRushState.dead, life: 0, gems: goldRushState.gold, charge: beta6PlayerActor?.charge, transformCharge: beta6PlayerActor?.transformCharge }),
      ...goldRushBots.filter(bot => bot.netSeat != null).map(bot => packFighter({ seat: bot.netSeat, x: bot.mesh.position.x, z: bot.mesh.position.z, angle: bot.combatActor?.angle ?? 0,
        hp: bot.health, maxHp: bot.maxHealth, dead: bot.dead, life: bot.netLife, gems: bot.gold, charge: bot.combatActor?.charge, transformCharge: bot.combatActor?.transformCharge }))],
    g: goldPickups.map(p => [Math.round(p.mesh.position.x * 100) / 100, Math.round(p.mesh.position.z * 100) / 100]),
  };
  const since = start => start == null ? null : now - start;
  if (maroonBrokenWalls.length) snap.bw = maroonBrokenWalls.map(w => [Math.round(w.x * 100) / 100, Math.round(w.z * 100) / 100]);
  // Always sent, so guests also learn that a station is gone.
  snap.st = [[m.mySeat, beta6PlayerActor], ...goldRushBots.map(bot => [bot.netSeat, bot.combatActor])].flatMap(([seat, actor]) => { const s = seat != null && actor?.id === 'brown' && beta6Combat?.stationOf(actor); return s ? [packStation(seat, s)] : []; });
  const tans = [[m.mySeat, beta6PlayerActor], ...goldRushBots.map(bot => [bot.netSeat, bot.combatActor])].filter(([seat, actor]) => seat != null && actor?.id === 'tan');
  if (tans.length) snap.gn = tans.map(([seat, actor]) => [seat, actor.gunStage]);
  const clovers = [[m.mySeat, beta6PlayerActor], ...goldRushBots.map(bot => [bot.netSeat, bot.combatActor])].filter(([seat, actor]) => seat != null && actor?.id === 'clover');
  if (clovers.length) snap.lk = clovers.map(([seat, actor]) => packLuck(seat, actor));
  if (goldRushState.hotZone && hotZoneState) snap.hot = { s: [hotZoneState.score.a, hotZoneState.score.b], z: hotZoneState.zones.map(z => [z.x, z.z, z.owner, Math.round(z.gauge.a * 10) / 10, Math.round(z.gauge.b * 10) / 10]) };
  else if (goldRushState.mode === 'gemGrab') snap.gem = { ea: since(gemGrabState.escapeA), eb: since(gemGrabState.escapeB), sp: gemGrabState.spawnedGems, nx: gemGrabState.nextGemAt - now };
  if (goldRushState.mode === 'knockout' && knockoutMatch) { const k = knockoutMatch; snap.ko = { r: k.round, p: k.phase, w: [k.wins.a, k.wins.b], u: k.until - now, s: now - k.startedAt, lw: k.lastWinner, lr: k.lastReason ?? null, win: k.winner }; }
  return snap;
}

function rankedApplySnapshot(view) {
  if (!rankedGuest() || goldRushState.ended) return;
  const now = clock.elapsedTime;
  goldRushState.startedAt = now - view.t;
  if (view.ko && knockoutMatch) {
    if (view.ko.round > knockoutMatch.round) { knockoutMatch.round = view.ko.round; resetKnockoutRound(); }
    Object.assign(knockoutMatch, { phase: view.ko.phase, wins: view.ko.wins, until: now + view.ko.untilIn, startedAt: now - view.ko.startedAgo, lastWinner: view.ko.lastWinner, lastReason: view.ko.lastReason, winner: view.ko.winner });
  }
  for (const f of view.fighters) {
    if (f.seat === rankedMatch.mySeat) {
      if (!goldRushState.dead && f.hp < goldRushState.health - 1) createDamagePopup(player.position, goldRushState.health - f.hp);
      Object.assign(goldRushState, { maxHealth: f.maxHp, health: f.hp, gold: f.gems });
      if (beta6PlayerActor) Object.assign(beta6PlayerActor, { charge: f.charge, transformCharge: f.transformCharge });
      if (f.dead && !goldRushState.dead) { goldRushState.health = 0; killGoldRushPlayer(); }
      else if (!f.dead && goldRushState.dead && goldRushState.mode !== 'knockout') { rankedLife = f.life; respawnGoldRushPlayer(); }
      else if (!f.dead && goldRushState.dead) { goldRushState.dead = false; player.visible = true; playerGoldRushHealthBar.visible = true; grantBetaRespawnProtection(goldRushState, player); } // 앙코르: 쓰러진 자리에서
      updateGoldRushHealthBar(playerGoldRushHealthBar, goldRushState.health, goldRushState.maxHealth);
      continue;
    }
    const bot = rankedBot(f.seat); if (!bot) continue;
    rankedTargets.set(f.seat, f);
    if (!bot.dead && f.hp < bot.health - 1) { createDamagePopup(bot.mesh.position, bot.health - f.hp); bot.lastDamageAt = now; }
    Object.assign(bot, { health: f.hp, maxHealth: f.maxHp, gold: f.gems });
    bot.mesh.userData.health = bot.health; bot.mesh.userData.maxHealth = bot.maxHealth;
    if (f.dead && !bot.dead) { bot.dead = true; bot.mesh.visible = false; bot.respawnAt = Infinity; }
    else if (!f.dead && bot.dead && goldRushState.mode !== 'knockout') { bot.respawnAt = 0; bot.spawn.set(f.x, bot.spawn.y, f.z); }
    else if (!f.dead && bot.dead) { bot.dead = false; bot.mesh.visible = true; grantBetaRespawnProtection(bot, bot.mesh); }
    updateGoldRushHealthBar(bot.healthBar, bot.health, bot.maxHealth);
  }
  if (view.stations && beta6Combat) {
    for (const [seat, actor] of [[rankedMatch.mySeat, beta6PlayerActor], ...goldRushBots.map(bot => [bot.netSeat, bot.combatActor])])
      if (actor?.id === 'brown') beta6Combat.syncStation(actor, view.stations.find(s => s.seat === seat) ?? null);
  }
  for (const { seat, stage } of view.guns ?? []) {
    const actor = seat === rankedMatch.mySeat ? beta6PlayerActor : rankedBot(seat)?.combatActor;
    if (actor?.id === 'tan') beta6Combat?.syncGun(actor, stage);
  }
  for (const luck of view.lucks ?? []) { const actor = luck.seat === rankedMatch.mySeat ? beta6PlayerActor : rankedBot(luck.seat)?.combatActor; if (actor?.id === 'clover') applyLuck(actor, luck); }
  if (view.brokenWalls) applyRankedBrokenWalls(view.brokenWalls);
  rankedReconcileGuestWalls(view.brokenWalls ?? []);
  // Gems on the floor: rebuild when the host's list changes.
  const gems = view.gems, same = gems.length === goldPickups.length && gems.every((g, i) => Math.hypot(g.x - goldPickups[i].mesh.position.x, g.z - goldPickups[i].mesh.position.z) < .3);
  if (!same) { for (let i = goldPickups.length - 1; i >= 0; i--) removeGoldPickup(i); for (const g of gems) spawnGoldPickup(new THREE.Vector3(g.x, 0, g.z), true); }
  if (view.gem) Object.assign(gemGrabState, { escapeA: view.gem.escape.a == null ? null : now - view.gem.escape.a, escapeB: view.gem.escape.b == null ? null : now - view.gem.escape.b, spawnedGems: view.gem.spawned, nextGemAt: now + view.gem.nextIn });
  if (view.hot && hotZoneState) {
    hotZoneState.score = view.hot.score;
    for (const zone of hotZoneState.zones) {
      const seen = [...view.hot.zones].sort((p, q) => Math.hypot(p.x - zone.x, p.z - zone.z) - Math.hypot(q.x - zone.x, q.z - zone.z))[0];
      zone.owner = seen?.owner ?? null;
      if (seen?.gauge) zone.gauge = seen.gauge;
    }
    paintHotZones();
  }
}

// Before each engine tick: move people's fighters (host) or every other fighter (guest) to where the network says.
function rankedPlaceFighters(dt) {
  const follow = rankedMatch.role === 'guest' ? rankedTargets : rankedInputs;
  for (const [seat, target] of follow) {
    const bot = rankedBot(seat), actor = bot?.combatActor;
    if (!bot || !actor || bot.dead || target.dead) continue;
    if (actor.pull) continue; // Beige 실타래 포획: this screen's engine reels it in; the network position takes over again after that
    if (actor.flight) actor.flight.yaw = target.angle; // Cream steers in the air
    const p = bot.mesh.position, dx = target.x - p.x, dz = target.z - p.z, far = Math.hypot(dx, dz) > 4;
    const k = far ? 1 : Math.min(1, dt * 18);
    p.x += dx * k; p.z += dz * k;
    actor.vx = dx * k / Math.max(dt, 1 / 120); actor.vz = dz * k / Math.max(dt, 1 / 120);
    actor.angle = target.angle;
  }
}

// An attack / ultimate / gadget / transform from the network. Host: a guest's real action. Guest: a copy to draw.
function rankedRemoteAction(seat, action) {
  const bot = rankedBot(seat), actor = bot?.combatActor, world = beta6Combat;
  if (!world || !actor || bot.dead || !goldRushState.active || goldRushState.ended) return;
  const guest = rankedMatch?.role === 'guest', angle = action.angle ?? actor.angle;
  const point = action.point ?? { x: actor.x + Math.cos(angle) * world.range(actor), z: actor.z + Math.sin(angle) * world.range(actor) };
  const spot = { x: point.x, z: point.z, vx: 0, vz: 0, hp: 1 };
  const targeted = action.kind === 'cast' && TARGETED_ULTIMATES.has(actor.id), target = targeted ? targetAtPoint(world.actors, actor, point) : spot;
  if (!target) return;
  // The sender's own engine already checked ammo and cooldowns; a guest's copy must always play.
  if (action.kind === 'fire') { actor.ammo = Math.max(actor.ammo, 1); actor.next = Math.min(actor.next, world.time); if (guest) { actor.lockUntil = 0; actor.malfunctionUntil = 0; } world.fire(actor, target, angle); }
  else if (action.kind === 'cast') {
    if (guest) actor.charge = Math.max(actor.charge, actor.u?.chargeRequired ?? 0);
    // Host: where this guest's Maroon ultimate number `seq` began, to check its wall reports.
    else if (action.seq != null) (bot.maroonCasts ??= new Map()).set(action.seq, { x: actor.x, z: actor.z });
    world.cast(actor, target, { angle, point });
  }
  else if (action.kind === 'gadget') { if (guest) actor.gadgetReadyAt = 0; world.gadget(actor, { angle }); }
  else if (action.kind === 'transform') { if (guest) actor.transformCharge = 1; world.transform(actor); }
  for (const event of beta6PendingEvents.splice(0)) { if (beta6Combat !== world) break; processBeta6CombatEvent(event); }
}

// Host: tell guests about every fighter's action so they can draw it.
function rankedRelayEvent(event) {
  if (event.type === 'oilThrow') event.owner.oilPoint = { x: event.x, z: event.z }; // comes just before Olive's 'ultimate': where the oil lands, not where the target stands
  const kind = { attack: 'fire', ultimate: 'cast', gadget: 'gadget', transform: 'transform' }[event.type];
  if (!kind || !rankedHost()) return;
  const owner = event.owner, seat = owner === beta6PlayerActor ? rankedMatch.mySeat : owner?.bot?.netSeat;
  if (seat == null) return;
  const point = kind === 'cast' && owner.id === 'olive' && owner.oilPoint ? owner.oilPoint : kind === 'cast' && event.target ? { x: event.target.x, z: event.target.z } : event.point ?? null; // attacks: only Hacienda's and Cream's have a point
  rankedSession.hostEvent(seat, { kind, angle: owner.angle, point });
}

// Guest frame: no local rules (the host decides deaths, gems, zones, rounds and the result), only visuals and HUD.
function updateRankedGuest(dt) {
  faceGoldRushHealthBarToCamera(playerGoldRushHealthBar);
  if (goldRushState.dead) respawnCountdownEl.textContent = String(Math.max(0, Math.ceil(goldRushState.respawnAt - clock.elapsedTime)));
  updateGoldRushBots(dt);
  if (!goldRushState.active || goldRushState.ended) return;
  if (goldRushState.mode === 'knockout') {
    if (knockoutMatch?.phase === 'fighting') drawKnockoutPoison(clock.elapsedTime - knockoutMatch.startedAt);
    updateKnockoutHud(); return;
  }
  clampGemActor(player.position);
  for (const pickup of goldPickups) pickup.mesh.rotation.y += dt * 3;
  if (goldRushState.hotZone) updateHotZoneHud(); else updateGemGrabHud();
}

// Host ends the match: send the result (winner in host frame); a leaving player (host or guest) just leaves.
function rankedMatchEnding(message, playerWon, abandoned) {
  if (!rankedMatch || rankedEnding) return;
  if (rankedMatch.role === 'host' && !abandoned) {
    const draw = message.includes('무승부'), mode = rankedMatch.mode;
    const score = mode === 'knockout' ? { ...knockoutMatch.wins } : mode === 'hotZone' && hotZoneState ? { a: Math.floor(hotZoneState.score.a), b: Math.floor(hotZoneState.score.b) } : { a: gemTeamGems('a'), b: gemTeamGems('b') };
    rankedSession.reportResult(playerWon ? 'a' : draw ? null : 'b', score);
  } else rankedSession.leave();
}
function rankedMatchEnded() {
  if (!rankedMatch) return;
  const variant = document.getElementById('beta-event-map-variant');
  if (rankedPrevMapVariant != null) variant.value = rankedPrevMapVariant;
  rankedMatch = null; rankedPrevMapVariant = null; rankedInputs.clear(); rankedTargets.clear();
  canvas.dataset.rankedRole = '';
}
document.querySelector('[data-panel="records"]').hidden = !IS_BETA8_TEST;
function updateWallet() { creditValue.textContent = betaState.credits.toLocaleString("ko-KR"); }
function rarityName(rarity) { return ({ common: "일반", rare: "희귀", epic: "초희귀", hero: "영웅", legendary: "영웅", mythic: "신화" })[rarity]; }
function getSkinName(skin) {
  const lang = localStorage.getItem("skullCreekLang") === "en" ? "en" : "ko";
  return (lang === "en" ? skin.nameEn : null) || LANGS[lang]?.[skin.nameKey] || skin.name;
}
function getBetaText(key) {
  const lang = localStorage.getItem("skullCreekLang") === "en" ? "en" : "ko";
  return LANGS[lang]?.[key] || key;
}
let toastTimer = 0;
function showToast(message, duration = 1700) {
  toast.textContent = message; toast.classList.add("show");
  clearTimeout(toastTimer); // an older message must not hide this one early
  toastTimer = setTimeout(() => toast.classList.remove("show"), duration);
}
function applyGraphicsQuality(targetRenderer, light, maxShadowSize = 2048) {
  const { pixelRatioScale, maxPixelRatio, shadowSize } = GRAPHICS_QUALITY[gameSettings.quality];
  targetRenderer.setPixelRatio(Math.min(devicePixelRatio * pixelRatioScale, maxPixelRatio));
  targetRenderer.shadowMap.enabled = shadowSize > 0;
  const size = Math.min(shadowSize, maxShadowSize);
  if (light.shadow.mapSize.x === size) return;
  light.shadow.map?.dispose();
  light.shadow.map = null;
  if (size > 0) light.shadow.mapSize.set(size, size);
}
const renderer = new THREE.WebGLRenderer({ canvas, antialias: GRAPHICS_QUALITY[gameSettings.quality].antialias ?? true });
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
const skinEffects = createSkinEffects(scene);
const lightGraphics = () => Boolean(GRAPHICS_QUALITY[gameSettings.quality].lightModels);
const factoryEffects = createFactorySkinEffects(scene, (x, z) => groundHeightAt(x, z), lightGraphics);
// 'tools' (공장장 탄), 'welding' (용접공 블랙) or undefined. Only the player wears skins.
const playerSkinLook = () => wornModelSkin(betaState.selectedCharacter, betaState.selectedSkins[betaState.selectedCharacter])?.effect;
const tanGunStage = gun => Math.max(0, TAN_GUNS.findIndex(item => item.name === gun.name));
const seasonSkyColor = OFFICIAL_THEME_1_4 ? 0xa9dcf2 : IS_CHAMPIONS_THEME ? 0x121a33 : IS_BETA7_TEST ? 0xd59a52 : IS_BETA6_TEST ? 0x54bfe8 : IS_BETA5_TEST ? 0x91dfff : 0x8ac9dc;
scene.background = new THREE.Color(seasonSkyColor);
scene.fog = new THREE.FogExp2(seasonSkyColor, IS_BETA8_TEST ? 0.006 : IS_BETA5_TEST ? 0.009 : 0.012);

const camera = new THREE.PerspectiveCamera(52, 1, 0.1, 300);
const hemi = new THREE.HemisphereLight(IS_CHAMPIONS_THEME ? 0xfff1cf : IS_BETA7_TEST ? 0xffe2a1 : 0xe8fbff, IS_CHAMPIONS_THEME ? 0x121a33 : IS_BETA7_TEST ? 0x48241c : 0x38515b, 2.2);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff1ce, 3.4);
sun.position.set(-35, 48, 20);
sun.castShadow = true;
applyGraphicsQuality(renderer, sun);
sun.shadow.camera.left = -55;
sun.shadow.camera.right = 55;
sun.shadow.camera.top = 55;
sun.shadow.camera.bottom = -55;
scene.add(sun);

const map = new THREE.Group();
scene.add(map);
const solids = [];
const showdownSolids = [];
let currentArenaMode = "lobby";
// 경기장 모드에 맞는 충돌·지면 판정 목록. 사커는 쇼다운 맵의 벽을 쓰면 안 된다.
function getArenaSolids() {
  if (currentArenaMode === "knockout") return knockoutSolids;
  if (currentArenaMode === "goldRush") return goldArenaSolids;
  if (currentArenaMode === "chopWood") return chopWoodSolids;
  if (currentArenaMode === "soccer") return soccerSolids;
  if (currentArenaMode === "gemGrab") return gemGrabSolids;
  return currentArenaMode === "showdown" ? showdownSolids : solids;
}
const platformMaterial = new THREE.MeshStandardMaterial({ color: OFFICIAL_THEME_1_4 ? SPRING_COLORS.paving : IS_CHAMPIONS_THEME ? 0x33467a : IS_BETA7_TEST ? 0xc59a5c : IS_BETA6_TEST ? 0xe8d19b : IS_BETA5_TEST ? 0xffd4df : 0x6a7773, roughness: 0.88 });
const trimMaterial = new THREE.MeshStandardMaterial({ color: OFFICIAL_THEME_1_4 ? SPRING_COLORS.rug : IS_CHAMPIONS_THEME ? 0xf2c14e : IS_BETA7_TEST ? 0xe0b84d : IS_BETA6_TEST ? 0x39d5d0 : IS_BETA5_TEST ? 0x76e4d4 : 0x79d5d2, roughness: 0.42, metalness: 0.25 });
const stoneMaterial = new THREE.MeshStandardMaterial({ color: OFFICIAL_THEME_1_4 ? SPRING_COLORS.stone : IS_CHAMPIONS_THEME ? 0x263a6e : IS_BETA7_TEST ? 0x5b3c2a : IS_BETA6_TEST ? 0x247fa3 : IS_BETA5_TEST ? 0x7657a8 : 0x40545a, roughness: 0.92 });

function box(x, y, z, width, height, depth, material = platformMaterial, solid = true, destructible = false, wall = false) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), material);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  map.add(mesh);
  if (solid && wall) applyBetaWallModel(mesh, width, height, depth, canvas);
  if (solid) solids.push({ x, z, halfW: width / 2, halfD: depth / 2, top: y + height / 2, mesh, destructible });
  return mesh;
}

const water = new THREE.Mesh(
  new THREE.PlaneGeometry(240, 240),
  new THREE.MeshPhysicalMaterial({
    color: OFFICIAL_THEME_1_4 ? SPRING_COLORS.grass : IS_CHAMPIONS_THEME ? 0x121a33 : IS_BETA7_TEST ? 0xb97b3f : 0x167c99,
    roughness: (IS_BETA7_TEST || IS_BETA8_TEST) ? 1 : 0.18,
    metalness: (IS_BETA7_TEST || IS_BETA8_TEST) ? 0 : 0.1,
    transparent: !IS_BETA7_TEST && !IS_BETA8_TEST,
    opacity: (IS_BETA7_TEST || IS_BETA8_TEST) ? 1 : 0.88,
  }),
);
water.rotation.x = -Math.PI / 2;
water.position.y = -2.6;
scene.add(water);

// 바닥의 실제 윤곽을 따라 방과 복도를 둘러싼다.
for (const floor of BETA_LOBBY_FLOORS) {
  const corridor = floor.width === 7 || floor.depth === 7;
  box(floor.x, floor.y, floor.z, floor.width, floor.height, floor.depth, corridor ? stoneMaterial : platformMaterial);
}
box(0, 1.53, 0, 15, 0.06, 15, trimMaterial, false);
const lobbyRoomWalls = betaLobbyWallSegments();
for (const edge of lobbyRoomWalls) {
  const thickness = .6;
  const height = 2.6;
  const middle = (edge.from + edge.to) / 2;
  const line = edge.line + edge.sign * thickness / 2;
  const mesh = box(edge.axis === "x" ? middle : line, edge.base + height / 2,
    edge.axis === "x" ? line : middle,
    edge.axis === "x" ? edge.to - edge.from + thickness : thickness,
    height, edge.axis === "z" ? edge.to - edge.from + thickness : thickness,
    stoneMaterial, true, false, true);
  // Walls block movement but must not become a floor or a dash landing surface.
  const solid = solids.at(-1);
  solid.walkable = false;
  mesh.userData.lobbyBoundary = true;
}
canvas.dataset.lobbyRoomWallCount = String(lobbyRoomWalls.length);
for(const stair of BETA_LOBBY_STAIRS)map.add(createBetaStairs(stair,canvas));
let lastSafeLobbyPosition = null;
function keepPlayerInsideLobby() {
  if (currentArenaMode !== "lobby") return;
  if (canStandInBetaLobby(player.position.x, player.position.z)) {
    lastSafeLobbyPosition = { x: player.position.x, z: player.position.z };
    return;
  }
  if (lastSafeLobbyPosition) {
    player.position.x = lastSafeLobbyPosition.x;
    player.position.z = lastSafeLobbyPosition.z;
  } else resetPlayer();
}

// 중앙 유적 기둥과 엄폐물
for (let i = 0; i < 8; i += 1) {
  const angle = (i / 8) * Math.PI * 2;
  const column = box(Math.sin(angle) * 7, 3.6, Math.cos(angle) * 7, 1.2, 4.2, 1.2, stoneMaterial);
  applyBetaObeliskModel(column, 1.2, 4.2, 1.2, canvas);
}
for (const [x, z, w, d] of [[-6,-38,5,2],[7,-42,3,5],[38,-5,2,6],[42,7,5,2],[-6,38,5,2],[7,42,3,4]]) {
  box(x, 5.5, z, w, 3, d, stoneMaterial, true, false, true);
}

// 첫 스폰 앞 시험 벽: 두 조각을 하나로 정리하고 기존 한 조각의 2.25배 길이로 확장한다.
box(0, 2.55, -4.2, 2.2 * 2.25, 2.1, 0.55, stoneMaterial, true, true, true);

function createBeta5AmusementParkDecor() {
  if (!IS_BETA5_TEST) return;
  const decor = new THREE.Group();
  decor.name = "beta5-amusement-park-decor";
  const white = new THREE.MeshStandardMaterial({ color: 0xfffbef, roughness: 0.55 });
  const pink = new THREE.MeshStandardMaterial({ color: 0xff6fae, roughness: 0.52 });
  const mint = new THREE.MeshStandardMaterial({ color: 0x65e6c4, roughness: 0.52 });
  const yellow = new THREE.MeshStandardMaterial({ color: 0xffd85e, roughness: 0.5 });
  const purple = new THREE.MeshStandardMaterial({ color: 0x8b68d8, roughness: 0.58 });
  const wheel = new THREE.Group();
  wheel.add(new THREE.Mesh(new THREE.TorusGeometry(7, 0.32, 12, 48), pink));
  for (let i = 0; i < 8; i += 1) {
    const angle = (i / 8) * Math.PI * 2;
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.12, 6.8, 0.12), white);
    spoke.position.set(Math.sin(angle) * 3.4, Math.cos(angle) * 3.4, 0);
    spoke.rotation.z = -angle;
    wheel.add(spoke);
    const cabin = new THREE.Mesh(new THREE.SphereGeometry(0.72, 14, 10), i % 2 ? mint : yellow);
    cabin.position.set(Math.sin(angle) * 7, Math.cos(angle) * 7, 0);
    wheel.add(cabin);
  }
  wheel.position.set(-18, 12, -48);
  decor.add(wheel);
  const carousel = new THREE.Group();
  const canopy = new THREE.Mesh(new THREE.ConeGeometry(6, 3.2, 16), pink);
  canopy.position.y = 6.6;
  carousel.add(canopy);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(5.3, 5.3, 0.8, 24), purple);
  base.position.y = 1.9;
  carousel.add(base);
  for (let i = 0; i < 8; i += 1) {
    const angle = (i / 8) * Math.PI * 2;
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 4.6, 8), white);
    pole.position.set(Math.sin(angle) * 3.7, 4.2, Math.cos(angle) * 3.7);
    carousel.add(pole);
  }
  carousel.position.set(47, 0, 4);
  decor.add(carousel);
  for (const [x, z, color, height] of [[-5, 10, pink, 7], [0, 11, yellow, 8.5], [5, 10, mint, 7.6]]) {
    const string = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, height - 2, 6), white);
    string.position.set(x, height / 2, z);
    const balloon = new THREE.Mesh(new THREE.SphereGeometry(0.85, 16, 12), color);
    balloon.scale.y = 1.25;
    balloon.position.set(x, height, z);
    decor.add(string, balloon);
  }
  map.add(decor);
  canvas.dataset.seasonTheme = "amusement-park";
}

createBeta5AmusementParkDecor();

const beta7AnimatedArtifacts = [];
function createBeta7AncientRuinDecor() {
  if (!IS_BETA7_TEST) return;
  const decor = new THREE.Group(); decor.name = "beta7-ancient-ruins";
  const sandstone = new THREE.MeshStandardMaterial({ color: 0xc69252, roughness: .96 });
  const lightStone = new THREE.MeshStandardMaterial({ color: 0xe0bb72, roughness: .92 });
  const darkStone = new THREE.MeshStandardMaterial({ color: 0x493027, roughness: .9 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xe6b83f, emissive: 0x5c3500, emissiveIntensity: .45, metalness: .62, roughness: .32 });
  const jewel = new THREE.MeshStandardMaterial({ color: 0x7cf5d2, emissive: 0x174f4b, emissiveIntensity: 1.7, metalness: .38, roughness: .16 });
  const addMesh = (geometry, material, x, y, z, rotationY = 0) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z); mesh.rotation.y = rotationY; mesh.castShadow = true; mesh.receiveShadow = true; decor.add(mesh); return mesh;
  };
  // 멀리 보이는 피라미드와 모래언덕으로 바다 시즌과 실루엣부터 구분한다.
  for (const [x, z, scale] of [[-37,-38,1],[39,-34,.8],[-42,37,.65]]) {
    const pyramid = new THREE.Mesh(new THREE.ConeGeometry(8 * scale, 9 * scale, 4), sandstone);
    pyramid.position.set(x, 4.5 * scale, z); pyramid.rotation.y = Math.PI / 4; decor.add(pyramid);
  }
  for (const [x, z, sx, sz] of [[-30,30,11,5],[32,31,13,6],[-31,-9,9,4],[34,-5,8,4]]) {
    const dune = addMesh(new THREE.SphereGeometry(1, 20, 10), sandstone, x, -.8, z);
    dune.scale.set(sx, 2.1, sz);
  }
  // 북쪽 신전 입구: 두 탑과 상인방, 금빛 봉인 문양.
  addMesh(new THREE.BoxGeometry(3.4, 10, 3.4), darkStone, -7, 6.3, -46);
  addMesh(new THREE.BoxGeometry(3.4, 10, 3.4), darkStone, 7, 6.3, -46);
  addMesh(new THREE.BoxGeometry(17.4, 2.5, 3.8), sandstone, 0, 11.1, -46);
  // 발굴지에는 부서진 기둥과 반쯤 드러난 석판을 둔다.
  for (const [x, z, height, lean] of [[-18,-24,5,.16],[18,-25,4,-.2],[-25,17,3.4,.32],[25,18,4.5,-.24]]) {
    const broken = addMesh(new THREE.CylinderGeometry(.75, 1, height, 8), lightStone, x, 1.5 + height / 2, z, lean);
    broken.rotation.z = lean;
    applyBetaObeliskModel(broken, 1.5, height, 1.5, canvas);
  }
  for (const [x, z] of [[-11,-11],[11,-11],[-11,11],[11,11]]) {
    const column = new THREE.Mesh(new THREE.CylinderGeometry(.75, .95, 6, 8), darkStone);
    column.position.set(x, 3, z); decor.add(column);
    applyBetaObeliskModel(column, 1.5, 6, 1.5, canvas);
    const glyph = new THREE.Mesh(new THREE.OctahedronGeometry(.28), jewel);
    glyph.position.set(x, 5.35, z); decor.add(glyph);
    beta7AnimatedArtifacts.push({ mesh: glyph, baseY: glyph.position.y, spin: .8, bob: .13 });
  }
  // 네 방향의 보석 광맥은 젬 그랩 중앙 제단으로 시선을 모은다.
  for (const [x, z] of [[0,-14],[14,0],[0,14],[-14,0]]) {
    const shard = addMesh(new THREE.OctahedronGeometry(.62, 0), jewel, x, 2.1, z);
    shard.scale.y = 1.7;
    beta7AnimatedArtifacts.push({ mesh: shard, baseY: shard.position.y, spin: 1.2, bob: .2 });
  }
  map.add(decor);
  canvas.dataset.seasonTheme = "lost-golden-ruins";
}

createBeta7AncientRuinDecor();
// Official Season 1 is Christmas themed: trees, candy canes, presents and snow in the lobby spots.
const seasonLobbyDecor = IS_OFFICIAL_SEASON ? (OFFICIAL_THEME_1_4 ? createSpringLobby(map, { petalDensity: GRAPHICS_QUALITY[gameSettings.quality].snowDensity, secondOpen: OFFICIAL_THEME_NOW >= SEASON_1_4.secondOpen }) : OFFICIAL_THEME_1_3 ? createFactoryLobby(scene, map) : OFFICIAL_THEME_1_2 ? createChampionRingLobby(scene, map) : createChristmasLobby(scene, map, { eve: OFFICIAL_THEME_1_1_1, snowDensity: GRAPHICS_QUALITY[gameSettings.quality].snowDensity })) : IS_CHAMPIONS_THEME ? createChampionsLobby(scene,map) : null;
const beta8LobbyRooms = IS_BETA8_TEST ? createBeta8LobbyRooms(map, solids) : null;
const salmonPreview = IS_BETA8_TEST ? createSalmonPreview(map, solids, canvas) : null;

const iceCreamShowdownMap = new THREE.Group();
iceCreamShowdownMap.visible = false;
scene.add(iceCreamShowdownMap);
const asphaltTileMaterial = new THREE.MeshStandardMaterial({ color: IS_CHAMPIONS_THEME ? 0x263a6e : IS_BETA7_TEST ? 0xc89c62 : IS_BETA6_TEST ? 0xe9d79e : IS_BETA5_TEST ? 0xffd8e6 : 0x252b30, roughness: 0.94 });
const concreteTileMaterial = new THREE.MeshStandardMaterial({ color: IS_CHAMPIONS_THEME ? 0x3a5291 : IS_BETA7_TEST ? 0x9c7445 : IS_BETA6_TEST ? 0x55cfd0 : IS_BETA5_TEST ? 0x8be8d8 : 0x444d54, roughness: 0.9 });
const cityWallMaterial = new THREE.MeshStandardMaterial({ color: IS_CHAMPIONS_THEME ? 0x1b2547 : IS_BETA7_TEST ? 0x4d3225 : IS_BETA6_TEST ? 0x176b8f : IS_BETA5_TEST ? 0x7455a6 : 0x65717a, roughness: 0.82 });
function showdownBox(x, y, z, width, height, depth, material = cityWallMaterial, solid = true) {
  const boundary = solid && (Math.abs(x) === 20 || Math.abs(z) === 20);
  x *= showdownProfile.scale; z *= showdownProfile.scale;
  width *= showdownProfile.scale; depth *= showdownProfile.scale;
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), material);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  iceCreamShowdownMap.add(mesh);
  mesh.userData.showdownBoundary = boundary;
  if (solid) applyBetaWallModel(mesh, width, height, depth, canvas);
  if (solid) showdownSolids.push({ x, z, halfW: width / 2, halfD: depth / 2, top: y + height / 2, mesh });
  return mesh;
}
for (let x = -4; x < 4; x += 1) {
  for (let z = -4; z < 4; z += 1) {
    showdownBox(x * 5 + 2.5, 1.5, z * 5 + 2.5, 5, 0.12, 5, (x + z) % 2 ? asphaltTileMaterial : concreteTileMaterial, false);
  }
}
showdownSolids.push({ x: 0, z: 0, halfW: showdownProfile.halfSize, halfD: showdownProfile.halfSize, top: 1.56, mesh: iceCreamShowdownMap });
for (const [x, z, w, d] of [[0,-20,40,1], [0,20,40,1], [-20,0,1,40], [20,0,1,40], [-8,-7,7,2], [8,7,7,2], [-8,8,2,7], [8,-8,2,7], [0,0,5,2]]) {
  showdownBox(x, 2.55, z, w, 2, d);
}
if (IS_BETA5_TEST) {
  const stripePink = new THREE.MeshStandardMaterial({ color: 0xff6fae, roughness: 0.55 });
  const stripeYellow = new THREE.MeshStandardMaterial({ color: 0xffd85e, roughness: 0.55 });
  const lampMaterial = new THREE.MeshStandardMaterial({ color: 0xfff8dc, emissive: 0xffc85a, emissiveIntensity: 1.4 });
  // 놀이공원 광장 안내선과 조명. 전투 충돌에는 포함하지 않는다.
  for (const z of [-15, -5, 5, 15]) {
    showdownBox(0, 1.59, z, 32, 0.035, 0.32, z % 10 === 5 ? stripePink : stripeYellow, false);
  }
  for (const [x, z] of [[-17,-17], [17,-17], [-17,17], [17,17]]) {
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.48, 14, 10), lampMaterial);
    lamp.position.set(x, 4.1, z);
    iceCreamShowdownMap.add(lamp);
  }
  iceCreamShowdownMap.userData.theme = "amusement-park";
}
if (IS_BETA7_TEST) {
  const tombGold = new THREE.MeshStandardMaterial({ color: 0xd9a83e, metalness: 0.42, roughness: 0.42 });
  const tombGem = new THREE.MeshStandardMaterial({ color: 0x56efd2, emissive: 0x0b9c87, emissiveIntensity: 1.8, roughness: 0.22 });
  const tombStone = new THREE.MeshStandardMaterial({ color: 0x72502f, roughness: 0.94 });
  // 왕의 무덤 쇼다운: 모서리 석관과 중앙 의식 문양으로 일반 전장과 구분한다.
  for (const [x, z] of [[-14, -14], [14, -14], [-14, 14], [14, 14]]) {
    showdownBox(x, 2.05, z, 4.2, 1.05, 2.2, tombStone, false);
    showdownBox(x, 2.66, z, 3.5, 0.22, 1.55, tombGold, false);
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), tombGem);
    gem.position.set(x, 3.35, z);
    iceCreamShowdownMap.add(gem);
    beta7AnimatedArtifacts.push({ mesh: gem, baseY: gem.position.y, spin: 1.4, bob: 0.14 });
  }
  iceCreamShowdownMap.userData.theme = "royal-tomb";
}
const TRAINING_AREA_CENTER = Object.freeze({ x: -40, z: 0 });
const TRAINING_TELEPORT_POINT = Object.freeze({ x: -40, y: 6.25, z: 10 });
const testTargets = [];
function createTestTarget(x, z, { ally = false } = {}) {
  const target = new THREE.Group();
  const mesh = new THREE.Mesh(
    ally ? new THREE.CylinderGeometry(0.42, 0.5, 1.25, 20) : new THREE.CapsuleGeometry(0.38, 0.75, 4, 8),
    new THREE.MeshStandardMaterial({ color: ally ? 0x64b5ff : 0xf4d36a, roughness: 0.65 }),
  );
  mesh.position.y = 0.78;
  mesh.castShadow = true;
  target.add(mesh);
  const targetGround = groundHeightAt(x, z);
  target.position.set(x, targetGround > -5 ? targetGround + 0.05 : 1.55, z);
  target.userData.health = 6000;
  target.userData.mesh = mesh;
  target.userData.kind = "jjajjal";
  target.userData.isAlly = ally;
  target.userData.maxHealth = 6000;
  target.userData.deadPosition = target.position.clone();
  target.userData.baseScale = 1;
  target.userData.healthBar = createGoldRushHealthBar(ally ? 2.15 : 2.05);
  target.add(target.userData.healthBar);
  updateGoldRushHealthBar(target.userData.healthBar, target.userData.health, target.userData.maxHealth);
  scene.add(target);
  testTargets.push(target);
}
createTestTarget(-1.4, -2.4);
createTestTarget(0, -3.2);
createTestTarget(1.4, -2.4);
for (const x of [-47, -44, -41, -38, -35]) {
  for (const z of [-7, -3, 3, 7]) createTestTarget(x, z);
}
createTestTarget(-2.2, 1.5, { ally: true });
createTestTarget(2.2, 1.5, { ally: true });

function createAttackRobot(x, z) {
  const robot = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0x566273, metalness: 0.7, roughness: 0.28 });
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0xff4c55 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.15, 0.65), bodyMat);
  body.position.y = 0.85;
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.55, 0.58), bodyMat);
  head.position.y = 1.7;
  const eye = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.1, 0.04), eyeMat);
  eye.position.set(0, 1.72, 0.3);
  robot.add(body, head, eye);
  const ground = groundHeightAt(x, z);
  robot.position.set(x, ground > -5 ? ground + 0.05 : 1.55, z);
  robot.userData.health = 9000;
  robot.userData.maxHealth = 9000;
  robot.userData.mesh = body;
  robot.userData.kind = "attackRobot";
  robot.userData.isRobot = true;
  robot.userData.nextAttackAt = 2.5;
  robot.userData.nextRegenAt = 0;
  robot.userData.lastCombatAt = -Infinity;
  robot.userData.baseScale = 1;
  robot.userData.healthBar = createGoldRushHealthBar(2.45);
  robot.add(robot.userData.healthBar);
  updateGoldRushHealthBar(robot.userData.healthBar, robot.userData.health, robot.userData.maxHealth);
  scene.add(robot);
  testTargets.push(robot);
  return robot;
}

const attackRobot = createAttackRobot(9, -8);
canvas.dataset.testTargetCount = String(testTargets.length);

// 훈련장 텔레포트 도착점을 표식하는 포털


function createAlphaBoss() {
  const boss = new THREE.Group();
  const bossMaterial = new THREE.MeshStandardMaterial({ color: 0x74151b, roughness: 0.62 });
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(1.8, 3.2, 7, 12), bossMaterial);
  torso.position.y = 3.1;
  torso.castShadow = true;
  boss.add(torso);
  const head = new THREE.Mesh(new THREE.SphereGeometry(2.05, 18, 14), bossMaterial);
  head.position.y = 6.35;
  head.castShadow = true;
  boss.add(head);
  for (const side of [-1, 1]) {
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.55, 2.6, 5, 9), bossMaterial);
    arm.position.set(side * 2.15, 3.1, 0);
    arm.rotation.z = side * -0.18;
    arm.castShadow = true;
    boss.add(arm);
  }
  const hornMaterial = new THREE.MeshStandardMaterial({ color: 0xff6848, emissive: 0x7e160c, emissiveIntensity: 1.2 });
  for (const side of [-1, 1]) {
    const horn = new THREE.Mesh(new THREE.ConeGeometry(0.38, 1.5, 7), hornMaterial);
    horn.position.set(side * 0.9, 8.1, 0);
    horn.rotation.z = side * -0.22;
    boss.add(horn);
  }
  boss.position.set(0, 4.8, -40);
  boss.scale.setScalar(0.72);
  boss.userData.health = 120000;
  boss.userData.maxHealth = 120000;
  boss.userData.healthBar = createGoldRushHealthBar(9.7, 256);
  boss.userData.healthBar.scale.set(3, 1.5, 1);
  boss.add(boss.userData.healthBar);
  updateGoldRushHealthBar(boss.userData.healthBar, boss.userData.health, boss.userData.maxHealth);
  boss.userData.mesh = torso;
  boss.userData.kind = "alphaBoss";
  boss.userData.baseScale = 0.72;
  boss.userData.deadPosition = boss.position.clone();
  // 12.17: a defeated boss is summoned anew at this spot (full health, no revive shield); knockback cannot push it through walls.
  boss.userData.spawnPosition = boss.position.clone();
  boss.userData.wallRadius = 1.3;
  boss.userData.safeX = boss.position.x; boss.userData.safeZ = boss.position.z;
  scene.add(boss);
  testTargets.push(boss);
  return boss;
}
const alphaBoss = createAlphaBoss();
canvas.dataset.alphaEnemies = "jjajjal:3,bossHp:120000";

const player = new THREE.Group();
const betaUltimateGuide = createAimGuide(THREE,scene,0xffdf65);
const betaCyanGuide = createAimGuide(THREE,scene);
const attackAimIndicator = new THREE.Group();
const attackAimBeam = new THREE.Mesh(
  new THREE.PlaneGeometry(1, 1),
  new THREE.MeshBasicMaterial({
    color: 0xffffff, transparent: true, opacity: 0.5,
    toneMapped: false,
    side: THREE.DoubleSide, depthWrite: false, depthTest: true,
  }),
);
attackAimBeam.rotation.x = -Math.PI / 2;
attackAimBeam.renderOrder = 0;
attackAimIndicator.add(attackAimBeam);
const redAimSideBeams = [-20, 20].map((degrees) => degrees * (Math.PI / 180)).map((angle) => {
  const beam = new THREE.Mesh(
    new THREE.BufferGeometry(),
    new THREE.MeshBasicMaterial({
      color: 0xffffff, transparent: true, opacity: 0.58,
      toneMapped: false, side: THREE.DoubleSide, depthWrite: false, depthTest: true,
    }),
  );
  beam.position.y = 0.004;
  beam.visible = false;
  beam.userData.aimAngle = angle;
  attackAimIndicator.add(beam);
  return beam;
});
function updateRedAimSideBeam(beam, endpoint, width) {
  const { startX, startZ, endX, endZ } = endpoint;
  const deltaX = endX - startX;
  const deltaZ = endZ - startZ;
  const length = Math.max(0.001, Math.hypot(deltaX, deltaZ));
  const sideX = deltaZ / length * width / 2;
  const sideZ = -deltaX / length * width / 2;
  beam.geometry.setAttribute("position", new THREE.Float32BufferAttribute([
    startX - sideX, 0, startZ - sideZ,
    startX + sideX, 0, startZ + sideZ,
    endX + sideX, 0, endZ + sideZ,
    endX - sideX, 0, endZ - sideZ,
  ], 3));
  beam.geometry.setIndex([0, 1, 2, 0, 2, 3]);
  beam.geometry.computeBoundingSphere();
}
// 근접(펀치) 캐릭터는 직선 대신 사정거리 원형 가이드를 쓴다
const attackAimRing = new THREE.Mesh(
  new THREE.RingGeometry(0.92, 1, 48),
  new THREE.MeshBasicMaterial({
    color: 0xffffff, transparent: true, opacity: 0.42,
    toneMapped: false,
    side: THREE.DoubleSide, depthWrite: false, depthTest: true,
  }),
);
attackAimRing.rotation.x = -Math.PI / 2;
attackAimRing.renderOrder = 0;
attackAimRing.visible = false;
attackAimIndicator.add(attackAimRing);
const attackAimHexes = createHexAim();
attackAimIndicator.add(attackAimHexes);
// 부채꼴(각도) 공격은 반경뿐 아니라 실제 사격 각도까지 파이 모양으로 보여준다
function buildFanShape(halfAngle, range, segments = 24) {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  for (let i = 0; i <= segments; i += 1) {
    const angle = -halfAngle + (2 * halfAngle) * (i / segments);
    // rotation.x = -90°로 눕히면 로컬 +Y가 월드 -Z로 매핑되므로 부호를 뒤집어야 정면을 향한다
    shape.lineTo(Math.sin(angle) * range, -Math.cos(angle) * range);
  }
  shape.lineTo(0, 0);
  return shape;
}
const attackAimFan = new THREE.Mesh(
  new THREE.ShapeGeometry(buildFanShape(0.01, 1)),
  new THREE.MeshBasicMaterial({
    color: 0xffffff, transparent: true, opacity: 0.32,
    toneMapped: false,
    side: THREE.DoubleSide, depthWrite: false, depthTest: true,
  }),
);
attackAimFan.rotation.x = -Math.PI / 2;
attackAimFan.renderOrder = 0;
attackAimFan.visible = false;
attackAimIndicator.add(attackAimFan);
attackAimIndicator.position.y = 0.12;
player.add(attackAimIndicator);
const mintUltimateAimIndicator = new THREE.Group();
const mintUltimateAimBeam = new THREE.Mesh(
  new THREE.PlaneGeometry(0.3, BETA_CHARACTERS.mint.special.castRange),
  new THREE.MeshBasicMaterial({
    color: 0xffffff, transparent: true, opacity: 0.58,
    toneMapped: false, side: THREE.DoubleSide, depthWrite: false, depthTest: true,
  }),
);
mintUltimateAimBeam.rotation.x = -Math.PI / 2;
mintUltimateAimBeam.position.z = BETA_CHARACTERS.mint.special.castRange / 2;
mintUltimateAimIndicator.add(mintUltimateAimBeam);
const mintUltimateAimRing = new THREE.Mesh(
  new THREE.RingGeometry(
    Math.max(0.1, BETA_CHARACTERS.mint.special.radius - 0.16),
    BETA_CHARACTERS.mint.special.radius,
    56,
  ),
  new THREE.MeshBasicMaterial({
    color: 0xa9fff0, transparent: true, opacity: 0.72,
    toneMapped: false, side: THREE.DoubleSide, depthWrite: false, depthTest: true,
  }),
);
mintUltimateAimRing.rotation.x = -Math.PI / 2;
mintUltimateAimRing.position.z = BETA_CHARACTERS.mint.special.castRange;
mintUltimateAimIndicator.add(mintUltimateAimRing);
mintUltimateAimIndicator.position.y = 0.15;
mintUltimateAimIndicator.visible = false;
player.add(mintUltimateAimIndicator);
const ivoryUltimateAimIndicator = new THREE.Group();
const ivoryUltimateAimBeam = new THREE.Mesh(
  new THREE.PlaneGeometry(0.34, BETA_CHARACTERS.ivory.ultimate.castRange),
  new THREE.MeshBasicMaterial({ color: 0xdff8ff, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false }),
);
ivoryUltimateAimBeam.rotation.x = -Math.PI / 2;
ivoryUltimateAimBeam.position.z = BETA_CHARACTERS.ivory.ultimate.castRange / 2;
ivoryUltimateAimIndicator.add(ivoryUltimateAimBeam);
for (const angle of [Math.PI / 4, -Math.PI / 4]) {
  const arm = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 3.8), ivoryUltimateAimBeam.material);
  arm.rotation.x = -Math.PI / 2;
  arm.rotation.z = angle;
  arm.position.z = BETA_CHARACTERS.ivory.ultimate.castRange;
  ivoryUltimateAimIndicator.add(arm);
}
ivoryUltimateAimIndicator.position.y = 0.14;
ivoryUltimateAimIndicator.visible = false;
player.add(ivoryUltimateAimIndicator);
const THROW_AIM_MIN_RANGE = 0;
let ivoryAttackAimRange = BETA_CHARACTERS.ivory.iceCreamRange;
let haciendaAimRange = HACIENDA.attackRange, creamAimRange = CREAM.attackRange, oliveAimRange = OLIVE.ultimate.range;
let ivoryUltimateAimRange = BETA_CHARACTERS.ivory.ultimate.castRange;

function updateIvoryThrowAimVisuals() {
  if (betaState.selectedCharacter !== "ivory") return;
  attackAimBeam.scale.set(0.42, ivoryAttackAimRange, 1);
  attackAimBeam.position.z = ivoryAttackAimRange / 2;
  ivoryUltimateAimBeam.scale.y = ivoryUltimateAimRange / BETA_CHARACTERS.ivory.ultimate.castRange;
  ivoryUltimateAimBeam.position.z = ivoryUltimateAimRange / 2;
  for (let i = 1; i < ivoryUltimateAimIndicator.children.length; i += 1) {
    ivoryUltimateAimIndicator.children[i].position.z = ivoryUltimateAimRange;
  }
  canvas.dataset.throwAimRange = ivoryAttackAimRange.toFixed(2);
  canvas.dataset.ultimateThrowAimRange = ivoryUltimateAimRange.toFixed(2);
}
const bodyMat = new THREE.MeshStandardMaterial({ color: 0xef3c58, roughness: 0.55 });
const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.7, 1.2, 5, 10), bodyMat);
body.position.y = 1.2;
body.castShadow = true;
player.add(body);
const visor = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.28, 0.18), new THREE.MeshStandardMaterial({ color: 0x8cecff, emissive: 0x256879 }));
visor.position.set(0, 1.62, -0.64);
player.add(visor);
scene.add(player);
let crown = createHighPolyCrown();
fitCrownToHead(crown, 2.5);
crown.visible = false;
player.add(crown);
const skinAccessory = new THREE.Group();
player.add(skinAccessory);
const characterLoader = createModelCache(modelLoading.manager);
const transformModels = createTransformModels({ THREE, loader: createModelLoader(), clone: skeletonClone, enableCrimson: IS_OFFICIAL_TEST });
const staticCharacterLoader = lightFbxLoader(new FBXLoader(modelLoading.manager), characterLoader);
// The character page loads its preview without the loading screen, so the model is already there when the player selects it.
const previewCharacterLoader = createModelCache();
const staticPreviewCharacterLoader = lightFbxLoader(new FBXLoader(), previewCharacterLoader);
let activeCharacterModel = null;
let activeCharacterMixer = null;
let activeCharacterAction = null;
let activeCharacterWasMoving = false;
let activeCharacterMotion = null;
let modelAttackMotionTime = -1;
let modelAttackCharacter = null;
let modelAttackPoseRestore = [];
let characterLoadToken = 0;
let betaToonGradient = null;

function getBetaToonGradient() {
  if (betaToonGradient) return betaToonGradient;
  const gradientCanvas = document.createElement("canvas");
  gradientCanvas.width = 4;
  gradientCanvas.height = 1;
  const context = gradientCanvas.getContext("2d");
  for (const [index, shade] of [45, 115, 190, 255].entries()) {
    context.fillStyle = `rgb(${shade},${shade},${shade})`;
    context.fillRect(index, 0, 1, 1);
  }
  betaToonGradient = new THREE.CanvasTexture(gradientCanvas);
  betaToonGradient.minFilter = THREE.NearestFilter;
  betaToonGradient.magFilter = THREE.NearestFilter;
  betaToonGradient.generateMipmaps = false;
  return betaToonGradient;
}

function applyBetaToonRendering(model, characterId) {
  const gradientMap = getBetaToonGradient();
  const meshes = [];
  model.traverse((child) => {
    if (child.isMesh) meshes.push(child);
  });
  for (const mesh of meshes) {
    if (mesh.name.startsWith("GreenTShirt")) continue;
    const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    const toonMaterials = materials.map((material) => {
      const toon = new THREE.MeshToonMaterial({
      map: material.map || null,
      color: material.color?.clone() || new THREE.Color(0xffffff),
      gradientMap,
      transparent: material.transparent || false,
      opacity: material.opacity ?? 1,
      alphaTest: material.alphaTest || 0,
      side: material.side,
      });
      if (material.emissive && toon.emissive) {
        toon.emissive.copy(material.emissive);
        toon.emissiveIntensity = material.emissiveIntensity ?? 1;
      }
      return toon;
    });
    mesh.material = toonMaterials.length === 1 ? toonMaterials[0] : toonMaterials;
    if (characterId === "blue") continue;
    if (!mesh.isSkinnedMesh) continue;
    const outline = new THREE.SkinnedMesh(
      mesh.geometry,
      new THREE.MeshBasicMaterial({
        color: 0x172129,
        side: THREE.BackSide,
        transparent: true,
        opacity: 0.72,
      }),
    );
    outline.bind(mesh.skeleton, mesh.bindMatrix);
    outline.scale.setScalar(1.025);
    outline.frustumCulled = false;
    outline.renderOrder = -1;
    mesh.parent.add(outline);
  }
  model.userData.cartoonRendered = true;
}

const skinTintTextureCache = new Map();

// beta2_gold_* 스킨용 텍스처 리컬러. 채도가 낮은(회색조) 픽셀은 그대로 두고
// 채도가 높은(캐릭터 피부색) 픽셀만 목표 색으로 바꿔서, map을 통째로 떼는 것과
// 달리 같은 텍스처에 같이 그려진 눈동자·흰자·입 같은 얼굴 디테일을 보존한다.
function recolorSkinTintTexture(texture, targetHex) {
  if (!texture?.image) return texture;
  const cacheKey = `${texture.uuid}:${targetHex}`;
  if (skinTintTextureCache.has(cacheKey)) return skinTintTextureCache.get(cacheKey);
  const source = texture.image;
  const canvas = document.createElement("canvas");
  canvas.width = source.width;
  canvas.height = source.height;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  context.drawImage(source, 0, 0);
  const image = context.getImageData(0, 0, canvas.width, canvas.height);
  const target = new THREE.Color(targetHex).convertLinearToSRGB();
  const tr = target.r * 255;
  const tg = target.g * 255;
  const tb = target.b * 255;
  for (let i = 0; i < image.data.length; i += 4) {
    const r = image.data[i];
    const g = image.data[i + 1];
    const b = image.data[i + 2];
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const saturation = max === 0 ? 0 : (max - min) / max;
    // 눈동자/눈썹/입처럼 어둡거나 흰색에 가까운 얼굴 디테일은 스킨 색에서 제외한다.
    if (max < 92 || (min > 184 && saturation < 0.3) || saturation < 0.18) continue;
    const shade = THREE.MathUtils.clamp(max / 220, 0.3, 1.3);
    image.data[i] = Math.min(255, tr * shade);
    image.data[i + 1] = Math.min(255, tg * shade);
    image.data[i + 2] = Math.min(255, tb * shade);
  }
  context.putImageData(image, 0, 0);
  const recolored = texture.clone();
  recolored.source = new THREE.Source(canvas);
  recolored.needsUpdate = true;
  skinTintTextureCache.set(cacheKey, recolored);
  return recolored;
}

function applySkinPaletteToModel(model, characterId, skinId = betaState.selectedSkins[characterId] || "") {
  if (ENGINE_PRACTICE_CHARACTERS.has(characterId) || authoredModelSkin(characterId, skinId)) return;
  // 시즌 6 모델 교체형 스킨은 자체 텍스처를 쓰는 완전히 다른 모델이므로
  // 시안 공유 리그 재색칠(baseCharacterTint) 로직을 건너뛴다.
  if (SEASON6_MODEL_SKINS[characterId]?.skinId === skinId || SEASON7_MODEL_SKINS[characterId]?.skinId === skinId || SEASON8_MODEL_SKINS[characterId]?.skinId === skinId) return;
  const baseCharacterTintHex = characterId === "crimson" ? 0xa00000 : characterId === "gold" ? 0xffd700 : characterId === "chartreuse" ? 0xc1f80a : characterId === "raspberry" ? 0xd6336c : null;
  const baseCharacterTint = baseCharacterTintHex ? new THREE.Color(baseCharacterTintHex) : null;
  // beta2_gold_* 원래 색값은 캐릭터 기본색(노랑/주황)과 거의 같아서 토큰 셰이딩에서
  // 구별이 안 됐다 — 뚜렷한 골드 톤 + emissive 글로우로 대체.
  const tintHex = {
    beta_red_orange: 0xb3261e,
    beta2_gold_orange: 0xb8720a,
    beta2_gold_yellow: 0xd9a520,
  }[skinId];
  const tint = tintHex ? new THREE.Color(tintHex) : null;
  const isGoldSkin = skinId.startsWith("beta2_gold_");
  const emissiveHex = skinId === "beta2_gold_orange" ? 0x4a2a00 : skinId === "beta2_gold_yellow" ? 0x3d2600 : null;
  model.traverse((child) => {
    if (!child.isMesh) return;
    const materials = Array.isArray(child.material) ? child.material : [child.material];
    for (const material of materials) {
      if (!material?.color) continue;
      if (baseCharacterTint) {
        // Shared Cyan GLB의 얼굴/눈 텍스처는 보존하고, 채도 높은 몸체 픽셀만 재색칠한다.
        material.userData.baseSkinMap ??= material.map;
        material.map = recolorSkinTintTexture(material.userData.baseSkinMap, baseCharacterTintHex);
        material.color.set(0xffffff);
        if ("emissive" in material) {
          if (characterId === "gold") {
            material.emissive.set(0xffd700);
            material.emissiveIntensity = 0.16;
          } else {
            material.emissive.set(0x000000);
            material.emissiveIntensity = 0;
          }
        }
        continue;
      }
      if (material.isMeshBasicMaterial) continue;
      material.userData.baseSkinColor ??= material.color.clone();
      if ("baseSkinMap" in material.userData === false) material.userData.baseSkinMap = material.map;
      // color는 map 위에 곱해지는 값이라, 이미 색이 칠해진 텍스처 위에 lerp만 하면
      // "살짝 어두운 원래 색"이 될 뿐 골드로 안 바뀐다. map을 통째로 떼면 같은
      // 텍스처에 같이 그려진 눈동자·흰자·입까지 사라지므로, 채도 높은 픽셀만
      // 다시 칠한 텍스처로 교체한다.
      if (isGoldSkin && tint && material.userData.baseSkinMap) {
        material.map = recolorSkinTintTexture(material.userData.baseSkinMap, tint.getHex());
        material.color.set(0xffffff);
      } else if (isGoldSkin && tint) {
        material.map = material.userData.baseSkinMap;
        material.color.copy(tint);
      } else {
        material.map = material.userData.baseSkinMap;
        material.color.copy(material.userData.baseSkinColor);
        if (tint) material.color.lerp(tint, 0.75);
      }
      if ("emissive" in material) {
        material.userData.baseSkinEmissive ??= material.emissive.clone();
        if (emissiveHex) {
          material.emissive.set(emissiveHex);
          material.emissiveIntensity = skinId === "beta2_gold_orange" ? 0.65 : 0.5;
        } else {
          material.emissive.copy(material.userData.baseSkinEmissive);
        }
      }
    }
  });
}

function refreshActiveCharacterSkinPalette() {
  if (activeCharacterMotion) {
    for (const model of Object.values(activeCharacterMotion.scenes)) {
      applySkinPaletteToModel(model, activeCharacterMotion.characterId);
    }
    return;
  }
  if (activeCharacterModel) applySkinPaletteToModel(activeCharacterModel, betaState.selectedCharacter);
}

function addBlueScarf(model) {
  const material = new THREE.MeshStandardMaterial({
    color: 0x55cfff,
    roughness: 0.82,
  });
  const parts = [];
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.055, 24, 96), material);
  collar.name = "BlueScarfCollar";
  collar.rotation.x = Math.PI / 2;
  collar.position.set(0, 0.57, 0.005);
  parts.push(collar);

  const knot = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 15), material);
  knot.name = "BlueScarfKnot";
  knot.position.set(0.068, 0.556, 0.16);
  knot.scale.set(0.04, 0.034, 0.03);
  parts.push(knot);

  const createTail = (name, xStart, yStart, zStart, length, sway, phase) => {
    const segments = 80;
    const sides = 14;
    const positions = [];
    const indices = [];
    for (let ring = 0; ring <= segments; ring += 1) {
      const t = ring / segments;
      const centerX = xStart + sway * Math.sin(Math.PI * t + phase) + 0.018 * t;
      const centerY = yStart + 0.012 * Math.sin(Math.PI * 1.4 * t + phase);
      const centerZ = zStart - length * t;
      const width = 0.0225 * (1 - 0.62 * t);
      const depth = 0.0095 * (1 - 0.48 * t);
      for (let side = 0; side < sides; side += 1) {
        const angle = Math.PI * 2 * side / sides;
        positions.push(
          centerX + width * Math.cos(angle),
          centerZ,
          -(centerY + depth * Math.sin(angle)),
        );
      }
    }
    for (let ring = 0; ring < segments; ring += 1) {
      for (let side = 0; side < sides; side += 1) {
        const current = ring * sides + side;
        const nextSide = ring * sides + (side + 1) % sides;
        const upper = (ring + 1) * sides + side;
        const upperNext = (ring + 1) * sides + (side + 1) % sides;
        indices.push(current, nextSide, upperNext, current, upperNext, upper);
      }
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    const tail = new THREE.Mesh(geometry, material);
    tail.name = name;
    return tail;
  };
  parts.push(createTail("BlueScarfLongTail", 0.073, -0.16, 0.548, 0.30, 0.032, 0));
  parts.push(createTail("BlueScarfShortTail", 0.053, -0.135, 0.543, 0.23, -0.024, 0.8));
  const scarf = new THREE.Group();
  scarf.name = "BlueScarf";
  for (const part of parts) {
    part.castShadow = true;
    part.receiveShadow = true;
    scarf.add(part);
  }
  model.add(scarf);

  let neckBone = null;
  model.traverse((child) => {
    if (child.isBone && child.name === "CC_Base_NeckTwist02") neckBone = child;
  });
  if (neckBone) {
    model.updateWorldMatrix(true, true);
    neckBone.attach(scarf);
  }
}

// Raspberry wears the shared Cyan rig; a ribbon bow with climbing vines and berries marks the
// silhouette from the original design. Built in rig space, then attached to the head bone.
function addRaspberryBow(model) {
  model.updateWorldMatrix(true, true);
  const box = new THREE.Box3().setFromObject(model, true);
  const height = box.max.y - box.min.y, top = box.max.y, cx = (box.min.x + box.max.x) / 2, cz = (box.min.z + box.max.z) / 2;
  const unit = height / 2.7;
  const ribbon = new THREE.MeshStandardMaterial({ color: 0x8a1f45, roughness: .55 });
  const vine = new THREE.MeshStandardMaterial({ color: 0x4caf50, roughness: .7 });
  const berry = new THREE.MeshStandardMaterial({ color: 0xff5c8a, roughness: .45 });
  const bow = new THREE.Group(); bow.name = "RaspberryBow";
  const knot = new THREE.Mesh(new THREE.SphereGeometry(.09 * unit, 12, 10), ribbon);
  bow.add(knot);
  for (const side of [-1, 1]) {
    const loop = new THREE.Mesh(new THREE.TorusGeometry(.16 * unit, .055 * unit, 8, 20), ribbon);
    loop.position.set(side * .2 * unit, .04 * unit, 0); loop.scale.set(1, .75, .55);
    bow.add(loop);
    const stem = new THREE.Mesh(new THREE.TorusGeometry(.2 * unit, .012 * unit, 5, 18, Math.PI), vine);
    stem.position.set(side * .22 * unit, .02 * unit, -.05 * unit); stem.rotation.z = side > 0 ? 0 : Math.PI;
    bow.add(stem);
    for (let i = 0; i < 3; i++) {
      const drupelet = new THREE.Mesh(new THREE.SphereGeometry(.035 * unit, 8, 6), berry);
      drupelet.position.set(side * (.32 + (i % 2) * .04) * unit, (.12 - i * .04) * unit, .06 * unit);
      bow.add(drupelet);
    }
  }
  bow.position.set(cx, top - .02 * unit, cz);
  for (const part of bow.children) { part.castShadow = true; }
  model.add(bow);
  let headBone = null;
  model.traverse(child => { if (child.isBone && /^(CC_Base_Head|mixamorigHead|Head)$/.test(child.name)) headBone = child; });
  if (headBone) { model.updateWorldMatrix(true, true); headBone.attach(bow); }
}

// 플레이어 모델은 고를 때마다 새로 읽으므로, 뺀 모델의 GPU 메모리를 돌려준다.
// 다른 곳과 함께 쓰는 자원이 섞여 있어도 three.js가 다음에 그릴 때 다시 올린다.
function releaseModelMemory(model) {
  model.traverse(part => {
    if (!part.isMesh) return;
    part.geometry?.dispose();
    part.skeleton?.dispose();
    for (const material of [part.material].flat()) {
      if (!material) continue;
      for (const value of Object.values(material)) if (value?.isTexture) value.dispose();
      // 다시 칠한 텍스처(크림슨·골드 등)는 원본 텍스처마다 하나씩 저장되므로 함께 비운다.
      const base = material.userData.baseSkinMap;
      if (base) { for (const key of skinTintTextureCache.keys()) if (key.startsWith(`${base.uuid}:`)) skinTintTextureCache.delete(key); base.dispose(); }
      material.dispose();
    }
  });
}

function clearCharacterModel() {
  clearAzureWave();
  if (activeCharacterModel) { player.remove(activeCharacterModel); releaseModelMemory(activeCharacterModel); }
  activeCharacterModel = null;
  activeCharacterMixer = null;
  activeCharacterAction = null;
  activeCharacterWasMoving = false;
  activeCharacterMotion = null;
  modelAttackMotionTime = -1;
  modelAttackCharacter = null;
  modelAttackPoseRestore = [];
  canvas.dataset.characterModel = "primitive";
}

function prepareCharacterScene(model, characterId, skinId = betaState.selectedSkins[characterId] || "") {
  if (CLASSIC_LOCOMOTION[characterId] && !skinId) return prepareSeasonSkin(model);
  if (ENGINE_PRACTICE_CHARACTERS.has(characterId) || authoredModelSkin(characterId, skinId)) return prepareSeasonSkin(model);
  const wearsSeason6ModelSkin = SEASON6_MODEL_SKINS[characterId]?.skinId === skinId;
  const wearsSeason7ModelSkin = SEASON7_MODEL_SKINS[characterId]?.skinId === skinId;
  const wearsCustomModelSkin = wearsSeason6ModelSkin || wearsSeason7ModelSkin || SEASON8_MODEL_SKINS[characterId]?.skinId === skinId;
  const usesFbxRig = characterId === "mint" || characterId === "azure" || characterId === "crystal" || characterId === "lavender"
    || (characterId === "pink" && skinId === "beta5_pink_cotton_candy")
    || wearsCustomModelSkin;
  if (wearsCustomModelSkin || characterId === "lavender") {
    const previewSpheres = [];
    model.traverse((part) => {
      if (part.isMesh && /^Icosphere(?:\.\d+)?$/i.test(part.name)) previewSpheres.push(part);
    });
    for (const sphere of previewSpheres) sphere.removeFromParent();
  }
  // Meshy FBX는 Z-up으로 제작됐다. 게임은 Y-up 좌표계를 쓰므로
  // 바닥에 눕지 않게 변환을 먼저 적용한 뒤 크기와 발 위치를 계산한다.
  // 시즌 6 모델 교체 스킨은 FBXLoader가 이미 Y-up으로 변환해 주므로
  // (원본 FBX의 up-axis 메타데이터가 다름) 추가 회전을 적용하지 않는다.
  if (usesFbxRig && !wearsCustomModelSkin && !["crystal", "lavender"].includes(characterId)) model.rotateX(-Math.PI / 2);
  if (characterId === "salmon") model.name = "salmon-player-model";
  if (characterId === "blue" && !wearsSeason7ModelSkin) addBlueScarf(model);
  // Raspberry GLB already contains the Blender ribbon, vines and rifle.
  if (["red", "orange", "yellow", "blue", "green", "cyan", "pink", "purple", "ivory", "crimson", "gold", "chartreuse", "mint", "crystal", "lavender"].includes(characterId) || wearsCustomModelSkin) {
    applyBetaToonRendering(model, characterId);
  }
  applySkinPaletteToModel(model, characterId, skinId);
  // Skinned FBX needs a precise bound after axis conversion. The default
  // approximate bound keeps the pre-rotation Y/Z extents and over-scales
  // Mint by roughly 2.56x while also producing the wrong center offset.
  model.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(model, true);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  // Mint has a deliberately oversized head, unlike the older narrow-body
  // rigs. Keep its visual footprint close to the actual player hit area.
  const targetHeight = 2.7;
  const scale = targetHeight / Math.max(size.y, 0.001);
  const horizontalScale = characterId === "ivory" && !wearsCustomModelSkin ? 1.3 : 1;
  const verticalScale = characterId === "ivory" && !wearsCustomModelSkin ? 1.3 : 1;
  // FBX animation tracks may write to Mint's root position. Keep alignment
  // on a parent pivot so the model remains centered on its aim origin and
  // grounded even while a clip updates the source root.
  const sceneRoot = usesFbxRig ? new THREE.Group() : model;
  if (usesFbxRig) {
    sceneRoot.position.set(-center.x * scale, -box.min.y * scale, -center.z * scale);
    sceneRoot.scale.setScalar(scale);
    sceneRoot.add(model);
  } else {
    model.scale.set(
      scale * horizontalScale,
      scale * verticalScale,
      scale * horizontalScale,
    );
    model.position.set(
      -center.x * scale * horizontalScale,
      -box.min.y * scale * verticalScale,
      -center.z * scale * horizontalScale,
    );
    model.rotation.y = 0;
  }
  model.traverse((child) => {
    if (!child.isMesh) return;
    child.castShadow = true;
    child.receiveShadow = true;
    child.frustumCulled = false;
  });
  return sceneRoot;
}

const SEASON6_MODEL_SKINS = {
  cyan: { skinId: "beta6_cyan_aqua_scout", folder: "cyan/skins/aqua-scout" },
  chartreuse: { skinId: "beta6_chartreuse_pufferfish_boy", folder: "chartreuse/skins/pufferfish-boy" },
  orange: { skinId: "beta6_orange_citrus_luau_buddy", folder: "orange/skins/citrus-luau-buddy" },
  azure: { skinId: "beta6_azure_blue_wave_buddy", folder: "azure/skins/blue-wave-buddy" },
};
const SEASON8_MODEL_SKINS = {
  ivory:{skinId:"beta8_ivory_skeleton",folder:"ivory/skins/skeleton"},
  orange:{skinId:"beta8_orange_jack_o_lantern",folder:"orange/skins/jack-o-lantern"},
  purple:{skinId:"beta8_purple_potion_witch",folder:"purple/skins/potion-witch"},
  lavender:{skinId:"beta8_lavender_ghost_bride",folder:"lavender/skins/ghost-bride"},
};
const SEASON7_MODEL_SKINS = {
  crystal: { skinId: "beta7_crystal_ruin_explorer", folder: "crystal/skins/gem-princess" },
  green: { skinId: "beta7_green_mummy", folder: "green/skins/emerald-mummy" },
  gold: { skinId: "beta7_gold_pharaoh", folder: "gold/skins/pharaoh-guardian" },
  blue: { skinId: "beta7_blue_scarab", folder: "blue/skins/scarab-blue" },
};

function getCharacterMotionSource(characterId, selectedSkinId) {
  const source = characterMotionSource(characterId, selectedSkinId);
  return { ...source, paths: Object.fromEntries(Object.entries(source.paths).map(([key, path]) => [key, modelUrl(path)])) };
}

function characterMotionSource(characterId, selectedSkinId = betaState.selectedSkins[characterId] || "") {
  const skin = wornModelSkin(characterId, selectedSkinId);
  if (skin) {
    const path = "./assets/3d/" + skin.folder + "/" + skin.file + "?v=" + skin.version;
    if (skin.walkRig) return { customModelSkin: skin, usesFbxMotion: true, paths: { start: path, loop: path, stop: path }, motionLoader: staticCharacterLoader };
    return { customModelSkin: skin, authoredSkin: true, usesFbxMotion: false,
      paths: { start: path, loop: path, stop: path }, motionLoader: characterLoader };
  }
  const baseModel = BROWN_AVAILABLE && characterId === "brown" ? BROWN_MODEL
    : MAROON_AVAILABLE && characterId === "maroon" ? MAROON_MODEL
      : TAN_AVAILABLE && characterId === "tan" ? TAN_MODEL
        : HACIENDA_AVAILABLE && characterId === "hacienda" ? HACIENDA_MODEL
          : BEIGE_CREAM_AVAILABLE && characterId === "beige" ? BEIGE_MODEL : BEIGE_CREAM_AVAILABLE && characterId === "cream" ? CREAM_MODEL : CLOVER_OLIVE_MODELS[characterId] ?? null;
  if (baseModel) {
    const version = baseModel === BROWN_MODEL ? 3 : baseModel === MAROON_MODEL ? 2 : 1;
    const path = "./assets/3d/" + baseModel + "?v=" + version;
    return { authoredSkin: true, usesFbxMotion: false, paths: { start: path, loop: path, stop: path }, motionLoader: characterLoader };
  }
  const cottonCandyPink = characterId === "pink" && selectedSkinId === "beta5_pink_cotton_candy";
  const customModelSkin = [SEASON8_MODEL_SKINS, SEASON6_MODEL_SKINS, SEASON7_MODEL_SKINS]
    .map((skins) => skins[characterId])
    .find((skin) => skin?.skinId === selectedSkinId);
  if (CLASSIC_LOCOMOTION[characterId] && !customModelSkin && !cottonCandyPink) {
    const path=`./assets/3d/${CLASSIC_LOCOMOTION[characterId]}?v=${['black', 'crystal'].includes(characterId) ? 2 : 1}`;
    return {authoredSkin:true,usesFbxMotion:false,paths:{start:path,loop:path,stop:path},motionLoader:characterLoader};
  }
  const modelCharacterId = characterId === "ivory" && selectedSkinId === "beta2_ivory_shopkeeper"
    ? "ivory/skin-shopkeeper"
    : cottonCandyPink
      ? "pink/skins/cotton-candy"
      : customModelSkin
        ? customModelSkin.folder
        : ["crimson", "gold", "raspberry"].includes(characterId) ? "cyan" : ["mint", "azure"].includes(characterId) ? `${characterId}/normal` : characterId;
  // Mint's supplied walk set is FBX rather than GLB, but it follows the
  // same start → loop → stop structure used by the other character rigs.
  // 시즌 6·7 모델 교체 스킨도 다운로드한 Meshy FBX와 걷기 동작을 그대로 쓴다.
  const usesFbxMotion = characterId === "mint" || characterId === "azure" || characterId === "crystal" || characterId === "lavender" || cottonCandyPink || Boolean(customModelSkin);
  const extension = usesFbxMotion ? "fbx" : "glb";
  const paths = characterId === "raspberry" ? {start:"./assets/3d/raspberry/walk.glb?v=1",loop:"./assets/3d/raspberry/walk.glb?v=1",stop:"./assets/3d/raspberry/idle.glb?v=1"} : characterId === "salmon" ? { start:"./assets/3d/salmon/normal/salmon-preview.glb?v=4", loop:"./assets/3d/salmon/normal/salmon-preview.glb?v=4", stop:"./assets/3d/salmon/normal/salmon-preview.glb?v=4" } : characterId === "lavender" && !customModelSkin ? {
    start: `./assets/3d/lavender/normal/walk-m1s.fbx?v=${CHARACTER_MODEL_VERSION}`,
    loop: `./assets/3d/lavender/normal/walk-m1s.fbx?v=${CHARACTER_MODEL_VERSION}`,
    stop: `./assets/3d/lavender/normal/walk-m1s.fbx?v=${CHARACTER_MODEL_VERSION}`,
  } : characterId === "crystal" && !customModelSkin ? {
    start: `./assets/3d/crystal/normal/crystal-walk.fbx?v=${CHARACTER_MODEL_VERSION}`,
    loop: `./assets/3d/crystal/normal/crystal-walk.fbx?v=${CHARACTER_MODEL_VERSION}`,
    stop: `./assets/3d/crystal/normal/crystal-walk.fbx?v=${CHARACTER_MODEL_VERSION}`,
  } : customModelSkin ? {
    start: `./assets/3d/${customModelSkin.folder}/walk-m1s.fbx?v=${CHARACTER_MODEL_VERSION}`,
    loop: `./assets/3d/${customModelSkin.folder}/walk-m1s.fbx?v=${CHARACTER_MODEL_VERSION}`,
    stop: `./assets/3d/${customModelSkin.folder}/walk-m1s.fbx?v=${CHARACTER_MODEL_VERSION}`,
  } : {
    start: `./assets/3d/${modelCharacterId}/walk-m1s.${extension}?v=${CHARACTER_MODEL_VERSION}`,
    loop: `./assets/3d/${modelCharacterId}/walk-m2l.${extension}?v=${CHARACTER_MODEL_VERSION}`,
    stop: `./assets/3d/${modelCharacterId}/walk-m3e.${extension}?v=${CHARACTER_MODEL_VERSION}`,
  };
  const motionLoader = usesFbxMotion ? staticCharacterLoader : characterLoader;
  return { customModelSkin, usesFbxMotion, paths, motionLoader };
}

// Tan holds the gun of his current stage. Every other character has none, and a failed load leaves him empty-handed.
const heldGunModels = (characterId, skinId) => characterId !== "tan" ? Promise.resolve(null)
  : loadTanGuns(wornModelSkin(characterId, skinId)?.guns).catch(error => { console.warn("Tan's guns failed to load", error); return null; });

function loadCharacterMotionSet(characterId, token) {
  const skinSource = getCharacterMotionSource(characterId);
  // index.html and official.html start downloading this file on the next visit, before the scripts are ready.
  try { localStorage.setItem(IS_OFFICIAL_TEST ? "colorsLastModelTest" : "colorsLastModel", skinSource.paths.stop.split("#")[0]); } catch { /* Storage may be unavailable. */ }
  if (skinSource.authoredSkin) {
    Promise.all([skinSource.motionLoader.loadAsync(skinSource.paths.loop), heldGunModels(characterId, betaState.selectedSkins[characterId])]).then(([asset, guns]) => {
      if (token !== characterLoadToken || betaState.selectedCharacter !== characterId) return;
      const model = prepareSeasonSkin(asset.scene);
      const skinMotion = createSeasonSkinMotion(model, asset.animations, {});
      player.add(model);
      activeCharacterModel = model;
      activeCharacterMotion = { characterId, skinMotion, heldGun: guns && attachTanGuns(model, guns), scenes:{stop:model}, actions:{}, mixers:{}, current:'stop' };
      canvas.dataset.characterModel = ["brown", "maroon", "tan", "hacienda", "beige", "cream", "clover", "olive"].includes(characterId) && !skinSource.customModelSkin ? characterId : `${characterId}:${betaState.selectedSkins[characterId]}`;
    }).catch(error => {
      if (token !== characterLoadToken) return;
      body.visible = true;
      visor.visible = true;
      showToast('스킨 모델을 불러오지 못했습니다.');
      console.warn(error);
    });
    return;
  }
  const { customModelSkin, usesFbxMotion, paths, motionLoader } = getCharacterMotionSource(characterId);
  const motionEntries = paths.start === paths.loop && paths.loop === paths.stop
    ? [["stop", paths.stop]]
    : Object.entries(paths);
  Promise.all(motionEntries.map(async ([key, path]) => [key, await motionLoader.loadAsync(path)]))
    .then((entries) => {
      if (token !== characterLoadToken || betaState.selectedCharacter !== characterId) return;
      const group = new THREE.Group();
      const scenes = {};
      const mixers = {};
      const actions = {};
      let salmonMotion = null;
      for (const [key, asset] of entries) {
        const scene = usesFbxMotion ? asset : asset.scene;
        const { animations } = asset;
        if (customModelSkin) {
          // Meshy 원본 FBX에 스켈레톤과 무관한 미리보기용 구체("Icosphere")가
          // 섞여 있어, 바운딩 박스 계산과 렌더링을 오염시키기 전에 제거한다.
          for (const stray of [...scene.children]) {
            if (/^icosphere/i.test(stray.name)) scene.remove(stray);
          }
        }
        const sceneModel = prepareCharacterScene(scene, characterId);
        sceneModel.visible = key === "stop";
        scenes[key] = sceneModel;
        group.add(sceneModel);
        if (characterId === "salmon") { salmonMotion = createSalmonMotion(sceneModel, animations); continue; }
        const clip = crystalWalkInPlace(animations[0]);
        if (!clip) continue;
        // Keep the hip and limb position tracks that form the walk, but never
        // animate the FBX root or the rendered mesh object itself.
        clip.tracks = usesFbxMotion
          ? clip.tracks.filter((track) => !/^(?:RL_BoneRoot|output_unwrapped)\./.test(track.name))
          : clip.tracks.filter((track) => !/^(?:RootMotion|RL_BoneRoot)\.position/.test(track.name));
        const mixer = new THREE.AnimationMixer(sceneModel);
        const action = mixer.clipAction(clip);
        action.setLoop(key === "loop" ? THREE.LoopRepeat : THREE.LoopOnce, key === "loop" ? Infinity : 1);
        action.clampWhenFinished = true;
        mixers[key] = mixer;
        actions[key] = action;
      }
      const show = (key) => {
        for (const [sceneKey, sceneModel] of Object.entries(scenes)) sceneModel.visible = sceneKey === key;
      };
      // The Mint FBX clips move the rig's authored resting point upward.
      // Re-anchor every phase after its first evaluated pose so feet always
      // meet the game floor when switching start, loop, and stop clips.
      if (usesFbxMotion) {
        for (const [key, sceneModel] of Object.entries(scenes)) {
          const action = actions[key];
          const mixer = mixers[key];
          if (!action || !mixer) continue;
          action.reset().play();
          action.paused = true;
          mixer.setTime(key === "stop" ? Math.max(0, action.getClip().duration - 0.001) : 0);
          sceneModel.updateMatrixWorld(true);
          const bounds = new THREE.Box3().setFromObject(sceneModel, true);
          const center = bounds.getCenter(new THREE.Vector3());
          sceneModel.position.x -= center.x;
          sceneModel.position.y -= bounds.min.y;
          sceneModel.position.z -= center.z;
        }
      }
      // 크리스탈처럼 걷기 클립이 하나뿐이면 시작·반복·정지가 같은 동작이라,
      // 멈출 때 걷기를 한 바퀴 더 돌면 제자리걸음처럼 보인다. 선 자세는 첫 프레임으로 둔다.
      const singleClip = paths.start === paths.loop && paths.loop === paths.stop;
      if (actions.stop) {
        actions.stop.play();
        actions.stop.time = singleClip ? 0 : Math.max(0, actions.stop.getClip().duration - 0.001);
        // update(0) does not reliably evaluate the pose on a freshly loaded
        // mixer. Set the time explicitly so the bind/T-pose never flashes.
        mixers.stop.setTime(actions.stop.time);
        actions.stop.paused = true;
      }
      player.add(group);
      activeCharacterModel = group;
      activeCharacterMotion = { characterId, scenes, mixers, actions, show, state: "idle", current: "stop", singleClip, salmonMotion };
      canvas.dataset.characterModel = characterId;
    })
    .catch(() => {
      if (token !== characterLoadToken) return;
      body.visible = true;
      visor.visible = true;
      const name = CHARACTERS.find((character) => character.id === characterId)?.name || characterId;
      showToast(`${name} 모델을 불러오지 못했습니다.`);
    });
}

function updateCharacterMotion(isMoving, dt) {
  const motion = activeCharacterMotion;
  if (!motion) return;
  if (motion.skinMotion) {
    motion.heldGun?.restorePose();
    motion.skinMotion.update(dt, isMoving);
    motion.heldGun?.update(dt, { actor: tanActor() });
    canvas.dataset.motionState = isMoving ? 'looping' : 'idle';
    return;
  }
  if (motion.characterId === "raspberry") {
    const key=isMoving?"loop":"stop";
    if(motion.current!==key||motion.state==="idle") {motion.show(key);motion.actions[key]?.reset().setLoop(THREE.LoopRepeat,Infinity).play();if(motion.actions[key])motion.actions[key].paused=false;motion.current=key;}
    motion.state=isMoving?"looping":"resting";motion.mixers[key]?.update(dt);canvas.dataset.motionState=motion.state;return;
  }
  if (motion.salmonMotion) { motion.salmonMotion.update(dt,isMoving); canvas.dataset.motionState=isMoving?"looping":"idle"; return; }
  if (motion.singleClip) {
    // 걷는 동안만 돌리고, 멈추면 곧바로 선 자세(첫 프레임)로 돌아간다.
    const walk = motion.actions.stop;
    const walkMixer = motion.mixers.stop;
    if (!walk || !walkMixer) return;
    motion.show("stop");
    motion.current = "stop";
    if (isMoving) {
      if (motion.state !== "looping") {
        walk.setLoop(THREE.LoopRepeat, Infinity);
        walk.paused = false;
        walk.play();
        motion.state = "looping";
      }
      walkMixer.update(dt);
    } else if (motion.state !== "idle") {
      walk.paused = true;
      walkMixer.setTime(0);
      motion.state = "idle";
    }
    canvas.dataset.motionState = motion.state;
    return;
  }
  const play = (key) => {
    const action = motion.actions[key];
    if (!action) return false;
    motion.show(key);
    action.reset().play();
    // Evaluate the first pose before this scene becomes visible on screen.
    // This prevents a one-frame bind/T-pose during start/loop/stop hand-offs.
    motion.mixers[key]?.setTime(0);
    action.paused = false;
    motion.current = key;
    return true;
  };
  if (motion.state === "idle" && isMoving) {
    motion.state = play("start") ? "starting" : "looping";
    if (motion.state === "looping") play("loop");
  } else if (motion.state === "starting" && !isMoving) {
    // Do not wait for walk-m1s to finish: releasing movement immediately
    // hands off to walk-m3e, just like an interrupted walk should.
    motion.state = play("stop") ? "stopping" : "idle";
  } else if (motion.state === "looping" && !isMoving) {
    motion.state = play("stop") ? "stopping" : "idle";
  } else if (motion.state === "stopping" && isMoving) {
    motion.state = play("start") ? "starting" : "looping";
    if (motion.state === "looping") play("loop");
  }

  const mixer = motion.mixers[motion.current];
  const action = motion.actions[motion.current];
  if (mixer && action && !action.paused) mixer.update(dt);

  if (motion.state === "starting" && action?.time >= action.getClip().duration - 0.02) {
    if (isMoving) {
      play("loop");
      motion.state = "looping";
    } else {
      play("stop");
      motion.state = "stopping";
    }
  } else if (motion.state === "stopping" && action?.time >= action.getClip().duration - 0.02) {
    action.paused = true;
    motion.state = "idle";
  }
  canvas.dataset.motionState = motion.state;
}

const MODEL_ATTACK_POSES = {
  // 궁극기 돌진 — 몸을 앞으로 숙이고 두 팔을 앞으로 뻗는다.
  crystalCast: { duration: 0.75, peak: 0.3, bones: [
    ["RightArm", 0, 0, -1.35], ["RightForeArm", 0, 0, -0.35],
    ["LeftArm", 0, 0, 1.35], ["LeftForeArm", 0, 0, 0.35],
    ["Spine02", 0.3, 0, 0], ["Head", -0.2, 0, 0],
  ] },
  // 붙잡고 있는 동안 유지하는 자세 — 한 손을 앞으로 뻗어 대상을 고정한다.
  crystalAnalysis: { duration: 0.4, peak: 0.3, bones: [
    ["RightArm", 0, 0, -1.5], ["RightForeArm", 0, 0, -0.2],
    ["LeftArm", 0, 0, 0.45], ["Spine02", 0.12, 0, 0],
  ] },
};
// 궁극기처럼 한동안 유지해야 하는 자세. 매 프레임 그대로 적용한다.
let modelHeldPoseId = null;

function startModelAttackMotion(characterId = betaState.selectedCharacter) {
  const ultimate = String(characterId).endsWith('Ultimate');
  if (characterId !== 'tan' || !activeCharacterMotion?.heldGun) activeCharacterMotion?.skinMotion?.cue(ultimate);
  if (activeCharacterMotion?.skinMotion && playerSkinLook() === 'welding') factoryEffects.punch(activeCharacterModel, ultimate);
  if (lobbyTransformed()) transformModels.cue(lobbyTransformActor, String(characterId).endsWith("Ultimate") ? "Ultimate" : "Attack", clock.elapsedTime);
  if (!MODEL_ATTACK_POSES[characterId] && !RIG_ATTACK_PROFILES[characterId]) return;
  modelAttackMotionTime = 0;
  modelAttackCharacter = characterId;
  const root = activeCharacterMotion ? activeCharacterMotion.scenes[activeCharacterMotion.current] : activeCharacterModel;
  if (root) root.userData.betaAttackVariant = characterId === "purple" ? (beta6PlayerActor?.id === "purple" ? beta6PlayerActor.index : purpleAttackIndex) % 2 : 0;
  canvas.dataset.attackMotion = "firing";
  canvas.dataset.attackMotionProfile = characterId;
}

function restoreModelAttackPose() {
  restoreRigAttackPose(modelAttackPoseRestore);
  modelAttackPoseRestore = [];
}

function applyModelPose(profile, strength) {
  const sceneModel = activeCharacterMotion
    ? activeCharacterMotion.scenes[activeCharacterMotion.current]
    : activeCharacterModel;
  if (!sceneModel) return;
  for (const [name, rotateX = 0, rotateY = 0, rotateZ = 0] of profile.bones) {
    const bone = sceneModel.getObjectByName(name);
    if (!bone) continue;
    modelAttackPoseRestore.push({ bone, quaternion: bone.quaternion.clone() });
    if (rotateX) bone.rotateX(rotateX * strength);
    if (rotateY) bone.rotateY(rotateY * strength);
    if (rotateZ) bone.rotateZ(rotateZ * strength);
  }
}

function updateModelAttackMotion(dt) {
  if (activeCharacterMotion?.skinMotion?.hasAttack) return;
  const rigProfile = RIG_ATTACK_PROFILES[modelAttackCharacter];
  if (rigProfile && modelAttackMotionTime >= 0) {
    modelAttackMotionTime += dt * attackMotionTimeScale(modelAttackCharacter);
    const model = activeCharacterMotion ? activeCharacterMotion.scenes[activeCharacterMotion.current] : activeCharacterModel;
    modelAttackPoseRestore.push(...applyRigAttackPose(model, modelAttackCharacter, modelAttackMotionTime));
    if (modelAttackMotionTime >= rigProfile.duration) {
      modelAttackMotionTime = -1;
      modelAttackCharacter = null;
      canvas.dataset.attackMotion = "idle";
    }
    return;
  }

  const profile = MODEL_ATTACK_POSES[modelAttackCharacter];
  if ((!activeCharacterMotion && !activeCharacterModel) || modelAttackMotionTime < 0 || !profile) {
    const held = MODEL_ATTACK_POSES[modelHeldPoseId];
    if (held) applyModelPose(held, 1);
    return;
  }
  modelAttackMotionTime += dt;
  const progress = Math.min(1, modelAttackMotionTime / profile.duration);
  const strength = progress < profile.peak
    ? THREE.MathUtils.smoothstep(progress / profile.peak, 0, 1)
    : 1 - THREE.MathUtils.smoothstep((progress - profile.peak) / (1 - profile.peak), 0, 1);
  const sceneModel = activeCharacterMotion
    ? activeCharacterMotion.scenes[activeCharacterMotion.current]
    : activeCharacterModel;
  if (sceneModel) {
    const pose = (name, rotateX = 0, rotateY = 0, rotateZ = 0) => {
      const bone = sceneModel.getObjectByName(name);
      if (!bone) return;
      modelAttackPoseRestore.push({ bone, quaternion: bone.quaternion.clone() });
      if (rotateX) bone.rotateX(rotateX * strength);
      if (rotateY) bone.rotateY(rotateY * strength);
      if (rotateZ) bone.rotateZ(rotateZ * strength);
    };
    for (const bonePose of profile.bones) pose(...bonePose);
  }
  if (progress >= 1) {
    modelAttackMotionTime = -1;
    modelAttackCharacter = null;
    canvas.dataset.attackMotion = "idle";
  }
}

function setPlayerModel(characterId) {
  const token = ++characterLoadToken;
  clearCharacterModel();
  if (ENGINE_PRACTICE_CHARACTERS.has(characterId)) {
    body.visible=visor.visible=false;
    loadCharacterMotionSet(characterId,token);
    return;
  }
  if (characterId === "chartreuse") {
    body.visible = false;
    visor.visible = false;
    loadCharacterMotionSet(characterId, token);
    return;
  }
  if (["red", "orange", "yellow", "blue", "green", "cyan", "pink", "purple", "ivory", "crimson", "gold", "mint", "azure", "crystal", "lavender", "salmon", "raspberry"].includes(characterId)) {
    body.visible = false;
    visor.visible = false;
    loadCharacterMotionSet(characterId, token);
    return;
  }
  body.visible = visor.visible = true;
}

function selectCharacter(id) {
  const character = CHARACTERS.find((item) => item.id === id);
  if (!character || !betaState.ownedCharacters.includes(id)) return;
  if (goldRushState.active && !goldRushState.ended) { showToast("경기를 마친 뒤 캐릭터를 변경할 수 있습니다."); return; }
  betaState.selectedCharacter = id;
  bodyMat.color.setHex(character.color);
  setPlayerModel(id);
  applySelectedSkinVisual();
  updateCrimsonControls();
  updateAttackAimIndicator();
  resetTestCombatHud();
  saveBetaState();
  renderCharacters();
  showToast(`${character.name} 선택 완료`);
}

function applySelectedSkinVisual() {
  skinEffects.clear();
  factoryEffects.clear();
  const character = CHARACTERS.find((item) => item.id === betaState.selectedCharacter);
  const skinId = betaState.selectedSkins[betaState.selectedCharacter] || "";
  const skinColors = {
    beta_red_orange: 0xb3261e,
    beta_red_crimson: 0x62000d,
    beta_red_red: 0xff2135,
    beta2_gold_yellow: 0xffdb3d,
    beta2_gold_orange: 0xf28b21,
    beta2_gold_gold: 0xffc928,
    beta7_gold_pharaoh: 0xe5b52b,
    beta7_green_mummy: 0xc9c19d,
    beta7_blue_scarab: 0x1769a8,
    beta7_crystal_ruin_explorer: 0xc78a68,
  };
  bodyMat.color.setHex(skinColors[skinId] ?? character?.color ?? 0xef3c58);
  bodyMat.metalness = skinId.startsWith("beta2_gold_") ? 0.7 : skinId === "beta_red_red" ? 0.45 : skinId.startsWith("beta_red_") ? 0.2 : 0;
  bodyMat.roughness = skinId.startsWith("beta2_gold_") ? 0.22 : skinId.startsWith("beta_red_") ? 0.32 : 0.55;
  const crownVisible = skinId === "alpha_champion_cyan" || skinId.startsWith("crown_");
  if (crownVisible) {
    const variant = getCrownVariant(skinId);
    if (crown.userData.variant !== variant) replaceCrown(variant);
    crown.visible = true;
    const usesGlbModel = ["blue", "cyan", "pink", "purple"].includes(betaState.selectedCharacter);
    fitCrownToHead(crown, usesGlbModel ? 2.7 : 2.5);
  } else crown.visible = false;
  refreshActiveCharacterSkinPalette();
  rebuildRedThemeAccessory(skinId);
}

function replaceCrown(variant) {
  player.remove(crown);
  crown.traverse((part) => {
    part.geometry?.dispose();
    if (Array.isArray(part.material)) part.material.forEach((material) => material.dispose());
    else part.material?.dispose();
  });
  crown = createHighPolyCrown(variant);
  player.add(crown);
}

function disposeSkinAccessory() {
  for (const child of [...skinAccessory.children]) {
    skinAccessory.remove(child);
    child.traverse((part) => {
      part.geometry?.dispose();
      if (Array.isArray(part.material)) part.material.forEach((material) => material.dispose());
      else part.material?.dispose();
    });
  }
}

const skinHeadPosition = new THREE.Vector3();
const skinHeadWorldQuaternion = new THREE.Quaternion();
const skinPlayerWorldQuaternion = new THREE.Quaternion();
function updateHeadAttachedSkinAccessory() {
  const hat = skinAccessory.getObjectByName("OrangeSkinHat");
  if (!hat) return;
  const model = activeCharacterMotion
    ? activeCharacterMotion.scenes[activeCharacterMotion.current]
    : activeCharacterModel;
  const headBone = model?.getObjectByName("CC_Base_Head");
  if (!headBone) {
    hat.visible = false;
    return;
  }
  player.updateWorldMatrix(true, true);
  headBone.updateWorldMatrix(true, false);
  headBone.getWorldPosition(skinHeadPosition);
  headBone.getWorldQuaternion(skinHeadWorldQuaternion);
  player.worldToLocal(skinHeadPosition);
  player.getWorldQuaternion(skinPlayerWorldQuaternion);
  skinPlayerWorldQuaternion.invert();
  hat.position.copy(skinHeadPosition);
  hat.quaternion.copy(skinPlayerWorldQuaternion.multiply(skinHeadWorldQuaternion));
  hat.visible = true;
}

function rebuildRedThemeAccessory(skinId) {
  disposeSkinAccessory();
  if (skinId.startsWith("beta7_")) {
    if (SEASON7_MODEL_SKINS[betaState.selectedCharacter]?.skinId === skinId || SEASON8_MODEL_SKINS[betaState.selectedCharacter]?.skinId === skinId) return;
    const gold = new THREE.MeshStandardMaterial({ color: 0xffd65a, emissive: 0x5b3500, emissiveIntensity: .3, metalness: .8, roughness: .22 });
    const stone = new THREE.MeshStandardMaterial({ color: skinId === "beta7_green_mummy" ? 0xe2d9b9 : 0x28567a, roughness: .72 });
    if (skinId === "beta7_gold_pharaoh") {
      const crown = new THREE.Group(); crown.name = "OrangeSkinHat"; crown.visible = false;
      const band = new THREE.Mesh(new THREE.CylinderGeometry(.55, .6, .32, 20), gold); band.position.y = 1;
      const crest = new THREE.Mesh(new THREE.ConeGeometry(.22, .8, 6), gold); crest.position.y = 1.48;
      crown.add(band, crest); skinAccessory.add(crown);
    } else if (skinId === "beta7_green_mummy") {
      for (let i = 0; i < 6; i++) {
        const wrap = new THREE.Mesh(new THREE.TorusGeometry(.53 + (i % 2) * .03, .045, 6, 24), stone);
        wrap.rotation.x = Math.PI / 2; wrap.rotation.z = (i % 2 ? -.12 : .12); wrap.position.y = .75 + i * .28;
        skinAccessory.add(wrap);
      }
    } else if (skinId === "beta7_blue_scarab") {
      for (const side of [-1, 1]) {
        const wing = new THREE.Mesh(new THREE.SphereGeometry(.58, 14, 8), gold);
        wing.scale.set(.62, .13, 1.15); wing.position.set(side * .48, 1.45, .35); wing.rotation.z = side * .35;
        skinAccessory.add(wing);
      }
      const gem = new THREE.Mesh(new THREE.OctahedronGeometry(.22), stone); gem.position.set(0, 1.55, -.65); skinAccessory.add(gem);
    } else {
      const hat = new THREE.Group(); hat.name = "OrangeSkinHat"; hat.visible = false;
      const brim = new THREE.Mesh(new THREE.CylinderGeometry(.78, .78, .09, 20), stone); brim.position.y = .92;
      const top = new THREE.Mesh(new THREE.CylinderGeometry(.4, .5, .4, 16), stone); top.position.y = 1.12;
      hat.add(brim, top); skinAccessory.add(hat);
      const pack = new THREE.Mesh(new THREE.BoxGeometry(.72, .9, .28), stone); pack.position.set(0, 1.2, .55); skinAccessory.add(pack);
    }
    skinAccessory.traverse((part) => { if (part.isMesh) { part.castShadow = true; part.renderOrder = 5; } });
    return;
  }
  if (skinId === "beta2_gold_orange") {
    const gold = new THREE.MeshStandardMaterial({
      color: 0xffc928,
      emissive: 0x5a3000,
      emissiveIntensity: 0.28,
      metalness: 0.82,
      roughness: 0.2,
    });
    const leather = new THREE.MeshStandardMaterial({
      color: 0x5a2d12,
      metalness: 0.08,
      roughness: 0.72,
    });
    const hat = new THREE.Group();
    hat.name = "OrangeSkinHat";
    hat.visible = false;
    const hatBrim = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 0.1, 24), leather);
    hatBrim.position.y = 0.89;
    const hatTop = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.54, 0.52, 20), leather);
    hatTop.position.y = 1.15;
    const hatBand = new THREE.Mesh(new THREE.TorusGeometry(0.49, 0.055, 8, 28), gold);
    hatBand.rotation.x = Math.PI / 2;
    hatBand.position.y = 1;
    hat.add(hatBrim, hatTop, hatBand);
    const belt = new THREE.Mesh(new THREE.TorusGeometry(0.53, 0.08, 10, 32), leather);
    belt.rotation.x = Math.PI / 2;
    belt.position.y = 1.05;
    const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.24, 0.1), gold);
    buckle.position.set(0, 1.05, -0.52);
    skinAccessory.add(hat, belt, buckle);
    for (const side of [-1, 1]) {
      const pouch = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.38, 0.24), leather);
      pouch.position.set(side * 0.5, 0.88, 0);
      pouch.rotation.z = side * 0.12;
      skinAccessory.add(pouch);
    }
    const tool = new THREE.Group();
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.92, 10), leather);
    const pick = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.6, 8), gold);
    pick.rotation.z = Math.PI / 2;
    pick.position.y = 0.43;
    tool.add(handle, pick);
    tool.position.set(0.72, 1.1, 0.12);
    tool.rotation.z = -0.38;
    skinAccessory.add(tool);
  } else if (!skinId.startsWith("beta_red_")) {
    return;
  }
  const redMetal = new THREE.MeshStandardMaterial({
    color: skinId === "beta_red_crimson" ? 0x5a0010 : 0xd51f32,
    emissive: skinId === "beta_red_red" ? 0x5c0008 : 0x240002,
    emissiveIntensity: skinId === "beta_red_red" ? 0.8 : 0.35,
    metalness: 0.72,
    roughness: 0.24,
  });
  const gold = new THREE.MeshStandardMaterial({ color: 0xffc83d, metalness: 0.82, roughness: 0.2 });
  if (skinId === "beta2_gold_orange") {
    // 골드 러쉬 장비는 위에서 구성한다.
  } else if (skinId === "beta_red_orange") {
    const hat = new THREE.Group();
    hat.name = "OrangeSkinHat";
    hat.visible = false;
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.76, 0.09, 20), redMetal);
    brim.position.y = 0.89;
    const crownTop = new THREE.Mesh(new THREE.CylinderGeometry(0.43, 0.52, 0.48, 16), redMetal);
    crownTop.position.y = 1.13;
    const badge = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), gold);
    badge.position.set(0, 1.13, -0.48);
    hat.add(brim, crownTop, badge);
    skinAccessory.add(hat);
  } else if (skinId === "beta_red_crimson") {
    for (const side of [-1, 1]) {
      const shoulder = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.72, 8), redMetal);
      shoulder.position.set(side * 0.86, 1.72, 0);
      shoulder.rotation.z = side * -0.72;
      skinAccessory.add(shoulder);
    }
    const chestGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.22), gold);
    chestGem.position.set(0, 1.55, -0.67);
    skinAccessory.add(chestGem);
  } else if (skinId === "beta_red_red") {
    const halo = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.08, 10, 32), gold);
    halo.rotation.x = Math.PI / 2;
    halo.position.y = 2.7;
    const crest = new THREE.Mesh(new THREE.OctahedronGeometry(0.25), redMetal);
    crest.position.set(0, 2.35, -0.55);
    skinAccessory.add(halo, crest);
  }
  skinAccessory.traverse((part) => {
    if (!part.isMesh) return;
    part.castShadow = true;
    part.renderOrder = 5;
  });
}

const MODEL_RELOAD_ON_SKIN_CHANGE = ["ivory", "pink", ...Object.keys(SEASON6_MODEL_SKINS), ...Object.keys(SEASON7_MODEL_SKINS), ...Object.keys(SEASON8_MODEL_SKINS), ...Object.values(SEASON_SKIN_MODELS).map(skin => skin.character)];

function canEquipSkin(skinId) {
  return IS_OFFICIAL_TEST || betaState.ownedSkins.includes(skinId);
}

function equipSkin(characterId, skinId, render = renderCharacters) {
  const skin = SKINS[skinId];
  if (!skin || skin.character !== characterId || !canEquipSkin(skinId)) return;
  betaState.selectedSkins[characterId] = skinId;
  saveSkinSelection();
  if (betaState.selectedCharacter === characterId && MODEL_RELOAD_ON_SKIN_CHANGE.includes(characterId)) setPlayerModel(characterId);
  else applySelectedSkinVisual();
  render();
  showToast(`${getSkinName(skin)} 장착`);
}

function unequipSkin(characterId) {
  if (!betaState.selectedSkins[characterId]) return;
  delete betaState.selectedSkins[characterId];
  saveSkinSelection();
  if (betaState.selectedCharacter === characterId) {
    if (MODEL_RELOAD_ON_SKIN_CHANGE.includes(characterId)) setPlayerModel(characterId);
    else applySelectedSkinVisual();
  }
  renderCharacters();
  showToast("스킨 착용 해제");
}

function renderSeasonProps() {
  modalTitle.textContent = "시즌 6 바다 소품";
  const groups = SEA_SEASON_PROP_CATEGORIES.map(({ id: categoryId, name: categoryName }) => {
    const items = Object.values(SEA_SEASON_PROPS).filter((prop) => prop.category === categoryId);
    const equippedId = betaState.seasonProps.equipped[categoryId];
    return `<section class="sea-prop-group"><h3>${categoryName}</h3><div class="sea-prop-row">${items.map((prop) => {
      const owned = betaState.seasonProps.owned.includes(prop.id);
      const equipped = equippedId === prop.id;
      return `<article class="sea-prop-card ${equipped ? "equipped" : ""}">
        <img src="${prop.image}?v=1" alt="${prop.name}">
        <span>${prop.name}</span>
        <button ${!owned ? "disabled" : ""} ${equipped ? `data-unequip-prop="${categoryId}"` : `data-equip-prop="${prop.id}" data-prop-category="${categoryId}"`}>${!owned ? "미보유" : equipped ? "장착 해제" : "장착"}</button>
      </article>`;
    }).join("")}</div></section>`;
  }).join("");
  modalContent.innerHTML = `<p>성능에는 영향이 없는 시즌 6 한정 꾸미기 소품입니다. 아이콘·배너·배경은 로비에 표시되고, 핀·스프레이는 인게임에서 사용합니다.</p>${groups}`;
}
function equipSeasonProp(category, propId) {
  const prop = SEA_SEASON_PROPS[propId];
  if (!prop || prop.category !== category || !betaState.seasonProps.owned.includes(propId)) return;
  betaState.seasonProps.equipped[category] = propId;
  saveBetaState();
  applySeasonPropVisuals();
  renderSeasonProps();
  showToast(`${prop.name} 장착`);
}
function unequipSeasonProp(category) {
  if (!betaState.seasonProps.equipped[category]) return;
  delete betaState.seasonProps.equipped[category];
  saveBetaState();
  applySeasonPropVisuals();
  renderSeasonProps();
  showToast("소품 장착 해제");
}
function applySeasonPropVisuals() {
  const equipped = betaState.seasonProps.equipped;
  const iconProp = SEA_SEASON_PROPS[equipped.icon];
  const bannerProp = SEA_SEASON_PROPS[equipped.banner];
  const bgProp = SEA_SEASON_PROPS[equipped.background];
  if (seaPropIconEl) {
    if (iconProp) { seaPropIconEl.src = `${iconProp.image}?v=1`; seaPropIconEl.classList.remove("hidden"); }
    else seaPropIconEl.classList.add("hidden");
  }
  if (seaPropBannerEl) {
    if (bannerProp) { seaPropBannerEl.src = `${bannerProp.image}?v=1`; seaPropBannerEl.classList.remove("hidden"); }
    else seaPropBannerEl.classList.add("hidden");
  }
  if (seaPropBackgroundEl) {
    if (bgProp) {
      seaPropBackgroundEl.style.backgroundImage = `linear-gradient(rgba(6,20,28,.55), rgba(6,20,28,.8)), url("${bgProp.image}?v=1")`;
      seaPropBackgroundEl.classList.add("has-sea-background");
    } else {
      seaPropBackgroundEl.style.backgroundImage = "";
      seaPropBackgroundEl.classList.remove("has-sea-background");
    }
  }
}
function triggerSeaPin() {
  const pinProp = SEA_SEASON_PROPS[betaState.seasonProps.equipped.pin];
  if (!pinProp) { showToast("장착한 핀이 없습니다"); return; }
  showToast(`${pinProp.name}`);
  const bubble = document.createElement("img");
  bubble.className = "sea-pin-bubble";
  bubble.src = `${pinProp.image}?v=1`;
  document.body.append(bubble);
  setTimeout(() => bubble.remove(), 1600);
}
function triggerSeaSpray() {
  const sprayProp = SEA_SEASON_PROPS[betaState.seasonProps.equipped.spray];
  if (!sprayProp) { showToast("장착한 스프레이가 없습니다"); return; }
  const loader = sprayProp._texture || (sprayProp._texture = new THREE.TextureLoader().load(sprayProp.image));
  const decal = new THREE.Mesh(
    new THREE.PlaneGeometry(2.2, 2.2),
    new THREE.MeshBasicMaterial({ map: loader, transparent: true, depthWrite: false, opacity: 0.92 }),
  );
  decal.rotation.x = -Math.PI / 2;
  decal.position.copy(player.position);
  decal.position.y += 0.05;
  scene.add(decal);
  const startTime = clock.getElapsedTime();
  const fade = () => {
    const t = clock.getElapsedTime() - startTime;
    if (t > 4) { scene.remove(decal); decal.geometry.dispose(); decal.material.dispose(); return; }
    decal.material.opacity = 0.92 * Math.max(0, 1 - t / 4);
    requestAnimationFrame(fade);
  };
  fade();
  showToast(`${sprayProp.name} 뿌림`);
}

function updateCrimsonControls() {
  crimsonControls.classList.remove("hidden");
  const characterDefinition = BETA_CHARACTERS[betaState.selectedCharacter];
  attackHint.textContent = "마우스 좌클릭 · 일반 공격";
  attackTitle.textContent = characterDefinition?.basicAttack?.name || "일반 공격";
  attackComboState.textContent = "준비";
  const specialCharacters = [
    ...(IS_OFFICIAL_SEASON ? ENGINE_PRACTICE_CHARACTERS : []),
    ...((IS_BETA5_TEST || HAS_BETA6_CONTENT) ? ["blue"] : []),
    ...((IS_BETA5_TEST || HAS_BETA6_CONTENT) ? ["mint"] : []),
    ...(HAS_BETA6_CONTENT ? ["azure", "yellow"] : []),
    ...(IS_BETA7_TEST || IS_BETA8_TEST ? ["purple"] : []),
    ...(IS_BETA8_TEST ? ["lavender", "salmon", "raspberry"] : []),
    ...((IS_BETA7_TEST || IS_BETA8_TEST) ? ["crystal"] : []),
    ...((IS_BETA7_TEST || IS_BETA8_TEST) ? ["orange"] : []),
  ];
  const seasonUltimates = (IS_BETA7_TEST || IS_BETA8_TEST) ? ["crystal"] : [];
  const hideUltimate = !["red", "crimson", "cyan", "pink", "gold", "ivory", "green", "chartreuse", ...seasonUltimates, ...specialCharacters].includes(betaState.selectedCharacter);
  ultimateButton.classList.toggle("hidden", hideUltimate);
  document.querySelector(".ultimate-connector").classList.toggle("hidden", hideUltimate);
  ultimateButton.classList.toggle("gold-ultimate", betaState.selectedCharacter === "gold");
  ultimateButton.classList.toggle("pink-ultimate", betaState.selectedCharacter === "pink");
  betaTransformUi().updateButton(beta6PlayerActor, beta6Combat?.time ?? 0, betaState.selectedCharacter);
  updateCrimsonUltimateGauge();
}

// 카드의 크레딧 구매는 베타 전용으로 보관한다. 정식은 캐릭터 로드에서 순서대로 산다.
function buyCharacter(id) {
  if (IS_OFFICIAL_SEASON) return openPanel("road");
  const character = CHARACTERS.find((item) => item.id === id);
  if (!character || betaState.ownedCharacters.includes(id)) return;
  if (betaState.credits < character.price) return showToast("크레딧이 부족합니다.");
  betaState.credits -= character.price;
  betaState.ownedCharacters.push(id);
  saveBetaState();
  renderCharacters();
  showToast(`${character.name} 해제 완료`);
}

// 12.17: the character window is a compact list; choosing a character opens its own page (abilities, power, skins).
let characterDetailId = null;
const characterSwatch = (character) => `#${character.color.toString(16).padStart(6, "0")}`;

function renderCharacters() {
  const detail = CHARACTERS.find((character) => character.id === characterDetailId);
  if (detail) return renderCharacterDetail(detail);
  closeCharacterPose();
  characterDetailId = null;
  modalTitle.textContent = "캐릭터";
  modalContent.innerHTML = `<p class="character-list-hint">캐릭터를 누르면 능력, 파워, 스킨을 볼 수 있습니다.</p><div class="character-list">${CHARACTERS.map((character) => {
    const owned = betaState.ownedCharacters.includes(character.id);
    const selected = betaState.selectedCharacter === character.id;
    return `<button type="button" class="character-tile${selected ? " selected" : ""}${owned ? "" : " locked"}" data-character-detail="${character.id}">
      <span class="character-tile-swatch" style="--c:${characterSwatch(character)}"></span>
      <span class="rarity ${character.rarity}">${rarityName(character.rarity)}</span>
      <strong>${character.name}</strong>
      <small>${selected ? "✓ 선택 중" : owned ? "보유" : "🔒 잠김"}</small>
    </button>`;
  }).join("")}</div>`;
}

function renderCharacterDetail(character) {
    const owned = betaState.ownedCharacters.includes(character.id);
    const selected = betaState.selectedCharacter === character.id;
    const characterDescription = BETA_CHARACTERS[character.id]?.description;
    const basicAttack = BETA_CHARACTERS[character.id]?.basicAttack;
    const officialAbility = BETA_CHARACTERS[character.id]?.officialAbility;
    const ultimate = BETA_CHARACTERS[character.id]?.ultimate;
    const availableCharacterSkins = BETA_SKINS.filter((skin) => skin.character === character.id && canEquipSkin(skin.id));
    const skinList = availableCharacterSkins.length
      ? `<div class="owned-skin-list">${availableCharacterSkins.map((skin) => {
        const equipped = betaState.selectedSkins[character.id] === skin.id;
        return `<div class="owned-skin-row"><span>${getSkinName(skin)}</span><button ${equipped ? `data-unequip-skin="${character.id}"` : `data-equip-skin="${skin.id}" data-skin-character="${character.id}"`}>${equipped ? "착용 해제" : "장착"}</button></div>`;
      }).join("")}</div>`
      : `<p>보유 스킨 없음</p>`;
  modalTitle.textContent = `캐릭터 · ${character.name}`;
  modalContent.innerHTML = `<article class="beta-card character-detail${selected ? " selected" : ""}">
      <button type="button" class="character-back" data-character-list>← 캐릭터 목록</button>
      <div class="character-pose" style="--c:${characterSwatch(character)}"><div class="character-pose-host" data-character-pose-host></div><div class="character-pose-bar"><small data-character-pose-status></small><span data-character-pose-actions></span></div></div>
      <div class="character-detail-head">
        <span class="character-tile-swatch" style="--c:${characterSwatch(character)}"></span>
        <div><h3>${character.name}</h3>
        <div class="character-card-badges">
          <span class="rarity ${character.rarity}">${rarityName(character.rarity)}</span>
          <span class="character-trophy" title="${character.name} 쇼다운 ${(betaState.characterShowdownWins[character.id] || 0).toLocaleString("ko-KR")}승${(betaState.characterShowdownKills[character.id] || 0) > 0 ? ` · 누적 처치 ${(betaState.characterShowdownKills[character.id] || 0).toLocaleString("ko-KR")}` : ""}">🏆 ${(betaState.characterTrophies[character.id] || 0).toLocaleString("ko-KR")}</span>
        </div>
          </div>
  <button data-character="${character.id}" data-action="${owned ? "select" : IS_OFFICIAL_SEASON ? "road" : "buy"}" ${selected ? "disabled" : ""}>${selected ? "선택 중" : owned ? "선택" : IS_OFFICIAL_SEASON ? "🛣️ 캐릭터 로드에서 해금" : `${character.price} 크레딧`}</button>
      </div>
      ${characterDescription ? `<p><strong>캐릭터 소개</strong><br>${characterDescription}</p>` : ""}
      ${["brown", "tan", "hacienda", "beige", "cream", "clover", "olive"].includes(character.id) ? `<p>파워 1 기준 · 체력 ${BETA_CHARACTERS[character.id].maxHealth.toLocaleString("ko-KR")} · ${newCharacterReleased(character.id) ? "피해량은 아래 능력 설명 참고" : "출시 전 시험용"}</p>` : ""}
      ${character.id === "maroon" ? `<p>파워 1 기준 · 체력 ${MAROON.maxHealth.toLocaleString("ko-KR")} · 피해량은 아래 능력 설명 참고</p>` : ""}
      ${basicAttack ? `<p><strong>일반 공격 · ${basicAttack.name}</strong><br>${basicAttack.description}</p>` : ""}
      ${officialAbility ? `<p><strong>공식 능력 · ${officialAbility.name}</strong><br>${officialAbility.description}</p>` : ""}
      ${ultimate ? `<p><strong>궁극기 · ${ultimate.name}</strong><br>${ultimate.description}</p>` : ""}
      ${(IS_BETA5_TEST || HAS_BETA6_CONTENT) && BETA_CHARACTERS[character.id]?.special ? `<p><strong>특수 공격 · ${BETA_CHARACTERS[character.id].special.name}</strong><br>${BETA_CHARACTERS[character.id].special.description}</p>` : ""}
${IS_OFFICIAL_SEASON ? "" : `<p>${character.id === "azure" ? "베타 시즌 6 출시 · 파도 돌격 캐릭터" : character.id === "mint" ? "빙결 컨트롤러" : character.id === "gold" ? "설치형 컨트롤러" : character.id === "crimson" ? "근접 브루저 · 3연속 펀치" : `베타 시즌 ${BETA_SEASON_ID.replace("beta", "")} 캐릭터 테스트`}</p>`}
      ${characterGadget(character.id) ? `<p><strong>가젯 · ${characterGadget(character.id).name}</strong><br>${characterGadget(character.id).summary} 재사용 대기시간은 ${characterGadget(character.id).cooldown}초입니다.</p>` : ""}
      <section class="character-detail-power">${officialUi ? officialUi.powerHtml(character.id) : ""}</section>
      <section class="character-detail-skins"><h4>스킨</h4>${skinList}</section>
    </article>`;
  mountCharacterPose(character.id);
}

// 12.17 캐릭터 전용 화면 포즈: the equipped look stands on a small stage. It plays Idle when the rig has one, otherwise it
// settles into the standing pose the game uses after walking; drag turns it. Rigs with Attack / Ultimate clips can play them.
let characterPose = null;

function closeCharacterPose() {
  const pose = characterPose;
  if (!pose) return;
  characterPose = null;
  cancelAnimationFrame(pose.frameId);
  pose.resizeObserver.disconnect();
  pose.scene.traverse((child) => {
    child.geometry?.dispose?.();
    const materials = Array.isArray(child.material) ? child.material : child.material ? [child.material] : [];
    for (const material of materials) {
      for (const value of Object.values(material)) value?.isTexture && value.dispose();
      material.dispose();
    }
  });
  pose.renderer.dispose();
  pose.renderer.domElement.remove();
}

function renderCharacterPoseBar(pose) {
  const status = modalContent.querySelector("[data-character-pose-status]");
  const actions = modalContent.querySelector("[data-character-pose-actions]");
  if (status) status.textContent = pose.status;
  if (!actions) return;
  actions.innerHTML = pose.heldGun
    ? TAN_GUNS.map((gun, stage) => `<button type="button" data-character-pose-play="gun-${stage}">${gun.name}</button>`).join("")
      + '<button type="button" data-character-pose-play="upgrade">총기 개조</button>'
    : Object.keys(pose.clips).filter((key) => key !== "idle")
      .map((key) => `<button type="button" data-character-pose-play="${key}">${key === "attack" ? "공격" : "궁극기"}</button>`).join("");
}

function mountCharacterPose(characterId) {
  const host = modalContent.querySelector("[data-character-pose-host]");
  if (!host) return closeCharacterPose();
  const skinId = betaState.selectedSkins[characterId] || "";
  if (characterPose && characterPose.characterId === characterId && characterPose.skinId === skinId) {
    // Same page re-rendered (power up, select): move the running stage into the new markup.
    characterPose.resizeObserver.disconnect();
    host.append(characterPose.renderer.domElement);
    characterPose.resizeObserver.observe(host);
    renderCharacterPoseBar(characterPose);
    return;
  }
  closeCharacterPose();
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.05, 100);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  Object.assign(renderer.domElement.style, { display: "block", width: "100%", height: "100%" });
  host.append(renderer.domElement);
  scene.add(new THREE.HemisphereLight(0xfff6ea, 0x2a1a1a, 2.4));
  const keyLight = new THREE.DirectionalLight(0xffffff, 3);
  keyLight.position.set(3, 7, 6);
  keyLight.castShadow = true;
  applyGraphicsQuality(renderer, keyLight, 1024);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0xffd98a, 1.6);
  rimLight.position.set(-4, 3, -5);
  scene.add(rimLight);
  const character = CHARACTERS.find((item) => item.id === characterId);
  const floor = new THREE.Mesh(new THREE.CircleGeometry(1.5, 48), new THREE.MeshStandardMaterial({ color: character?.color ?? 0x666666, roughness: .85, transparent: true, opacity: .55 }));
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);
  const pivot = new THREE.Group();
  scene.add(pivot);
  camera.position.set(0, 1.55, 7.4);
  camera.lookAt(0, 1.25, 0);
  const resize = () => {
    const width = Math.max(1, pose.renderer.domElement.parentElement?.clientWidth ?? 1), height = Math.max(1, pose.renderer.domElement.parentElement?.clientHeight ?? 1);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };
  const pose = { characterId, skinId, renderer, scene, frameId: 0, mixer: null, clips: {}, base: null, status: "모델 불러오는 중…", resizeObserver: new ResizeObserver(() => resize()) };
  characterPose = pose;
  pose.resizeObserver.observe(host);
  resize();
  renderCharacterPoseBar(pose);

  let dragging = false, pointerX = 0;
  renderer.domElement.addEventListener("pointerdown", (event) => { dragging = true; pointerX = event.clientX; renderer.domElement.setPointerCapture(event.pointerId); });
  renderer.domElement.addEventListener("pointermove", (event) => { if (!dragging) return; pivot.rotation.y += (event.clientX - pointerX) * 0.012; pointerX = event.clientX; });
  renderer.domElement.addEventListener("pointerup", () => { dragging = false; });
  renderer.domElement.addEventListener("pointercancel", () => { dragging = false; });

  const clock = new THREE.Clock();
  const animate = () => {
    if (characterPose !== pose) return;
    pose.frameId = requestAnimationFrame(animate);
    const delta = Math.min(clock.getDelta(), 0.05);
    pose.heldGun?.restorePose();
    pose.mixer?.update(delta);
    pose.heldGun?.update(delta, { actor: pose.previewFighter });
    pose.effects?.update(delta);
    // Ease back to facing the camera after a drag.
    if (!dragging) pivot.rotation.y *= Math.pow(0.04, delta);
    renderer.render(scene, camera);
  };
  animate();

  const source = getCharacterMotionSource(characterId, skinId);
  Promise.all([(source.usesFbxMotion ? staticPreviewCharacterLoader : previewCharacterLoader).loadAsync(source.paths.stop), heldGunModels(characterId, skinId)]).then(([asset, guns]) => {
    if (characterPose !== pose) return;
    const raw = source.usesFbxMotion ? asset : asset.scene;
    if (source.customModelSkin || source.usesFbxMotion) for (const stray of [...raw.children]) if (/^icosphere/i.test(stray.name)) raw.remove(stray);
    const model = source.authoredSkin ? prepareSeasonSkin(raw) : prepareCharacterScene(raw, characterId, skinId);
    model.traverse((part) => { if (part.isMesh) { part.castShadow = true; part.frustumCulled = false; } });
    const clean = (clip) => {
      const result = crystalWalkInPlace(clip)?.clone();
      if (!result) return null;
      result.tracks = result.tracks.filter((track) => !/^(?:RL_BoneRoot|output_unwrapped)\./.test(track.name) && !/^(?:RootMotion|RL_BoneRoot)\.position/.test(track.name));
      const first = Math.min(...result.tracks.filter((track) => track.times.length).map((track) => track.times[0]));
      if (Number.isFinite(first) && first > 0) for (const track of result.tracks) track.shift(-first);
      result.resetDuration();
      return result;
    };
    const animations = asset.animations || [];
    const named = (pattern) => animations.find((clip) => pattern.test(clip.name));
    const idle = named(/idle/i) ?? (/idle\.glb/.test(source.paths.stop) ? animations[0] : null);
    for (const [key, clip] of [["idle", idle], ["attack", named(/^attack$/i)], ["ultimate", named(/^ultimate$/i)]]) if (clip) pose.clips[key] = clean(clip);
    const mixer = new THREE.AnimationMixer(model);
    pose.mixer = mixer;
    const oneClipRig = source.paths.start === source.paths.stop && !pose.clips.idle;
    const standClip = pose.clips.idle ?? (animations[0] ? clean(animations[0]) : null);
    if (standClip) {
      const base = mixer.clipAction(standClip);
      if (pose.clips.idle) base.play();
      else {
        // Walk-only rigs: the stop clip ends standing; a single walk clip stands on its first frame (as in the game).
        base.setLoop(THREE.LoopOnce, 1);
        base.clampWhenFinished = true;
        base.play();
        if (oneClipRig) base.paused = true;
      }
      pose.base = base;
      mixer.update(0);
    }
    if (!pose.clips.idle && !oneClipRig && pose.base) mixer.setTime(Math.max(0, pose.base.getClip().duration - 0.001));
    model.updateMatrixWorld(true);
    const bounds = new THREE.Box3().setFromObject(model, true);
    const size = bounds.getSize(new THREE.Vector3());
    const scale = 2.5 / Math.max(size.y, size.x * 0.75, size.z * 0.75, 0.001);
    const holder = new THREE.Group();
    holder.add(model);
    holder.scale.setScalar(scale);
    const center = bounds.getCenter(new THREE.Vector3());
    holder.position.set(-center.x * scale, -bounds.min.y * scale, -center.z * scale);
    pivot.add(holder);
    pose.heldGun = guns && attachTanGuns(model, guns);
    pose.model = model;
    pose.look = wornModelSkin(characterId, skinId)?.effect;
    if (pose.look) pose.effects = createFactorySkinEffects(scene, () => 0, lightGraphics);
    mixer.addEventListener("finished", (event) => {
      if (event.action === pose.base || !pose.base) return;
      event.action.fadeOut(0.2);
      pose.base.reset().fadeIn(0.2).play();
      if (!pose.clips.idle) mixer.setTime(Math.max(0, pose.base.getClip().duration - 0.001));
    });
    pose.status = "드래그해서 돌려 보기";
    renderCharacterPoseBar(pose);
  }).catch((error) => {
    if (characterPose !== pose) return;
    pose.status = "모델을 불러오지 못했습니다.";
    renderCharacterPoseBar(pose);
    console.warn(error);
  });
}

function playCharacterPose(key) {
  const pose = characterPose;
  if (pose?.heldGun && key === "upgrade") {
    const fighter = pose.previewFighter ??= { gunStage: 0 };
    const overdrive = fighter.gunStage === TAN_GUNS.length - 1;
    if (!overdrive) fighter.gunStage++;
    pose.heldGun.changeGun(fighter, overdrive);
    return;
  }
  if (pose?.heldGun && key.startsWith("gun-")) {
    pose.previewFighter = { gunStage: Number(key.slice(4)) };
    pose.heldGun.fire(pose.previewFighter, { preview: true });
    const { gunStage } = pose.previewFighter, gun = TAN_GUNS[gunStage];
    if (gun.stream) pose.effects?.previewShots(pose.heldGun, gunStage, gun.hitsPerCharge, gun.attackCooldown);
    else pose.effects?.previewShots(pose.heldGun, gunStage, gun.interval ? gun.count : 1, gun.interval ?? 0);
    return;
  }
  const clip = pose?.clips[key];
  if (!pose?.mixer || !clip) return;
  const action = pose.mixer.clipAction(clip);
  action.setLoop(THREE.LoopOnce, 1);
  action.clampWhenFinished = true;
  pose.base?.fadeOut(0.15);
  action.reset().fadeIn(0.15).play();
  if (pose.look === 'welding') { pose.effects.clear(); pose.effects.punch(pose.model, key === 'ultimate'); }
}

function renderShop() {
  modalTitle.textContent = IS_OFFICIAL_TEST ? "정식 테스트 · 스킨" : IS_OFFICIAL_SEASON ? "정식 스킨 상점" : IS_BETA8_TEST ? "시즌 8 · 할로윈 상점" : "베타 시즌 상점";
  const description = IS_OFFICIAL_TEST ? "<p>모든 스킨을 바로 장착할 수 있습니다.</p>" : `<p>보유 코인: <strong>${betaState.coins.toLocaleString("ko-KR")}</strong>${IS_OFFICIAL_SEASON ? ` · 보석: <strong>${betaState.official.gems.toLocaleString("ko-KR")}</strong>` : ""}</p>`;
  modalContent.innerHTML = `${description}<div class="beta-grid">${BETA_SKINS.map((skin) => {
    const equipped = betaState.selectedSkins[skin.character] === skin.id;
    const owned = betaState.ownedSkins.includes(skin.id);
    return `<article class="beta-card">
      <span class="rarity ${skin.rarity}">${rarityName(skin.rarity)}</span>
      <h3>${getSkinName(skin)}</h3><p>${CHARACTERS.find((character) => character.id === skin.character)?.name || skin.character} 전용 · ${skin.testOnly ? "정식 테스트판 전용 스킨" : skin.season === "mainChampions" ? "메인 챔피언스 우승 보상" : skin.season === "official1" ? (skin.shop ? `${skin.theme} 스킨` : "정식 시즌 1 프리미엄 배틀 패스 보상") : skin.shop ? "챔피언스 스킨" : `시즌 ${skin.season.replace("beta", "")} ${skin.season === BETA_SEASON_ID && !IS_OFFICIAL_SEASON ? "신규" : "보관"} 스킨`}</p>
      ${IS_OFFICIAL_TEST && skin.from ? skin.gems ? `<p>${new Date(skin.from).toLocaleDateString("ko-KR", { timeZone: "Asia/Seoul", month: "long", day: "numeric" })} 출시 · ${skin.cost.toLocaleString("ko-KR")}코인 또는 보석 ${skin.gems}개</p>` : `<p>${new Date(skin.from).toLocaleDateString("ko-KR", { timeZone: "Asia/Seoul", month: "long", day: "numeric" })} 출시 · ${skin.cost.toLocaleString("ko-KR")}코인</p>` : ""}
      ${IS_OFFICIAL_TEST
        ? `<button type="button" data-test-skin="${skin.id}" ${equipped ? "disabled" : ""}>${equipped ? "장착 중" : "장착"}</button>`
        : `<button data-skin="${skin.id}" ${owned ? "disabled" : ""}>${owned ? "보유 중" : skin.cost === 0 ? getBetaText("shopFree") : `${skin.cost.toLocaleString("ko-KR")} 코인`}</button>${skin.gems && !owned ? ` <button data-skin="${skin.id}" data-skin-currency="gems">💎 ${skin.gems}</button>` : ""}`}
    </article>`;
  }).join("")}</div>`;
}

let assetShowroomViewer = null;

function closeAssetShowroomViewer() {
  if (!assetShowroomViewer) return;
  cancelAnimationFrame(assetShowroomViewer.frameId);
  assetShowroomViewer.resizeObserver.disconnect();
  assetShowroomViewer.scene.traverse((child) => {
    child.geometry?.dispose?.();
    const materials = Array.isArray(child.material) ? child.material : child.material ? [child.material] : [];
    for (const material of materials) {
      for (const value of Object.values(material)) value?.isTexture && value.dispose();
      material.dispose();
    }
  });
  assetShowroomViewer.renderer.dispose();
  assetShowroomViewer.host.replaceChildren();
  assetShowroomViewer = null;
}

function openAssetShowroomViewer(modelPath, modelName) {
  closeAssetShowroomViewer();
  const host = modalContent.querySelector("[data-asset-viewer-host]");
  const title = modalContent.querySelector("[data-asset-viewer-title]");
  const status = modalContent.querySelector("[data-asset-viewer-status]");
  const viewer = modalContent.querySelector(".asset-showroom-viewer");
  if (!host || !title || !status || !viewer) return;

  viewer.classList.remove("hidden");
  title.textContent = modelName;
  const isFbx = /\.fbx(?:\?|$)/i.test(modelPath);
  const isMeshyPreview = /assets\/3d\/(?:crystal|lavender)\//i.test(modelPath);
  status.textContent = `${isFbx ? "FBX" : "GLB"} 불러오는 중…`;
  host.replaceChildren();

  const previewScene = new THREE.Scene();
  const previewCamera = new THREE.PerspectiveCamera(35, 1, 0.01, 100);
  const previewRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  previewRenderer.outputColorSpace = THREE.SRGBColorSpace;
  previewRenderer.shadowMap.type = THREE.PCFSoftShadowMap;
  host.append(previewRenderer.domElement);

  previewScene.add(new THREE.HemisphereLight(0xeafaff, 0x18313b, 2.6));
  const keyLight = new THREE.DirectionalLight(0xffffff, 3.2);
  keyLight.position.set(4, 7, 5);
  keyLight.castShadow = true;
  applyGraphicsQuality(previewRenderer, keyLight, 512);
  previewScene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0x65dfff, 1.8);
  rimLight.position.set(-5, 3, -4);
  previewScene.add(rimLight);

  const modelPivot = new THREE.Group();
  previewScene.add(modelPivot);
  let mixer = null;
  let cameraDistance = 5;
  let dragging = false;
  let pointerX = 0;
  let pointerY = 0;

  const resize = () => {
    const width = Math.max(1, host.clientWidth);
    const height = Math.max(1, host.clientHeight);
    previewRenderer.setSize(width, height, false);
    previewCamera.aspect = width / height;
    previewCamera.updateProjectionMatrix();
  };
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(host);
  resize();

  const updateCamera = () => {
    previewCamera.position.set(0, 0.15, cameraDistance);
    previewCamera.lookAt(0, 0, 0);
  };
  updateCamera();

  previewRenderer.domElement.addEventListener("pointerdown", (event) => {
    dragging = true;
    pointerX = event.clientX;
    pointerY = event.clientY;
    previewRenderer.domElement.setPointerCapture(event.pointerId);
  });
  previewRenderer.domElement.addEventListener("pointermove", (event) => {
    if (!dragging) return;
    modelPivot.rotation.y += (event.clientX - pointerX) * 0.012;
    modelPivot.rotation.x = THREE.MathUtils.clamp(modelPivot.rotation.x + (event.clientY - pointerY) * 0.008, -0.55, 0.55);
    pointerX = event.clientX;
    pointerY = event.clientY;
  });
  previewRenderer.domElement.addEventListener("pointerup", () => { dragging = false; });
  previewRenderer.domElement.addEventListener("pointercancel", () => { dragging = false; });
  previewRenderer.domElement.addEventListener("wheel", (event) => {
    event.preventDefault();
    cameraDistance = THREE.MathUtils.clamp(cameraDistance + event.deltaY * 0.004, 2.1, 9);
    updateCamera();
  }, { passive: false });

  const clock = new THREE.Clock();
  const state = { renderer: previewRenderer, keyLight, resizeObserver, host, scene: previewScene, frameId: 0 };
  assetShowroomViewer = state;
  const animate = () => {
    if (assetShowroomViewer !== state) return;
    state.frameId = requestAnimationFrame(animate);
    const delta = Math.min(clock.getDelta(), 0.05);
    if (mixer) mixer.update(delta);
    if (!dragging) modelPivot.rotation.y += delta * 0.28;
    previewRenderer.render(previewScene, previewCamera);
  };
  animate();

  const previewLoader = isFbx ? new FBXLoader() : new GLTFLoader();
  previewLoader.load(modelPath, (asset) => {
    if (assetShowroomViewer !== state) return;
    const model = isFbx ? asset : asset.scene;
    const animations = asset.animations || [];
    // FBXLoader already converts these Meshy rigs to Y-up. Applying the
    // legacy Azure correction here turns forward root motion into upward motion.
    if (isFbx && !isMeshyPreview) model.rotateX(-Math.PI / 2);
    if (isMeshyPreview) {
      const strayMeshes = [];
      model.traverse((child) => {
        if (child.isMesh && /^Icosphere(?:\.\d+)?$/i.test(child.name)) strayMeshes.push(child);
      });
      for (const stray of strayMeshes) stray.removeFromParent();
    }
    model.traverse((child) => {
      if (!child.isMesh) return;
      child.castShadow = true;
      child.receiveShadow = true;
    });
    model.updateMatrixWorld(true);
    const bounds = new THREE.Box3().setFromObject(model, true);
    const size = bounds.getSize(new THREE.Vector3());
    const center = bounds.getCenter(new THREE.Vector3());
    const maxSize = Math.max(size.x, size.y, size.z, 0.001);
    const scale = 2.8 / maxSize;
    model.scale.setScalar(scale);
    model.position.set(-center.x * scale, -center.y * scale, -center.z * scale);
    modelPivot.add(model);
    cameraDistance = 5.2;
    updateCamera();
    if (animations.length) {
      mixer = new THREE.AnimationMixer(model);
      const clip = crystalWalkInPlace(animations[0]);
      clip.tracks = clip.tracks.filter((track) => {
        if (/^(?:RL_BoneRoot|output_unwrapped)\./.test(track.name)) return false;
        if (!isMeshyPreview || !/\.position$/i.test(track.name)) return true;
        const nodeName = track.name.slice(0, -".position".length);
        const node = model.getObjectByName(nodeName);
        return node?.parent?.isBone === true;
      });
      mixer.clipAction(clip).play();
    }
    status.textContent = animations.length ? "드래그 회전 · 휠 확대 · 애니메이션 재생 중" : "드래그 회전 · 휠 확대";
  }, undefined, () => {
    if (assetShowroomViewer === state) status.textContent = `${isFbx ? "FBX" : "GLB"}를 불러오지 못했습니다.`;
  });
}

function renderAssetShowroom() {
  closeAssetShowroomViewer();
  const glbCharacters = new Set(["red", "green", "blue", "orange", "yellow", "cyan", "pink", "purple", "ivory", "crimson", "gold", "chartreuse"]);
  const previewCharacters = [
    ...CHARACTERS,
    ...(!CHARACTERS.some((character) => character.id === "azure")
      ? [{ id: "azure", name: "Azure", rarity: "preview", previewOnly: true }]
      : []),
    { id: "crystal", name: "Crystal", rarity: "preview", previewOnly: true },
    ...(!CHARACTERS.some((character) => character.id === "lavender") ? [{ id: "lavender", name: "라벤더", rarity: "preview", previewOnly: true }] : []),
  ];
  const seasonAssets = Object.values(SKINS).filter((skin) => skin.season === BETA_SEASON_ID);
  modalTitle.textContent = "에셋 쇼룸";
  modalContent.innerHTML = `<section class="asset-showroom-viewer hidden" aria-live="polite">
    <div class="asset-showroom-viewer-head"><div><span>GLB PREVIEW</span><h3 data-asset-viewer-title>모델 미리보기</h3></div><button type="button" data-close-asset-viewer aria-label="미리보기 닫기">×</button></div>
    <div class="asset-showroom-canvas" data-asset-viewer-host></div>
    <p data-asset-viewer-status>GLB를 선택하세요.</p>
  </section><div class="beta-grid asset-showroom-grid">${previewCharacters.map((character) => {
    const usesFbx = ["azure", "crystal", "lavender"].includes(character.id);
    const usesGlb = glbCharacters.has(character.id);
    const usesModel = usesGlb || usesFbx;
    const modelPath = usesFbx
      ? character.id === "lavender" ? "assets/3d/lavender/normal/walk-m1s.fbx"
        : character.id === "crystal" ? "assets/3d/crystal/normal/crystal-walk.fbx" : "assets/3d/azure/normal/walk-m2l.fbx"
      : usesGlb
      ? character.id === "ivory" ? "assets/3d/ivory/ivory_preview.glb" : ["crimson", "gold"].includes(character.id) ? "assets/3d/cyan/walk-m1s.glb" : `assets/3d/${character.id}/walk-m1s.glb`
      : "Three.js 절차형 모델";
    const skinCount = seasonAssets.filter((skin) => skin.character === character.id).length;
    return `<article class="beta-card">
      <span class="rarity ${character.rarity}">${usesFbx ? "NEW · FBX PREVIEW" : usesGlb ? "GLB MODEL" : "PROCEDURAL"}</span>
      <h3>${character.name}</h3>
      <p>${character.id === "lavender" ? "라벤더 · Violet Bloom 모델링" : character.id === "crystal" ? "크리스탈 · 시즌 7 출시" : usesFbx ? "애저 · 시즌 6 출시" : usesGlb ? "걷기 시작·반복·정지 모션 에셋" : "코드로 생성되는 테스트 외형"}</p>
      <p>${character.id === "lavender" ? "시즌 8 출시 · 향수 스프레이와 향기 장판" : CHARACTERS.some(c => c.id === character.id) ? `캐릭터 선택에서 전투 가능 · 이번 시즌 스킨 ${skinCount}개` : "이전 시즌 외형 미리보기"}</p>
      <code>${modelPath}</code>
      ${usesModel ? `<button type="button" data-view-glb="${modelPath}" data-view-glb-name="${character.name}">${character.id === "lavender" ? "라벤더 프리뷰" : character.id === "crystal" ? "크리스탈 프리뷰" : usesFbx ? "애저 프리뷰" : "GLB 보기"}</button>` : ""}
    </article>`;
  }).join("")}</div>`;
  if (IS_BETA8_TEST) {
    modalContent.insertAdjacentHTML('beforeend', `<h2>신규 기본 모델 · 블랙과 화잇</h2><div class="beta-grid">${[
      ['black','블랙'],['white','화잇'],
    ].map(([id,name]) => `<article class="beta-card"><h3>${name}</h3><p>남성 기본형 · 모션 미리보기</p>${[
      ['Idle','대기'],['Walk','걷기'],['Attack','일반공격'],['Ultimate','궁극기'],
    ].map(([clip,label]) => `<button data-view-glb="assets/3d/${id}/normal/classic-locomotion.glb?v=${id === 'crystal' ? 2 : 1}" data-view-glb-name="${name} · ${label}" data-view-clip="${clip}">${label} 보기</button>`).join('')}</article>`).join('')}</div>`);
    modalContent.insertAdjacentHTML("beforeend", `<h2>시즌 8 할로윈 스킨 · 실제 FBX 4종</h2><div class="beta-grid">${Object.entries(SEASON8_MODEL_SKINS).map(([id, model]) => {
      const skin = SKINS[model.skinId];
      return `<article class="beta-card"><span class="rarity epic">HALLOWEEN · FBX</span><h3>${getSkinName(skin)}</h3><p>상점 보유 · 캐릭터에서 장착 · 실제 걷기 애니메이션</p><button data-view-glb="assets/3d/${model.folder}/walk-m1s.fbx" data-view-glb-name="${getSkinName(skin)}">스킨 모델 보기</button></article>`;
    }).join("")}</div>`);
  }
}

function buySkin(id, currency) {
  if (IS_OFFICIAL_TEST) return;
  const skin = SKINS[id];
  if (!skin || betaState.ownedSkins.includes(id)) return;
  if (skin.season !== BETA_SEASON_ID && !skin.shop) return;
  const result = buyShopSkin(betaState, skin, currency);
  if (!result.ok) return showToast(result.reason === "gems" ? "보석이 부족합니다." : "코인이 부족합니다.");
  saveBetaState();
  renderShop();
  showToast(`${getSkinName(skin)} 구매 완료`);
}

function renderDaily(result = "") {
  const rewardCount = betaState.daily.winRewards || 0;
  const pending = betaState.daily.pendingRewards || 0;
  const oneVsOneGames = betaState.oneVsOne.wins + betaState.oneVsOne.losses;
  const oneVsOneRate = oneVsOneGames ? Math.round(betaState.oneVsOne.wins / oneVsOneGames * 100) : 0;
  const claimed = pending <= 0, top = betaState.daily.topRewards || 0;
  modalTitle.textContent = "승리 별 보상";
  modalContent.innerHTML = `<div class="drop-box">
    <span class="rarity legendary">1승당 별 보상 1회</span>
    <h3>${claimed ? "승리해서 별을 획득하세요" : "별을 돌려 등급을 올려보세요"}</h3>
    <div class="drop-result">${result || `대기 ${pending}회 · 지금까지 ${rewardCount}회 수령`}</div>
    <div class="drop-result">쇼다운 4위 이내 전적: ${betaState.oneVsOne.wins}승 ${betaState.oneVsOne.losses}패 · 승률 ${oneVsOneRate}%</div>
    <p>승리할 때마다 별 보상 1회가 적립됩니다.</p>
    ${claimed ? "" : '<button type="button" data-daily-reveal>별 보상 열기</button>'}
    ${IS_OFFICIAL_TEST && pending > 1 ? `<button type="button" data-daily-all>${pending}개 모두 열기</button>` : ""}
    ${top ? `<button type="button" data-daily-top>최상위 등급 별 열기 (${top}개)</button>` : ""}
  </div>`;
}

async function renderStorybook() {
  modalTitle.textContent = "컬러스 스토리북";
  modalContent.innerHTML = '<p class="storybook-loading">컬러스 세계의 이야기를 불러오는 중…</p>';
  try {
    const response = await fetch("./beta-storybook-content.html", { cache: "no-store" });
    if (!response.ok) throw new Error("storybook content unavailable");
    modalContent.innerHTML = await response.text();
    const panel = modalContent.querySelector(".storybook-panel");
    if (isEnglish() && panel) { panel.dataset.korean = ""; panel.insertAdjacentHTML("beforebegin", "<p>스토리북은 아직 한국어로만 제공됩니다.</p>"); }
    const intro = panel?.querySelector(".storybook-intro");
    const chapters = [...(panel?.querySelectorAll(".storybook-chapter") || [])];
    if (panel && intro && chapters.length) {
      const toc = document.createElement("details");
      toc.className = "storybook-toc";
      toc.open = true;
      toc.innerHTML = '<summary>목차 · 원하는 장으로 바로 이동</summary><div class="storybook-toc-groups"></div>';
      const groupsHost = toc.querySelector(".storybook-toc-groups");
      let currentGroup = null;
      let chapterNumber = 0;
      [...panel.children].forEach((element) => {
        if (element.classList.contains("storybook-era")) {
          currentGroup = document.createElement("section");
          currentGroup.className = "storybook-toc-group";
          const heading = document.createElement("h3");
          heading.textContent = element.textContent.trim();
          const list = document.createElement("ol");
          currentGroup.append(heading, list);
          groupsHost.append(currentGroup);
          return;
        }
        if (!element.classList.contains("storybook-chapter")) return;
        chapterNumber += 1;
        const chapterHeading = element.querySelector("h3");
        if (!chapterHeading) return;
        const chapterId = `storybook-chapter-${chapterNumber}`;
        element.id = chapterId;
        if (!currentGroup) {
          currentGroup = document.createElement("section");
          currentGroup.className = "storybook-toc-group";
          currentGroup.innerHTML = "<h3>이야기</h3><ol></ol>";
          groupsHost.append(currentGroup);
        }
        const item = document.createElement("li");
        const link = document.createElement("a");
        link.href = `#${chapterId}`;
        link.textContent = chapterHeading.textContent.trim();
        link.addEventListener("click", (event) => {
          event.preventDefault();
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        });
        item.append(link);
        currentGroup.querySelector("ol").append(item);
      });
      intro.insertAdjacentElement("afterend", toc);
    }
  } catch (error) {
    modalContent.innerHTML = '<p class="storybook-loading">스토리북을 불러오지 못했습니다.</p>';
  }
}

const ORDER_EVENT_REWARDS = [[1,"코인 100개"],[3,"크레딧 50개"],[5,"아이스크림 핀"],[10,"코인 200개"],[25,"크레딧 150개"],[40,"아이스크림 가게 프로필 배경"],[50,"코인 500개"],[75,"크레딧 300개"],[90,"아이스크림 가게 프로필 배지"],[100,"완벽한 점장 칭호 + 특별 승리 연출"]];
function getOrderTrackPercent(progress) {
  if (progress <= 0) return 0;
  const milestones = ORDER_EVENT_REWARDS.map(([wins]) => wins);
  const reachedIndex = milestones.findIndex((wins) => progress < wins);
  if (reachedIndex < 0) return 100;
  const previousIndex = Math.max(0, reachedIndex - 1);
  const previousWins = reachedIndex === 0 ? 0 : milestones[previousIndex];
  const nextWins = milestones[reachedIndex];
  const segmentProgress = (progress - previousWins) / Math.max(1, nextWins - previousWins);
  const previousPercent = reachedIndex === 0 ? 0 : (previousIndex / (milestones.length - 1)) * 100;
  const nextPercent = (reachedIndex / (milestones.length - 1)) * 100;
  return previousPercent + (nextPercent - previousPercent) * segmentProgress;
}
function renderOrderEvent() {
  const progress = Math.min(100, betaState.orderEvent.progress);
  const trackPercent = getOrderTrackPercent(progress);
  const cosmetics = betaState.orderEvent.cosmetics;
  const ownedRewards = [cosmetics.iceCreamPin && "🍦 아이스크림 핀", cosmetics.shopProfileBackground && "▦ 가게 배경", cosmetics.shopProfileBadge && "🏅 가게 배지", cosmetics.perfectManagerTitle && "완벽한 점장"].filter(Boolean);
  modalTitle.textContent = "이벤트: 주문 왔어요~!";
  modalContent.innerHTML = `<section class="order-event"><div class="order-event-summary"><strong>${progress} / 100</strong><span>AI전 +1 · 플레이어전 +2</span></div>${ownedRewards.length ? `<div class="order-owned-rewards">${ownedRewards.map((reward) => `<span>${reward}</span>`).join("")}</div>` : ""}<div class="order-track-scroll"><div class="order-track"><div class="order-track-rail"><i style="width:${trackPercent}%"></i></div>${ORDER_EVENT_REWARDS.map(([wins,label],index)=>{const claimed=betaState.orderEvent.claimed.includes(wins);const unlocked=progress>=wins;const position=(index/(ORDER_EVENT_REWARDS.length-1))*100;return `<article class="order-stop ${claimed?"claimed":unlocked?"available":"locked"}" style="left:${position}%"><strong>${wins}승</strong><button data-order-claim="${wins}" ${!unlocked||claimed?"disabled":""} aria-label="${wins}승 보상 ${label}"><span>${claimed?"✓":unlocked?"!":"🔒"}</span></button><p>${label}</p></article>`;}).join("")}</div></div></section>`;
}
function claimOrderReward(wins) {
  if (betaState.orderEvent.progress < wins || betaState.orderEvent.claimed.includes(wins)) return;
  const cosmetics = betaState.orderEvent.cosmetics;
  if (wins === 1) betaState.coins += 100;
  if (wins === 3) betaState.credits += 50;
  if (wins === 5) cosmetics.iceCreamPin = true;
  if (wins === 10) betaState.coins += 200;
  if (wins === 25) betaState.credits += 150;
  if (wins === 40) cosmetics.shopProfileBackground = true;
  if (wins === 50) betaState.coins += 500;
  if (wins === 75) betaState.credits += 300;
  if (wins === 90) cosmetics.shopProfileBadge = true;
  if (wins === 100) {
    cosmetics.perfectManagerTitle = true;
    cosmetics.specialVictoryEffect = true;
  }
  betaState.orderEvent.claimed.push(wins); saveBetaState(); renderOrderEvent(); showToast("이벤트 보상 수령 완료");
}

function playOrderVictoryEffect() {
  if (!betaState.orderEvent.cosmetics.specialVictoryEffect) return;
  const effect = document.createElement("div");
  effect.className = "order-victory-effect";
  effect.innerHTML = `<strong>완벽한 점장!</strong>${Array.from({ length: 28 }, (_, index) => `<i style="--i:${index}">🍦</i>`).join("")}`;
  document.body.append(effect);
  setTimeout(() => effect.remove(), 2600);
}

// 9단계 이름은 말 그대로 "???"다. 자리표시자가 아니라 확정된 이름.
const BETA_DAILY_REWARD_TIERS = [
  { id: "common", name: "일반", credits: 100, coins: 250 },
  { id: "rare", name: "희귀", credits: 150, coins: 400 },
  { id: "epic", name: "초희귀", credits: 250, coins: 700 },
  { id: "mythic", name: "신화", credits: 400, coins: 1200 },
  { id: "legendary", name: "전설", credits: 600, coins: 2000 },
  { id: "unique", name: "유니크", credits: 900, coins: 3200 },
  { id: "ultra", name: "울트라 전설", credits: 1400, coins: 5000 },
  { id: "transcend", name: "초월", credits: 2100, coins: 8000 },
  { id: "unknown", name: "???", credits: 3200, coins: 12000 },
  { id: "absolute", name: "절대", credits: 5000, coins: 20000 },
];
// 정식은 12단계(11 고귀 · 12 영광) 보상표를 쓴다 (official/progression.js).
const DAILY_REWARD_TIERS = IS_OFFICIAL_SEASON ? STAR_REWARD_TIERS : BETA_DAILY_REWARD_TIERS;
let dailyRewardTopDrop = false; // 최상위 등급 확정 별 (AI 대결 5단계)
let dailyRewardTierIndex = 0;
let dailyRewardMaxTierIndex = DAILY_REWARD_TIERS.length - 1;
let dailyRewardSpinning = false;
let dailyRewardComplete = false;
const DAILY_REWARD_UPGRADE_ATTEMPTS = 4;
const DAILY_REWARD_UPGRADE_CHANCE = 0.12;
const DAILY_REWARD_COMMON_UPGRADE_CHANCE = 0.25;
const DAILY_REWARD_UPGRADE_ALL_BONUS = 0.03;
let dailyRewardAttemptsUsed = 0;
let dailyRewardLastEffectTier = -1;

const DAILY_REWARD_JUMP_WEIGHTS = [
  { steps: 1, weight: 40 }, { steps: 2, weight: 20 },
  { steps: 3, weight: 12 }, { steps: 4, weight: 8 },
  { steps: 5, weight: 6 }, { steps: 6, weight: 5 },
  { steps: 7, weight: 4 }, { steps: 8, weight: 2.5 },
  { steps: 9, weight: 1.5 }, { steps: 10, weight: 1 },
  ...(IS_OFFICIAL_SEASON ? STAR_EXTRA_JUMPS : []),
];

function formatDailyRewardChance(value) { return `${Number((value * 100).toFixed(2))}%`; }

function renderDailyRewardOdds() {
  if (!dailyRewardUpgradeOddsBody || !dailyRewardJumpOddsBody) return;
  const bulkCommon = Math.min(1, DAILY_REWARD_COMMON_UPGRADE_CHANCE + DAILY_REWARD_UPGRADE_ALL_BONUS);
  const bulkLater = Math.min(1, DAILY_REWARD_UPGRADE_CHANCE + DAILY_REWARD_UPGRADE_ALL_BONUS);
  dailyRewardUpgradeOddsBody.innerHTML = `
    <tr><td>별 클릭</td><td>${formatDailyRewardChance(DAILY_REWARD_COMMON_UPGRADE_CHANCE)}</td><td>${formatDailyRewardChance(DAILY_REWARD_UPGRADE_CHANCE)}</td></tr>
    <tr><td>한 번에 사용</td><td>${formatDailyRewardChance(bulkCommon)}</td><td>${formatDailyRewardChance(bulkLater)}</td></tr>
    <tr><td>일반 마지막 기회</td><td>100%</td><td>-</td></tr>`;
  if (IS_OFFICIAL_TEST) {
    const odds = document.getElementById("daily-reward-gadget-odds") ?? Object.assign(document.createElement("p"), { id: "daily-reward-gadget-odds" });
    odds.textContent = `가젯이 덤으로 나올 확률: ${DAILY_REWARD_TIERS.map((tier, i) => `${tier.name} ${formatDailyRewardChance(STAR_GADGET_CHANCE[i])}`).join(" · ")}. 가진 캐릭터 중 아직 없는 가젯만 나옵니다.`;
    dailyRewardJumpOddsBody.closest("table").after(odds);
  }
  const totalWeight = DAILY_REWARD_JUMP_WEIGHTS.reduce((sum, item) => sum + item.weight, 0);
  const cells = DAILY_REWARD_JUMP_WEIGHTS.map(({ steps, weight }) =>
    `<td>${steps}단계</td><td>${formatDailyRewardChance(weight / totalWeight)}</td>`);
  dailyRewardJumpOddsBody.innerHTML = Array.from({ length: Math.ceil(cells.length / 4) }, (_, row) =>
    `<tr>${cells.slice(row * 4, row * 4 + 4).join("")}</tr>`).join("");
}

function setDailyRewardOddsOpen(open) { dailyRewardOdds?.classList.toggle("hidden", !open); }

function rollUpgradeJumpSteps() {
  const totalWeight = DAILY_REWARD_JUMP_WEIGHTS.reduce((sum, item) => sum + item.weight, 0);
  let roll = Math.random() * totalWeight;
  for (const { steps, weight } of DAILY_REWARD_JUMP_WEIGHTS) {
    if (roll < weight) return steps;
    roll -= weight;
  }
  return 1;
}

function dailyRewardAttemptsLeft() {
  return Math.max(0, DAILY_REWARD_UPGRADE_ATTEMPTS - dailyRewardAttemptsUsed);
}

function dailyRewardAtTopTier() { return dailyRewardTierIndex >= dailyRewardMaxTierIndex; }

function triggerDailyRewardTierEffect(tierIndex) {
  const legendaryTierIndex = DAILY_REWARD_TIERS.findIndex((tier) => tier.id === "legendary");
  if (!dailyRewardFx || tierIndex < legendaryTierIndex || tierIndex === dailyRewardLastEffectTier) return;
  dailyRewardLastEffectTier = tierIndex;
  const tier = DAILY_REWARD_TIERS[tierIndex];
  const tierNumber = tierIndex + 1;
  const isTierSevenPlus = tierNumber >= 7;
  const isMaxTier = tierNumber === DAILY_REWARD_TIERS.length;
  const colors = { legendary: "#ffd84d", mythic: "#ff657a", unique: "#b06bff", ultra: "#ff8a1e", transcend: "#00e5ff", unknown: "#e0aaff", absolute: "#ffffff", exalted: "#ff4fd8", glorious: "#ffe9a8" };
  dailyRewardReveal.style.setProperty("--reward-fx", colors[tier.id] ?? "#ffd84d");
  dailyRewardReveal.classList.add("high-tier");
  dailyRewardReveal.classList.toggle("tier-7-plus", isTierSevenPlus);
  dailyRewardReveal.classList.toggle("max-tier", isMaxTier);
  dailyRewardFx.replaceChildren();
  const particleCount = isMaxTier ? 220 : isTierSevenPlus ? 96 + (tierNumber - 7) * 32 : 34 + (tierIndex - legendaryTierIndex) * 8;
  for (let index = 0; index < particleCount; index += 1) {
    const particle = document.createElement("i");
    particle.className = "daily-reward-particle";
    const angle = Math.random() * Math.PI * 2;
    const distanceScale = isMaxTier ? .88 : isTierSevenPlus ? .68 : .48;
    const distance = 150 + Math.random() * Math.min(window.innerWidth, window.innerHeight) * distanceScale;
    particle.style.setProperty("--particle-x", `${Math.cos(angle) * distance}px`);
    particle.style.setProperty("--particle-y", `${Math.sin(angle) * distance}px`);
    particle.style.setProperty("--particle-size", `${3 + Math.random() * (isMaxTier ? 15 : isTierSevenPlus ? 11 : 8)}px`);
    particle.style.setProperty("--particle-delay", `${Math.random() * .18}s`);
    dailyRewardFx.appendChild(particle);
  }
  if (isTierSevenPlus) {
    const waveCount = isMaxTier ? 6 : 2 + (tierNumber - 7);
    for (let index = 0; index < waveCount; index += 1) {
      const wave = document.createElement("i");
      wave.className = "daily-reward-wave";
      wave.style.setProperty("--wave-delay", `${index * .12}s`);
      dailyRewardFx.appendChild(wave);
    }
    const shardCount = isMaxTier ? 56 : 18 + (tierNumber - 7) * 8;
    for (let index = 0; index < shardCount; index += 1) {
      const shard = document.createElement("i");
      shard.className = "daily-reward-shard";
      const angle = (index / shardCount) * Math.PI * 2 + Math.random() * .08;
      const distance = (isMaxTier ? 52 : 38) + Math.random() * 32;
      shard.style.setProperty("--shard-angle", `${angle}rad`);
      shard.style.setProperty("--shard-distance", `${distance}vmin`);
      shard.style.setProperty("--shard-delay", `${Math.random() * .22}s`);
      dailyRewardFx.appendChild(shard);
    }
  }
  dailyRewardFx.classList.remove("burst");
  void dailyRewardFx.offsetWidth;
  dailyRewardFx.classList.add("burst");
  setTimeout(() => dailyRewardFx.classList.remove("burst"), 1500);
}

function rollDailyRewardUpgrade(chanceBonus = 0) {
  const canUpgrade = dailyRewardTierIndex < dailyRewardMaxTierIndex;
  const guaranteedCommonUpgrade = dailyRewardTierIndex === 0 && dailyRewardAttemptsLeft() === 1;
  const baseChance = dailyRewardTierIndex === 0 ? DAILY_REWARD_COMMON_UPGRADE_CHANCE : DAILY_REWARD_UPGRADE_CHANCE;
  const upgraded = canUpgrade && (guaranteedCommonUpgrade || Math.random() < Math.min(1, baseChance + chanceBonus));
  if (upgraded) dailyRewardTierIndex = Math.min(dailyRewardMaxTierIndex, dailyRewardTierIndex + rollUpgradeJumpSteps());
  else dailyRewardAttemptsUsed += 1;
  return upgraded;
}

function updateDailyRewardReveal() {
  const tier = DAILY_REWARD_TIERS[dailyRewardTierIndex];
  const remaining = dailyRewardAttemptsLeft();
  dailyRewardReveal.dataset.tier = tier.id;
  dailyRewardReveal.dataset.upgradeAttemptsUsed = String(dailyRewardAttemptsUsed);
  dailyRewardReveal.dataset.upgradeAttemptsRemaining = String(remaining);
  dailyRewardGrade.textContent = tier.name;
  dailyRewardAttempts.textContent = dailyRewardComplete
    ? `업그레이드 ${dailyRewardAttemptsUsed}회 완료`
    : `업그레이드 기회 ${remaining} / ${DAILY_REWARD_UPGRADE_ATTEMPTS}`;
  // 남은 기회가 있고 아직 최고 등급이 아닐 때만 일괄 사용 버튼을 보여준다
  const showUpgradeAll = !dailyRewardComplete && remaining > 0 && !dailyRewardAtTopTier();
  dailyRewardUpgradeAll.classList.toggle("hidden", !showUpgradeAll);
  dailyRewardUpgradeAll.textContent = `남은 ${remaining}회 한 번에 사용`;
  triggerDailyRewardTierEffect(dailyRewardTierIndex);
}

function showDailyRewardReveal(top = false) {
  dailyRewardTopDrop = top === true;
  if ((betaState.daily[dailyRewardTopDrop ? "topRewards" : "pendingRewards"] || 0) <= 0) {
    showToast("승리해서 별 보상을 획득하세요");
    return false;
  }
  dailyRewardTierIndex = 0;
  dailyRewardMaxTierIndex = betaState.daily.lastRewardTierId === DAILY_REWARD_TIERS.at(-1).id
    ? DAILY_REWARD_TIERS.length - 2 : DAILY_REWARD_TIERS.length - 1;
  if (dailyRewardTopDrop) dailyRewardTierIndex = dailyRewardMaxTierIndex = DAILY_REWARD_TIERS.length - 1;
  dailyRewardSpinning = false;
  dailyRewardComplete = false;
  dailyRewardAttemptsUsed = 0;
  dailyRewardLastEffectTier = -1;
  dailyRewardReveal.classList.remove("high-tier", "tier-7-plus", "max-tier");
  dailyRewardReveal.style.removeProperty("--reward-fx");
  dailyRewardFx?.replaceChildren();
  dailyRewardStar.disabled = false;
  dailyRewardStar.classList.remove("spinning");
  dailyRewardUpgradeAll.disabled = false;
  dailyRewardMessage.textContent = "별을 클릭해 보상을 확인하세요";
  dailyRewardReturn.classList.add("hidden");
  setDailyRewardOddsOpen(false);
  updateDailyRewardReveal();
  modal.classList.add("hidden");
  document.body.classList.add("daily-reveal-active");
  dailyRewardReveal.classList.remove("hidden");
  return true;
}

// 정한 등급의 보상 하나를 지급한다. 저장은 부른 쪽에서 한다.
function grantDailyReward(tierIndex) {
  const tier = DAILY_REWARD_TIERS[tierIndex], type = Math.random() < 0.5 ? "coins" : "credits", amount = tier[type];
  betaState[type] += amount;
  // 가젯은 코인·크레딧에 덤으로 나온다. 정식 테스트판에서 먼저 확인한다.
  const gadget = IS_OFFICIAL_TEST ? rollStarGadget(betaState, tierIndex, CHARACTERS.filter(c => GADGETS[c.id] || BETA_CHARACTERS[c.id]?.gadget).map(c => c.id), { allOpen: true }) : null;
  const daily = betaState.daily, currency = type === "coins" ? "코인" : "크레딧";
  const pile = dailyRewardTopDrop ? "topRewards" : "pendingRewards";
  daily[pile] = Math.max(0, (daily[pile] || 0) - 1);
  daily.winRewards = (daily.winRewards || 0) + 1;
  Object.assign(daily, { rewardGrade: tier.name, rewardType: type, rewardAmount: amount, rewardCurrency: currency });
  if (!dailyRewardTopDrop) daily.lastRewardTierId = tier.id;
  return { tier, type, amount, currency, gadget };
}
const starGadgetName = id => `${CHARACTERS.find(c => c.id === id)?.name ?? id} 가젯`;

function finishDailyReward() {
  dailyRewardComplete = true;
  updateDailyRewardReveal();
  const { tier, amount, currency, gadget } = grantDailyReward(dailyRewardTierIndex);
  saveBetaState();
  dailyRewardStar.disabled = true;
  dailyRewardMessage.textContent = `${tier.name} 보상 · ${amount} ${currency}${gadget ? ` + ${starGadgetName(gadget)}` : ""} 획득!`;
  dailyRewardReturn.classList.remove("hidden");
}

// 쌓인 별을 모두 연다. 확률은 「한 번에 사용」과 같다.
function openAllDailyRewards() {
  const total = { coins: 0, credits: 0 }, gadgets = [], count = betaState.daily.pendingRewards || 0; let best = 0;
  dailyRewardTopDrop = false;
  for (let i = 0; i < count; i++) {
    dailyRewardTierIndex = 0; dailyRewardAttemptsUsed = 0;
    dailyRewardMaxTierIndex = DAILY_REWARD_TIERS.length - (betaState.daily.lastRewardTierId === DAILY_REWARD_TIERS.at(-1).id ? 2 : 1);
    while (dailyRewardAttemptsLeft() > 0 && !dailyRewardAtTopTier()) rollDailyRewardUpgrade(DAILY_REWARD_UPGRADE_ALL_BONUS);
    const reward = grantDailyReward(dailyRewardTierIndex);
    total[reward.type] += reward.amount; if (reward.gadget) gadgets.push(reward.gadget); best = Math.max(best, dailyRewardTierIndex);
  }
  saveBetaState();
  renderDaily(`별 ${count}개 · 최고 등급 ${DAILY_REWARD_TIERS[best].name}<br>코인 ${total.coins.toLocaleString("ko-KR")} · 크레딧 ${total.credits.toLocaleString("ko-KR")}${gadgets.length ? `<br>가젯: ${gadgets.map(starGadgetName).join(", ")}` : ""}`);
}

// 남은 기회를 한 번에 소모한다. 판정 확률은 한 번씩 누르는 것과 같다.
// 성공해도 기회가 줄지 않으므로, 끝날 때까지(실패 소진 또는 최고 등급) 자동으로 굴린다
dailyRewardUpgradeAll.addEventListener("click", () => {
  if (dailyRewardSpinning || dailyRewardComplete) return;
  if (dailyRewardAttemptsLeft() <= 0 || dailyRewardAtTopTier()) return;
  dailyRewardSpinning = true;
  dailyRewardStar.classList.add("spinning");
  dailyRewardUpgradeAll.disabled = true;
  dailyRewardMessage.textContent = "남은 기회를 한 번에 사용합니다…";
  const startTierIndex = dailyRewardTierIndex;
  const startTier = DAILY_REWARD_TIERS[dailyRewardTierIndex].name;
  setTimeout(() => {
    while (dailyRewardAttemptsLeft() > 0 && !dailyRewardAtTopTier()) {
      rollDailyRewardUpgrade(DAILY_REWARD_UPGRADE_ALL_BONUS);
    }
    dailyRewardStar.classList.remove("spinning");
    dailyRewardSpinning = false;
    const gained = dailyRewardTierIndex - startTierIndex;
    const endTier = DAILY_REWARD_TIERS[dailyRewardTierIndex].name;
    updateDailyRewardReveal();
    finishDailyReward();
    dailyRewardMessage.textContent = gained > 0
      ? `${startTier} → ${endTier} · ${gained}단계 상승! ${dailyRewardMessage.textContent}`
      : `${startTier} 등급 유지 · ${dailyRewardMessage.textContent}`;
  }, 900);
});

dailyRewardStar.addEventListener("click", () => {
  if (dailyRewardSpinning || dailyRewardComplete) return;
  dailyRewardSpinning = true;
  dailyRewardStar.classList.add("spinning");
  dailyRewardMessage.textContent = "별이 회전하고 있습니다…";
  setTimeout(() => {
    dailyRewardStar.classList.remove("spinning");
    dailyRewardSpinning = false;
    const upgraded = rollDailyRewardUpgrade();
    updateDailyRewardReveal();
    const attemptsRemaining = dailyRewardAttemptsLeft();
    if (attemptsRemaining <= 0 || dailyRewardAtTopTier()) {
      finishDailyReward();
      return;
    }
    dailyRewardMessage.textContent = upgraded
      ? `${DAILY_REWARD_TIERS[dailyRewardTierIndex].name} 등급으로 상승! 기회는 그대로 ${attemptsRemaining}회`
      : `등급 유지 · 남은 기회 ${attemptsRemaining}회`;
  }, 900);
});

dailyRewardReturn.addEventListener("click", () => {
  dailyRewardReveal.classList.add("hidden");
  document.body.classList.remove("daily-reveal-active");
});

dailyRewardHelp?.addEventListener("click", () => {
  renderDailyRewardOdds();
  setDailyRewardOddsOpen(true);
});
dailyRewardOddsClose?.addEventListener("click", () => setDailyRewardOddsOpen(false));
dailyRewardOdds?.addEventListener("click", (event) => {
  if (event.target === dailyRewardOdds) setDailyRewardOddsOpen(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !dailyRewardOdds?.classList.contains("hidden")) setDailyRewardOddsOpen(false);
});

function renderBeta7Quests() {
  modalTitle.textContent = "시즌 7 · 유적 탐사 퀘스트";
  const quests = [
    ["첫 번째 발굴", "젬 20개 획득"], ["이건 내 보물이다", "한 판에 젬 5개 이상 보유하고 승리"],
    ["보물 운반자", "젬을 들고 총 120초 생존"], ["도굴꾼(?)", "적이 떨어뜨린 젬 30개 획득"],
    ["유적 수호자", "젬을 5개 이상 가진 아군 근처에서 적 10명 처치"], ["욕심은 위험해", "젬 8개 이상 보유한 적 처치"],
    ["대탈출", "탈출 카운트다운 시작 후 한 명도 죽지 않고 승리"], ["보석 수집가", "시즌 중 젬 총 300개 획득"],
  ];
  modalContent.innerHTML = `<div class="storybook-intro"><span>LOST GOLDEN RUINS</span><h2>발굴 → 젬 획득 → 봉인 해제 → 탈출</h2><p>보물을 훔치기 시작하자 잠들어 있던 유적이 깨어난다.</p></div><div class="beta-grid">${quests.map(([name, condition]) => `<article><span class="rarity rare">유적 조사</span><h3>${name}</h3><p>${condition}</p><button disabled>준비 중</button></article>`).join("")}</div>`;
}

function renderBeta8Quests(page = 0) {
  modalTitle.textContent = IS_OFFICIAL_SEASON ? '시즌 퀘스트 · 보상 트랙' : '시즌 8 · 할로윈 보상 트랙';
  const total = questStats(betaState.beta8Quests), points = questPoints(total);
  const claimed = new Set(questClaims(betaState.beta8QuestClaimed));
  const number = n => n.toLocaleString('ko-KR', { maximumFractionDigits: 2 });
  const size = 20, lastPage = Math.ceil(BETA8_QUEST_REWARDS.length / size) - 1;
  page = Math.max(0, Math.min(lastPage, Math.floor(Number(page) || 0)));
  const available = BETA8_QUEST_REWARDS.filter(r => points >= r.goal && !claimed.has(r.goal));
  const rewardText = r => [r.coins ? `코인 ${number(r.coins)}` : '', r.credits ? `크레딧 ${number(r.credits)}` : ''].filter(Boolean).join(' + ');
  const navigation = `<nav aria-label="보상 트랙 페이지"><button data-quest-page="0" ${page === 0 ? 'disabled' : ''}>처음</button> <button data-quest-page="${page - 1}" ${page === 0 ? 'disabled' : ''}>이전</button> <span>${page + 1} / ${lastPage + 1} 페이지</span> <button data-quest-page="${page + 1}" ${page === lastPage ? 'disabled' : ''}>다음</button> <button data-quest-page="${lastPage}" ${page === lastPage ? 'disabled' : ''}>10,000점 보기</button></nav>`;
  modalContent.innerHTML = `<section class="storybook-intro"><span>${IS_OFFICIAL_SEASON ? 'SEASON 1' : 'HALLOWEEN'} · REWARD TRACK</span><h2>시즌 누적 ${number(points)} 포인트</h2><progress max="10000" value="${Math.min(10000, points)}" aria-label="시즌 보상 트랙 전체 진행도"></progress><p>최종 목표 10,000점 · 수령 ${claimed.size} / ${BETA8_QUEST_REWARDS.length}단계</p><p>킬 1회 = 1점 · 회복량 2,000 = 1점 · 피해량 1,000 = 1점</p><p>소수 점수도 누적 · 완주한 경기만 반영 · 연습·중도 퇴장·자연 회복·설치물 제외</p><p>처치 ${number(total.kills)}회 · 회복 ${number(Math.round(total.healing))} · 피해 ${number(Math.round(total.damage))}</p><button data-quest-claim-all ${available.length ? '' : 'disabled'}>받을 수 있는 보상 모두 받기 (${available.length})</button></section>${navigation}<div class="beta-grid">${BETA8_QUEST_REWARDS.slice(page * size, (page + 1) * size).map(r => {
    const received = claimed.has(r.goal), ready = points >= r.goal;
    return `<article class="beta-card" data-quest-goal="${r.goal}"><span class="rarity ${ready ? 'legendary' : 'rare'}">${received ? '수령 완료' : ready ? '달성 완료' : '진행 중'}</span><h3>누적 ${number(r.goal)} 포인트</h3><progress max="${r.goal}" value="${Math.min(r.goal, points)}" aria-label="${r.goal}포인트 달성 진행도"></progress><p>${number(Math.min(r.goal, points))} / ${number(r.goal)}</p><p>${rewardText(r)}</p><button data-quest-claim="${r.goal}" ${received || !ready ? 'disabled' : ''}>${received ? '수령 완료' : ready ? '보상 받기' : '아직 잠김'}</button></article>`;
  }).join('')}</div>${navigation}${IS_OFFICIAL_SEASON ? '' : '<button type="button" data-beta8-overview>시즌 업데이트 보기</button>'}`;
  modalContent.querySelectorAll('[data-quest-page]').forEach(button => button.addEventListener('click', () => renderBeta8Quests(Number(button.dataset.questPage))));
  modalContent.querySelectorAll('[data-quest-claim]').forEach(button => button.addEventListener('click', () => {
    const reward = claimQuestReward(betaState, Number(button.dataset.questClaim));
    if (!reward) return;
    saveBetaState(); renderBeta8Quests(page); showToast(rewardText(reward) + ' 획득!');
  }));
  modalContent.querySelector('[data-quest-claim-all]').addEventListener('click', () => {
    const earned = {coins:0,credits:0}; let count = 0;
    for (const r of BETA8_QUEST_REWARDS) { const reward = claimQuestReward(betaState, r.goal); if (reward) { earned.coins += reward.coins; earned.credits += reward.credits; count++; } }
    if (!count) return;
    saveBetaState(); renderBeta8Quests(page); showToast(count + '단계 · ' + rewardText(earned) + ' 획득!');
  });
  modalContent.querySelector('[data-beta8-overview]')?.addEventListener('click', renderBeta8Overview);
}

function renderBeta8Overview() {
  modalTitle.textContent = "시즌 8 · 할로윈 업데이트";
  const skins = BETA_SKINS.filter(skin => skin.season === "beta8");
  modalContent.innerHTML = `<section class="storybook-intro"><span>HALLOWEEN · BETA SEASON 8</span><h2>라벤더·살몬과 할로윈 스킨 4종</h2><p>${CHARACTERS.length}종 캐릭터 전투 · 할로윈 로비·로딩 화면·UI · 오렌지·퍼플 궁극기 포함</p><p>KNOCKOUT 출시 · 플레이어와 아군 AI 2명 대 적 AI 3명 · 2라운드 선승 · 라운드 중 부활 없음 · 45초부터 독안개</p></section><div class="beta-grid">${skins.map(skin => `<article class="beta-card"><span class="rarity ${skin.rarity}">${rarityName(skin.rarity)}</span><h3>${getSkinName(skin)}</h3><p>${skin.desc}</p><p>무료 시험 · 캐릭터 메뉴에서 장착·해제</p><button data-open-beta8-character="${skin.character}">캐릭터에서 보기</button></article>`).join("")}</div>`;
  modalContent.querySelectorAll("[data-open-beta8-character]").forEach(button => button.addEventListener("click", () => {
    const id = button.dataset.openBeta8Character;
    renderCharacters();
    modalContent.querySelector(`[data-character="${id}"]`)?.closest("article")?.scrollIntoView({ block: "center" });
  }));
}

function renderBetaPatchNotes() {
  // Entries with showFrom stay hidden on the public page until that time (the test page shows them early).
  const notes = { ...BETA9_PATCH_NOTES, updates: BETA9_PATCH_NOTES.updates.filter(u => IS_OFFICIAL_TEST || (!u.testOnly && (!u.showFrom || Date.now() >= Date.parse(u.showFrom)))) };
  modalTitle.textContent = `${notes.title} · ${notes.updates[0]?.date ?? notes.date}`;
  const sections = [['new', '신규'], ['system', '시스템'], ['balance', '밸런스 조정'], ['fix', '버그 수정']];
  const dirs = { buff: '▲ 상향', nerf: '▼ 하향', adjust: '◆ 조정', rework: '◆ 리워크' };
  const dirKind = type => (type === 'buff' || type === 'nerf' ? type : '');
  const change = ([stat, before, after, kind], fallback) => { kind ??= fallback; return `<li${kind ? ` class="patch-${kind}"` : ''}><b>${stat}</b><span><s>${before}</s> → <strong>${after}</strong></span></li>`; };
  const logItem = item => `<li><div class="patch-log-target"><b>${item.target}</b>${item.dir ? `<span class="patch-dir ${item.dir}">${dirs[item.dir]}</span>` : ''}${item.scope ? `<span class="patch-scope">${item.scope}</span>` : ''}</div>${item.text ? `<p>${item.text}</p>` : ''}${item.lines ? `<ul class="patch-changes">${item.lines.map(line => change(line, dirKind(item.dir))).join('')}</ul>` : ''}</li>`;
  const update = u => `<article class="patch-log-entry"><header>${u.date}${u.title ? ` · ${u.title}` : ''}</header>${sections.filter(([key]) => u.sections[key]?.length).map(([key, label]) => `<h4 class="patch-log-sec ${key}">${label}</h4><ul class="patch-log-items">${u.sections[key].map(logItem).join('')}</ul>`).join('')}</article>`;
  const card = (group, c) => `<article class="beta-card patch-card patch-${group.type}"><span class="patch-badge ${group.type}">${group.label}</span><h3>${c.name}</h3><ul class="patch-changes">${c.changes.map(line => change(line, dirKind(group.type))).join('')}</ul>${c.note ? `<p>${c.note}</p>` : ''}</article>`;
  modalContent.innerHTML = `<section class="storybook-intro"><span>SEASON 1 · UPDATE</span><h2>${notes.title}</h2>${isEnglish() ? "" : `<p>${notes.intro}</p>`}</section>`
    + (isEnglish() ? "<p>패치 노트는 아직 한국어로만 제공됩니다.</p>" : "") + `<div data-korean><section class="patch-log">${notes.updates.map(update).join('')}</section><h3 class="patch-detail-title">베타 시즌 9 상세 변경 내역</h3>`
    + notes.groups.map(group => `<h3 class="patch-group-title ${group.type}">${group.label} · ${group.characters.length}${group.unit ?? '명'}</h3><div class="beta-grid">${group.characters.map(c => card(group, c)).join('')}</div>`).join('') + '</div>';
}

function openPanel(panel) {
  closeAssetShowroomViewer();
  closeCharacterPose();
  modal.classList.remove("hidden");
  if (panel === "characters") { characterDetailId = null; renderCharacters(); }
  if (panel === "records") betaRecords?.render();
  if (panel === "shop") renderShop();
  if (panel === "assets") renderAssetShowroom();
  if (panel === "daily") renderDaily();
  if (panel === "storybook") renderStorybook();
  if (panel === "orders") renderOrderEvent();
  if (panel === "seaprops") renderSeasonProps();
  if (panel === "patchnotes") renderBetaPatchNotes();
  if (panel === "road") officialUi?.renderCharacterRoad();
  if (panel === "battlepass") officialUi?.renderBattlePass();
  if (panel === "gemshop") officialUi?.renderGemShop();
  if (panel === "ranked") officialUi?.renderRanked();
  if (panel === "christmas") officialUi?.renderChristmas();
  if (panel === "factory") officialUi?.renderFactory();
  if (panel === "duoOpening") officialUi?.renderDuoOpening();
  if (panel === "spring") officialUi?.renderSpring();
  if (panel === "modes") lobbyPlay?.renderModes();
  if (panel === "quests") IS_BETA8_TEST ? renderBeta8Quests() : IS_BETA7_TEST ? renderBeta7Quests() : showToast("베타 시즌 7 전용 퀘스트입니다.");
}
document.querySelectorAll("[data-panel]").forEach((button) => button.addEventListener("click", () => openPanel(button.dataset.panel)));
function closeBetaModal() {
  closeAssetShowroomViewer();
  closeCharacterPose();
  modal.classList.add("hidden");
}
document.getElementById("modal-close").addEventListener("click", closeBetaModal);
modal.addEventListener("click", (event) => { if (event.target === modal) closeBetaModal(); });
modalContent.addEventListener("click", (event) => {
  const glbButton = event.target.closest("[data-view-glb]");
  if (glbButton) openAssetShowroomViewer(glbButton.dataset.viewGlb, glbButton.dataset.viewGlbName || "GLB 모델");
  if (event.target.closest("[data-close-asset-viewer]")) {
    closeAssetShowroomViewer();
    modalContent.querySelector(".asset-showroom-viewer")?.classList.add("hidden");
  }
  const poseButton = event.target.closest("[data-character-pose-play]");
  if (poseButton) playCharacterPose(poseButton.dataset.characterPosePlay);
  const characterDetailButton = event.target.closest("[data-character-detail]");
  if (characterDetailButton) { characterDetailId = characterDetailButton.dataset.characterDetail; renderCharacters(); modalContent.closest(".beta-modal-card")?.scrollTo(0, 0); }
  if (event.target.closest("[data-character-list]")) { characterDetailId = null; renderCharacters(); }
  const characterButton = event.target.closest("[data-character]");
  if (characterButton) characterButton.dataset.action === "road" ? openPanel("road") : characterButton.dataset.action === "buy" ? buyCharacter(characterButton.dataset.character) : selectCharacter(characterButton.dataset.character);
  const testSkinButton = event.target.closest("[data-test-skin]");
  if (IS_OFFICIAL_TEST && testSkinButton) {
    const skin = SKINS[testSkinButton.dataset.testSkin];
    if (skin) equipSkin(skin.character, skin.id, renderShop);
  }
  const skinButton = event.target.closest("[data-skin]");
  if (skinButton) buySkin(skinButton.dataset.skin, skinButton.dataset.skinCurrency);
  const equipSkinButton = event.target.closest("[data-equip-skin]");
  if (equipSkinButton) equipSkin(equipSkinButton.dataset.skinCharacter, equipSkinButton.dataset.equipSkin);
  const unequipSkinButton = event.target.closest("[data-unequip-skin]");
  if (unequipSkinButton) unequipSkin(unequipSkinButton.dataset.unequipSkin);
  if (event.target.closest("[data-daily-all]")) { openAllDailyRewards(); return; }
  if (event.target.closest("[data-daily-top]")) { showDailyRewardReveal(true); return; }
  if (event.target.closest("[data-daily-reveal]")) {
    modal.classList.add("hidden");
    showDailyRewardReveal();
  }
  const orderClaim = event.target.closest("[data-order-claim]");
  if (orderClaim) claimOrderReward(Number(orderClaim.dataset.orderClaim));
  const equipPropButton = event.target.closest("[data-equip-prop]");
  if (equipPropButton) equipSeasonProp(equipPropButton.dataset.propCategory, equipPropButton.dataset.equipProp);
  const unequipPropButton = event.target.closest("[data-unequip-prop]");
  if (unequipPropButton) unequipSeasonProp(unequipPropButton.dataset.unequipProp);
});
betaPinButton?.addEventListener("click", triggerSeaPin);
betaSprayButton?.addEventListener("click", triggerSeaSpray);
applySeasonPropVisuals();

const CRIMSON = BETA_CHARACTERS.crimson;
const crimsonSlashes = [];
const betaProjectiles = [];
let betaAttackGeneration = 0;
const damagePopups = [];
let generalAttackReady = true;

// 본 게임(main.js)의 createDamagePopup을 그대로 이식한 데미지 숫자 표시
function createDamagePopup(position, amount, color = "#ffd27a", prefixOverride = null) {
  const popupCanvas = document.createElement("canvas");
  popupCanvas.width = 128;
  popupCanvas.height = 64;
  const ctx = popupCanvas.getContext("2d");
  ctx.font = "bold 40px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.lineWidth = 6;
  ctx.strokeStyle = "rgba(0, 0, 0, 0.7)";
  ctx.fillStyle = color;
  const prefix = prefixOverride ?? (color === "#ff5c5c" ? "-" : "");
  const text = `${prefix}${Math.round(amount)}`;
  ctx.strokeText(text, 64, 32);
  ctx.fillText(text, 64, 32);

  const texture = new THREE.CanvasTexture(popupCanvas);
  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: texture, transparent: true, depthTest: false }),
  );
  sprite.scale.set(1.4, 0.7, 1);
  sprite.position.copy(position);
  sprite.position.y += 3.6;
  sprite.position.x += (Math.random() - 0.5) * 0.6;
  scene.add(sprite);
  damagePopups.push({ mesh: sprite, life: 0.7, maxLife: 0.7 });
}
let purpleAttackIndex = 0;
let goldUltimateCharge = 0;
let goldUltimatePending = null;
let redUltimateCharge = 0;
let redGuardUntil = 0;
let redGuardMesh = null;
let pinkUltimateCharge = 0;
let azureUltimateCharge = 0;
let crystalUltimateCharge = 0;
let yellowUltimateCharge = 0;
let orangeUltimateCharge = 0;
let purpleUltimateCharge = 0;
let beta6Combat = null;
let beta6PlayerActor = null;
let lavenderSpecialCharge = 0;
let lavenderPractice = null;
let salmonPractice = null;
let raspberryPractice = null;
let raspberryUltimateCharge = 0;
let raspberryAimRange = 10;
let salmonUltimateCharge = 0;
let salmonAimRange = 8.5;
// 장거리 캐스팅 (Salmon's gadget) stretches only the next ultimate's throw.
function salmonMaxAimRange(ultimate = false) {
  const def = BETA_CHARACTERS.salmon, actor = beta6PlayerActor?.id === "salmon" ? beta6PlayerActor : null;
  return ultimate ? def.ultimate.castRange * (actor?.empoweredUltimate === "longCast" ? (actor.g?.rangeMultiplier ?? 1) : 1) : def.attackRange;
}
const salmonBattleVisuals = createSalmonVisuals(scene,groundHeightAt);
const raspberryVisuals = createRaspberryVisuals(scene, groundHeightAt);
const blackWhiteVisuals = createBlackWhiteVisuals(scene,groundHeightAt);
const brownVisuals = createBrownVisuals(scene, groundHeightAt);
const haciendaVisuals = createHaciendaVisuals(scene, groundHeightAt);
const beigeCreamVisuals = createBeigeCreamVisuals(scene, groundHeightAt);
const cloverOliveVisuals = createCloverOliveVisuals(scene, groundHeightAt, { onPanCaught: owner => cueCloverOlive(owner, "Catch") });
// Clover and Olive have a gadget clip; Olive also catches the returning pan when standing still.
function cueCloverOlive(owner, name) {
  if (!CLOVER_OLIVE_MODELS[owner.id]) return;
  const mine = owner === beta6PlayerActor || owner === enginePractice?.actor;
  (owner.bot ?? (mine ? activeCharacterMotion : null))?.skinMotion?.cue(name);
}
const tanPracticeVisuals = createTanPracticeVisuals(scene, groundHeightAt, p => playerSkinLook() === 'tools' ? createFactoryBullet(tanGunStage(p.gun)) : createTanBullet(p.gun));
let enginePractice = null;
function updateFactoryEffects(dt) {
  const world = beta6Combat ?? enginePractice?.world, actor = beta6Combat ? beta6PlayerActor : enginePractice?.actor;
  if (world && actor && playerSkinLook() === 'tools') factoryEffects.watchBullets(world, actor, activeCharacterMotion?.heldGun, tanGunStage);
  factoryEffects.update(dt);
}
function playPlayerSkinEffect(kind) {
  const id = betaState.selectedCharacter;
  if (playerSkinLook()) return true; // this skin draws its own effects
  return skinEffects.burst(id,betaState.selectedSkins[id],kind,player.position);
}
let purpleJumpState = null;
let goldAttackSequence = 0;
const goldAttackCharge = new Map();
const goldStageHits = new Map();
// 크리스탈 연쇄 수정탄 — 한 번의 공격에서 같은 단계는 한 대상에게 한 번만 맞는다.
const crystalStageHits = new Map();
let crystalAttackSequence = 0;
const malfunctionZones = [];
const ivoryIceCreamZones = [];
const mintIceZones = [];
const greenBushes = [];
const yellowCircuitDevices = [];
const yellowCircuitEffects = [];
const yellowCircuitWires = [];
const GREEN_BUSH_REVEAL_RANGE = 3;
let greenStealthIndicator = null;
let greenConcealedPrev = false;
const GREEN_CONCEAL_OPACITY = 0.28;
const greenConcealMaterialCache = new WeakMap();

function ensureMalfunctionIndicator(target) {
  if (target.userData.malfunctionIndicator) return target.userData.malfunctionIndicator;
  const group = new THREE.Group();
  const material = new THREE.MeshStandardMaterial({
    color: 0xffc928,
    emissive: 0xff7a00,
    emissiveIntensity: 1.4,
    metalness: 0.45,
    roughness: 0.25,
  });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.07, 6, 24), material);
  ring.rotation.x = Math.PI / 2;
  group.add(ring);
  for (const angle of [-Math.PI / 4, Math.PI / 4]) {
    const slash = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.05, 0.12), material);
    slash.rotation.z = angle;
    group.add(slash);
  }
  for (let i = 0; i < 3; i += 1) {
    const spark = new THREE.Mesh(new THREE.OctahedronGeometry(0.12, 0), material);
    const angle = (i / 3) * Math.PI * 2;
    spark.position.set(Math.sin(angle) * 0.95, 0.15 + (i % 2) * 0.22, Math.cos(angle) * 0.95);
    group.add(spark);
  }
  group.position.y = target.userData.kind === "alphaBoss" ? 9.2 : 2.35;
  group.visible = false;
  group.userData.material = material;
  target.add(group);
  target.userData.malfunctionIndicator = group;
  return group;
}

function damageTarget(target, damage, causesKnockback = false, bypassGuard = false) {
  if (!target.visible) return;
  if (clock.elapsedTime < (target.userData.invulnerableUntil ?? 0)) return;
  if (target.userData.goldRushBot) {
    damageGoldRushBot(target.userData.goldRushBot, damage, true);
    return;
  }
  const guardReduction = !bypassGuard && target.userData.redGuardUntil > clock.elapsedTime ? (target.userData.redGuardReduction ?? 0) : 0;
  const finalDamage = damage * (1 - guardReduction);
  createDamagePopup(target.position, finalDamage);
  target.userData.health -= finalDamage;
  if (target.userData.isRobot) target.userData.lastCombatAt = clock.elapsedTime;
  if (target.userData.healthBar) updateGoldRushHealthBar(target.userData.healthBar, target.userData.health, target.userData.maxHealth);
  if (causesKnockback) {
    const pushX = target.position.x - player.position.x;
    const pushZ = target.position.z - player.position.z;
    const pushLength = Math.hypot(pushX, pushZ) || 1;
    const pushStrength = target.userData.kind === "alphaBoss" ? 2.2 : 5.5;
    target.userData.knockbackX = (pushX / pushLength) * pushStrength;
    target.userData.knockbackZ = (pushZ / pushLength) * pushStrength;
    target.userData.hitRecoil = 1;
  }
  createHitImpact(target.position);
  createRedThemeHitEffect(target.position);
  flashTarget(target);
  if (target.userData.health <= 0) {
    if (target.userData.isAlly && target.visible) {
      target.userData.deadPosition = target.position.clone();
      createPinkAllyDeathEffect(target);
    }
    target.visible = false;
  }
}

function getActiveRedThemeSkin() {
  const skinId = betaState.selectedSkins[betaState.selectedCharacter] || "";
  return skinEffectProfile(betaState.selectedCharacter,skinId)?.basic && skinId.startsWith("beta_red_") ? skinId : "";
}

// 부드럽게 퍼지는 원형 그라디언트. 단색 평면보다 이펙트가 덜 밋밋해진다.
let _sparkTexture = null;
function getSparkTexture() {
  if (_sparkTexture) return _sparkTexture;
  const size = 64;
  const canvasEl = document.createElement("canvas");
  canvasEl.width = size;
  canvasEl.height = size;
  const ctx = canvasEl.getContext("2d");
  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, "rgba(255,255,255,1)");
  gradient.addColorStop(0.35, "rgba(255,255,255,0.55)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  _sparkTexture = new THREE.CanvasTexture(canvasEl);
  return _sparkTexture;
}

// 피격 임팩트 — 스킨과 무관하게 모든 타격에서 터진다.
// 밝은 코어와 퍼지는 잔광을 겹쳐 타격감을 준다.
function createHitImpact(position, color = 0xffd9a0) {
  const core = new THREE.Mesh(
    new THREE.SphereGeometry(0.22, 10, 8),
    new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95, depthWrite: false, blending: THREE.AdditiveBlending }),
  );
  core.position.copy(position);
  core.position.y += 0.9;
  scene.add(core);
  crimsonSlashes.push({ group: core, mesh: core, life: 0.16, maxLife: 0.16, grow: 2.4 });

  const glow = new THREE.Mesh(
    new THREE.PlaneGeometry(1.5, 1.5),
    new THREE.MeshBasicMaterial({
      map: getSparkTexture(), color, transparent: true, opacity: 0.85,
      depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    }),
  );
  glow.position.copy(core.position);
  glow.lookAt(camera.position);
  scene.add(glow);
  crimsonSlashes.push({ group: glow, mesh: glow, life: 0.28, maxLife: 0.28, grow: 2.1 });

}

function createRedThemeHitEffect(position) {
  const skinId = getActiveRedThemeSkin();
  if (!skinId) return;
  const color = skinId === "beta_red_crimson" ? 0x9b001b : skinId === "beta_red_red" ? 0xff334d : 0xd22530;
  const pulse = new THREE.Mesh(
    new THREE.RingGeometry(0.2, skinId === "beta_red_red" ? 0.85 : 0.62, 24),
    new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.9,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  pulse.rotation.x = -Math.PI / 2;
  pulse.position.copy(position);
  pulse.position.y += 0.18;
  scene.add(pulse);
  crimsonSlashes.push({ group: pulse, mesh: pulse, life: 0.3, maxLife: 0.3 });
}

function createGreenBoomerangMesh() {
  const shape = new THREE.Shape();
  const outerRadius = 0.62;
  const innerRadius = 0.34;
  const start = -Math.PI * 0.78;
  const end = Math.PI * 0.78;
  for (let i = 0; i <= 18; i += 1) {
    const angle = start + (end - start) * (i / 18);
    const x = Math.cos(angle) * outerRadius;
    const y = Math.sin(angle) * outerRadius;
    if (i === 0) shape.moveTo(x, y); else shape.lineTo(x, y);
  }
  for (let i = 18; i >= 0; i -= 1) {
    const angle = start + (end - start) * (i / 18);
    shape.lineTo(Math.cos(angle) * innerRadius, Math.sin(angle) * innerRadius);
  }
  shape.closePath();
  const material = new THREE.MeshStandardMaterial({
    color: 0x74ee18,
    emissive: 0x2a9a08,
    emissiveIntensity: 1.2,
    roughness: 0.28,
    metalness: 0.08,
  });
  const mesh = new THREE.Mesh(new THREE.ShapeGeometry(shape), material);
  mesh.scale.set(1.05, 1.05, 1.05);
  return mesh;
}

// 블루 — 뒤로 갈수록 가늘어지는 유선형 구슬 (스피드 감을 실루엣으로 표현)
// 블루 — 구슬 머리 + 뒤로 갈수록 가늘어지는 꼬리(혜성 모양)
function createBlueMarbleMesh() {
  const group = new THREE.Group();
  const headRadius = 0.14;
  const head = new THREE.Mesh(
    new THREE.SphereGeometry(headRadius, 12, 10),
    new THREE.MeshStandardMaterial({
      color: 0x4f83ff, emissive: 0x1c3fbf, emissiveIntensity: 1.4,
      metalness: 0.5, roughness: 0.15, transparent: true, opacity: 0.95,
    }),
  );
  group.add(head);
  const tailLength = 0.5;
  const tail = new THREE.Mesh(
    // openEnded로 바닥면을 없애 구슬 뒤에 자연스럽게 이어지도록 한다
    new THREE.ConeGeometry(0.1, tailLength, 10, 1, true),
    new THREE.MeshBasicMaterial({
      color: 0x9fc6ff, transparent: true, opacity: 0.45,
      depthWrite: false, blending: THREE.AdditiveBlending,
    }),
  );
  // 콘의 뾰족한 끝(로컬 +Y)이 진행 방향의 반대(뒤쪽)를 향하도록 -90도 회전
  tail.rotation.x = -Math.PI / 2;
  tail.position.z = -(headRadius + tailLength / 2 - 0.05);
  group.add(tail);
  group.scale.setScalar(BETA_CHARACTERS.blue.bulletHitboxMultiplier??1);
  return group;
}

// 민트 — 아이스크림 스쿱 + 뒤쪽 와플콘 실루엣
function createMintIceCreamMesh() {
  const group = new THREE.Group();
  const scoopRadius = 0.22;
  const scoop = new THREE.Mesh(
    new THREE.SphereGeometry(scoopRadius, 12, 10),
    new THREE.MeshStandardMaterial({ color: 0x98ffed, emissive: 0x2fae8f, emissiveIntensity: 0.35, roughness: 0.4, metalness: 0.05 }),
  );
  group.add(scoop);
  const coneLength = 0.34;
  const cone = new THREE.Mesh(
    // openEnded로 바닥면을 없애 스쿱 뒤에 자연스럽게 이어지도록 한다
    new THREE.ConeGeometry(scoopRadius, coneLength, 8, 1, true),
    new THREE.MeshStandardMaterial({ color: 0xd9a24d, roughness: 0.78, metalness: 0 }),
  );
  // 콘의 뾰족한 끝(로컬 +Y)이 진행 방향의 반대(뒤쪽)를 향하도록 -90도 회전.
  // 콘 밑면이 스쿱 중심 쪽으로 반지름의 절반만큼 파고들어 스쿱과 절반
  // 겹치도록 배치한다.
  cone.rotation.x = -Math.PI / 2;
  cone.position.z = -(scoopRadius / 2 + coneLength / 2);
  group.add(cone);
  return group;
}

// 옐로우 — 지그재그 번개 모양 실루엣
function createYellowBoltMesh() {
  const shape = new THREE.Shape();
  shape.moveTo(-0.1, 0.32);
  shape.lineTo(0.08, 0.06);
  shape.lineTo(-0.04, 0.06);
  shape.lineTo(0.1, -0.32);
  shape.lineTo(-0.06, -0.02);
  shape.lineTo(0.06, -0.02);
  shape.closePath();
  const mesh = new THREE.Mesh(
    new THREE.ShapeGeometry(shape),
    new THREE.MeshBasicMaterial({
      color: 0xfff45a, transparent: true, opacity: 0.95,
      side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending,
    }),
  );
  return mesh;
}

// 시안 — 압축 알약 캡슐 실루엣
function createCyanPillMesh() {
  const mesh = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.09, 0.28, 4, 8),
    new THREE.MeshStandardMaterial({
      color: 0x32f4ff, emissive: 0x0aa4b8, emissiveIntensity: 1.1,
      metalness: 0.3, roughness: 0.2, transparent: true, opacity: 0.95,
    }),
  );
  mesh.rotation.x = Math.PI / 2;
  return mesh;
}

// 퍼플 — 얇고 뾰족한 독침 실루엣
function createPurpleNeedleMesh() {
  const mesh = new THREE.Mesh(
    new THREE.ConeGeometry(0.095, 0.78, 8),
    new THREE.MeshStandardMaterial({
      color: 0xc04cff, emissive: 0x6a1899, emissiveIntensity: 1.2,
      metalness: 0.2, roughness: 0.25, transparent: true, opacity: 0.95,
    }),
  );
  mesh.rotation.x = Math.PI / 2;
  return mesh;
}

// Ultimate thorns anchor their tail at the burst center, rather than straddling it.
function createPurpleThornMesh() {
  const mesh = createPurpleNeedleMesh();
  mesh.geometry.translate(0, 0.39, 0);
  return mesh;
}

// 퍼플 — 독병(플라스크) 실루엣: 몸통 + 목 + 마개
function createPurpleVialMesh() {
  const group = new THREE.Group();
  const glass = new THREE.MeshStandardMaterial({
    color: 0x9b3fd6, transparent: true, opacity: 0.75, roughness: 0.15, metalness: 0.1,
  });
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), glass);
  body.scale.set(1, 1.15, 1);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.16, 8), glass);
  neck.position.y = 0.24;
  const cork = new THREE.Mesh(
    new THREE.CylinderGeometry(0.075, 0.075, 0.08, 8),
    new THREE.MeshStandardMaterial({ color: 0x5d3b16, roughness: 0.9 }),
  );
  cork.position.y = 0.34;
  group.add(body, neck, cork);
  return group;
}

// 레드 궁극기(레드 가드) — 저면체 와이어프레임 껍질 + 은은한 채움 구체로
// 밋밋한 반투명 구체 대신 에너지 실드처럼 보이게 한다.
function createRedGuardShield() {
  const group = new THREE.Group();
  const fill = new THREE.Mesh(
    new THREE.SphereGeometry(1.75, 20, 14),
    new THREE.MeshBasicMaterial({ color: 0xffd34e, transparent: true, opacity: 0.08, depthWrite: false, side: THREE.DoubleSide }),
  );
  const shellGeo = new THREE.IcosahedronGeometry(1.8, 1);
  const shell = new THREE.Mesh(
    shellGeo,
    new THREE.MeshBasicMaterial({ color: 0xffe487, wireframe: true, transparent: true, opacity: 0.55, depthWrite: false }),
  );
  group.add(fill, shell);
  return group;
}

// 샤트뢰즈 — 어떤 탄이 나올지 모르는 컨셉에 맞춰 불안정하게 뒤틀린 저면체
// 실루엣. 탄종마다 색·발광 강도만 다르고 형태는 동일해 "무작위 탄환" 느낌을 준다.
function createChartreuseRoundMesh(roundType) {
  const paint = {
    enhanced: { color: 0xfff200, emissive: 0xc8a600, emissiveIntensity: 1.6, opacity: 0.98 },
    cc: { color: 0x9acd32, emissive: 0x5c8a12, emissiveIntensity: 1.2, opacity: 0.96 },
    plague: { color: 0x241832, emissive: 0x3fae2a, emissiveIntensity: 1.3, opacity: 0.95 },
    blank: { color: 0xffffff, emissive: 0x888888, emissiveIntensity: 0.4, opacity: 0.6 },
  }[roundType] || { color: 0xffffff, emissive: 0x888888, emissiveIntensity: 0.6, opacity: 0.9 };
  const mesh = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.17, 0),
    new THREE.MeshStandardMaterial({
      color: paint.color, emissive: paint.emissive, emissiveIntensity: paint.emissiveIntensity,
      metalness: 0.25, roughness: 0.35, transparent: true, opacity: paint.opacity,
    }),
  );
  return mesh;
}

function createOrangeFruitMesh(radius = 0.32) {
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 10, 8), new THREE.MeshStandardMaterial({ color: 0xf28b21, roughness: 0.78, metalness: 0 }));
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.16, 8), new THREE.MeshStandardMaterial({ color: 0x5d3b16, roughness: 0.9 }));
  stem.position.y = radius * 0.92;
  const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 5), new THREE.MeshStandardMaterial({ color: 0x3f8b35, roughness: 0.86 }));
  leaf.scale.set(1.35, 0.24, 0.58); leaf.position.set(0.09, radius * 1.08, 0); leaf.rotation.z = -0.35;
  mesh.add(stem, leaf); mesh.userData.attackVisual = "orangeFruit";
  return mesh;
}

// 로비와 대전 모두 같은 회전 속도와 카메라 기준을 사용한다.
function updateBetaProjectileSpin(mesh, type, dt) {
  if (type === "boomerang") {
    mesh.userData.visualSpin = ((mesh.userData.visualSpin ?? 0) + dt * 8) % (Math.PI * 2);
    mesh.quaternion.copy(camera.quaternion);
    mesh.rotateZ(mesh.userData.visualSpin);
  } else if (!["cyanUltimate", "marble", "needle", "purpleThorn", "mintIceCream"].includes(type)) {
    mesh.userData.spinBaseYaw ??= mesh.rotation.y;
    mesh.userData.visualSpin = ((mesh.userData.visualSpin ?? 0) + dt * 9) % (Math.PI * 2);
    mesh.rotation.y = mesh.userData.spinBaseYaw + mesh.userData.visualSpin;
  }
}

function updateIvoryZoneVisual(group, expiresAt, time) {
  const puddle = group.children.find(child => child.geometry?.type === "CircleGeometry");
  if (!puddle) return;
  const remaining = Math.max(0, expiresAt - time);
  puddle.material.opacity = 0.5 + Math.min(0.32, remaining * 0.08);
  puddle.scale.setScalar(1 + Math.sin(time * 4) * 0.025);
}

function fireBetaProjectile({ angle = 0, yawOverride = null, lateralOffset = 0, speed, range, damage, color, radius = 0.18, splash = 0, type = "shot", returnSpeedMultiplier = 1, returnDamageMultiplier = 1, causesKnockback = false, pierces = false, maxBounces = 0 }) {
  const yaw = yawOverride ?? player.rotation.y + angle;
  const redThemeSkin = getActiveRedThemeSkin();
  const redThemeColor = redThemeSkin === "beta_red_crimson" ? 0x8f0019 : redThemeSkin === "beta_red_red" ? 0xff2842 : 0xd72834;
  const isOrangeFruit = type === "orangeFruit";
  const CUSTOM_PROJECTILE_MESHES = {
    boomerang: createGreenBoomerangMesh,
    marble: createBlueMarbleMesh,
    electric: createYellowBoltMesh,
    cyanShot: createCyanPillMesh,
    needle: createPurpleNeedleMesh,
    vial: createPurpleVialMesh,
    mintIceCream: createMintIceCreamMesh,
    chartreuse_enhanced: () => createChartreuseRoundMesh("enhanced"),
    chartreuse_cc: () => createChartreuseRoundMesh("cc"),
    chartreuse_plague: () => createChartreuseRoundMesh("plague"),
    chartreuse_blank: () => createChartreuseRoundMesh("blank"),
    chartreuse_heaven: () => betaTransformUi().heavenMesh(),
  };
  const mesh = CUSTOM_PROJECTILE_MESHES[type]
    ? CUSTOM_PROJECTILE_MESHES[type]()
    : isOrangeFruit ? createOrangeFruitMesh(radius)
    : new THREE.Mesh(
    new THREE.SphereGeometry(radius, 10, 8),
    redThemeSkin
      ? new THREE.MeshStandardMaterial({
        color: redThemeColor,
        emissive: redThemeColor,
        emissiveIntensity: redThemeSkin === "beta_red_red" ? 2.2 : 1.5,
        metalness: 0.35,
        roughness: 0.18,
        transparent: true,
        opacity: 0.96,
      })
      : new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.92 }),
  );
  if (redThemeSkin) mesh.scale.setScalar(redThemeSkin === "beta_red_red" ? 1.25 : 1.12);
  if (type === "marble" || type === "needle" || type === "mintIceCream") {
    // 콘 모양은 로컬 +Z를 향하도록 rotation.x를 먼저 눕혔으므로,
    // YXZ 순서로 y(yaw)를 더해야 발사 방향을 그대로 따라간다.
    mesh.rotation.order = "YXZ";
    mesh.rotation.y = yaw;
  }
  const launchHeight = type === "vial" ? VIAL_LAUNCH_HEIGHT : 1.25;
  mesh.position.set(
    player.position.x + Math.cos(yaw) * lateralOffset,
    player.position.y + launchHeight,
    player.position.z - Math.sin(yaw) * lateralOffset,
  );
  scene.add(mesh);
  betaProjectiles.push({ mesh, characterId: betaState.selectedCharacter, vx: Math.sin(yaw) * speed, vz: Math.cos(yaw) * speed, speed, returnSpeedMultiplier, returnDamageMultiplier, traveled: 0, returnTraveled: 0, range, damage, splash, type, hitRadius: radius, hit: new Set(), causesKnockback, pierces, bouncesRemaining: maxBounces, bounceCount: 0, launchY: mesh.position.y });
  canvas.dataset.projectilesFired = String(Number(canvas.dataset.projectilesFired || 0) + 1);
  canvas.dataset.lastProjectileType = type;
}

function addIvorySprinkles(parent, radius = 0.34, yOffset = 0) {
  const sprinkleColors = [0xff5f6d, 0x4cc9f0, 0xffc857, 0x9b5de5, 0x55d66b];
  for (let i = 0; i < 12; i += 1) {
    const angle = (i / 12) * Math.PI * 2;
    const y = yOffset + 0.02 + (i % 4) * radius * 0.22;
    const surfaceRadius = Math.sqrt(Math.max(0.02, radius * radius - (y - yOffset) * (y - yOffset)));
    const sprinkle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.018, 0.12, 6),
      new THREE.MeshStandardMaterial({ color: sprinkleColors[i % sprinkleColors.length], roughness: 0.48 }),
    );
    sprinkle.position.set(Math.cos(angle) * surfaceRadius, y, Math.sin(angle) * surfaceRadius);
    sprinkle.rotation.set(Math.sin(angle) * 0.65, angle, Math.cos(angle) * 0.65);
    parent.add(sprinkle);
  }
}

function addIvoryGroundSprinkles(parent, radius) {
  const colors = [0xff5f6d, 0x4cc9f0, 0xffc857, 0x9b5de5, 0x55d66b];
  for (let i = 0; i < 18; i += 1) {
    // 황금각 + sqrt 반지름으로 원 전체에 균등하게 배치한다.
    const angle = i * 2.39996;
    const distance = radius * 0.88 * Math.sqrt((i + 0.5) / 18);
    const sprinkle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.014, 0.014, 0.11, 6),
      new THREE.MeshStandardMaterial({ color: colors[i % colors.length], roughness: 0.5 }),
    );
    sprinkle.position.set(Math.cos(angle) * distance, 0.035, Math.sin(angle) * distance);
    sprinkle.rotation.set(Math.PI / 2, angle, 0);
    parent.add(sprinkle);
  }
}

function createIvoryScoopMesh() {
  const scoop = new THREE.Group();
  const cream = new THREE.MeshStandardMaterial({ color: 0xffffe8, roughness: 0.72 });
  const cone = new THREE.MeshStandardMaterial({ color: 0xd7a45b, roughness: 0.88 });
  const ball = new THREE.Mesh(new THREE.SphereGeometry(0.34, 14, 10), cream);
  const wafer = new THREE.Mesh(new THREE.ConeGeometry(0.25, 0.55, 10), cone);
  wafer.position.y = -0.34;
  wafer.rotation.z = Math.PI;
  scoop.add(ball, wafer);

  // 초희귀 점원 아이보리 전용 토핑: 아이스크림 표면에 색색의 스프링클을 고정한다.
  addIvorySprinkles(scoop, 0.34, 0);
  return scoop;
}

function fireIvoryIceCream(targetX, targetZ, fromUltimate = false) {
  const def = BETA_CHARACTERS.ivory;
  const dx = targetX - player.position.x;
  const dz = targetZ - player.position.z;
  const range = Math.max(0.01, Math.hypot(dx, dz));
  const mesh = createIvoryScoopMesh();
  mesh.position.set(player.position.x, player.position.y + 1.35, player.position.z);
  scene.add(mesh);
  betaProjectiles.push({
    mesh, characterId: "ivory", vx: (dx / range) * def.iceCreamSpeed, vz: (dz / range) * def.iceCreamSpeed,
    speed: def.iceCreamSpeed, traveled: 0, returnTraveled: 0, range, damage: def.iceCreamDamage,
    splash: 0, type: "ivoryIceCream", hitRadius: 0.34, hit: new Set(), causesKnockback: false,
    launchY: mesh.position.y, landingX: targetX, landingZ: targetZ, fromUltimate,
  });
  canvas.dataset.projectilesFired = String(Number(canvas.dataset.projectilesFired || 0) + 1);
  canvas.dataset.lastProjectileType = "ivoryIceCream";
}

function chargeIvoryUltimate(amount = 1) {
  ivoryUltimateCharge = Math.min(BETA_CHARACTERS.ivory.ultimate.chargeRequired, ivoryUltimateCharge + amount);
  if (betaState.selectedCharacter === "ivory") updateCrimsonUltimateGauge();
}

function basicUltimateCharge(id, amount = 1) {
  return amount * (BETA_CHARACTERS[id].basicUltimateChargeMultiplier ?? 1);
}

function createIvoryIceCreamZoneMesh(radius) {
  const group = new THREE.Group();
  const puddle = new THREE.Mesh(
    new THREE.CircleGeometry(radius, 36),
    new THREE.MeshStandardMaterial({ color: 0xffffe8, emissive: 0x91dff2, emissiveIntensity: 0.16, transparent: true, opacity: 0.82, side: THREE.DoubleSide, depthWrite: false }),
  );
  puddle.rotation.x = -Math.PI / 2;
  addIvoryGroundSprinkles(group, radius);
  const overturnedScoop = new THREE.Mesh(new THREE.SphereGeometry(0.58, 14, 9, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xfffff2, roughness: 0.7 }));
  overturnedScoop.scale.y = 0.45;
  overturnedScoop.position.y = 0.12;
  addIvorySprinkles(overturnedScoop, 0.58, 0);
  const uprightCone = new THREE.Mesh(
    new THREE.ConeGeometry(0.34, 0.9, 12),
    new THREE.MeshStandardMaterial({ color: 0xd7a45b, roughness: 0.88 }),
  );
  uprightCone.position.y = 0.55;
  group.add(puddle, overturnedScoop, uprightCone);
  group.userData.attackVisual = "ivoryZone";
  return group;
}

function createIvoryIceCreamZone(x, z, fromUltimate = false) {
  const def = BETA_CHARACTERS.ivory;
  const zoneRadius = fromUltimate ? (def.ultimate?.zoneRadius ?? def.iceCreamZoneRadius) : def.iceCreamZoneRadius;
  const group = createIvoryIceCreamZoneMesh(zoneRadius);
  const puddle = group.children.find(child => child.geometry?.type === "CircleGeometry");
  group.position.set(x, Math.max(0.09, groundHeightAt(x, z) + 0.09), z);
  scene.add(group);
  const now = clock.elapsedTime;
  ivoryIceCreamZones.push({ group, puddle, x, z, radius: zoneRadius, expiresAt: now + def.iceCreamZoneDuration, nextTickAt: now + def.iceCreamZoneTickInterval, fromUltimate });

  for (const target of testTargets) {
    if (!target.visible || target.userData.isAlly || betaEventBushHidden(target,player.position)) continue;
    if (Math.hypot(target.position.x - x, target.position.z - z) <= zoneRadius) {
      const healthBefore = target.userData.health;
      damageTarget(target, def.iceCreamDamage * (fromUltimate ? def.ultimate.damageMultiplier ?? 1 : 1));
      if (target.userData.health < healthBefore) chargeIvoryUltimate(fromUltimate ? (def.ultimate.rechargePerHit ?? 1) : basicUltimateCharge("ivory"));
    }
  }
  canvas.dataset.lastIvoryLanding = `${x.toFixed(2)},${z.toFixed(2)}`;
}

function createGoldIngotGeometry() {
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array([
    -0.28, -0.11, -0.18,  0.28, -0.11, -0.18,  0.28, -0.11,  0.18, -0.28, -0.11,  0.18,
    -0.19,  0.11, -0.11,  0.19,  0.11, -0.11,  0.19,  0.11,  0.11, -0.19,  0.11,  0.11,
  ]), 3));
  geometry.setIndex([
    0, 2, 1, 0, 3, 2, 4, 5, 6, 4, 6, 7,
    0, 1, 5, 0, 5, 4, 1, 2, 6, 1, 6, 5,
    2, 3, 7, 2, 7, 6, 3, 0, 4, 3, 4, 7,
  ]);
  geometry.computeVertexNormals();
  return geometry;
}

function spawnOrangeJuice(position, directHitTarget = null) {
  const def = BETA_CHARACTERS.orange;
  const range = def.bombSplashRange * def.blastRadiusMultiplier;
  const blockedDirectHits = directHitTarget
    ? Math.max(0, def.bombSplashCount - def.bombDirectHitJuiceCount)
    : 0;
  createGroundPulse(range, 0xffb12b, position);
  for (let i = 0; i < def.bombSplashCount; i += 1) {
    const angle = (i / def.bombSplashCount) * Math.PI * 2;
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 6, 6),
      new THREE.MeshBasicMaterial({ color: 0xffcc44, transparent: true, opacity: 0.92 }),
    );
    mesh.position.copy(position);
    scene.add(mesh);
    betaProjectiles.push({
      mesh, characterId: "orange",
      vx: Math.sin(angle) * def.bombSplashSpeed,
      vz: Math.cos(angle) * def.bombSplashSpeed,
      speed: def.bombSplashSpeed, traveled: 0, returnTraveled: 0,
      range, damage: def.bombSplashDamage, splash: 0,
      type: "orangeJuice", hitRadius: def.bombSplashHitRadius,
      hit: new Set(i < blockedDirectHits ? [directHitTarget] : []), causesKnockback: false,
    });
    canvas.dataset.projectilesFired = String(Number(canvas.dataset.projectilesFired || 0) + 1);
  }
}

function createGoldProjectileMesh(stage) {
  const def = BETA_CHARACTERS.gold;
  const colors = [0, 0xffd347, 0xf6b91f, 0xffed8a];
  const radii = [0, def.stage1Size / 2, 0.26, def.projectileRadius];
  const geometry = stage === 1
    ? new THREE.DodecahedronGeometry(def.stage1Size / 2, 0)
    : stage === 3
      ? createGoldIngotGeometry()
      // 2단계 분열탄 — 각진 파편 실루엣(팔면체)으로 둥근 구체와 구분
      : new THREE.OctahedronGeometry(radii[stage], 0);
  const mesh = new THREE.Mesh(
    geometry,
    new THREE.MeshStandardMaterial({
      color: colors[stage],
      emissive: colors[stage],
      emissiveIntensity: 0.8,
      metalness: 0.55,
      roughness: 0.25,
      side: THREE.FrontSide,
    }),
  );
  mesh.userData.attackVisual = `goldStage${stage}`;
  return mesh;
}

function spawnGoldProjectile(position, yaw, stage, attackId) {
  canvas.dataset.projectilesFired = String(Number(canvas.dataset.projectilesFired || 0) + 1);
  canvas.dataset.lastGoldStage = String(stage);
  const def = BETA_CHARACTERS.gold;
  const speed = def[`stage${stage}Speed`], range = def[`stage${stage}Range`], damage = def[`stage${stage}Damage`];
  const radii = [0, def.stage1Size / 2, 0.26, def.projectileRadius];
  const mesh = createGoldProjectileMesh(stage);
  if (stage === 3) mesh.rotation.y = yaw;
  mesh.position.copy(position);
  mesh.position.y = player.position.y + 1.25;
  scene.add(mesh);
  betaProjectiles.push({
    mesh, characterId: "gold", vx: Math.sin(yaw) * speed, vz: Math.cos(yaw) * speed,
    speed, traveled: 0, returnTraveled: 0, range, damage, splash: 0,
    type: `goldStage${stage}`, hitRadius: radii[stage], hit: new Set(),
    causesKnockback: false, goldStage: stage, goldAttackId: attackId, goldYaw: yaw,
  });
}

function splitGoldProjectile(projectile) {
  canvas.dataset.lastGoldSplit = String(projectile.goldStage);
  const origin = projectile.mesh.position.clone();
  if (projectile.goldStage === 1) {
    spawnGoldProjectile(origin, projectile.goldYaw - Math.PI / 2, 2, projectile.goldAttackId);
    spawnGoldProjectile(origin, projectile.goldYaw + Math.PI / 2, 2, projectile.goldAttackId);
    createGroundPulse(BETA_CHARACTERS.gold.stage1SplashRadius, 0xffd347, origin);
  } else if (projectile.goldStage === 2) {
    for (let i = 0; i < 6; i += 1) {
      spawnGoldProjectile(origin, projectile.goldYaw + (i / 6) * Math.PI * 2, 3, projectile.goldAttackId);
    }
  }
}

function createCrystalProjectileMesh(stage) {
  const size = [0, 0.34, 0.24, 0.16][stage];
  const mesh = new THREE.Mesh(
    new THREE.OctahedronGeometry(size, 0),
    new THREE.MeshStandardMaterial({ color: 0x9ef2ff, emissive: 0x2aa6c8, emissiveIntensity: 0.9, metalness: 0.4, roughness: 0.2 }),
  );
  mesh.userData.attackVisual = `crystalStage${stage}`;
  return mesh;
}

// stage 1 수정탄 → 2 조각 → 3 작은 조각
function spawnCrystalProjectile(position, yaw, stage, attackId) {
  const def = BETA_CHARACTERS.crystal;
  const damage = [0, def.crystalDamage, def.fragmentDamage, def.shardDamage][stage];
  const speed = [0, def.crystalSpeed, def.fragmentSpeed, def.shardSpeed][stage];
  const range = [0, def.crystalRange, def.fragmentRange, def.shardRange][stage];
  const size = [0, 0.34, 0.24, 0.16][stage];
  const mesh = createCrystalProjectileMesh(stage);
  mesh.position.copy(position);
  mesh.position.y = player.position.y + 1.1;
  scene.add(mesh);
  betaProjectiles.push({
    mesh, characterId: "crystal", vx: Math.sin(yaw) * speed, vz: Math.cos(yaw) * speed,
    speed, traveled: 0, returnTraveled: 0, range, damage, splash: 0,
    type: `crystalStage${stage}`, hitRadius: size + 0.1, hit: new Set(),
    causesKnockback: false, crystalStage: stage, crystalAttackId: attackId, crystalYaw: yaw,
  });
}

function splitCrystalProjectile(projectile) {
  const def = BETA_CHARACTERS.crystal;
  const origin = projectile.mesh.position.clone();
  canvas.dataset.lastCrystalSplit = String(projectile.crystalStage);
  if (projectile.crystalStage === 1) {
    for (let i = 0; i < def.fragmentCount; i += 1) {
      spawnCrystalProjectile(origin, projectile.crystalYaw + (i / def.fragmentCount) * Math.PI * 2, 2, projectile.crystalAttackId);
    }
  } else if (projectile.crystalStage === 2) {
    // 조각 6개가 각각 2개로 갈라져 작은 조각 12개가 된다
    const perFragment = Math.max(1, Math.round(def.shardCount / def.fragmentCount));
    for (let i = 0; i < perFragment; i += 1) {
      spawnCrystalProjectile(origin, projectile.crystalYaw + (i - (perFragment - 1) / 2) * 0.6, 3, projectile.crystalAttackId);
    }
  }
}

// 이미 같은 단계로 맞은 대상이면 false를 돌려 피해를 건너뛴다
function registerCrystalStageHit(projectile, target) {
  let targetStages = crystalStageHits.get(projectile.crystalAttackId);
  if (!targetStages) {
    targetStages = new Map();
    crystalStageHits.set(projectile.crystalAttackId, targetStages);
  }
  let stages = targetStages.get(target);
  if (!stages) {
    stages = new Set();
    targetStages.set(target, stages);
  }
  if (stages.has(projectile.crystalStage)) return false;
  stages.add(projectile.crystalStage);
  return true;
}

function applyGoldProjectileHit(projectile, target) {
  const attackId = projectile.goldAttackId;
  const stage = projectile.goldStage;
  let targetStages = goldStageHits.get(attackId);
  if (!targetStages) {
    targetStages = new Map();
    goldStageHits.set(attackId, targetStages);
  }
  let stages = targetStages.get(target);
  if (!stages) {
    stages = new Set();
    targetStages.set(target, stages);
  }
  const hitOne = (hitTarget) => {
    let hitTargetStages = targetStages.get(hitTarget);
    if (!hitTargetStages) {
      hitTargetStages = new Set();
      targetStages.set(hitTarget, hitTargetStages);
    }
    if (hitTargetStages.has(stage)) return;
    hitTargetStages.add(stage);
    damageTarget(hitTarget, projectile.damage);
    const chargeValue = [0, 3, 2, 1][stage];
    const gained = goldAttackCharge.get(attackId) || 0;
    const awarded = Math.min(chargeValue, BETA_CHARACTERS.gold.maxChargePerAttack - gained);
    if (awarded > 0) {
      goldAttackCharge.set(attackId, gained + awarded);
      goldUltimateCharge = Math.min(BETA_CHARACTERS.gold.ultimateChargeRequired, goldUltimateCharge + basicUltimateCharge("gold", awarded));
      updateCrimsonUltimateGauge();
    }
  };
  hitOne(target);
  if (stage === 1) {
    for (const other of testTargets) {
      if (!other.visible || other.userData.isAlly || other === target) continue;
      if (Math.hypot(other.position.x - target.position.x, other.position.z - target.position.z) <= BETA_CHARACTERS.gold.stage1SplashRadius) {
        hitOne(other);
      }
    }
  }
}

// 레드 일자 공격의 폭. 판정과 이펙트가 같은 값을 쓴다.
const RED_BASE_ATTACK_WIDTH = 1.7;
const RED_AIM_HORIZONTAL_WIDTH = 3.4;

// X자를 이루는 두 타격의 기울기. 본 게임 레드의 이펙트 각도와 같다.
const RED_SLASH_ANGLES = [-20, 20].map((deg) => deg * (Math.PI / 180));

// 정면 length/2 지점을 중심으로 angle만큼 기울어진 직사각형 판정.
// angle이 0이면 일자, ±20도면 X자의 한 획이 된다. 이펙트와 같은 형상을 쓴다.
function collectSlashTargets(length, halfWidth, angle, found) {
  const yaw = player.rotation.y + angle;
  const forward = new THREE.Vector2(Math.sin(yaw), Math.cos(yaw));
  const lateral = new THREE.Vector2(Math.cos(yaw), -Math.sin(yaw));
  const centerX = player.position.x + Math.sin(player.rotation.y) * length * 0.5;
  const centerZ = player.position.z + Math.cos(player.rotation.y) * length * 0.5;
  for (const target of testTargets) {
    if (!target.visible || found.has(target)) continue;
    const delta = new THREE.Vector2(target.position.x - centerX, target.position.z - centerZ);
    if (Math.abs(delta.dot(forward)) > length * 0.5) continue;
    if (Math.abs(delta.dot(lateral)) > halfWidth) continue;
    found.add(target);
  }
  return found;
}

// 여러 획이 겹쳐도 한 타에 한 번만 피해를 준다
function hitSlashes(length, halfWidth, angles, damage) {
  const found = new Set();
  for (const angle of angles) collectSlashTargets(length, halfWidth, angle, found);
  for (const target of found) {
    damageTarget(target, damage);
    if (betaState.selectedCharacter === "red") {
      redUltimateCharge = Math.min(BETA_CHARACTERS.red.ultimate.chargeRequired, redUltimateCharge + basicUltimateCharge("red"));
    }
  }
  if (betaState.selectedCharacter === "red") updateCrimsonUltimateGauge();
}

function autoAimAtNearestTarget() {
  let best = null;
  let bestDistance = Infinity;
  for (const target of testTargets) {
    if (!target.visible || target.userData.isAlly || betaEventBushHidden(target,player.position)) continue;
    if (target.userData.goldRushBot?.combatActor && beta6Combat?.hidden(target.userData.goldRushBot.combatActor)) continue;
    const dx = target.position.x - player.position.x;
    const dz = target.position.z - player.position.z;
    const targetDistance = Math.hypot(dx, dz);
    if (targetDistance < bestDistance) {
      bestDistance = targetDistance;
      best = target;
    }
  }
  if (!best) return false;
  player.rotation.y = Math.atan2(best.position.x - player.position.x, best.position.z - player.position.z);
  return true;
}

// 부채꼴(각도) 스윙·확산 공격 — 실제 사격 각도를 파이 모양으로 보여준다
const FAN_AIM_CHARACTERS = new Set(["crimson", "purple", "green", "lavender"]);
// 자기 중심 범위(광역) 공격 — 방향과 무관하게 반경만 보여준다
const AREA_AIM_CHARACTERS = new Set(["pink"]);

function getBetaAttackRange(id, def) {
  if (ENGINE_PRACTICE_CHARACTERS.has(id)) return def.attackRange;
  if (id === "red") return def.attackRange;
  if (id === "green") return def.boomerangRange;
  if (id === "blue") return def.bulletRange;
  if (id === "orange") return def.bombRange;
  if (id === "yellow") return def.electricRange;
  if (id === "cyan") return def.spreadLineRange;
  if (id === "purple") return purpleAttackIndex % 2 === 1 ? def.vialRange : def.needleRange;
  if (id === "pink") return def.healCircleRange * def.abilityRangeMultiplier;
  if (id === "gold") return def.stage1Range;
  if (id === "ivory") return def.iceCreamRange;
  if (id === "crimson") return def.attackRange;
  if (id === "chartreuse") return def.chartreuseRange;
  if (id === "mint") return def.iceBulletRange;
  if (id === "azure") return def.surfLength;
  if (id === "crystal") return def.crystalRange;
  if (id === "lavender" || id === "salmon" || id === "raspberry") return def.attackRange;
  return 0;
}

function getBetaAttackHalfAngle(id, def) {
  if (id === "red") return 20 * Math.PI / 180;
  if (id === "crimson") return def.attackHalfAngle;
  if (id === "purple") return def.needleSpreadAngle / 2;
  if (id === "green") return Math.max(...def.boomerangAngles.map((angle) => Math.abs(angle)));
  if (id === "lavender") return def.sprayAngle / 2;
  if (id === "tan") return (def.spread ?? 0) / 2;
  return 0;
}

function getAimDistanceToWall(maxRange, yawOffset = 0) {
  const aimYaw = player.rotation.y + yawOffset;
  const directionX = Math.sin(aimYaw);
  const directionZ = Math.cos(aimYaw);
  const arenaSolids = getArenaSolids();
  let nearest = maxRange;
  for (const solid of arenaSolids) {
    if (solid.top <= player.position.y + 0.5) continue;
    const minX = solid.x - solid.halfW;
    const maxX = solid.x + solid.halfW;
    const minZ = solid.z - solid.halfD;
    const maxZ = solid.z + solid.halfD;
    let near = 0;
    let far = nearest;
    for (const [origin, direction, min, max] of [
      [player.position.x, directionX, minX, maxX],
      [player.position.z, directionZ, minZ, maxZ],
    ]) {
      if (Math.abs(direction) < 1e-6) {
        if (origin < min || origin > max) { near = Infinity; break; }
        continue;
      }
      const first = (min - origin) / direction;
      const second = (max - origin) / direction;
      near = Math.max(near, Math.min(first, second));
      far = Math.min(far, Math.max(first, second));
      if (near > far) { near = Infinity; break; }
    }
    if (near >= 0.05 && near < nearest) nearest = near;
  }
  return nearest;
}

function getRedAimEndpoint(maxRange, sideSign, attackWidth) {
  const halfWidth = attackWidth / 2;
  const startX = sideSign * halfWidth;
  const startZ = 0.28;
  const targetX = -sideSign * halfWidth;
  const targetZ = maxRange;
  const localDeltaX = targetX - startX;
  const localDeltaZ = targetZ - startZ;
  const fullLength = Math.hypot(localDeltaX, localDeltaZ);
  const yaw = player.rotation.y;
  const worldStartX = player.position.x + startX * Math.cos(yaw) + startZ * Math.sin(yaw);
  const worldStartZ = player.position.z - startX * Math.sin(yaw) + startZ * Math.cos(yaw);
  const worldDirectionX = (localDeltaX * Math.cos(yaw) + localDeltaZ * Math.sin(yaw)) / fullLength;
  const worldDirectionZ = (-localDeltaX * Math.sin(yaw) + localDeltaZ * Math.cos(yaw)) / fullLength;
  const arenaSolids = getArenaSolids();
  let visibleLength = fullLength;
  for (const solid of arenaSolids) {
    if (solid.top <= player.position.y + 0.5) continue;
    let near = 0;
    let far = visibleLength;
    for (const [origin, direction, min, max] of [
      [worldStartX, worldDirectionX, solid.x - solid.halfW, solid.x + solid.halfW],
      [worldStartZ, worldDirectionZ, solid.z - solid.halfD, solid.z + solid.halfD],
    ]) {
      if (Math.abs(direction) < 1e-6) {
        if (origin < min || origin > max) { near = Infinity; break; }
        continue;
      }
      const first = (min - origin) / direction;
      const second = (max - origin) / direction;
      near = Math.max(near, Math.min(first, second));
      far = Math.min(far, Math.max(first, second));
      if (near > far) { near = Infinity; break; }
    }
    if (near >= 0.05 && near < visibleLength) visibleLength = near;
  }
  const ratio = visibleLength / fullLength;
  return {
    startX, startZ,
    endX: startX + localDeltaX * ratio,
    endZ: startZ + localDeltaZ * ratio,
  };
}

function updateAttackAimIndicator() {
  const definition = tanActor()?.d ?? BETA_CHARACTERS[betaState.selectedCharacter];
  const fullRange = Math.max(0.5, getBetaAttackRange(betaState.selectedCharacter, definition));
  const isRed = betaState.selectedCharacter === "red";
  const range = isRed ? getAimDistanceToWall(fullRange) : fullRange;
  const isPurpleVial = betaState.selectedCharacter === "purple" && purpleAttackIndex % 2 === 1;
  const isCreamBottle = betaState.selectedCharacter === 'cream', isWhiteBottle = betaState.selectedCharacter === 'white' || isCreamBottle;
  const isFan = (FAN_AIM_CHARACTERS.has(betaState.selectedCharacter) && !isPurpleVial) || (betaState.selectedCharacter === "tan" && !!definition.spread);
  const isArea = AREA_AIM_CHARACTERS.has(betaState.selectedCharacter);
  attackAimBeam.visible = !isFan && !isArea && !isRed;
  attackAimRing.visible = isArea || isPurpleVial || isWhiteBottle;
  attackAimFan.visible = isFan;
  const isHex = betaState.selectedCharacter === 'hacienda', hexRange = Math.min(haciendaAimRange, range);
  attackAimHexes.visible = isHex;
  if (isHex) updateHexAim(attackAimHexes, { distance: hexRange, radius: definition.hexRadius, count: haciendaCells(definition) });
  for (const sideBeam of redAimSideBeams) sideBeam.visible = isRed;
  if (isFan) {
    const halfAngle = Math.max(0.01, getBetaAttackHalfAngle(betaState.selectedCharacter, definition));
    attackAimFan.geometry.dispose();
    attackAimFan.geometry = new THREE.ShapeGeometry(buildFanShape(halfAngle, range));
  } else if (isArea) {
    attackAimRing.position.z = 0;
    attackAimRing.material.color.setHex(0xffffff);
    attackAimRing.scale.setScalar(range);
  } else if (isPurpleVial || isWhiteBottle) {
    const reach = isCreamBottle ? Math.min(creamAimRange, range) : range;
    attackAimBeam.scale.set(0.28, reach, 1);
    attackAimBeam.position.z = reach / 2;
    attackAimBeam.material.color.setHex(0xffffff);
    attackAimRing.position.z = reach;
    attackAimRing.scale.setScalar(isCreamBottle ? definition.creamRadius : isWhiteBottle ? definition.bottleRadius : definition.vialSplashRadius);
    attackAimRing.material.color.setHex(0xffffff);
  } else {
    attackAimRing.position.z = 0;
    attackAimRing.material.color.setHex(0xffffff);
    const redReady = isRed && redUltimateCharge >= BETA_CHARACTERS.red.ultimate.chargeRequired;
    // 애저의 일반 공격은 단순 탄환이 아니라 폭 2타일의 파도 판정이다.
    // 조준선도 설정값을 그대로 사용해 실제 피격 범위보다 좁게 보이지 않게 한다.
    const beamWidth = isRed
      ? (redReady ? 0.38 : 0.24)
      : betaState.selectedCharacter === "azure"
        ? definition.surfWidth
        : betaState.selectedCharacter === "black"
          ? definition.attackWidth
        : 0.42*(betaState.selectedCharacter==='blue'?(definition.bulletHitboxMultiplier??1):1);
    const beamLength = isHex ? hexRange : range;
    attackAimBeam.scale.set(beamWidth, beamLength, 1);
    attackAimBeam.position.z = beamLength / 2;
    attackAimBeam.material.color.setHex(0xffffff);
    attackAimBeam.material.opacity = isRed ? (redReady ? 0.9 : 0.62) : 0.5;
    if (isRed) {
      const redAimHorizontalWidth = RED_AIM_HORIZONTAL_WIDTH;
      // X자의 각 획 굵기는 실제 레드 공격 판정 너비와 동일하게 표시한다.
      const redAimStrokeWidth = RED_BASE_ATTACK_WIDTH * definition.attackWidthMultiplier;
      for (const sideBeam of redAimSideBeams) {
        const sideSign = Math.sign(sideBeam.userData.aimAngle);
        const endpoint = getRedAimEndpoint(fullRange, sideSign, redAimHorizontalWidth);
        updateRedAimSideBeam(sideBeam, endpoint, redAimStrokeWidth);
        sideBeam.material.opacity = redReady ? 0.82 : 0.58;
      }
    }
  }
  // 궁극기 조준 중에는 일반 공격 조준선이 위에 겹치지 않게 한다.
  attackAimIndicator.visible = !ivoryUltimateAiming && !directionalUltimateAiming;
  canvas.dataset.aimRange = String(range);
  canvas.dataset.aimStyle = isRed ? "red-x-shaped-attack-width-wall-clipped" : betaState.selectedCharacter === "black" ? "black-rectangle-hit-area" : betaState.selectedCharacter === "azure" ? "azure-surf-full-hit-width" : isFan ? "white-fan-wedge" : isPurpleVial ? "purple-vial-line-and-splash" : isArea ? "white-range-circle" : "white-half-transparent-behind-character";
}

function createGroundPulse(radius, color, position = player.position) {
  const pulse = new THREE.Mesh(
    new THREE.RingGeometry(Math.max(0.15, radius - 0.22), radius, 40),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.82, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }),
  );
  pulse.rotation.x = -Math.PI / 2;
  pulse.position.copy(position);
  pulse.position.y += 0.12;
  scene.add(pulse);
  pulse.scale.setScalar(0.24);
  crimsonSlashes.push({ group: pulse, mesh: pulse, life: 0.55, maxLife: 0.55, grow: 1.15 });
}

function createBlackStrikeArea(position, yaw, definition) {
  const mesh=new THREE.Mesh(new THREE.BoxGeometry(definition.attackWidth,.025,definition.attackRange),new THREE.MeshBasicMaterial({color:0x888899,transparent:true,opacity:.45,depthWrite:false}));
  mesh.position.copy(position);mesh.position.y+=.12;
  mesh.position.x+=Math.sin(yaw)*definition.attackRange/2;
  mesh.position.z+=Math.cos(yaw)*definition.attackRange/2;
  mesh.rotation.y=yaw;scene.add(mesh);
  crimsonSlashes.push({group:mesh,mesh,life:.18,maxLife:.18,fixedScale:true,beta6CombatEffect:!!beta6Combat});
}

function ensureMintFreezeShell(target) {
  if (target.userData.mintFreezeShell) return target.userData.mintFreezeShell;
  const shell = new THREE.Mesh(
    new THREE.IcosahedronGeometry(target.userData.kind === "alphaBoss" ? 2.2 : 0.95, 1),
    new THREE.MeshStandardMaterial({ color: 0x9fffee, emissive: 0x4bdacb, emissiveIntensity: 0.75, transparent: true, opacity: 0.48, roughness: 0.2 }),
  );
  shell.position.y = target.userData.kind === "alphaBoss" ? 3.8 : 1.05;
  shell.visible = false;
  target.add(shell);
  target.userData.mintFreezeShell = shell;
  return shell;
}

function applyMintIce(target, amount) {
  if (!target.visible || target.userData.isAlly) return;
  const def = BETA_CHARACTERS.mint;
  target.userData.mintIce = Math.min(def.freezeThreshold, (target.userData.mintIce || 0) + amount);
  updateTargetMintIceIndicator(target);
  if (target.userData.mintIce < def.freezeThreshold) return;
  target.userData.mintIce = 0;
  target.userData.mintFrozenUntil = clock.elapsedTime + def.freezeDuration;
  target.userData.moveSpeedMultiplier = 0;
  target.userData.attackDisabled = true;
  target.userData.specialDisabled = true;
  ensureMintFreezeShell(target).visible = true;
  updateTargetMintIceIndicator(target);
  showToast("빙결! · 2초 행동 불가");
}

let mintUltimateCharge = 0;
let blueSpecialCharge = 0;
let blueDashState = null;
let bluePracticeShield = null;
function blueShieldReduction() {
  if(betaState.selectedCharacter!=='blue'||goldRushState.dead)return 0;
  if(beta6Combat&&beta6PlayerActor)return beta6Combat.damageReductionFor(beta6PlayerActor);
  const preparing=betaPracticeUltimatePending?.id==='blue'&&betaPracticeUltimatePending.generation===betaAttackGeneration;
  return blueDashState?.remaining>0||preparing?(BETA_CHARACTERS.blue.special.damageReduction??0):0;
}
function updateBlueShieldVisual() {
  const active=!beta6Combat&&blueShieldReduction()>0;
  if(active&&!bluePracticeShield){bluePracticeShield=new THREE.Mesh(new THREE.SphereGeometry(1.35,20,14),new THREE.MeshBasicMaterial({color:0x65bfff,transparent:true,opacity:.18,depthWrite:false}));bluePracticeShield.name='blue-ultimate-shield';bluePracticeShield.position.y=1.25;player.add(bluePracticeShield);}
  if(!active&&bluePracticeShield){player.remove(bluePracticeShield);bluePracticeShield.geometry.dispose();bluePracticeShield.material.dispose();bluePracticeShield=null;}
}

function performBlueDash() {
  const def = BETA_CHARACTERS.blue.special;
  if ((!IS_BETA5_TEST && !HAS_BETA6_CONTENT) || blueDashState || blueSpecialCharge < def.chargeRequired) return;
  blueSpecialCharge = 0;
  blueDashState = {
    directionX: Math.sin(player.rotation.y), directionZ: Math.cos(player.rotation.y),
    remaining: def.duration, bounceCount: 0, hitTargets: new Set(),
  };
  attackComboState.textContent = "돌진!";
  canvas.dataset.lastBlueDashBounces = "0";
  updateCrimsonUltimateGauge();
}

function updateBlueDash(dt) {
  if (!blueDashState || goldRushState.dead || betaState.selectedCharacter !== "blue" || beta6PlayerAttackBlocked()) {
    blueDashState = null;
    return false;
  }
  const def = BETA_CHARACTERS.blue.special;
  const dash = blueDashState;
  const steps = Math.max(1, Math.ceil((def.speed * dt) / 0.3));
  const stepDistance = (def.speed * dt) / steps;
  const arenaSolids = getArenaSolids();

  for (let step = 0; step < steps; step += 1) {
    const previousX = player.position.x;
    const previousZ = player.position.z;
    player.position.x += dash.directionX * stepDistance;
    player.position.z += dash.directionZ * stepDistance;
    let collided = null;
    for (const solid of arenaSolids) {
      if (solid.top <= player.position.y + 0.5) continue;
      if (Math.abs(player.position.x - solid.x) <= solid.halfW + 0.55
        && Math.abs(player.position.z - solid.z) <= solid.halfD + 0.55) {
        collided = solid;
        break;
      }
    }
    if (collided) {
      player.position.set(previousX, player.position.y, previousZ);
      const collidedOnX = Math.abs(previousX - collided.x) > collided.halfW;
      const collidedOnZ = Math.abs(previousZ - collided.z) > collided.halfD;
      if (collidedOnX) dash.directionX *= -1;
      if (collidedOnZ) dash.directionZ *= -1;
      if (!collidedOnX && !collidedOnZ) {
        if (Math.abs(dash.directionX) >= Math.abs(dash.directionZ)) dash.directionX *= -1;
        else dash.directionZ *= -1;
      }
      dash.bounceCount += 1;
      player.rotation.y = Math.atan2(dash.directionX, dash.directionZ);
      createGroundPulse(0.62, 0x71dfff, player.position);
      canvas.dataset.lastBlueDashBounces = String(dash.bounceCount);
    }
    for (const target of testTargets) {
      if (!target.visible || target.userData.isAlly || dash.hitTargets.has(target)) continue;
      if (Math.hypot(target.position.x - player.position.x, target.position.z - player.position.z) > def.hitRadius) continue;
      dash.hitTargets.add(target);
      const healthBefore = target.userData.health;
      damageTarget(target, def.damage, true);
      if (target.userData.health < healthBefore) {
        blueSpecialCharge = Math.min(def.chargeRequired, blueSpecialCharge + def.rechargePerHit);
        updateCrimsonUltimateGauge();
      }
    }
  }
  if (!blueDashState) return true;
  dash.remaining -= dt;
  player.rotation.y = Math.atan2(dash.directionX, dash.directionZ);
  if (dash.remaining <= 0) blueDashState = null;
  return true;
}

const MINT_SPECIAL_THROW_SPEED = 14;

// 즉시 설치하지 않고 아이보리 아이스크림 투척과 같은 방식으로 포물선을
// 그리며 날아가 착지 지점에서 장판이 생성되도록 한다.
function performMintSpecial() {
  const def = BETA_CHARACTERS.mint.special;
  if (mintUltimateCharge < def.chargeRequired) return;
  mintUltimateCharge = 0;
  const yaw = player.rotation.y;
  const targetX = player.position.x + Math.sin(yaw) * def.castRange;
  const targetZ = player.position.z + Math.cos(yaw) * def.castRange;
  const dx = targetX - player.position.x;
  const dz = targetZ - player.position.z;
  const range = Math.max(0.01, Math.hypot(dx, dz));
  const mesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.34, 14, 10),
    new THREE.MeshStandardMaterial({ color: 0x8fffe9, emissive: 0x38cfc4, emissiveIntensity: 0.5, roughness: 0.35 }),
  );
  mesh.position.set(player.position.x, player.position.y + 1.35, player.position.z);
  scene.add(mesh);
  betaProjectiles.push({
    mesh, characterId: "mint", vx: (dx / range) * MINT_SPECIAL_THROW_SPEED, vz: (dz / range) * MINT_SPECIAL_THROW_SPEED,
    speed: MINT_SPECIAL_THROW_SPEED, traveled: 0, returnTraveled: 0, range, damage: 0,
    splash: 0, type: "mintSpecial", hitRadius: 0.4, hit: new Set(), causesKnockback: false,
    launchY: mesh.position.y, landingX: targetX, landingZ: targetZ,
  });
  attackComboState.textContent = "아이스크림 장판 투척";
  canvas.dataset.lastMintField = `${targetX.toFixed(2)},${targetZ.toFixed(2)}`;
  updateCrimsonUltimateGauge();
}

function createMintIceZone(x, z) {
  const def = BETA_CHARACTERS.mint.special;
  const ground = groundHeightAt(x, z);
  const mesh = new THREE.Mesh(
    new THREE.CircleGeometry(def.radius, 56),
    new THREE.MeshStandardMaterial({ color: 0x8fffe9, emissive: 0x38cfc4, emissiveIntensity: 0.55, side: THREE.DoubleSide }),
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(x, ground > -5 ? ground + 0.14 : 0.14, z);
  scene.add(mesh);
  mintIceZones.push({
    mesh, x, z, radius: def.radius,
    startedAt: clock.elapsedTime,
    expiresAt: clock.elapsedTime + def.duration,
    nextTickAt: clock.elapsedTime,
    slideStrength: def.slideStrength,
    slideAcceleration: def.slideAcceleration,
  });
  createGroundPulse(def.radius, 0x8fffe9, mesh.position);
  attackComboState.textContent = "아이스크림 장판 설치";
}

function createChartreuseStatusEffect(kind, target, durationOverride = null) {
  const colors = { gadgetShield: 0x84d7ff, gadgetGuard: 0xffa7e7, gadgetParry: 0xffffe0, greenMark: 0x46e878, slow: 0x7fdbff, malfunction: 0xffc928, reveal: 0xff9d2e, poison: 0x75e34c, knockback: 0xff4d5a, stun: 0xfff36b, root: 0xd6336c, airborne: 0xffffff, ice: 0x98ffed };
  const durations = { slow: 1.5, malfunction: 1.2, reveal: 2.5, poison: 3, knockback: 0.8, stun: 1.5, root: 1.5, airborne: 1, ice: 1.5 };
  const color = colors[kind] || 0xffffff;
  const group = new THREE.Group();
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.35, 0.48, 36),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.95, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }),
  );
  ring.rotation.x = -Math.PI / 2;
  const halo = new THREE.Mesh(
    new THREE.TorusGeometry(0.62, 0.045, 8, 32),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.78, blending: THREE.AdditiveBlending }),
  );
  halo.rotation.x = Math.PI / 2;
  group.add(ring, halo);
  if (kind === "reveal") {
    const eye = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 16, 8),
      new THREE.MeshBasicMaterial({ color: 0xffd27a, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending }),
    );
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 8), new THREE.MeshBasicMaterial({ color: 0x24113f }));
    pupil.position.z = 0.22;
    eye.add(pupil);
    eye.position.y = 1.9;
    group.add(eye);
  }
  if (kind === "poison") {
    for (let i = 0; i < 6; i += 1) {
      const bubble = new THREE.Mesh(
        new THREE.SphereGeometry(0.12 + Math.random() * 0.08, 8, 8),
        new THREE.MeshBasicMaterial({ color: i % 2 ? 0x66cc22 : 0x88ff44, transparent: true, opacity: 0.82, blending: THREE.AdditiveBlending }),
      );
      bubble.position.set((Math.random() - 0.5) * 0.9, 0.45 + Math.random() * 0.7, (Math.random() - 0.5) * 0.9);
      bubble.userData.vy = 0.45 + Math.random() * 0.45;
      group.add(bubble);
    }
  }
  if (kind === "malfunction") {
    for (const angle of [-Math.PI / 4, Math.PI / 4]) {
      const shard = new THREE.Mesh(
        new THREE.BoxGeometry(0.08, 0.72, 0.08),
        new THREE.MeshBasicMaterial({ color: 0xff7a00, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending }),
      );
      shard.rotation.z = angle;
      shard.position.y = 0.45;
      group.add(shard);
    }
    for (let i = 0; i < 3; i += 1) {
      const spark = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.09, 0),
        new THREE.MeshBasicMaterial({ color: 0xfff1a6, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending }),
      );
      const angle = (i / 3) * Math.PI * 2;
      spark.position.set(Math.sin(angle) * 0.9, 0.35 + (i % 2) * 0.2, Math.cos(angle) * 0.9);
      group.add(spark);
    }
  }
  if (kind === "slow") {
    const arrowMaterial = new THREE.MeshBasicMaterial({ color: 0x9feaff, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending });
    const arrow = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.42, 4), arrowMaterial);
    arrow.rotation.x = Math.PI;
    arrow.position.y = 1.75;
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.42, 8), arrowMaterial);
    shaft.position.y = 2.05;
    group.add(arrow, shaft);
  }
  group.position.copy(target.position);
  group.position.y += 0.18;
  scene.add(group);
  const duration = durationOverride ?? durations[kind] ?? 0.8;
  const effect = { group, mesh: ring, life: duration, maxLife: duration, type: "chartreuseStatus", ring, halo, kind, target };
  crimsonSlashes.push(effect);
  return effect;
}

// 핑크 전용 — 8자 모양 동그란 음표 실루엣 하나
function createPinkNoteMesh() {
  const shape = new THREE.Shape();
  shape.absarc(0, -0.16, 0.16, 0, Math.PI * 2, false);
  const hole = new THREE.Path();
  hole.absarc(0, -0.16, 0.07, 0, Math.PI * 2, true);
  shape.holes.push(hole);
  const noteHead = new THREE.Mesh(
    new THREE.ShapeGeometry(shape),
    new THREE.MeshBasicMaterial({ color: 0xff8fd6, transparent: true, opacity: 0.95, side: THREE.DoubleSide, depthWrite: false }),
  );
  const stem = new THREE.Mesh(
    new THREE.PlaneGeometry(0.05, 0.42),
    new THREE.MeshBasicMaterial({ color: 0xff8fd6, transparent: true, opacity: 0.95, side: THREE.DoubleSide, depthWrite: false }),
  );
  stem.position.set(0.15, 0.12, 0);
  const flag = new THREE.Mesh(
    new THREE.CircleGeometry(0.1, 12, 0, Math.PI * 0.6),
    new THREE.MeshBasicMaterial({ color: 0xff8fd6, transparent: true, opacity: 0.95, side: THREE.DoubleSide, depthWrite: false }),
  );
  flag.position.set(0.15, 0.33, 0);
  const group = new THREE.Group();
  group.add(noteHead, stem, flag);
  return group;
}

// 핑크 일반 공격 — 음표가 원형으로 퍼져 나가는 연출
function createPinkNoteBurst(radius, position = player.position) {
  const noteCount = 8;
  for (let i = 0; i < noteCount; i += 1) {
    const angle = (i / noteCount) * Math.PI * 2;
    const note = createPinkNoteMesh();
    note.position.set(position.x, position.y + 1.1, position.z);
    note.rotation.y = -angle;
    scene.add(note);
    crimsonSlashes.push({
      group: note, mesh: note.children[0], life: 0.5, maxLife: 0.5,
      noteAngle: angle, noteRadius: radius, noteOrigin: position.clone(),
    });
  }
}

function createPinkReviveAura(target, duration = 12) {
  const group = new THREE.Group();
  const note = createPinkNoteMesh();
  note.position.y = 4;
  note.scale.setScalar(2.2);
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(0.72, 0.055, 8, 40),
    new THREE.MeshBasicMaterial({ color: 0xff79b8, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending }),
  );
  const halo = new THREE.Mesh(
    new THREE.RingGeometry(0.55, 0.7, 40),
    new THREE.MeshBasicMaterial({ color: 0xffd6ea, transparent: true, opacity: 0.55, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }),
  );
  ring.rotation.x = Math.PI / 2;
  halo.rotation.x = -Math.PI / 2;
  group.add(ring, halo, note);
  group.position.copy(target.position);
  group.position.y = 0.12;
  scene.add(group);
  crimsonSlashes.push({ group, mesh: ring, life: duration, maxLife: duration, type: "pinkReviveAura", ring, halo, note, target });
}

function createPinkAllyDeathEffect(target) {
  createGroundPulse(1.25, 0x8f2b68, target.position);
  createPinkNoteBurst(1.5, target.position);
  showToast("아군 사망 · 부활 대기");
}

function ensurePinkDeadAllyMarker(target) {
  if (target.userData.pinkDeadAllyMarker) return target.userData.pinkDeadAllyMarker;
  const group = new THREE.Group();
  const ringMaterial = new THREE.MeshBasicMaterial({
    color: 0xff79b8, transparent: true, opacity: 0.92,
    side: THREE.DoubleSide, depthWrite: false, depthTest: false,
    blending: THREE.AdditiveBlending,
  });
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.58, 0.82, 40), ringMaterial);
  ring.rotation.x = -Math.PI / 2;
  const beam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.05, 0.22, 3.2, 16, 1, true),
    new THREE.MeshBasicMaterial({
      color: 0xff9fce, transparent: true, opacity: 0.42,
      side: THREE.DoubleSide, depthWrite: false, depthTest: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  beam.position.y = 1.6;
  const note = createPinkNoteMesh();
  note.position.y = 3.5;
  note.scale.setScalar(1.8);
  note.traverse((part) => { if (part.material) part.material.depthTest = false; });
  group.add(ring, beam, note);
  group.renderOrder = 50;
  group.visible = false;
  scene.add(group);
  target.userData.pinkDeadAllyMarker = group;
  return group;
}

function updatePinkDeadAllyMarkers() {
  const pinkSelected = betaState.selectedCharacter === "pink";
  for (const target of testTargets) {
    if (!target.userData.isAlly) continue;
    const dead = !target.visible && target.userData.health <= 0;
    if (dead && !target.userData.pinkDeadLocationRecorded) {
      target.userData.deadPosition = target.position.clone();
      target.userData.pinkDeadLocationRecorded = true;
    } else if (!dead) {
      target.userData.pinkDeadLocationRecorded = false;
    }
    const marker = target.userData.pinkDeadAllyMarker;
    if (!pinkSelected || !dead) {
      if (marker) marker.visible = false;
      continue;
    }
    const activeMarker = marker || ensurePinkDeadAllyMarker(target);
    activeMarker.position.copy(target.userData.deadPosition || target.position);
    activeMarker.position.y = Math.max(0.12, groundHeightAt(activeMarker.position.x, activeMarker.position.z) + 0.12);
    activeMarker.visible = true;
    activeMarker.rotation.y = clock.elapsedTime * 1.2;
    const pulse = 1 + Math.sin(clock.elapsedTime * 5.5) * 0.12;
    activeMarker.scale.setScalar(pulse);
  }
}

function createRedGloveEffect(angle = 0, position = player.position, yaw = player.rotation.y) {
  const glove = new THREE.Group();
  const red = new THREE.MeshBasicMaterial({ color: 0xf01824, transparent: true, opacity: 0.96, depthWrite: false });
  const highlight = new THREE.MeshBasicMaterial({ color: 0xff5b55, transparent: true, opacity: 0.78, depthWrite: false });
  const cuffMat = new THREE.MeshBasicMaterial({ color: 0xb90818, transparent: true, opacity: 0.96, depthWrite: false });
  const palm = new THREE.Mesh(new THREE.SphereGeometry(0.48, 16, 12), red);
  palm.scale.set(1.05, 1.12, 0.72);
  const thumb = new THREE.Mesh(new THREE.SphereGeometry(0.25, 12, 8), highlight);
  thumb.scale.set(1.15, 0.8, 0.8);
  thumb.position.set(0.28, -0.12, 0.03);
  const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.31, 0.42, 12), cuffMat);
  cuff.rotation.z = -0.32;
  cuff.position.set(-0.28, -0.42, 0);
  glove.add(palm, thumb, cuff);
  glove.position.set(
    position.x + Math.sin(yaw + angle) * 1.45,
    position.y + 1.18,
    position.z + Math.cos(yaw + angle) * 1.45,
  );
  glove.rotation.y = yaw + angle;
  scene.add(glove);
  crimsonSlashes.push({ group: glove, mesh: palm, materials: [red, highlight, cuffMat], life: 0.22, maxLife: 0.22, grow: 1.5, type: "redGlove" });
}

// 독병은 발사 순간부터 쇼다운 벽 상단보다 높게 시작한다.
// 초반에 인접한 벽과 겹치거나 시야에서 사라지는 일을 막는다.
const VIAL_LAUNCH_HEIGHT = 4.1;
// 독병 포물선의 최고 높이. 벽을 넘길 수 있을 만큼 띄운다.
const VIAL_ARC_HEIGHT = 6.8;

// 독병이 착지해 깨질 때 — 주변 적에게 광역 피해
function breakVial(projectile) {
  const landing = projectile.mesh.position.clone();
  landing.y = 0;
  createGroundPulse(projectile.splash, 0xb13cff, landing);
  for (const target of testTargets) {
    if (!target.visible || target.userData.isAlly || betaEventBushHidden(target,player.position)) continue;
    const distance = Math.hypot(target.position.x - landing.x, target.position.z - landing.z);
    if (distance <= projectile.splash) {
      damageTarget(target, projectile.damage);
      if ((IS_BETA7_TEST || IS_BETA8_TEST) && projectile.characterId === "purple") {
        purpleUltimateCharge = Math.min(BETA_CHARACTERS.purple.ultimate.chargeRequired, purpleUltimateCharge + basicUltimateCharge("purple"));
        if (betaState.selectedCharacter === "purple") updateCrimsonUltimateGauge();
      }
    }
  }
}

// 크리스탈 궁극기 — 돌진해서 적 한 명을 붙잡고, 8초 뒤 그 적을 제거한다.
let crystalDashState = null;
let crystalAnalysisState = null;
let crystalAnalysisBeam = null;

function clearCrystalUltimate() {
  crystalDashState = null;
  const boundTarget = crystalAnalysisState?.target;
  if (boundTarget) {
    boundTarget.userData.attackDisabled = false;
    boundTarget.userData.specialDisabled = false;
    boundTarget.userData.moveSpeedMultiplier = 1;
  }
  if (modelHeldPoseId === "crystalAnalysis") modelHeldPoseId = null;
  for (const key of ["mark", "finisher"]) {
    const object = crystalAnalysisState?.[key];
    if (!object) continue;
    scene.remove(object);
    object.traverse((part) => {
      part.geometry?.dispose();
      part.material?.map?.dispose();
      part.material?.dispose();
    });
  }
  crystalAnalysisState = null;
  if (crystalAnalysisBeam) {
    scene.remove(crystalAnalysisBeam);
    crystalAnalysisBeam.geometry.dispose();
    crystalAnalysisBeam.material.dispose();
    crystalAnalysisBeam = null;
  }
}

// 궁극기 중에는 움직이지도 공격하지도 못한다
function crystalUltimateBusy() {
  return Boolean(crystalDashState || crystalAnalysisState);
}

function startCrystalAnalysis() {
  if (crystalUltimateBusy() || goldRushState.dead) return;
  crystalDashState = { yaw: player.rotation.y, traveled: 0 };
  if (!IS_BETA8_TEST) startModelAttackMotion("crystalCast");
  canvas.dataset.lastUltimate = "crystal:analysis";
  attackComboState.textContent = BETA_CHARACTERS.crystal.ultimate.name;
}

// 붙잡힌 적 머리 위에 달리는 등급 표시
function createCrystalAnalysisMark() {
  const group = new THREE.Group();
  const glow = (color, opacity) => new THREE.MeshBasicMaterial({
    color, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  });
  // 머리 위에서 도는 두 겹 고리
  const outerRing = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.045, 8, 40), glow(0x9ef2ff, 0.9));
  outerRing.rotation.x = Math.PI / 2;
  const innerRing = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.03, 8, 32), glow(0xffffff, 0.75));
  innerRing.rotation.x = Math.PI / 2;
  group.add(outerRing, innerRing);
  // 고리를 따라 도는 수정 조각
  const shards = [];
  for (let i = 0; i < 5; i += 1) {
    const shard = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.17, 0),
      new THREE.MeshStandardMaterial({
        color: 0x9ef2ff, emissive: 0x2aa6c8, emissiveIntensity: 1.6,
        metalness: 0.5, roughness: 0.12, transparent: true, opacity: 0.95,
      }),
    );
    group.add(shard);
    shards.push(shard);
  }
  // 대상을 감싸는 빛기둥
  const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 1.05, 3.4, 18, 1, true), glow(0x6ee7ff, 0.22));
  pillar.position.y = -1.6;
  group.add(pillar);
  group.userData.parts = { outerRing, innerRing, shards, pillar };
  group.renderOrder = 40;
  scene.add(group);
  return group;
}

// urgency: 0이면 막 붙잡은 상태, 1이면 즉사 직전. 다가갈수록 빠르고 밝아진다.
function updateCrystalAnalysisMark(mark, urgency, dt) {
  const { outerRing, innerRing, shards, pillar } = mark.userData.parts;
  const spin = 1.6 + urgency * 7;
  outerRing.rotation.z += dt * spin;
  innerRing.rotation.z -= dt * spin * 1.6;
  const pulse = 1 + Math.sin(clock.elapsedTime * (5 + urgency * 12)) * (0.06 + urgency * 0.1);
  outerRing.scale.setScalar(pulse);
  innerRing.scale.setScalar(2 - pulse);
  outerRing.material.opacity = 0.75 + urgency * 0.25;
  pillar.material.opacity = 0.18 + urgency * 0.4;
  pillar.scale.set(1 - urgency * 0.25, 1, 1 - urgency * 0.25);
  for (let i = 0; i < shards.length; i += 1) {
    const angle = clock.elapsedTime * spin + (i / shards.length) * Math.PI * 2;
    // 즉사가 가까울수록 조각이 머리 쪽으로 좁혀 들어온다
    const radius = 0.95 - urgency * 0.45;
    shards[i].position.set(Math.cos(angle) * radius, Math.sin(angle * 2 + i) * 0.12, Math.sin(angle) * radius);
    shards[i].rotation.y += dt * 4;
    shards[i].rotation.x += dt * 2.5;
  }
}

// 마무리 수정의 높이 비율. 앞부분에서 솟고 뒷부분에서 떨어진다.
function crystalFinisherRise(progress) {
  return progress < 0.45
    ? THREE.MathUtils.smoothstep(progress / 0.45, 0, 1)
    : 1 - Math.pow((progress - 0.45) / 0.55, 2);
}

// 즉사 1초 전에 나타나는 수정. 위로 솟았다가 대상 위로 떨어진다.
function createCrystalFinisherMesh() {
  const mesh = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.85, 0),
    new THREE.MeshStandardMaterial({
      color: 0x9ef2ff, emissive: 0x2aa6c8, emissiveIntensity: 1.2,
      metalness: 0.5, roughness: 0.15, transparent: true, opacity: 0.95,
    }),
  );
  scene.add(mesh);
  return mesh;
}

// 크리스탈 궁극기에 붙잡혀 있는 대상인지
function isCrystalAnalysisTarget(target) {
  return Boolean(crystalAnalysisState && crystalAnalysisState.target === target);
}

function bindCrystalTarget(target) {
  const def = BETA_CHARACTERS.crystal.ultimate;
  crystalDashState = null;
  crystalAnalysisState = { target, until: clock.elapsedTime + def.analysisDuration };
  modelHeldPoseId = "crystalAnalysis";
  crystalAnalysisState.mark = createCrystalAnalysisMark();
  // 빙결·고장과 같은 방식으로 행동 불가를 표시한다
  target.userData.attackDisabled = true;
  target.userData.specialDisabled = true;
  target.userData.moveSpeedMultiplier = 0;
  crystalAnalysisBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.09, 0.09, 1, 8),
    new THREE.MeshBasicMaterial({ color: 0x6ee7ff, transparent: true, opacity: 0.85 }),
  );
  scene.add(crystalAnalysisBeam);
  canvas.dataset.crystalAnalysis = "bound";
}

function updateCrystalUltimate(dt) {
  updateCrystalTelegraphEffects();
  if (betaState.selectedCharacter !== "crystal" || goldRushState.dead) {
    if (crystalUltimateBusy()) clearCrystalUltimate();
    return false;
  }
  const def = BETA_CHARACTERS.crystal.ultimate;
  if(betaPracticeUltimatePending?.id==='crystal')return true;
  if (crystalAnalysisState) {
    const { target } = crystalAnalysisState;
    const remaining = Math.max(0, crystalAnalysisState.until - clock.elapsedTime);
    // 대상이 먼저 쓰러지면 속박도 바로 풀린다
    if (!target.visible || target.userData.health <= 0) { clearCrystalUltimate(); attackComboState.textContent = "준비"; return false; }
    const head = target.position.y + 2.5;
    if (crystalAnalysisState.mark) {
      const urgency = 1 - THREE.MathUtils.clamp(remaining / def.analysisDuration, 0, 1);
      crystalAnalysisState.mark.position.set(target.position.x, head + 0.35, target.position.z);
      updateCrystalAnalysisMark(crystalAnalysisState.mark, urgency, dt);
    }
    // 남은 1초 동안 수정이 위로 솟았다가 대상 머리로 떨어진다
    if (remaining <= 1) {
      crystalAnalysisState.finisher ??= createCrystalFinisherMesh();
      const progress = THREE.MathUtils.clamp(1 - remaining, 0, 1);
      const rise = crystalFinisherRise(progress);
      crystalAnalysisState.finisher.position.set(target.position.x, head + rise * 4.5, target.position.z);
      crystalAnalysisState.finisher.rotation.y += dt * 6;
      crystalAnalysisState.finisher.rotation.x = progress * 2.2;
    }
    if (crystalAnalysisBeam) {
      const from = player.position;
      const to = target.position;
      const length = Math.max(0.2, Math.hypot(to.x - from.x, to.z - from.z));
      crystalAnalysisBeam.scale.set(1, length, 1);
      crystalAnalysisBeam.position.set((from.x + to.x) / 2, from.y + 1.2, (from.z + to.z) / 2);
      crystalAnalysisBeam.rotation.set(0, 0, Math.PI / 2);
      crystalAnalysisBeam.rotateZ(-Math.PI / 2);
      crystalAnalysisBeam.lookAt(to.x, from.y + 1.2, to.z);
      crystalAnalysisBeam.rotateX(Math.PI / 2);
    }
    player.rotation.y = Math.atan2(target.position.x - player.position.x, target.position.z - player.position.z);
    attackComboState.textContent = `수정 분석 ${remaining.toFixed(1)}초`;
    if (remaining <= 0) {
      createHitImpact(target.position);
      createGroundPulse(1.6, 0x9ef2ff, target.position);
      damageTarget(target, def.executionFixedAmount ?? target.userData.maxHealth * 10, false, def.executeBypassesGuard === true);
      canvas.dataset.crystalAnalysis = target.userData.health > 0 ? "survived" : "eliminated";
      clearCrystalUltimate();
      attackComboState.textContent = "분석 완료";
    }
    return false;
  }
  if (!crystalDashState) return false;
  const arenaSolids = getArenaSolids();
  const blocked = (x, z) => arenaSolids.some((solid) =>
    solid.top > player.position.y + 0.4
    && Math.abs(x - solid.x) < solid.halfW + 0.5
    && Math.abs(z - solid.z) < solid.halfD + 0.5);
  const step = Math.min(def.dashSpeed * dt, def.range - crystalDashState.traveled);
  const nextX = player.position.x + Math.sin(crystalDashState.yaw) * step;
  const nextZ = player.position.z + Math.cos(crystalDashState.yaw) * step;
  if (blocked(nextX, nextZ) || groundHeightAt(nextX, nextZ) < -5) { clearCrystalUltimate(); attackComboState.textContent = "준비"; return false; }
  player.position.x = nextX;
  player.position.z = nextZ;
  player.rotation.y = crystalDashState.yaw;
  crystalDashState.traveled += step;
  // 돌진 경로에 닿은 첫 적을 붙잡는다
  for (const target of testTargets) {
    if (!target.visible || target.userData.isAlly || target.userData.health <= 0) continue;
    if (Math.hypot(target.position.x - player.position.x, target.position.z - player.position.z) > 1.4) continue;
    bindCrystalTarget(target);
    return false;
  }
  if (crystalDashState.traveled >= def.range - 0.001) { clearCrystalUltimate(); attackComboState.textContent = "준비"; }
  return true;
}

function clearAzureWave() {
  if (!azureWaveState) return;
  scene.remove(azureWaveState.mesh);
  azureWaveState.mesh.traverse((part) => {
    part.geometry?.dispose();
    part.material?.dispose();
  });
  azureWaveState = null;
}

function createAzureWaveMesh(width, ultimate = false) {
  const mesh = new THREE.Group();
  const water = new THREE.Mesh(
    new THREE.CylinderGeometry(ultimate ? 0.8 : 0.4, ultimate ? 0.8 : 0.4, width, 16, 1, true, 0, Math.PI),
    new THREE.MeshBasicMaterial({ color: 0x18bfff, transparent: true, opacity: 0.8, side: THREE.DoubleSide, depthWrite: false }),
  );
  water.rotation.z = Math.PI / 2;
  mesh.add(water);
  const foam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.09, 0.09, width, 8),
    new THREE.MeshBasicMaterial({ color: 0xffffff }),
  );
  foam.rotation.z = Math.PI / 2;
  foam.position.y = ultimate ? 0.8 : 0.4;
  mesh.add(foam);
  mesh.userData.attackVisual = "azureWave";
  return mesh;
}

function startAzureWave(ultimate = false) {
  if (azureWaveState || goldRushState.dead) return;
  const def = BETA_CHARACTERS.azure;
  const range = ultimate ? def.ultimate.range : def.surfLength;
  const width = ultimate ? def.ultimate.width : def.surfWidth;
  const mesh = createAzureWaveMesh(width, ultimate);
  mesh.rotation.y = player.rotation.y;
  mesh.position.copy(player.position);
  scene.add(mesh);
  azureWaveState = {
    mesh, origin: player.position.clone(), yaw: player.rotation.y,
    dx: Math.sin(player.rotation.y), dz: Math.cos(player.rotation.y),
    distance: 0, range, width, speed: ultimate ? 8 : 10,
    // 일반 공격은 파도를 타고 이동하지만, 특수 공격 빅 웨이브는 파도만 전진한다.
    rideRange: ultimate ? 0 : def.surfDashDistance,
    damage: ultimate ? def.ultimate.damage : def.surfDamage,
    knockback: ultimate ? def.ultimate.knockback : 0,
    ultimate, hits: new Set(), rideBlocked: false,
  };
}

// Half size of the square the shared combat keeps fighters in, per mode.
function combatArenaBound() {
  return goldRushState.mode === "soccer" ? SOCCER_ACTOR_LIMIT : goldRushState.mode === "chopWood" ? 29.5 : goldRushState.mode === "showdown" ? showdownProfile.actorLimit : ["gemGrab", "knockout"].includes(goldRushState.mode) ? TEAM_ARENA.halfDepth - .5 : 19.5;
}
function updateAzureWave(dt) {
  const wave = azureWaveState;
  if (!wave) return false;
  if (goldRushState.dead || betaState.selectedCharacter !== "azure") {
    clearAzureWave();
    return false;
  }
  const arenaSolids = getArenaSolids();
  const blocked = (x, z, radius) => arenaSolids.some((solid) =>
    solid.top > player.position.y + 0.4
    && Math.abs(x - solid.x) < solid.halfW + radius
    && Math.abs(z - solid.z) < solid.halfD + radius);
  const distance = Math.min(Math.max(0, dt) * wave.speed, wave.range - wave.distance);
  const steps = Math.max(1, Math.ceil(distance / 0.1));
  for (let i = 0; i < steps; i += 1) {
    wave.distance += distance / steps;
    const x = wave.origin.x + wave.dx * wave.distance;
    const z = wave.origin.z + wave.dz * wave.distance;
    // 일반 공격은 벽에서 멈추지만 궁극기 빅 웨이브는 벽을 관통한다.
    // 파도 가운데가 벽에 닿을 때만 멈춘다. 폭 전체로 검사하면 벽 옆에 서거나
    // 벽과 나란히 쏠 때 파도 끝자락이 벽을 스치자마자 공격이 통째로 사라진다.
    if (!wave.ultimate && blocked(x, z, 0.2)) { clearAzureWave(); return true; }
    // 빅 웨이브는 사거리가 경기장 끝까지라, 경기장 밖으로 나가면 사라진다.
    if (wave.ultimate && Math.max(Math.abs(x), Math.abs(z)) > combatArenaBound() + 1) { clearAzureWave(); return true; }
    wave.mesh.position.set(x, player.position.y + 0.25, z);
    const ride = Math.min(wave.distance, wave.rideRange);
    const rideX = wave.origin.x + wave.dx * ride;
    const rideZ = wave.origin.z + wave.dz * ride;
    if (!wave.rideBlocked && blocked(rideX, rideZ, 0.55)) wave.rideBlocked = true;
    if (!wave.rideBlocked) {
      player.position.x = rideX;
      player.position.z = rideZ;
    }
    player.rotation.y = wave.yaw;
    for (const target of testTargets) {
      if (!target.visible || target.userData.isAlly || wave.hits.has(target)) continue;
      const tx = target.position.x - x;
      const tz = target.position.z - z;
      if (Math.abs(tx * wave.dx + tz * wave.dz) > 0.15
        || Math.abs(tx * wave.dz - tz * wave.dx) > wave.width / 2) continue;
      wave.hits.add(target);
      damageTarget(target, wave.damage);
      if (wave.knockback) {
        target.userData.knockbackX = wave.dx * wave.knockback;
        target.userData.knockbackZ = wave.dz * wave.knockback;
      } else {
        azureUltimateCharge = Math.min(BETA_CHARACTERS.azure.ultimate.chargeRequired, azureUltimateCharge + (wave.ultimate ? 1 : basicUltimateCharge("azure")));
        updateCrimsonUltimateGauge();
      }
    }
  }
  if (wave.distance >= wave.range - 0.0001) clearAzureWave();
  return true;
}
function performCharacterAttack(options = {}) {
  const beforeAmmo = goldRushState.ammo;
  const beforeCount = beta6PlayerActor?.attackCount ?? salmonPractice?.actor.attackCount ?? 0;
  performCharacterAttackCore(options);
  const afterCount = beta6PlayerActor?.attackCount ?? salmonPractice?.actor.attackCount ?? 0;
  if (goldRushState.ammo < beforeAmmo || afterCount > beforeCount) playPlayerSkinEffect('basic');
}
function performCharacterAttackCore({ manualAim = false } = {}) {
  if (IS_BETA8_TEST && betaPracticeUltimatePending) return;
  if (modelLoading.blocking) return;
  if (goldRushState.dead || isKnockoutFrozen() || crystalUltimateBusy()) return;
  const id = betaState.selectedCharacter;
  canvas.dataset.lastCharacterAttack = id;
  if (goldRushState.active && goldRushState.mode === "soccer") {
    if (isSoccerFrozen()) return;
    // 브롤볼처럼 공 가까이에서는 공을 차고, 멀리서는 평소 일반 공격을 한다.
    // 수동 조준이 아니면 킥은 공 위치에서 상대 골대 정중앙을 겨냥한다.
    if (soccerState.holder?.type === "player") {
      if (tryPlayerSoccerKick(manualAim)) startModelAttackMotion(id);
      return;
    }
  }
  if (beta6Combat) { useBeta6PlayerSkill(false, manualAim); return; }
  if (ENGINE_PRACTICE_CHARACTERS.has(id)) { useEnginePracticeSkill(false,manualAim); return; }
  if (id === "salmon") { useSalmonPracticeSkill(false,manualAim); return; }
  if (id === "raspberry") { useRaspberryPracticeSkill(false,manualAim); return; }
  if (!generalAttackReady || azureWaveState || beta6PlayerAttackBlocked() || beta6PlayerMalfunctioned()) return;
  const def = BETA_CHARACTERS[id];
  if (!def) return;
  if (goldRushState.ammo <= 0) {
    attackComboState.textContent = "탄약 없음";
    return;
  }
  if (!manualAim) autoAimAtNearestTarget(getBetaAttackRange(id, def));
  if (greenBushes.length && clock.elapsedTime >= greenRevealedUntil) {
    greenRevealedUntil = clock.elapsedTime + BETA_CHARACTERS.green.ultimate.revealDuration;
  }
  generalAttackReady = false;
  goldRushState.ammo -= 1;
  player.userData.eventRevealedUntil=clock.elapsedTime+3;
  goldRushState.reloadTimer = Math.min(goldRushState.reloadTimer, goldRushState.reloadDuration);
  updateGoldRushCombatHud();
  crimsonAttackButton.classList.add("cooldown");
  startModelAttackMotion(id);
  attackComboState.textContent = "공격 중";
  const generation = betaAttackGeneration;
  const currentAttack = () => generation === betaAttackGeneration && betaState.selectedCharacter === id && !goldRushState.dead && !beta6Combat;
  const resolveAttack = () => {
  if (!currentAttack()) return;
  if (id === "lavender") {
    useLavenderPracticeSkill(false);
    attackComboState.textContent = "향수 스프레이";
  } else if (id === "red") {
    const attackWidth = RED_BASE_ATTACK_WIDTH * def.attackWidthMultiplier;
    // 타격마다 기울어진 획(X자)과 가운데 일자를 함께 낸다. 획은 중앙에서
    // 교차했다가 양 끝으로 퍼진다.
    const strike = (index) => {
      const angle = RED_SLASH_ANGLES[index % RED_SLASH_ANGLES.length];
      hitSlashes(def.attackRange, attackWidth / 2, [angle, 0], def.attackDamage);
      createRedGloveEffect(angle);
    };
    strike(0);
    for (let i = 1; i < def.attackCount; i += 1) {
      setTimeout(() => { if (currentAttack()) strike(i); }, def.attackIntervalMs * i);
    }
  } else if (id === "green") {
    def.boomerangAngles.forEach((angle) => fireBetaProjectile({ angle, speed: def.boomerangSpeed, range: def.boomerangRange, damage: def.boomerangDamage, color: 0x58ff70, radius: 0.24, type: "boomerang", returnSpeedMultiplier: def.boomerangReturnSpeedMultiplier, returnDamageMultiplier: def.boomerangReturnDamageMultiplier }));
  } else if (id === "blue") {
    fireBetaProjectile({ speed: def.bulletSpeed, range: def.bulletRange, damage: def.bulletDamage, color: 0x4f83ff, radius: 0.14*(def.bulletHitboxMultiplier??1), type: "marble" });
  } else if (id === "orange") {
    fireBetaProjectile({ speed: def.bombSpeed, range: def.bombRange, damage: def.bombDamage, color: 0xffa12c, radius: 0.32, type: "orangeFruit" });
  } else if (id === "yellow") {
    setTimeout(() => {
      if (!goldRushState.dead) {
        fireBetaProjectile({ speed: def.electricSpeed, range: def.electricRange, damage: def.electricDamage, color: 0xffff45, radius: 0.25, type: "electric" });
      }
    }, (def.attackWindup ? 0 : def.attackDelay || 0) * 1000);
  } else if (id === "cyan") {
    for (let i = 0; i < def.spreadLineCount; i += 1) {
      const lateralOffset = (i - (def.spreadLineCount - 1) / 2) * (def.spreadLineSpacing ?? .75);
      fireBetaProjectile({ lateralOffset, speed: def.spreadLineSpeed, range: def.spreadLineRange, damage: def.spreadLineDamage, color: 0x32f4ff, radius: 0.13, type: "cyanShot", causesKnockback: false });
    }
  } else if (id === "purple") {
    const vial = purpleAttackIndex++ % 2 === 1;
    if (vial) {
      fireBetaProjectile({ speed: def.vialSpeed, range: def.vialRange, damage: def.vialDamage, color: 0xc04cff, radius: 0.3, splash: def.vialSplashRadius, type: "vial" });
    } else {
      const needleCount = Math.max(3, def.needleCount || 0);
      for (let i = 0; i < needleCount; i += 1) {
        const angle = def.needleRadial
          ? (i / needleCount) * Math.PI * 2
          : needleCount > 1
            ? -def.needleSpreadAngle / 2 + i * (def.needleSpreadAngle / (needleCount - 1))
            : 0;
        fireBetaProjectile({ angle, speed: def.needleSpeed, range: def.needleRange, damage: def.needleDamage, color: 0x8a25c7, radius: 0.14, type: "needle" });
      }
    }
    attackComboState.textContent = vial ? "독 약병" : "독침";
    updateAttackAimIndicator();
  } else if (id === "pink") {
    // 베타 테스트 페이지엔 실제 게임의 로테이션 능력(껐다 켰다) 시스템이 없어서
    // abilityRangeMultiplier를 조건부로 걸 스위치가 없다 — 테스트 편의상 항상 적용.
    const healCircleRange = def.healCircleRange * def.abilityRangeMultiplier;
    createGroundPulse(healCircleRange, 0xff9fcf);
    createPinkNoteBurst(healCircleRange);
    for (const target of testTargets) {
      const distance = Math.hypot(target.position.x - player.position.x, target.position.z - player.position.z);
      if (target.visible && distance <= healCircleRange) {
        if (target.userData.isAlly) {
          target.userData.health = Math.min(target.userData.maxHealth, target.userData.health + def.healCircleHeal);
        } else {
          damageTarget(target, def.healCircleDamage);
          pinkUltimateCharge = Math.min(def.ultimate.chargeRequired, pinkUltimateCharge + basicUltimateCharge("pink"));
          if (betaState.selectedCharacter === "pink") updateCrimsonUltimateGauge();
        }
      }
    }
  } else if (id === "crystal") {
    const attackId = ++crystalAttackSequence;
    crystalStageHits.set(attackId, new Map());
    // 오래된 기록은 버린다
    for (const key of crystalStageHits.keys()) if (key <= attackId - 8) crystalStageHits.delete(key);
    spawnCrystalProjectile(player.position, player.rotation.y, 1, attackId);
    attackComboState.textContent = "연쇄 수정탄";
  } else if (id === "gold") {
    const attackId = ++goldAttackSequence;
    goldAttackCharge.set(attackId, 0);
    goldStageHits.set(attackId, new Map());
    spawnGoldProjectile(player.position, player.rotation.y, 1, attackId);
    attackComboState.textContent = "금광석 1단계";
  } else if (id === "ivory") {
    const throwRange = manualAim ? ivoryAttackAimRange : def.iceCreamRange;
    const targetX = player.position.x + Math.sin(player.rotation.y) * throwRange;
    const targetZ = player.position.z + Math.cos(player.rotation.y) * throwRange;
    fireIvoryIceCream(targetX, targetZ);
    attackComboState.textContent = "아이스크림 배달 중";
  } else if (id === "chartreuse") {
    const focused = clock.elapsedTime < chartreuseFocusUntil;
    const roundType = lobbyTransformed("chartreuse") ? "heaven" : chartreuseAmmoTypes.shift() || randomChartreuseRound(focused);
    const damage = (roundType === "enhanced" ? def.chartreuseEnhancedDamage : def.chartreuseDamage) * (focused ? def.ultimate.damageMultiplier ?? 1 : 1);
    const color = roundType === "heaven" ? 0xfff2a8 : roundType === "enhanced" ? 0xffff00 : roundType === "cc" ? 0x9acd32 : roundType === "plague" ? 0x111111 : 0xffffff;
    fireBetaProjectile({ speed: def.chartreuseSpeed, range: def.chartreuseRange, damage, color, radius: 0.24, type: `chartreuse_${roundType}` });
    attackComboState.textContent = roundType;
  } else if (id === "mint") {
    canvas.dataset.lastMintBurst = "0";
    for (let i = 0; i < def.burstCount; i += 1) {
      setTimeout(() => {
        if (!currentAttack()) return;
        // Restart the pose for each projectile instead of animating only at
        // the beginning of the complete burst.
        if (!IS_BETA8_TEST) startModelAttackMotion("mint");
        fireBetaProjectile({ speed: def.iceBulletSpeed, range: def.iceBulletRange, damage: def.iceBulletDamage, color: 0x98ffed, radius: 0.22, type: "mintIceCream" });
        canvas.dataset.lastMintBurst = String(i + 1);
        attackComboState.textContent = `아이스크림 탄 ${i + 1}/${def.burstCount}`;
      }, i * def.burstIntervalMs);
    }
  } else if (id === "azure") {
    startAzureWave();
    attackComboState.textContent = "서프 대시";
  } else if (id === "crimson") {
    CRIMSON.attackAngles.forEach((_, hitIndex) => setTimeout(() => { if (currentAttack()) createCrimsonSlash(hitIndex); }, hitIndex * CRIMSON.attackIntervalMs));
  }
  };
  if (def.attackWindup > 0) setTimeout(resolveAttack, def.attackWindup * 1000); else resolveAttack();
  setTimeout(() => {
    if (generation !== betaAttackGeneration) return;
    generalAttackReady = true;
    crimsonAttackButton.classList.remove("cooldown");
    attackComboState.textContent = "준비";
  }, Math.max(200, def.attackCooldown * 1000));
}

function flashTarget(target) {
  const material = target.userData.mesh?.material;
  if (material?.emissive) {
    const previous = material.emissive.getHex();
    material.emissive.setHex(0xff4030);
    setTimeout(() => material.emissive.setHex(previous), 110);
  }
  // 맞는 순간 살짝 움츠렸다 돌아오게 해서 반응을 눈에 띄게 한다
  const baseScale = target.userData.baseScale ?? 1;
  target.scale.setScalar(baseScale * 1.16);
  setTimeout(() => target.scale.setScalar(baseScale), 90);
}

function hitTargetsInFan(angleOffset, damage) {
  const facing = player.rotation.y + angleOffset;
  const forward = new THREE.Vector2(Math.sin(facing), Math.cos(facing));
  for (const target of testTargets) {
    if (!target.visible || clock.elapsedTime < (target.userData.invulnerableUntil ?? 0)) continue;
    const delta = new THREE.Vector2(target.position.x - player.position.x, target.position.z - player.position.z);
    const distanceToTarget = delta.length();
    if (distanceToTarget > CRIMSON.attackRange || distanceToTarget < 0.01) continue;
    if (forward.dot(delta.normalize()) < Math.cos(CRIMSON.attackHalfAngle)) continue;
    target.userData.health -= damage;
    crimsonUltimateCharge = Math.min(CRIMSON.ultimateChargeRequired, crimsonUltimateCharge + basicUltimateCharge("crimson"));
    updateCrimsonUltimateGauge();
    createHitImpact(target.position);
    createRedThemeHitEffect(target.position);
    flashTarget(target);
    if (target.userData.health <= 0) target.visible = false;
  }
}

function createCrimsonSlash(hitIndex, { position = player.position, yaw = player.rotation.y, def = CRIMSON, visualOnly = false, skin = getActiveRedThemeSkin() } = {}) {
  const hitDamage = def.attackDamages?.[hitIndex] ?? def.attackDamage;
  const halfAngle = def.attackHalfAngle;
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  for (let i = 0; i <= 18; i += 1) {
    const angle = -halfAngle + (i / 18) * halfAngle * 2;
    shape.lineTo(Math.sin(angle) * def.attackRange, Math.cos(angle) * def.attackRange);
  }
  shape.lineTo(0, 0);
  const activeSkin = skin;
  const material = new THREE.MeshBasicMaterial({
    color: activeSkin === "beta_red_crimson" ? [0x7d0018, 0xb30024, 0xff274c][hitIndex] : [0xff5d68, 0xff7a67, 0xffb15f][hitIndex],
    transparent: true,
    opacity: 0.72,
    side: THREE.DoubleSide,
    depthWrite: false,
    depthTest: false,
  });
  const mesh = new THREE.Mesh(new THREE.ShapeGeometry(shape), material);
  mesh.rotation.x = Math.PI / 2;
  mesh.rotation.z = def.attackAngles[hitIndex];
  const group = new THREE.Group();
  group.position.copy(position);
  group.position.y += 0.22;
  group.rotation.y = yaw;
  group.add(mesh);
  scene.add(group);
  mesh.renderOrder = 20;
  crimsonSlashes.push({ group, mesh, life: 0.65, maxLife: 0.65 });
  if (!visualOnly) {
    hitTargetsInFan(def.attackAngles[hitIndex], hitDamage);
    attackComboState.textContent = `${hitIndex + 1}/${def.attackCount} · ${hitDamage} 피해`;
  }
}

let tanButtonBurst = false;
crimsonAttackButton.addEventListener("pointerdown", event => { if (event.button === 0) { tanButtonBurst = false; pressTanTrigger(true); } });
for (const type of ["pointerup", "pointerleave", "pointercancel"]) crimsonAttackButton.addEventListener(type, () => { if (tanTrigger.button) tanButtonBurst = releaseTanTrigger() || tanButtonBurst; });
crimsonAttackButton.addEventListener("click", () => { if (tanButtonBurst) { tanButtonBurst = false; return; } performCharacterAttack(); });

let crimsonUltimateCharge = 0;
let cyanUltimateCharge = 0;
let ivoryUltimateCharge = 0;
let greenUltimateCharge = 0;
let chartreuseUltimateCharge = 0;

function resetAllUltimateCharges() {
  if (goldUltimatePending !== null) clearTimeout(goldUltimatePending);
  goldUltimatePending = null;
  clearLavenderPractice();
  redUltimateCharge = 0;
  greenUltimateCharge = 0;
  blueSpecialCharge = 0;
  orangeUltimateCharge = 0;
  yellowUltimateCharge = 0;
  cyanUltimateCharge = 0;
  pinkUltimateCharge = 0;
  purpleUltimateCharge = 0;
  crimsonUltimateCharge = 0;
  goldUltimateCharge = 0;
  ivoryUltimateCharge = 0;
  chartreuseUltimateCharge = 0;
  mintUltimateCharge = 0;
  azureUltimateCharge = 0;
  crystalUltimateCharge = 0;
  purpleJumpState = null;
  purpleUltimateAimPointValid = false;
  updateCrimsonUltimateGauge();
}
let chartreuseFocusUntil = 0;
let chartreuseAmmoTypes = [];

function randomChartreuseRound(focused = clock.elapsedTime < chartreuseFocusUntil) {
  const roll = focused ? Math.floor(Math.random() * 3) : Math.random();
  return focused ? ["enhanced", "cc", "plague"][roll] : roll < 0.45 ? "enhanced" : roll < 0.9 ? "cc" : roll < 0.95 ? "plague" : "blank";
}

function chartreuseRoundColor(type) {
  return { enhanced: "#fff200", cc: "#9acd32", plague: "#111111", blank: "#ffffff" }[type] || "#ffffff";
}

function createChartreuseUltimateEffect() {
  const group = new THREE.Group();
  const burstGroup = new THREE.Group();
  const burstColors = [0xdfff00, 0x65ffe0, 0xffffff];
  for (let i = 0; i < 42; i += 1) {
    const particle = new THREE.Mesh(
      new THREE.SphereGeometry(0.035 + Math.random() * 0.035, 6, 4),
      new THREE.MeshBasicMaterial({ color: burstColors[i % burstColors.length], transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending }),
    );
    const angle = Math.random() * Math.PI * 2;
    const speed = 2.2 + Math.random() * 2.8;
    particle.userData.velocity = new THREE.Vector3(Math.sin(angle) * speed, 1.2 + Math.random() * 2.4, Math.cos(angle) * speed);
    burstGroup.add(particle);
  }
  burstGroup.position.copy(player.position);
  burstGroup.position.y = 1.05;
  scene.add(burstGroup);
  crimsonSlashes.push({ group: burstGroup, mesh: burstGroup.children[0], life: 0.9, maxLife: 0.9, type: "chartreuseBurst" });
  const core = new THREE.Mesh(
    new THREE.SphereGeometry(0.62, 20, 14),
    new THREE.MeshBasicMaterial({ color: 0xdfff00, transparent: true, opacity: 0.78, blending: THREE.AdditiveBlending }),
  );
  const burst = new THREE.Mesh(
    new THREE.RingGeometry(0.55, 0.66, 64),
    new THREE.MeshBasicMaterial({ color: 0x65ffe0, transparent: true, opacity: 0.85, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }),
  );
  const outer = new THREE.Mesh(
    new THREE.TorusGeometry(1.65, 0.075, 8, 64),
    new THREE.MeshBasicMaterial({ color: 0xdfff00, transparent: true, opacity: 0.98, blending: THREE.AdditiveBlending }),
  );
  const inner = new THREE.Mesh(
    new THREE.TorusGeometry(1.12, 0.04, 8, 48),
    new THREE.MeshBasicMaterial({ color: 0x65ffe0, transparent: true, opacity: 0.86, blending: THREE.AdditiveBlending }),
  );
  // 발밑 발광 링 — 위쪽 토러스 2개는 시야각에 따라 잘 안 보일 수 있어
  // 어느 각도에서도 확실히 눈에 띄도록 바닥에 넓은 링을 깐다
  const groundRing = new THREE.Mesh(
    new THREE.RingGeometry(0.9, 1.35, 48),
    new THREE.MeshBasicMaterial({ color: 0xccff33, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }),
  );
  groundRing.rotation.x = -Math.PI / 2;
  groundRing.position.y = -1.0; // group 자체는 가슴 높이(y=1.05)라 여기서 상쇄해 발밑(y≈0.05)에 놓는다
  burst.rotation.x = -Math.PI / 2;
  outer.rotation.x = Math.PI / 2;
  inner.rotation.x = Math.PI / 2;
  group.add(core, burst, outer, inner, groundRing);
  group.position.copy(player.position);
  group.position.y = 1.05;
  scene.add(group);
  crimsonSlashes.push({ group, mesh: outer, life: BETA_CHARACTERS.chartreuse.ultimate.duration, maxLife: BETA_CHARACTERS.chartreuse.ultimate.duration, type: "chartreuseUltimate", core, burst, outer, inner, groundRing });
}

let greenRevealedUntil = 0;

function disposeYellowCircuitDevice(device) {
  scene.remove(device.mesh);
  device.mesh.traverse((part) => {
    part.geometry?.dispose();
    if (Array.isArray(part.material)) part.material.forEach((material) => material.dispose());
    else part.material?.dispose();
  });
}

function clearYellowCircuitWires() {
  for (const wire of yellowCircuitWires.splice(0)) {
    scene.remove(wire);
    wire.geometry.dispose();
    wire.material.dispose();
  }
}

function refreshYellowCircuitWires() {
  clearYellowCircuitWires();
  for (let index = 1; index < yellowCircuitDevices.length; index += 1) {
    const start = yellowCircuitDevices[index - 1].mesh.position.clone();
    const end = yellowCircuitDevices[index].mesh.position.clone();
    start.y += 0.5;
    end.y += 0.5;
    const wire = createYellowCircuitWireMesh(start, end);
    scene.add(wire);
    yellowCircuitWires.push(wire);
  }
}

function clearYellowCircuit() {
  clearYellowCircuitWires();
  for (const device of yellowCircuitDevices.splice(0)) disposeYellowCircuitDevice(device);
  for (const effect of yellowCircuitEffects.splice(0)) {
    scene.remove(effect.line);
    effect.line.geometry.dispose();
    effect.line.material.dispose();
  }
  canvas.dataset.yellowCircuitDevices = "0";
  canvas.dataset.yellowCircuitActive = "false";
}

function createYellowCircuitDevice(position) {
  const group = createYellowCircuitDeviceMesh();
  const ground = groundHeightAt(position.x, position.z);
  const safeGround = ground > -5 ? ground : groundHeightAt(player.position.x, player.position.z);
  group.position.set(position.x, Math.max(0, safeGround) + 0.02, position.z);
  scene.add(group);
  const device = { mesh: group, x: group.position.x, z: group.position.z };
  yellowCircuitDevices.push(device);
  const maxDevices = BETA_CHARACTERS.yellow.ultimate.maxDevices;
  while (yellowCircuitDevices.length > maxDevices) disposeYellowCircuitDevice(yellowCircuitDevices.shift());
  refreshYellowCircuitWires();
  createGroundPulse(1.05, 0xffff45, group.position);
  canvas.dataset.yellowCircuitDevices = String(yellowCircuitDevices.length);
}

function distanceToSegment(px, pz, ax, az, bx, bz) {
  const dx = bx - ax;
  const dz = bz - az;
  const lengthSq = dx * dx + dz * dz;
  const t = lengthSq > 0
    ? THREE.MathUtils.clamp(((px - ax) * dx + (pz - az) * dz) / lengthSq, 0, 1)
    : 0;
  return Math.hypot(px - (ax + dx * t), pz - (az + dz * t));
}

function activateYellowCircuit() {
  if (yellowCircuitDevices.length < 2) {
    attackComboState.textContent = "장치가 2개 이상 필요";
    return;
  }
  const def = BETA_CHARACTERS.yellow.ultimate;
  const startedAt = clock.elapsedTime;
  for (let index = 0; index < yellowCircuitDevices.length - 1; index += 1) {
    const a = yellowCircuitDevices[index];
    const b = yellowCircuitDevices[index + 1];
    const line = createYellowCircuitWireMesh(
      new THREE.Vector3(a.x, a.mesh.position.y + 0.54, a.z),
      new THREE.Vector3(b.x, b.mesh.position.y + 0.54, b.z),
      true,
    );
    line.material.transparent = true;
    line.material.opacity = 0;
    scene.add(line);
    yellowCircuitEffects.push({ line, a, b, startsAt: startedAt + index * 0.18, expiresAt: startedAt + def.circuitDuration, activated: false });
  }
  attackComboState.textContent = "전기 회로 가동";
  canvas.dataset.yellowCircuitActive = "true";
}

function updateCrimsonUltimateGauge() {
  const id = betaState.selectedCharacter;
  const configs = {
    red: { charge: redUltimateCharge, required: BETA_CHARACTERS.red.ultimate.chargeRequired, name: BETA_CHARACTERS.red.ultimate.name, color: "#f01824" },
    ivory: { charge: ivoryUltimateCharge, required: BETA_CHARACTERS.ivory.ultimate.chargeRequired, name: "단체 주문", color: "#dff8ff" },
    cyan: { charge: cyanUltimateCharge, required: BETA_CHARACTERS.cyan.ultimate.chargeRequired, name: BETA_CHARACTERS.cyan.ultimate.name, color: "#0ff0fe" },
    crimson: { charge: crimsonUltimateCharge, required: CRIMSON.ultimateChargeRequired, name: BETA_CHARACTERS.crimson.ultimate.name, color: "#a00000" },
    pink: { charge: pinkUltimateCharge, required: BETA_CHARACTERS.pink.ultimate.chargeRequired, name: "앙코르!", color: "#ff79b8" },
    gold: { charge: goldUltimateCharge, required: BETA_CHARACTERS.gold.ultimateChargeRequired, name: "고장 지대", color: "#ffd700" },
    orange: { charge: orangeUltimateCharge, required: BETA_CHARACTERS.orange.ultimate.chargeRequired, name: BETA_CHARACTERS.orange.ultimate.name, color: "#ff9b32" },
    purple: { charge: purpleUltimateCharge, required: BETA_CHARACTERS.purple.ultimate.chargeRequired, name: BETA_CHARACTERS.purple.ultimate.name, color: "#b13cff" },
    green: { charge: greenUltimateCharge, required: BETA_CHARACTERS.green.ultimate.chargeRequired, name: BETA_CHARACTERS.green.ultimate.name, color: "#42d66b" },
    yellow: { charge: yellowUltimateCharge, required: BETA_CHARACTERS.yellow.ultimate.chargeRequired, name: BETA_CHARACTERS.yellow.ultimate.name, color: "#ffff45" },
    chartreuse: { charge: chartreuseUltimateCharge, required: BETA_CHARACTERS.chartreuse.ultimate.chargeRequired, name: BETA_CHARACTERS.chartreuse.ultimate.name, color: "#c1f80a" },
    mint: {
      charge: mintUltimateCharge,
      required: BETA_CHARACTERS.mint.special.chargeRequired,
      name: BETA_CHARACTERS.mint.special.name,
      color: "#98ffed",
    },
    blue: {
      charge: (IS_BETA5_TEST || HAS_BETA6_CONTENT) ? blueSpecialCharge : 0,
      required: BETA_CHARACTERS.blue.special.chargeRequired,
      name: BETA_CHARACTERS.blue.special.name,
      color: "#56bfff",
    },
    azure: { charge: azureUltimateCharge, required: BETA_CHARACTERS.azure.ultimate.chargeRequired, name: BETA_CHARACTERS.azure.ultimate.name, color: "#007fff" },
    crystal: { charge: crystalUltimateCharge, required: BETA_CHARACTERS.crystal.ultimate.chargeRequired, name: BETA_CHARACTERS.crystal.ultimate.name, color: "#6ee7ff" },
  };
  if (id === "lavender") {
    const def = BETA_CHARACTERS.lavender.special;
    configs.lavender = { charge: beta6PlayerActor?.id === "lavender" ? beta6PlayerActor.charge : lavenderSpecialCharge, required: def.chargeRequired, name: def.name, color: "#b48be8" };
  }
  if (id === "raspberry") configs.raspberry = { charge: beta6PlayerActor?.id === "raspberry" ? beta6PlayerActor.charge : raspberryUltimateCharge, required: BETA_CHARACTERS.raspberry.ultimate.chargeRequired, name: "덩굴 감옥", color: "#d6336c" };
  if (id === "salmon") configs.salmon = {charge:beta6PlayerActor?.id === "salmon" ? beta6PlayerActor.charge : salmonUltimateCharge,required:20,name:"월척이다!",color:"#fe7974"};
  if (ENGINE_PRACTICE_CHARACTERS.has(id)) configs[id] = {charge:beta6PlayerActor?.id===id?beta6PlayerActor.charge:enginePractice?.actor.id===id?enginePractice.actor.charge:0,required:BETA_CHARACTERS[id].ultimate.chargeRequired,name:BETA_CHARACTERS[id].ultimate.name,color:id==='clover'?'#4fbf5b':id==='olive'?'#a8a82e':id==='beige'?'#e0705c':id==='cream'?'#ffe58a':id==='hacienda'?'#d9b23c':id==='tan'?'#c9a06a':id==='brown'?'#b8732e':id==='maroon'?'#a62642':id==='black'?'#888888':'#eeeeee'};
  const config = configs[id] || configs.crimson;
  const { charge, required } = config;
  const fieldActive = betaUltimateFieldActive();
  const ready = charge >= required && !fieldActive;
  const chargeRatio = Math.min(1, charge / required);
  ultimateButton.style.setProperty("--ultimate-color", config.color);
  ultimateButton.style.setProperty("--charge-angle", `${chargeRatio * 360}deg`);
  ultimateButton.classList.toggle("ready", ready);
  ultimateButton.setAttribute("aria-valuenow", String(charge));
  ultimateButton.setAttribute("aria-valuemax", String(required));
  const isSpecial = (id === "blue" && (IS_BETA5_TEST || HAS_BETA6_CONTENT)) || (id === "mint" && (IS_BETA5_TEST || HAS_BETA6_CONTENT)) || id === "lavender";
  ultimateButton.querySelector("strong").textContent = isSpecial ? "특수 공격" : "궁극기";
  ultimateButton.setAttribute("aria-label", `${CHARACTERS.find((character) => character.id === id)?.name ?? id} ${isSpecial ? "특수 공격" : "궁극기"} ${config.name}`);
  const remainingUnit = "회";
  ultimateButton.title = fieldActive ? "궁극기 사용 중 · 장판 종료 후 재사용 가능" : ready ? `Space 또는 Q · ${config.name} 사용 가능` : `${isSpecial ? "특수 공격" : "궁극기"} ${Math.ceil(required - charge)}${remainingUnit}`;
  ultimateState.textContent = fieldActive ? "사용 중" : ready ? "READY" : `${Math.round(chargeRatio * 100)}%`;
}

function betaUltimateFieldActive() {
  const id = betaState.selectedCharacter;
  if (beta6Combat && beta6PlayerActor) return beta6Combat.ultimateFieldActive(beta6PlayerActor);
  if (id === "salmon" || id === "raspberry") return false;
  if (id === "lavender" && lavenderPractice) return lavenderPractice.world.ultimateFieldActive(lavenderPractice.actor);
  if (id === "gold") return goldUltimatePending !== null || malfunctionZones.some(zone => zone.expiresAt > clock.elapsedTime);
  return false;
}

function performPinkEncore() {
  const def = BETA_CHARACTERS.pink.ultimate;
  let revived = 0;
  for (const target of testTargets) {
    if (!target.userData.isAlly) continue;
    if (Math.hypot(target.position.x - player.position.x, target.position.z - player.position.z) > def.radius) continue;
    if (target.visible) {
      target.userData.revivePendingUntil = clock.elapsedTime + 12;
      target.userData.reviveHealthRatio = def.reviveHealthRatio;
      createPinkReviveAura(target, 12);
      revived += 1;
      continue;
    }
    target.visible = true;
    target.userData.health = target.userData.maxHealth * def.reviveHealthRatio;
    grantBetaRespawnProtection(target.userData, target);
    target.userData.revivePendingUntil = 0;
    createGroundPulse(1.1, 0xffb3d7, target.position);
    createPinkNoteBurst(1.8, target.position);
    createPinkReviveAura(target, 12);
    revived += 1;
  }
  if (revived > 0) {
    createGroundPulse(def.radius, 0xff79b8);
    createPinkNoteBurst(def.radius, player.position);
  }
  attackComboState.textContent = revived ? `앙코르! · ${revived}명 부활` : "부활 대상 없음";
}

function performGoldUltimate() {
  const def = BETA_CHARACTERS.gold.ultimate;
  goldUltimatePending = setTimeout(() => {
    goldUltimatePending = null;
    const centerX = player.position.x;
    const centerZ = player.position.z;
    const centerGround = groundHeightAt(centerX, centerZ);
    const center = new THREE.Vector3(centerX, centerGround > -5 ? centerGround + 0.08 : 0.08, centerZ);
    const mesh = new THREE.Mesh(
      new THREE.CircleGeometry(def.radius, 48),
      new THREE.MeshBasicMaterial({ color: 0xd9a51f, transparent: true, opacity: 0.34, side: THREE.DoubleSide, depthWrite: false }),
    );
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.copy(center);
    scene.add(mesh);
    malfunctionZones.push({
      mesh, x: center.x, z: center.z, radius: def.radius,
      expiresAt: clock.elapsedTime + def.duration,
      followsPlayer: def.followsCaster,
      nextDamageAt: clock.elapsedTime,
      tickInterval: def.tickInterval ?? 1,
      tickDamage: def.tickDamage ?? 0,
    });
    canvas.dataset.lastMalfunctionZone = `${center.x.toFixed(2)},${center.y.toFixed(2)},${center.z.toFixed(2)}`;
    attackComboState.textContent = "고장 지대 설치";
  }, def.delay * 1000);
}

function createGreenBushMesh(radius) {
  const bush = new THREE.Group();
  const size = radius * 2;
  const height = 1.1;
  const material = new THREE.MeshStandardMaterial({ color: 0x2f9e46, roughness: 0.85 });
  const box = new THREE.Mesh(new THREE.BoxGeometry(size, height, size), material);
  box.position.y = height / 2;
  bush.add(box);
  return bush;
}

// 은신 중에는 그린 본체(캡슐 모델 또는 로드된 GLTF 모델)를 반투명하게 렌더링한다.
// 체력바·인디케이터 링·왕관 등 부가 요소는 대상에서 제외한다.
function setPlayerConcealedVisual(concealed) {
  const roots = [body, visor, skinAccessory, activeCharacterModel].filter(Boolean);
  for (const root of roots) {
    root.traverse((obj) => {
      if (!obj.isMesh || !obj.material) return;
      const materials = Array.isArray(obj.material) ? obj.material : [obj.material];
      for (const mat of materials) {
        if (!greenConcealMaterialCache.has(mat)) {
          greenConcealMaterialCache.set(mat, {
            transparent: mat.transparent,
            opacity: mat.opacity,
            depthWrite: mat.depthWrite,
          });
        }
        const original = greenConcealMaterialCache.get(mat);
        mat.transparent = concealed ? true : original.transparent;
        mat.opacity = concealed ? GREEN_CONCEAL_OPACITY : original.opacity;
        mat.depthWrite = concealed ? false : original.depthWrite;
        mat.needsUpdate = true;
      }
    });
  }
}

// Green stealth feedback: green ring while hidden; orange ring with a shrinking arc and a
// countdown label while revealed inside the bush; a pulse when stealth returns.
const GREEN_HIDDEN_COLOR = 0x42d66b, GREEN_REVEALED_COLOR = 0xff8a3d;
function ensureGreenStealthIndicator() {
  if (greenStealthIndicator) return greenStealthIndicator;
  const material = new THREE.MeshBasicMaterial({ color: GREEN_HIDDEN_COLOR, transparent: true, opacity: 0.85 });
  const group = new THREE.Group();
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.05, 6, 20), material);
  ring.rotation.x = Math.PI / 2;
  group.add(ring);
  const arc = new THREE.Mesh(new THREE.RingGeometry(0.4, 0.48, 32, 1, 0, Math.PI * 2), new THREE.MeshBasicMaterial({ color: GREEN_REVEALED_COLOR, transparent: true, opacity: 0.9, side: THREE.DoubleSide, depthWrite: false }));
  arc.rotation.x = -Math.PI / 2;
  arc.visible = false;
  group.add(arc);
  group.userData = { ring, arc, material, pulseUntil: 0 };
  group.position.y = 2.3;
  group.visible = false;
  player.add(group);
  greenStealthIndicator = group;
  return group;
}
const greenRevealLabel = document.createElement("div");
greenRevealLabel.id = "green-reveal-label";
greenRevealLabel.className = "green-reveal-label hidden";
greenRevealLabel.setAttribute("role", "status");
document.body.append(greenRevealLabel);
let greenRevealedPrev = false;
function updateGreenStealthFeedback(dt, inBush) {
  const now = clock.elapsedTime;
  const revealDuration = BETA_CHARACTERS.green.ultimate.revealDuration;
  const revealed = inBush && now < greenRevealedUntil;
  const concealed = inBush && !revealed;
  const indicator = (inBush || greenStealthIndicator) ? ensureGreenStealthIndicator() : null;
  if (indicator) {
    const { ring, arc, material } = indicator.userData;
    indicator.visible = inBush;
    material.color.setHex(revealed ? GREEN_REVEALED_COLOR : GREEN_HIDDEN_COLOR);
    arc.visible = revealed;
    if (revealed) {
      const left = Math.max(0, greenRevealedUntil - now);
      arc.geometry.dispose();
      arc.geometry = new THREE.RingGeometry(0.4, 0.48, 32, 1, Math.PI / 2, Math.PI * 2 * Math.min(1, left / revealDuration));
    }
    if (greenRevealedPrev && concealed) indicator.userData.pulseUntil = now + 0.45;
    const pulse = Math.max(0, indicator.userData.pulseUntil - now) / 0.45;
    ring.scale.setScalar(1 + pulse * 0.8);
    indicator.rotation.y += dt * (revealed ? 0.4 : 1.5);
  }
  greenRevealLabel.classList.toggle("hidden", !revealed);
  if (revealed) greenRevealLabel.textContent = `노출 ${Math.max(0, greenRevealedUntil - now).toFixed(1)}초 · 적이 볼 수 있음`;
  greenRevealedPrev = revealed;
  canvas.dataset.greenRevealed = String(revealed);
}

// 관찰자(x, z)를 기준으로 그린이 은신 수풀에 가려져 보이지 않는지 판정한다
function isPlayerHiddenFrom(x, z) {
  if (clock.elapsedTime < greenRevealedUntil) return false;
  for (const bush of greenBushes) {
    const dx = player.position.x - bush.x;
    const dz = player.position.z - bush.z;
    if (dx * dx + dz * dz > bush.radius * bush.radius) continue;
    const ddx = x - bush.x;
    const ddz = z - bush.z;
    if (ddx * ddx + ddz * ddz > GREEN_BUSH_REVEAL_RANGE * GREEN_BUSH_REVEAL_RANGE) return true;
  }
  return false;
}

function performGreenUltimate() {
  const def = BETA_CHARACTERS.green.ultimate;
  // 새 수풀을 심기 전에 기존 수풀을 정리해 서로 겹치지 않게 한다 — 동시에 하나만 존재
  for (let i = greenBushes.length - 1; i >= 0; i -= 1) {
    const old = greenBushes[i];
    scene.remove(old.mesh);
    old.mesh.traverse((part) => { part.geometry?.dispose(); part.material?.dispose(); });
    greenBushes.splice(i, 1);
  }
  const centerX = player.position.x;
  const centerZ = player.position.z;
  const centerGround = groundHeightAt(centerX, centerZ);
  const bushMesh = createGreenBushMesh(def.radius);
  bushMesh.position.set(centerX, centerGround > -5 ? centerGround : 0, centerZ);
  scene.add(bushMesh);
  greenBushes.push({
    mesh: bushMesh, x: centerX, z: centerZ, radius: def.radius,
    expiresAt: clock.elapsedTime + def.duration,
  });
  greenRevealedUntil = 0;
  attackComboState.textContent = "은신 수풀 소환";
  canvas.dataset.lastUltimate = `green-hiding-bush:${centerX.toFixed(2)},${centerZ.toFixed(2)}`;
}

function performIvoryUltimate() {
  const def = BETA_CHARACTERS.ivory;
  const yaw = player.rotation.y;
  const centerX = player.position.x + Math.sin(yaw) * ivoryUltimateAimRange;
  const centerZ = player.position.z + Math.cos(yaw) * ivoryUltimateAimRange;
  const r = def.ultimate.patternRadius;
  const diagonal = r / Math.sqrt(2);
  for (const [offsetX, offsetZ] of [[0, 0], [diagonal, diagonal], [-diagonal, diagonal], [diagonal, -diagonal], [-diagonal, -diagonal]]) {
    fireIvoryIceCream(centerX + offsetX, centerZ + offsetZ, true);
  }
  attackComboState.textContent = "단체 주문 5개 배달 중";
  canvas.dataset.lastUltimate = "ivory-group-order:5";
}

function performCyanUltimate() {
  const def = BETA_CHARACTERS.cyan.ultimate;
  autoAimAtNearestTarget(def.range);
  const yaw = player.rotation.y;
  const projectileSpeed = BETA_CHARACTERS.cyan.spreadLineSpeed * def.speedMultiplier;
  const forward = new THREE.Vector3(Math.sin(yaw), 0, Math.cos(yaw));
  const sideways = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
  const wind = new THREE.Mesh(
    new THREE.PlaneGeometry(def.range, 2.8),
    new THREE.MeshBasicMaterial({
      map: galeStrikeTexture, color: 0xc8ffff, transparent: true, opacity: 1, alphaTest: 0.015,
      depthWrite: false, depthTest: false, toneMapped: false,
      blending: THREE.NormalBlending, side: THREE.DoubleSide,
    }),
  );
  wind.quaternion.setFromRotationMatrix(
    new THREE.Matrix4().makeBasis(sideways, forward, new THREE.Vector3(0, -1, 0)),
  );
  wind.renderOrder = 30;
  wind.position.set(player.position.x + Math.sin(yaw), player.position.y + 1.35, player.position.z + Math.cos(yaw));
  scene.add(wind);
  betaProjectiles.push({
    mesh: wind, characterId: "cyan", vx: Math.sin(yaw) * projectileSpeed, vz: Math.cos(yaw) * projectileSpeed,
    speed: projectileSpeed, traveled: 0, returnTraveled: 0, range: def.range, damage: def.damage,
    splash: 0, type: "cyanUltimate", hitRadius: def.projectileRadius, hit: new Set(), knockback: def.knockback,
  });
}

function damagePurpleLeapArea(position, phase) {
  const def = BETA_CHARACTERS.purple.ultimate;
  createGroundPulse(def.projectileCount ? 0.55 : def.radius, 0xb13cff, position);
  const burstChargeHits = new Set();
  // Central instant damage is separate from every travelling thorn.
  for (const target of testTargets) {
    if (!target.visible || target.userData.isAlly || betaEventBushHidden(target,player.position)
      || clock.elapsedTime < (target.userData.invulnerableUntil ?? 0)) continue;
    if (Math.hypot(target.position.x - position.x, target.position.z - position.z) <= def.radius) {
      const before = target.userData.health;
      damageTarget(target, def.damage);
      if (target.userData.health < before && (IS_BETA7_TEST || IS_BETA8_TEST)) {
        purpleUltimateCharge = Math.min(def.chargeRequired, purpleUltimateCharge + (def.rechargePerHit ?? 1));
      }
    }
  }
  if (betaState.selectedCharacter === "purple") updateCrimsonUltimateGauge();
  if (def.projectileCount) {
    for (let i = 0; i < def.projectileCount; i++) {
      const yaw = def.projectileSpread ? player.rotation.y + (def.projectileCount > 1 ? (i / (def.projectileCount - 1) - .5) * def.projectileSpread : 0) : player.rotation.y + i * Math.PI * 2 / def.projectileCount;
      const mesh = createPurpleThornMesh();
      mesh.rotation.order = "YXZ"; mesh.rotation.y = yaw;
      mesh.position.copy(position); mesh.position.y += 1.25; scene.add(mesh);
      betaProjectiles.push({ mesh, characterId: "purple", type: "purpleThorn",
        vx: Math.sin(yaw) * def.projectileSpeed, vz: Math.cos(yaw) * def.projectileSpeed,
        speed: def.projectileSpeed, range: def.projectileRange ?? def.radius, traveled: 0, damage: def.projectileDamage,
        hitRadius: def.projectileRadius, hit: new Set(), burstChargeHits, splash: 0, burstPhase: phase });
    }
    canvas.dataset.lastPurpleBurstCount = String(def.projectileCount);
    canvas.dataset.purpleThornsFired = String(Number(canvas.dataset.purpleThornsFired || 0) + def.projectileCount);
    canvas.dataset.lastPurpleLeap = phase;
    return;
  }
  createPinkNoteBurst(def.radius * 0.8, position);
}

function startPurpleLeap() {
  const def = BETA_CHARACTERS.purple.ultimate;
  const start = player.position.clone();
  const target = purpleUltimateAimPointValid
    ? purpleUltimateAimPoint.clone()
    : new THREE.Vector3(start.x + Math.sin(player.rotation.y) * def.range, 0, start.z + Math.cos(player.rotation.y) * def.range);
  const dx = target.x - start.x;
  const dz = target.z - start.z;
  const distance = Math.hypot(dx, dz);
  if (distance > def.range) {
    target.x = start.x + dx / distance * def.range;
    target.z = start.z + dz / distance * def.range;
  }
  target.y = Math.max(0, groundHeightAt(target.x, target.z)) + 0.05;
  damagePurpleLeapArea(start, "takeoff");
  purpleJumpState = { start, target, elapsed: 0, duration: def.duration, jumpHeight: def.jumpHeight };
  attackComboState.textContent = "독성 대도약";
}

function updatePurpleLeap(dt) {
  const jump = purpleJumpState;
  if (!jump) return false;
  jump.elapsed += dt;
  const t = THREE.MathUtils.clamp(jump.elapsed / jump.duration, 0, 1);
  player.position.x = THREE.MathUtils.lerp(jump.start.x, jump.target.x, t);
  player.position.z = THREE.MathUtils.lerp(jump.start.z, jump.target.z, t);
  player.position.y = THREE.MathUtils.lerp(jump.start.y, jump.target.y, t) + Math.sin(t * Math.PI) * jump.jumpHeight;
  if (t >= 1) {
    player.position.copy(jump.target);
    damagePurpleLeapArea(jump.target, "landing");
    purpleJumpState = null;
  }
  return true;
}

function performOrangeUltimate() {
  const def = BETA_CHARACTERS.orange.ultimate;
  if (lobbyTransformed("orange")) {
    // Transformed: 15 peels in rows of 1-5 across the ultimate range.
    const tf = TRANSFORMS.orange;
    tf.peelRows.forEach((count, row) => {
      const ahead = def.range * (row + 1) / tf.peelRows.length;
      for (let i = 0; i < count; i += 1) {
        const side = (i - (count - 1) / 2) * tf.peelSpacing;
        fireBetaProjectile({ angle: Math.atan2(side, ahead), speed: def.speed, range: Math.hypot(ahead, side), damage: tf.peelDamage,
          color: 0xff9b32, radius: def.hitRadius, type: "orangePeel", pierces: true });
      }
    });
    attackComboState.textContent = tf.name;
    return;
  }
  for (let index = 0; index < def.count; index += 1) {
    const angle = def.count > 1
      ? -def.spreadAngle / 2 + index * (def.spreadAngle / (def.count - 1)) : 0;
    fireBetaProjectile({
      angle, speed: def.speed, range: def.range, damage: def.damage,
      color: 0xff9b32, radius: def.hitRadius, type: "orangePeel", pierces: true,
    });
  }
  attackComboState.textContent = "오렌지 껍질 회수";
}

ultimateButton.addEventListener("click", () => {
  updateCrimsonUltimateGauge();
  const before = Number(ultimateButton.getAttribute('aria-valuenow'));
  performCharacterUltimate();
  updateCrimsonUltimateGauge();
  if (Number(ultimateButton.getAttribute('aria-valuenow')) < before) playPlayerSkinEffect('ultimate');
});
let betaPracticeUltimatePending = null;
function performCharacterUltimate() {
  if (!IS_BETA8_TEST || beta6Combat || (['salmon', 'raspberry'].includes(betaState.selectedCharacter) || ENGINE_PRACTICE_CHARACTERS.has(betaState.selectedCharacter))) return performCharacterUltimateCore();
  if (betaPracticeUltimatePending || modelLoading.blocking || goldRushState.dead || beta6PlayerAttackBlocked() || beta6PlayerMalfunctioned() || betaUltimateFieldActive()) return;
  updateCrimsonUltimateGauge();
  const id = betaState.selectedCharacter, profile = BETA_ULTIMATE_MOTIONS[id];
  const charge = Number(ultimateButton.getAttribute('aria-valuenow')), required = Number(ultimateButton.getAttribute('aria-valuemax'));
  if (!profile || !required || charge < required) return;
  const pending = { generation: betaAttackGeneration, id };
  if(id==='crystal')pending.telegraph={x:player.position.x,z:player.position.z,yaw:Math.PI/2-player.rotation.y,range:BETA_CHARACTERS.crystal.ultimate.range,width:BETA_CHARACTERS.crystal.ultimate.telegraphWidth,endsAt:clock.elapsedTime+profile.release};
  betaPracticeUltimatePending = pending;
  startModelAttackMotion(id + 'Ultimate');
  setTimeout(() => {
    if (betaPracticeUltimatePending !== pending) return;
    betaPracticeUltimatePending = null;
    if (pending.generation !== betaAttackGeneration || betaState.selectedCharacter !== id || goldRushState.dead || beta6Combat) return;
    if(pending.telegraph)player.rotation.y=Math.PI/2-pending.telegraph.yaw;
    performCharacterUltimateCore();
    updateCrimsonUltimateGauge();
    if (Number(ultimateButton.getAttribute('aria-valuenow')) < charge) playPlayerSkinEffect('ultimate');
  }, profile.release * 1000);
}
function performCharacterUltimateCore() {
  if (modelLoading.blocking || goldRushState.dead || beta6PlayerAttackBlocked() || beta6PlayerMalfunctioned() || betaUltimateFieldActive()) return;
  if (beta6Combat) { useBeta6PlayerSkill(true, true); return; }
  if (ENGINE_PRACTICE_CHARACTERS.has(betaState.selectedCharacter)) { useEnginePracticeSkill(true,true); return; }
  if (betaState.selectedCharacter === "salmon") { useSalmonPracticeSkill(true,true); return; }
  if (betaState.selectedCharacter === "raspberry") { useRaspberryPracticeSkill(true,true); return; }
  if (betaState.selectedCharacter === "lavender") {
    useLavenderPracticeSkill(true);
    return;
  }
  if (betaState.selectedCharacter === "purple" && (IS_BETA7_TEST || IS_BETA8_TEST)) {
    const def = BETA_CHARACTERS.purple.ultimate;
    if (purpleUltimateCharge < def.chargeRequired || purpleJumpState) return;
    purpleUltimateCharge = 0;
    startPurpleLeap();
    updateCrimsonUltimateGauge();
    return;
  }
  if (betaState.selectedCharacter === "orange" && (IS_BETA7_TEST || IS_BETA8_TEST)) {
    const def = BETA_CHARACTERS.orange.ultimate;
    if (orangeUltimateCharge < def.chargeRequired) return;
    orangeUltimateCharge = 0;
    performOrangeUltimate();
    updateCrimsonUltimateGauge();
    return;
  }
  if (betaState.selectedCharacter === "yellow" && HAS_BETA6_CONTENT) {
    const def = BETA_CHARACTERS.yellow.ultimate;
    if (yellowUltimateCharge < def.chargeRequired) return;
    yellowUltimateCharge = 0;
    const fallback = new THREE.Vector3(
      player.position.x + Math.sin(player.rotation.y) * 8,
      0,
      player.position.z + Math.cos(player.rotation.y) * 8,
    );
    createYellowCircuitDevice(yellowUltimateAimPointValid ? yellowUltimateAimPoint : fallback);
    updateCrimsonUltimateGauge();
    return;
  }
  if (betaState.selectedCharacter === "crystal" && (IS_BETA7_TEST || IS_BETA8_TEST)) {
    const def = BETA_CHARACTERS.crystal.ultimate;
    if (crystalUltimateCharge < def.chargeRequired || crystalUltimateBusy()) return;
    crystalUltimateCharge = 0;
    startCrystalAnalysis();
    updateCrimsonUltimateGauge();
    return;
  }
  if (betaState.selectedCharacter === "azure" && HAS_BETA6_CONTENT) {
    const def = BETA_CHARACTERS.azure.ultimate;
    if (azureUltimateCharge < def.chargeRequired || azureWaveState) return;
    azureUltimateCharge = 0;
    startAzureWave(true);
    canvas.dataset.lastUltimate = "azure:bigWave";
    updateCrimsonUltimateGauge();
    return;
  }
  if (betaState.selectedCharacter === "blue" && (IS_BETA5_TEST || HAS_BETA6_CONTENT)) {
    performBlueDash();
    return;
  }
  if (betaState.selectedCharacter === "mint") {
    performMintSpecial();
    return;
  }
  if (betaState.selectedCharacter === "red") {
    const def = BETA_CHARACTERS.red.ultimate;
    if (redUltimateCharge < def.chargeRequired) return;
    redUltimateCharge = 0;
    redGuardUntil = clock.elapsedTime + def.duration;
    player.userData.redGuardUntil = redGuardUntil;
    player.userData.redGuardReduction = def.damageReduction;
    if (redGuardMesh) {
      player.remove(redGuardMesh);
      redGuardMesh.traverse((part) => { part.geometry?.dispose(); part.material?.dispose(); });
    }
    redGuardMesh = createRedGuardShield();
    redGuardMesh.position.y = 1.15;
    player.add(redGuardMesh);
    updateCrimsonUltimateGauge();
    return;
  }
  if (betaState.selectedCharacter === "ivory") {
    if (ivoryUltimateCharge < BETA_CHARACTERS.ivory.ultimate.chargeRequired) return;
    ivoryUltimateCharge = 0;
    updateCrimsonUltimateGauge();
    performIvoryUltimate();
    return;
  }
  if (betaState.selectedCharacter === "gold") {
    if (goldUltimateCharge < BETA_CHARACTERS.gold.ultimateChargeRequired) return;
    goldUltimateCharge = 0;
    updateCrimsonUltimateGauge();
    performGoldUltimate();
    return;
  }
  if (betaState.selectedCharacter === "green") {
    if (greenUltimateCharge < BETA_CHARACTERS.green.ultimate.chargeRequired) return;
    greenUltimateCharge = 0;
    updateCrimsonUltimateGauge();
    performGreenUltimate();
    return;
  }
  if (betaState.selectedCharacter === "pink") {
    if (pinkUltimateCharge < BETA_CHARACTERS.pink.ultimate.chargeRequired) return;
    pinkUltimateCharge = 0;
    updateCrimsonUltimateGauge();
    performPinkEncore();
    return;
  }
  if (betaState.selectedCharacter === "cyan") {
    const required = BETA_CHARACTERS.cyan.ultimate.chargeRequired;
    if (cyanUltimateCharge < required) return;
    cyanUltimateCharge = 0;
    updateCrimsonUltimateGauge();
    performCyanUltimate();
    return;
  }
  if (betaState.selectedCharacter === "chartreuse") {
    const required = BETA_CHARACTERS.chartreuse.ultimate.chargeRequired;
    if (chartreuseUltimateCharge < required) return;
    chartreuseUltimateCharge = 0;
    chartreuseFocusUntil = clock.elapsedTime + BETA_CHARACTERS.chartreuse.ultimate.duration;
    chartreuseAmmoTypes = [];
    createChartreuseUltimateEffect();
    renderGoldRushAmmoFan(goldRushState.maxAmmo);
    updateCrimsonUltimateGauge();
    return;
  }
  if (betaState.selectedCharacter !== "crimson" || crimsonUltimateCharge < CRIMSON.ultimateChargeRequired) return;
  crimsonUltimateCharge = 0;
  updateCrimsonUltimateGauge();
  const forward = new THREE.Vector2(Math.sin(player.rotation.y), Math.cos(player.rotation.y));
  const right = new THREE.Vector2(forward.y, -forward.x);
  // 밋밋한 사각 평면 대신 정면으로 벌어지는 충격파 쐐기 모양
  const ultimateHalfWidth0 = CRIMSON.ultimateWidth * 0.5;
  const ultimateHalfLength0 = CRIMSON.ultimateLength * 0.5;
  const waveShape = new THREE.Shape();
  waveShape.moveTo(-ultimateHalfWidth0 * 0.18, -ultimateHalfLength0);
  waveShape.lineTo(ultimateHalfWidth0 * 0.18, -ultimateHalfLength0);
  waveShape.lineTo(ultimateHalfWidth0, ultimateHalfLength0 * 0.7);
  waveShape.lineTo(0, ultimateHalfLength0 * 1.2);
  waveShape.lineTo(-ultimateHalfWidth0, ultimateHalfLength0 * 0.7);
  waveShape.closePath();
  const wave = new THREE.Mesh(
    new THREE.ShapeGeometry(waveShape),
    new THREE.MeshBasicMaterial({ color: 0xff5a45, side: THREE.DoubleSide, transparent: true, opacity: .72, depthWrite: false }),
  );
  wave.rotation.x = -Math.PI / 2;
  wave.rotation.z = -player.rotation.y;
  const ultimateHalfLength = CRIMSON.ultimateLength * 0.5;
  const ultimateHalfWidth = CRIMSON.ultimateWidth * 0.5;
  wave.position.set(player.position.x + forward.x * ultimateHalfLength, player.position.y + 0.22, player.position.z + forward.y * ultimateHalfLength);
  scene.add(wave);

  let destroyedWalls = 0;
  let hitTargets = 0;
  for (let i = solids.length - 1; i >= 0; i -= 1) {
    const solid = solids[i];
    if (!solid.destructible) continue;
    const delta = new THREE.Vector2(solid.x - player.position.x, solid.z - player.position.z);
    const forwardDistance = forward.dot(delta);
    const sideDistance = Math.abs(right.dot(delta));
    if (forwardDistance >= 0 && forwardDistance <= CRIMSON.ultimateLength && sideDistance <= ultimateHalfWidth) {
      map.remove(solid.mesh);
      solid.mesh.geometry.dispose();
      solids.splice(i, 1);
      destroyedWalls += 1;
    }
  }
  for (const target of testTargets) {
    if (!target.visible) continue;
    const delta = new THREE.Vector2(target.position.x - player.position.x, target.position.z - player.position.z);
    const forwardDistance = forward.dot(delta);
    const sideDistance = Math.abs(right.dot(delta));
    if (forwardDistance < 0 || forwardDistance > CRIMSON.ultimateLength || sideDistance > ultimateHalfWidth) continue;
    if (HAS_BETA6_CONTENT) damageTarget(target, CRIMSON.ultimateDamage);
    else target.userData.health -= CRIMSON.ultimateDamage;
    target.position.x += forward.x * CRIMSON.ultimateKnockback;
    target.position.z += forward.y * CRIMSON.ultimateKnockback;
    flashTarget(target);
    hitTargets += 1;
    if (target.userData.health <= 0) target.visible = false;
  }
  canvas.dataset.lastUltimate = `walls:${destroyedWalls},targets:${hitTargets},damage:${CRIMSON.ultimateDamage},knockback:${CRIMSON.ultimateKnockback}`;
  const started = clock.elapsedTime;
  function expandWave() {
    const elapsed = clock.elapsedTime - started;
    wave.scale.y = 0.25 + Math.min(1, elapsed * 5) * 0.75;
    wave.material.opacity = Math.max(0, .72 - elapsed * 1.4);
    if (elapsed < 0.52) requestAnimationFrame(expandWave);
    else { scene.remove(wave); wave.geometry.dispose(); wave.material.dispose(); }
  }
  expandWave();
}

let ivoryUltimateAiming = false;
const yellowUltimateAimPoint = new THREE.Vector3();
let yellowUltimateAimPointValid = false;
const purpleUltimateAimPoint = new THREE.Vector3();
let purpleUltimateAimPointValid = false;
// 아이보리를 제외한 방향성 궁극기 — 거리는 각 캐릭터의 기존 사거리를 그대로
// 쓰고, 누르고 있는 동안 바라보는 방향만 마우스/키보드로 조준한다.
const DIRECTIONAL_ULTIMATE_CHARACTERS = new Set(["mint", "blue", "cyan", "crimson", "yellow", "purple", "azure", "orange", "crystal", "gold", "green", "pink", "chartreuse", "red", "lavender", "salmon", "raspberry", "black", "white", "maroon", "brown"]);
let directionalUltimateAiming = false;
function cancelUltimateAim() {
  ivoryUltimateAiming = false; directionalUltimateAiming = false;
  ivoryUltimateKeyboardAiming = false; directionalUltimateKeyboardAiming = false;
  betaUltimateGuide.hide(); ivoryUltimateAimIndicator.visible = false; mintUltimateAimIndicator.visible = false;
  updateAttackAimIndicator();
}
ultimateButton.addEventListener("pointercancel", cancelUltimateAim);
addEventListener("blur", cancelUltimateAim);
addEventListener("blur", () => keys.clear()); // keyup never arrives after alt-tab: the player kept walking
ultimateButton.addEventListener("pointerdown", (event) => {
  if (betaState.selectedCharacter === "ivory") {
    ivoryUltimateAiming = true;
    ivoryUltimateAimIndicator.visible = true;
    ultimateButton.setPointerCapture(event.pointerId);
    canvas.dataset.ultimateAim = "manual";
  } else if (DIRECTIONAL_ULTIMATE_CHARACTERS.has(betaState.selectedCharacter)) {
    directionalUltimateAiming = true;
    attackAimIndicator.visible = false;
    mintUltimateAimIndicator.visible = betaState.selectedCharacter === "mint";
    ultimateButton.setPointerCapture(event.pointerId);
    canvas.dataset.ultimateAim = "manual";
    if (betaState.selectedCharacter === "yellow" && groundPointAtPointer(event)) {
      player.rotation.y = Math.atan2(manualAimPoint.x-player.position.x,manualAimPoint.z-player.position.z);
      yellowUltimateAimPoint.copy(manualAimPoint);
      yellowUltimateAimPointValid = true;
    } else if (betaState.selectedCharacter === "purple" && groundPointAtPointer(event)) {
      player.rotation.y = Math.atan2(manualAimPoint.x-player.position.x,manualAimPoint.z-player.position.z);
      purpleUltimateAimPoint.copy(manualAimPoint);
      purpleUltimateAimPointValid = true;
    }
  }
});
addEventListener("pointermove", (event) => {
  if (ivoryUltimateAiming) aimPlayerAtPointer(event, "ultimate");
  else if (directionalUltimateAiming && betaState.selectedCharacter === "yellow") {
    if (groundPointAtPointer(event)) {
      yellowUltimateAimPoint.copy(manualAimPoint);
      yellowUltimateAimPointValid = true;
      player.rotation.y = Math.atan2(manualAimPoint.x - player.position.x, manualAimPoint.z - player.position.z);
    }
  } else if (directionalUltimateAiming && betaState.selectedCharacter === "purple") {
    if (groundPointAtPointer(event)) {
      purpleUltimateAimPoint.copy(manualAimPoint);
      purpleUltimateAimPointValid = true;
      player.rotation.y = Math.atan2(manualAimPoint.x - player.position.x, manualAimPoint.z - player.position.z);
    }
  } else if (directionalUltimateAiming) aimPlayerAtPointer(event);
});
addEventListener("pointerup", () => {
  if (ivoryUltimateAiming) {
    ivoryUltimateAiming = false;
    ivoryUltimateAimIndicator.visible = false;
    canvas.dataset.ultimateAim = "released";
  } else if (directionalUltimateAiming) {
    directionalUltimateAiming = false;
    mintUltimateAimIndicator.visible = false;
    updateAttackAimIndicator();
    canvas.dataset.ultimateAim = "released";
  }
});
bodyMat.color.setHex(CHARACTERS.find((item) => item.id === betaState.selectedCharacter)?.color ?? 0xef3c58);
setPlayerModel(betaState.selectedCharacter);
applySelectedSkinVisual();
updateCrimsonControls();
updateAttackAimIndicator();
updateWallet();

const keys = new Set();
let yaw = Math.PI;
let pitch = 0.72;
let distance = 14;
// 경기 카메라 (12.17): matches use the old main camera — nearly top-down (18.5 high, 2.5° tilt, FOV 80), fixed with
// your own side at the bottom of the screen (W moves up the screen). The lobby and training ground keep the orbit camera.
const ORBIT_CAMERA_FOV = 52, MATCH_CAMERA_FOV = 80, MATCH_CAMERA_HEIGHT = 18.5;
const MATCH_CAMERA_DEPTH = Math.tan(THREE.MathUtils.degToRad(2.5)) * MATCH_CAMERA_HEIGHT;
let matchViewSide = 1;
const matchCameraActive = () => currentArenaMode !== "lobby";
let overview = false;
let dragging = false;
let lastPointerX = 0;
let lastPointerY = 0;
let pointerTravel = 0;
let manualAimActive = false;
const MOUSE_AIM_DRAG_THRESHOLD = 6;
const TOUCH_AIM_DRAG_THRESHOLD = 10;
let attackPointerType = "mouse";
let holdAiming = false;
const manualAimRaycaster = new THREE.Raycaster();
const manualAimPointer = new THREE.Vector2();
const manualAimPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
const manualAimPoint = new THREE.Vector3();
const initialSpawnPoint = new THREE.Vector3(
  TRAINING_TELEPORT_POINT.x,
  TRAINING_TELEPORT_POINT.y,
  TRAINING_TELEPORT_POINT.z,
);
const goldPickups = [];
const goldRushBots = [];

const beta6CombatVisuals = new Map();
const beta6VisualProjectiles = new Map();
const beta6PendingEvents = [];
const beta6AttackVisualQueue = [];
const beta6StatusVisuals = new Map();
let beta6BotRotation = 0;
const goldRushAttackEffects = [];
const GOLD_RUSH_BOT_COLORS = [0xef4d5b, 0x4c78ff, 0x45d66e, 0xf39b35, 0xf4de42, 0x43d9e7, 0x9658dc, 0xf28fbd, 0xa33131];
const goldRushState = {
  active: false, ended: false, mode: "goldRush", gold: 0, startedAt: 0, nextSpawnAt: 0, lastDamageAt: -Infinity,
  winCountdownStartedAt: null, dead: false, respawnAt: 0, invulnerableUntil: 0,
  mineGoldAvailable: true, mineGoldRespawnAt: 0, health: 1, maxHealth: 1,
  ammo: 3, maxAmmo: 3, reloadTimer: 0, reloadDuration: 0.5, kills: 0,
};

// ── 사커 킥 경기장 ─────────────────────────────────────────────────────
// 필드는 x·z 모두 ±19. 양 끝 벽 가운데에 폭 7의 골문이 뚫려 있고, 골문 뒤로
// 깊이 2.5의 골대(그물)가 튀어나와 있다. 공이 골라인을 완전히 넘어 골대 안으로
// 들어가야 득점이다. 파랑(a)은 +z 쪽 빨강 골대를, 빨강(b)은 -z 쪽 파랑 골대를 노린다.
const SOCCER_FIELD_HALF = 19;
const SOCCER_GOAL_HALF_WIDTH = 3.5;
const SOCCER_GOAL_DEPTH = 2.5;
const SOCCER_GOAL_HEIGHT = 2.4;
const SOCCER_POST_RADIUS = 0.22;
const SOCCER_BALL_RADIUS = 0.55;
const SOCCER_FIELD_Y = 1.57;
const SOCCER_KICK_SPEED = 17;
const SOCCER_KICK_RANGE = 2.6;
const SOCCER_PLAYER_KICK_COOLDOWN = 0.35;
const SOCCER_BOT_KICK_COOLDOWN = 0.6;
// 경기 시작·득점 뒤 모두가 멈추는 시간. 득점 때는 그중 앞부분 동안 카메라가 골대를 비춘다.
const SOCCER_FREEZE_DURATION = 3;
const SOCCER_GOAL_CAM_DURATION = 2;
// 상대 봇이 플레이어를 노리는 거리와 쓰러진 봇이 부활하기까지의 시간
const SOCCER_BOT_ATTACK_RANGE = 7;
const SOCCER_BOT_RESPAWN_DELAY = 5;
// 선수가 서 있을 수 있는 한계. 골대 안으로는 들어가지 못한다.
const SOCCER_ACTOR_LIMIT = SOCCER_FIELD_HALF - 0.6;

const soccerArena = new THREE.Group();
soccerArena.visible = false;
scene.add(soccerArena);
const soccerField = new THREE.Mesh(
  new THREE.PlaneGeometry(SOCCER_FIELD_HALF * 2, SOCCER_FIELD_HALF * 2),
  new THREE.MeshStandardMaterial({ color: 0x39a96b, roughness: 0.9 }),
);
soccerField.rotation.x = -Math.PI / 2;
soccerField.position.y = SOCCER_FIELD_Y;
soccerField.receiveShadow = true;
soccerArena.add(soccerField);

// 잔디 줄무늬와 라인. 판정과는 무관한 표시다.
const soccerStripeMaterial = new THREE.MeshStandardMaterial({ color: 0x43b574, roughness: 0.9 });
for (let i = -3; i <= 3; i += 2) {
  const stripe = new THREE.Mesh(new THREE.PlaneGeometry(SOCCER_FIELD_HALF * 2, 5.4), soccerStripeMaterial);
  stripe.rotation.x = -Math.PI / 2;
  stripe.position.set(0, SOCCER_FIELD_Y + 0.004, i * 5.4);
  soccerArena.add(stripe);
}
const soccerLineMaterial = new THREE.MeshBasicMaterial({ color: 0xf4fff6, transparent: true, opacity: 0.85 });
function addSoccerLine(width, depth, x, z) {
  const line = new THREE.Mesh(new THREE.PlaneGeometry(width, depth), soccerLineMaterial);
  line.rotation.x = -Math.PI / 2;
  line.position.set(x, SOCCER_FIELD_Y + 0.012, z);
  soccerArena.add(line);
}
addSoccerLine(SOCCER_FIELD_HALF * 2, 0.16, 0, 0);
for (const sign of [-1, 1]) {
  addSoccerLine(SOCCER_FIELD_HALF * 2, 0.16, 0, sign * (SOCCER_FIELD_HALF - 0.08));
  addSoccerLine(0.16, SOCCER_FIELD_HALF * 2, sign * (SOCCER_FIELD_HALF - 0.08), 0);
  // 골 에어리어
  addSoccerLine(13, 0.16, 0, sign * (SOCCER_FIELD_HALF - 5));
  addSoccerLine(0.16, 5, -6.5, sign * (SOCCER_FIELD_HALF - 2.5));
  addSoccerLine(0.16, 5, 6.5, sign * (SOCCER_FIELD_HALF - 2.5));
}
const soccerCenterCircle = new THREE.Mesh(new THREE.RingGeometry(3.4, 3.56, 48), soccerLineMaterial);
soccerCenterCircle.rotation.x = -Math.PI / 2;
soccerCenterCircle.position.y = SOCCER_FIELD_Y + 0.012;
soccerArena.add(soccerCenterCircle);

// 경기장 둘레의 낮은 벽. 골문 자리만 비워 둔다.
const soccerBoardMaterial = new THREE.MeshStandardMaterial({ color: 0xf2f6f8, roughness: 0.6 });
function addSoccerBoard(width, depth, x, z) {
  const board = new THREE.Mesh(new THREE.BoxGeometry(width, 0.9, depth), soccerBoardMaterial);
  board.position.set(x, SOCCER_FIELD_Y + 0.45, z);
  board.castShadow = true;
  board.receiveShadow = true;
  soccerArena.add(board);
}
const soccerBoardSegment = SOCCER_FIELD_HALF - SOCCER_GOAL_HALF_WIDTH;
for (const sign of [-1, 1]) {
  addSoccerBoard(0.5, SOCCER_FIELD_HALF * 2 + 1, sign * (SOCCER_FIELD_HALF + 0.25), 0);
  for (const side of [-1, 1]) {
    addSoccerBoard(soccerBoardSegment, 0.5, side * (SOCCER_GOAL_HALF_WIDTH + soccerBoardSegment / 2), sign * (SOCCER_FIELD_HALF + 0.25));
  }
}

// 골대: 흰 골포스트와 크로스바, 반투명 그물(뒤·옆·지붕), 팀 색 바닥
function buildSoccerGoal(sign, teamColor) {
  const goal = new THREE.Group();
  const postMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.35, metalness: 0.1 });
  const netMaterial = new THREE.MeshBasicMaterial({ color: teamColor, transparent: true, opacity: 0.28, side: THREE.DoubleSide, depthWrite: false });
  const netLineMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.45, wireframe: true });
  const lineZ = sign * SOCCER_FIELD_HALF;
  const backZ = sign * (SOCCER_FIELD_HALF + SOCCER_GOAL_DEPTH);
  const midZ = (lineZ + backZ) / 2;
  const top = SOCCER_FIELD_Y + SOCCER_GOAL_HEIGHT;

  for (const side of [-1, 1]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(SOCCER_POST_RADIUS, SOCCER_POST_RADIUS, SOCCER_GOAL_HEIGHT, 14), postMaterial);
    post.position.set(side * SOCCER_GOAL_HALF_WIDTH, SOCCER_FIELD_Y + SOCCER_GOAL_HEIGHT / 2, lineZ);
    post.castShadow = true;
    goal.add(post);
  }
  const crossbar = new THREE.Mesh(new THREE.CylinderGeometry(SOCCER_POST_RADIUS, SOCCER_POST_RADIUS, SOCCER_GOAL_HALF_WIDTH * 2, 14), postMaterial);
  crossbar.rotation.z = Math.PI / 2;
  crossbar.position.set(0, top, lineZ);
  crossbar.castShadow = true;
  goal.add(crossbar);

  const addNet = (geometry, position, rotation) => {
    for (const material of [netMaterial, netLineMaterial]) {
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.copy(position);
      mesh.rotation.copy(rotation);
      goal.add(mesh);
    }
  };
  // 그물 뒷면
  addNet(new THREE.PlaneGeometry(SOCCER_GOAL_HALF_WIDTH * 2, SOCCER_GOAL_HEIGHT, 10, 4),
    new THREE.Vector3(0, SOCCER_FIELD_Y + SOCCER_GOAL_HEIGHT / 2, backZ), new THREE.Euler(0, 0, 0));
  // 그물 옆면
  for (const side of [-1, 1]) {
    addNet(new THREE.PlaneGeometry(SOCCER_GOAL_DEPTH, SOCCER_GOAL_HEIGHT, 4, 4),
      new THREE.Vector3(side * SOCCER_GOAL_HALF_WIDTH, SOCCER_FIELD_Y + SOCCER_GOAL_HEIGHT / 2, midZ), new THREE.Euler(0, Math.PI / 2, 0));
  }
  // 그물 지붕
  addNet(new THREE.PlaneGeometry(SOCCER_GOAL_HALF_WIDTH * 2, SOCCER_GOAL_DEPTH, 10, 4),
    new THREE.Vector3(0, top, midZ), new THREE.Euler(-Math.PI / 2, 0, 0));
  // 골대 안 바닥
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(SOCCER_GOAL_HALF_WIDTH * 2, SOCCER_GOAL_DEPTH),
    new THREE.MeshStandardMaterial({ color: teamColor, roughness: 0.8, transparent: true, opacity: 0.55 }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, SOCCER_FIELD_Y + 0.006, midZ);
  goal.add(floor);
  soccerArena.add(goal);
  return goal;
}
// +z는 빨강 팀 골대(파랑이 넣는 곳), -z는 파랑 팀 골대
buildSoccerGoal(1, 0xff5b5b);
buildSoccerGoal(-1, 0x4f8dff);

const soccerBall = new THREE.Mesh(
  new THREE.SphereGeometry(SOCCER_BALL_RADIUS, 18, 14),
  new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.55 }),
);
soccerBall.castShadow = true;
soccerBall.position.set(0, SOCCER_FIELD_Y + SOCCER_BALL_RADIUS, 0);
soccerArena.add(soccerBall);

// 사커 전용 바닥 판정. 쇼다운 맵의 벽이 섞이지 않도록 따로 둔다.
// 경계 밖으로 한 걸음 나가도 떨어짐 판정이 나지 않게 필드보다 조금 넓게 깐다.
const soccerSolids = [{ x: 0, z: 0, halfW: SOCCER_FIELD_HALF + 2, halfD: SOCCER_FIELD_HALF + 2, top: SOCCER_FIELD_Y - 0.01, mesh: soccerField }];

const soccerState = {
  scoreA: 0, scoreB: 0, vx: 0, vz: 0, overtime: false,
  lastKick: "a", lastKicker: "bot", kickoffUntil: 0, playerKickReadyAt: 0,
  prevPlayerX: 0, prevPlayerZ: 0,
  freezeUntil: 0, goalCamUntil: 0, goalCamZ: 0, goalTeam: null, pendingReset: false,
  whistlePending: false, lastPostSoundAt: 0,
  // Possession: { type: 'player' } or { type: 'bot', bot }, plus team and since (seconds).
  holder: null, catchBlock: null,
};

function isSoccerFrozen() {
  return goldRushState.active && !goldRushState.ended && goldRushState.mode === "soccer"
    && clock.elapsedTime < soccerState.freezeUntil;
}

// 득점 직후 카메라가 비출 골대의 z 좌표. 비추는 중이 아니면 null.
function getSoccerGoalCamZ() {
  if (!isSoccerFrozen() || clock.elapsedTime >= soccerState.goalCamUntil) return null;
  return soccerState.goalCamZ;
}

// scoredTeam이 있으면 득점 연출(골대 카메라 → 제자리 복귀)을 함께 건다
function startSoccerFreeze(scoredTeam = null) {
  const now = clock.elapsedTime;
  soccerState.freezeUntil = now + SOCCER_FREEZE_DURATION;
  soccerState.kickoffUntil = soccerState.freezeUntil;
  soccerState.whistlePending = true;
  soccerState.goalTeam = scoredTeam;
  soccerState.pendingReset = Boolean(scoredTeam);
  soccerState.goalCamUntil = scoredTeam ? now + SOCCER_GOAL_CAM_DURATION : 0;
  // 파랑(a)은 +Z 골대, 빨강(b)은 -Z 골대에 넣는다
  soccerState.goalCamZ = scoredTeam === "b" ? -SOCCER_FIELD_HALF : SOCCER_FIELD_HALF;
}

function resetSoccerBall() {
  soccerBall.position.set(0, SOCCER_FIELD_Y + SOCCER_BALL_RADIUS, 0);
  soccerState.vx = 0; soccerState.vz = 0;
  soccerState.holder = null; soccerState.catchBlock = null;
  soccerState.kickoffUntil = clock.elapsedTime + 1;
}

// 득점 후 양 팀을 시작 위치로 돌려 공정하게 다시 시작한다
function reviveSoccerBot(bot) {
  const wasDead = bot.dead;
  bot.dead = false;
  bot.health = bot.maxHealth;
  bot.mesh.userData.health = bot.health;
  bot.mesh.position.copy(bot.spawn);
  bot.mesh.visible = true;
  if (wasDead) grantBetaRespawnProtection(bot, bot.mesh);
  else bot.invulnerableUntil = Math.max(bot.invulnerableUntil ?? 0, clock.elapsedTime + 2);
  bot.ammo = bot.maxAmmo;
  bot.reloadTimer = 0;
  updateGoldRushHealthBar(bot.healthBar, bot.health, bot.maxHealth);
}

function resetSoccerPositions() {
  // The next round starts with everyone back, including anyone still down when the goal went in.
  if (goldRushState.dead) {
    grantBetaRespawnProtection(goldRushState, player);
    goldRushState.dead = false;
    player.visible = true;
    playerGoldRushHealthBar.visible = true;
    respawnOverlay.classList.add("hidden");
  }
  goldRushState.health = goldRushState.maxHealth;
  goldRushState.ammo = goldRushState.maxAmmo;
  goldRushState.reloadTimer = 0;
  updateGoldRushHealthBar(playerGoldRushHealthBar, goldRushState.health, goldRushState.maxHealth);
  updateGoldRushCombatHud();
  resetPlayer();
  player.rotation.y = 0;
  soccerState.prevPlayerX = player.position.x;
  soccerState.prevPlayerZ = player.position.z;
  for (const bot of goldRushBots) {
    reviveSoccerBot(bot);
    bot.nextAttackAt = clock.elapsedTime + 1;
    bot.soccerKickReadyAt = clock.elapsedTime + 1;
  }
}

function clampSoccerActor(position) {
  position.x = THREE.MathUtils.clamp(position.x, -SOCCER_ACTOR_LIMIT, SOCCER_ACTOR_LIMIT);
  position.z = THREE.MathUtils.clamp(position.z, -SOCCER_ACTOR_LIMIT, SOCCER_ACTOR_LIMIT);
}

// 상대 골대 정중앙을 향하는 각도 — 공 위치 기준
function soccerYawToEnemyGoal(team) {
  const goalZ = team === "a" ? SOCCER_FIELD_HALF + 1 : -(SOCCER_FIELD_HALF + 1);
  return Math.atan2(0 - soccerBall.position.x, goalZ - soccerBall.position.z);
}

// kicker: "player" 또는 "bot". 득점 기록을 누구에게 줄지 가리는 데 쓴다.
// Brawl-Ball style possession: touching a loose ball catches it and the holder keeps it until
// they pass/shoot or fall. An opponent can tackle it away after the holder has had it for a second.
const SOCCER_CATCH_REACH = SOCCER_BALL_RADIUS + 0.75;
const SOCCER_HOLD_OFFSET = 0.95;
const SOCCER_TACKLE_AFTER = 1;
function soccerHolderMatches(holder, kicker, bot = null) {
  return !!holder && (kicker === "player" ? holder.type === "player" : holder.type === "bot" && holder.bot === bot);
}
function soccerHolderAlive(holder) {
  return holder.type === "player" ? !goldRushState.dead : !holder.bot.dead;
}
function soccerHolderTransform(holder) {
  return holder.type === "player"
    ? { position: player.position, yaw: player.rotation.y }
    : { position: holder.bot.mesh.position, yaw: holder.bot.mesh.rotation.y };
}
function trySoccerCatch(position, team, type, bot = null) {
  if (clock.elapsedTime < soccerState.kickoffUntil) return false;
  const block = soccerState.catchBlock;
  if (block && clock.elapsedTime < block.until && block.type === type && block.bot === bot) return false;
  if (Math.hypot(soccerBall.position.x - position.x, soccerBall.position.z - position.z) > SOCCER_CATCH_REACH) return false;
  const current = soccerState.holder;
  if (current) {
    if (current.team === team || clock.elapsedTime - current.since < SOCCER_TACKLE_AFTER) return false;
    canvas.dataset.lastSoccerTackle = `${team}:${type}`;
  }
  soccerState.holder = { type, bot, team, since: clock.elapsedTime };
  soccerState.vx = 0; soccerState.vz = 0;
  soccerState.lastKick = team;
  soccerState.lastKicker = type;
  return true;
}
function updateSoccerHeldBall() {
  const holder = soccerState.holder;
  if (!holder) return;
  if (!soccerHolderAlive(holder)) { soccerState.holder = null; return; }
  const { position, yaw } = soccerHolderTransform(holder);
  soccerBall.position.x = position.x + Math.sin(yaw) * SOCCER_HOLD_OFFSET;
  soccerBall.position.z = position.z + Math.cos(yaw) * SOCCER_HOLD_OFFSET;
  soccerState.vx = 0; soccerState.vz = 0;
}
function kickSoccerBall(from, yaw, team = "a", kicker = "bot", bot = null) {
  if (goldRushState.mode !== "soccer" || clock.elapsedTime < soccerState.kickoffUntil) return false;
  if (!soccerHolderMatches(soccerState.holder, kicker, bot)) return false;
  soccerState.holder = null;
  soccerState.catchBlock = { type: kicker, bot, until: clock.elapsedTime + 0.35 };
  soccerState.vx = Math.sin(yaw) * SOCCER_KICK_SPEED;
  soccerState.vz = Math.cos(yaw) * SOCCER_KICK_SPEED;
  soccerState.lastKick = team;
  soccerState.lastKicker = kicker;
  canvas.dataset.lastSoccerKick = `${team}:${kicker}:${yaw.toFixed(3)}`;
  betaSfx.play("soccerKick");
  return true;
}

function tryPlayerSoccerKick(manualAim) {
  if (clock.elapsedTime < soccerState.playerKickReadyAt) return false;
  if (goldRushState.ammo < 1) { goldRushStatusEl.textContent = "탄약이 없어 패스할 수 없습니다"; return false; }
  const yaw = manualAim ? player.rotation.y : soccerYawToEnemyGoal("a");
  if (!kickSoccerBall(player.position, yaw, "a", "player")) {
    goldRushStatusEl.textContent = clock.elapsedTime < soccerState.kickoffUntil
      ? "킥오프 준비 중…"
      : "공을 잡아야 찰 수 있습니다";
    return false;
  }
  goldRushState.ammo -= 1;
  goldRushState.reloadTimer = Math.min(goldRushState.reloadTimer, goldRushState.reloadDuration);
  updateGoldRushCombatHud();
  player.rotation.y = yaw;
  soccerState.playerKickReadyAt = clock.elapsedTime + SOCCER_PLAYER_KICK_COOLDOWN;
  goldRushStatusEl.textContent = "공을 잡으면 공격 버튼으로 패스·슛 (탄약 1)";
  return true;
}

// 몸으로 공을 밀어낸다. 공이 몸을 통과하지 않고, 뛰어가며 몰고 갈 수 있다.
function pushSoccerBallWithBody(position, bodySpeed, team, kicker) {
  const reach = SOCCER_BALL_RADIUS + 0.6;
  const dx = soccerBall.position.x - position.x;
  const dz = soccerBall.position.z - position.z;
  const distance = Math.hypot(dx, dz);
  if (distance >= reach || distance < 1e-4) return;
  const nx = dx / distance;
  const nz = dz / distance;
  soccerBall.position.x = position.x + nx * reach;
  soccerBall.position.z = position.z + nz * reach;
  const pushSpeed = Math.max(3, bodySpeed * 1.05);
  const along = soccerState.vx * nx + soccerState.vz * nz;
  if (along < pushSpeed) {
    soccerState.vx += (pushSpeed - along) * nx;
    soccerState.vz += (pushSpeed - along) * nz;
    soccerState.lastKick = team;
    soccerState.lastKicker = kicker;
  }
}

// 골포스트(원기둥)에 맞으면 표면 법선 방향으로 튕긴다
function bounceSoccerBallOffPosts() {
  const minDistance = SOCCER_BALL_RADIUS + SOCCER_POST_RADIUS;
  for (const sz of [-1, 1]) {
    for (const sx of [-1, 1]) {
      const px = sx * SOCCER_GOAL_HALF_WIDTH;
      const pz = sz * SOCCER_FIELD_HALF;
      const dx = soccerBall.position.x - px;
      const dz = soccerBall.position.z - pz;
      const distance = Math.hypot(dx, dz);
      if (distance >= minDistance || distance < 1e-4) continue;
      const nx = dx / distance;
      const nz = dz / distance;
      soccerBall.position.x = px + nx * minDistance;
      soccerBall.position.z = pz + nz * minDistance;
      const along = soccerState.vx * nx + soccerState.vz * nz;
      if (along < 0) {
        soccerState.vx -= 1.86 * along * nx;
        soccerState.vz -= 1.86 * along * nz;
        if (-along > 2 && clock.elapsedTime - soccerState.lastPostSoundAt > 0.15) {
          soccerState.lastPostSoundAt = clock.elapsedTime;
          betaSfx.play("soccerPost");
        }
      }
    }
  }
}

function updateSoccerBallPhysics(dt) {
  const r = SOCCER_BALL_RADIUS;
  const edge = SOCCER_FIELD_HALF - r;
  const previousBall={x:soccerBall.position.x,z:soccerBall.position.z};
  soccerBall.position.x += soccerState.vx * dt;
  soccerBall.position.z += soccerState.vz * dt;
  const damping = Math.exp(-1.05 * dt);
  soccerState.vx *= damping;
  soccerState.vz *= damping;
  // 굴러가는 느낌을 주는 회전
  soccerBall.rotation.x += soccerState.vz * dt / r;
  soccerBall.rotation.z -= soccerState.vx * dt / r;

  if(activeEventLayout){const v={x:soccerState.vx,z:soccerState.vz};bounceMapBall(soccerBall.position,v,activeEventLayout.walls,r,previousBall);soccerState.vx=v.x;soccerState.vz=v.z;}
  bounceSoccerBallOffPosts();
  const insideGoalMouth = Math.abs(soccerBall.position.x) < SOCCER_GOAL_HALF_WIDTH;
  const beyondGoalLine = Math.abs(soccerBall.position.z) > SOCCER_FIELD_HALF;
  if (beyondGoalLine) {
    // 골대 안: 옆 그물과 뒷 그물에 막힌다
    const sideLimit = SOCCER_GOAL_HALF_WIDTH - r;
    if (Math.abs(soccerBall.position.x) > sideLimit) {
      soccerBall.position.x = Math.sign(soccerBall.position.x) * sideLimit;
      soccerState.vx *= -0.5;
    }
    const backLimit = SOCCER_FIELD_HALF + SOCCER_GOAL_DEPTH - r;
    if (Math.abs(soccerBall.position.z) > backLimit) {
      soccerBall.position.z = Math.sign(soccerBall.position.z) * backLimit;
      soccerState.vz *= -0.3;
    }
  } else {
    if (Math.abs(soccerBall.position.x) > edge) {
      soccerBall.position.x = Math.sign(soccerBall.position.x) * edge;
      soccerState.vx *= -0.86;
    }
    // 골문 밖의 끝벽에만 튕긴다. 골문 안쪽이면 골대로 들어간다.
    if (Math.abs(soccerBall.position.z) > edge && !insideGoalMouth) {
      soccerBall.position.z = Math.sign(soccerBall.position.z) * edge;
      soccerState.vz *= -0.86;
    }
  }
  checkSoccerGoal();
}

// 공 전체가 골라인을 넘어가야 득점. 마지막으로 공을 다룬 팀의 자기 골대면 득점하지 않고 튕겨 낸다.
function checkSoccerGoal() {
  const r = SOCCER_BALL_RADIUS;
  if (!(Math.abs(soccerBall.position.z) > SOCCER_FIELD_HALF + r && Math.abs(soccerBall.position.x) < SOCCER_GOAL_HALF_WIDTH)) return;
  const scoringTeam = soccerBall.position.z > 0 ? "a" : "b";
  if (soccerState.lastKick !== scoringTeam) {
    const sign = Math.sign(soccerBall.position.z);
    soccerState.holder = null;
    soccerBall.position.z = sign * (SOCCER_FIELD_HALF - r - 0.05);
    soccerState.vz = -sign * Math.max(4, Math.abs(soccerState.vz) * 0.6);
    canvas.dataset.lastSoccerOwnGoalBlocked = scoringTeam === "a" ? "b" : "a";
    goldRushStatusEl.textContent = "자책골은 인정되지 않습니다";
    return;
  }
  soccerGoal(scoringTeam);
}

function formatSoccerClock(remaining) {
  // 초만 따로 올림하면 "01:60"이 나오므로 전체 초를 먼저 올린 뒤 나눈다
  const total = Math.ceil(remaining);
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
}

function updateSoccer(dt) {
  clampSoccerActor(player.position);
  if (isSoccerFrozen()) {
    // 정지 시간은 경기 시계에서 빼고, 공도 그대로 둔다
    goldRushState.startedAt += dt;
    const now = clock.elapsedTime;
    if (soccerState.pendingReset && now >= soccerState.goalCamUntil) {
      soccerState.pendingReset = false;
      resetSoccerBall();
      resetSoccerPositions();
      soccerState.kickoffUntil = soccerState.freezeUntil;
    }
    soccerState.prevPlayerX = player.position.x;
    soccerState.prevPlayerZ = player.position.z;
    goldRushStatusEl.textContent = now < soccerState.goalCamUntil
      ? `${soccerState.goalTeam === "a" ? "파랑" : "빨강"} 팀 득점!`
      : `킥오프 ${Math.ceil(soccerState.freezeUntil - now)}`;
    return;
  }
  if (soccerState.whistlePending) {
    soccerState.whistlePending = false;
    betaSfx.play("soccerWhistle");
  }
  if (soccerState.freezeUntil && clock.elapsedTime - soccerState.freezeUntil < 0.1) {
    goldRushStatusEl.textContent = "공을 잡으면 공격 버튼으로 패스·슛 (탄약 1)";
  }
  const playerSpeed = dt > 0 ? Math.hypot(player.position.x - soccerState.prevPlayerX, player.position.z - soccerState.prevPlayerZ) / dt : 0;
  soccerState.prevPlayerX = player.position.x;
  soccerState.prevPlayerZ = player.position.z;
  if (!goldRushState.dead) trySoccerCatch(player.position, "a", "player");
  updateSoccerHeldBall();
  if (!soccerState.holder) updateSoccerBallPhysics(dt);
  else checkSoccerGoal();
  if (!goldRushState.active || goldRushState.ended) return;
  const elapsed = clock.elapsedTime - goldRushState.startedAt;
  const remaining = Math.max(0, 180 - elapsed);
  goldRushTimerEl.textContent = soccerState.overtime ? "연장전 · 다음 골 승리" : formatSoccerClock(remaining);
  goldRushRivalsEl.textContent = `BLUE ${soccerState.scoreA} : ${soccerState.scoreB} RED`;
  if (!soccerState.overtime && remaining <= 0) {
    if (soccerState.scoreA === soccerState.scoreB) soccerState.overtime = true;
    else endGoldRush(`SOCCER KICK 시간 종료 · ${soccerState.scoreA}:${soccerState.scoreB}`, soccerState.scoreA > soccerState.scoreB);
  }
}

function soccerGoal(team) {
  if (team === "a") soccerState.scoreA += 1; else soccerState.scoreB += 1;
  // 내가 마지막으로 공을 건드려 넣은 골만 내 득점으로 센다
  if (team === "a" && soccerState.lastKick === "a" && soccerState.lastKicker === "player") betaState.soccerKick.goals += 1;
  const won = soccerState.scoreA >= 2 || (soccerState.overtime && team === "a");
  const lost = soccerState.scoreB >= 2 || (soccerState.overtime && team === "b");
  if (won || lost) { endGoldRush(`SOCCER KICK ${won ? "승리" : "패배"} · ${soccerState.scoreA}:${soccerState.scoreB}`, won); return; }
  betaSfx.play(team === "a" ? "soccerGoal" : "soccerConceded");
  goldRushStatusEl.textContent = `${team === "a" ? "파랑" : "빨강"} 팀 득점!`;
  soccerState.vx = 0; soccerState.vz = 0;
  startSoccerFreeze(team);
}

// 봇 사커 행동. 팀마다 공에 가장 가까운 한 명만 공을 쫓고 나머지는 수비 자리를 지킨다.
// 킥은 한 프레임에 한 번만, 공에 가장 가까운 봇이 찬다 — 목록 순서 때문에 한 팀이
// 공 다툼에서 늘 이기던 문제를 막는다.
// Soccer Kick on the shared combat engine: every bot uses its own attacks, abilities and ultimate against
// the other team, while the soccer roles decide where it goes. Per team: the bot nearest the ball chases it,
// the holder drives to the enemy goal, one supporter runs alongside up the field and the rest guard their own half.
function soccerBotRoles() {
  const ball = soccerBall.position;
  for (const team of ["a", "b"]) {
    const attackSign = team === "a" ? 1 : -1, ownGoalZ = -attackSign * SOCCER_FIELD_HALF;
    const mates = goldRushBots.filter((bot) => bot.team === team && !bot.dead);
    const holderBot = soccerState.holder?.type === "bot" && soccerState.holder.team === team ? soccerState.holder.bot : null;
    const ourBall = soccerState.holder?.team === team;
    const byBall = [...mates].sort((p, q) => Math.hypot(ball.x - p.mesh.position.x, ball.z - p.mesh.position.z) - Math.hypot(ball.x - q.mesh.position.x, ball.z - q.mesh.position.z));
    const chaser = holderBot ?? (ourBall ? null : byBall[0]);
    let slot = 0;
    for (const bot of mates) {
      if (bot === holderBot) {
        bot.soccerSpot = { x: THREE.MathUtils.clamp(bot.mesh.position.x * 0.6, -SOCCER_GOAL_HALF_WIDTH, SOCCER_GOAL_HALF_WIDTH), z: attackSign * SOCCER_FIELD_HALF };
      } else if (bot === chaser) {
        bot.soccerSpot = { x: ball.x, z: ball.z - attackSign * 0.6 };
      } else if (slot++ === 0) {
        // Supporter: alongside the ball, a few tiles toward the enemy goal (ready for a loose ball or a tackle).
        const side = ball.x > 0 ? -4 : 4;
        bot.soccerSpot = { x: THREE.MathUtils.clamp(ball.x + side, -15, 15), z: THREE.MathUtils.clamp(ball.z + attackSign * (ourBall ? 5 : 1), -SOCCER_ACTOR_LIMIT, SOCCER_ACTOR_LIMIT) };
      } else {
        // Defender: between the ball and the own goal.
        bot.soccerSpot = { x: THREE.MathUtils.clamp(ball.x * 0.5, -10, 10), z: ownGoalZ * 0.55 + ball.z * 0.35 };
      }
    }
  }
}
function updateSoccerEngineBots(dt) {
  if (isSoccerFrozen()) {
    for (const bot of goldRushBots) faceGoldRushHealthBarToCamera(bot.healthBar);
    return;
  }
  soccerBotRoles();
  updateBeta6BotCombat(dt);
  const candidates = [];
  for (const bot of goldRushBots) {
    if (bot.dead) continue;
    clampSoccerActor(bot.mesh.position);
    if (bot.combatActor) { bot.combatActor.x = bot.mesh.position.x; bot.combatActor.z = bot.mesh.position.z; }
    const holding = soccerState.holder?.type === "bot" && soccerState.holder.bot === bot;
    if (!holding) trySoccerCatch(bot.mesh.position, bot.team, "bot", bot);
    const attackSign = bot.team === "a" ? 1 : -1;
    const goalDistance = Math.abs(attackSign * SOCCER_FIELD_HALF - bot.mesh.position.z);
    // Shots cost no ammo here (the engine spends it on attacks), only the kick cooldown, as for the player.
    if (holding && goalDistance <= 9 && clock.elapsedTime >= (bot.soccerKickReadyAt ?? 0)) {
      candidates.push({ bot, distance: goalDistance, tieBreak: Math.random() });
    }
  }
  if (candidates.length === 0) return;
  candidates.sort((p, q) => p.distance - q.distance || p.tieBreak - q.tieBreak);
  const { bot } = candidates[0];
  const yaw = soccerYawToEnemyGoal(bot.team) + (Math.random() - 0.5) * 0.35;
  if (kickSoccerBall(bot.mesh.position, yaw, bot.team, "bot", bot)) {
    bot.soccerKickReadyAt = clock.elapsedTime + SOCCER_BOT_KICK_COOLDOWN;
  }
}
function updateSoccerBots(dt) {
  if (isSoccerFrozen()) {
    for (const bot of goldRushBots) faceGoldRushHealthBarToCamera(bot.healthBar);
    return;
  }
  const ball = soccerBall.position;
  const candidates = [];
  for (const bot of goldRushBots) {
    if (bot.dead && clock.elapsedTime >= bot.respawnAt) reviveSoccerBot(bot);
  }
  for (const team of ["a", "b"]) {
    const mates = goldRushBots.filter((bot) => bot.team === team && !bot.dead);
    let chaser = null;
    let chaserDistance = Infinity;
    for (const bot of mates) {
      const distance = Math.hypot(ball.x - bot.mesh.position.x, ball.z - bot.mesh.position.z);
      if (distance < chaserDistance) { chaserDistance = distance; chaser = bot; }
    }
    const attackSign = team === "a" ? 1 : -1;
    const ownGoalZ = -attackSign * SOCCER_FIELD_HALF;
    let defenderIndex = 0;
    for (const bot of mates) {
      let targetX;
      let targetZ;
      const holding = soccerState.holder?.type === "bot" && soccerState.holder.bot === bot;
      if (holding) {
        // 공을 잡은 봇은 상대 골대 정면으로 몰고 간다
        targetX = THREE.MathUtils.clamp(bot.mesh.position.x * 0.6, -SOCCER_GOAL_HALF_WIDTH, SOCCER_GOAL_HALF_WIDTH);
        targetZ = attackSign * SOCCER_FIELD_HALF;
      } else if (bot === chaser) {
        // 공(또는 공을 잡은 상대)에게 다가간다
        targetX = ball.x;
        targetZ = ball.z - attackSign * 0.6;
      } else {
        const lane = defenderIndex % 2 === 0 ? -5 : 5;
        defenderIndex += 1;
        targetX = THREE.MathUtils.clamp(ball.x * 0.5 + lane, -15, 15);
        targetZ = ownGoalZ * 0.55 + ball.z * 0.35;
      }
      const prevX=bot.mesh.position.x,prevZ=bot.mesh.position.z;
      const waypoint=activeEventLayout ? navigateEventMap(activeEventLayout,{x:prevX,z:prevZ},{x:targetX,z:targetZ}):{x:targetX,z:targetZ};
      const dx = waypoint.x - prevX;
      const dz = waypoint.z - prevZ;
      const distance = Math.hypot(dx, dz);
      const step = Math.min(distance, bot.speed * dt);
      if (distance > 1e-4) {
        bot.mesh.position.x += dx / distance * step;
        bot.mesh.position.z += dz / distance * step;
      }
      applyArenaWallBlock(bot.mesh.position,prevX,prevZ);
      clampSoccerActor(bot.mesh.position);
      bot.mesh.rotation.y = holding
        ? Math.atan2(targetX - bot.mesh.position.x, targetZ - bot.mesh.position.z)
        : Math.atan2(ball.x - bot.mesh.position.x, ball.z - bot.mesh.position.z);
      if (!holding) trySoccerCatch(bot.mesh.position, team, "bot", bot);
      const goalDistance = Math.abs(attackSign * SOCCER_FIELD_HALF - bot.mesh.position.z);
      if (holding && goalDistance <= 9 && bot.ammo >= 1 && clock.elapsedTime >= (bot.soccerKickReadyAt ?? 0)) {
        candidates.push({ bot, distance: goalDistance, tieBreak: Math.random() });
      }
      reloadSoccerBot(bot, dt);
      if (team === "b") updateSoccerBotAttack(bot, dt);
      faceGoldRushHealthBarToCamera(bot.healthBar);
      bot.mesh.visible = !bot.dead && (team === "a" || !betaEventBushHidden(bot.mesh,player.position));
      updateBetaBotModel(bot, dt);
    }
  }
  if (candidates.length === 0) return;
  candidates.sort((p, q) => p.distance - q.distance || p.tieBreak - q.tieBreak);
  const { bot } = candidates[0];
  const yaw = soccerYawToEnemyGoal(bot.team) + (Math.random() - 0.5) * 0.35;
  if (kickSoccerBall(bot.mesh.position, yaw, bot.team, "bot", bot)) {
    bot.ammo -= 1;
    bot.soccerKickReadyAt = clock.elapsedTime + SOCCER_BOT_KICK_COOLDOWN;
  }
}

// 상대(빨강) 봇은 가까이 온 플레이어를 일반 공격으로 노린다
// Every soccer bot reloads (kicks spend ammo); only red bots also attack the player.
function reloadSoccerBot(bot, dt) {
  if (bot.ammo < bot.maxAmmo) {
    bot.reloadTimer += dt;
    while (bot.reloadTimer >= bot.reloadDuration && bot.ammo < bot.maxAmmo) {
      bot.reloadTimer -= bot.reloadDuration;
      bot.ammo += 1;
    }
  } else {
    bot.reloadTimer = 0;
  }
}
function updateSoccerBotAttack(bot, dt) {
  if (goldRushState.dead || bot.ammo <= 0 || clock.elapsedTime < bot.nextAttackAt) return;
  const distance = Math.hypot(player.position.x - bot.mesh.position.x, player.position.z - bot.mesh.position.z);
  if (distance > SOCCER_BOT_ATTACK_RANGE || betaEventBushHidden(player,bot.mesh.position)) return;
  if(activeEventLayout){
    const steps=Math.ceil(distance*4);
    for(let i=1;i<steps;i++)if(activeEventLayout.walls.some(r=>insideMapRect(bot.mesh.position.x+(player.position.x-bot.mesh.position.x)*i/steps,bot.mesh.position.z+(player.position.z-bot.mesh.position.z)*i/steps,r)))return;
  }
  bot.mesh.rotation.y = Math.atan2(player.position.x - bot.mesh.position.x, player.position.z - bot.mesh.position.z);
  createGoldRushAttackEffect(bot.mesh.position, player.position, CHARACTERS.find((c) => c.id === bot.characterId)?.color ?? 0xff5a5a);
  damageGoldRushPlayer(bot.attackDamage);
  bot.modelAttackTime = 0;
  bot.ammo -= 1;
  bot.mesh.userData.eventRevealedUntil=clock.elapsedTime+3;
  bot.nextAttackAt = clock.elapsedTime + 0.85 + Math.random() * 0.55;
}

// ===== 젬 그랩(3대3) 전용 경기장과 규칙 =====
// 맵은 좌우 대칭이다. 양옆에 ㄷ자 엄폐물이 있고 그 안쪽 팔이 가운데 통로를 좁힌다.
// 우리 팀(a)은 +Z, 상대 팀(b)은 -Z에서 시작하고 한가운데 제단에서 젬이 솟는다.
const GEM_FIELD_HALF = 20;
// Season 9: the field is longer front to back (see beta9-team-arena.js).
const GEM_FIELD_HALF_Z = TEAM_ARENA.halfDepth;
const GEM_FIELD_Y = 1.57;
const GEM_WALL_HEIGHT = 2.6;
const GEM_ACTOR_LIMIT = 19.2;
const GEM_ACTOR_LIMIT_Z = GEM_FIELD_HALF_Z - .8;
const GEM_VENT_RADIUS = 2.2;
const GEM_PICKUP_RANGE = 1.5;
const GEM_TARGET_COUNT = 10;
const GEM_ESCAPE_DURATION = 15;
const GEM_MATCH_DURATION = 180;
// Brawl-style: one gem every 7 s from the centre, up to 30 in the match.
const GEM_SPAWN_INTERVAL = BETA9_GEM_RULES.spawnInterval;
// 경기가 시작되고 첫 젬이 솟기까지 기다리는 시간. 그 사이 양 팀이 자리를 잡는다.
const GEM_FIRST_SPAWN_DELAY = BETA9_GEM_RULES.firstSpawnDelay;
const GEM_MAX_IN_PLAY = BETA9_GEM_RULES.maxInPlay;
const GEM_BOT_RESPAWN_DELAY = 5;

const gemArena = new THREE.Group();
gemArena.visible = false;
scene.add(gemArena);
const gemGrabSolids = [];

const gemFloorMaterial = new THREE.MeshStandardMaterial({ color: 0xd8b578, roughness: 0.92 });
const gemWallMaterial = new THREE.MeshStandardMaterial({ color: 0x8a6034, roughness: 0.78 });
const gemAltarMaterial = new THREE.MeshStandardMaterial({ color: 0x2f6f7d, roughness: 0.5, metalness: 0.3 });

function addGemWall(x, z, width, depth) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, GEM_WALL_HEIGHT, depth), gemWallMaterial);
  mesh.position.set(x, GEM_FIELD_Y + GEM_WALL_HEIGHT / 2, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  gemArena.add(mesh);
  applyBetaWallModel(mesh, width, GEM_WALL_HEIGHT, depth, canvas);
  gemGrabSolids.push({ x, z, halfW: width / 2, halfD: depth / 2, top: GEM_FIELD_Y + GEM_WALL_HEIGHT, mesh });
}

{
  const floor = new THREE.Mesh(new THREE.BoxGeometry(GEM_FIELD_HALF * 2 + 3, 3, GEM_FIELD_HALF_Z * 2 + 3), gemFloorMaterial);
  floor.position.set(0, GEM_FIELD_Y - 1.5, 0);
  floor.receiveShadow = true;
  gemArena.add(floor);
  gemGrabSolids.push({ x: 0, z: 0, halfW: GEM_FIELD_HALF + 1.5, halfD: GEM_FIELD_HALF_Z + 1.5, top: GEM_FIELD_Y, mesh: floor });
  // 가운데 제단 — 젬이 솟는 자리
  const altar = new THREE.Mesh(new THREE.CylinderGeometry(GEM_VENT_RADIUS, GEM_VENT_RADIUS + 0.4, 0.28, 24), gemAltarMaterial);
  altar.position.set(0, GEM_FIELD_Y + 0.14, 0);
  altar.receiveShadow = true;
  altar.name = "gem-altar"; gemArena.add(altar);
  // 외곽을 닫아 경기장 경계를 눈으로도 알 수 있게 한다.
  // 안쪽 면은 ±20타일, 모서리는 겹쳐 틈이 생기지 않는다.
  const boundaryThickness = 1;
  for (const sign of [-1, 1]) {
    addGemWall(0, sign * (GEM_FIELD_HALF_Z + boundaryThickness / 2), GEM_FIELD_HALF * 2 + boundaryThickness * 2, boundaryThickness);
    addGemWall(sign * (GEM_FIELD_HALF + boundaryThickness / 2), 0, boundaryThickness, GEM_FIELD_HALF_Z * 2 + boundaryThickness * 2);
  }
  canvas.dataset.gemBoundaryWallCount = "4";
  // 좌우 ㄷ자 엄폐물과 안쪽 팔
  for (const side of [-1, 1]) {
    for (const end of [-1, 1]) {
      addGemWall(side * 16, end * 8, 0.8, 8);       // 바깥 세로벽
      addGemWall(side * 12, end * 8, 0.8, 8);       // 안쪽 세로벽
      addGemWall(side * 14, end * 12, 4.8, 0.8);    // ㄷ자 끝 마구리
      addGemWall(side * 8.5, end * 4, 7.8, 0.8);    // 가운데로 뻗은 팔
    }
  }
}

const gemGrabState = {
  nextGemAt: 0, escapeA: null, escapeB: null, spawnedGems: 0,
};

// 가장 가까운 젬. 없으면 제단 한가운데로 모인다.
function nearestGemPoint(actor) {
  let best = null;
  let bestDistance = Infinity;
  for (const pickup of goldPickups) {
    const distance = Math.hypot(pickup.mesh.position.x - actor.x, pickup.mesh.position.z - actor.z);
    if (distance >= bestDistance) continue;
    bestDistance = distance;
    best = pickup;
  }
  // 젬이 없으면 제단 둘레에 조금씩 흩어져 기다린다 — 한 점에 겹쳐 서지 않게 한다.
  if (best) return { x: best.mesh.position.x, z: best.mesh.position.z };
  return { x: Math.cos(actor.phase) * 2.6, z: Math.sin(actor.phase) * 2.6 };
}

// 자기 진영 수비 자리
function gemHomePoint(actor) {
  return { x: Math.cos(actor.phase) * 7, z: (actor.team === "b" ? -1 : 1) * (TEAM_ARENA.spawnZ - 6) };
}

// The enemy fighter carrying the most gems (the player counts for team a).
function gemCarrier(team) {
  const carriers = goldRushBots.filter(bot => bot.team === team && !bot.dead && bot.gold > 0)
    .map(bot => ({ gold: bot.gold, x: bot.mesh.position.x, z: bot.mesh.position.z }));
  if (team === "a" && !goldRushState.dead && goldRushState.gold > 0) carriers.push({ gold: goldRushState.gold, x: player.position.x, z: player.position.z });
  return carriers.sort((a, b) => b.gold - a.gold)[0] ?? null;
}

// ===== Hot Zone (Official Season 1): Gem Grab arena, teams and respawns, with zones instead of gems =====
let hotZoneState = null;
const hotZoneMeshes = [];
const HOT_ZONE_ARC_STEPS = 50;
// The text after the team counter: " / 10" gems in Gem Grab, " / 100%" in Hot Zone.
function setGemTargetLabel(text) {
  const tail = goldCountEl.nextSibling;
  if (tail?.nodeType === Node.TEXT_NODE) tail.textContent = text;
}
function clearHotZone() {
  for (const mesh of hotZoneMeshes.splice(0)) { gemArena.remove(mesh); mesh.traverse(part => { part.geometry?.dispose(); part.material?.dispose(); }); }
  hotZoneState = null;
}
function startHotZone() {
  const index = Math.max(0, Number(document.getElementById("beta-event-map-variant")?.value) || 0);
  hotZoneState = createHotZone(index, activeEventLayout?.hotZones ?? null);
  for (const zone of hotZoneState.zones) {
    const group = new THREE.Group();
    const disc = new THREE.Mesh(new THREE.CircleGeometry(zone.radius, 48), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .2, depthWrite: false }));
    const ring = new THREE.Mesh(new THREE.RingGeometry(zone.radius - .18, zone.radius, 64), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .9, side: THREE.DoubleSide, depthWrite: false }));
    disc.rotation.x = ring.rotation.x = -Math.PI / 2;
    group.add(disc, ring);
    // Gauge around the zone: our half on the left, the other team's on the right, both filling towards the top.
    const gauges = {};
    for (const [team, color, side] of [["a", 0x369aff, -1], ["b", 0xff674d, 1]]) {
      const arc = opacity => {
        const mesh = new THREE.Mesh(new THREE.RingGeometry(zone.radius + .12, zone.radius + .6, HOT_ZONE_ARC_STEPS, 1, -Math.PI / 2 + .04, Math.PI - .08),
          new THREE.MeshBasicMaterial({ color: opacity < 1 ? 0x10151f : color, transparent: true, opacity, side: THREE.DoubleSide, depthWrite: false }));
        mesh.rotation.x = -Math.PI / 2; mesh.scale.x = side; group.add(mesh);
        return mesh;
      };
      arc(.45);
      gauges[team] = arc(1);
      gauges[team].position.y = .01; gauges[team].renderOrder = 1;
    }
    group.position.set(zone.x, GEM_FIELD_Y + .04, zone.z);
    group.userData = { zone, disc, ring, gauges };
    gemArena.add(group); hotZoneMeshes.push(group);
  }
  goldRushHud.querySelector("strong").textContent = "HOT ZONE · 3v3";
  const resourceLabel = document.getElementById("season-resource-label");
  if (resourceLabel) resourceLabel.textContent = hotZoneState.zones.length > 1 ? "우리 팀 평균" : "우리 팀 점수";
  canvas.dataset.betaMode = "hot-zone";
  paintHotZones();
  updateHotZoneHud();
}
// Bots spread out inside the nearest zone their team has not filled (they still fight enemies that come close).
function hotZonePoint(actor) {
  const zone = hotZoneGoal(hotZoneState.zones, actor);
  const r = zone.radius * .5;
  return { x: zone.x + Math.cos(actor.phase) * r, z: zone.z + Math.sin(actor.phase) * r };
}
function paintHotZones() {
  const colors = { a: 0x369aff, b: 0xff674d, contested: 0xffd34d };
  for (const group of hotZoneMeshes) {
    const color = colors[group.userData.zone.owner] ?? 0xffffff;
    group.userData.disc.material.color.setHex(color); group.userData.ring.material.color.setHex(color);
    for (const [team, arc] of Object.entries(group.userData.gauges)) // six indices per step of the arc
      arc.geometry.setDrawRange(0, Math.round(group.userData.zone.gauge[team] / HOT_ZONE_RULES.target * HOT_ZONE_ARC_STEPS) * 6);
  }
}
function updateHotZone(dt) {
  if (!hotZoneState) return;
  const fighters = [{ team: "a", x: player.position.x, z: player.position.z, alive: !goldRushState.dead },
    ...goldRushBots.map(bot => ({ team: bot.team, x: bot.mesh.position.x, z: bot.mesh.position.z, alive: !bot.dead }))];
  const winner = tickHotZone(hotZoneState, fighters, dt);
  paintHotZones();
  updateHotZoneHud();
  const score = `${Math.floor(hotZoneState.score.a)}%:${Math.floor(hotZoneState.score.b)}%`;
  if (winner) { endGoldRush(winner === "a" ? `핫 존 승리! · ${score}` : `상대 팀 핫 존 승리 · ${score}`, winner === "a"); return; }
  if (clock.elapsedTime - goldRushState.startedAt >= HOT_ZONE_RULES.matchSeconds) {
    const result = hotZoneTimeResult(hotZoneState);
    endGoldRush(result ? `시간 종료 · ${result === "a" ? "승리" : "패배"} ${score}` : `시간 종료 · 무승부 ${score}`, result === "a");
  }
}
function updateHotZoneHud() {
  if (!hotZoneState) return;
  const ours = Math.floor(hotZoneState.score.a), theirs = Math.floor(hotZoneState.score.b);
  goldCountEl.textContent = `${ours}%`;
  setGemTargetLabel(" / 100%");
  const { zones } = hotZoneState, names = hotZoneNames(zones);
  goldRushRivalsEl.textContent = zones.length < 2 ? `우리 ${ours}% : ${theirs}% 상대`
    : zones.map((zone, i) => `${names[i]} ${Math.floor(zone.gauge.a)}%:${Math.floor(zone.gauge.b)}%`).join(" · ");
  goldRushTimerEl.textContent = formatSoccerClock(Math.max(0, HOT_ZONE_RULES.matchSeconds - (clock.elapsedTime - goldRushState.startedAt)));
  const owners = zones.map(zone => zone.owner), full = HOT_ZONE_RULES.target;
  const here = goldRushState.dead ? null : zones.find(zone => Math.hypot(player.position.x - zone.x, player.position.z - zone.z) <= zone.radius);
  // The zone the player stands in comes first; otherwise say what is happening over all zones.
  goldRushStatusEl.textContent = here?.owner === "contested" ? "이 구역은 쟁탈 중 · 게이지가 멈췄습니다"
    : here && here.gauge.a >= full && zones.some(zone => zone.gauge.a < full) ? "이 구역은 다 채웠습니다 · 다른 구역으로 가세요"
    : owners.includes("a") && owners.includes("b") ? "양 팀이 구역을 나눠 차지하는 중"
    : owners.includes("a") ? "우리 팀이 구역을 차지하는 중" : owners.includes("b") ? "상대 팀이 구역을 차지하는 중 · 막으세요"
    : owners.includes("contested") ? "구역 쟁탈 중 · 게이지가 멈췄습니다"
    : zones.length > 1 ? "모든 구역의 게이지를 100% 채우세요" : "구역 안에 들어가 점수를 올리세요";
  document.body.classList.remove("temple-countdown-final");
  updateGoldRushCombatHud();
}

// Gem Grab bot goal: hold back when winning, hunt the gem carrier when behind,
// otherwise collect (or wait by the altar until the next gem).
function gemObjective(actor) {
  if (goldRushState.hotZone && hotZoneState) return hotZonePoint(actor);
  const enemy = actor.team === "a" ? "b" : "a", ours = gemTeamGems(actor.team), theirs = gemTeamGems(enemy);
  if (ours >= GEM_TARGET_COUNT && ours > theirs) return gemHomePoint(actor);
  if (theirs > ours && (theirs >= GEM_TARGET_COUNT - 3 || !goldPickups.length)) {
    const carrier = gemCarrier(enemy);
    if (carrier) return carrier;
  }
  return nearestGemPoint(actor);
}

function gemTeamGems(team) {
  const botTotal = goldRushBots.reduce((sum, bot) => sum + (bot.team === team ? bot.gold : 0), 0);
  return botTotal + (team === "a" ? goldRushState.gold : 0);
}

function gemsInPlay() {
  return goldPickups.length + gemTeamGems("a") + gemTeamGems("b");
}

function clampGemActor(position) {
  position.x = THREE.MathUtils.clamp(position.x, -GEM_ACTOR_LIMIT, GEM_ACTOR_LIMIT);
  position.z = THREE.MathUtils.clamp(position.z, -GEM_ACTOR_LIMIT_Z, GEM_ACTOR_LIMIT_Z);
}

// 벽에 파묻히면 한 축씩 되돌려서 벽을 타고 미끄러지게 한다
function applyArenaWallBlock(position, previousX, previousZ, radius = 0.5) {
  if (currentArenaMode === "lobby") {
    if (canStandInBetaLobby(position.x, position.z, radius)) return;
    if (canStandInBetaLobby(position.x, previousZ, radius)) position.z = previousZ;
    else if (canStandInBetaLobby(previousX, position.z, radius)) position.x = previousX;
    else { position.x = previousX; position.z = previousZ; }
    return;
  }
  if (currentArenaMode === "chopWood") {
    position.x = THREE.MathUtils.clamp(position.x, -15 + radius, 15 - radius);
    position.z = THREE.MathUtils.clamp(position.z, -30 + radius, 30 - radius);
    const blocked = (x,z) => chopWoodSolids.some(s => s.walkable === false && Math.abs(x-s.x)<s.halfW+radius && Math.abs(z-s.z)<s.halfD+radius);
    if (blocked(position.x,position.z)) {
      if (!blocked(position.x,previousZ)) position.z=previousZ;
      else if (!blocked(previousX,position.z)) position.x=previousX;
      else { position.x=previousX; position.z=previousZ; }
    }
    return;
  }
  if (activeEventLayout) {
    const blocked=(x,z)=>mapBlocked(activeEventLayout,x,z,radius);
    if(blocked(position.x,position.z)){
      if(!blocked(position.x,previousZ))position.z=previousZ;
      else if(!blocked(previousX,position.z))position.x=previousX;
      else {position.x=previousX;position.z=previousZ;}
    }
    return;
  }
  if (currentArenaMode !== "gemGrab") return;
  const blocked = (x, z) => gemGrabSolids.some((solid) => solid.top > GEM_FIELD_Y + 0.4
    && Math.abs(x - solid.x) < solid.halfW + radius
    && Math.abs(z - solid.z) < solid.halfD + radius);
  if (!blocked(position.x, position.z)) return;
  if (!blocked(position.x, previousZ)) position.z = previousZ;
  else if (!blocked(previousX, position.z)) position.x = previousX;
  else { position.x = previousX; position.z = previousZ; }
}

function resetGemGrabPositions() {
  const z0 = TEAM_ARENA.spawnZ, spawns = [[-5, z0], [5, z0], [-6, -z0], [0, -z0], [6, -z0]];
  goldRushBots.forEach((bot, index) => {
    const [x, z] = spawns[index] ?? [0, -z0];
    bot.spawn.set(x, GEM_FIELD_Y + 0.05, z);
    bot.mesh.position.copy(bot.spawn);
    bot.gold = 0;
    bot.winCountdownStartedAt = null;
  });
}

function spawnGemAtAltar() {
  const angle = Math.random() * Math.PI * 2;
  const radius = Math.random() * (GEM_VENT_RADIUS - 0.5);
  spawnGoldPickup(new THREE.Vector3(Math.sin(angle) * radius, 0, Math.cos(angle) * radius));
  gemGrabState.spawnedGems += 1;
  canvas.dataset.gemGrabSpawned = String(gemGrabState.spawnedGems);
}

// 10개를 모은 팀의 탈출 카운트다운. 10개 밑으로 떨어지면 취소된다.
function updateGemEscape(team, countdownKey) {
  const total = gemTeamGems(team);
  if (total < GEM_TARGET_COUNT) { gemGrabState[countdownKey] = null; return false; }
  if (gemGrabState[countdownKey] == null) {
    gemGrabState[countdownKey] = clock.elapsedTime;
    betaSfx.play(team === "a" ? "gemEscapeStart" : "gemEscapeThreat");
  }
  return clock.elapsedTime - gemGrabState[countdownKey] >= GEM_ESCAPE_DURATION;
}

function updateGemGrabHud() {
  const ours = gemTeamGems("a");
  const theirs = gemTeamGems("b");
  goldCountEl.textContent = String(ours);
  goldRushRivalsEl.textContent = `우리 ${ours} : ${theirs} 상대`;
  const remaining = Math.max(0, GEM_MATCH_DURATION - (clock.elapsedTime - goldRushState.startedAt));
  goldRushTimerEl.textContent = formatSoccerClock(remaining);
  const escapeStart = gemGrabState.escapeA ?? gemGrabState.escapeB;
  if (escapeStart !== null && escapeStart !== undefined) {
    const left = Math.max(0, GEM_ESCAPE_DURATION - (clock.elapsedTime - escapeStart));
    const mine = gemGrabState.escapeA !== null && gemGrabState.escapeA !== undefined;
    goldRushStatusEl.textContent = `${mine ? "우리 팀" : "상대 팀"} ${IS_OFFICIAL_SEASON ? "승리" : "유적 탈출"}까지 ${left.toFixed(1)}초!`;
    document.body.classList.toggle("temple-countdown-final", left <= 3);
  } else if (gemGrabState.spawnedGems === 0) {
    const wait = Math.max(0, gemGrabState.nextGemAt - clock.elapsedTime);
    goldRushStatusEl.textContent = `첫 젬까지 ${Math.ceil(wait)}초`;
    document.body.classList.remove("temple-countdown-final");
  } else {
    goldRushStatusEl.textContent = IS_OFFICIAL_SEASON ? "가운데에서 젬을 모으세요" : "가운데 제단에서 고대 젬을 모으세요";
    document.body.classList.remove("temple-countdown-final");
  }
  updateGoldRushCombatHud();
}

function updateGemGrab(dt) {
  if (!goldRushState.dead) {
    clampGemActor(player.position);
  }
  for (const bot of goldRushBots) {
    if (bot.dead) continue;
    clampGemActor(bot.mesh.position);
  }
  if (goldRushState.hotZone) { updateHotZone(dt); return; }
  if (clock.elapsedTime >= gemGrabState.nextGemAt && gemsInPlay() < GEM_MAX_IN_PLAY) {
    spawnGemAtAltar();
    gemGrabState.nextGemAt = clock.elapsedTime + GEM_SPAWN_INTERVAL;
  }
  for (let i = goldPickups.length - 1; i >= 0; i -= 1) {
    const pickup = goldPickups[i];
    pickup.mesh.rotation.y += dt * 3;
    let collector = !goldRushState.dead
      && Math.hypot(pickup.mesh.position.x - player.position.x, pickup.mesh.position.z - player.position.z) <= GEM_PICKUP_RANGE
      ? goldRushState : null;
    if (!collector) {
      collector = goldRushBots.find((bot) => !bot.dead
        && Math.hypot(pickup.mesh.position.x - bot.mesh.position.x, pickup.mesh.position.z - bot.mesh.position.z) <= GEM_PICKUP_RANGE) || null;
    }
    if (!collector) continue;
    removeGoldPickup(i);
    collector.gold += 1;
    if (collector === goldRushState) betaSfx.play("gemPickup");
    canvas.dataset.lastGemCollector = collector === goldRushState ? "player" : `ai-${collector.id}`;
  }
  const weEscaped = updateGemEscape("a", "escapeA");
  const theyEscaped = updateGemEscape("b", "escapeB");
  updateGemGrabHud();
  if (weEscaped) { endGoldRush(`고대 젬 탈출 성공! · ${gemTeamGems("a")}:${gemTeamGems("b")}`, true); return; }
  if (theyEscaped) { endGoldRush(`상대 팀 탈출 · ${gemTeamGems("a")}:${gemTeamGems("b")}`, false); return; }
  if (clock.elapsedTime - goldRushState.startedAt >= GEM_MATCH_DURATION) {
    const ours = gemTeamGems("a");
    const theirs = gemTeamGems("b");
    if (ours === theirs) endGoldRush(`시간 종료 · 무승부 ${ours}:${theirs}`, false);
    else endGoldRush(`시간 종료 · ${ours > theirs ? "승리" : "패배"} ${ours}:${theirs}`, ours > theirs);
  }
}

// 체력바 위에 얹는 숫자 라벨 — 값이 바뀔 때만 캔버스를 다시 그려서 매 프레임 갱신 비용을 피한다
function createHealthNumberLabel(width = 128) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = 32;
  const ctx = canvas.getContext("2d");
  const texture = new THREE.CanvasTexture(canvas);
  texture.minFilter = THREE.LinearFilter;
  const material = new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false, depthTest: false });
  material.addEventListener("dispose", () => texture.dispose());
  const geometry = new THREE.PlaneGeometry(1.2, 0.3);
  const mesh = new THREE.Mesh(geometry, material);
  // 체력바 안쪽 중앙에 겹쳐서 표시한다
  mesh.position.set(0, 0, 0.003);
  mesh.renderOrder = 32;
  mesh.userData.canvas = canvas;
  mesh.userData.ctx = ctx;
  mesh.userData.texture = texture;
  mesh.userData.lastText = "";
  return mesh;
}

function updateHealthNumberLabel(label, health, maxHealth, separator = "/") {
  if (!label) return;
  const text = `${Math.max(0, Math.ceil(health))}${separator}${Math.round(maxHealth)}`;
  if (label.userData.lastText === text) return;
  label.userData.lastText = text;
  const { ctx, canvas, texture } = label.userData;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.font = "bold 22px sans-serif";
  // Five-digit health ("10800/10800") is wider than the label: shrink the text to fit.
  const textWidth = ctx.measureText(text).width, maxWidth = canvas.width - 6;
  if (textWidth > maxWidth) ctx.font = `bold ${Math.floor(22 * maxWidth / textWidth)}px sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.lineWidth = 4;
  ctx.strokeStyle = "rgba(0, 0, 0, 0.75)";
  ctx.fillStyle = "#ffffff";
  ctx.strokeText(text, canvas.width / 2, canvas.height / 2);
  ctx.fillText(text, canvas.width / 2, canvas.height / 2);
  texture.needsUpdate = true;
}

function createMintIceIndicator() {
  const indicatorCanvas = document.createElement("canvas");
  indicatorCanvas.width = 128;
  indicatorCanvas.height = 64;
  const ctx = indicatorCanvas.getContext("2d");
  const texture = new THREE.CanvasTexture(indicatorCanvas);
  texture.minFilter = THREE.LinearFilter;
  const material = new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false, depthTest: false });
  material.addEventListener("dispose", () => texture.dispose());
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(0.68, 0.34), material);
  mesh.position.set(1.04, 0, 0.004);
  mesh.renderOrder = 33;
  mesh.visible = false;
  mesh.userData.canvas = indicatorCanvas;
  mesh.userData.ctx = ctx;
  mesh.userData.texture = texture;
  mesh.userData.lastState = "";
  return mesh;
}

function updateMintIceIndicator(indicator, ice = 0, threshold = 100, frozen = false) {
  if (!indicator) return;
  const value = Math.max(0, Math.round(ice));
  indicator.visible = frozen || value > 0;
  const state = frozen ? "frozen" : `${value}/${threshold}`;
  if (!indicator.visible || indicator.userData.lastState === state) return;
  indicator.userData.lastState = state;
  const { ctx, canvas: indicatorCanvas, texture } = indicator.userData;
  ctx.clearRect(0, 0, indicatorCanvas.width, indicatorCanvas.height);
  ctx.fillStyle = frozen ? "rgba(47, 184, 255, .96)" : "rgba(30, 122, 171, .92)";
  ctx.beginPath();
  ctx.roundRect(3, 5, 122, 54, 22);
  ctx.fill();
  ctx.strokeStyle = "rgba(225, 253, 255, .96)";
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.font = "bold 25px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#ffffff";
  ctx.fillText(frozen ? "❄ 빙결" : `❄ ${value}`, 64, 33);
  texture.needsUpdate = true;
}

function updateTargetMintIceIndicator(target) {
  const bar = target?.userData.healthBar || target?.userData.goldRushBot?.healthBar;
  if (!bar?.userData.mintIceIndicator) return;
  const frozen = (target.userData.mintFrozenUntil || 0) > clock.elapsedTime;
  updateMintIceIndicator(bar.userData.mintIceIndicator, target.userData.mintIce || 0, BETA_CHARACTERS.mint.freezeThreshold, frozen);
}

function createGoldRushHealthBar(height = 3.15, numberWidth = 128) {
  const group = new THREE.Group();
  group.position.y = height;
  const backgroundMaterial = new THREE.MeshBasicMaterial({ color: 0x2d1a11, transparent: true, opacity: 0.88 });
  const fillMaterial = new THREE.MeshBasicMaterial({ color: 0xff8455 });
  const background = new THREE.Mesh(new THREE.PlaneGeometry(1.35, 0.32), backgroundMaterial);
  const fill = new THREE.Mesh(new THREE.PlaneGeometry(1.31, 0.26), fillMaterial);
  background.renderOrder = 30;
  fill.position.z = 0.001;
  fill.renderOrder = 31;
  const label = createHealthNumberLabel(numberWidth);
  const mintIceIndicator = createMintIceIndicator();
  group.add(background, fill, label, mintIceIndicator);
  group.userData.fill = fill;
  group.userData.background = background;
  group.userData.label = label;
  group.userData.mintIceIndicator = mintIceIndicator;
  group.userData.materials = [backgroundMaterial, fillMaterial, label.material, mintIceIndicator.material];
  group.userData.geometries = [background.geometry, fill.geometry, label.geometry, mintIceIndicator.geometry];
  return group;
}

function updateGoldRushHealthBar(bar, health, maxHealth) {
  const ratio = THREE.MathUtils.clamp(health / Math.max(1, maxHealth), 0, 1);
  const fill = bar.userData.fill;
  fill.scale.x = ratio;
  fill.position.x = (-1.31 * (1 - ratio)) * 0.5;
  updateSplitHealthBar(bar);
  const split = bar.userData.split;
  if (split?.enemy > 0) updateHealthNumberLabel(bar.userData.label, split.ally, Math.ceil(split.enemy), " | ");
  else updateHealthNumberLabel(bar.userData.label, health, maxHealth);
}

// 크림슨 「자아분열」: 위 줄은 아군 측(파랑), 아래 줄은 적군 측(빨강).
// 적군 측이 0이 되면 파란 줄만 남고 테두리가 금색으로 바뀐다(적의 공격에 무적). 개인전은 무적이 없어 테두리가 그대로다.
function updateSplitHealthBar(bar) {
  const { split, fill, background } = bar.userData;
  let rows = bar.userData.splitRows;
  fill.visible = !split;
  if (!split) {
    if (rows) { for (const row of rows) row.visible = false; background.material.color.setHex(0x2d1a11); }
    return;
  }
  if (!rows) {
    rows = bar.userData.splitRows = [0x3f9bff, 0xff4b45].map(color => {
      const row = new THREE.Mesh(new THREE.PlaneGeometry(1.31, 0.125), new THREE.MeshBasicMaterial({ color }));
      row.position.z = 0.002; row.renderOrder = 31; bar.add(row);
      bar.userData.materials?.push(row.material); bar.userData.geometries?.push(row.geometry);
      return row;
    });
  }
  const broken = split.enemy <= 0;
  [split.ally, split.enemy].forEach((value, index) => {
    const row = rows[index], ratio = THREE.MathUtils.clamp(value / split.max, 0, 1);
    row.visible = ratio > 0;
    row.scale.set(Math.max(ratio, 1e-3), broken ? 2.08 : 1, 1);
    row.position.x = -1.31 * (1 - ratio) * 0.5;
    row.position.y = broken ? 0 : index ? -0.0675 : 0.0675;
  });
  background.material.color.setHex(broken && !split.solo ? 0xffc52e : 0x2d1a11);
}

const playerGoldRushHealthBar = createGoldRushHealthBar(3.2);
playerGoldRushHealthBar.visible = true;
player.add(playerGoldRushHealthBar);

function faceGoldRushHealthBarToCamera(bar) {
  if (!bar.userData.worldBillboardHost) {
    bar.userData.worldBillboardHost = bar.parent;
    bar.userData.worldBillboardLocalPosition = bar.position.clone();
    bar.userData.worldBillboardWorldPosition = new THREE.Vector3();
    bar.userData.worldBillboardHost.localToWorld(
      bar.userData.worldBillboardWorldPosition.copy(bar.userData.worldBillboardLocalPosition),
    );
    scene.attach(bar);
  } else {
    bar.userData.worldBillboardHost.localToWorld(
      bar.userData.worldBillboardWorldPosition.copy(bar.userData.worldBillboardLocalPosition),
    );
  }
  bar.position.copy(bar.userData.worldBillboardWorldPosition);
  bar.quaternion.copy(camera.quaternion);
}

const goldMine = new THREE.Group();
const goldMineBase = new THREE.Mesh(
  new THREE.CylinderGeometry(2.2, 2.7, 0.5, 12),
  new THREE.MeshStandardMaterial({ color: 0x735617, metalness: 0.45, roughness: 0.5 }),
);
goldMineBase.position.y = 0.25;
goldMine.add(goldMineBase);
const goldMineCrystal = new THREE.Mesh(
  new THREE.OctahedronGeometry(1.05, 0),
  new THREE.MeshStandardMaterial({ color: 0xffd33d, emissive: 0x7b4c00, emissiveIntensity: 1.2, metalness: 0.7, roughness: 0.18 }),
);
goldMineCrystal.position.y = 1.3;
goldMine.add(goldMineCrystal);
goldMine.position.y = 1.5;
goldMine.visible = false;
scene.add(goldMine);
if (IS_BETA7_TEST) {
  goldMineBase.material.color.setHex(0x9b6a22);
  goldMineCrystal.material.color.setHex(0x7cf5d2);
  goldMineCrystal.material.emissive.setHex(0x174f4b);
  for (let i = 0; i < 4; i++) {
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(.45, 2.4, .45), new THREE.MeshStandardMaterial({ color: 0xb78b51, roughness: .9 }));
    const angle = i * Math.PI / 2; pillar.position.set(Math.cos(angle) * 3.2, 1.2, Math.sin(angle) * 3.2); goldMine.add(pillar);
    applyBetaObeliskModel(pillar, .45, 2.4, .45, canvas);
  }
}

function clearBeta6RoundCombat() {
  transformModels.clear();
  for (const owner of [goldRushState, ...goldRushBots]) if (owner.transformBaseMax) {
    owner.maxHealth = owner.transformBaseMax; owner.health = Math.min(owner.health, owner.maxHealth); owner.transformBaseMax = 0;
  }
  beta6SplitHealth(goldRushState, null);
  for (const bot of goldRushBots) beta6SplitHealth(bot, null, bot.mesh);
  betaAttackGeneration++;
  betaPracticeUltimatePending = null;
  restoreModelAttackPose();
  modelAttackMotionTime = -1;
  modelAttackCharacter = null;
  generalAttackReady = true;
  crimsonAttackButton.classList.remove("cooldown");
  clearLavenderPractice();
  clearSalmonPractice();
  salmonBattleVisuals.clear();
  raspberryVisuals.clear();
  blackWhiteVisuals.clear();
  brownVisuals.clear();
  haciendaVisuals.clear();
  beigeCreamVisuals.clear();
  cloverOliveVisuals.clear();
  clearEnginePractice();
  skinEffects.clear();
  factoryEffects.clear();
  if (beta6PlayerActor?.id === "green") setPlayerConcealedVisual(false);
  beta6PendingEvents.length = 0;
  beta6AttackVisualQueue.length = 0;
  beta6VisualProjectiles.clear();
  beta6StatusVisuals.clear();
  for (let i = crimsonSlashes.length - 1; i >= 0; i--) if (crimsonSlashes[i].beta6CombatEffect) {
    const effect = crimsonSlashes.splice(i, 1)[0]; scene.remove(effect.group);
    effect.group.traverse(part => { part.geometry?.dispose(); for (const m of Array.isArray(part.material) ? part.material : [part.material]) m?.dispose(); });
  }
  beta6Combat?.clear();
  beta6Combat = null;
  beta6PlayerActor = null;
  betaTransform?.clear(); betaTransform?.updateButton(null, 0, betaState.selectedCharacter); betaGadget?.updateButton(null);
  for (const mesh of beta6CombatVisuals.values()) {
    scene.remove(mesh);
    // 종류별 모양은 조각을 묶은 그룹일 수 있다
    mesh.traverse((part) => {
      part.geometry?.dispose();
      if (Array.isArray(part.material)) part.material.forEach((material) => material.dispose());
      else part.material?.dispose();
    });
  }
  beta6CombatVisuals.clear();
  clearBeta6AnalysisVisuals();
}

function clearGoldRushBots() {
  clearBeta6RoundCombat();
  for (const bot of goldRushBots) {
    respawnShields.remove(bot.mesh);
    scene.remove(bot.mesh);
    scene.remove(bot.healthBar);
    const targetIndex = testTargets.indexOf(bot.mesh);
    if (targetIndex >= 0) testTargets.splice(targetIndex, 1);
    bot.mesh.userData.disposed = true;
    bot.mixer?.stopAllAction();
    bot.mixer?.uncacheRoot(bot.mixer.getRoot());
    bot.model?.traverse(part => { if (part.isSkinnedMesh) part.skeleton.dispose(); });
    bot.mesh.userData.chopAxe?.traverse(part => { part.geometry?.dispose(); part.material?.dispose(); });
    for (const material of bot.modelMaterials || []) material.dispose();
    for (const geometry of bot.modelGeometries || []) geometry.dispose();
    for (const material of bot.healthBar?.userData.materials || []) material.dispose();
    for (const geometry of bot.healthBar?.userData.geometries || []) geometry.dispose();
    for (const disposable of bot.disposableMeshes || []) {
      disposable.geometry.dispose();
      disposable.material.dispose();
    }
  }
  goldRushBots.length = 0;
  for (const effect of goldRushAttackEffects.splice(0)) {
    scene.remove(effect.line);
    effect.line.geometry.dispose();
    effect.line.material.dispose();
  }
}

// Parsed motion assets stay shared; every bot owns its skeleton and materials.
const betaBotAssetCache = new Map();
function loadBetaBotModel(bot) {
  const { paths, motionLoader, usesFbxMotion, authoredSkin } = getCharacterMotionSource(bot.characterId, "");
  const path = paths.loop;
  if (!betaBotAssetCache.has(path)) {
    const pending = motionLoader.loadAsync(path).catch(error => { betaBotAssetCache.delete(path); throw error; });
    betaBotAssetCache.set(path, pending);
  }
  Promise.all([betaBotAssetCache.get(path), heldGunModels(bot.characterId)]).then(([asset, guns]) => {
    if (bot.mesh.userData.disposed || !goldRushBots.includes(bot)) return;
    const source = usesFbxMotion ? asset : asset.scene;
    const avatar = skeletonClone(source);
    const sharedGeometries = new Set();
    const initialMaterials = new Set();
    avatar.traverse(part => {
      if (!part.isMesh) return;
      sharedGeometries.add(part.geometry);
      part.material = Array.isArray(part.material) ? part.material.map(material => material.clone()) : part.material.clone();
      for (const material of Array.isArray(part.material) ? part.material : [part.material]) initialMaterials.add(material);
    });
    const model = prepareCharacterScene(avatar, bot.characterId, "");
    if (authoredSkin) bot.skinMotion=createSeasonSkinMotion(model,asset.animations,{});
    if (guns) {
      bot.heldGun = attachTanGuns(model, guns);
      for (const gun of guns) gun.traverse(part => { if (part.isMesh) sharedGeometries.add(part.geometry); });
    }
    if (!authoredSkin && bot.characterId === "salmon") bot.salmonMotion = createSalmonMotion(model,asset.animations);
    const clip = bot.skinMotion || bot.salmonMotion ? null : crystalWalkInPlace(asset.animations[0]?.clone());
    if (clip) {
      clip.tracks = usesFbxMotion
        ? clip.tracks.filter(track => !/^(?:RL_BoneRoot|output_unwrapped)\./.test(track.name))
        : clip.tracks.filter(track => !/^(?:RootMotion|RL_BoneRoot)\.position/.test(track.name));
      bot.mixer = new THREE.AnimationMixer(model);
      bot.walkAction = bot.mixer.clipAction(clip);
      bot.walkAction.setLoop(THREE.LoopRepeat, Infinity).play();
      bot.mixer.setTime(0);
      if (usesFbxMotion) {
        model.updateMatrixWorld(true);
        const bounds = new THREE.Box3().setFromObject(model, true);
        const center = bounds.getCenter(new THREE.Vector3());
        model.position.x -= center.x; model.position.y -= bounds.min.y; model.position.z -= center.z;
      }
    }
    bot.model = model;
    bot.modelMaterials = new Set(); bot.modelGeometries = new Set();
    model.traverse(part => {
      if (!part.isMesh) return;
      if (!sharedGeometries.has(part.geometry)) bot.modelGeometries.add(part.geometry);
      for (const material of Array.isArray(part.material) ? part.material : [part.material]) {
        bot.modelMaterials.add(material);
        material.userData.botOpacity = material.opacity;
      }
    });
    for (const material of initialMaterials) if (!bot.modelMaterials.has(material)) material.dispose();
    bot.mesh.add(model);
    for (const mesh of bot.disposableMeshes) if (mesh.geometry.type === "CapsuleGeometry") mesh.visible = false;
    bot.marker.position.y = 3.05; bot.healthBar.position.y = 3.25;
    bot.mesh.userData.modelCharacter = bot.characterId;
    bot.usesPlayerModel = true;
    bot.previousModelPosition = bot.mesh.position.clone();
    canvas.dataset.goldRushPlayerModelBots = String(goldRushBots.filter(item => item.usesPlayerModel).length);
  }).catch(error => {
    if (bot.mesh.userData.disposed) return;
    console.error(`Beta AI model failed: ${bot.characterId}`, error);
  });
}

function updateBetaBotModel(bot, dt, concealed = false) {
  restoreRigAttackPose(bot.rigAttackPose);
  bot.rigAttackPose = [];
  if (!bot.model) { bot.mixer?.update(dt); return; }
  const moving = !bot.dead && bot.mesh.position.distanceToSquared(bot.previousModelPosition) > 1e-6;
  if (bot.salmonMotion) bot.salmonMotion.update(dt,moving);
  bot.heldGun?.restorePose();
  if (bot.skinMotion) bot.skinMotion.update(dt,moving);
  bot.heldGun?.update(dt, { actor: bot.combatActor });
  if (bot.walkAction) {
    bot.walkAction.paused = !moving;
    if (!moving && bot.modelMoving) bot.mixer.setTime(0);
    bot.mixer.update(dt);
  }
  if (!bot.skinMotion?.hasAttack && bot.modelAttackTime >= 0 && !bot.dead) {
    bot.modelAttackTime += dt * attackMotionTimeScale(bot.characterId);
    const motionId = bot.modelUltimateMotion && IS_BETA8_TEST ? bot.characterId + 'Ultimate' : bot.characterId;
    bot.rigAttackPose = applyRigAttackPose(bot.model, motionId, bot.modelAttackTime);
    if (bot.modelAttackTime >= (RIG_ATTACK_PROFILES[motionId]?.duration ?? 0)) { bot.modelAttackTime = -1; bot.modelUltimateMotion = false; }
  }
  bot.modelMoving = moving;
  bot.previousModelPosition.copy(bot.mesh.position);
  if (bot.modelConcealed !== concealed) {
    for (const material of bot.modelMaterials) {
      material.transparent = true;
      material.opacity = concealed ? material.userData.botOpacity * .25 : material.userData.botOpacity;
    }
    bot.modelConcealed = concealed;
  }
}

function createGoldRushBotAvatar(index, character = null) {
  const group = new THREE.Group();
  const disposableMeshes = [];
  let mixer = null;
  let usesPlayerModel = false;
  const playerLoopScene = activeCharacterMotion?.scenes.loop;
  const playerLoopClip = activeCharacterMotion?.actions.loop?.getClip();

  if (playerLoopScene && playerLoopClip && !HAS_BETA6_CONTENT) {
    const avatar = skeletonClone(playerLoopScene);
    avatar.visible = true;
    avatar.traverse((part) => {
      if (!part.isMesh) return;
      part.castShadow = true;
      part.receiveShadow = true;
    });
    group.add(avatar);
    mixer = new THREE.AnimationMixer(avatar);
    const action = mixer.clipAction(playerLoopClip);
    action.setLoop(THREE.LoopRepeat, Infinity);
    action.play();
    usesPlayerModel = true;
  } else {
    const material = new THREE.MeshStandardMaterial({ color: character?.color ?? GOLD_RUSH_BOT_COLORS[index], roughness: 0.58 });
    const fallbackBody = new THREE.Mesh(new THREE.CapsuleGeometry(0.42, 0.8, 4, 8), material);
    fallbackBody.position.y = 0.86;
    fallbackBody.castShadow = true;
    group.add(fallbackBody);
    disposableMeshes.push(fallbackBody);
  }

  const marker = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.22),
    new THREE.MeshBasicMaterial({ color: character?.color ?? GOLD_RUSH_BOT_COLORS[index], transparent: true, opacity: 0.9 }),
  );
  marker.rotation.x = Math.PI / 2;
  marker.position.y = usesPlayerModel ? 3.05 : 1.8;
  group.add(marker);
  disposableMeshes.push(marker);
  const healthBar = createGoldRushHealthBar(usesPlayerModel ? 3.25 : 2.05);
  group.add(healthBar);
  if (IS_BETA6_TEST && character) {
    const labelCanvas = document.createElement("canvas");
    labelCanvas.width = 256; labelCanvas.height = 48;
    const ctx = labelCanvas.getContext("2d");
    ctx.font = "bold 30px sans-serif"; ctx.textAlign = "center";
    ctx.strokeStyle = "#000"; ctx.lineWidth = 5; ctx.strokeText(character.name, 128, 34);
    ctx.fillStyle = "#fff"; ctx.fillText(character.name, 128, 34);
    const texture = new THREE.CanvasTexture(labelCanvas);
    const label = new THREE.Mesh(new THREE.PlaneGeometry(1.8, .34), new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthTest: false }));
    label.position.y = .5; label.renderOrder = 34; healthBar.add(label);
    label.material.addEventListener("dispose", () => texture.dispose());
    disposableMeshes.push(label);
  }
  return { group, marker, healthBar, mixer, disposableMeshes, usesPlayerModel };
}

// Official 12.15 Gold 고장: inside an enemy Gold field the player still moves (slowed) but cannot attack, cast or use a gadget.
function beta6PlayerMalfunctioned() {
  return Boolean(beta6Combat && beta6PlayerActor && beta6Combat.time < (beta6PlayerActor.malfunctionUntil ?? 0));
}

function beta6PlayerAttackBlocked() {
  return isKnockoutFrozen() || Boolean(beta6Combat && beta6PlayerActor &&
    (beta6Combat.time < beta6PlayerActor.frozenUntil || beta6Combat.time < beta6PlayerActor.lockUntil || beta6PlayerActor.salmonAirborne));
}

function syncBeta6PlayerHud() {
  const actor = beta6PlayerActor;
  if (!actor) return;
  goldRushState.ammo = actor.ammo; goldRushState.reloadTimer = actor.reload;
  syncTanHud(); syncLuckHud();
  const charge = actor.charge;
  switch (actor.id) {
    case "red": redUltimateCharge = charge; break;
    case "green": greenUltimateCharge = charge; break;
    case "blue": blueSpecialCharge = charge; break;
    case "orange": orangeUltimateCharge = charge; break;
    case "purple": purpleUltimateCharge = charge; break;
    case "cyan": cyanUltimateCharge = charge; break;
    case "pink": pinkUltimateCharge = charge; break;
    case "crimson": crimsonUltimateCharge = charge; break;
    case "gold": goldUltimateCharge = charge; break;
    case "ivory": ivoryUltimateCharge = charge; break;
    case "chartreuse": chartreuseUltimateCharge = charge; break;
    case "mint": mintUltimateCharge = charge; break;
    case "azure": azureUltimateCharge = charge; break;
    case "yellow": yellowUltimateCharge = charge; break;
    case "crystal": crystalUltimateCharge = charge; break;
  }
  updateGoldRushCombatHud(); updateCrimsonUltimateGauge();
  updateMintIceIndicator(playerGoldRushHealthBar.userData.mintIceIndicator, actor.ice, BETA_CHARACTERS.mint.freezeThreshold, beta6Combat.time < actor.frozenUntil);
}

function useBeta6PlayerSkill(ultimate, manualAim = false) {
  const world = beta6Combat, actor = beta6PlayerActor;
  if (!world || !actor || goldRushState.dead || isKnockoutFrozen()) return;
  if (ultimate && actor.id === "pink" && goldRushState.mode === "knockout" && !knockoutRevives()) { showToast(`${knockoutName()}에서는 부활 궁극기를 사용할 수 없습니다.`); return; }
  actor.x = player.position.x; actor.z = player.position.z; actor.hp = goldRushState.health;
  const facing = Math.PI / 2 - player.rotation.y;
  let target = world.actors.filter(a => a !== actor && a.hp > 0 && (!actor.team || a.team !== actor.team) && !world.hidden(a,actor))
    .sort((a, b) => Math.hypot(a.x - actor.x, a.z - actor.z) - Math.hypot(b.x - actor.x, b.z - actor.z))[0]
    ?? { x: actor.x + Math.cos(facing) * world.range(actor), z: actor.z + Math.sin(facing) * world.range(actor), vx: 0, vz: 0, hp: 1 };
  const throwRange = actor.id === "olive" && ultimate ? oliveAimRange : actor.id === "hacienda" ? haciendaAimRange : actor.id === "cream" && !ultimate ? creamAimRange : actor.id === "salmon" ? salmonAimRange : actor.id === "raspberry" && ultimate ? raspberryAimRange : actor.id === "ivory" ? (ultimate ? ivoryUltimateAimRange : ivoryAttackAimRange) : (actor.u?.castRange ?? actor.u?.range ?? 8);
  const aimPoint = actor.id === "yellow" && yellowUltimateAimPointValid ? yellowUltimateAimPoint
    : actor.id === "purple" && purpleUltimateAimPointValid ? purpleUltimateAimPoint : null;
  const point = aimPoint ? { x: aimPoint.x, z: aimPoint.z }
    : { x: actor.x + Math.cos(facing) * throwRange, z: actor.z + Math.sin(facing) * throwRange };
  if (manualAim && !ultimate && ["ivory","salmon","hacienda","cream"].includes(actor.id)) target = { ...point, vx: 0, vz: 0, hp: 1 };
  const aim = manualAim ? { angle: facing, point } : {};
  const attackCountBefore = actor.attackCount;
  const fired = ultimate ? world.cast(actor, target, aim) : world.fire(actor, target, manualAim ? facing : undefined);
  if (fired && ultimate && actor.id==='black') {player.position.x=actor.x;player.position.z=actor.z;}
  let landing = null; // where Hacienda's hexagon or Cream's bottle comes down
  for (const event of beta6PendingEvents.splice(0)) { if (beta6Combat !== world) break; if (event.type === "attack" && event.owner === actor) landing = event.point ?? null; processBeta6CombatEvent(event); }
  if (beta6Combat !== world) return;
  if (fired) {
    if (rankedGuest()) rankedSession.localAction({ kind: ultimate ? "cast" : "fire", angle: actor.angle, point: !ultimate && landing ? { x: landing.x, z: landing.z } : ultimate && !TARGETED_ULTIMATES.has(actor.id) ? (aim.point ?? { x: target.x, z: target.z }) : { x: target.x, z: target.z },
      ...(ultimate && actor.id === "maroon" ? { seq: ++rankedMaroonSeq } : {}) });
    if (actor.id !== "salmon" || ultimate || actor.attackCount > attackCountBefore) startModelAttackMotion(IS_BETA8_TEST && ultimate ? actor.id + "Ultimate" : actor.id);
    player.rotation.y = Math.PI / 2 - actor.angle;
    attackComboState.textContent = ultimate ? actor.u.name : actor.d.gunName ?? actor.d.basicAttack.name;
  }
  syncBeta6PlayerHud();
}

function withBeta6AttackVisuals(make) {
  const start = crimsonSlashes.length;
  const result = make();
  for (let i = start; i < crimsonSlashes.length; i++) crimsonSlashes[i].beta6CombatEffect = true;
  return result;
}

function updateBeta6StatusVisuals(world) {
  const active = new Set();
  for (const actor of world.actors) {
    if (actor.hp <= 0) continue;
    const allied = actor === beta6PlayerActor || (actor.team != null && actor.team === beta6PlayerActor?.team);
    if (!allied && world.hidden(actor, beta6PlayerActor)) continue;
    for (const [kind, until] of [["gadgetShield", actor.gadgetShield > 0 ? actor.gadgetShieldUntil : 0], ["gadgetParry", actor.gadgetParryUntil ?? 0],
      ["gadgetGuard", Math.max(actor.gadgetGuardUntil ?? 0, actor.allyGuardUntil ?? 0, ...Array.from(actor.gadgetGuards?.values() ?? [], g => g.until))], ["greenMark", Math.max(0,...(actor.greenGadgetMarks?.values()??[]))], ["poison", actor.poisonUntil], ["slow", actor.slowUntil], ["malfunction", actor.analysisOwner || actor.analysisTarget ? 0 : Math.max(actor.lockUntil, actor.malfunctionUntil ?? 0)]]) {
      if (until <= world.time) continue;
      const key = `${actor.key}:${kind}`;
      active.add(key);
      let visual = beta6StatusVisuals.get(key);
      const position = new THREE.Vector3(actor.x, groundHeightAt(actor.x, actor.z) + .05, actor.z);
      if (!visual || !crimsonSlashes.includes(visual)) {
        visual = withBeta6AttackVisuals(() => createChartreuseStatusEffect(kind, { position }, until - world.time));
        beta6StatusVisuals.set(key, visual);
      }
      visual.target.position.copy(position);
      visual.group.position.copy(position); visual.group.position.y += .18;
      // 재적중은 기존 연출을 갱신해 매 프레임 새 링을 만들지 않는다.
      visual.life = until - world.time;
      visual.maxLife = Math.max(visual.maxLife, visual.life);
    }
  }
  for (const [key, visual] of beta6StatusVisuals) if (!active.has(key)) {
    visual.life = 0;
    beta6StatusVisuals.delete(key);
  }
}

function updateBeta6AttackVisuals(world) {
  for (let i = beta6AttackVisualQueue.length - 1; i >= 0; i--) {
    const effect = beta6AttackVisualQueue[i], a = effect.owner;
    if (effect.at > world.time + 1e-9) continue;
    beta6AttackVisualQueue.splice(i, 1);
    if (a.hp <= 0 || world.time < a.lockUntil || world.time < a.frozenUntil) continue;
    const position = new THREE.Vector3(a.x, groundHeightAt(a.x, a.z) + .05, a.z);
    withBeta6AttackVisuals(() => {
      if (a.id === "red") createRedGloveEffect(RED_SLASH_ANGLES[effect.index % RED_SLASH_ANGLES.length], position, effect.yaw);
      else createCrimsonSlash(effect.index, { position, yaw: effect.yaw, def: a.d, visualOnly: true, skin: a === beta6PlayerActor ? getActiveRedThemeSkin() : null });
    });
  }
}

function createBeta6ProjectileImpact(p) {
  const position = new THREE.Vector3(p.x, groundHeightAt(p.x, p.z), p.z), d = p.owner.d;
  withBeta6AttackVisuals(() => {
    if (p.kind === "vial") createGroundPulse(d.vialSplashRadius, 0xb13cff, position);
    if (p.kind === "bomb") createGroundPulse(d.bombSplashRange, 0xffb12b, position);
    if (p.kind === "gold" && p.stage === 1) createGroundPulse(d.stage1SplashRadius, 0xffd347, position);
  });
}

function processBeta6CombatEvent(event) {
      if (rankedMatch) { if (rankedGuest() && ["damage", "heal", "revive"].includes(event.type)) return; rankedRelayEvent(event); }
      if (event.type === "maroonPunch") drawMaroonPunch(event);
      if (event.type.startsWith("station")) drawBrownEvent(event);
      if (event.type === "gunChange") drawTanEvent(event);
      if (event.type === "allyGuard") drawAllyGuard(event);
      if (event.type === "damage") {
        const victim = event.target === beta6PlayerActor ? goldRushState : event.target.bot;
        const attacker = event.owner === beta6PlayerActor ? goldRushState : event.owner?.bot;
        const wasAlive = victim && !victim.dead;
        const victimRank = victim?.axeLevel || 0;
        withBeta6AttackVisuals(() => {
          if (event.target === beta6PlayerActor) damageGoldRushPlayer(event.amount, true);
          else if (event.target.bot) damageGoldRushBot(event.target.bot, event.amount, event.owner === beta6PlayerActor, true);
        });
        if (goldRushState.mode === "chopWood" && wasAlive && victim.dead) {
          if (attacker && attacker !== victim && event.owner.team !== event.target.team) upgradeAxe(attacker, victimRank);
          resetAxe(victim);
        }
      }
      if (event.type === 'heal' && event.owner === beta6PlayerActor && event.target.bot?.team === 'a') recordBeta8QuestStat('healing', event.amount);
      if (event.type === "heal" || event.type === "revive") {
        const bot = event.target.bot;
        if (bot) {
          bot.health = event.target.hp; bot.mesh.userData.health = bot.health; bot.dead = false; bot.mesh.visible = true;
          if (event.type === "revive") grantBetaRespawnProtection(bot, bot.mesh);
        } else if (event.target === beta6PlayerActor) {
          goldRushState.health = event.target.hp;
          if (event.type === "revive") {
            goldRushState.dead = false; player.visible = true; playerGoldRushHealthBar.visible = true;
            respawnOverlay.classList.add("hidden"); grantBetaRespawnProtection(goldRushState, player);
          }
        }
        if (event.type === "revive") event.target.invulnerableUntil = Math.max(event.target.invulnerableUntil, beta6Combat.time + RESPAWN_PROTECTION_SECONDS);
      }
      if (event.type === "attack") {
        const a = event.owner;
        if (!a.bot?.heldGun) a.bot?.skinMotion?.cue(false);
        if(a.id==='black')createBlackStrikeArea(new THREE.Vector3(a.x,groundHeightAt(a.x,a.z)+.05,a.z),Math.PI/2-a.angle,a.d);
        transformModels.cue(a, 'Attack', event.time);
        if (a.bot) { a.bot.modelAttackTime = 0; a.bot.modelUltimateMotion = false; if (a.bot.model) a.bot.model.userData.betaAttackVariant = a.index % 2; }
        if (["red", "crimson"].includes(a.id)) for (let i = 0; i < a.d.attackCount; i++) beta6AttackVisualQueue.push({ at: event.time + (a.d.attackWindup ?? 0) + i * a.d.attackIntervalMs / 1000, owner: a, index: i, yaw: Math.PI / 2 - a.angle });
        if (a.id === "pink") withBeta6AttackVisuals(() => {
          const position = new THREE.Vector3(a.x, groundHeightAt(a.x, a.z) + .05, a.z);
          createGroundPulse(a.d.healCircleRange, 0xff9fcf, position); createPinkNoteBurst(a.d.healCircleRange, position);
        });
      }
      if (event.type === 'ultimatePrepare') {
        event.owner.bot?.skinMotion?.cue(true);
        if (event.owner.bot) { event.owner.bot.modelAttackTime = 0; event.owner.bot.modelUltimateMotion = true; }
        else if (event.owner === beta6PlayerActor) startModelAttackMotion(event.owner.id + 'Ultimate');
      }
      if (event.type === "ultimate") {
        // Cream is already in the air here: starting over would leave the pose behind the flight.
        event.owner.bot?.skinMotion?.cue(true, { restart: !event.owner.flight });
        transformModels.cue(event.owner, 'Ultimate', event.time);
        if (event.owner.id === "salmon" && event.owner.bot) { event.owner.bot.modelAttackTime = 0; event.owner.bot.modelUltimateMotion = IS_BETA8_TEST; }
        const from = event.owner.bot?.mesh.position ?? (event.owner === beta6PlayerActor ? player.position : null);
        const to = event.owner.id === "crystal" ? new THREE.Vector3(event.owner.x, groundHeightAt(event.owner.x,event.owner.z)+1, event.owner.z) : event.target?.bot?.mesh.position ?? player.position;
        if (from) createGoldRushAttackEffect(from, to, CHARACTERS.find(c => c.id === event.owner.id)?.color ?? 0xffffff);
        if (event.type === "ultimate") canvas.dataset[event.owner === beta6PlayerActor ? "lastBeta6PlayerUltimate" : "lastBeta6BotUltimate"] = event.owner.id;
      }
      if (event.type === "gadgetStunShot") {
        const y = groundHeightAt(event.from.x, event.from.z) + 1;
        createGoldRushAttackEffect(new THREE.Vector3(event.from.x, y, event.from.z), new THREE.Vector3(event.to.x, y, event.to.z), 0xffd43b);
      }
      if (event.type === "gadget") {
        const position = beta6ActorPosition(event.owner);
        // Cyan 압력 배출 · Lavender 향수 역풍: the ring shows how far the push reaches.
        if (position) createGroundPulse(event.kind === "radialPush" ? event.owner.g?.radius ?? 1.2 : 1.2, 0x38d9c8, position);
        cueCloverOlive(event.owner, "Gadget");
        canvas.dataset.lastGadget = `${event.owner === beta6PlayerActor ? "player" : "bot"}:${event.owner.id}:${event.kind}`;
      }
      if (event.type === "oilThrow") cloverOliveVisuals.throwOil(event);
      if (event.type === "gadgetStab") { beigeCreamVisuals.stab(event); (event.owner.bot ?? (event.owner === beta6PlayerActor ? activeCharacterMotion : null))?.skinMotion?.cue("Gadget"); }
      if(event.type==='bottleImpact'||event.type==='shadowTeleport') {
        const p=event.type==='shadowTeleport'?event.owner:event;
        createGroundPulse(event.radius??1.2,event.type==='shadowTeleport'?0x555566:event.owner.id==='cream'?0xfff0b0:0xdaffff,new THREE.Vector3(p.x,groundHeightAt(p.x,p.z)+.05,p.z));
      }
      if (event.type === "transform") {
        const splitOwner = event.owner === beta6PlayerActor ? goldRushState : event.owner.bot;
        if (event.owner.split && splitOwner) beta6SplitHealth(splitOwner, event.owner, event.owner.bot?.mesh, event.hp);
        const position = beta6ActorPosition(event.owner);
        if (position) createGroundPulse(1.8, betaTransformUi().effectColor, position);
        if (event.owner === beta6PlayerActor) showToast(`변신! ${event.owner.t.name}`);
        canvas.dataset.lastTransform = `${event.owner === beta6PlayerActor ? "player" : "bot"}:${event.owner.id}`;
      }
      if (event.type === "splitBreak") {
        const position = beta6ActorPosition(event.target);
        if (position) { createGroundPulse(1.6, 0xff4b45, position); if (!event.target.split?.solo) createGroundPulse(2.4, 0xffc52e, position); }
        if (event.target === beta6PlayerActor) showToast(event.target.split?.solo ? "적군 측 체력 소진! 이제 아군 측 체력이 깎입니다" : "적군 측 체력 소진! 적의 공격에 무적입니다");
        canvas.dataset.lastSplitBreak = event.target === beta6PlayerActor ? "player" : `bot-${event.target.bot?.id}`;
      }
      if (event.type === "angelExecute") {
        const position = beta6ActorPosition(event.target);
        if (position) { createHitImpact(position, 0xffe680); createGroundPulse(1.4, 0xfff2a8, position); }
        canvas.dataset.lastAngelExecute = event.target.id;
      }
      if (event.type === "analysisExecute") {
        const position = beta6ActorPosition(event.target);
        if (position) {
          createHitImpact(position);
          createGroundPulse(1.6, 0x9ef2ff, position);
        }
        canvas.dataset.lastCrystalAnalysis = event.owner === beta6PlayerActor ? "player" : "bot";
      }
      if (event.type === "purpleLeap") {
        const position = new THREE.Vector3(event.position.x, groundHeightAt(event.position.x, event.position.z), event.position.z);
        createGroundPulse(BETA_CHARACTERS.purple.ultimate.projectileCount ? 0.55 : BETA_CHARACTERS.purple.ultimate.radius, 0xb13cff, position);
        canvas.dataset.lastPurpleLeap = event.phase;
      }
      if (event.type === "circuit") {
        const from = new THREE.Vector3(event.from.x, groundHeightAt(event.from.x, event.from.z) + 0.56, event.from.z);
        const to = new THREE.Vector3(event.to.x, groundHeightAt(event.to.x, event.to.z) + 0.56, event.to.z);
        const line = createYellowCircuitWireMesh(from, to, true);
        line.material.transparent = true;
        scene.add(line);
        const duration = BETA_CHARACTERS.yellow.ultimate.circuitDuration;
        goldRushAttackEffects.push({ line, life: duration, maxLife: duration });
      }
}

// 팀전(젬 그랩)에서만 편을 가른다. 나머지 모드는 예전처럼 전원 적이다.
// Team modes put the player on team a; without it the combat engine treats every bot, ally or not, as an enemy.
function beta6PlayerTeam() {
  return ["soccer", "gemGrab", "chopWood", "knockout"].includes(goldRushState.mode) ? "a" : null;
}

// var, not let: the lobby controls can create the button before this line runs.
var betaTransform;
function betaTransformUi() {
  return betaTransform ??= createBetaTransform({ THREE, scene, document, anchor: ultimateButton, activate: activateBeta6Transform });
}
// Lobby / practice transform: no gauge outside a bot match, so it is always ready to try.
// A stand-in actor drives the same transform model, aura and button as in matches.
const lobbyTransformActor = { key: "lobby-transform", id: null, hp: 1, vx: 0, vz: 0, t: null, transformUntil: 0, transformCharge: 1, charge: 1, u: { chargeRequired: 1 } };
let lobbyTransformLast = null;
function lobbyTransformAvailable() {
  return !beta6Combat && !goldRushState.active && !!TRANSFORMS[betaState.selectedCharacter];
}
function lobbyTransformed(id = betaState.selectedCharacter) {
  return lobbyTransformAvailable() && lobbyTransformActor.id === id && clock.elapsedTime < lobbyTransformActor.transformUntil;
}
function activateLobbyTransform() {
  const id = betaState.selectedCharacter, t = TRANSFORMS[id];
  if (!lobbyTransformAvailable() || goldRushState.dead || modelLoading.blocking || lobbyTransformed(id)) return;
  transformModels.preload(id);
  Object.assign(lobbyTransformActor, { id, t, transformUntil: clock.elapsedTime + t.duration });
  createGroundPulse(1.8, betaTransformUi().effectColor, player.position);
  showToast(`변신! ${t.name}`);
  canvas.dataset.lastTransform = `lobby:${id}`;
}
function updateLobbyTransform(dt) {
  if (beta6Combat) { lobbyTransformLast = null; return; }
  const id = betaState.selectedCharacter, t = lobbyTransformAvailable() ? TRANSFORMS[id] : null;
  if (lobbyTransformActor.id !== id || !t) lobbyTransformActor.transformUntil = 0;
  if (t) transformModels.preload(id);
  const last = lobbyTransformLast ?? player.position;
  lobbyTransformActor.vx = (player.position.x - last.x) / Math.max(dt, 1e-3);
  lobbyTransformActor.vz = (player.position.z - last.z) / Math.max(dt, 1e-3);
  lobbyTransformLast = { x: player.position.x, z: player.position.z };
  Object.assign(lobbyTransformActor, { id, t, hp: player.visible && !goldRushState.dead ? 1 : 0 });
  // Training ground: the practice actor carries the gadget power-up, so its head mark shows over the player too.
  const practiceActor = enginePractice?.actor;
  Object.assign(lobbyTransformActor, { empoweredAttack: practiceActor?.empoweredAttack ?? null, luckBoost: practiceActor?.luckBoost ?? null, counterGuardArmed: !!practiceActor?.counterGuardArmed });
  // Practice targets carrying an angel mark show the halo.
  const marked = testTargets.filter(target => target.visible && (target.userData.angelMarkUntil ?? 0) > clock.elapsedTime)
    .map(target => ({ key: target.uuid, hp: 1, t: null, angelMarkUntil: target.userData.angelMarkUntil, mesh: target }));
  const world = { time: clock.elapsedTime, actors: [lobbyTransformActor, ...marked] };
  transformModels.update(world, dt, actor => actor === lobbyTransformActor ? { root: player, base: [activeCharacterModel, body, visor, crown, skinAccessory] } : null);
  betaTransformUi().updateWorld(world, actor => actor === lobbyTransformActor ? player.position : actor.mesh.position, () => true);
  betaTransformUi().updateButton(t ? lobbyTransformActor : null, clock.elapsedTime, id);
}
// Transform health on the page side: the page owns fighters' health, so the +20% health
// (with a matching max) is added here while transformed and removed when it ends.
// A split Crimson: the page follows the engine's halves. `health` is the total right after the split.
function beta6SplitHealth(owner, actor, mesh, health = actor?.hp) {
  const split = (!owner.dead && actor?.split) || null;
  const bar = owner === goldRushState ? playerGoldRushHealthBar : owner.healthBar;
  if (split) {
    if (!owner.splitBaseMax) { owner.splitBaseMax = owner.maxHealth; owner.health = health; }
    owner.maxHealth = actor.d.maxHealth;
  } else if (owner.splitBaseMax) {
    owner.maxHealth = owner.splitBaseMax; owner.health = Math.min(owner.health, owner.maxHealth); owner.splitBaseMax = 0;
  } else return;
  if (bar) { bar.userData.split = split; updateGoldRushHealthBar(bar, owner.health, owner.maxHealth); }
  if (mesh) { mesh.userData.maxHealth = owner.maxHealth; mesh.userData.health = owner.health; }
}
function beta6TransformHealth(owner, actor, mesh) {
  if (!owner) return;
  beta6SplitHealth(owner, actor, mesh);
  const on = !!actor?.t && !actor.t.splitShare && !!beta6Combat && beta6Combat.time < actor.transformUntil && !owner.dead;
  if (on && !owner.transformBaseMax) {
    owner.transformBaseMax = owner.maxHealth;
    owner.maxHealth = owner.transformBaseMax * (1 + TRANSFORM_STATS.healthBonus);
    owner.health += owner.transformBaseMax * TRANSFORM_STATS.healthBonus;
  } else if (!on && owner.transformBaseMax) {
    owner.maxHealth = owner.transformBaseMax;
    owner.health = Math.min(owner.health, owner.maxHealth);
    owner.transformBaseMax = 0;
  } else return;
  if (mesh) { mesh.userData.maxHealth = owner.maxHealth; mesh.userData.health = owner.health; }
  if (owner === goldRushState) updateGoldRushHealthBar(playerGoldRushHealthBar, goldRushState.health, goldRushState.maxHealth);
}
// Gadget button (official season only: the engine gives gadgets when options.gadgets is on).
var betaGadget;
function betaGadgetUi() {
  return betaGadget ??= createGadgetUi({ document, anchor: betaTransformUi().button, activate: activateBeta6Gadget });
}
function activateBeta6Gadget() {
  const world = beta6Combat || enginePractice?.world, actor = beta6Combat ? beta6PlayerActor : enginePractice?.actor;
  if (!world || !actor || goldRushState.dead || isKnockoutFrozen() || modelLoading.blocking) return;
  actor.x = player.position.x; actor.z = player.position.z;
  if (!world.gadget(actor, { angle: Math.PI / 2 - player.rotation.y })) return;
  if (rankedGuest()) rankedSession.localAction({ kind: "gadget", angle: Math.PI / 2 - player.rotation.y });
  player.position.x = actor.x; player.position.z = actor.z;
  for (const event of beta6PendingEvents.splice(0)) { if (beta6Combat !== world) break; processBeta6CombatEvent(event); }
  betaGadgetUi().updateButton(actor, world.time);
}
function activateBeta6Transform() {
  const world = beta6Combat, actor = beta6PlayerActor;
  if (!world || !actor) return activateLobbyTransform();
  if (goldRushState.dead || isKnockoutFrozen() || modelLoading.blocking) return;
  actor.x = player.position.x; actor.z = player.position.z;
  if (!world.transform(actor)) return;
  if (rankedGuest()) rankedSession.localAction({ kind: "transform" });
  for (const event of beta6PendingEvents.splice(0)) { if (beta6Combat !== world) break; processBeta6CombatEvent(event); }
  betaTransformUi().updateButton(actor, world.time, actor.id);
}

// Hacienda (test page): 영역 확장 belongs to the engine fighter; only their own player sees farther.
function haciendaExpanded() {
  if (betaState.selectedCharacter !== "hacienda") return false;
  const world = beta6Combat ?? enginePractice?.world, actor = beta6Combat ? beta6PlayerActor : enginePractice?.actor;
  return actor?.id === "hacienda" && !goldRushState.dead && world.time < (actor.expandUntil ?? 0);
}

// How many hexagons the next attack lays: 영역 확장, then 농장 울타리.
function haciendaCells(definition) {
  if (haciendaExpanded()) return definition.ultimate.cells;
  const actor = beta6Combat ? beta6PlayerActor : enginePractice?.actor;
  return actor?.id === "hacienda" && actor.empoweredAttack === "fence" ? actor.g.cells : 1;
}

// Tan: his current gun lives on the engine fighter.
// Clover: the luck count shows where Tan's gun name does.
function cloverActor() {
  if (betaState.selectedCharacter !== "clover") return null;
  const actor = beta6Combat ? beta6PlayerActor : enginePractice?.actor;
  return actor?.id === "clover" ? actor : null;
}
let luckHud = null;
function syncLuckHud() {
  const actor = cloverActor();
  if (!actor) { luckHud = null; return; }
  const text = `행운 지수 ${actor.luck ?? 0} / ${actor.d.luckMax}`;
  if (luckHud !== text || attackComboState.textContent === actor.d.basicAttack.name) attackComboState.textContent = luckHud = text;
}
function tanActor() {
  if (betaState.selectedCharacter !== "tan") return null;
  const actor = beta6Combat ? beta6PlayerActor : enginePractice?.actor;
  return actor?.id === "tan" ? actor : null;
}

function cueTanMotion(event) {
  if (event.type !== "gunChange" && (event.type !== "attack" || event.kind !== "tan")) return;
  const actor = event.owner;
  const gun = actor.bot ? actor.bot.heldGun : activeCharacterMotion?.heldGun;
  if (event.type === "gunChange") gun?.changeGun(actor, event.overdrive);
  // Handle attacks before the engine consumes 시험 사격.
  else gun?.fire(actor);
}
// A fallen Tan comes back one gun lower; a surviving one keeps his gun for the next Knockout round.
const tanStageAfter = (actor, fallen) => actor?.id === "tan" ? { gunStage: Math.max(0, actor.gunStage - (fallen ? 1 : 0)) } : {};
const carriedGun = gauges => gauges?.gunStage === undefined ? {} : { gunStage: gauges.gunStage };
let tanHudStage = null;
function syncTanHud() {
  const actor = tanActor();
  if (!actor) { tanHudStage = null; return; }
  Object.assign(goldRushState, { ammo: actor.ammo, maxAmmo: actor.d.maxAmmo, reloadTimer: actor.reload, reloadDuration: actor.d.reloadDuration });
  if (tanHudStage === actor.d.gunName) return; // also changes while 시험 사격 lends him the next gun
  tanHudStage = actor.d.gunName;
  renderGoldRushAmmoFan(goldRushState.maxAmmo);
  updateAttackAimIndicator();
  attackComboState.textContent = `${actor.d.gunName === TAN_GUNS[actor.gunStage].name ? `${actor.gunStage + 1}단계` : '시험 사격'} · ${actor.d.gunName}`;
}
function drawTanEvent(event) {
  createGroundPulse(1.4, event.overdrive ? 0xff6a2a : 0xffd27a, new THREE.Vector3(event.owner.x, groundHeightAt(event.owner.x, event.owner.z) + .05, event.owner.z));
  if (event.owner === tanActor()) showToast(event.overdrive ? "미니건 과열 · 5초 동안 게이지가 줄지 않습니다." : `${event.stage + 1}단계 · ${event.owner.d.gunName}`);
}
// The minigun fires for as long as the attack is held (mouse, touch or the attack button) and stops on release.
const tanTrigger = { held: false, fired: false, button: false };
function pressTanTrigger(button = false) { Object.assign(tanTrigger, { held: !!tanActor()?.d.stream, fired: false, button }); }
// True when the release belongs to a burst that already fired, so it must not count as another attack.
function releaseTanTrigger() { const used = tanTrigger.held && tanTrigger.fired; tanTrigger.held = false; return used; }
function updateTanTrigger() {
  if (!tanTrigger.held) return;
  const actor = tanActor();
  if (!actor?.d.stream || !modal.classList.contains("hidden")) { tanTrigger.held = false; return; }
  if (goldRushState.mode === "soccer" && goldRushState.active && soccerState.holder?.type === "player") return;
  if (actor.ammo < 1 && actor.empoweredAttack !== 'testFire') return; // 시험 사격 needs no gauge
  const count = actor.attackCount;
  performCharacterAttack({ manualAim: !tanTrigger.button && (holdAiming || manualAimActive) });
  if (actor.attackCount > count) tanTrigger.fired = true;
}
addEventListener("blur", releaseTanTrigger);

// Knockout keeps the ultimate charge and the transform gauge from round to round.
// 1-3부터 가젯의 남은 대기시간도 이어진다(사용자 2027-01-01). 새 전투는 시간이 0에서 시작하므로 남은 초를 그대로 넘긴다.
function beta6TransformGauges() {
  const gauges = actor => ({ charge: actor?.charge ?? 0, transformCharge: actor?.transformCharge ?? 0, luck: actor?.luck ?? 0, gadgetReadyAt: OFFICIAL_1_3_BALANCE_ACTIVE ? Math.max(0, (actor?.gadgetReadyAt ?? 0) - beta6Combat.time) : 0, ...tanStageAfter(actor, !(actor?.hp > 0)) });
  return beta6Combat ? new Map([[null, gauges(beta6PlayerActor)], ...goldRushBots.map(bot => [bot, gauges(bot.combatActor)])]) : null;
}

// 시안·블루 봇은 스스로 배운 두뇌(2단계)가 궁극기를 쓸 때를 정한다. 움직임과 공격은 보통 봇 그대로다. 정식 테스트판에서 먼저 확인.
// 두뇌를 아직 내려받지 못했으면 보통 봇의 규칙을 쓴다.
let ultimateBrains = null;
function botUltimateJudge(freeForAll) {
  if (!IS_OFFICIAL_TEST || aiDuel) return undefined;
  if (!ultimateBrains) import("./config/learned-brains.js?v=4").then(m => { ultimateBrains = m.LEARNED_BRAINS; }).catch(() => {});
  let judge = null, layout = null, land = null;
  return (actor, target) => {
    if (!ultimateBrains) return undefined;
    judge ??= createUltimateJudge(Object.fromEntries(learnedUltimateIds(freeForAll).map(id => [id, ultimateBrains[`${id}-2`].w])), { land: () => {
      if (layout !== activeEventLayout) { layout = activeEventLayout; land = layout ? duelTerrain(layout) : null; }
      return land;
    } });
    return judge(beta6Combat, actor, target);
  };
}

function startBeta6BotCombat(carried = null) {
  if (IS_BETA8_TEST) {
    transformModels.preload(betaState.selectedCharacter);
    for (const bot of goldRushBots) transformModels.preload(bot.characterId);
  }
  beta6Combat = createBeta6Combat(BETA_CHARACTERS, {
    allowRevives: goldRushState.mode !== "knockout" || knockoutRevives(),
    breakWallsAt: MAROON_AVAILABLE ? matchBreakWallsAt : undefined,
    transforms: !aiDuel, // 배운 봇은 변신과 가젯을 모르므로 둘 다 쓰지 않는다
    gadgets: IS_OFFICIAL_SEASON && !aiDuel,
    seed: Math.floor(Math.random() * 0x7fffffff),
    bounds: combatArenaBound(),
    walkable: (x, z) => groundHeightAt(x, z) > -5 && !(activeEventLayout?.lakes.some(rect => insideMapRect(x, z, rect, 1))),
    freeForAll: ["goldRush", "showdown"].includes(goldRushState.mode),
    learnedUltimate: botUltimateJudge(["goldRush", "showdown"].includes(goldRushState.mode)),
    retreatsAtLowHealth: ["chopWood", "soccer"].includes(goldRushState.mode) ? () => false : undefined,
    fleesAroundWalls: () => IS_OFFICIAL_TEST, // 도망칠 때 벽과 구석을 피한다. 정식 테스트판에서 먼저 확인
    hidesAtLowHealth: () => goldRushState.mode !== "goldRush", // 벽 뒤나 풀숲에 숨는다. 골드 러쉬는 숨는 동안 금을 못 모아 불리하다
    // 사커 킥에서는 변신한 크림슨 앞에서도 공과 골문을 지키고, 노리는 상대만 바꾼다.
    standsGround: () => goldRushState.mode === "soccer",
    destination(actor, target) {
      // Soccer Kick: each bot heads for its role spot (ball, support, defence) set by soccerBotRoles();
      // it turns to fight only when an enemy is within 4 tiles, and the ball holder keeps driving to the goal.
      if (goldRushState.mode === "soccer") {
        const spot = actor.bot?.soccerSpot;
        if (!spot) return navigateEventMap(activeEventLayout, actor, target);
        const holding = soccerState.holder?.type === "bot" && soccerState.holder.bot === actor.bot;
        if (!holding && Math.hypot(actor.x - target.x, actor.z - target.z) < 4) return target;
        return navigateEventMap(activeEventLayout, actor, spot);
      }
      if (goldRushState.mode === "chopWood") {
        const tree = chopWoodTrees[actor.team === "a" ? "b" : "a"];
        return navigateEventMap(activeEventLayout,actor,tree);
      }
      // 젬 그랩에서는 적이 바싹 붙었을 때만 싸우고, 그 밖에는 젬을 주우러 간다.
      if (goldRushState.mode === "gemGrab") {
        // 팀이 10개를 채웠으면 자기 진영으로 물러나 버티고, 아니면 젬을 주우러 간다.
        const goal = gemObjective(actor);
        if (gemTeamGems(actor.team) >= GEM_TARGET_COUNT && gemTeamGems(actor.team) > gemTeamGems(actor.team === "a" ? "b" : "a")) return navigateEventMap(activeEventLayout,actor,goal);
        if (Math.hypot(actor.x - target.x, actor.z - target.z) < 6) return target;
        return navigateEventMap(activeEventLayout,actor,goal);
      }
      if (!["goldRush", "gemGrab"].includes(goldRushState.mode) || Math.hypot(actor.x - target.x, actor.z - target.z) < 18) return navigateEventMap(activeEventLayout,actor,target);
      const pickup = goldPickups.slice().sort((a, b) => Math.hypot(a.mesh.position.x - actor.x, a.mesh.position.z - actor.z) - Math.hypot(b.mesh.position.x - actor.x, b.mesh.position.z - actor.z))[0];
      return navigateEventMap(activeEventLayout,actor,{ x: pickup?.mesh.position.x ?? goldMine.position.x, z: pickup?.mesh.position.z ?? goldMine.position.z });
    },
    sightBlocked(x, z, radius) {
      if(activeEventLayout && mapSightBlocked(activeEventLayout,x,z,radius))return true;
      const floor = groundHeightAt(x, z);
      return (goldRushState.mode === "chopWood" && (Math.abs(x) > 15-radius || Math.abs(z) > 30-radius)) || floor < -5 || getArenaSolids().some(s => s.top > floor + .5 && Math.abs(x - s.x) < s.halfW + radius && Math.abs(z - s.z) < s.halfD + radius);
    },
    blocked(x, z, radius) {
      if(activeEventLayout && mapBlocked(activeEventLayout,x,z,radius))return true;
      const geometry = getArenaSolids();
      const floor = groundHeightAt(x, z);
      return (goldRushState.mode === "chopWood" && (Math.abs(x) > 15-radius || Math.abs(z) > 30-radius)) || floor < -5 || geometry.some(s => s.top > floor + .5 && Math.abs(x - s.x) < s.halfW + radius && Math.abs(z - s.z) < s.halfD + radius);
    },
    bushAt: (x,z)=>activeEventLayout?.bushes.some(r=>insideMapRect(x,z,r)) ?? false,
    onEvent(event) {
      cueTanMotion(event);
      beta6PendingEvents.push(event);
    }
  });
  beta6PlayerActor = beta6Combat.add(betaState.selectedCharacter, { automatic: false, team: beta6PlayerTeam(), x: player.position.x, z: player.position.z, charge: carried?.get(null)?.charge ?? 0, transformCharge: carried?.get(null)?.transformCharge ?? 0, luck: carried?.get(null)?.luck ?? 0, gadgetReadyAt: carried?.get(null)?.gadgetReadyAt ?? 0, ...carriedGun(carried?.get(null)), ...officialActorData(true) });
  for (const bot of goldRushBots) bot.combatActor = beta6Combat.add(bot.characterId, { x: bot.mesh.position.x, z: bot.mesh.position.z, team: bot.team, bot, charge: carried?.get(bot)?.charge ?? 0, transformCharge: carried?.get(bot)?.transformCharge ?? 0, luck: carried?.get(bot)?.luck ?? 0, gadgetReadyAt: carried?.get(bot)?.gadgetReadyAt ?? 0, ...carriedGun(carried?.get(bot)), ...officialActorData(false, bot.characterId), automatic: rankedBotAutomatic(bot) });
  if (aiDuel) { const rival = goldRushBots[0].combatActor; rival.automatic = false; rival.d = { ...rival.d, maxHealth: rival.d.maxHealth * aiDuel.health }; rival.hp = goldRushBots[0].health; aiDuelPilot = createLearnedPilot(aiDuel.brain, { halfX: TEAM_ARENA.halfWidth - 1, halfZ: TEAM_ARENA.halfDepth - 1, land: () => activeEventLayout ? duelTerrain(activeEventLayout) : null }); }
  betaTransformUi().updateButton(beta6PlayerActor, beta6Combat.time, beta6PlayerActor.id);
  betaGadgetUi().updateButton(beta6PlayerActor, beta6Combat.time);
}

// 전투 투사체도 로비와 같은 모양으로 그린다. 모르는 종류는 기본 구슬을 쓴다.
function createBeta6ProjectileMesh(projectile, color) {
  if (projectile.kind === 'gadgetCoin') {
    const coin = new THREE.Mesh(new THREE.CylinderGeometry(.18, .18, .05, 12), new THREE.MeshStandardMaterial({ color: 0xffd54a, metalness: .7, roughness: .3 }));
    coin.rotation.x = Math.PI / 2; coin.userData.beta6Spin = true; return coin;
  }
  if (projectile.kind==='whiteBottle') return createWhiteBottle(projectile.ultimate);
  const cloverOliveShot = cloverOliveProjectile(projectile);
  if (cloverOliveShot) { cloverOliveShot.userData.beta6Spin = true; return cloverOliveShot; }
  const beigeCreamShot = beigeCreamProjectile(projectile);
  if (beigeCreamShot) { beigeCreamShot.userData[projectile.kind === "creamBottle" ? "beta6Spin" : "beta6Oriented"] = true; return beigeCreamShot; }
  if (projectile.kind === 'tanBullet') { const bullet = projectile.owner === beta6PlayerActor && playerSkinLook() === 'tools' ? createFactoryBullet(tanGunStage(projectile.gun)) : createTanBullet(projectile.gun); bullet.userData.beta6Oriented = true; return bullet; }
  if (projectile.kind === 'gear') { const gear = createBrownGear(projectile.radius); gear.userData.beta6Spin = true; return gear; }
  const kind = projectile.kind;
  const ownerId = projectile.owner?.id;
  const orient = (mesh) => { mesh.userData.beta6Oriented = true; return mesh; };
  if (kind === "yellowDevice") return createYellowCircuitDeviceMesh();
  if (kind === "boomerang") {
    const mesh = createGreenBoomerangMesh();
    mesh.userData.beta6Spin = true;
    return mesh;
  }
  if (kind === "electric") return orient(createYellowBoltMesh());
  if (kind === "needle") return orient(createPurpleNeedleMesh());
  if (kind === "purpleThorn") return orient(createPurpleThornMesh());
  if (kind === "vial") return createPurpleVialMesh();
  if (kind === "mint") return orient(createMintIceCreamMesh());
  if (kind === "heaven") return betaTransformUi().heavenMesh();
  if (kind === "orangePeel") {
    const mesh = new THREE.Mesh(
      new THREE.TorusGeometry(0.24, 0.075, 6, 14, Math.PI * 1.35),
      new THREE.MeshStandardMaterial({ color: 0xff9b32, emissive: 0x8a2d00, emissiveIntensity: 0.34, roughness: 0.56 }),
    );
    mesh.rotation.x = Math.PI / 2;
    mesh.userData.beta6Spin = true;
    return mesh;
  }
  if (["enhanced", "cc", "plague", "blank"].includes(kind)) return createChartreuseRoundMesh(kind);
  if (kind === "bullet") return orient(ownerId === "cyan" ? createCyanPillMesh() : createBlueMarbleMesh());
  if (kind === "crystal") return createCrystalProjectileMesh(projectile.stage);
  if (kind === "gold") {
    const mesh = createGoldProjectileMesh(projectile.stage);
    if (projectile.stage === 3) mesh.rotation.y = Math.PI / 2 - (projectile.yaw ?? 0);
    return mesh;
  }
  if (kind === "bomb") return createOrangeFruitMesh();
  if (kind === "juice") return new THREE.Mesh(new THREE.SphereGeometry(.14, 6, 6), new THREE.MeshBasicMaterial({ color: 0xffcc44, transparent: true, opacity: .92 }));
  if (kind === "ivory") return createIvoryScoopMesh();
  return new THREE.Mesh(
    new THREE.SphereGeometry(Math.max(0.12, projectile.radius ?? 0.2), 8, 6),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.9, depthWrite: false }),
  );
}

// 경기에서는 전투 모듈이 속박을 관리하므로, 붙잡힌 액터를 보고 연출만 붙인다.
const beta6AnalysisVisuals = new Map();
let crystalTelegraphEffects=null;
function updateCrystalTelegraphEffects(){
 if(!IS_BETA8_TEST)return;
 const entries=[];
 if(beta6Combat)for(const a of beta6Combat.actors){const t=a.ultimateTelegraph;if(a.hp<=0||!a.ultimatePreparing||!t)continue;const target=beta6Combat.actors.find(b=>b.key===t.targetKey);entries.push({key:a.key,origin:{x:t.x,y:groundHeightAt(t.x,t.z)+.08,z:t.z},yaw:t.yaw,length:t.range,width:t.width,remaining:t.endsAt-beta6Combat.time,target:target&&{x:target.x,y:groundHeightAt(target.x,target.z),z:target.z}});}
 const t=betaPracticeUltimatePending?.telegraph;if(t&&!goldRushState.dead)entries.push({key:'practice',origin:{x:t.x,y:groundHeightAt(t.x,t.z)+.08,z:t.z},yaw:t.yaw,length:t.range,width:t.width,remaining:t.endsAt-clock.elapsedTime});
 if(entries.length||crystalTelegraphEffects){crystalTelegraphEffects??=createCrystalTelegraphEffects({THREE,scene,document});crystalTelegraphEffects.update(entries);}
}


function beta6ActorPosition(actor) {
  if (actor === beta6PlayerActor) return player.position;
  return actor.bot?.mesh.position ?? null;
}

function disposeBeta6AnalysisVisual(visual) {
  for (const object of [visual.mark, visual.finisher]) {
    if (!object) continue;
    scene.remove(object);
    object.traverse((part) => {
      part.geometry?.dispose();
      part.material?.map?.dispose();
      part.material?.dispose();
    });
  }
}

function clearBeta6AnalysisVisuals() {
  crystalTelegraphEffects?.clear();
  for (const visual of beta6AnalysisVisuals.values()) disposeBeta6AnalysisVisual(visual);
  beta6AnalysisVisuals.clear();
}

function updateBeta6AnalysisVisuals(world, dt) {
  const duration = BETA_CHARACTERS.crystal.ultimate.analysisDuration;
  const bound = new Set();
  for (const actor of world.actors) {
    if (!actor.analysisOwner || actor.hp <= 0) continue;
    const position = beta6ActorPosition(actor);
    if (!position) continue;
    bound.add(actor.key);
    let visual = beta6AnalysisVisuals.get(actor.key);
    if (!visual) {
      visual = { mark: createCrystalAnalysisMark(), finisher: null };
      beta6AnalysisVisuals.set(actor.key, visual);
    }
    const remaining = Math.max(0, (actor.analysisExpires ?? 0) - world.time);
    const urgency = 1 - THREE.MathUtils.clamp(remaining / duration, 0, 1);
    const head = position.y + 2.5;
    visual.mark.position.set(position.x, head + 0.35, position.z);
    updateCrystalAnalysisMark(visual.mark, urgency, dt);
    if (remaining <= 1) {
      visual.finisher ??= createCrystalFinisherMesh();
      const progress = THREE.MathUtils.clamp(1 - remaining, 0, 1);
      visual.finisher.position.set(position.x, head + crystalFinisherRise(progress) * 4.5, position.z);
      visual.finisher.rotation.y += dt * 6;
      visual.finisher.rotation.x = progress * 2.2;
    }
  }
  for (const [key, visual] of beta6AnalysisVisuals) {
    if (bound.has(key)) continue;
    disposeBeta6AnalysisVisual(visual);
    beta6AnalysisVisuals.delete(key);
  }
}

function updateBeta6BotCombat(dt) {
  if (!beta6Combat || !beta6PlayerActor) return;
  const world = beta6Combat;
  // Hits landed between frames (player attacks) must reach the page before its totals are copied back,
  // or a split Crimson's two halves would be mixed up.
  if (beta6PendingEvents.length && world.actors.some(actor => actor.split)) {
    for (const event of beta6PendingEvents.splice(0)) { if (beta6Combat !== world) return; processBeta6CombatEvent(event); }
    if (!beta6PlayerActor) return;
  }
  if (beta6PlayerActor.hp <= 0 && !goldRushState.dead && goldRushState.health > 0) {
    // Every character keeps its ultimate charge through death and respawn; Clover keeps her luck too.
    const { charge, transformCharge, luck = 0 } = beta6PlayerActor, gun = tanStageAfter(beta6PlayerActor, true);
    world.remove(beta6PlayerActor);
    beta6PlayerActor = world.add(betaState.selectedCharacter, { automatic: false, team: beta6PlayerTeam(), x: player.position.x, z: player.position.z, charge, transformCharge, luck, ...gun, ...officialActorData(true) });
  }
  const hero = beta6PlayerActor;
  const deadline = nativeTime => world.time + Math.max(0, (nativeTime || 0) - clock.elapsedTime);
  hero.hp = goldRushState.dead ? 0 : goldRushState.health;
  if (world.salmon.moveBlocked(hero, player.position.x, player.position.z) || world.time < (hero.rootUntil ?? 0)) {
    player.position.x = hero.x; player.position.z = hero.z;
  }
  hero.vx = (player.position.x - hero.x) / Math.max(dt, 1 / 120);
  hero.vz = (player.position.z - hero.z) / Math.max(dt, 1 / 120);
  hero.x = player.position.x; hero.z = player.position.z;
  hero.invulnerableUntil = deadline(goldRushState.invulnerableUntil);
  if (rankedMatch) rankedPlaceFighters(dt);
  for (const bot of goldRushBots) {
    let actor = bot.combatActor;
    if (bot.dead && !["showdown", "knockout"].includes(goldRushState.mode) && clock.elapsedTime >= bot.respawnAt) {
      const { charge, transformCharge, luck = 0 } = actor, gun = tanStageAfter(actor, true);
      world.remove(actor);
      actor = bot.combatActor = world.add(bot.characterId, { bot, team: bot.team, x: bot.spawn.x, z: bot.spawn.z, charge, transformCharge, luck, ...gun, ...officialActorData(false, bot.characterId), automatic: rankedBotAutomatic(bot) });
      if (rankedHost() && bot.netSeat != null) { bot.netLife++; rankedInputs.delete(bot.netSeat); }
      bot.dead = false; bot.health = bot.maxHealth; bot.mesh.position.copy(bot.spawn); bot.mesh.visible = true;
      bot.mesh.userData.health = bot.health; grantBetaRespawnProtection(bot, bot.mesh);
      Object.assign(bot.mesh.userData, { mintIce: 0, mintFrozenUntil: 0, slowUntil: 0, poisonUntil: 0, inMalfunctionZone: false });
    }
    actor.hp = bot.dead ? 0 : bot.health;
    actor.x = bot.mesh.position.x; actor.z = bot.mesh.position.z;
    actor.invulnerableUntil = deadline(bot.invulnerableUntil);
    actor.frozenUntil = Math.max(actor.frozenUntil, deadline(bot.mesh.userData.mintFrozenUntil));
    if (bot.mesh.userData.slowUntil > clock.elapsedTime) { actor.slowUntil = Math.max(actor.slowUntil, deadline(bot.mesh.userData.slowUntil)); actor.slow = 1 - (bot.mesh.userData.slowMultiplier ?? 1); }
    if (bot.mesh.userData.inMalfunctionZone) {
      const until = world.time + dt + .02;
      if (BETA_CHARACTERS.gold.ultimate.malfunction) { actor.malfunctionUntil = Math.max(actor.malfunctionUntil ?? 0, until); actor.slowUntil = Math.max(actor.slowUntil, until); actor.slow = .5; }
      else actor.lockUntil = Math.max(actor.lockUntil, until);
    }
  }
  const wasSalmonAirborne = Boolean(hero.salmonAirborne), wasGadgetHopping = Boolean(hero.gadgetHop), wasFlying = Boolean(hero.flight);
  if (aiDuel && knockoutMatch?.phase === "fighting") {
    const age = clock.elapsedTime - knockoutMatch.startedAt;
    aiDuelPilot.step(world, goldRushBots[0].combatActor, hero, dt, { age, goHome: age >= KNOCKOUT_RULES.poisonStarts - 2 });
  }
  world.update(dt);
  for (const event of beta6PendingEvents.splice(0)) {
    if (beta6Combat !== world) break;
    processBeta6CombatEvent(event);
  }
  if (beta6Combat !== world) return;
  // Ranked guest: hits in this copy of the fight only move and slow fighters; health comes from the host.
  if (rankedGuest()) { hero.hp = goldRushState.dead ? 0 : goldRushState.health; for (const bot of goldRushBots) if (bot.combatActor) bot.combatActor.hp = bot.dead ? 0 : bot.health; }
  beta6TransformHealth(goldRushState, hero);
  for (const bot of goldRushBots) beta6TransformHealth(bot, bot.combatActor, bot.mesh);
  salmonBattleVisuals.update(world);
  raspberryVisuals.update(world);
  blackWhiteVisuals.update(world,false,hero);
  brownVisuals.update(world, camera, false, hero);
  haciendaVisuals.update(world, hero);
  beigeCreamVisuals.update(world, false, hero);
  cloverOliveVisuals.update(world, false, hero);
  const wasHeroLeaping = Boolean(hero.leap);
  player.position.x = hero.x; player.position.z = hero.z;
  if (hero.gadgetHop || wasGadgetHopping) player.position.y = groundHeightAt(hero.x, hero.z) + .05 + (hero.gadgetHopHeight || 0);
  if (hero.flight || wasFlying) player.position.y = groundHeightAt(hero.x, hero.z) + .05 + (hero.flightHeight || 0);
  if (hero.salmonAirborne || wasSalmonAirborne) player.position.y = groundHeightAt(hero.x,hero.z)+.05+(hero.salmonHeight || 0);
  const heroLeapProgress = hero.leap ? THREE.MathUtils.clamp((world.time - hero.leap.startedAt) / hero.leap.duration, 0, 1) : 0;
  if (hero.leap) player.position.y = groundHeightAt(hero.x, hero.z) + .05 + Math.sin(heroLeapProgress * Math.PI) * hero.leap.jumpHeight;
  else if (wasHeroLeaping) player.position.y = groundHeightAt(hero.x, hero.z) + .05;
  for (const bot of goldRushBots) {
    const a = bot.combatActor;
    bot.mesh.position.x = a.x; bot.mesh.position.z = a.z;
    const leapProgress = a.leap ? THREE.MathUtils.clamp((world.time - a.leap.startedAt) / a.leap.duration, 0, 1) : 0;
    bot.mesh.position.y = groundHeightAt(a.x, a.z) + .05 + (a.salmonHeight || (a.leap ? Math.sin(leapProgress * Math.PI) * a.leap.jumpHeight : a.flightHeight || a.gadgetHopHeight || 0));
    bot.mesh.rotation.y = Math.PI / 2 - a.angle;
    bot.mesh.visible = !bot.dead && ((a.team && a.team===hero.team) || !world.hidden(a,hero));
    bot.ammo = a.ammo; bot.reloadTimer = a.reload;
    bot.mesh.userData.mintIce = a.ice;
    bot.mesh.userData.mintFrozenUntil = clock.elapsedTime + Math.max(0, a.frozenUntil - world.time);
    updateBetaBotModel(bot, dt, !(a.team && a.team===beta6PlayerActor.team) && world.hidden(a,beta6PlayerActor));
    updateGoldRushHealthBar(bot.healthBar, bot.health, bot.maxHealth);
    updateTargetMintIceIndicator(bot.mesh);
    faceGoldRushHealthBarToCamera(bot.healthBar);
  }
  const visible = new Set();
  updateBeta6AttackVisuals(world);
  updateBeta6StatusVisuals(world);
  betaTransformUi().updateWorld(world, beta6ActorPosition, a => a === hero || (a.team != null && a.team === hero.team) || !world.hidden(a, hero));
  transformModels.update(world, dt, actor => {
    if (actor === hero) return { root: player, base: [activeCharacterModel, body, visor, crown, skinAccessory] };
    const bot = actor.bot;
    if (!bot) return null;
    return { root: bot.mesh, base: bot.model ? [bot.model] : bot.disposableMeshes.filter(mesh => mesh.geometry.type === 'CapsuleGeometry') };
  });
  betaTransformUi().updateButton(hero, world.time, hero.id);
  betaGadgetUi().updateButton(hero, world.time);
  const draw = (key, object, radius, kind) => {
    visible.add(key);
    let mesh = beta6CombatVisuals.get(key);
    if (!mesh) {
      const color = CHARACTERS.find(c => c.id === object.owner.id)?.color ?? 0xffffff;
      if (kind === "projectile") {
        mesh = createBeta6ProjectileMesh(object, color);
      } else {
        if(object.kind==='blueShield')mesh=new THREE.Mesh(new THREE.SphereGeometry(radius,20,14),new THREE.MeshBasicMaterial({color:0x65bfff,transparent:true,opacity:.18,depthWrite:false}));
        else if (["perfumeSpray", "fragrance"].includes(object.kind)) mesh = createLavenderMist(object);
        else if (kind === "wave") mesh = createAzureWaveMesh(object.width, object.ultimate);
        else if (object.kind === "ivory") mesh = createIvoryIceCreamZoneMesh(radius);
        else {
          const geometry = kind === "zone" ? new THREE.CircleGeometry(radius, 32) : new THREE.BoxGeometry(object.width, .5, .25);
          mesh = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: kind === "zone" ? .25 : .9, depthWrite: false, side: THREE.DoubleSide }));
          if (kind === "zone") mesh.rotation.x = -Math.PI / 2;
        }
      }
      scene.add(mesh); beta6CombatVisuals.set(key, mesh);
    }
    const location = object.kind === "lock" ? object.owner : object;
    const lift = object.kind === 'blueShield' ? 1.25 : object.kind === "yellowDevice" ? .02 : kind === "zone" ? .09 : kind === "wave" ? .05 : .8;
    mesh.position.set(location.x, groundHeightAt(location.x, location.z) + lift, location.z);
    if (kind === "projectile" && object.kind !== "yellowDevice") {
      beta6VisualProjectiles.set(key, object);
      const launchLift = object.kind === "vial" ? VIAL_LAUNCH_HEIGHT : object.kind === "ivory" ? 1.35 : object.kind === "crystal" ? 1.1 : 1.25;
      mesh.userData.launchY ??= groundHeightAt(object.origin.x, object.origin.z) + .05 + launchLift;
      mesh.position.y = mesh.userData.launchY;
      if (["ivory", "vial", "whiteBottle", "creamBottle"].includes(object.kind)) {
        const progress = Math.min(1, object.traveled / Math.max(.01, object.reach));
        mesh.userData.landingY ??= groundHeightAt(object.origin.x + Math.cos(object.yaw) * object.reach, object.origin.z + Math.sin(object.yaw) * object.reach) + .35;
        mesh.position.y += Math.sin(progress * Math.PI) * (object.kind === "vial" ? VIAL_ARC_HEIGHT : 4.2) - progress * (mesh.userData.launchY - mesh.userData.landingY);
        mesh.rotation.x += dt * 6;
      }
    }
    if (["perfumeSpray", "fragrance"].includes(object.kind)) updateLavenderMist(mesh, object, world.time);
    if (kind === "zone" && object.kind === "ivory") updateIvoryZoneVisual(mesh, object.until, world.time);
    if (kind === "wave") mesh.rotation.y = Math.PI / 2 - object.yaw;
    // 전투의 각도는 (cos, sin) 기준이라 로비 모양이 쓰는 회전값으로 바꿔 준다
    if (mesh.userData.beta6Oriented) { mesh.rotation.order = "YXZ"; mesh.rotation.y = Math.PI / 2 - (object.yaw ?? 0); }
    if (kind === "projectile" && object.kind !== "yellowDevice") {
      const type = object.kind === "bullet" ? object.owner.id === "cyan" ? "cyanShot" : "marble" : object.kind === "mint" ? "mintIceCream" : object.kind;
      if (object.kind === "gear") mesh.userData.spinner.rotation.y += dt * 18;
      else updateBetaProjectileSpin(mesh, type, dt);
    }
  };
  const drawCircuitWire = (key, from, to) => {
    visible.add(key);
    const start = new THREE.Vector3(from.x, groundHeightAt(from.x, from.z) + 0.52, from.z);
    const end = new THREE.Vector3(to.x, groundHeightAt(to.x, to.z) + 0.52, to.z);
    const signature = `${start.x.toFixed(3)},${start.y.toFixed(3)},${start.z.toFixed(3)}:${end.x.toFixed(3)},${end.y.toFixed(3)},${end.z.toFixed(3)}`;
    let wire = beta6CombatVisuals.get(key);
    if (wire?.userData.signature !== signature) {
      if (wire) {
        scene.remove(wire);
        wire.geometry.dispose();
        wire.material.dispose();
      }
      wire = createYellowCircuitWireMesh(start, end);
      wire.userData.signature = signature;
      scene.add(wire);
      beta6CombatVisuals.set(key, wire);
    }
  };
  for (const p of world.projectiles) if (world.time >= p.start && p.kind !== "vine") draw(`p${p.key}`, p, p.radius, p.kind === "wave" ? "wave" : "projectile");
  for (const z of world.zones) if (!["vinePrison", "vinePrisonWarning", "glassShard", "oil"].includes(z.kind)) draw(`z${z.key}`, z, z.radius, "zone");
  for (const a of world.actors) {
    if (a.hp <= 0) continue;
    for (let i = 0; i < a.devices.length; i++) {
      draw(`d${a.key}-${i}`, { ...a.devices[i], owner: a, kind: "yellowDevice" }, .4, "projectile");
      if (i > 0) drawCircuitWire(`dw${a.key}-${i - 1}`, a.devices[i - 1], a.devices[i]);
    }
    if (world.time < a.guardUntil || a.id === 'blue' && world.damageReductionFor(a)>0) draw(`g${a.key}`, { x: a.x, z: a.z, owner: a,kind:a.id==='blue'?'blueShield':undefined }, 1.1, "zone");
    if (world.time < a.hiddenUntil && a.bush) draw(`b${a.key}`, { ...a.bush, owner: a }, a.u.radius, "zone");
  }
  updateBeta6AnalysisVisuals(world, dt);
  if (hero.id === "green") setPlayerConcealedVisual(world.hidden(hero));
  for (const [key, mesh] of beta6CombatVisuals) if (!visible.has(key)) {
    const projectile = beta6VisualProjectiles.get(key);
    if (projectile) { createBeta6ProjectileImpact(projectile); beta6VisualProjectiles.delete(key); }
    scene.remove(mesh);
    // 종류별 모양은 여러 조각을 묶은 그룹일 수 있어 통째로 훑어서 정리한다
    mesh.traverse((part) => {
      part.geometry?.dispose();
      if (Array.isArray(part.material)) part.material.forEach((material) => material.dispose());
      else part.material?.dispose();
    });
    beta6CombatVisuals.delete(key);
  }
  canvas.dataset.beta6BotCharacters = goldRushBots.map(b => b.characterId).join(",");
  canvas.dataset.beta6BotUltimates = String(goldRushBots.reduce((sum, b) => sum + b.combatActor.castCount, 0));
  syncBeta6PlayerHud();
}

function createGoldRushBots() {
  clearGoldRushBots();
  let playerModelCount = 0;
  const teamMode = ["soccer", "gemGrab", "chopWood", "knockout"].includes(goldRushState.mode);
  const botCount = aiDuel ? 1 : duoRing ? 3 : teamMode ? 5 : 9;
  for (let i = 0; i < botCount; i += 1) {
    const opponents = CHARACTERS.filter(c => c.id !== betaState.selectedCharacter && !c.noBots);
    // Official ranked with other people: bot i is the i-th other seat (my team first), as the server dealt them.
    const netSeat = teamMode ? rankedMatch?.botSeats[i] : null;
    const character = aiDuel ? CHARACTERS.find(c => c.id === aiDuel.id) : netSeat ? CHARACTERS.find(c => c.id === netSeat.charType) ?? opponents[i % opponents.length] : opponents[(i * (duoRing ? 7 : 1) + beta6BotRotation) % opponents.length]; // 듀오 링은 짝과 상대를 목록에서 띄엄띄엄 고른다
    const definition = BETA_CHARACTERS[character?.id ?? betaState.selectedCharacter];
    const avatar = createGoldRushBotAvatar(i, character);
    const mesh = avatar.group;
    if (avatar.usesPlayerModel) playerModelCount += 1;
    const angle = (i / 9) * Math.PI * 2;
    const spawnRadius = goldRushState.mode === "showdown" ? showdownProfile.botSpawnRadius : 9;
    const spawn = new THREE.Vector3(Math.sin(angle) * spawnRadius, 0, Math.cos(angle) * spawnRadius);
    if (IS_BETA8_TEST && goldRushState.mode === "showdown") {
      const point = safeShowdownSpawn(activeEventLayout, { x: spawn.x, z: spawn.z });
      spawn.x = point.x; spawn.z = point.z;
    }
    const ground = groundHeightAt(spawn.x, spawn.z);
    spawn.y = ground > -5 ? ground + 0.05 : 1.55;
    mesh.position.copy(spawn);
    scene.add(mesh);
    const maxHealth = officialHealth(definition?.maxHealth || 6000) * (aiDuel?.health ?? 1);
    const maxAmmo = definition?.maxAmmo || 3;
    const bot = {
      id: i + 1,
      name: netSeat?.playerId ? netSeat.nickname || character?.name || `플레이어 ${i + 1}` : character ? `${character.name} AI` : `AI ${i + 1}`,
      netSeat: netSeat?.seat ?? null, netHuman: !!netSeat?.playerId, netLife: 0,
      characterId: character?.id,
      mesh,
      marker: avatar.marker,
      healthBar: avatar.healthBar,
      mixer: avatar.mixer,
      disposableMeshes: avatar.disposableMeshes,
      usesPlayerModel: avatar.usesPlayerModel,
      spawn,
      gold: 0,
      health: maxHealth,
      maxHealth,
      dead: false,
      respawnAt: 0,
      invulnerableUntil: clock.elapsedTime + 2,
      nextAttackAt: clock.elapsedTime + 0.7 + Math.random() * 0.8,
      attackDamage: 750 + (i % 3) * 125,
      ammo: maxAmmo,
      maxAmmo,
      reloadTimer: 0,
      reloadDuration: definition?.reloadDuration || 0.5,
      speed: IS_BETA6_TEST ? 8 * definition.moveSpeedMultiplier : 3.8 + (i % 4) * 0.3,
      winCountdownStartedAt: null,
      team: aiDuel ? "b" : teamMode ? (i < (duoRing ? 1 : 2) ? "a" : "b") : null,
    };
    mesh.userData.goldRushBot = bot;
    mesh.userData.health = bot.health;
    mesh.userData.maxHealth = bot.maxHealth;
    if (bot.team === "a") mesh.userData.isAlly = true;
    testTargets.push(mesh);
    updateGoldRushHealthBar(bot.healthBar, bot.health, bot.maxHealth);
    goldRushBots.push(bot);
    if (character) loadBetaBotModel(bot);
  }
  canvas.dataset.goldRushBotCount = String(goldRushBots.length);
  canvas.dataset.goldRushPlayerModelBots = String(playerModelCount);
  beta6BotRotation++; startBeta6BotCombat();
}

function dropGoldRushGold(owner, position) {
  if (rankedGuest()) { owner.gold = 0; owner.winCountdownStartedAt = null; return; }
  const droppedCount = owner.gold;
  for (let i = 0; i < owner.gold; i += 1) {
    const offset = new THREE.Vector3((Math.random() - 0.5) * 2.5, 0.65, (Math.random() - 0.5) * 2.5);
    spawnGoldPickup(position.clone().add(offset), true);
  }
  if (droppedCount > 0 && goldRushState.mode === "gemGrab" && owner === goldRushState) betaSfx.play("gemDrop");
  owner.gold = 0;
  owner.winCountdownStartedAt = null;
  canvas.dataset.lastGoldRushDroppedGold = String(droppedCount);
  canvas.dataset.goldRushDroppedGoldTotal = String(
    Number(canvas.dataset.goldRushDroppedGoldTotal || 0) + droppedCount,
  );
}

function recordBeta8QuestStat(kind, amount) {
  if (!IS_BETA8_TEST || !goldRushState.active || goldRushState.ended || !goldRushState.questStats || !Number.isFinite(amount) || amount <= 0) return;
  if (!['kills', 'healing', 'damage'].includes(kind)) return;
  goldRushState.questStats[kind] += amount;
}

function damageGoldRushBot(bot, damage, fromPlayer = false, fromBeta6Engine = false) {
  if (rankedGuest()) return;
  if (!goldRushState.active || goldRushState.ended || bot.dead || clock.elapsedTime < bot.invulnerableUntil) return;
  if (bot.team === "a" && !fromBeta6Engine) return;
  if (bot.combatActor && !fromBeta6Engine) {
    const a = bot.combatActor;
    damage = beta6Combat.mitigateDamage(a, damage);
    a.revealedUntil = beta6Combat.time + 3;
  }
  bot.mesh.userData.eventRevealedUntil=clock.elapsedTime+3;
  if (damage > 0) bot.lastDamageAt = clock.elapsedTime;
  const actualDamage = Math.min(bot.health, Math.max(0, damage));
  if (fromPlayer && bot.team !== 'a') recordBeta8QuestStat('damage', actualDamage);
  bot.health = Math.max(0, bot.health - damage);
  if (bot.combatActor) bot.combatActor.hp = bot.health;
  bot.mesh.userData.health = bot.health;
  createDamagePopup(bot.mesh.position, damage);
  createHitImpact(bot.mesh.position);
  updateGoldRushHealthBar(bot.healthBar, bot.health, bot.maxHealth);
  bot.marker.material.color.setHex(0xffffff);
  setTimeout(() => {
    if (!bot.dead) bot.marker.material.color.setHex(goldRushState.mode === "knockout" ? (bot.team === "a" ? 0x369aff : 0xff674d) : CHARACTERS.find(c => c.id === bot.characterId)?.color ?? GOLD_RUSH_BOT_COLORS[bot.id - 1]);
  }, 90);
  if (bot.health > 0) return;
  if (["goldRush", "gemGrab"].includes(goldRushState.mode)) dropGoldRushGold(bot, bot.mesh.position);
  bot.dead = true;
  if (fromPlayer && bot.team !== 'a') recordBeta8QuestStat('kills', 1);
  if (goldRushState.mode === "chopWood") resetAxe(bot);
  // SHOWDOWN+: 플레이어가 마지막 타격을 준 처치만 점수로 인정한다 (봇끼리의 처치는 제외)
  if (fromPlayer && goldRushState.mode === "showdown") goldRushState.kills += 1;
  bot.respawnAt = clock.elapsedTime + 5;
  bot.mesh.visible = false;
  canvas.dataset.lastGoldRushDeath = `ai-${bot.id}`;
}

function damageGoldRushPlayer(damage, alreadyReduced = false) {
  if (rankedGuest()) return;
  if (goldRushState.dead || clock.elapsedTime < goldRushState.invulnerableUntil) return;
  if (!alreadyReduced && betaState.selectedCharacter === "maroon") {
    const world = beta6Combat ?? enginePractice?.world;
    const actor = beta6Combat ? beta6PlayerActor : enginePractice?.actor;
    if (world && actor) damage = world.mitigateDamage(actor, damage);
  } else if(!alreadyReduced && betaState.selectedCharacter==='blue') damage *= 1-blueShieldReduction();
  player.userData.eventRevealedUntil=clock.elapsedTime+3;
  goldRushState.health = Math.max(0, goldRushState.health - damage);
  goldRushState.lastDamageAt = clock.elapsedTime;
  updateGoldRushHealthBar(playerGoldRushHealthBar, goldRushState.health, goldRushState.maxHealth);
  canvas.dataset.playerGoldRushHealth = String(Math.ceil(goldRushState.health));
  if (goldRushState.health <= 0) killGoldRushPlayer();
}

function createGoldRushAttackEffect(from, to, color) {
  const geometry = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(from.x, from.y + 1.35, from.z),
    new THREE.Vector3(to.x, to.y + 1.35, to.z),
  ]);
  const material = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.95 });
  const line = new THREE.Line(geometry, material);
  scene.add(line);
  goldRushAttackEffects.push({ line, life: 0.18, maxLife: 0.18 });
}

function updateGoldRushAttackEffects(dt) {
  for (let i = goldRushAttackEffects.length - 1; i >= 0; i -= 1) {
    const effect = goldRushAttackEffects[i];
    effect.life -= dt;
    effect.line.material.opacity = Math.max(0, effect.life / effect.maxLife);
    if (effect.life > 0) continue;
    scene.remove(effect.line);
    effect.line.geometry.dispose();
    effect.line.material.dispose();
    goldRushAttackEffects.splice(i, 1);
  }
}

function spawnGoldPickup(position = null, dropped = false) {
  const naturalCount = goldPickups.filter((pickup) => !pickup.dropped).length;
  if (!dropped && naturalCount >= 20) return;
  const angle = Math.random() * Math.PI * 2;
  const radius = 2.8 + Math.random() * 2.4;
  const mesh = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.34, 0),
    new THREE.MeshStandardMaterial(IS_BETA7_TEST
      ? { color: 0x7cf5d2, emissive: 0x174f4b, emissiveIntensity: 1.5, metalness: 0.45, roughness: 0.18 }
      : { color: 0xffd33d, emissive: 0x8b5900, emissiveIntensity: 1.3, metalness: 0.65, roughness: 0.2 }),
  );
  mesh.position.copy(position || new THREE.Vector3(Math.sin(angle) * radius, 0, Math.cos(angle) * radius));
  const pickupGround = groundHeightAt(mesh.position.x, mesh.position.z);
  mesh.position.y = pickupGround > -5 ? pickupGround + 0.45 : 0.65;
  scene.add(mesh);
  goldPickups.push({ mesh, dropped });
  canvas.dataset.goldPickupCount = String(goldPickups.length);
  canvas.dataset.lastGoldPickup = `${mesh.position.x.toFixed(2)},${mesh.position.y.toFixed(2)},${mesh.position.z.toFixed(2)}`;
}

function removeGoldPickup(index) {
  const [pickup] = goldPickups.splice(index, 1);
  if (!pickup) return;
  pickup.mesh.visible = false;
  scene.remove(pickup.mesh);
  pickup.mesh.geometry.dispose();
  pickup.mesh.material.dispose();
  canvas.dataset.goldPickupCount = String(goldPickups.length);
}

function updateGoldRushBots(dt) {
  updateGoldRushAttackEffects(dt);
  if (goldRushState.mode === "soccer") { if (beta6Combat) updateSoccerEngineBots(dt); else updateSoccerBots(dt); return; }
  if (beta6Combat) { updateBeta6BotCombat(dt); return; }
  for (const bot of goldRushBots) {
    if (bot.dead) {
      if (["showdown", "knockout"].includes(goldRushState.mode)) continue;
      if (clock.elapsedTime < bot.respawnAt) continue;
      bot.dead = false;
      bot.health = bot.maxHealth;
      bot.mesh.userData.health = bot.health;
      bot.mesh.userData.maxHealth = bot.maxHealth;
      bot.mesh.position.copy(bot.spawn);
      bot.mesh.visible = true;
      grantBetaRespawnProtection(bot, bot.mesh);
      bot.nextAttackAt = clock.elapsedTime + 0.8;
      bot.ammo = bot.maxAmmo;
      bot.reloadTimer = 0;
      updateGoldRushHealthBar(bot.healthBar, bot.health, bot.maxHealth);
    }
    if (bot.ammo >= bot.maxAmmo) {
      bot.reloadTimer = 0;
    } else if (clock.elapsedTime >= bot.nextAttackAt) {
      bot.reloadTimer += dt;
      while (bot.reloadTimer >= bot.reloadDuration && bot.ammo < bot.maxAmmo) {
        bot.reloadTimer -= bot.reloadDuration;
        bot.ammo += 1;
      }
    }
    faceGoldRushHealthBarToCamera(bot.healthBar);
    let targetX = goldMine.position.x;
    let targetZ = goldMine.position.z;
    let nearestDistance = Infinity;
    for (const pickup of goldPickups) {
      const distance = Math.hypot(pickup.mesh.position.x - bot.mesh.position.x, pickup.mesh.position.z - bot.mesh.position.z);
      if (distance >= nearestDistance) continue;
      nearestDistance = distance;
      targetX = pickup.mesh.position.x;
      targetZ = pickup.mesh.position.z;
    }
    const dx = targetX - bot.mesh.position.x;
    const dz = targetZ - bot.mesh.position.z;
    const distance = Math.hypot(dx, dz);
    if (distance > 0.05) {
      const slowMultiplier = bot.mesh.userData.slowUntil > clock.elapsedTime
        ? (bot.mesh.userData.slowMultiplier ?? 1)
        : 1;
      const step = Math.min(distance, bot.speed * slowMultiplier * dt);
      const botPreviousX = bot.mesh.position.x;
      const botPreviousZ = bot.mesh.position.z;
      bot.mesh.position.x += (dx / distance) * step;
      bot.mesh.position.z += (dz / distance) * step;
      applyArenaWallBlock(bot.mesh.position, botPreviousX, botPreviousZ);
      bot.mesh.rotation.y = Math.atan2(dx, dz);
      const ground = groundHeightAt(bot.mesh.position.x, bot.mesh.position.z);
      if (ground > -5) bot.mesh.position.y = THREE.MathUtils.damp(bot.mesh.position.y, ground + 0.05, 12, dt);
    }
    updateBetaBotModel(bot, dt);
    bot.marker.rotation.z += dt * 2.4;

    const combatCandidates = [];
    if (!goldRushState.dead) {
      const playerDistance = Math.hypot(player.position.x - bot.mesh.position.x, player.position.z - bot.mesh.position.z);
      if (bot.team !== "a" && playerDistance < 18 && !isPlayerHiddenFrom(bot.mesh.position.x, bot.mesh.position.z)) combatCandidates.push(goldRushState);
    }
    for (const other of goldRushBots) {
      if (other === bot || other.dead) continue;
      if (bot.team && other.team === bot.team) continue;
      const otherDistance = Math.hypot(other.mesh.position.x - bot.mesh.position.x, other.mesh.position.z - bot.mesh.position.z);
      if (otherDistance < 18) combatCandidates.push(other);
    }
    const combatTarget = combatCandidates.length
      ? combatCandidates[(bot.id + Math.floor(clock.elapsedTime * 1.7)) % combatCandidates.length]
      : null;
    if (combatTarget && bot.ammo > 0 && clock.elapsedTime >= bot.nextAttackAt) {
      const targetPosition = combatTarget === goldRushState ? player.position : combatTarget.mesh.position;
      bot.mesh.rotation.y = Math.atan2(targetPosition.x - bot.mesh.position.x, targetPosition.z - bot.mesh.position.z);
      createGoldRushAttackEffect(bot.mesh.position, targetPosition, GOLD_RUSH_BOT_COLORS[bot.id - 1]);
      if (combatTarget === goldRushState) damageGoldRushPlayer(bot.attackDamage);
      else damageGoldRushBot(combatTarget, bot.attackDamage);
      bot.modelAttackTime = 0;
      bot.ammo -= 1;
      bot.mesh.userData.eventRevealedUntil=clock.elapsedTime+3;
  bot.nextAttackAt = clock.elapsedTime + 0.85 + Math.random() * 0.55;
    }
  }
  canvas.dataset.goldRushDamagedBots = String(goldRushBots.filter((bot) => !bot.dead && bot.health < bot.maxHealth).length);
  canvas.dataset.goldRushDeadBots = String(goldRushBots.filter((bot) => bot.dead).length);
}

const TAN_GAUGE_SEGMENTS = 12; // the minigun's one gauge, drawn as a fine fan instead of 48 bullets
function renderGoldRushAmmoFan(count) {
  if (tanActor()?.d.stream) count = TAN_GAUGE_SEGMENTS;
  goldRushAmmoFan.replaceChildren();
  const spread = 50;
  const step = count > 1 ? spread / (count - 1) : 0;
  for (let i = 0; i < count; i += 1) {
    const segment = document.createElement("div");
    segment.className = "gold-rush-ammo-segment filled";
    if (betaState.selectedCharacter === "chartreuse") {
      const type = chartreuseAmmoTypes[i] || randomChartreuseRound();
      chartreuseAmmoTypes[i] = type;
      segment.style.background = chartreuseRoundColor(type);
      segment.style.boxShadow = `0 0 8px ${chartreuseRoundColor(type)}`;
    }
    segment.style.transform = `rotate(${count > 1 ? -spread / 2 + i * step : 0}deg)`;
    goldRushAmmoFan.appendChild(segment);
  }
}

function updateGoldRushCombatHud() {
  if (betaState.selectedCharacter === "chartreuse") renderGoldRushAmmoFan(goldRushState.maxAmmo);
  const healthRatio = THREE.MathUtils.clamp(goldRushState.health / Math.max(1, goldRushState.maxHealth), 0, 1);
  goldRushHealthFill.style.width = `${healthRatio * 100}%`;
  goldRushHealthValue.textContent = String(Math.ceil(goldRushState.health));
  const split = beta6PlayerActor?.split;
  goldRushHealthEl.textContent = split && !goldRushState.dead
    ? `아군 측 ${Math.ceil(split.ally)} · 적군 측 ${split.enemy > 0 ? Math.ceil(split.enemy) : split.solo ? 0 : "무적"}`
    : `${Math.ceil(goldRushState.health)} / ${goldRushState.maxHealth}`;
  const reloadProgress = goldRushState.ammo >= goldRushState.maxAmmo
    ? 1
    : THREE.MathUtils.clamp(goldRushState.reloadTimer / goldRushState.reloadDuration, 0, 1);
  goldRushReloadBar.style.width = `${reloadProgress * 100}%`;
  goldRushReloadBar.dataset.state = goldRushState.ammo >= goldRushState.maxAmmo ? "full" : "reloading";
  goldRushReloadState.textContent = goldRushState.ammo >= goldRushState.maxAmmo
    ? "탄약 가득"
    : `다음 탄약 ${(goldRushState.reloadDuration - goldRushState.reloadTimer).toFixed(1)}초`;
  const tanStream = !!tanActor()?.d.stream, filled = tanStream ? Math.ceil(goldRushState.ammo / goldRushState.maxAmmo * TAN_GAUGE_SEGMENTS) : goldRushState.ammo;
  if (tanStream) {
    const gauge = goldRushState.ammo / goldRushState.maxAmmo;
    goldRushReloadBar.style.width = `${gauge * 100}%`;
    goldRushReloadState.textContent = `미니건 게이지 ${Math.round(gauge * 100)}%`;
  }
  [...goldRushAmmoFan.children].forEach((segment, index) => {
    segment.classList.toggle("filled", index < filled);
  });
  canvas.dataset.goldRushAmmo = `${goldRushState.ammo}/${goldRushState.maxAmmo}`;
  canvas.dataset.playerHealth = `${Math.ceil(goldRushState.health)}/${goldRushState.maxHealth}`;
}

// Training and soccer reuse the same Lavender combat rules as full battles.
function clearLavenderPractice() {
  if (lavenderPractice) {
    lavenderPractice.world.clear();
    for (const mesh of lavenderPractice.visuals.values()) disposeLavenderMist(mesh);
    lavenderPractice = null;
  }
  lavenderSpecialCharge = 0;
  updateCrimsonUltimateGauge();
}

function disposeLavenderMist(mesh) {
  scene.remove(mesh);
  mesh.traverse(part => { part.geometry?.dispose(); part.material?.dispose(); });
}

let lavenderMistTexture = null;
function getLavenderMistTexture() {
  if (lavenderMistTexture) return lavenderMistTexture;
  const image = document.createElement("canvas");
  image.width = image.height = 64;
  const context = image.getContext("2d");
  const gradient = context.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, "rgba(255,255,255,0.8)");
  gradient.addColorStop(.4, "rgba(255,255,255,0.4)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  context.fillStyle = gradient;
  context.fillRect(0, 0, 64, 64);
  lavenderMistTexture = new THREE.CanvasTexture(image);
  return lavenderMistTexture;
}

function createLavenderMist(zone) {
  const spray = zone.kind === "perfumeSpray";
  // Keep the root upright: only the range marker lies on the ground.
  const mesh = new THREE.Group();
  const footprint = new THREE.Mesh(spray
    ? new THREE.CircleGeometry(zone.radius, 32, -zone.halfAngle, zone.halfAngle * 2)
    : new THREE.CircleGeometry(zone.radius, 32),
    new THREE.MeshBasicMaterial({ color: 0xb48be8, transparent: true, opacity: .1, depthWrite: false, side: THREE.DoubleSide }));
  footprint.rotation.x = -Math.PI / 2;
  mesh.add(footprint);
  mesh.userData.lavenderFootprint = footprint;
  mesh.userData.lavenderParticles = [];
  const count = spray ? 24 : 32;
  for (let index = 0; index < count; index++) {
    const mist = new THREE.Sprite(new THREE.SpriteMaterial({ map: getLavenderMistTexture(),
      color: 0xe6c4ff, transparent: true, opacity: 0, depthWrite: false }));
    mist.userData.seed = (index * .61803398875) % 1;
    mist.userData.angle = spray ? -zone.halfAngle + (index + .5) / count * zone.halfAngle * 2 : index / count * Math.PI * 2;
    mesh.add(mist);
    mesh.userData.lavenderParticles.push(mist);
  }
  updateLavenderMist(mesh, zone, zone.startedAt ?? (zone.kind === "perfumeSpray" ? zone.until - BETA_CHARACTERS.lavender.sprayDuration : zone.until - BETA_CHARACTERS.lavender.special.duration));
  scene.add(mesh);
  return mesh;
}

function updateLavenderMist(mesh, zone, time) {
  const spray = zone.kind === "perfumeSpray";
  const duration = spray ? BETA_CHARACTERS.lavender.sprayDuration : BETA_CHARACTERS.lavender.special.duration;
  const age = Math.max(0, time - (zone.startedAt ?? zone.until - duration));
  const progress = Math.min(1, age / duration);
  const fade = Math.min(1, (zone.until - time) / (spray ? .25 : .7));
  const center = spray ? zone : (zone.owner ?? zone);
  mesh.position.set(center.x, groundHeightAt(center.x, center.z) + .08, center.z);
  mesh.rotation.y = spray ? -zone.yaw : 0;
  const front = spray ? Math.min(zone.radius, age * (zone.spraySpeed ?? BETA_CHARACTERS.lavender.spraySpeed)) : zone.radius;
  mesh.userData.lavenderFootprint.scale.set(front / zone.radius, front / zone.radius, 1);
  mesh.userData.lavenderFootprint.material.opacity = .1 * Math.max(0, fade);
  for (const mist of mesh.userData.lavenderParticles) {
    const seed = mist.userData.seed;
    const phase = spray ? Math.min(1, progress * 1.5 + seed * .45) : (age * .35 + seed) % 1;
    const angle = mist.userData.angle + (spray ? 0 : Math.sin(age + seed * 6) * .12);
    const reach = spray ? front * (.15 + seed * .85) : zone.radius * (.15 + Math.sqrt(seed) * .7);
    mist.position.set(Math.cos(angle) * reach, .35 + phase * 1.1, Math.sin(angle) * reach);
    const size = (spray ? .6 : .8) + phase * .8;
    mist.scale.set(size, size, 1);
    let localFade = fade;
    const def = BETA_CHARACTERS.lavender;
    if (spray && def.sprayCloseTickInterval != null) {
      const interval = def.sprayCloseTickInterval + (def.sprayTickInterval - def.sprayCloseTickInterval) * reach / zone.radius;
      const expiresAt = reach / (zone.spraySpeed ?? def.spraySpeed) + def.sprayDuration * interval / def.sprayTickInterval;
      localFade = Math.min(fade, (expiresAt - age) / .2);
    }
    mist.material.opacity = (spray ? .38 : .24) * Math.sin(Math.PI * (.1 + phase * .8)) * Math.max(0, localFade);
  }
}

function syncLavenderPractice() {
  if (!lavenderPractice) {
    const world = createBeta6Combat({ ...BETA_CHARACTERS, lavender:{ ...BETA_CHARACTERS.lavender, attackWindup:0, special:{...BETA_CHARACTERS.lavender.special,motionWindup:0} } }, {
      blocked: (x, z, radius = .1) => getArenaSolids().some(solid =>
        solid.top > groundHeightAt(x, z) + .5 && Math.abs(x - solid.x) < solid.halfW + radius && Math.abs(z - solid.z) < solid.halfD + radius),
      onEvent: event => {
        if (event.type === "damage" && event.target.practiceMesh) damageTarget(event.target.practiceMesh, event.amount);
      },
    });
    lavenderPractice = { world, actor: world.add("lavender", { automatic: false, team: "player", next: 0 }), targets: new Map(), visuals: new Map() };
  }
  const { world, actor, targets } = lavenderPractice;
  actor.x = player.position.x; actor.z = player.position.z;
  actor.hp = goldRushState.health; actor.charge = lavenderSpecialCharge;
  for (const mesh of testTargets) {
    if (!mesh.visible || mesh.userData.isAlly || mesh.userData.health <= 0) continue;
    if (!targets.has(mesh)) targets.set(mesh, world.add("red", { automatic: false, team: "enemy", practiceMesh: mesh }));
  }
  for (const [mesh, target] of targets) {
    if (!mesh.visible || !testTargets.includes(mesh) || mesh.userData.health <= 0) {
      world.remove(target); targets.delete(mesh); continue;
    }
    target.x = mesh.position.x; target.z = mesh.position.z; target.hp = mesh.userData.health;
  }
  return lavenderPractice;
}

function useLavenderPracticeSkill(special) {
  const { world, actor, targets } = syncLavenderPractice();
  const target = [...targets.values()][0] ?? { x: actor.x + 1, z: actor.z, vx: 0, vz: 0, hp: 1 };
  if (special) {
    if (!world.cast(actor, target)) return;
  } else {
    // The training HUD already consumes ammo and enforces the attack cooldown.
    actor.ammo = 1; actor.next = world.time;
    world.fire(actor, target, Math.PI / 2 - player.rotation.y);
  }
  lavenderSpecialCharge = actor.charge;
  updateCrimsonUltimateGauge();
}

function updateLavenderPractice(dt) {
  if (!lavenderPractice) return;
  if (betaState.selectedCharacter !== "lavender" || beta6Combat || goldRushState.dead) { clearLavenderPractice(); return; }
  const { world, actor, targets, visuals } = syncLavenderPractice();
  world.update(dt);
  lavenderSpecialCharge = actor.charge;
  for (const [mesh, target] of targets) {
    if (target.slowUntil > world.time) {
      mesh.userData.slowUntil = Math.max(mesh.userData.slowUntil ?? 0, clock.elapsedTime + target.slowUntil - world.time);
      mesh.userData.slowMultiplier = 1 - target.slow;
    }
  }
  const active = new Set(world.zones.map(zone => zone.key));
  for (const zone of world.zones) {
    if (!visuals.has(zone.key)) visuals.set(zone.key, createLavenderMist(zone));
    updateLavenderMist(visuals.get(zone.key), zone, world.time);
  }
  for (const [key, mesh] of visuals) if (!active.has(key)) { disposeLavenderMist(mesh); visuals.delete(key); }
  updateCrimsonUltimateGauge();
}

function drawMaroonPunch(event) {
  createGroundPulse(event.radius, event.finisher ? 0xffbd70 : 0xb73750,
    new THREE.Vector3(event.x, groundHeightAt(event.x, event.z) + .06, event.z));
}

function maroonBreakableWall(rect) {
  if (!MAROON_AVAILABLE || rect.protected) return null;
  const layout = activeEventLayout;
  if (Math.abs(rect.x) + rect.width / 2 >= layout.halfWidth - .1 ||
    Math.abs(rect.z) + rect.depth / 2 >= layout.halfDepth - .1) return null;
  if (insideMapRect(0, 0, rect, 1) ||
    layout.hotZones?.some(zone => insideMapRect(zone.x, zone.z, rect, zone.radius))) return null;
  return rect;
}

// Walls broken so far in this map (centers, this player's frame). The ranked host sends them in every snapshot.
let maroonBrokenWalls = [];
// Ranked guest: walls this player's own Maroon broke that the host has not confirmed yet ({ x, z, seq, wall, at }),
// sent with every input; rankedMaroonSeq numbers this player's Maroon ultimates (sent with each 'cast').
let rankedGuestBrokenWalls = [], rankedMaroonSeq = 0;
function removeBreakableWalls(match) {
  const geometry = getArenaSolids();
  const removed = new Set(), walls = [];
  for (let index = geometry.length - 1; index >= 0; index--) {
    const wall = geometry[index];
    if (!(wall.destructible || wall.maroonBreakable) || !match(wall)) continue;
    geometry.splice(index, 1);
    wall.mesh.visible = false;
    maroonBrokenWalls.push({ x: wall.x, z: wall.z });
    walls.push(wall);
    if (wall.maroonBreakable) removed.add(wall.maroonBreakable);
  }
  if (removed.size && activeEventLayout) {
    // The navigation cache is keyed by layout identity.
    activeEventLayout = { ...activeEventLayout, walls: activeEventLayout.walls.filter(wall => !removed.has(wall)) };
    canvas.dataset.eventMapWalls = String(activeEventLayout.walls.length);
  }
  return walls;
}
function breakMaroonWallsAt(x, z, radius) {
  return removeBreakableWalls(wall => Math.abs(x - wall.x) < wall.halfW + radius && Math.abs(z - wall.z) < wall.halfD + radius);
}
// Ranked guest: put back a wall this player's Maroon broke but the host never confirmed (see rankedReconcileGuestWalls).
function restoreBreakableWall(wall) {
  const geometry = getArenaSolids();
  if (!geometry.includes(wall)) geometry.push(wall);
  wall.mesh.visible = true;
  maroonBrokenWalls = maroonBrokenWalls.filter(w => !(Math.abs(w.x - wall.x) < .05 && Math.abs(w.z - wall.z) < .05));
  if (wall.maroonBreakable && activeEventLayout && !activeEventLayout.walls.includes(wall.maroonBreakable)) {
    activeEventLayout = { ...activeEventLayout, walls: [...activeEventLayout.walls, wall.maroonBreakable] };
    canvas.dataset.eventMapWalls = String(activeEventLayout.walls.length);
  }
}
// Ranked guest, every snapshot: own wall breaks that appear in the host's bw are confirmed; one still missing
// MAROON_WALL_CONFIRM_MS (real time) after it broke here is put back, so this screen follows the host again.
// A wall is not put back while this player's fighter stands in it (tried again on the next snapshot).
const MAROON_WALL_CONFIRM_MS = 4000;
function rankedReconcileGuestWalls(hostWalls, now = performance.now()) {
  rankedGuestBrokenWalls = rankedGuestBrokenWalls.filter(entry => {
    if (hostWalls.some(p => Math.abs(p.x - entry.x) < .05 && Math.abs(p.z - entry.z) < .05)) return false;
    if (now - entry.at < MAROON_WALL_CONFIRM_MS) return true;
    const a = beta6PlayerActor, w = entry.wall;
    if (a && Math.abs(a.x - w.x) < w.halfW + .6 && Math.abs(a.z - w.z) < w.halfD + .6) return true;
    restoreBreakableWall(w);
    return false;
  });
}
// Ranked guest: remove the walls the host broke (snapshot already turned to this player's view). Bots re-plan
// because the layout changes identity.
function applyRankedBrokenWalls(points) {
  for (const p of points) {
    if (maroonBrokenWalls.some(w => Math.abs(w.x - p.x) < .05 && Math.abs(w.z - p.z) < .05)) continue;
    removeBreakableWalls(wall => Math.abs(wall.x - p.x) < .05 && Math.abs(wall.z - p.z) < .05);
  }
}
// Engine hook for 3v3 matches. A ranked guest breaks walls only for its own Maroon's ultimate (so its dash is not
// stopped while waiting for the host); every other broken wall comes from the host's snapshot.
function matchBreakWallsAt(x, z, radius) {
  if (rankedGuest() && !(beta6PlayerActor?.dash && Math.hypot(x - beta6PlayerActor.x, z - beta6PlayerActor.z) < .6)) return;
  const walls = breakMaroonWallsAt(x, z, radius);
  if (rankedGuest()) for (const wall of walls) rankedGuestBrokenWalls.push({ x: wall.x, z: wall.z, seq: rankedMaroonSeq, wall, at: performance.now() });
}
// Ranked host: walls a guest's Maroon broke on the guest's screen (host frame). The host's copy of that fighter
// follows the guest's reported position, so its own dash can end before reaching them; accept checked reports and
// break the same walls here so the next snapshot (bw) carries them to every player.
function rankedAcceptGuestWalls(seat, points) {
  const bot = rankedBot(seat), actor = bot?.combatActor;
  if (!rankedHost() || !actor || !goldRushState.active || goldRushState.ended) return;
  for (const [x, z, seq] of points) {
    if (maroonBrokenWalls.some(w => Math.abs(w.x - x) < .05 && Math.abs(w.z - z) < .05)) continue;
    const origin = bot.maroonCasts?.get(seq);
    if (!acceptGuestWallBreak({ characterId: actor.id, distance: origin ? Math.hypot(x - origin.x, z - origin.z) : Infinity })) continue;
    removeBreakableWalls(wall => !!wall.maroonBreakable && Math.abs(wall.x - x) < .05 && Math.abs(wall.z - z) < .05);
  }
}

function drawBrownEvent(event) {
  const pulse = (radius, color, at) => createGroundPulse(radius, color, new THREE.Vector3(at.x, groundHeightAt(at.x, at.z) + .05, at.z));
  if (event.type === 'stationPlaced') pulse(event.radius, 0x7dffa0, event);
  if (event.type === 'stationDestroyed') pulse(1.4, 0xc58b3a, event);
  if (event.type === 'stationGuard') for (const target of event.targets) pulse(1.3, 0xffc46b, target);
}

// The gadget a character uses in this build (definition first, like the engine).
function characterGadget(id) { return BETA_CHARACTERS[id]?.gadget ?? GADGETS[id] ?? null; }

// Pink 비상 하트 · Azure 비상 부표: a ring under everyone it protects.
function drawAllyGuard(event) {
  for (const target of event.targets) createGroundPulse(1.3, event.owner.id === "azure" ? 0x4db8ff : 0xff79b8, new THREE.Vector3(target.x, groundHeightAt(target.x, target.z) + .05, target.z));
}

function clearEnginePractice() {
  enginePractice?.world.clear();
  enginePractice=null;
  tanPracticeVisuals.clear();
  if (!beta6Combat) { blackWhiteVisuals.clear(); brownVisuals.clear(); haciendaVisuals.clear(); beigeCreamVisuals.clear(); cloverOliveVisuals.clear(); }
}

function syncEnginePractice() {
  const id=betaState.selectedCharacter;
  if(enginePractice?.actor.id!==id)clearEnginePractice();
  if(!enginePractice) {
    const world=createBeta6Combat(BETA_CHARACTERS,{
      bounds:100,gadgets:IS_OFFICIAL_SEASON,
      breakWallsAt: MAROON_AVAILABLE ? breakMaroonWallsAt : undefined,
      blocked:(x,z,r=.1)=>groundHeightAt(x,z)<-5||getArenaSolids().some(s=>s.top>groundHeightAt(x,z)+.5&&Math.abs(x-s.x)<s.halfW+r&&Math.abs(z-s.z)<s.halfD+r),
      onEvent(event) {
        cueTanMotion(event);
        if (event.type === 'maroonPunch') drawMaroonPunch(event);
        if (event.type.startsWith("station")) drawBrownEvent(event);
        if (event.type === "gunChange") drawTanEvent(event);
        if (event.type === "allyGuard") drawAllyGuard(event);
        if (event.type === 'heal' && event.target === enginePractice?.actor) { goldRushState.health = event.target.hp; updateGoldRushCombatHud(); }
        if(event.type==='damage'&&event.target.practiceMesh)damageTarget(event.target.practiceMesh,event.amount);
        if (event.type === "oilThrow") cloverOliveVisuals.throwOil(event);
        if (event.type === "gadget") cueCloverOlive(event.owner, "Gadget");
        if (event.type === "gadgetStab") { beigeCreamVisuals.stab(event); if (event.owner === enginePractice?.actor) activeCharacterMotion?.skinMotion?.cue("Gadget"); }
        if(event.type==='bottleImpact')createGroundPulse(event.radius,event.owner.id==='cream'?0xfff0b0:0xdaffff,new THREE.Vector3(event.x,groundHeightAt(event.x,event.z)+.05,event.z));
      },
    });
    const actor=world.add(id,{automatic:false,team:'player',next:0,d:{...BETA_CHARACTERS[id],noAutomaticReload:id!=='tan'}}); // Tan's guns reload in the engine
    enginePractice={world,actor,targets:new Map()};
  }
  const {world,actor,targets}=enginePractice;
  actor.x=player.position.x;actor.z=player.position.z;actor.hp=goldRushState.health;if(id!=='tan')actor.ammo=goldRushState.ammo;
  for(const mesh of testTargets)if(mesh.visible&&!mesh.userData.isAlly&&mesh.userData.health>0&&!targets.has(mesh))targets.set(mesh,world.add('red',{automatic:false,team:'enemy',practiceMesh:mesh}));
  for(const [mesh,target]of targets) {
    if(!mesh.visible||!testTargets.includes(mesh)||mesh.userData.health<=0){world.remove(target);targets.delete(mesh);continue;}
    if(!target.pull){target.x=mesh.position.x;target.z=mesh.position.z;}target.hp=mesh.userData.health;target.vx=target.vz=0;
    target.invulnerableUntil=world.time+Math.max(0,(mesh.userData.invulnerableUntil??0)-clock.elapsedTime);
  }
  return enginePractice;
}

function useEnginePracticeSkill(ultimate,manualAim=false) {
  if(goldRushState.dead)return;
  const {world,actor,targets}=syncEnginePractice();
  const facing=Math.PI/2-player.rotation.y;
  const reach=!manualAim||ultimate&&actor.id==='cream'?actor.d.attackRange:actor.id==='hacienda'?haciendaAimRange:actor.id==='cream'?creamAimRange:ultimate&&actor.id==='olive'?oliveAimRange:actor.d.attackRange;
  const point={x:actor.x+Math.cos(facing)*reach,z:actor.z+Math.sin(facing)*reach,vx:0,vz:0,hp:1};
  const nearest=[...targets.values()].sort((a,b)=>Math.hypot(a.x-actor.x,a.z-actor.z)-Math.hypot(b.x-actor.x,b.z-actor.z))[0];
  const target=actor.id==='black'&&ultimate?nearest:manualAim?point:nearest??point;
  const aim = manualAim && actor.id !== 'black' ? { point, angle: facing } : {};
  if (!target || !(ultimate ? world.cast(actor, target, aim) : world.fire(actor, target, manualAim ? facing : undefined))) return;
  goldRushState.ammo=actor.ammo;
  player.position.x=actor.x;player.position.z=actor.z;player.rotation.y=Math.PI/2-actor.angle;
  startModelAttackMotion(actor.id+(ultimate?'Ultimate':''));
  if(actor.id==='black'&&!ultimate)createBlackStrikeArea(player.position,player.rotation.y,actor.d);
  updateGoldRushCombatHud();updateCrimsonUltimateGauge();
}

function updateEnginePractice(dt) {
  if (beta6Combat || !ENGINE_PRACTICE_CHARACTERS.has(betaState.selectedCharacter)) {
    if(enginePractice){clearEnginePractice();if(!beta6Combat)betaGadgetUi().updateButton(null,0);}
    return;
  }
  const {world,actor,targets}=syncEnginePractice();
  const wasFlying = Boolean(actor.flight), wasAdvancing = (actor.id === "maroon" && actor.dash) || wasFlying;
  const pulled = [...targets].filter(([, target]) => target.pull);
  world.update(dt);
  // The page reloads here, so what the engine refills (Olive catching the pan) goes into the page's timer.
  if (actor.d.noAutomaticReload && actor.reload) { goldRushState.reloadTimer += actor.reload; actor.reload = 0; }
  for (const [mesh, target] of pulled) { mesh.position.x = target.x; mesh.position.z = target.z; } // Beige's catch moves the dummy
  if (wasFlying || actor.flight) player.position.y = groundHeightAt(actor.x, actor.z) + .05 + (actor.flightHeight || 0);
  if (wasAdvancing) { player.position.x = actor.x; player.position.z = actor.z; }
  blackWhiteVisuals.update(world,true);
  brownVisuals.update(world, camera, true);
  tanPracticeVisuals.update(world);
  haciendaVisuals.update(world, actor);
  beigeCreamVisuals.update(world, true);
  cloverOliveVisuals.update(world, true, actor);
  syncLuckHud();
  betaGadgetUi().updateButton(actor,world.time);
  updateCrimsonUltimateGauge();
}

function clearSalmonPractice() {
  salmonPractice?.world.clear();
  salmonPractice = null;
  if (!beta6Combat) salmonBattleVisuals.clear();
}

function syncSalmonPractice() {
  if (!salmonPractice) {
    const world = createBeta6Combat(BETA_CHARACTERS, {
      bounds: 100,
      walkable: (x, z) => groundHeightAt(x, z) > -5,
      blocked: (x, z, radius = .1) => getArenaSolids().some(solid =>
        solid.top > groundHeightAt(x, z) + .5 && Math.abs(x - solid.x) < solid.halfW + radius && Math.abs(z - solid.z) < solid.halfD + radius),
      onEvent: event => {
        if (event.type === "damage" && event.target.practiceMesh) damageTarget(event.target.practiceMesh, event.amount);
      },
    });
    salmonPractice = { world, actor: world.add("salmon", { automatic: false, team: "player", next: 0 }), targets: new Map() };
  }
  const { world, actor, targets } = salmonPractice;
  actor.x = player.position.x; actor.z = player.position.z;
  actor.hp = goldRushState.health; actor.ammo = goldRushState.ammo; actor.charge = salmonUltimateCharge;
  for (const mesh of testTargets) {
    if (!mesh.visible || mesh.userData.isAlly || mesh.userData.health <= 0) continue;
    if (!targets.has(mesh)) targets.set(mesh, world.add("red", { automatic: false, team: "enemy", practiceMesh: mesh }));
  }
  for (const [mesh, target] of targets) {
    if (!mesh.visible || !testTargets.includes(mesh) || mesh.userData.health <= 0) {
      world.remove(target); targets.delete(mesh); continue;
    }
    target.vx = (mesh.position.x - target.x) * 60;
    target.vz = (mesh.position.z - target.z) * 60;
    if (!target.salmonAirborne) { target.x = mesh.position.x; target.z = mesh.position.z; }
    target.hp = mesh.userData.health;
    target.invulnerableUntil = world.time + Math.max(0, (mesh.userData.invulnerableUntil ?? 0) - clock.elapsedTime);
  }
  return salmonPractice;
}

function useSalmonPracticeSkill(ultimate, manualAim = false) {
  if (goldRushState.dead || betaState.selectedCharacter !== "salmon") return;
  const { world, actor, targets } = syncSalmonPractice();
  const facing = Math.PI / 2 - player.rotation.y;
  const point = { x: actor.x + Math.cos(facing) * salmonAimRange, z: actor.z + Math.sin(facing) * salmonAimRange };
  const target = manualAim ? point : [...targets.values()].sort((a, b) =>
    Math.hypot(a.x - actor.x, a.z - actor.z) - Math.hypot(b.x - actor.x, b.z - actor.z))[0] ?? point;
  const attackCountBefore = actor.attackCount;
  if (!(ultimate ? world.cast(actor, target) : world.fire(actor, target))) return;
  goldRushState.ammo = actor.ammo; salmonUltimateCharge = actor.charge;
  if (ultimate || actor.attackCount > attackCountBefore) startModelAttackMotion(IS_BETA8_TEST && ultimate ? "salmonUltimate" : "salmon");
  updateGoldRushCombatHud(); updateCrimsonUltimateGauge();
}

function clearRaspberryPractice() {
  raspberryPractice?.world.clear();
  raspberryPractice = null;
  if (!beta6Combat) raspberryVisuals.clear();
}

function syncRaspberryPractice() {
  if (!raspberryPractice) {
    const world = createBeta6Combat(BETA_CHARACTERS, {
      bounds: 100,
      blocked: (x, z, radius = .1) => getArenaSolids().some(solid =>
        solid.top > groundHeightAt(x, z) + .5 && Math.abs(x - solid.x) < solid.halfW + radius && Math.abs(z - solid.z) < solid.halfD + radius),
      onEvent: event => {
        if (event.type === "damage" && event.target.practiceMesh) damageTarget(event.target.practiceMesh, event.amount);
      },
    });
    raspberryPractice = { world, actor: world.add("raspberry", { automatic: false, team: "player", next: 0 }), targets: new Map() };
  }
  const { world, actor, targets } = raspberryPractice;
  actor.x = player.position.x; actor.z = player.position.z;
  actor.hp = goldRushState.health; actor.ammo = goldRushState.ammo; actor.charge = raspberryUltimateCharge;
  for (const mesh of testTargets) {
    if (!mesh.visible || mesh.userData.isAlly || mesh.userData.health <= 0) continue;
    if (!targets.has(mesh)) targets.set(mesh, world.add("red", { automatic: false, team: "enemy", practiceMesh: mesh }));
  }
  for (const [mesh, target] of targets) {
    if (!mesh.visible || !testTargets.includes(mesh) || mesh.userData.health <= 0) { world.remove(target); targets.delete(mesh); continue; }
    // A bound dummy stays where the vine caught it.
    if (world.time >= (target.rootUntil ?? 0)) { target.x = mesh.position.x; target.z = mesh.position.z; }
    target.hp = mesh.userData.health;
    target.invulnerableUntil = world.time + Math.max(0, (mesh.userData.invulnerableUntil ?? 0) - clock.elapsedTime);
  }
  return raspberryPractice;
}

function useRaspberryPracticeSkill(ultimate, manualAim = false) {
  if (goldRushState.dead || betaState.selectedCharacter !== "raspberry") return;
  if (!ultimate && (!generalAttackReady || goldRushState.ammo <= 0)) return;
  const { world, actor, targets } = syncRaspberryPractice();
  const facing = Math.PI / 2 - player.rotation.y;
  const reach = ultimate ? raspberryAimRange : actor.d.attackRange;
  const point = { x: actor.x + Math.cos(facing) * reach, z: actor.z + Math.sin(facing) * reach, vx: 0, vz: 0, hp: 1 };
  const nearest = [...targets.values()].sort((a, b) => Math.hypot(a.x - actor.x, a.z - actor.z) - Math.hypot(b.x - actor.x, b.z - actor.z))[0];
  const target = manualAim || !nearest ? point : nearest;
  actor.next = 0;
  const fired = ultimate ? world.cast(actor, target, manualAim ? { angle: facing, point } : {}) : world.fire(actor, target, manualAim ? facing : undefined);
  if (!fired) return;
  raspberryUltimateCharge = actor.charge;
  if (!ultimate) {
    goldRushState.ammo -= 1;
    generalAttackReady = false;
    setTimeout(() => { generalAttackReady = true; }, actor.d.attackCooldown * 1000);
  }
  player.rotation.y = Math.PI / 2 - actor.angle;
  startModelAttackMotion(IS_BETA8_TEST && ultimate ? "raspberryUltimate" : "raspberry");
  updateGoldRushCombatHud(); updateCrimsonUltimateGauge();
}

function updateRaspberryPractice(dt) {
  if (!raspberryPractice) return;
  if (betaState.selectedCharacter !== "raspberry" || beta6Combat) { clearRaspberryPractice(); return; }
  const { world, actor, targets } = syncRaspberryPractice();
  world.update(dt);
  raspberryUltimateCharge = actor.charge;
  for (const [mesh, target] of targets) {
    mesh.position.x = target.x; mesh.position.z = target.z;
    if (target.slowUntil > world.time) {
      mesh.userData.slowUntil = clock.elapsedTime + target.slowUntil - world.time;
      mesh.userData.slowMultiplier = 1 - target.slow;
    }
  }
  raspberryVisuals.update(world);
  updateCrimsonUltimateGauge();
}

function updateSalmonPractice(dt) {
  if (!salmonPractice) return;
  if (betaState.selectedCharacter !== "salmon" || beta6Combat) { clearSalmonPractice(); return; }
  const { world, actor, targets } = syncSalmonPractice();
  world.update(dt);
  goldRushState.ammo = actor.ammo; salmonUltimateCharge = actor.charge;
  for (const [mesh, target] of targets) {
    mesh.position.x = target.x; mesh.position.z = target.z;
    mesh.position.y = groundHeightAt(target.x, target.z) + .05 + (target.salmonHeight || 0);
    if (target.slowUntil > world.time) {
      mesh.userData.slowUntil = clock.elapsedTime + target.slowUntil - world.time;
      mesh.userData.slowMultiplier = 1 - target.slow;
    }
  }
  salmonBattleVisuals.update(world);
  updateGoldRushCombatHud(); updateCrimsonUltimateGauge();
}

function resetTestCombatHud() {
  betaAttackGeneration++;
  betaPracticeUltimatePending = null;
  clearLavenderPractice();
  clearSalmonPractice();
  clearRaspberryPractice();
  clearEnginePractice();
  raspberryUltimateCharge = 0;
  salmonUltimateCharge=0;
  if (goldRushState.active && !goldRushState.ended) return;
  restoreModelAttackPose();
  modelAttackMotionTime = -1;
  modelAttackCharacter = null;
  generalAttackReady = true;
  crimsonAttackButton.classList.remove("cooldown");
  const def = BETA_CHARACTERS[betaState.selectedCharacter];
  goldRushState.maxHealth = officialHealth(def?.maxHealth || 6000);
  goldRushState.health = goldRushState.maxHealth;
  goldRushState.maxAmmo = def?.maxAmmo || 3;
  goldRushState.ammo = goldRushState.maxAmmo;
  goldRushState.reloadTimer = 0;
  goldRushState.reloadDuration = def?.reloadDuration || 0.5;
  goldRushState.lastDamageAt = -Infinity;
  chartreuseAmmoTypes = [];
  goldRushPlayerPanel.classList.remove("hidden");
  renderGoldRushAmmoFan(goldRushState.maxAmmo);
  updateGoldRushCombatHud();
}

function updateTestCombatHud(dt) {
  if (goldRushState.active && !goldRushState.ended) return;
  if (tanActor()) { syncTanHud(); updateGoldRushCombatHud(); return; }
  if (!BETA_CHARACTERS[betaState.selectedCharacter]?.noAutomaticReload && goldRushState.ammo < goldRushState.maxAmmo) {
    goldRushState.reloadTimer += dt;
    while (goldRushState.reloadTimer >= goldRushState.reloadDuration && goldRushState.ammo < goldRushState.maxAmmo) {
      goldRushState.reloadTimer -= goldRushState.reloadDuration;
      goldRushState.ammo += 1;
    }
  } else {
    goldRushState.reloadTimer = 0;
  }
  updateGoldRushCombatHud();
}

function updateGoldRushHud() {
  if (goldRushState.mode === "knockout") { updateKnockoutHud(); return; }
  if (goldRushState.mode === "chopWood") { updateGoldRushCombatHud(); return; }
  const gemGrab = goldRushState.mode === "gemGrab";
  if (goldRushState.mode === "gemGrab") { if (goldRushState.hotZone) updateHotZoneHud(); else updateGemGrabHud(); return; }
  goldCountEl.textContent = String(goldRushState.gold);
  updateGoldRushCombatHud();
  const elapsed = Math.max(0, clock.elapsedTime - goldRushState.startedAt);
  const remaining = Math.max(0, 180 - elapsed);
  const remainingSeconds = Math.ceil(remaining);
  goldRushTimerEl.textContent = `${String(Math.floor(remainingSeconds / 60)).padStart(2, "0")}:${String(remainingSeconds % 60).padStart(2, "0")}`;
  const leader = goldRushBots.reduce((best, bot) => (!best || bot.gold > best.gold ? bot : best), null);
  goldRushRivalsEl.textContent = leader ? `선두 AI ${leader.id} · ${gemGrab ? "젬" : "금"} ${leader.gold}` : "AI 준비 중";
  const threateningBot = goldRushBots.find((bot) => bot.winCountdownStartedAt !== null);
  const escapeSeconds = gemGrab ? 15 : 10;
  if (goldRushState.winCountdownStartedAt !== null) {
    const winRemaining = Math.max(0, escapeSeconds - (clock.elapsedTime - goldRushState.winCountdownStartedAt));
    goldRushStatusEl.textContent = gemGrab ? `유적 탈출까지 ${winRemaining.toFixed(1)}초!` : `금 10개 방어 ${winRemaining.toFixed(1)}초`;
    document.body.classList.toggle("temple-countdown-final", gemGrab && winRemaining <= 3);
  } else if (threateningBot) {
    const winRemaining = Math.max(0, escapeSeconds - (clock.elapsedTime - threateningBot.winCountdownStartedAt));
    goldRushStatusEl.textContent = gemGrab ? `${threateningBot.name} 유적 탈출 중 · ${winRemaining.toFixed(1)}초` : `${threateningBot.name} 방어 중 · ${winRemaining.toFixed(1)}초`;
    document.body.classList.toggle("temple-countdown-final", gemGrab && winRemaining <= 3);
  } else if (!goldRushState.ended) {
    goldRushStatusEl.textContent = gemGrab ? "중앙 유적 제단에서 고대 젬을 모으세요" : "중앙 금광에서 금을 모으세요";
    document.body.classList.remove("temple-countdown-final");
  }
}

// SHOWDOWN+ (베타 시즌 5) — 처치 1회당 트로피 가산량. 상한 없음.
const SHOWDOWN_PLUS_KILL_SCORE = 2;

function calcShowdownTrophyChange(rank) {
  return 12 - THREE.MathUtils.clamp(rank, 1, 10) * 2;
}

function calcShowdownStreakBonus(streak) {
  if (streak <= 1) return 0;
  return Math.min(streak - 1, 4);
}

function endGoldRush(message, playerWon = false, showdownRank = null, abandoned = false) {
  clearAzureWave();
  clearYellowCircuit();
  if (goldRushState.ended) return;
  if (rankedMatch) rankedMatchEnding(message, playerWon, abandoned);
  const wasRanked = goldRushState.ranked, playedMode = goldRushState.hotZone ? "hotZone" : duoRing ? "duo" : goldRushState.mode, playedPlus = !!goldRushState.showdownPlus;
  const completedRecord = IS_BETA8_TEST && goldRushState.active ? betaRecords.finish(goldRushState.recordMatch, {
    ...goldRushState.questStats, deaths:goldRushState.recordDeaths || 0,
    duration:Math.max(0,clock.elapsedTime-goldRushState.startedAt),
    won:goldRushState.mode==='showdown' ? Number(showdownRank || (playerWon?1:10))<=4 : playerWon,
    rank:showdownRank, abandoned, draw:message.includes('무승부'),
  }) : null;
  goldRushState.recordMatch = null;
  respawnShields.clear();
  if (IS_BETA8_TEST && !abandoned && goldRushState.active && goldRushState.questStats) {
    betaState.beta8Quests = addQuestStats(betaState.beta8Quests, goldRushState.questStats);
    canvas.dataset.lastQuestPoints = String(questPoints(goldRushState.questStats));
  }
  const characterId = betaState.selectedCharacter;
  const previousTrophies = betaState.characterTrophies[characterId] || 0;
  const wasKnockout = goldRushState.mode === "knockout";
  if (wasKnockout) { cancelUltimateAim(); blueDashState = null; }
  if (wasKnockout && !duoRing && !abandoned) {
    betaState.knockout ??= { games: 0, wins: 0, losses: 0 };
    betaState.knockout.games++;
    betaState.knockout[playerWon ? "wins" : "losses"]++;
  }
  let trophyDelta = abandoned ? 0 : playerWon ? 8 : -2;
  if (goldRushState.mode === "soccer") {
    betaState.soccerKick.games += 1;
    if (playerWon) {
      betaState.soccerKick.wins += 1;
      betaState.daily.pendingRewards = (betaState.daily.pendingRewards || 0) + 1;
      playOrderVictoryEffect();
    } else betaState.soccerKick.losses += 1;
  } else if (goldRushState.mode === "showdown") {
    const rank = THREE.MathUtils.clamp(Math.floor(Number(showdownRank) || (playerWon ? 1 : 10)), 1, 10);
    const placedInTopFour = rank <= 4;
    if (placedInTopFour) {
      betaState.showdownWinStreak += 1;
      betaState.oneVsOne.wins += 1;
      betaState.characterShowdownWins[characterId] = (betaState.characterShowdownWins[characterId] || 0) + 1;
      betaState.daily.pendingRewards = (betaState.daily.pendingRewards || 0) + 1;
      betaState.orderEvent.progress = Math.min(100, betaState.orderEvent.progress + 1);
      playOrderVictoryEffect();
    } else {
      betaState.showdownWinStreak = 0;
      betaState.oneVsOne.losses += 1;
    }
    // SHOWDOWN+: 최종 등수는 생존 순위 그대로 두고, 처치 점수는 트로피에만 가산한다
    const showdownKills = Math.max(0, Math.floor(goldRushState.kills) || 0);
    const killBonus = goldRushState.showdownPlus ? showdownKills * SHOWDOWN_PLUS_KILL_SCORE : 0;
    if (goldRushState.showdownPlus) {
      betaState.characterShowdownKills[characterId] = (betaState.characterShowdownKills[characterId] || 0) + showdownKills;
      betaState.bestShowdownKills = Math.max(betaState.bestShowdownKills || 0, showdownKills);
    }
    trophyDelta = calcShowdownTrophyChange(rank) + calcShowdownStreakBonus(betaState.showdownWinStreak) + killBonus;
    message = `${rank}위 · ${placedInTopFour ? "승리" : "패배"}${goldRushState.showdownPlus ? ` · 처치 ${showdownKills}` : ""}`;
  } else if (playerWon) {
    betaState.daily.pendingRewards = (betaState.daily.pendingRewards || 0) + 1;
    playOrderVictoryEffect();
  }
  if (goldRushState.mode === "soccer" || goldRushState.mode === "gemGrab") betaSfx.play(playerWon ? "win" : "lose");
  // Official Season 1: battle pass XP every match; ranked matches move rank points instead of trophies.
  const officialNote = officialUi && goldRushState.active && !aiDuel ? officialUi.matchEnded({ won: goldRushState.mode === 'showdown' ? Number(showdownRank || (playerWon ? 1 : 10)) <= 4 : playerWon, draw: message.includes('무승부'), abandoned, ranked: !!goldRushState.ranked, mode: playedMode, character: betaState.selectedCharacter }) : '';
  if (goldRushState.ranked) trophyDelta = 0;
  if (officialNote) setTimeout(() => showToast(officialNote), 1500);
  betaState.characterTrophies[characterId] = Math.max(0, previousTrophies + trophyDelta);
  saveBetaState();
  goldRushState.ended = true;
  goldRushState.ranked = false;
  rankedMatchEnded();
  // 경기 종료 후 로비에서는 사망/부활 대기 상태를 이어받지 않는다.
  goldRushState.active = false;
  goldRushState.dead = false;
  goldRushState.respawnAt = 0;
  goldRushState.health = goldRushState.maxHealth;
  goldRushState.ammo = goldRushState.maxAmmo;
  goldRushState.reloadTimer = 0;
  goldRushState.invulnerableUntil = clock.elapsedTime + 2;
  canvas.dataset.playerGoldRushHealth = String(goldRushState.health);
  document.body.classList.remove("temple-countdown-final");
  goldRushState.winCountdownStartedAt = null;
  playerGoldRushHealthBar.visible = false;
  goldRushPlayerPanel.classList.add("hidden");
  goldRushStatusEl.textContent = message;
  const appliedTrophyDelta = betaState.characterTrophies[characterId] - previousTrophies;
  const trophyDeltaLabel = appliedTrophyDelta > 0 ? `+${appliedTrophyDelta}` : String(appliedTrophyDelta);
  showToast(aiDuel ? message : `${message} · 🏆 ${trophyDeltaLabel}`);
  clearGoldRushBots();
  goldMine.visible = false;
  knockoutArena.visible = false;
  document.getElementById("knockout-exit").classList.add("hidden");
  gemArena.visible = false;
  chopWoodArena.visible = false;
  goldArena.visible = false; activeEventLayout=null;
  chopWoodHud.classList.add("hidden");
  playerAxe.visible = false;
  respawnOverlay.classList.add("hidden");
  goldRushHud.classList.add("hidden");
  currentArenaMode = "lobby";
  iceCreamShowdownMap.visible = false;
  soccerArena.visible = false;
  map.visible = true;
  alphaBoss.visible = true;
  for (const target of testTargets) if (!target.userData.goldRushBot) target.visible = true;
  player.visible = true;
  initialSpawnPoint.set(
    TRAINING_TELEPORT_POINT.x,
    TRAINING_TELEPORT_POINT.y,
    TRAINING_TELEPORT_POINT.z,
  );
  trainingMusicOn = false;
  resetPlayer();
  if (wasKnockout && !abandoned) showKnockoutResult(message);
  else if (playerWon) showDailyRewardReveal();
  if (completedRecord) betaRecords.result(completedRecord,wasKnockout && !abandoned);
  // Knockout has its own replay button; the other modes go straight into another match of the lobby's mode.
  if (completedRecord && IS_OFFICIAL_SEASON && !wasKnockout && !wasRanked && !abandoned) {
    const again = Object.assign(document.createElement("button"), { type: "button", textContent: "다시 플레이" });
    const lobbyButton = document.querySelector("[data-lobby-play]");
    // The public lobby also picks the rotation map; the test page has no such button and starts the same mode itself.
    again.addEventListener("click", () => { closeBetaModal(); if (lobbyButton) lobbyButton.click(); else startGoldRush(playedMode, playedPlus); });
    modalContent.querySelector("[data-record-view]")?.before(again, " ");
  }
}

// 베타 자체 경기장: 메인 페이지나 계정에 의존하지 않는다.
const chopWoodArena = new THREE.Group();
chopWoodArena.visible = false;
scene.add(chopWoodArena);
const chopWoodSolids = [];
function chopBox(x,z,w,h,d,color,wall=false) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshStandardMaterial({color,roughness:.9}));
  mesh.position.set(x,wall ? 1.5+h/2 : 0,z);
  mesh.receiveShadow = true; mesh.castShadow = wall;
  chopWoodArena.add(mesh);
  chopWoodSolids.push({x,z,halfW:w/2,halfD:d/2,top:wall ? 1.5+h : h/2,walkable:!wall,mesh});
  if (wall) applyBetaWallModel(mesh,w,h,d,canvas);
}
chopBox(0,0,30,3,60,0x628749);
for (const [x,z,w,d] of [[-15.3,0,.6,60.6],[15.3,0,.6,60.6],[0,-30.3,30,.6],[0,30.3,30,.6],...CHOP_WOOD_COVER]) chopBox(x,z,w,2.6,d,0x796249,true);
const chopWoodTrees = {};
for (const [team,z,color] of [["a",-25,0x459ee4],["b",25,0xee6956]]) {
  const tree = new THREE.Group(); tree.position.set(0,1.5,z);
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(.55,.85,3.8,10),new THREE.MeshStandardMaterial({color:0x805333}));
  trunk.position.y=1.9; tree.add(trunk);
  for (let i=0;i<3;i++) {
    const crown = new THREE.Mesh(new THREE.ConeGeometry(2.3-i*.45,2.8,9),new THREE.MeshStandardMaterial({color:0x246b3a+i*0x080800}));
    crown.position.y=3.5+i*1.35; crown.castShadow=true; tree.add(crown);
  }
  const banner = new THREE.Mesh(new THREE.BoxGeometry(.8,1.2,.12),new THREE.MeshStandardMaterial({color}));
  banner.position.set(0,2.3,-.65); tree.add(banner);
  chopWoodArena.add(tree);
  // Deliberately not a combat target: only the axe timer can reduce tree health.
  chopWoodTrees[team]={x:0,z,health:100,mesh:tree};
}
for (const [x,z] of [[-10,0],[10,0],[0,-10],[0,10]]) {
  for (let i=0;i<7;i++) {
    const bush=new THREE.Mesh(new THREE.IcosahedronGeometry(.7,0),new THREE.MeshStandardMaterial({color:0x3b6e35}));
    bush.userData.eventBaseBush = true; bush.position.set(x+(i%3-1)*.8,1.95,z+(Math.floor(i/3)-1)*.8); chopWoodArena.add(bush);
  }
}
function makeChopAxe() {
  const axe=new THREE.Group();
  const handle=new THREE.Mesh(new THREE.BoxGeometry(.08,.7,.08),new THREE.MeshBasicMaterial({color:0x805333}));
  const blade=new THREE.Mesh(new THREE.BoxGeometry(.4,.24,.09),new THREE.MeshBasicMaterial({color:AXES[0][2]}));
  blade.position.set(.15,.22,0); axe.add(handle,blade); axe.userData.blade=blade; axe.position.y=3.7;
  return axe;
}
const playerAxe=makeChopAxe(); playerAxe.visible=false; player.add(playerAxe);
function updateChopWood(dt) {
  const fighters=[{fighter:goldRushState,position:player.position,team:"a",mesh:player},...goldRushBots.map(bot=>({fighter:bot,position:bot.mesh.position,team:bot.team,mesh:bot.mesh}))];
  for (const {fighter,position,team,mesh} of fighters) {
    const target=chopWoodTrees[team==="a"?"b":"a"];
    const damage=chopTree(fighter,position,target,dt);
    const axe=mesh===player ? playerAxe : (mesh.userData.chopAxe ??= (()=>{const a=makeChopAxe();mesh.add(a);return a;})());
    axe.userData.blade.material.color.setHex(AXES[fighter.axeLevel||0][2]);
    if (fighter.axeLevel===9) axe.userData.blade.material.color.setHSL((clock.elapsedTime*.3)%1,.8,.6);
    axe.rotation.z=fighter.chopTimer ? Math.sin(clock.elapsedTime*8)*.5 : 0;
    if (damage) createDamagePopup(target.mesh.position,damage);
  }
  const a=chopWoodTrees.a.health,b=chopWoodTrees.b.health;
  document.getElementById("chop-tree-health").textContent=`우리 나무 ${a}/100 · 상대 나무 ${b}/100`;
  document.getElementById("chop-axe").textContent=`🪓 ${AXES[goldRushState.axeLevel||0][0]} 도끼 · 처치 ${goldRushState.chopKills||0} · 벌목 ${goldRushState.chopDamage||0}`;
  document.getElementById("chop-progress").value=goldRushState.chopTimer||0;
  goldRushTimerEl.textContent="시간 제한 없음";
  goldRushRivalsEl.textContent="아군 3명 : 적 3명";
  goldRushStatusEl.textContent=goldRushState.chopTimer ? "벌목 중..." : "상대 나무 가까이에서 2초마다 자동 벌목";
  canvas.dataset.chopWoodTreeA=String(a); canvas.dataset.chopWoodTreeB=String(b);
  for (const tree of Object.values(chopWoodTrees)) tree.mesh.scale.y=.8+tree.health/500;
  if (a<=0 || b<=0) {
    const stats=`처치 ${goldRushState.chopKills||0} · 벌목 피해 ${goldRushState.chopDamage||0} · 최고 ${AXES[goldRushState.maxAxeLevel||0][0]} 도끼`;
    endGoldRush(`${b<=0 ? "나무를 파괴했습니다!" : "나무가 파괴되었습니다..."} · ${stats}`,b<=0);
  }
}

const goldArena = new THREE.Group(); goldArena.visible=false; scene.add(goldArena);
const goldArenaSolids=[];
const goldFloor=new THREE.Mesh(new THREE.BoxGeometry(40,3,40),new THREE.MeshStandardMaterial({color:0x937448,roughness:.9}));
goldFloor.position.y=.06; goldArena.add(goldFloor);
goldArenaSolids.push({x:0,z:0,halfW:20,halfD:20,top:1.56,mesh:goldFloor});
let activeEventLayout=null;
function betaEventBushHidden(mesh,observer) {
  return goldRushState.active && activeEventLayout?.bushes.some(r=>insideMapRect(mesh.position.x,mesh.position.z,r))
    && clock.elapsedTime >= (mesh.userData.eventRevealedUntil ?? 0)
    && Math.hypot(mesh.position.x-observer.x,mesh.position.z-observer.z)>3;
}
// Dedicated Halloween arena; no lobby, altar, gold or soccer objects are shared.
const knockoutArena = new THREE.Group();
knockoutArena.name = "knockout-halloween-arena";
knockoutArena.visible = false;
scene.add(knockoutArena);
const knockoutSolids = [];
const knockoutPoison = [];
const knockoutPads = [], knockoutOuterWalls = [];
if (IS_BETA8_TEST) {
  const W = TEAM_ARENA.halfWidth, D = TEAM_ARENA.halfDepth;
  const floor = new THREE.Mesh(new THREE.BoxGeometry(W * 2 + 2, 3, D * 2 + 2), new THREE.MeshStandardMaterial({ color: 0x514062, roughness: .92 }));
  floor.receiveShadow = true; knockoutArena.add(floor);
  knockoutSolids.push({ x: 0, z: 0, halfW: W + 1, halfD: D + 1, top: 1.5, walkable: true, mesh: floor });
  for (const [x,z,w,d] of [[-W-.3,0,.6,D*2+.6],[W+.3,0,.6,D*2+.6],[0,-D-.3,W*2+.6,.6],[0,D+.3,W*2+.6,.6]]) {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(w, 2.6, d), new THREE.MeshStandardMaterial({color:0x40324e,roughness:.9}));
    wall.position.set(x,2.8,z); wall.castShadow = true; knockoutArena.add(wall); knockoutOuterWalls.push(wall);
    knockoutSolids.push({ x,z,halfW:w/2,halfD:d/2,top:4.1,walkable:false,mesh:wall });
    applyBetaWallModel(wall,w,2.6,d,canvas);
  }
  for (let i=0;i<4;i++) {
    const fog = new THREE.Mesh(new THREE.BoxGeometry(1,.04,1),new THREE.MeshBasicMaterial({color:0x98d84d,transparent:true,opacity:.23,depthWrite:false}));
    fog.visible=false; knockoutArena.add(fog); knockoutPoison.push(fog);
  }
  for (const team of ["a","b"]) {
    const pad = new THREE.Mesh(new THREE.BoxGeometry(18,.04,3),new THREE.MeshBasicMaterial({color:team==="a"?0x369aff:0xff674d,transparent:true,opacity:.32}));
    pad.position.set(0,1.53,(team==="a"?-1:1)*TEAM_ARENA.spawnZ); knockoutArena.add(pad); knockoutPads.push(pad);
  }
}

function isKnockoutFrozen() {
  return goldRushState.active && goldRushState.mode === "knockout" && knockoutMatch?.phase !== "fighting";
}

function resetKnockoutRound() {
  cancelUltimateAim(); clearAzureWave(); clearYellowCircuit(); clearCrystalUltimate(); blueDashState=null;
  const transformGauges = beta6TransformGauges();
  clearBeta6RoundCombat(); resetAllUltimateCharges();
  for (const projectile of betaProjectiles.splice(0)) {
    scene.remove(projectile.mesh);
    projectile.mesh.traverse(part => { part.geometry?.dispose(); for(const material of Array.isArray(part.material)?part.material:[part.material]) material?.dispose(); });
  }
  updateGoldRushAttackEffects(Infinity);
  Object.assign(goldRushState,{dead:false,health:goldRushState.maxHealth,ammo:goldRushState.maxAmmo,reloadTimer:0,respawnAt:Infinity,invulnerableUntil:clock.elapsedTime+knockoutRules().countdown,lastDamageAt:clock.elapsedTime});
  if(duoRing)initialSpawnPoint.set(DUO_SPAWNS[0][0],1.55,DUO_SPAWNS[0][1]);else initialSpawnPoint.set(0,1.55,aiDuel?-aiDuel.map.start:-TEAM_ARENA.spawnZ);
  resetPlayer(); player.visible=true;
  knockoutPads.forEach((pad,i)=>{pad.position.z=(i?1:-1)*knockoutField().spawnZ;pad.scale.x=duoRing?.75:1;});
  Object.assign(player.userData,{mintIce:0,mintFrozenUntil:0,slowUntil:0,poisonUntil:0,inMalfunctionZone:false});
  const z0=TEAM_ARENA.spawnZ,positions=aiDuel?[[0,aiDuel.map.start]]:duoRing?DUO_SPAWNS.slice(1):[[-6,-z0],[6,-z0],[-6,z0],[0,z0],[6,z0]];
  goldRushBots.forEach((bot,i)=>{
    const [x,z]=positions[i];
    bot.spawn.set(x,1.55,z);bot.mesh.position.copy(bot.spawn);
    Object.assign(bot,{dead:false,health:bot.maxHealth,ammo:bot.maxAmmo,reloadTimer:0,respawnAt:Infinity,invulnerableUntil:clock.elapsedTime+knockoutRules().countdown});
    Object.assign(bot.mesh.userData,{health:bot.maxHealth,mintIce:0,mintFrozenUntil:0,slowUntil:0,poisonUntil:0,inMalfunctionZone:false,eventRevealedUntil:0});
    bot.mesh.visible=true;bot.marker.material.color.setHex(bot.team==="a"?0x369aff:0xff674d);
    updateGoldRushHealthBar(bot.healthBar,bot.health,bot.maxHealth);
    bot.healthBar.userData.fill.material.color.setHex(bot.team==="a"?0x369aff:0xff674d);
  });
  knockoutPoison.forEach(mesh=>mesh.visible=false);
  respawnOverlay.classList.add("hidden");
  startBeta6BotCombat(transformGauges);
  updateGoldRushHealthBar(playerGoldRushHealthBar,goldRushState.health,goldRushState.maxHealth);
}

function updateKnockoutHud() {
  if (!knockoutMatch) return;
  const m=knockoutMatch, aliveA=goldRushBots.filter(b=>b.team==="a"&&!b.dead).length+(goldRushState.dead?0:1),aliveB=goldRushBots.filter(b=>b.team==="b"&&!b.dead).length;
  goldRushRivalsEl.textContent=aiDuel?`나 ${m.wins.a} : ${m.wins.b} AI`:`BLUE ${m.wins.a} : ${m.wins.b} RED · 생존 ${aliveA} : ${aliveB}`;
  goldRushTimerEl.textContent=m.phase==="fighting"?`${Math.ceil(Math.max(0,knockoutRules().roundSeconds-clock.elapsedTime+m.startedAt))}초`:`${Math.ceil(Math.max(0,m.until-clock.elapsedTime))}`;
  goldRushStatusEl.textContent=m.phase==="countdown"?`${m.round}라운드 준비 · ${Math.ceil(Math.max(0,m.until-clock.elapsedTime))}`:m.phase==="intermission"?`${m.lastWinner===null?(m.lastReason==="timeout"?"시간 종료·무승부":"동시 전멸·무승부"):m.lastWinner==="a"?(aiDuel?"라운드 승리":"BLUE 라운드 승리"):aiDuel?"AI 라운드 승리":"RED 라운드 승리"} · 다음 라운드 준비`:goldRushState.dead?"탈락 · 살아 있는 아군을 관전합니다":clock.elapsedTime-m.startedAt>=KNOCKOUT_RULES.poisonStarts?"독안개가 좁혀옵니다 · 중앙으로 이동하세요":knockoutRevives()?"상대 팀을 모두 쓰러뜨리세요 · 부활은 핑크의 「앙코르!」로만":"상대 팀을 모두 쓰러뜨리세요 · 라운드 중 부활 없음";
  Object.assign(canvas.dataset,{knockoutRound:String(m.round),knockoutPhase:m.phase,knockoutScore:`${m.wins.a}:${m.wins.b}`,knockoutAlive:`${aliveA}:${aliveB}`});
  updateGoldRushCombatHud();
}

function drawKnockoutPoison(elapsed) {
  if(elapsed<knockoutRules().poisonStarts)return;
  const safe=(duoRing?duoSafeArea:knockoutSafeArea)(elapsed),{halfWidth:W,halfDepth:D}=knockoutField();
  const strips=[[-(W+safe.x)/2,0,W-safe.x,D*2],[(W+safe.x)/2,0,W-safe.x,D*2],[0,-(D+safe.z)/2,safe.x*2,D-safe.z],[0,(D+safe.z)/2,safe.x*2,D-safe.z]];
  knockoutPoison.forEach((mesh,i)=>{const[x,z,w,d]=strips[i];mesh.visible=true;mesh.position.set(x,1.57,z);mesh.scale.set(Math.max(.001,w),1,Math.max(.001,d));});
}

function updateKnockout(dt) {
  const m=knockoutMatch;if(!m)return;
  const now=clock.elapsedTime;
  if(m.phase==="fighting") {
    updateGoldRushBots(dt);
    const elapsed=now-m.startedAt,safe=(duoRing?duoSafeArea:knockoutSafeArea)(elapsed);
    if(elapsed>=knockoutRules().poisonStarts) {
      drawKnockoutPoison(elapsed);
      const outside=p=>Math.abs(p.x)>safe.x||Math.abs(p.z)>safe.z;
      // Poison ticks once per second for 10% of max health; shields and damage reduction do not apply.
      if(!goldRushState.dead&&outside(player.position)&&now>=(goldRushState.poisonCloudNext??0)){goldRushState.poisonCloudNext=now+1;damageGoldRushPlayer(goldRushState.maxHealth*.1,true);}
      for(const bot of goldRushBots)if(!bot.dead&&outside(bot.mesh.position)&&now>=(bot.poisonCloudNext??0)){bot.poisonCloudNext=now+1;damageGoldRushBot(bot,bot.maxHealth*.1,false,true);}
    }
  }
  // 앙코르로 곧 부활할 사람이 있으면 라운드가 끝나지 않는다.
  const coming=actor=>!!actor?.encoreReviveAt;
  const fighters=[{team:"a",dead:goldRushState.dead,health:goldRushState.health,maxHealth:goldRushState.maxHealth,reviving:coming(beta6PlayerActor)},...goldRushBots.map(b=>({team:b.team,dead:b.dead,health:b.health,maxHealth:b.maxHealth,reviving:coming(b.combatActor)}))];
  const event=advanceKnockout(m,fighters,now);
  if(event==="next-round")resetKnockoutRound();
  if(event==="round-end")cancelUltimateAim();
  if(event==="match-end") {
    updateKnockoutHud();
    if(aiDuel){const duel=aiDuel,won=m.winner==="a",score=`${m.wins.a} : ${m.wins.b}`;endGoldRush(`AI 대결 ${won?"승리!":"패배"} · ${score}`,false,null,true);showAiDuelResult(duel,won,score);return;}
    endGoldRush(`${knockoutName()} ${m.winner==="a"?"승리!":"패배"} · ${m.wins.a}:${m.wins.b}`,m.winner==="a");
    return;
  }
  if(!goldRushState.dead)faceGoldRushHealthBarToCamera(playerGoldRushHealthBar);
  updateKnockoutHud();
}

const aiDuelName = id => CHARACTERS.find(c => c.id === id)?.name ?? id;
// stage는 단계 번호, 또는 「상대 고르기」에서 고른 캐릭터 이름.
async function startAiDuel(stage) {
  if (goldRushState.active && !goldRushState.ended) { showToast("경기 중에는 시작할 수 없습니다."); return; }
  const free = typeof stage === "string";
  if (!free && !aiDuelOpen(betaState, stage)) { showToast("앞 단계를 먼저 이겨야 합니다."); return; }
  const info = free ? freeDuel(stage) : AI_DUEL_STAGES[stage - 1];
  try {
    const { LEARNED_BRAINS } = await import("./config/learned-brains.js?v=4");
    aiDuelNext = { ...info, id: info.character, brain: LEARNED_BRAINS[info.brain].w, map: aiDuelMap(betaState.official.aiDuel.map) };
  } catch { showToast("AI를 불러오지 못했습니다. 다시 시도해 주세요."); return; }
  startGoldRush("knockout");
}
// 「대응하기」: 지금 고른 캐릭터로 그 단계의 AI를 상대하는 법.
// 레드·그린·블루가 아닌 상대는 기술 설명을 보여 준다.
const aiDuelSkills = id => { const d = BETA_CHARACTERS[id]; return [["일반 공격", d?.basicAttack], ["궁극기", d?.ultimate]].filter(([, v]) => v?.description).map(([label, v]) => `${label}${v.name ? ` 「${v.name}」` : ""}: ${v.description}`); };
const aiDuelTipsHtml = (stage, open = false) => ["red", "green", "blue"].includes(stage.character) ? aiDuelMyTipsHtml(stage, open) : `<details class="ai-duel-tips" style="text-align:left" ${open ? "open" : ""}><summary>상대 기술 보기</summary><ul>${aiDuelSkills(stage.character).map(tip => `<li>${tip}</li>`).join("")}</ul></details>`;
const aiDuelMyTipsHtml = (stage, open) => `<details class="ai-duel-tips" style="text-align:left" ${open ? "open" : ""}><summary>대응하기 · ${aiDuelName(betaState.selectedCharacter)}</summary><ul>${aiDuelTips(betaState.selectedCharacter, stage).map(tip => `<li>${tip}</li>`).join("")}</ul></details>`;
// 맵 고르기: 위에서 내려다본 작은 그림과 함께 보여 준다. 고른 맵은 저장된다.
const aiDuelMapsHtml = () => { const now = aiDuelMap(betaState.official.aiDuel.map); return `<div class="ai-duel-maps" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin:0 0 18px">${AI_DUEL_MAPS.map(m => { const l = m.layout(), rects = (list, color) => list.map(o => `<rect x="${o.z - o.depth / 2}" y="${o.x - o.width / 2}" width="${o.depth}" height="${o.width}" fill="${color}"/>`).join("");
  return `<button type="button" data-ai-map="${m.id}" aria-pressed="${m === now}" style="display:block;text-align:left;padding:10px;border-radius:12px;color:#fff;background:${m === now ? "#7a2b10" : "#24110f"};border:2px solid ${m === now ? "#ffc53d" : "#6b2a22"}"><svg viewBox="-30 -20 60 40" aria-hidden="true" style="display:block;width:100%;border-radius:6px;background:#b98a5a">${rects(l.lakes, "#279fc0")}${rects(l.bushes, "#3b7138")}${rects(l.walls, "#4a3323")}<circle cx="${-m.start}" cy="0" r="1.4" fill="#fff"/><circle cx="${m.start}" cy="0" r="1.4" fill="#e23"/></svg><strong style="display:block;margin:8px 0 4px">${m.icon} ${m.name}${m === now ? " ✓" : ""}</strong><small style="display:block;line-height:1.45;font-weight:400">${m.text}</small></button>`; }).join("")}</div>`; };
async function openAiDuel() {
  if (goldRushState.active && !goldRushState.ended) { showToast("경기 중에는 열 수 없습니다."); return; }
  const { LEARNED_BRAINS } = await import("./config/learned-brains.js?v=4");
  const cleared = betaState.official.aiDuel.cleared;
  modal.classList.remove("hidden"); modalTitle.textContent = "🤖 AI 대결";
  modalContent.innerHTML = `<section class="storybook-intro"><span>스스로 배운 AI와 1대1</span><h2>${cleared} / ${AI_DUEL_STAGES.length}단계 완료</h2><p>단계가 오를수록 더 강한 AI가 나와요. 맵을 고르고 2라운드를 먼저 이기면 승리예요. 가젯과 변신은 쓸 수 없고, 보상은 단계마다 처음 이겼을 때 한 번 받아요. 트로피와 기록은 바뀌지 않아요.</p></section>
    ${aiDuelMapsHtml()}
    <div class="beta-grid">${AI_DUEL_STAGES.map(s => { const done = s.stage <= cleared, open = aiDuelOpen(betaState, s.stage);
      return `<article class="beta-card"><span class="rarity ${s.top ? "legendary" : done ? "rare" : "epic"}">${done ? "완료" : open ? "도전 가능" : "잠김"}</span><h3>${s.stage}단계 · AI ${aiDuelName(s.character)}</h3><p>${LEARNED_BRAINS[s.brain].played.toLocaleString("ko-KR")}판 연습${s.health > 1 ? ` · 체력 ${s.health}배` : ""}</p><p>보상: ${aiDuelRewardText(s)}${done ? " (받음)" : ""}</p>${aiDuelTipsHtml(s)}<button type="button" data-ai-duel="${s.stage}" ${open ? "" : "disabled"}>${done ? "다시 도전" : open ? "도전" : "앞 단계를 이기면 열려요"}</button></article>`; }).join("")}</div>`;
  // 상대 고르기: 두뇌가 있는 모든 캐릭터.
  const rivals = CHARACTERS.filter(c => LEARNED_BRAINS[`${c.id}-2`] && BETA_CHARACTERS[c.id]), beaten = betaState.official.aiDuel.beaten, won = rivals.filter(c => beaten.includes(c.id)).length;
  modalContent.insertAdjacentHTML("beforeend", `<section class="storybook-intro" style="margin-top:22px"><span>상대 고르기</span><h2>${won} / ${rivals.length}명에게 승리</h2><p>캐릭터 ${rivals.length}명이 저마다 스스로 배웠어요. 원하는 상대와 몇 번이든 싸울 수 있고, 보상은 없어요.</p></section>
    <div class="beta-grid">${rivals.map(c => `<article class="beta-card"><span class="rarity ${beaten.includes(c.id) ? "rare" : "epic"}">${beaten.includes(c.id) ? "이긴 상대" : "아직 못 이김"}</span><h3>AI ${aiDuelName(c.id)}</h3><p>${LEARNED_BRAINS[`${c.id}-2`].played.toLocaleString("ko-KR")}판 연습</p>${aiDuelTipsHtml(freeDuel(c.id))}<button type="button" data-ai-rival="${c.id}">대결</button></article>`).join("")}</div>`);
  for (const button of modalContent.querySelectorAll("[data-ai-duel]")) button.onclick = () => startAiDuel(Number(button.dataset.aiDuel));
  for (const button of modalContent.querySelectorAll("[data-ai-rival]")) button.onclick = () => startAiDuel(button.dataset.aiRival);
  const pick = () => { for (const button of modalContent.querySelectorAll("[data-ai-map]")) button.onclick = () => {
    betaState.official.aiDuel.map = button.dataset.aiMap; saveBetaState();
    modalContent.querySelector(".ai-duel-maps").outerHTML = aiDuelMapsHtml(); pick();
    modalContent.querySelector(`[data-ai-map="${betaState.official.aiDuel.map}"]`).focus({ preventScroll: true });
  }; };
  pick();
}
function showAiDuelResult(duel, won, score) {
  const free = !duel.stage, first = won && markAiBeaten(betaState, duel.id), reward = won && !free ? clearAiDuelStage(betaState, duel.stage) : null;
  if (reward || first) saveBetaState();
  const next = won && !free && duel.stage < AI_DUEL_STAGES.length;
  modal.classList.remove("hidden"); modalTitle.textContent = "🤖 AI 대결";
  modalContent.innerHTML = `<section class="storybook-intro"><span>${free ? "상대 고르기" : `${duel.stage}단계`} · AI ${aiDuelName(duel.id)} · ${duel.map.name}</span><h2>${won ? "승리!" : "패배"} · ${score}</h2><p>${reward ? `보상으로 ${aiDuelRewardText(reward)}를 받았어요!` : won ? free ? first ? "처음으로 이긴 상대예요!" : "또 이겼어요!" : "이미 보상을 받은 단계예요." : "다시 도전해 보세요."}</p>${won ? "" : aiDuelTipsHtml(free ? freeDuel(duel.id) : AI_DUEL_STAGES[duel.stage - 1], true)}${reward ? '<button data-ai-stars>별 보상 열기</button> ' : ""}${next ? "<button data-ai-next>다음 단계</button> " : ""}<button data-ai-again>다시 붙기</button> <button data-ai-pick>${free ? "상대 고르기" : "단계 보기"}</button> <button data-ai-lobby>로비로</button></section>`;
  const on = (key, run) => { const button = modalContent.querySelector(`[data-ai-${key}]`); if (button) button.onclick = run; };
  on("stars", () => openPanel("daily")); on("next", () => startAiDuel(duel.stage + 1)); on("again", () => startAiDuel(duel.stage || duel.id)); on("pick", openAiDuel); on("lobby", closeBetaModal);
}

// 듀오 링: 맵을 고르면 바로 시작한다. 짝과 상대는 매번 새로 고른다.
function startDuoRing(map) { duoNext = map; beta6BotRotation = Math.floor(Math.random() * CHARACTERS.length); startGoldRush("knockout"); }
function openDuoRing() {
  if (goldRushState.active && !goldRushState.ended) { showToast("경기 중에는 열 수 없습니다."); return; }
  const rects = (list, color) => list.map(o => `<rect x="${o.z - o.depth / 2}" y="${o.x - o.width / 2}" width="${o.depth}" height="${o.width}" fill="${color}"/>`).join("");
  modal.classList.remove("hidden"); modalTitle.textContent = "👥 듀오 링";
  modalContent.innerHTML = `<section class="storybook-intro"><span>2대2 · 정식 테스트판</span><h2>짝과 함께 상대 둘을 쓰러뜨리세요</h2><p>${DUO_RULES.winsRequired}라운드를 먼저 이기면 승리예요. 라운드는 ${DUO_RULES.roundSeconds}초이고, ${DUO_RULES.poisonStarts}초부터 독 구역이 좁아져요. 라운드 중에는 부활할 수 없고, 짝과 상대는 모두 다른 캐릭터예요.</p></section>
    <div class="beta-grid">${DUO_MAPS.map(m => { const l = m.layout(); return `<article class="beta-card"><h3>${m.icon} ${m.name}</h3><svg viewBox="-20 -15 40 30" aria-hidden="true" style="display:block;width:100%;border-radius:6px;background:#b98a5a">${rects(l.lakes, "#279fc0")}${rects(l.bushes, "#3b7138")}${rects(l.walls, "#4a3526")}</svg><p>${m.text}</p><button type="button" data-duo-map="${m.id}">시작</button></article>`; }).join("")}</div>`;
  for (const button of modalContent.querySelectorAll("[data-duo-map]")) button.onclick = () => startDuoRing(DUO_MAPS.find(m => m.id === button.dataset.duoMap));
}

function showKnockoutResult(message) {
  modal.classList.remove("hidden");modalTitle.textContent=message;
  modalContent.innerHTML=`<section class="storybook-intro"><span>${duoRing?`듀오 링 · ${duoRing.name}`:"KNOCKOUT"} · MATCH COMPLETE</span><h2>BLUE ${knockoutMatch.wins.a} : ${knockoutMatch.wins.b} RED</h2><p>${knockoutRevives()?"2라운드 선승 · 부활은 핑크의 「앙코르!」로만":"2라운드 선승 · 라운드 중 부활 없음"}</p><button data-knockout-again>다시 플레이</button><button data-knockout-lobby>로비로</button></section>`;
  modalContent.querySelector("[data-knockout-again]").onclick=()=>{closeBetaModal();if(duoRing)startDuoRing(duoRing);else startGoldRush("knockout");};
  modalContent.querySelector("[data-knockout-lobby]").onclick=closeBetaModal;
}

const eventArenaRecords=new Map();
function themeSeasonArena(mode,group,geometry,look) {
  const [halfWidth,halfDepth]=mode==="chopWood" ? [15,30] : mode==="soccer" ? [SOCCER_FIELD_HALF,SOCCER_FIELD_HALF] : mode==="showdown" ? [showdownProfile.halfSize,showdownProfile.halfSize]
    : ["knockout","gemGrab"].includes(mode) ? [TEAM_ARENA.halfWidth,TEAM_ARENA.halfDepth] : [20,20];
  // Floor top near a corner of the field (ignores raised pieces such as the gem altar).
  const px=halfWidth-1,pz=halfDepth-1,floors=geometry.filter(s=>s.walkable!==false&&Math.abs(px-s.x)<=s.halfW&&Math.abs(pz-s.z)<=s.halfD).map(s=>s.top);
  const field={halfWidth,halfDepth,floorY:floors.length?Math.max(...floors):1.5,margin:mode==="goldRush"?1.8:1.6};
  if(look==="spring"){themeSpringArena(group,field);addSpringDecor(group,field);return;}
  if(look==="factory"){themeFactoryArena(group,field);addFactoryDecor(group,field);return;}
  themeChampionRingArena(group,{goldWalls:["knockout","showdown","goldRush","chopWood"].includes(mode)});
  addChampionRingDecor(group,field);
}
function prepareBetaEventMap(mode,plus) {
  const key=plus ? "showdownPlus" : mode;
  const group=({knockout:knockoutArena,showdown:iceCreamShowdownMap,soccer:soccerArena,gemGrab:gemArena,chopWood:chopWoodArena,goldRush:goldArena})[mode];
  const geometry=getArenaSolids();
  let record=eventArenaRecords.get(group);
  if(!record){
    const half=mode==="chopWood" ? [15,30] : mode==="showdown" ? [showdownProfile.halfSize,showdownProfile.halfSize] : ["knockout","gemGrab"].includes(mode) ? [TEAM_ARENA.halfWidth,TEAM_ARENA.halfDepth] : [20,20];
    const walls=geometry.filter(s=>s.top>2 && Math.abs(s.x)<half[0]-1 && Math.abs(s.z)<half[1]-1);
    geometry.filter(s=>s.top>2).forEach(s=>s.walkable=false);
    record={walls,bushes:group.children.filter(m=>m.userData.eventBaseBush),overlay:new THREE.Group()};
    group.add(record.overlay); eventArenaRecords.set(group,record);
  }
  const index=Number(document.getElementById("beta-event-map-variant").value);
  geometry.splice(0,geometry.length,...geometry.filter(s=>!s.eventTerrain));
  for(const m of record.overlay.children){m.userData.disposed=true;m.traverse(part=>{if(part.isInstancedMesh)part.dispose();});m.geometry?.dispose();m.material?.dispose();} record.overlay.clear();
  for(const wall of record.walls){wall.mesh.visible=index===0;const i=geometry.indexOf(wall);if(index!==0 && i>=0)geometry.splice(i,1);else if(index===0 && i<0)geometry.push(wall);}
  record.bushes.forEach(m=>m.visible=index===0);
  const reserved=mode==="chopWood" ? [[0,-25,4],[0,25,4],...[-8,0,8].flatMap(x=>[[x,-28,2],[x,28,2]])]
    : mode==="soccer" ? [[0,0,3],[-6,-12,2],[6,-12,2],[-7,12,2],[0,12,2],[7,12,2],[0,-14,2]]
    : mode==="knockout" || mode==="gemGrab" ? TEAM_ARENA_RESERVED[mode]
    : [[0,15,2],[0,0,3],...Array.from({length:9},(_,i)=>[Math.sin(i*Math.PI*2/9)*9,Math.cos(i*Math.PI*2/9)*9,1.4])];
  if(mode==="showdown")for(const point of reserved){point[0]*=showdownProfile.scale;point[1]*=showdownProfile.scale;}
  activeEventLayout=["knockout","gemGrab"].includes(mode) ? (IS_OFFICIAL_SEASON ? plazaArenaMap(mode,index) : teamArenaMap(mode,index)) : eventMap(key,index,mode==="chopWood" ? 15:mode==="soccer" ? SOCCER_FIELD_HALF:mode==="showdown" ? showdownProfile.halfSize:20,mode==="chopWood" ? 30:mode==="soccer" ? SOCCER_FIELD_HALF:mode==="showdown" ? showdownProfile.halfSize:20,reserved);
  // Beta Knockout map 4: river canyon, drawn in beta-canyon-map.js.
  if(!IS_OFFICIAL_SEASON&&mode==="knockout"&&index===3)activeEventLayout=canyonKnockoutMap();
  // Drawn maps (list numbers 4+, beta and official), see drawn-event-maps.js. Hot Zone runs on the Gem Grab arena.
  const drawn=drawnEventMap(goldRushState.hotZone?"hotZone":mode,index);
  if(drawn)activeEventLayout=drawn;
  if(aiDuel||duoRing)activeEventLayout=(aiDuel?.map??duoRing).layout();
  if(mode==="showdown")activeEventLayout.navigationStep=showdownProfile.navigationStep;
  const addWall=(r, allowBreak=false)=>{
    const m=new THREE.Mesh(new THREE.BoxGeometry(r.width,2.6,r.depth),new THREE.MeshStandardMaterial({color:0x9b7952,roughness:.9}));
    m.userData.eventTerrain=true;m.position.set(r.x,2.86,r.z);m.castShadow=true;m.receiveShadow=true;record.overlay.add(m);
    const maroonBreakable = allowBreak ? maroonBreakableWall(r) : null;
    geometry.push({x:r.x,z:r.z,halfW:r.width/2,halfD:r.depth/2,top:4.16,walkable:false,eventTerrain:true,mesh:m,maroonBreakable});
    applyBetaWallModel(m,r.width,2.6,r.depth,canvas);
  };
  maroonBrokenWalls = []; rankedGuestBrokenWalls = [];
  activeEventLayout.walls.forEach(wall => addWall(wall, true));
  if(mode==="goldRush") for(const r of [{x:-20.3,z:0,width:.6,depth:40.6},{x:20.3,z:0,width:.6,depth:40.6},{x:0,z:-20.3,width:40,depth:.6},{x:0,z:20.3,width:40,depth:.6}])addWall(r);
  if(duoRing)DUO_BORDER.forEach(wall=>addWall(wall));
  for(const r of activeEventLayout.lakes){
    const m=new THREE.Mesh(new THREE.BoxGeometry(r.width,.08,r.depth),new THREE.MeshStandardMaterial({color:0x279fc0,transparent:true,opacity:.85}));
    m.position.set(r.x,1.65,r.z);record.overlay.add(m);
    geometry.push({x:r.x,z:r.z,halfW:r.width/2,halfD:r.depth/2,top:1.65,walkable:false,eventTerrain:true,mesh:m});
  }
  for(const r of activeEventLayout.bushes){
    const cols=Math.ceil(r.width/.8),rows=Math.ceil(r.depth/.8),m=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.65,0),new THREE.MeshStandardMaterial({color:0x3b7138,roughness:1}),cols*rows),matrix=new THREE.Matrix4();
    let i=0;for(let x=0;x<cols;x++)for(let z=0;z<rows;z++){matrix.makeTranslation(r.x-r.width/2+(x+.5)*r.width/cols,2,r.z-r.depth/2+(z+.5)*r.depth/rows);m.setMatrixAt(i++,matrix);}m.castShadow=true;record.overlay.add(m);
  }
  // Season look: colours plus decor outside the field (visual only, no solids). 정식 시즌 1-3 is the factory, before that
  // 「챔피언의 링」, from 1-4 the spring market. Factory and spring maps keep their own look whenever they are played (the test page lists them already).
  // A wall across the centre (먹자골목) stands on the Gem Grab altar: hide it there.
  const altar=mode==="gemGrab" ? gemArena.getObjectByName("gem-altar") : null;
  if(altar)altar.visible=!activeEventLayout.walls.some(r=>Math.abs(r.x)<=r.width/2&&Math.abs(r.z)<=r.depth/2);
  const look=IS_OFFICIAL_SEASON&&drawn?.theme?drawn.theme:OFFICIAL_THEME_1_3?"factory":OFFICIAL_THEME_1_4?"spring":OFFICIAL_THEME_1_2?"ring":null;
  if(look)themeSeasonArena(mode,group,geometry,look);
  if(IS_OFFICIAL_SEASON&&drawn?.theme==="spring")dressSpringMap(record.overlay,geometry.filter(s=>s.eventTerrain&&s.top>2),activeEventLayout.bushes);
  // Include the original map walls in navigation without replacing their visuals.
  if (index === 0 && mode !== "knockout") {
    const originalWalls = record.walls.map(s => {
      const rect = {x:s.x,z:s.z,width:s.halfW*2,depth:s.halfD*2};
      s.maroonBreakable = maroonBreakableWall(rect);
      return rect;
    });
    activeEventLayout.walls = [...originalWalls, ...activeEventLayout.walls];
  }
  if(index===0 && mode==="chopWood")activeEventLayout.bushes=[[-10,0],[10,0],[0,-10],[0,10]].map(([x,z])=>({x,z,width:2.4,depth:2.4}));
  if(mode==="showdown" && IS_BETA8_TEST)activeEventLayout.walls.push(...geometry.filter(s=>s.mesh.userData.showdownBoundary).map(s=>({x:s.x,z:s.z,width:s.halfW*2,depth:s.halfD*2})));
  canvas.dataset.eventMap=activeEventLayout.id;canvas.dataset.eventMapWalls=String(activeEventLayout.walls.length);canvas.dataset.eventMapBushes=String(activeEventLayout.bushes.length);
}

function startGoldRush(mode = "goldRush", showdownPlus = false, ranked = false) {
  if (!ranked && rankedSession?.queued) rankedSession.cancel();
  // Official Season 1: only modes in the current rotation start (Showdown always, Showdown+ in the last week).
  const rotationMode = mode === "showdown" && showdownPlus ? "showdownPlus" : mode;
  const duel = aiDuelNext, duo = IS_OFFICIAL_TEST ? duoNext : null; aiDuelNext = duoNext = null;
  if (IS_OFFICIAL_SEASON && !ranked && !duel && !duo && !modeOpen(rotationMode)) { showToast(`${MODE_NAMES[rotationMode] ?? mode}은(는) 지금 로테이션에 없습니다.`); return; }
  // Hot Zone runs on the Gem Grab arena, teams and respawns, with zones instead of gems.
  const hotZone = mode === "hotZone";
  if (hotZone) mode = "gemGrab";
  if (mode === "knockout" && !IS_BETA8_TEST) return;
  if (IS_BETA8_TEST && goldRushState.active && !goldRushState.ended) endGoldRush('중도 이탈',false,null,true);
  aiDuel = duel; duoRing = duo;
  closeBetaModal();
  respawnShields.clear();
  knockoutMatch = mode === "knockout" ? createKnockoutMatch(clock.elapsedTime, knockoutRules()) : null;
  knockoutArena.visible = mode === "knockout";
  knockoutOuterWalls.forEach(wall => wall.visible = !duoRing); // 듀오 링은 안쪽에 제 벽을 세운다
  document.getElementById("knockout-exit").classList.toggle("hidden", mode !== "knockout");
  clearAzureWave();
  clearYellowCircuit();
  // 이전 경기의 공격이 새 경기에서 피해를 주거나 궁극기를 충전하지 않도록 정리한다.
  for (const projectile of betaProjectiles.splice(0)) {
    scene.remove(projectile.mesh);
    projectile.mesh.traverse((part) => {
      part.geometry?.dispose();
      if (Array.isArray(part.material)) part.material.forEach((material) => material.dispose());
      else part.material?.dispose();
    });
  }
  resetAllUltimateCharges();
  // 경기 중에 다른 모드를 바로 시작해도 음악이 남지 않게 여기서 한 번에 고른다.
  const useRingTempo = OFFICIAL_RING_MUSIC && !OFFICIAL_THEME_1_4 && (hotZone || mode === "chopWood" || (["soccer", "goldRush"].includes(mode) && !OFFICIAL_FACTORY_MUSIC));
  const officialTracks = {
    chopWood: beta8MatchBgm.officialChopWood,
    gemGrab: beta8MatchBgm.officialGemGrab,
    soccer: beta8MatchBgm.officialSoccer,
    goldRush: beta8MatchBgm.factoryGoldRush,
  };
  const modeTrack = hotZone ? beta8MatchBgm.hotZone : IS_OFFICIAL_SEASON ? officialTracks[mode] : null;
  setBetaMatchMusic(
    (useRingTempo ? beta8MatchBgm.ringTempo : modeTrack)
      ?? beta8MatchBgm[mode]
      ?? (mode === "gemGrab" ? gemGrabBgm : betaBattleBgm)
  );
  goldRushState.mode = mode;
  goldRushState.ranked = IS_OFFICIAL_SEASON && ranked;
  goldRushState.hotZone = hotZone;
  clearHotZone();
  goldRushState.showdownPlus = mode === "showdown" && showdownPlus;
  const arenaMode = true;
  currentArenaMode = mode;
  prepareBetaEventMap(mode,showdownPlus);
  goldArena.visible = mode === "goldRush";
  iceCreamShowdownMap.visible = mode === "showdown";
  soccerArena.visible = mode === "soccer";
  gemArena.visible = mode === "gemGrab";
  chopWoodArena.visible = mode === "chopWood";
  chopWoodHud.classList.toggle("hidden", mode !== "chopWood");
  playerAxe.visible = mode === "chopWood";
  map.visible = !arenaMode;
  alphaBoss.visible = !arenaMode;
  for (const target of testTargets) if (!target.userData.goldRushBot) target.visible = !arenaMode;
  goldRushState.active = true;
  goldRushState.ended = false;
  goldRushState.gold = 0;
  goldRushState.kills = 0;
  goldRushState.questStats = questStats();
  goldRushState.recordDeaths = 0;
  goldRushState.recordMatch = aiDuel || duoRing ? null : betaRecords?.start(hotZone?'hotZone':mode,betaState.selectedCharacter);
  goldRushState.startedAt = clock.elapsedTime;
  goldRushState.nextSpawnAt = clock.elapsedTime + 2.5;
  goldRushState.winCountdownStartedAt = null;
  goldRushState.dead = false;
  goldRushState.invulnerableUntil = clock.elapsedTime + 2;
  goldRushState.mineGoldAvailable = true;
  goldRushState.mineGoldRespawnAt = 0;
  goldRushState.maxHealth = officialHealth(BETA_CHARACTERS[betaState.selectedCharacter]?.maxHealth || 6000);
  goldRushState.health = goldRushState.maxHealth;
  goldRushState.maxAmmo = BETA_CHARACTERS[betaState.selectedCharacter]?.maxAmmo || 3;
  goldRushState.ammo = goldRushState.maxAmmo;
  goldRushState.reloadTimer = 0;
  goldRushState.reloadDuration = BETA_CHARACTERS[betaState.selectedCharacter]?.reloadDuration || 0.5;
  canvas.dataset.goldRushDroppedGoldTotal = "0";
  const playerSpawn = mode === "showdown" && IS_BETA8_TEST
    ? safeShowdownSpawn(activeEventLayout, { x: 0, z: showdownProfile.playerSpawnZ })
    : { x: 0, z: mode === "chopWood" ? -28 : 15 };
  initialSpawnPoint.set(playerSpawn.x, 1.7, playerSpawn.z);
  resetPlayer();
  player.visible = true;
  playerGoldRushHealthBar.visible = true;
  updateGoldRushHealthBar(playerGoldRushHealthBar, goldRushState.health, goldRushState.maxHealth);
  canvas.dataset.playerGoldRushHealth = String(goldRushState.health);
  const collectionMode = mode === "goldRush";
  goldMine.visible = collectionMode;
  goldMineCrystal.visible = collectionMode;
  goldRushHud.classList.remove("hidden");
  goldRushPlayerPanel.classList.remove("hidden");
  renderGoldRushAmmoFan(goldRushState.maxAmmo);
  respawnOverlay.classList.add("hidden");
  goldRushToggle.textContent = mode === "goldRush" ? "골드 러쉬 재시작" : "골드 러쉬 시작";
  gemGrabToggle.textContent = mode === "gemGrab" && !hotZone ? "젬 그랩 재시작" : "젬 그랩 시작";
  const hotZoneToggle = document.getElementById("hot-zone-toggle");
  if (hotZoneToggle) hotZoneToggle.textContent = hotZone ? "핫 존 재시작" : "핫 존 시작";
  showdownToggle.textContent = mode === "showdown" && !showdownPlus ? "쇼다운 재시작" : "쇼다운 시작";
  showdownPlusToggle.textContent = mode === "showdown" && showdownPlus ? "쇼다운+ 재시작" : "쇼다운+ 시작";
  soccerToggle.textContent = mode === "soccer" ? "SOCCER KICK 재시작" : "SOCCER KICK 시작";
  for (let i = goldPickups.length - 1; i >= 0; i -= 1) removeGoldPickup(i);
  createGoldRushBots();
  if (mode === "knockout") {
    resetKnockoutRound();
    goldRushHud.querySelector("strong").textContent = aiDuel ? `AI 대결${aiDuel.stage ? ` ${aiDuel.stage}단계` : ""} · ${aiDuelName(aiDuel.id)} · ${aiDuel.map.name}` : duoRing ? `듀오 링 · 2대2 · ${duoRing.name}` : "KNOCKOUT · 3v3 · 2라운드 선승";
    goldCountEl.parentElement.style.display = "none";
    canvas.dataset.betaMode = "knockout";
    updateKnockoutHud();
  } else if (mode === "chopWood") {
    for (const tree of Object.values(chopWoodTrees)) { tree.health = 100; tree.mesh.scale.setScalar(1); }
    [goldRushState, ...goldRushBots].forEach(fighter => { resetAxe(fighter); fighter.chopDamage = 0; fighter.chopKills = 0; fighter.maxAxeLevel = 0; });
    const spawns = [[-8,-28],[8,-28],[-8,28],[0,28],[8,28]];
    goldRushBots.forEach((bot,i) => { bot.spawn.set(spawns[i][0],1.55,spawns[i][1]); bot.mesh.position.copy(bot.spawn); bot.combatActor.x = bot.spawn.x; bot.combatActor.z = bot.spawn.z; });
    goldRushHud.querySelector("strong").textContent = "CHOP WOOD · 3v3";
    goldCountEl.parentElement.style.display = "none";
    canvas.dataset.betaMode = "chop-wood";
    updateChopWood(0);
  } else if (mode === "soccer") {
    soccerState.scoreA = 0; soccerState.scoreB = 0; soccerState.overtime = false;
    soccerState.lastKick = "a"; soccerState.lastKicker = "bot"; soccerState.playerKickReadyAt = 0;
    resetSoccerBall();
    initialSpawnPoint.set(0, 1.7, -14);
    const spawns = [[-6,-12],[6,-12],[-7,12],[0,12],[7,12]];
    goldRushBots.forEach((bot, index) => { bot.spawn.set(spawns[index][0], 1.62, spawns[index][1]); });
    resetSoccerPositions();
    startSoccerFreeze();
    goldRushHud.querySelector("strong").textContent = "SOCCER KICK";
    goldCountEl.parentElement.style.display = "none";
    goldRushStatusEl.textContent = "공 근처에선 차고, 멀리선 공격하세요";
    goldRushTimerEl.textContent = formatSoccerClock(180);
    goldRushRivalsEl.textContent = "BLUE 0 : 0 RED";
    soccerToggle.textContent = "SOCCER KICK 재시작";
    canvas.dataset.betaMode = "soccer-kick";
  } else if (mode === "showdown") {
    goldRushHud.querySelector("strong").textContent = goldRushState.showdownPlus ? "SHOWDOWN+" : IS_OFFICIAL_SEASON ? "SHOWDOWN" : IS_BETA7_TEST ? "ROYAL TOMB SHOWDOWN" : "ICE CREAM SHOWDOWN";
    goldCountEl.parentElement.style.display = "none";
    goldRushTimerEl.textContent = goldRushState.showdownPlus ? "처치 0" : "생존";
    goldRushRivalsEl.textContent = "10명 생존";
    goldRushStatusEl.textContent = goldRushState.showdownPlus ? `처치 1회당 🏆+${SHOWDOWN_PLUS_KILL_SCORE} · 마지막 1명까지 생존` : "마지막 1명까지 살아남으세요";
    canvas.dataset.betaMode = goldRushState.showdownPlus ? "showdown-plus" : IS_BETA7_TEST ? "royal-tomb-showdown" : "ice-cream-showdown";
  } else if (mode === "gemGrab") {
    gemGrabState.nextGemAt = clock.elapsedTime + GEM_FIRST_SPAWN_DELAY;
    gemGrabState.escapeA = null;
    gemGrabState.escapeB = null;
    gemGrabState.spawnedGems = 0;
    resetGemGrabPositions();
    initialSpawnPoint.set(0, GEM_FIELD_Y + 0.13, TEAM_ARENA.spawnZ);
    resetPlayer();
    goldRushHud.querySelector("strong").textContent = IS_OFFICIAL_SEASON ? "GEM GRAB · 3v3" : "GEM GRAB · ANCIENT SEAL";
    const resourceLabel = document.getElementById("season-resource-label");
    if (resourceLabel) resourceLabel.textContent = "우리 팀 젬";
    goldCountEl.parentElement.style.display = "";
    canvas.dataset.betaMode = "ancient-gem-grab";
    if (hotZone) startHotZone(); else { setGemTargetLabel(` / ${GEM_TARGET_COUNT}`); updateGemGrabHud(); }
  } else {
    goldRushHud.querySelector("strong").textContent = "GOLD RUSH";
    const resourceLabel = document.getElementById("season-resource-label");
    if (resourceLabel) resourceLabel.textContent = "보유 금";
    goldCountEl.parentElement.style.display = "";
    canvas.dataset.betaMode = "gold-rush";
    updateGoldRushHud();
  }
}

function killGoldRushPlayer() {
  clearAzureWave();
  if (!goldRushState.active || goldRushState.dead || goldRushState.ended) return;
  if (IS_BETA8_TEST) goldRushState.recordDeaths = (goldRushState.recordDeaths || 0) + 1;
  if (goldRushState.mode === "knockout") {
    goldRushState.health = 0; goldRushState.dead = true;
    goldRushState.respawnAt = Infinity;
    if (beta6PlayerActor) beta6PlayerActor.hp = 0;
    player.visible = false; playerGoldRushHealthBar.visible = false;
    respawnOverlay.classList.add("hidden");
    if (beta6PlayerActor?.encoreReviveAt) showToast("앙코르! 3초 뒤 이 자리에서 부활합니다.");
    updateKnockoutHud();
    return;
  }
  if (goldRushState.mode === "showdown") {
    goldRushState.health = 0;
    goldRushState.dead = true;
    const rank = goldRushBots.filter((bot) => !bot.dead).length + 1;
    endGoldRush("쇼다운 패배", false, rank);
    return;
  }
  dropGoldRushGold(goldRushState, player.position);
  goldRushState.health = 0;
  goldRushState.dead = true;
  goldRushState.respawnAt = clock.elapsedTime + 5;
  if (goldRushState.mode === "chopWood") resetAxe(goldRushState);
  player.visible = false;
  playerGoldRushHealthBar.visible = false;
  respawnOverlay.classList.remove("hidden");
  updateGoldRushHud();
}

// 연습용 공격 로봇(비매치 상태)에게 맞아 죽는 경우 전용 사망 처리.
// killGoldRushPlayer()는 매치(active) 전용이라 여기서는 재사용하지 않고,
// 부활 연출만 가볍게 재사용한다.
function killPracticePlayer() {
  if (goldRushState.dead) return;
  goldRushState.health = 0;
  goldRushState.dead = true;
  goldRushState.respawnAt = clock.elapsedTime + 3;
  player.visible = false;
  playerGoldRushHealthBar.visible = false;
  respawnOverlay.classList.remove("hidden");
}
// Preserve an interrupted match before navigation; recovery records it as a zero-point loss.
window.addEventListener('pagehide',()=>{
  if (IS_BETA8_TEST && goldRushState.active && !goldRushState.ended) betaRecords.checkpoint({
    ...goldRushState.questStats, deaths:goldRushState.recordDeaths || 0,
    duration:Math.max(0,clock.elapsedTime-goldRushState.startedAt),
  });
},true);

// updateGoldRush()는 매치가 active일 때만 도는데, 연습 사망은 매치 밖에서
// 일어나므로 매 프레임 별도로 부활 카운트다운을 처리해야 한다.
function updatePracticeRespawn() {
  if (goldRushState.active || !goldRushState.dead) return;
  const remaining = Math.max(0, goldRushState.respawnAt - clock.elapsedTime);
  respawnCountdownEl.textContent = String(Math.ceil(remaining));
  if (remaining > 0) return;
  goldRushState.dead = false;
  grantBetaRespawnProtection(goldRushState, player);
  goldRushState.health = goldRushState.maxHealth;
  goldRushState.ammo = goldRushState.maxAmmo;
  goldRushState.reloadTimer = 0;
  resetPlayer();
  player.visible = true;
  playerGoldRushHealthBar.visible = true;
  updateGoldRushHealthBar(playerGoldRushHealthBar, goldRushState.health, goldRushState.maxHealth);
  canvas.dataset.playerGoldRushHealth = String(goldRushState.health);
  respawnOverlay.classList.add("hidden");
}

function respawnGoldRushPlayer() {
  goldRushState.dead = false;
  grantBetaRespawnProtection(goldRushState, player);
  goldRushState.health = goldRushState.maxHealth;
  goldRushState.ammo = goldRushState.maxAmmo;
  goldRushState.reloadTimer = 0;
  resetPlayer();
  player.visible = true;
  playerGoldRushHealthBar.visible = true;
  updateGoldRushHealthBar(playerGoldRushHealthBar, goldRushState.health, goldRushState.maxHealth);
  canvas.dataset.playerGoldRushHealth = String(goldRushState.health);
  respawnOverlay.classList.add("hidden");
}

function updateGoldRush(dt) {
  if (!goldRushState.active || goldRushState.ended) return;
  if (rankedGuest()) { updateRankedGuest(dt); return; }
  if (goldRushState.mode === "knockout") { updateKnockout(dt); return; }
  faceGoldRushHealthBarToCamera(playerGoldRushHealthBar);
  if (goldRushState.dead) {
    // Soccer Kick: nobody respawns during the goal sequence and no timer shows; the next round revives everyone.
    if (goldRushState.mode === "soccer" && soccerState.pendingReset) respawnOverlay.classList.add("hidden");
    else {
      const remaining = Math.max(0, goldRushState.respawnAt - clock.elapsedTime);
      respawnCountdownEl.textContent = String(Math.ceil(remaining));
      if (remaining <= 0) respawnGoldRushPlayer();
    }
  }
  // 한 발만 써도 곧바로 채워진다. 공격 쿨다운과 무관하게 진행한다.
  if (!BETA_CHARACTERS[betaState.selectedCharacter]?.noAutomaticReload && !goldRushState.dead && goldRushState.ammo < goldRushState.maxAmmo && !(beta6Combat)) {
    goldRushState.reloadTimer += dt;
    let reloaded = false;
    while (goldRushState.reloadTimer >= goldRushState.reloadDuration && goldRushState.ammo < goldRushState.maxAmmo) {
      goldRushState.reloadTimer -= goldRushState.reloadDuration;
      goldRushState.ammo += 1;
      reloaded = true;
    }
    if (reloaded) updateGoldRushCombatHud();
  } else if (goldRushState.ammo >= goldRushState.maxAmmo) {
    goldRushState.reloadTimer = 0;
  }
  updateGoldRushBots(dt);
  if (!goldRushState.active || goldRushState.ended) return;
  if (goldRushState.mode === "chopWood") { updateChopWood(dt); return; }
  if (goldRushState.mode === "soccer") { updateSoccer(dt); return; }
  if (goldRushState.mode === "gemGrab") { updateGemGrab(dt); return; }
  if (goldRushState.mode === "showdown") {
    const survivors = goldRushBots.filter((bot) => !bot.dead).length + (goldRushState.dead ? 0 : 1);
    goldRushRivalsEl.textContent = `${survivors}명 생존`;
    if (goldRushState.showdownPlus) {
      goldRushTimerEl.textContent = `처치 ${goldRushState.kills}`;
      goldRushStatusEl.textContent = `처치 1회당 🏆+${SHOWDOWN_PLUS_KILL_SCORE} · 마지막 1명까지 생존`;
    } else {
      goldRushStatusEl.textContent = "마지막 1명까지 살아남으세요";
    }
    if (!goldRushState.dead && survivors === 1) {
      endGoldRush("쇼다운 승리!", true, 1);
    }
    return;
  }
  if (!goldRushState.mineGoldAvailable && clock.elapsedTime >= goldRushState.mineGoldRespawnAt) {
    goldRushState.mineGoldAvailable = true;
    goldMineCrystal.visible = true;
  }
  let centralCollector = null;
  if (!goldRushState.dead && Math.hypot(player.position.x - goldMine.position.x, player.position.z - goldMine.position.z) <= 2.4) {
    centralCollector = goldRushState;
  } else {
    centralCollector = goldRushBots.find((bot) => !bot.dead &&
      Math.hypot(bot.mesh.position.x - goldMine.position.x, bot.mesh.position.z - goldMine.position.z) <= 2.4,
    ) || null;
  }
  if (goldRushState.mineGoldAvailable && centralCollector) {
    goldRushState.mineGoldAvailable = false;
    goldRushState.mineGoldRespawnAt = clock.elapsedTime + 1.5;
    goldMineCrystal.visible = false;
    centralCollector.gold += 1;
    canvas.dataset.lastGoldPickup = centralCollector === goldRushState ? "central-mine:player" : `central-mine:ai-${centralCollector.id}`;
    updateGoldRushHud();
  }
  if (clock.elapsedTime >= goldRushState.nextSpawnAt) {
    spawnGoldPickup();
    goldRushState.nextSpawnAt += 1.5;
  }
  for (let i = goldPickups.length - 1; i >= 0; i -= 1) {
    const pickup = goldPickups[i];
    pickup.mesh.rotation.y += dt * 3;
    const dx = pickup.mesh.position.x - player.position.x;
    const dz = pickup.mesh.position.z - player.position.z;
    let collector = !goldRushState.dead && Math.hypot(dx, dz) <= 1.5 ? goldRushState : null;
    if (!collector) {
      collector = goldRushBots.find((bot) => !bot.dead &&
        Math.hypot(pickup.mesh.position.x - bot.mesh.position.x, pickup.mesh.position.z - bot.mesh.position.z) <= 1.2,
      ) || null;
    }
    if (!collector) continue;
    removeGoldPickup(i);
    collector.gold += 1;
    canvas.dataset.lastGoldCollector = collector === goldRushState ? "player" : `ai-${collector.id}`;
    updateGoldRushHud();
  }
  if (goldRushState.gold >= 10) {
    goldRushState.winCountdownStartedAt ??= clock.elapsedTime;
    if (clock.elapsedTime - goldRushState.winCountdownStartedAt >= (goldRushState.mode === "gemGrab" ? 15 : 10)) endGoldRush(goldRushState.mode === "gemGrab" ? "유적 탈출 성공!" : "골드 러쉬 승리!", true);
  } else {
    goldRushState.winCountdownStartedAt = null;
  }
  for (const bot of goldRushBots) {
    if (bot.gold >= 10) {
      bot.winCountdownStartedAt ??= clock.elapsedTime;
      if (clock.elapsedTime - bot.winCountdownStartedAt >= (goldRushState.mode === "gemGrab" ? 15 : 10)) {
        endGoldRush(goldRushState.mode === "gemGrab" ? `${bot.name} 유적 탈출 성공!` : `${bot.name} 골드 러쉬 승리!`);
        return;
      }
    } else {
      bot.winCountdownStartedAt = null;
    }
  }
  if (clock.elapsedTime - goldRushState.startedAt >= 180) {
    const standings = [{ name: "플레이어", gold: goldRushState.gold }, ...goldRushBots.map((bot) => ({ name: bot.name, gold: bot.gold }))];
    standings.sort((a, b) => b.gold - a.gold);
    endGoldRush(`시간 종료 · ${standings[0].name} 승리 (${standings[0].gold}${goldRushState.mode === "gemGrab" ? "젬" : "금"})`, standings[0].name === "플레이어");
    return;
  }
  updateGoldRushHud();
}

const TOUCH_AIM_SCALE = 2.4, touchAimStarts = new Map(), touchAimOrigin = new THREE.Vector3();
addEventListener("pointerdown", event => { if (event.pointerType === "touch") touchAimStarts.set(event.pointerId, { x: event.clientX, y: event.clientY }); }, true);
for (const type of ["pointerup", "pointercancel"]) addEventListener(type, event => { setTimeout(() => touchAimStarts.delete(event.pointerId), 0); }, true);
function groundPointAtPointer(event) {
  const rect = canvas.getBoundingClientRect(), start = touchAimStarts.get(event.pointerId);
  if (start) {
    // Touch: the drag from where the finger landed sets the aim from the character, so it works from any corner.
    const dx = event.clientX - start.x, dy = event.clientY - start.y;
    if (Math.hypot(dx, dy) < TOUCH_AIM_DRAG_THRESHOLD) return null;
    touchAimOrigin.copy(player.position).project(camera);
    manualAimPointer.set(touchAimOrigin.x + dx * TOUCH_AIM_SCALE * 2 / rect.width, touchAimOrigin.y - dy * TOUCH_AIM_SCALE * 2 / rect.height);
  } else manualAimPointer.set(
    ((event.clientX - rect.left) / rect.width) * 2 - 1,
    -((event.clientY - rect.top) / rect.height) * 2 + 1,
  );
  manualAimRaycaster.setFromCamera(manualAimPointer, camera);
  manualAimPlane.constant = -player.position.y;
  return manualAimRaycaster.ray.intersectPlane(manualAimPlane, manualAimPoint);
}

function aimPlayerAtPointer(event, aimKind = "attack") {
  if (!groundPointAtPointer(event)) return false;
  const aimX = manualAimPoint.x - player.position.x;
  const aimZ = manualAimPoint.z - player.position.z;
  const pointerRange = Math.hypot(aimX, aimZ);
  if (betaState.selectedCharacter === "salmon") salmonAimRange = THREE.MathUtils.clamp(pointerRange, 0, salmonMaxAimRange(aimKind === "ultimate"));
  if (betaState.selectedCharacter === "raspberry") raspberryAimRange = THREE.MathUtils.clamp(pointerRange, 0, BETA_CHARACTERS.raspberry.ultimate.castRange);
  if (betaState.selectedCharacter === "hacienda") haciendaAimRange = THREE.MathUtils.clamp(pointerRange, 0, HACIENDA.attackRange);
  if (betaState.selectedCharacter === "olive") oliveAimRange = THREE.MathUtils.clamp(pointerRange, 0, OLIVE.ultimate.range);
  if (betaState.selectedCharacter === "cream") creamAimRange = THREE.MathUtils.clamp(pointerRange, 0, CREAM.attackRange);
  if (pointerRange < 0.25 && betaState.selectedCharacter !== "ivory") return false;
  if (pointerRange > 0.001) player.rotation.y = Math.atan2(aimX, aimZ);
  if (betaState.selectedCharacter === "ivory") {
    if (aimKind === "ultimate") {
      ivoryUltimateAimRange = THREE.MathUtils.clamp(pointerRange, THROW_AIM_MIN_RANGE, BETA_CHARACTERS.ivory.ultimate.castRange);
    } else {
      ivoryAttackAimRange = THREE.MathUtils.clamp(pointerRange, THROW_AIM_MIN_RANGE, BETA_CHARACTERS.ivory.iceCreamRange);
    }
    updateIvoryThrowAimVisuals();
  }
  canvas.dataset.aimMode = "manual";
  canvas.dataset.aimPoint = `${manualAimPoint.x.toFixed(2)},${manualAimPoint.z.toFixed(2)}`;
  return true;
}

// 수동 에임 고정 토글. 꺼두면 좌클릭은 자동 조준 공격이고, 0.5초 이상
// 누르고 있는 동안만 수동 에임이 된다.
aimModeButton.addEventListener("click", () => {
  manualAimActive = !manualAimActive;
  aimModeButton.classList.toggle("active", manualAimActive);
  aimModeButton.setAttribute("aria-pressed", String(manualAimActive));
  updateAimModeLabel();
  canvas.dataset.aimMode = manualAimActive ? "manual" : "auto";
});
const touchControls = createTouchControls({ document, buttons: document.getElementById("crimson-controls"), ultimateButton });
function updateAimModeLabel() {
  aimModeButton.textContent = manualAimActive ? "수동 에임 고정" : document.body.classList.contains("touch-controls") ? "화면 탭 공격 · 밀어서 조준" : "좌클릭 공격 · 드래그해 조준";
}
function applyMobileMode() {
  document.body.classList.toggle("quality-mobile", gameSettings.quality === "mobile");
  touchControls.setActive(TOUCH_DEVICE || gameSettings.quality === "mobile");
  updateAimModeLabel();
}
applyMobileMode();

let ivoryUltimateKeyboardAiming = false;
let directionalUltimateKeyboardAiming = false;
const roomInteractButton = document.getElementById("beta-room-interact");
function availableBetaLobbyRoom() {
  if (!IS_BETA8_TEST || currentArenaMode !== "lobby" || goldRushState.active || goldRushState.dead || modelLoading.blocking || !modal.classList.contains("hidden")) return null;
  return beta8LobbyRoomAt(player.position.x, player.position.z);
}
function interactBetaLobbyRoom() {
  const room = availableBetaLobbyRoom();
  if (!room) return;
  keys.clear();
  roomInteractButton.hidden = true;
  if (room.id === "graveyard") startGoldRush("knockout");
  else openPanel("shop");
}
roomInteractButton.addEventListener("click", interactBetaLobbyRoom);
document.querySelectorAll("[data-lobby-room]").forEach(button => {
  button.hidden = !IS_BETA8_TEST;
  button.addEventListener("click", () => {
    if (!IS_BETA8_TEST || currentArenaMode !== "lobby" || goldRushState.active || modelLoading.blocking || goldRushState.dead) return;
    const room = BETA8_LOBBY_ROOMS.find(item => item.id === button.dataset.lobbyRoom);
    if (!room) return;
    clearLavenderPractice(); clearAzureWave(); clearCrystalUltimate(); keys.clear();
    player.position.set(room.x, room.y + .05, room.z);
    lastSafeLobbyPosition = { x: room.x, z: room.z };
    player.rotation.y = room.id === "graveyard" ? 0 : Math.PI / 2;
    updateLocation();
  });
});
function updateBetaLobbyRoomUI() {
  const room = availableBetaLobbyRoom();
  roomInteractButton.hidden = !room;
  if (room) roomInteractButton.textContent = `${room.name} · ${room.action} [E]`;
  for (const button of document.querySelectorAll("[data-lobby-room]")) button.disabled = currentArenaMode !== "lobby" || goldRushState.active || modelLoading.blocking || goldRushState.dead;
}
addEventListener("keydown", (event) => {
  if (event.target.closest?.("#beta-settings, input, textarea, select")) return; // typing a nickname is not a game key
  keys.add(event.code);
  if (event.repeat || modal.classList.contains("hidden") === false) return;
  if (event.code === "KeyE" && availableBetaLobbyRoom()) {
    event.preventDefault(); interactBetaLobbyRoom(); return;
  }
  if ((event.code === "KeyQ" || event.code === "Space") && betaState.selectedCharacter === "ivory") {
    event.preventDefault();
    ivoryUltimateKeyboardAiming = true;
    ivoryUltimateAiming = true;
    ivoryUltimateAimIndicator.visible = true;
    canvas.dataset.ultimateAim = "keyboard-manual";
  } else if ((event.code === "KeyQ" || event.code === "Space") && DIRECTIONAL_ULTIMATE_CHARACTERS.has(betaState.selectedCharacter)) {
    event.preventDefault();
    directionalUltimateKeyboardAiming = true;
    directionalUltimateAiming = true;
    attackAimIndicator.visible = false;
    mintUltimateAimIndicator.visible = betaState.selectedCharacter === "mint";
    canvas.dataset.ultimateAim = "keyboard-manual";
  } else if (event.code === "Space" || event.code === "KeyQ") {
    event.preventDefault();
    document.getElementById("ultimate-btn").click();
  }
});
addEventListener("keyup", (event) => {
  keys.delete(event.code);
  if (event.code !== "KeyQ" && event.code !== "Space") return;
  if (ivoryUltimateKeyboardAiming) {
    event.preventDefault();
    ivoryUltimateKeyboardAiming = false;
    ivoryUltimateAiming = false;
    ivoryUltimateAimIndicator.visible = false;
    canvas.dataset.ultimateAim = "keyboard-released";
    document.getElementById("ultimate-btn").click();
  } else if (directionalUltimateKeyboardAiming) {
    event.preventDefault();
    directionalUltimateKeyboardAiming = false;
    directionalUltimateAiming = false;
    mintUltimateAimIndicator.visible = false;
    updateAttackAimIndicator();
    canvas.dataset.ultimateAim = "keyboard-released";
    document.getElementById("ultimate-btn").click();
  }
});
function stopHoldAim() {
  holdAiming = false;
  canvas.dataset.aimMode = manualAimActive ? "manual" : "auto";
}

canvas.addEventListener("pointerdown", (event) => {
  dragging = true;
  pointerTravel = 0;
  lastPointerX = event.clientX;
  lastPointerY = event.clientY;
  canvas.setPointerCapture(event.pointerId);
  if (event.button !== 0 || !modal.classList.contains("hidden")) return;
  attackPointerType = event.pointerType || "mouse";
  pressTanTrigger();
});
canvas.addEventListener("pointerup", (event) => {
  dragging = false;
  const wasAiming = holdAiming;
  stopHoldAim();
  if (event.button !== 0 || !modal.classList.contains("hidden")) return;
  if (releaseTanTrigger()) return;
  if (wasAiming) {
    // 수동 에임 유지 후 놓으면 조준한 방향으로 공격
    canvas.dataset.lastAttackInput = "hold-aim";
    performCharacterAttack({ manualAim: aimPlayerAtPointer(event) });
    return;
  }
  canvas.dataset.lastAttackInput = "mouse";
  performCharacterAttack({
    manualAim: manualAimActive ? aimPlayerAtPointer(event) : false,
  });
});
canvas.addEventListener("pointercancel", () => { stopHoldAim(); releaseTanTrigger(); });
canvas.addEventListener("pointermove", (event) => {
  if (!dragging || overview) return;
  const dx = event.clientX - lastPointerX;
  const dy = event.clientY - lastPointerY;
  pointerTravel += Math.hypot(dx, dy);
  const dragThreshold = attackPointerType === "touch"
    ? TOUCH_AIM_DRAG_THRESHOLD : MOUSE_AIM_DRAG_THRESHOLD;
  if (dragging && !holdAiming && pointerTravel >= dragThreshold) {
    holdAiming = true;
    canvas.dataset.aimMode = "hold";
  }
  if ((manualAimActive || holdAiming) && modal.classList.contains("hidden")) aimPlayerAtPointer(event);
  // 수동 에임 중에는 드래그가 시점을 돌리지 않는다 — 카메라는 조준 방향을 따라간다
  if (holdAiming) {
    lastPointerX = event.clientX;
    lastPointerY = event.clientY;
    return;
  }
  if (!matchCameraActive()) {
    yaw -= dx * 0.006;
    pitch = THREE.MathUtils.clamp(pitch + dy * 0.004, 0.25, 1.15);
  }
  lastPointerX = event.clientX;
  lastPointerY = event.clientY;
});
canvas.addEventListener("wheel", (event) => {
  if (matchCameraActive()) return;
  distance = THREE.MathUtils.clamp(distance + event.deltaY * 0.01, 3.5, 24);
}, { passive: true });

// In matches, face the arena centre (where the enemy side is) and turn the orbit camera behind the
// player. Team modes start on either end of the map, so a fixed south-facing camera looked away from the fight.
let cameraSnapPending = false, cameraTurnedForMatch = false;
function faceArenaCentre() {
  const dx = -player.position.x, dz = -player.position.z;
  if (currentArenaMode === "lobby") {
    // Back in the lobby, restore the usual south-facing view once.
    if (cameraTurnedForMatch) { yaw = Math.PI; cameraTurnedForMatch = false; cameraSnapPending = true; }
    return;
  }
  // Your side goes to the bottom of the screen; Showdown spawns anywhere, so it keeps north up.
  matchViewSide = currentArenaMode === "showdown" || Math.abs(player.position.z) < 1 ? 1 : Math.sign(player.position.z);
  yaw = matchViewSide > 0 ? Math.PI : 0;
  cameraTurnedForMatch = true;
  cameraSnapPending = true;
  if (Math.hypot(dx, dz) < 1) return;
  player.rotation.y = Math.atan2(dx, dz);
  cameraSnapPending = true;
}
function resetPlayer() { clearLavenderPractice(); clearAzureWave(); clearCrystalUltimate(); player.position.copy(initialSpawnPoint); player.rotation.y = Math.PI; faceArenaCentre(); updateBetaLobbyMusic(); }
resetPlayer();
document.getElementById("reset-btn").addEventListener("click", () => {
  if (goldRushState.active && goldRushState.mode === "knockout") { showToast(`${knockoutName()} 경기 중에는 훈련장으로 이동할 수 없습니다.`); return; }
  trainingMusicOn = true;
  resetPlayer();
});
goldRushToggle.addEventListener("click", () => startGoldRush("goldRush"));
document.getElementById("knockout-toggle").addEventListener("click", () => startGoldRush("knockout"));
document.getElementById("knockout-exit").addEventListener("click", () => { if(goldRushState.active && goldRushState.mode === "knockout")endGoldRush(`${knockoutName()} 중단`,false,null,true); });
gemGrabToggle.addEventListener("click", () => startGoldRush("gemGrab"));
showdownPlusToggle.addEventListener("click", () => startGoldRush("showdown", true));
showdownToggle.addEventListener("click", () => startGoldRush("showdown"));
soccerToggle?.addEventListener("click", () => startGoldRush("soccer"));
chopWoodOpen.addEventListener("click", () => startGoldRush("chopWood"));
// Official Season 1: a lobby button that goes straight to the training ground (not during a match).
if (IS_OFFICIAL_SEASON) {
  const trainingButton = document.createElement("button");
  trainingButton.type = "button"; trainingButton.id = "training-go"; trainingButton.textContent = "🎯 훈련장 가기";
  document.querySelector(".beta-header .beta-nav")?.prepend(trainingButton);
  trainingButton.addEventListener("click", () => {
    if (goldRushState.active && !goldRushState.ended) { showToast("경기 중에는 훈련장으로 갈 수 없습니다."); return; }
    closeBetaModal();
    initialSpawnPoint.set(TRAINING_TELEPORT_POINT.x, TRAINING_TELEPORT_POINT.y, TRAINING_TELEPORT_POINT.z);
    keys.clear(); trainingMusicOn = true; resetPlayer();
    showToast("훈련장으로 이동했습니다.");
  });
  if (IS_OFFICIAL_TEST) {
    const duelButton = Object.assign(document.createElement("button"), { type: "button", id: "ai-duel-open", textContent: "🤖 AI 대결" });
    trainingButton.after(duelButton);
    duelButton.addEventListener("click", openAiDuel);
    const duoButton = Object.assign(document.createElement("button"), { type: "button", id: "duo-ring-open", textContent: "👥 듀오 링 2대2" });
    duelButton.after(duoButton);
    duoButton.addEventListener("click", openDuoRing);
  }
}
// Official Season 1 rotation: Hot Zone button, open and closed mode buttons, time to the next change.
if (IS_OFFICIAL_SEASON) {
  const style = document.createElement("style");
  style.textContent = ".rotation-closed{opacity:.4;cursor:not-allowed}.mode-rotation-info{align-self:center;padding:0 6px;font-size:12px;color:#cfd8e8}";
  document.head.append(style);
  const hotZoneButton = document.createElement("button");
  hotZoneButton.type = "button"; hotZoneButton.id = "hot-zone-toggle"; hotZoneButton.textContent = "핫 존 시작";
  gemGrabToggle.after(hotZoneButton);
  hotZoneButton.addEventListener("click", () => startGoldRush("hotZone"));
  const rotationInfo = document.createElement("span");
  rotationInfo.id = "mode-rotation-info"; rotationInfo.className = "mode-rotation-info";
  hotZoneButton.after(rotationInfo);
  const buttons = { knockout: document.getElementById("knockout-toggle"), gemGrab: gemGrabToggle, soccer: soccerToggle, goldRush: goldRushToggle,
    chopWood: chopWoodOpen, hotZone: hotZoneButton, showdownPlus: showdownPlusToggle };
  const left = ms => { const s = Math.max(0, Math.floor(ms / 1000)); return `${Math.floor(s / 3600)}시간 ${String(Math.floor(s % 3600 / 60)).padStart(2, "0")}분`; };
  const refresh = () => {
    const now = Date.now(), rotation = activeRotation(now);
    for (const [mode, button] of Object.entries(buttons)) {
      if (!button) continue;
      const open = modeOpen(mode, now);
      button.disabled = !open; button.classList.toggle("rotation-closed", !open);
      button.title = open ? `${MODE_NAMES[mode]} · 지금 열림` : mode === "showdownPlus" ? "쇼다운+는 매달 마지막 주에만 열립니다" : `${MODE_NAMES[mode]} · 다음 로테이션에 열립니다`;
    }
    rotationInfo.textContent = `로테이션: ${rotation.modes.map(mode => MODE_NAMES[mode]).join(" · ")} · 교체까지 ${left(rotation.endsAt - now)}`;
  };
  refresh(); setInterval(refresh, 30000);
}
// Public page lobby (12.1): a Play button with the chosen mode card replaces the sidebar mode buttons and the map list.
// Maps follow the rotation clock (official/lobby-play.js); ranked keeps the server's map. The buttons stay in the page,
// hidden, because match start and end still update them.
var lobbyPlay = null;
if (IS_OFFICIAL_PUBLIC) {
  for (const id of ["chop-wood-open", "gold-rush-toggle", "gem-grab-toggle", "hot-zone-toggle", "showdown-toggle", "showdown-plus-toggle", "soccer-toggle", "knockout-toggle", "knockout-exit", "mode-rotation-info"])
    document.getElementById(id)?.setAttribute("hidden", "");
  const mapVariant = document.getElementById("beta-event-map-variant");
  mapVariant?.closest("label")?.setAttribute("hidden", "");
  document.body.classList.add("lobby-play-active");
  lobbyPlay = createLobbyPlay({ state: betaState, characters: CHARACTERS, title: modalTitle, content: modalContent, toast: showToast,
    isInMatch: () => goldRushState.active && !goldRushState.ended, isRanked: () => !!goldRushState.ranked,
    startMode(mode, mapIndex) {
      if (mapVariant) mapVariant.value = String(mapIndex);
      if (mode === "showdownPlus") startGoldRush("showdown", true); else startGoldRush(mode);
    },
    leaveMatch: () => { if (goldRushState.active && !goldRushState.ended) endGoldRush("경기 나가기", false, null, true); },
    openModes: () => openPanel("modes"), closeModal: closeBetaModal, openCharacters: () => openPanel("characters"),
    selectCharacter: id => selectCharacter(id), startRanked: (mode, id) => startOfficialRanked(mode, id) });
}
chopWoodClose.addEventListener("click", () => endGoldRush("찹 우드 종료", false, null, true));
document.getElementById("test-death-btn").addEventListener("click", () => {
  if (betaState.selectedCharacter === "pink") {
    let marked = 0;
    for (const target of testTargets) {
      if (!target.userData.isAlly) continue;
      target.userData.deadPosition = target.position.clone();
      target.userData.health = 0;
      target.visible = false;
      marked += 1;
    }
    showToast(`앙코르 테스트 · 아군 ${marked}명 쓰러짐`);
    return;
  }
  killGoldRushPlayer();
});
document.getElementById("test-ally-death-btn").addEventListener("click", () => {
  const ally = testTargets.find((target) => target.userData.isAlly && target.visible);
  if (!ally) { showToast("살아있는 아군 없음"); return; }
  ally.userData.deadPosition = ally.position.clone();
  ally.userData.health = 0;
  ally.visible = false;
  createPinkAllyDeathEffect(ally);
});
betaThumbdownEmoteButton?.addEventListener("click", () => {
  showToast("👎 역따봉");
});

document.getElementById("overview-btn").addEventListener("click", (event) => {
  overview = !overview;
  event.currentTarget.textContent = overview ? "플레이 시점" : "전체 보기";
});

function groundHeightAt(x, z) {
  if(currentArenaMode === "lobby" && lobbyStairAt(x,z))return lobbyFloorHeight(x,z);
  let best = -20;
  const arenaSolids = getArenaSolids();
  for (const solid of arenaSolids) {
    if (solid.walkable === false) continue;
    if (Math.abs(x - solid.x) <= solid.halfW && Math.abs(z - solid.z) <= solid.halfD) best = Math.max(best, solid.top);
  }
  return best;
}

function updateBetaLobbyMusic() {
  if (currentArenaMode !== "lobby") return;
  const { x, z } = player.position;
  const inTraining = x < -28 && z >= -28 && z <= 28;
  if (!inTraining) trainingMusicOn = true;
  setBetaMatchMusic(inTraining && trainingMusicOn ? beta8MatchBgm.training : null);
}

function updateBossHealthHud() {
  const visible = currentArenaMode === "lobby" && alphaBoss.visible
    && Math.hypot(player.position.x - alphaBoss.position.x, player.position.z - alphaBoss.position.z) <= 28;
  bossHealthHud.classList.toggle("hidden", !visible);
  if (!visible) return;
  const maximum = alphaBoss.userData.maxHealth;
  const health = THREE.MathUtils.clamp(alphaBoss.userData.health, 0, maximum);
  bossHealthText.textContent = `${Math.ceil(health)} / ${maximum}`;
  bossHealthMeter.setAttribute("aria-valuenow", String(Math.ceil(health)));
  bossHealthFill.style.width = `${health / maximum * 100}%`;
}

function updateLocation() {
  updateBetaLobbyRoomUI();
  updateBetaLobbyMusic();
  if(currentArenaMode!=="lobby" && activeEventLayout){locationName.textContent=activeEventLayout.name;return;}
  if (currentArenaMode === "chopWood") { locationName.textContent = "찹 우드 · 톱밥 숲"; return; }
  if (currentArenaMode === "soccer") {
    locationName.textContent = "사커 경기장";
    return;
  }
  if (currentArenaMode === "gemGrab") {
    locationName.textContent = IS_OFFICIAL_SEASON ? "젬 그랩" : "고대 유적 제단";
    return;
  }
  if (currentArenaMode === "showdown") {
    locationName.textContent = IS_OFFICIAL_SEASON ? "쇼다운" : IS_BETA5_TEST ? "놀이공원 쇼다운" : "아이스크림 쇼다운";
    return;
  }
  const { x, z } = player.position;
  if (IS_OFFICIAL_SEASON) {
    if (OFFICIAL_THEME_1_2) { locationName.textContent = "챔피언의 링"; return; }
    if (OFFICIAL_THEME_1_3) { locationName.textContent = "공장"; return; }
    if (OFFICIAL_THEME_1_4) { locationName.textContent = "봄 장터"; return; }
    locationName.textContent = z < -28 ? "산타 성 관문" : z > 28 ? "눈꽃 결투장" : x < -28 ? "눈사람 훈련장" : x > 28 ? "선물 공방" : "크리스마스 광장";
    return;
  }
  if (IS_BETA8_TEST) {
    locationName.textContent = z < -28 ? "유령 성 관문" : z > 28 ? "달빛 묘지" : x < -28 ? "저주받은 훈련장" : x > 28 ? "호박 작업장" : "할로윈 유령 광장";
    return;
  }
  if (z < -28) locationName.textContent = "포털 관문";
  else if (z > 28) locationName.textContent = "상층 정원";
  else if (x < -28) locationName.textContent = "서쪽 유적 훈련장";
  else if (x > 28) locationName.textContent = "낮은 부두";
  else locationName.textContent = IS_BETA5_TEST ? "컬러 놀이공원" : "베타 광장";
}

const clock = new THREE.Clock();
const cameraTarget = new THREE.Vector3();
const cameraLookTarget = new THREE.Vector3();
let cameraLookInitialized = false;

// 블루처럼 빠른 투사체를 천천히 관찰할 수 있도록 전체 시뮬레이션 속도를 늦춘다
const SLOW_MOTION_SCALE = 0.3;
let slowMotionActive = false;
const slowmoButton = document.getElementById("slowmo-btn");
slowmoButton.addEventListener("click", () => {
  slowMotionActive = !slowMotionActive;
  slowmoButton.classList.toggle("active", slowMotionActive);
  slowmoButton.setAttribute("aria-pressed", String(slowMotionActive));
  slowmoButton.textContent = slowMotionActive ? "슬로우 모드 (켜짐)" : "슬로우 모드";
});

// During a match the menus and side panels hide; Esc shows the top menu again (it has the exit buttons).
let betaMatchUiActive = null;
function updateBetaMatchUi() {
  const inMatch = goldRushState.active && !goldRushState.ended;
  if (inMatch === betaMatchUiActive) return;
  betaMatchUiActive = inMatch;
  document.body.classList.toggle("beta-in-match", inMatch);
  if (!inMatch) document.body.classList.remove("beta-ui-peek");
}
addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || event.repeat || !document.body.classList.contains("beta-in-match")) return;
  document.body.classList.toggle("beta-ui-peek");
});
function animate() {
  requestAnimationFrame(animate);
  updateBetaMatchUi();
  const rawDelta = clock.getDelta();
  if (modelLoading.blocking) { clock.elapsedTime -= rawDelta; renderer.render(scene, camera); return; }
  // A hidden page or a long stall pauses the fight, so pause its clock too (match time, respawns and poison read elapsedTime).
  if (rawDelta > 1) clock.elapsedTime -= rawDelta - 0.04;
  const dt = Math.min(rawDelta, 0.04) * (slowMotionActive ? SLOW_MOTION_SCALE : 1);
  updateLavenderPractice(dt);
  updateSalmonPractice(dt);
  updateRaspberryPractice(dt);
  updateEnginePractice(dt);
  skinEffects.update(dt,[{key:player,characterId:betaState.selectedCharacter,skinId:betaState.selectedSkins[betaState.selectedCharacter],position:player.position,visible:player.visible && !goldRushState.dead}]);
  seasonLobbyDecor?.update(clock.elapsedTime);
  beta8LobbyRooms?.update(clock.elapsedTime);
  salmonPreview?.update(dt);
  respawnShields.update(clock.elapsedTime);
  updateLobbyTransform(dt);
  if (["red", "hacienda", "cream"].includes(betaState.selectedCharacter)) updateAttackAimIndicator();
  const aimId = betaState.selectedCharacter, aimDef = BETA_CHARACTERS[aimId];
  if (ivoryUltimateAiming || directionalUltimateAiming) {
    const u = aimDef.special || aimDef.ultimate;
    const distance = aimId === "olive" ? oliveAimRange : aimId === "salmon" ? salmonAimRange : aimId === "raspberry" ? raspberryAimRange : aimId === "ivory" ? ivoryUltimateAimRange : aimId === "yellow" && yellowUltimateAimPointValid ? player.position.distanceTo(yellowUltimateAimPoint) : aimId === "purple" && purpleUltimateAimPointValid ? player.position.distanceTo(purpleUltimateAimPoint) : u.castRange ?? u.range ?? Infinity;
    betaUltimateGuide.show(ultimateGuide(aimId, aimId === "salmon" ? { ...aimDef, ultimate: { ...u, castRange: salmonMaxAimRange(true) } } : aimDef, {distance, yaw:player.rotation.y}), player.position, player.rotation.y);
    attackAimIndicator.visible=false; ivoryUltimateAimIndicator.visible=false; mintUltimateAimIndicator.visible=false; betaCyanGuide.hide();
  } else {
    betaUltimateGuide.hide();
    if (aimId === "cyan" && attackAimIndicator.visible) { betaCyanGuide.show(attackGuide(aimId,aimDef),player.position,player.rotation.y); attackAimBeam.visible=false; }
    else betaCyanGuide.hide();
  }
  if (redGuardMesh) {
    if (clock.elapsedTime >= redGuardUntil) {
      player.remove(redGuardMesh);
      redGuardMesh.traverse((part) => { part.geometry?.dispose(); part.material?.dispose(); });
      redGuardMesh = null;
      player.userData.redGuardUntil = 0;
      player.userData.redGuardReduction = 0;
    } else {
      redGuardMesh.rotation.y += dt * 0.6;
    }
  }
  if (attackRobot?.visible && !attackRobot.userData.attackDisabled && !goldRushState.active && !goldRushState.ended && !goldRushState.dead && clock.elapsedTime >= attackRobot.userData.nextAttackAt) {
    const distance = Math.hypot(player.position.x - attackRobot.position.x, player.position.z - attackRobot.position.z);
    attackRobot.userData.nextAttackAt = clock.elapsedTime + 2.4;
    if (distance <= 14) {
      attackRobot.lookAt(player.position.x, attackRobot.position.y, player.position.z);
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, distance, 8), new THREE.MeshBasicMaterial({ color: 0xff4c55, transparent: true, opacity: 0.75 }));
      beam.position.copy(attackRobot.position).lerp(player.position, 0.5);
      beam.rotation.z = Math.PI / 2;
      beam.lookAt(player.position);
      scene.add(beam);
      crimsonSlashes.push({ group: beam, mesh: beam, life: 0.18, maxLife: 0.18 });
      const guardReduction = player.userData.redGuardUntil > clock.elapsedTime ? (player.userData.redGuardReduction ?? 0) : 0;
      const robotDamage = 450 * (1 - Math.max(guardReduction,blueShieldReduction()));
      goldRushState.health = Math.max(0, goldRushState.health - robotDamage);
      goldRushState.lastDamageAt = clock.elapsedTime;
      goldRushState.nextRegenAt = clock.elapsedTime + 3;
      updateGoldRushCombatHud();
      createDamagePopup(player.position, robotDamage);
      if (goldRushState.health <= 0) killPracticePlayer();
    }
  }
  if (attackRobot?.userData.healthBar) {
    if (attackRobot.visible && attackRobot.userData.health > 0 && attackRobot.userData.health < attackRobot.userData.maxHealth && clock.elapsedTime - attackRobot.userData.lastCombatAt >= 5 && clock.elapsedTime >= attackRobot.userData.nextRegenAt) {
      attackRobot.userData.health = Math.min(attackRobot.userData.maxHealth, attackRobot.userData.health + attackRobot.userData.maxHealth * 0.1);
      attackRobot.userData.nextRegenAt = clock.elapsedTime + 1;
      updateGoldRushHealthBar(attackRobot.userData.healthBar, attackRobot.userData.health, attackRobot.userData.maxHealth);
    }
    attackRobot.userData.healthBar.visible = attackRobot.visible;
    faceGoldRushHealthBarToCamera(attackRobot.userData.healthBar);
  }
  // AI regenerates by the player's rule: 5 s without taking damage, then 10% of max health per second.
  if (goldRushState.active && !goldRushState.ended && !rankedGuest()) for (const bot of goldRushBots) {
    if (bot.dead || bot.health <= 0 || bot.health >= bot.maxHealth) continue;
    if (clock.elapsedTime - (bot.lastDamageAt ?? -Infinity) < 5 || clock.elapsedTime < (bot.nextRegenAt ?? -Infinity)) continue;
    bot.health = Math.min(bot.maxHealth, bot.health + bot.maxHealth * 0.1);
    bot.nextRegenAt = clock.elapsedTime + 1;
    if (bot.combatActor) bot.combatActor.hp = bot.health;
    bot.mesh.userData.health = bot.health;
    updateGoldRushHealthBar(bot.healthBar, bot.health, bot.maxHealth);
  }
  if (!goldRushState.ended && !rankedGuest() && goldRushState.health > 0 && goldRushState.health < goldRushState.maxHealth && clock.elapsedTime - goldRushState.lastDamageAt >= 5 && clock.elapsedTime >= (goldRushState.nextRegenAt ?? -Infinity)) {
    goldRushState.health = Math.min(goldRushState.maxHealth, goldRushState.health + goldRushState.maxHealth * 0.1);
    goldRushState.nextRegenAt = clock.elapsedTime + 1;
    updateGoldRushCombatHud();
  }
  for (let i = betaProjectiles.length - 1; i >= 0; i -= 1) {
    const projectile = betaProjectiles[i];
    let remove = false;
    let shouldSplitGold = false;
    let shouldSplitCrystal = false;
    let shouldSplitOrange = false;
    let orangeDirectHitTarget = null;
    let shouldBreakVial = false;
    if (projectile.type === "orangePeel" && projectile.phase === "paused") {
      if (clock.elapsedTime < projectile.pauseUntil) continue;
      projectile.phase = "returning";
      projectile.returned = true;
      projectile.hit.clear();
    }
    if (projectile.type === "orangePeel" && projectile.returned) {
      const returnX = player.position.x - projectile.mesh.position.x;
      const returnZ = player.position.z - projectile.mesh.position.z;
      const returnDistance = Math.hypot(returnX, returnZ);
      if (returnDistance <= 0.65) remove = true;
      else {
        projectile.vx = returnX / returnDistance * projectile.speed;
        projectile.vz = returnZ / returnDistance * projectile.speed;
      }
    }
    if (projectile.type === "boomerang" && projectile.returned) {
      const returnX = player.position.x - projectile.mesh.position.x;
      const returnZ = player.position.z - projectile.mesh.position.z;
      const returnDistance = Math.hypot(returnX, returnZ);
      if (returnDistance <= 0.65) {
        remove = true;
      } else {
        const returnSpeed = projectile.speed * projectile.returnSpeedMultiplier;
        projectile.vx = (returnX / returnDistance) * returnSpeed;
        projectile.vz = (returnZ / returnDistance) * returnSpeed;
      }
    }
    const travelDt = projectile.type === "purpleThorn"
      ? Math.min(dt, Math.max(0, projectile.range - projectile.traveled) / Math.max(projectile.speed, 0.001)) : dt;
    const step = Math.hypot(projectile.vx, projectile.vz) * travelDt;
    if (!remove && !projectile.ivoryLandedAt) {
      projectile.mesh.position.x += projectile.vx * travelDt;
      projectile.mesh.position.z += projectile.vz * travelDt;
      if (projectile.returned) projectile.returnTraveled += step;
      else projectile.traveled += step;
      // 독병/아이스크림 투척류는 던지는 무기 — 사거리 중간이 가장 높은 포물선을 그린다
      if (projectile.type === "vial" || projectile.type === "ivoryIceCream" || projectile.type === "mintSpecial") {
        const progress = Math.min(1, projectile.traveled / projectile.range);
        const arcHeight = projectile.type === "vial" ? VIAL_ARC_HEIGHT : 4.2;
        projectile.mesh.position.y = projectile.launchY
          + Math.sin(progress * Math.PI) * arcHeight
          - progress * (projectile.launchY - 0.35);
        projectile.mesh.rotation.x += dt * 6;
      }
    }
    if (projectile.goldStage && getArenaSolids().some((solid) =>
      solid.top >= projectile.mesh.position.y - projectile.hitRadius
      && Math.abs(projectile.mesh.position.x - solid.x) <= solid.halfW + projectile.hitRadius
      && Math.abs(projectile.mesh.position.z - solid.z) <= solid.halfD + projectile.hitRadius)) {
      remove = true;
      shouldSplitGold = projectile.goldStage < 3;
    }
    if (projectile.crystalStage && getArenaSolids().some((solid) =>
      solid.top >= projectile.mesh.position.y - projectile.hitRadius
      && Math.abs(projectile.mesh.position.x - solid.x) <= solid.halfW + projectile.hitRadius
      && Math.abs(projectile.mesh.position.z - solid.z) <= solid.halfD + projectile.hitRadius)) {
      remove = true;
      shouldSplitCrystal = projectile.crystalStage < 3;
    }
    if ((projectile.type === "orangeFruit" || projectile.type === "orangeJuice") && getArenaSolids().some((solid) =>
      solid.top >= projectile.mesh.position.y - projectile.hitRadius
      && Math.abs(projectile.mesh.position.x - solid.x) <= solid.halfW + projectile.hitRadius
      && Math.abs(projectile.mesh.position.z - solid.z) <= solid.halfD + projectile.hitRadius)) {
      remove = true;
      shouldSplitOrange = projectile.type === "orangeFruit";
    }
    if (projectile.type === "purpleThorn" && getArenaSolids().some(solid =>
      solid.top >= projectile.mesh.position.y - projectile.hitRadius
      && Math.abs(projectile.mesh.position.x - solid.x) <= solid.halfW + projectile.hitRadius
      && Math.abs(projectile.mesh.position.z - solid.z) <= solid.halfD + projectile.hitRadius)) remove = true;
    updateBetaProjectileSpin(projectile.mesh, projectile.type, dt);
    if (projectile.type === "cyanUltimate") {
      projectile.mesh.material.opacity = 0.94 + Math.sin(projectile.traveled * 3) * 0.06;
    }
    if (!remove && projectile.type === "electric") {
      const hitDevice = yellowCircuitDevices.find((device) =>
        Math.hypot(device.x - projectile.mesh.position.x, device.z - projectile.mesh.position.z) <= 0.8 + projectile.hitRadius);
      if (hitDevice) {
        remove = true;
        createGroundPulse(0.9, 0xffff45, hitDevice.mesh.position);
        activateYellowCircuit();
      }
    }
    // 독병/아이스크림 투척류는 공중 경로에서 직접 충돌하지 않고 착지 시점에만 효과를 낸다.
    if (!remove && projectile.type !== "ivoryIceCream" && projectile.type !== "vial" && projectile.type !== "mintSpecial") {
      for (const target of testTargets) {
        if (!target.visible || target.userData.isAlly || projectile.hit.has(target) || clock.elapsedTime < (target.userData.invulnerableUntil ?? 0)) continue;
        const targetDx = target.position.x - projectile.mesh.position.x;
        const targetDz = target.position.z - projectile.mesh.position.z;
        if (projectile.goldStage) {
          if (projectile.goldStage === 1) {
            const forwardX = Math.sin(projectile.goldYaw);
            const forwardZ = Math.cos(projectile.goldYaw);
            const forwardDistance = Math.abs(targetDx * forwardX + targetDz * forwardZ);
            const sideDistance = Math.abs(targetDx * forwardZ - targetDz * forwardX);
            const collisionHalfSize = BETA_CHARACTERS.gold.stage1Size / 2 + 0.85;
            if (forwardDistance > collisionHalfSize || sideDistance > collisionHalfSize) continue;
          } else if (Math.hypot(targetDx, targetDz) > 0.85 + projectile.hitRadius) {
            continue;
          }
          applyGoldProjectileHit(projectile, target);
          remove = true;
          shouldSplitGold = projectile.goldStage < 3;
        } else if (projectile.crystalStage) {
          if (Math.hypot(targetDx, targetDz) > 0.85 + projectile.hitRadius) continue;
          remove = true;
          shouldSplitCrystal = projectile.crystalStage < 3;
          // 같은 단계로 이미 맞은 대상은 피해 없이 통과시킨다
          if (!registerCrystalStageHit(projectile, target)) continue;
        } else if (projectile.type === "cyanUltimate") {
          const directionLength = Math.hypot(projectile.vx, projectile.vz) || 1;
          const forwardX = projectile.vx / directionLength;
          const forwardZ = projectile.vz / directionLength;
          const forwardDistance = Math.abs(targetDx * forwardX + targetDz * forwardZ);
          const sideDistance = Math.abs(targetDx * forwardZ - targetDz * forwardX);
          if (forwardDistance > 1 || sideDistance > projectile.hitRadius + 0.85) continue;
        } else if (Math.hypot(targetDx, targetDz) > 0.85 + projectile.hitRadius) {
          continue;
        }
        projectile.hit.add(target);
        if (projectile.type === "cyanUltimate") {
          target.userData.health -= projectile.damage;
          const directionLength = Math.hypot(projectile.vx, projectile.vz) || 1;
          target.userData.galeKnockbackX = projectile.vx / directionLength;
          target.userData.galeKnockbackZ = projectile.vz / directionLength;
          target.userData.galeKnockbackRemaining = projectile.knockback;
          target.userData.galeKnockbackSpeed = projectile.speed;
          flashTarget(target);
          if (target.userData.health <= 0) target.visible = false;
        } else {
          const damage = projectile.type === "boomerang" && projectile.returned
            ? projectile.damage * projectile.returnDamageMultiplier
            : projectile.damage;
          damageTarget(target, damage, projectile.causesKnockback);
          if (projectile.characterId === "red") {
            redUltimateCharge = Math.min(BETA_CHARACTERS.red.ultimate.chargeRequired, redUltimateCharge + basicUltimateCharge("red"));
            if (betaState.selectedCharacter === "red") updateCrimsonUltimateGauge();
          }
          if (projectile.characterId === "blue") {
            blueSpecialCharge = Math.min(BETA_CHARACTERS.blue.special.chargeRequired, blueSpecialCharge + basicUltimateCharge("blue"));
            if (betaState.selectedCharacter === "blue") updateCrimsonUltimateGauge();
          }
        }
        if (projectile.type === "orangeFruit") {
          if (IS_BETA7_TEST || IS_BETA8_TEST) {
            const share = BETA_CHARACTERS.orange.ultimateChargeShare?.bomb;
            orangeUltimateCharge = Math.min(BETA_CHARACTERS.orange.ultimate.chargeRequired, orangeUltimateCharge + (share != null ? share * BETA_CHARACTERS.orange.ultimate.chargeRequired : basicUltimateCharge("orange")));
            if (betaState.selectedCharacter === "orange") updateCrimsonUltimateGauge();
          }
          shouldSplitOrange = true;
          orangeDirectHitTarget = target;
        }
        // Season 9: every juice hit charges Orange's ultimate (5% each).
        if (projectile.type === "orangeJuice" && BETA_CHARACTERS.orange.ultimateChargeShare?.juice != null) {
          orangeUltimateCharge = Math.min(BETA_CHARACTERS.orange.ultimate.chargeRequired, orangeUltimateCharge + BETA_CHARACTERS.orange.ultimateChargeShare.juice * BETA_CHARACTERS.orange.ultimate.chargeRequired);
          if (betaState.selectedCharacter === "orange") updateCrimsonUltimateGauge();
        }
        if (projectile.type === "purpleThorn" && !projectile.burstChargeHits.has(target)) {
          projectile.burstChargeHits.add(target);
          const def = BETA_CHARACTERS.purple.ultimate;
          purpleUltimateCharge = Math.min(def.chargeRequired, purpleUltimateCharge + (def.rechargePerHit ?? 1));
          if (betaState.selectedCharacter === "purple") updateCrimsonUltimateGauge();
        }
        if (projectile.type === "orangePeel" && (IS_BETA7_TEST || IS_BETA8_TEST)) {
          orangeUltimateCharge = Math.min(BETA_CHARACTERS.orange.ultimate.chargeRequired, orangeUltimateCharge + (BETA_CHARACTERS.orange.ultimate.rechargePerHit ?? 1));
          if (betaState.selectedCharacter === "orange") updateCrimsonUltimateGauge();
        }
        if (projectile.type === "electric") {
          const yellow = BETA_CHARACTERS.yellow;
          yellowUltimateCharge = Math.min(yellow.ultimate.chargeRequired, yellowUltimateCharge + basicUltimateCharge("yellow"));
          if (betaState.selectedCharacter === "yellow") updateCrimsonUltimateGauge();
          target.userData.slowUntil = clock.elapsedTime + yellow.shockDuration;
          target.userData.slowMultiplier = 1 - yellow.shockSlowPercent;
          createChartreuseStatusEffect("slow", target, yellow.shockDuration);
        }
        // Official 12.15: ultimate thorns poison like a needle (thornPoison) but charge only through the burst rule above.
        if (projectile.characterId === "purple" && (["needle", "vial"].includes(projectile.type) || (projectile.type === "purpleThorn" && BETA_CHARACTERS.purple.ultimate.thornPoison))) {
          const purple = BETA_CHARACTERS.purple;
          if ((IS_BETA7_TEST || IS_BETA8_TEST) && projectile.type !== "purpleThorn") {
            purpleUltimateCharge = Math.min(purple.ultimate.chargeRequired, purpleUltimateCharge + basicUltimateCharge("purple"));
            if (betaState.selectedCharacter === "purple") updateCrimsonUltimateGauge();
          }
          const poisonWasInactive = !target.userData.poisonUntil || target.userData.poisonUntil <= clock.elapsedTime;
          target.userData.poisonUntil = clock.elapsedTime + purple.poisonDuration;
          target.userData.poisonDamage = purple.poisonDPS;
          if (poisonWasInactive || !target.userData.poisonNextTick) {
            target.userData.poisonNextTick = clock.elapsedTime + 1;
          }
          createChartreuseStatusEffect("poison", target, purple.poisonDuration);
          canvas.dataset.lastPurplePoison = `damage:${purple.poisonDPS},duration:${purple.poisonDuration}`;
        }
        if (projectile.characterId === "mint" && projectile.type === "mintIceCream") {
          applyMintIce(target, BETA_CHARACTERS.mint.icePerHit);
          mintUltimateCharge = Math.min(BETA_CHARACTERS.mint.special.chargeRequired, mintUltimateCharge + basicUltimateCharge("mint"));
          if (betaState.selectedCharacter === "mint") updateCrimsonUltimateGauge();
        }
        if (projectile.characterId === "crystal") {
          crystalUltimateCharge = Math.min(BETA_CHARACTERS.crystal.ultimate.chargeRequired, crystalUltimateCharge + basicUltimateCharge("crystal", projectile.crystalStage === 3 ? (BETA_CHARACTERS.crystal.shardUltimateCharge ?? 1) : 1));
          if (betaState.selectedCharacter === "crystal") updateCrimsonUltimateGauge();
        }
        if (projectile.characterId === "cyan" && projectile.type !== "cyanUltimate") {
          cyanUltimateCharge = Math.min(BETA_CHARACTERS.cyan.ultimate.chargeRequired, cyanUltimateCharge + basicUltimateCharge("cyan"));
          if (betaState.selectedCharacter === "cyan") updateCrimsonUltimateGauge();
        }
        if (projectile.characterId === "green" && projectile.type === "boomerang") {
          greenUltimateCharge = Math.min(BETA_CHARACTERS.green.ultimate.chargeRequired, greenUltimateCharge + basicUltimateCharge("green"));
          if (betaState.selectedCharacter === "green") updateCrimsonUltimateGauge();
        }
        if (projectile.characterId === "chartreuse") {
          if (projectile.type === "chartreuse_heaven" && (target.userData.angelMarkUntil ?? 0) > clock.elapsedTime) {
            // A second Heaven round on a marked target finishes it (the mark counts as CC).
            target.userData.angelMarkUntil = 0; target.userData.health = 0; target.visible = false;
            createHitImpact(target.position.clone(), 0xffe680);
            showToast("천사 표식 · Heaven 재적중 즉사");
            canvas.dataset.lastAngelExecute = "practice-heaven";
          } else if (projectile.type === "chartreuse_heaven") {
            target.userData.angelMarkUntil = clock.elapsedTime + TRANSFORMS.chartreuse.markDuration;
            showToast("천사 표식 · CC나 Heaven을 또 맞으면 즉사");
          }
          if (projectile.type === "chartreuse_cc") {
            // Every crowd control in the game, equal odds (same list as the match engine).
            const ccTypes = ["slow", "malfunction", "ice", "poison", "knockback", "stun", "root", "airborne", "reveal"];
            const cc = ccTypes[Math.floor(Math.random() * ccTypes.length)];
            // Angel mark: any CC round effect (poison and reveal included) finishes a marked target.
            if ((target.userData.angelMarkUntil ?? 0) > clock.elapsedTime) {
              target.userData.angelMarkUntil = 0; target.userData.health = 0; target.visible = false;
              createHitImpact(target.position.clone(), 0xffe680);
              showToast("천사 표식 · CC 즉사");
              canvas.dataset.lastAngelExecute = "practice";
            }
            const ccNames = { slow: "둔화", malfunction: "고장", reveal: "발각", poison: "독", knockback: "넉백", ice: "빙결", stun: "기절", root: "속박", airborne: "띄우기" };
            showToast(`CC 적중 · ${ccNames[cc]}`);
            createChartreuseStatusEffect(cc, target);
            if (cc === "slow") { target.userData.slowUntil = clock.elapsedTime + 1.5; target.userData.slowMultiplier = .65; }
            // Stun, bind and lift keep the target in place; stun and lift also stop its attacks.
            if (["stun", "root", "airborne"].includes(cc)) { const hold = cc === "airborne" ? 1 : 1.5; target.userData.slowUntil = clock.elapsedTime + hold; target.userData.slowMultiplier = 0; }
            if (cc === "stun" || cc === "airborne") target.userData.malfunctionUntil = clock.elapsedTime + (cc === "airborne" ? 1 : 1.5);
            if (cc === "malfunction") target.userData.malfunctionUntil = clock.elapsedTime + 1.2;
            if (cc === "reveal") target.userData.revealedUntil = clock.elapsedTime + 2.5;
            if (cc === "poison") {
              target.userData.poisonUntil = clock.elapsedTime + 3;
              target.userData.poisonNextTick = clock.elapsedTime;
              target.userData.poisonDamage = 180;
            }
            if (cc === "knockback") {
              const pushX = target.position.x - player.position.x;
              const pushZ = target.position.z - player.position.z;
              const pushLength = Math.hypot(pushX, pushZ) || 1;
              target.userData.knockbackX = (pushX / pushLength) * 7;
              target.userData.knockbackZ = (pushZ / pushLength) * 7;
              target.userData.hitRecoil = 1;
            }
            if (cc === "ice") applyMintIce(target, BETA_CHARACTERS.mint.freezeThreshold);
          } else if (projectile.type === "chartreuse_plague") {
            target.userData.health = 0;
            target.visible = false;
          }
          chartreuseUltimateCharge = Math.min(BETA_CHARACTERS.chartreuse.ultimate.chargeRequired, chartreuseUltimateCharge + basicUltimateCharge("chartreuse"));
          if (betaState.selectedCharacter === "chartreuse") updateCrimsonUltimateGauge();
        }
        if (projectile.splash > 0) {
          createGroundPulse(projectile.splash, projectile.type === "orangeFruit" ? 0xff9b32 : 0xb13cff, target.position);
          for (const other of testTargets) {
            if (other !== target && other.visible && Math.hypot(other.position.x - target.position.x, other.position.z - target.position.z) <= projectile.splash) damageTarget(other, projectile.damage);
          }
        }
        if (!projectile.goldStage && projectile.type !== "boomerang" && projectile.type !== "cyanUltimate" && !projectile.pierces) remove = true;
        if (remove) break;
      }
    }
    if (projectile.type === "boomerang" && !projectile.returned && projectile.traveled >= projectile.range) {
      projectile.returned = true;
      projectile.hit.clear();
    }
    if (projectile.type === "orangePeel" && !projectile.returned && projectile.traveled >= projectile.range) {
      projectile.phase = "paused";
      projectile.pauseUntil = clock.elapsedTime + BETA_CHARACTERS.orange.ultimate.pauseDuration;
      projectile.traveled = projectile.range;
    } else if (projectile.type === "boomerang") {
      if (projectile.returnTraveled >= projectile.range * 2) remove = true;
    } else if (projectile.type !== "orangePeel" && projectile.traveled >= projectile.range) {
      const isArcLandingType = projectile.type === "ivoryIceCream" || projectile.type === "mintSpecial";
      if (isArcLandingType && !projectile.ivoryLandedAt) {
        projectile.mesh.position.set(projectile.landingX, 0.35, projectile.landingZ);
        projectile.traveled = projectile.range;
        projectile.ivoryLandedAt = clock.elapsedTime;
      } else if (!isArcLandingType || clock.elapsedTime - projectile.ivoryLandedAt >= 0.08) {
        remove = true;
      }
      if (projectile.goldStage && projectile.goldStage < 3) shouldSplitGold = true;
      if (projectile.crystalStage && projectile.crystalStage < 3) shouldSplitCrystal = true;
      if (projectile.type === "orangeFruit") shouldSplitOrange = true;
      if (remove && projectile.type === "ivoryIceCream") {
        const directionX = projectile.vx / projectile.speed;
        const directionZ = projectile.vz / projectile.speed;
        createIvoryIceCreamZone(
          projectile.landingX - directionX,
          projectile.landingZ - directionZ,
          projectile.fromUltimate,
        );
      }
      if (remove && projectile.type === "mintSpecial") {
        createMintIceZone(projectile.landingX, projectile.landingZ);
      }
      // 독병은 착지 지점에서 깨지며 주변에 광역 피해를 준다
      if (projectile.type === "vial" && projectile.splash > 0) shouldBreakVial = true;
    }
    if (remove) {
      if (shouldSplitGold) splitGoldProjectile(projectile);
      if (shouldSplitCrystal) splitCrystalProjectile(projectile);
      if (shouldSplitOrange) spawnOrangeJuice(projectile.mesh.position.clone(), orangeDirectHitTarget);
      if (shouldBreakVial) breakVial(projectile);
      scene.remove(projectile.mesh);
      projectile.mesh.traverse((part) => {
        part.geometry?.dispose();
        if (Array.isArray(part.material)) part.material.forEach((material) => material.dispose());
        else part.material?.dispose();
      });
      betaProjectiles.splice(i, 1);
    }
  }
  for (let i = crimsonSlashes.length - 1; i >= 0; i -= 1) {
    const slash = crimsonSlashes[i];
    slash.life -= dt;
    const progress = 1 - slash.life / slash.maxLife;
    // 처음엔 빠르게 밝고 뒤로 갈수록 천천히 사라지도록 감쇠 곡선을 준다
    const fade = (1 - progress) * (1 - progress);
    if (slash.type === "pinkReviveAura") {
      if (!slash.target.visible) {
        slash.life = 0;
      } else {
        slash.group.position.x = slash.target.position.x;
        slash.group.position.z = slash.target.position.z;
        slash.ring.rotation.z += dt * 2.4;
        slash.note.quaternion.copy(camera.quaternion);
        slash.note.rotation.y += dt * 2.2;
        slash.note.position.y = 4 + Math.sin(clock.elapsedTime * 4) * 0.12;
        slash.halo.scale.setScalar(1 + Math.sin(clock.elapsedTime * 4) * 0.08);
        slash.ring.material.opacity = 0.72 + Math.sin(clock.elapsedTime * 5) * 0.16;
        slash.halo.material.opacity = 0.35 + Math.sin(clock.elapsedTime * 6) * 0.12;
      }
    } else if (slash.type === "chartreuseStatus") {
      slash.group.position.copy(slash.target.position);
      slash.group.position.y += .18;
      slash.ring.scale.setScalar(0.8 + progress * 2.2);
      slash.halo.rotation.z += dt * (slash.kind === "malfunction" ? 8 : 3.5);
      slash.halo.scale.setScalar(1 + progress * 0.8);
      const extra = slash.group.children.slice(2);
      for (const child of extra) {
        if (slash.kind === "poison") child.position.y += (child.userData.vy || 0.5) * dt;
        if (slash.kind === "reveal") child.rotation.y += dt * 2.5;
        if (slash.kind === "slow") {
          child.position.y += Math.sin(clock.elapsedTime * 8) * dt * 0.08;
          child.material.opacity = 0.55 + Math.sin(clock.elapsedTime * 9) * 0.35;
        }
      }
      const statusOpacity = Math.max(0, 1 - progress);
      slash.ring.material.opacity = 0.95 * statusOpacity;
      slash.halo.material.opacity = 0.78 * statusOpacity;
    } else if (slash.type === "chartreuseUltimate") {
      slash.group.position.x = player.position.x;
      slash.group.position.z = player.position.z;
      slash.outer.rotation.z += dt * 3.2;
      slash.inner.rotation.z -= dt * 4.6;
      slash.burst.scale.setScalar(Math.min(3.8, 0.6 + progress * 3.2));
      slash.burst.material.opacity = Math.max(0, progress < 0.18 ? 0.85 * (1 - progress / 0.18) : 0);
      slash.core.scale.setScalar(1 + Math.sin(clock.elapsedTime * 12) * 0.12);
      slash.core.material.opacity = 0.6 + Math.sin(clock.elapsedTime * 10) * 0.16;
      slash.outer.material.opacity = Math.max(0, 0.98 * (slash.life < 0.45 ? slash.life / 0.45 : 1));
      slash.inner.material.opacity = Math.max(0, 0.86 * (slash.life < 0.45 ? slash.life / 0.45 : 1));
      slash.groundRing.rotation.z += dt * 1.6;
      slash.groundRing.material.opacity = Math.max(0, (0.4 + Math.sin(clock.elapsedTime * 6) * 0.15) * (slash.life < 0.45 ? slash.life / 0.45 : 1));
      const pulse = 1 + Math.sin(clock.elapsedTime * 10) * 0.08;
      slash.group.scale.setScalar(pulse);
    } else if (slash.type === "chartreuseBurst") {
      slash.group.position.x = player.position.x;
      slash.group.position.z = player.position.z;
      for (const particle of slash.group.children) {
        particle.position.addScaledVector(particle.userData.velocity, dt);
        particle.userData.velocity.y -= 4.8 * dt;
        particle.material.opacity = Math.max(0, 0.95 * (1 - progress));
      }
    } else if (slash.type === "redGlove") {
      slash.group.scale.setScalar(0.86 + progress * 0.64);
      for (const material of slash.materials) material.opacity = Math.max(0, 0.96 * fade);
    } else {
      slash.mesh.material.opacity = Math.max(0, (slash.peakOpacity ?? 0.72) * fade);
    }
    if (slash.noteAngle !== undefined) {
      const travel = progress * slash.noteRadius;
      slash.group.position.set(
        slash.noteOrigin.x + Math.sin(slash.noteAngle) * travel,
        slash.noteOrigin.y + 1.1,
        slash.noteOrigin.z + Math.cos(slash.noteAngle) * travel,
      );
    }
    const grow = slash.grow ?? 1.2;
    slash.mesh.scale.setScalar(0.86 + progress * (grow - 0.86));
    if (slash.life <= 0) {
      scene.remove(slash.group);
      slash.group.traverse((part) => {
        part.geometry?.dispose();
        if (Array.isArray(part.material)) part.material.forEach((material) => material.dispose());
        else part.material?.dispose();
      });
      crimsonSlashes.splice(i, 1);
    }
  }
  for (let i = damagePopups.length - 1; i >= 0; i -= 1) {
    const popup = damagePopups[i];
    popup.life -= dt;
    popup.mesh.position.y += dt * 1.4;
    popup.mesh.material.opacity = Math.max(0, popup.life / popup.maxLife);
    if (popup.life <= 0) {
      scene.remove(popup.mesh);
      popup.mesh.material.map.dispose();
      popup.mesh.material.dispose();
      damagePopups.splice(i, 1);
    }
  }
  const dueIvoryZoneTargets = new Map();
  for (let i = ivoryIceCreamZones.length - 1; i >= 0; i -= 1) {
    const zone = ivoryIceCreamZones[i];
    updateIvoryZoneVisual(zone.group, zone.expiresAt, clock.elapsedTime);
    if (clock.elapsedTime >= zone.nextTickAt && zone.nextTickAt <= zone.expiresAt) {
      zone.nextTickAt += BETA_CHARACTERS.ivory.iceCreamZoneTickInterval;
      for (const target of testTargets) {
        if (!target.visible || target.userData.isAlly || betaEventBushHidden(target,player.position)) continue;
        if (Math.hypot(target.position.x - zone.x, target.position.z - zone.z) <= zone.radius) {
          const def = BETA_CHARACTERS.ivory;
          const award = zone.fromUltimate ? (def.ultimate.rechargePerHit ?? 1) : (def.basicUltimateChargeMultiplier ?? 1);
          const damage = (def.iceCreamZoneDamage ?? def.iceCreamDamage) * (zone.fromUltimate ? def.ultimate.damageMultiplier ?? 1 : 1);
          const previous = dueIvoryZoneTargets.get(target);
          dueIvoryZoneTargets.set(target, { award: Math.max(previous?.award ?? 0, award), damage: Math.max(previous?.damage ?? 0, damage) });
        }
      }
    }
    if (clock.elapsedTime >= zone.expiresAt) {
      scene.remove(zone.group);
      zone.group.traverse((part) => { part.geometry?.dispose(); part.material?.dispose(); });
      ivoryIceCreamZones.splice(i, 1);
    }
  }
  for (const [target, { award, damage }] of dueIvoryZoneTargets) {
    const healthBefore = target.userData.health;
    damageTarget(target, damage);
    if (target.userData.health < healthBefore) chargeIvoryUltimate(award);
  }
  canvas.dataset.ivoryZones = String(ivoryIceCreamZones.length);

  for (const target of testTargets) target.userData.inMintIceZone = false;
  for (let i = mintIceZones.length - 1; i >= 0; i -= 1) {
    const zone = mintIceZones[i];
    const remaining = zone.expiresAt - clock.elapsedTime;
    zone.mesh.rotation.z += dt * 0.08;
    if (remaining <= 0) {
      scene.remove(zone.mesh);
      zone.mesh.geometry.dispose();
      zone.mesh.material.dispose();
      mintIceZones.splice(i, 1);
      continue;
    }
    const tickDue = clock.elapsedTime >= zone.nextTickAt;
    if (tickDue) zone.nextTickAt += 1;
    const slideElapsed = Math.max(0, clock.elapsedTime - zone.startedAt);
    const currentSlideSpeed = zone.slideStrength + zone.slideAcceleration * slideElapsed;
    canvas.dataset.mintSlideSpeed = currentSlideSpeed.toFixed(2);
    for (const target of testTargets) {
      if (!target.visible || target.userData.isAlly || betaEventBushHidden(target,player.position)) continue;
      const dx = target.position.x - zone.x;
      const dz = target.position.z - zone.z;
      const distance = Math.hypot(dx, dz);
      if (distance > zone.radius) continue;
      target.userData.inMintIceZone = true;
      if (tickDue) {
        applyMintIce(target, BETA_CHARACTERS.mint.special.icePerSecond);
        const healthBefore = target.userData.health;
        damageTarget(target, BETA_CHARACTERS.mint.special.damagePerSecond);
        if (target.userData.health < healthBefore && BETA_CHARACTERS.mint.special.rechargePerHit != null) mintUltimateCharge = Math.min(BETA_CHARACTERS.mint.special.chargeRequired, mintUltimateCharge + BETA_CHARACTERS.mint.special.rechargePerHit);
        if (betaState.selectedCharacter === "mint") updateCrimsonUltimateGauge();
      }
      if ((target.userData.mintFrozenUntil || 0) <= clock.elapsedTime) {
        const length = distance || 1;
        target.position.x += (dx / length) * currentSlideSpeed * dt;
        target.position.z += (dz / length) * currentSlideSpeed * dt;
      }
    }
  }
  canvas.dataset.mintIceZones = String(mintIceZones.length);

  for (let i = yellowCircuitEffects.length - 1; i >= 0; i -= 1) {
    const effect = yellowCircuitEffects[i];
    if (clock.elapsedTime < effect.startsAt) continue;
    if (!effect.activated) {
      effect.activated = true;
      const def = BETA_CHARACTERS.yellow.ultimate;
      for (const target of testTargets) {
        if (!target.visible || target.userData.isAlly || betaEventBushHidden(target,player.position)) continue;
        if (distanceToSegment(target.position.x, target.position.z,
          effect.a.x, effect.a.z, effect.b.x, effect.b.z) > def.connectionRadius + 0.85) continue;
        damageTarget(target, def.connectionDamage);
        target.userData.slowUntil = clock.elapsedTime + BETA_CHARACTERS.yellow.shockDuration;
        target.userData.slowMultiplier = 1 - BETA_CHARACTERS.yellow.shockSlowPercent;
        createChartreuseStatusEffect("slow", target, BETA_CHARACTERS.yellow.shockDuration);
      }
    }
    const life = Math.max(0, effect.expiresAt - clock.elapsedTime);
    effect.line.material.opacity = 0.55 + Math.sin(clock.elapsedTime * 24) * 0.35;
    if (life > 0) continue;
    scene.remove(effect.line);
    effect.line.geometry.dispose();
    effect.line.material.dispose();
    yellowCircuitEffects.splice(i, 1);
  }
  if (yellowCircuitEffects.length === 0) canvas.dataset.yellowCircuitActive = "false";

  for (let i = malfunctionZones.length - 1; i >= 0; i -= 1) {
    if (i === malfunctionZones.length - 1) {
      for (const target of testTargets) target.userData.inMalfunctionZone = false;
    }
    const zone = malfunctionZones[i];
    if (zone.followsPlayer) {
      zone.x = player.position.x;
      zone.z = player.position.z;
      const zoneGround = groundHeightAt(zone.x, zone.z);
      zone.mesh.position.set(zone.x, zoneGround > -5 ? zoneGround + 0.08 : 0.08, zone.z);
    }
    zone.mesh.material.opacity = 0.26 + Math.sin(clock.elapsedTime * 8) * 0.08;
    if (clock.elapsedTime >= zone.expiresAt) {
      scene.remove(zone.mesh);
      zone.mesh.geometry.dispose();
      zone.mesh.material.dispose();
      malfunctionZones.splice(i, 1);
      continue;
    }
    for (const target of testTargets) {
      if (!target.visible || target.userData.isAlly || betaEventBushHidden(target,player.position)) continue;
      if (Math.hypot(target.position.x - zone.x, target.position.z - zone.z) <= zone.radius) {
        target.userData.inMalfunctionZone = true;
        target.userData.malfunctionUntil = clock.elapsedTime + 0.1;
        const isBoss = target.userData.kind === "alphaBoss";
        target.userData.moveSpeedMultiplier = isBoss ? 0.75 : 0.5;
        target.userData.attackDisabled = !isBoss;
        target.userData.specialDisabled = !isBoss;
        if (clock.elapsedTime >= zone.nextDamageAt) damageTarget(target, zone.tickDamage);
      }
    }
    if (clock.elapsedTime >= zone.nextDamageAt) zone.nextDamageAt = clock.elapsedTime + zone.tickInterval;
  }
  if (malfunctionZones.length === 0) {
    for (const target of testTargets) target.userData.inMalfunctionZone = false;
  }
  for (const target of testTargets) {
    const mintFrozen = (target.userData.mintFrozenUntil || 0) > clock.elapsedTime;
    updateTargetMintIceIndicator(target);
    if (!mintFrozen && target.userData.mintFreezeShell) target.userData.mintFreezeShell.visible = false;
    if (!target.userData.goldRushBot && !target.visible && target.userData.health <= 0 && target.userData.revivePendingUntil > clock.elapsedTime) {
      target.userData.reviveAt ??= clock.elapsedTime + 3;
      if (clock.elapsedTime < target.userData.reviveAt) continue;
      target.visible = true;
      target.userData.health = target.userData.maxHealth * (target.userData.reviveHealthRatio || 0.4);
      grantBetaRespawnProtection(target.userData, target);
      target.userData.revivePendingUntil = 0;
      target.userData.reviveAt = 0;
      createGroundPulse(1.1, 0xffb3d7, target.position);
      createPinkNoteBurst(1.8, target.position);
      createPinkReviveAura(target, 12);
      showToast("앙코르! 아군 부활");
      continue;
    }
    if (!target.userData.goldRushBot && !target.visible && target.userData.health <= 0) {
      target.userData.respawnAt ||= clock.elapsedTime + 4;
      if (clock.elapsedTime >= target.userData.respawnAt) {
        target.userData.health = target.userData.maxHealth;
        target.userData.respawnAt = 0;
        if (target.userData.kind === "alphaBoss") {
          // Not a revive: a fresh boss is summoned where it first appeared, with no respawn shield.
          target.position.copy(target.userData.spawnPosition);
          target.userData.safeX = target.position.x; target.userData.safeZ = target.position.z;
          target.userData.knockbackX = target.userData.knockbackZ = 0;
          target.userData.galeKnockbackRemaining = 0;
          for (const key of ["poisonUntil", "slowUntil", "mintFrozenUntil", "stunnedUntil"]) target.userData[key] = 0;
          target.visible = true;
          createGroundPulse(3.2, 0xff5a4f, target.position);
          showToast("거대 보스가 다시 소환되었습니다!");
          if (target.userData.healthBar) updateGoldRushHealthBar(target.userData.healthBar, target.userData.health, target.userData.maxHealth);
          continue;
        }
        target.position.copy(target.userData.deadPosition);
        target.visible = true;
        grantBetaRespawnProtection(target.userData, target);
        if (target.userData.healthBar) updateGoldRushHealthBar(target.userData.healthBar, target.userData.health, target.userData.maxHealth);
      }
      continue;
    }
    if (target.visible && target.userData.health > 0) target.userData.respawnAt = 0;
    if (target.visible && clock.elapsedTime >= (target.userData.invulnerableUntil ?? 0) && target.userData.poisonUntil > clock.elapsedTime && clock.elapsedTime >= (target.userData.poisonNextTick ?? 0)) {
      const poisonDamage = target.userData.poisonDamage ?? 180;
      target.userData.health = Math.max(0, target.userData.health - poisonDamage);
      target.userData.poisonNextTick = clock.elapsedTime + 1;
      createDamagePopup(target.position, poisonDamage, "#9acd32", "독 ");
      if (target.userData.health <= 0) target.visible = false;
    }
    const indicator = target.userData.malfunctionIndicator;
    if (target.userData.inMalfunctionZone) {
      const activeIndicator = indicator || ensureMalfunctionIndicator(target);
      activeIndicator.visible = true;
      activeIndicator.rotation.y += dt * 4.5;
      const pulse = 1 + Math.sin(clock.elapsedTime * 10) * 0.12;
      activeIndicator.scale.setScalar(pulse);
      activeIndicator.userData.material.emissiveIntensity = 1.2 + Math.sin(clock.elapsedTime * 12) * 0.5;
    } else if (!mintFrozen && !isCrystalAnalysisTarget(target)) {
      target.userData.moveSpeedMultiplier = 1;
      target.userData.attackDisabled = false;
      target.userData.specialDisabled = false;
      target.userData.malfunctionUntil = 0;
      if (indicator) indicator.visible = false;
    }
  }
  canvas.dataset.malfunctionTargets = String(testTargets.filter((target) => target.userData.inMalfunctionZone).length);
  for (let i = greenBushes.length - 1; i >= 0; i -= 1) {
    const bush = greenBushes[i];
    if (clock.elapsedTime >= bush.expiresAt) {
      scene.remove(bush.mesh);
      bush.mesh.traverse((part) => { part.geometry?.dispose(); part.material?.dispose(); });
      greenBushes.splice(i, 1);
    }
  }
  const playerInGreenBush = greenBushes.some((bush) => {
    const dx = player.position.x - bush.x;
    const dz = player.position.z - bush.z;
    return dx * dx + dz * dz <= bush.radius * bush.radius;
  });
  const playerConcealed = playerInGreenBush && clock.elapsedTime >= greenRevealedUntil;
  // 반투명 비주얼은 봇 회피(수풀 반경 제한)와 달리 궁극기 지속시간 내내 위치와 무관하게 유지된다
  const greenVisualActive = greenBushes.length > 0 && clock.elapsedTime >= greenRevealedUntil;
  updateGreenStealthFeedback(dt, playerInGreenBush && betaState.selectedCharacter === "green");
  if (greenVisualActive !== greenConcealedPrev) {
    setPlayerConcealedVisual(greenVisualActive);
    greenConcealedPrev = greenVisualActive;
  }
  canvas.dataset.greenConcealed = String(playerConcealed);
  if (betaAccount.isOpen) keys.clear();
  const forward = Number(keys.has("KeyW")) - Number(keys.has("KeyS")) + touchControls.move.y;
  const strafe = Number(keys.has("KeyD")) - Number(keys.has("KeyA")) + touchControls.move.x;
  const input = new THREE.Vector2(strafe, forward);
  let isMoving = false;
  updateTanTrigger();
  const blueDashing = updateBlueDash(dt);
  updateBlueShieldVisual();
  const azureDashing = updateAzureWave(dt);
  const purpleJumping = Boolean(beta6Combat && beta6PlayerActor?.leap) || updatePurpleLeap(dt);
  const crystalDashing = updateCrystalUltimate(dt);
  const practiceMaroonRound = enginePractice?.actor.id === "maroon" && enginePractice.actor.dash;
  // Cream 도망치기: the engine moves the flyer; the movement keys only turn the flight.
  const flyingActor = beta6Combat ? beta6PlayerActor : enginePractice?.actor, creamFlying = Boolean(flyingActor?.flight);
  if (creamFlying && input.lengthSq() > 0) flyingActor.flight.yaw = Math.atan2(input.y * Math.cos(yaw) + input.x * Math.sin(yaw), input.y * Math.sin(yaw) - input.x * Math.cos(yaw));
  if (creamFlying) player.rotation.y = Math.PI / 2 - flyingActor.flight.yaw;
  if (creamFlying || practiceMaroonRound || blueDashing || azureDashing || purpleJumping || crystalDashing || (beta6Combat && (beta6PlayerActor?.wave || beta6PlayerActor?.dash))) {
    isMoving = true;
  } else if (!goldRushState.dead && !isSoccerFrozen() && !beta6PlayerAttackBlocked() && !crystalUltimateBusy() && input.lengthSq() > 0) {
    isMoving = true;
    const beta6Speed = HAS_BETA6_CONTENT ? (BETA_CHARACTERS[betaState.selectedCharacter]?.moveSpeedMultiplier ?? 1) : 1;
    const beta6Slow = beta6Combat && beta6PlayerActor ? (beta6Combat.time < beta6PlayerActor.frozenUntil ? 0 : beta6Combat.time < beta6PlayerActor.slowUntil ? 1 - beta6PlayerActor.slow : 1) : 1;
    const speedOwner = tanActor() ?? cloverActor(), gunSpeed = speedOwner ? (beta6Combat ?? enginePractice.world).gunSpeed(speedOwner) : 1;
    input.normalize().multiplyScalar(8 * beta6Speed * beta6Slow * gunSpeed * dt);
    const sin = Math.sin(yaw);
    const cos = Math.cos(yaw);
    const moveX = input.y * sin - input.x * cos;
    const moveZ = input.y * cos + input.x * sin;
    const previousX = player.position.x;
    const previousZ = player.position.z;
    player.position.x += moveX;
    player.position.z += moveZ;
    applyArenaWallBlock(player.position, previousX, previousZ);
    // 수동 에임 중에는 진행 방향으로 몸을 돌리지 않는다 — 조준 방향을 유지.
    // 궁극기 조준 중에도 마찬가지로, 안 그러면 이동하면서 조준한 방향이
    // 매 프레임 이동 방향으로 되돌아가 버린다.
    if (!manualAimActive && !holdAiming && !ivoryUltimateAiming && !directionalUltimateAiming) {
      player.rotation.y = Math.atan2(moveX, moveZ);
    }
  }
  restoreModelAttackPose();
  if (activeCharacterMotion) {
    updateCharacterMotion(isMoving, dt);
    updateModelAttackMotion(dt);
  } else if (activeCharacterMixer && activeCharacterAction) {
    if (isMoving && !activeCharacterWasMoving) {
      activeCharacterAction.reset().play();
      activeCharacterAction.paused = false;
    } else if (!isMoving && activeCharacterWasMoving) {
      // Return to the walk clip's authored standing frame instead of freezing mid-stride.
      activeCharacterAction.paused = true;
      activeCharacterAction.time = 0;
      activeCharacterMixer.update(0);
    }
    if (isMoving) activeCharacterMixer.update(dt);
    activeCharacterWasMoving = isMoving;
    updateModelAttackMotion(dt);
  }
  updateHeadAttachedSkinAccessory();
  if (!purpleJumping && !creamFlying) keepPlayerInsideLobby();
  const ground = groundHeightAt(player.position.x, player.position.z);
  if (!purpleJumping && !creamFlying) {
    if (ground < -5) resetPlayer();
    else player.position.y = THREE.MathUtils.damp(player.position.y, ground + 0.05, 12, dt);
  }
  updateGoldRush(dt);
  if (rankedMatch && goldRushState.active) rankedSession.frame(dt);
  updatePracticeRespawn();
  updateTestCombatHud(dt);
  updateCrimsonUltimateGauge();
  updatePinkDeadAllyMarkers();
  // 골드 러쉬 밖에서도 체력바가 캐릭터 머리 위에 항상 고정되어 보이도록 매 프레임 갱신한다
  playerGoldRushHealthBar.visible = player.visible;
  if (player.visible) {
    faceGoldRushHealthBarToCamera(playerGoldRushHealthBar);
    updateGoldRushHealthBar(playerGoldRushHealthBar, goldRushState.health, goldRushState.maxHealth);
  }


  for (const device of yellowCircuitDevices) updateYellowCircuitDeviceMesh(device.mesh, clock.elapsedTime);
  for (const object of beta6CombatVisuals.values()) {
    if (object.name === "YellowCircuitDevice") updateYellowCircuitDeviceMesh(object, clock.elapsedTime);
  }
  goldMineCrystal.rotation.y += dt * 1.4;
  alphaBoss.rotation.y = Math.sin(clock.elapsedTime * 0.45) * 0.16;
  alphaBoss.position.y = 4.8 + Math.sin(clock.elapsedTime * 1.15) * 0.08;
  // 12.17: whatever pushed it this frame (knockback, gale, practice engines), the boss stays inside the lobby walls.
  if (alphaBoss.visible && currentArenaMode === "lobby") {
    const radius = alphaBoss.userData.wallRadius;
    if (canStandInBetaLobby(alphaBoss.position.x, alphaBoss.position.z, radius)) {
      alphaBoss.userData.safeX = alphaBoss.position.x; alphaBoss.userData.safeZ = alphaBoss.position.z;
    } else {
      const { safeX, safeZ } = alphaBoss.userData;
      if (canStandInBetaLobby(alphaBoss.position.x, safeZ, radius)) alphaBoss.position.z = safeZ;
      else if (canStandInBetaLobby(safeX, alphaBoss.position.z, radius)) alphaBoss.position.x = safeX;
      else { alphaBoss.position.x = safeX; alphaBoss.position.z = safeZ; }
      alphaBoss.userData.knockbackX = alphaBoss.userData.knockbackZ = 0;
      alphaBoss.userData.galeKnockbackRemaining = 0;
    }
  }
  for (const target of testTargets) {
    if (target.userData.healthBar) {
      target.userData.healthBar.visible = target.visible;
      if (target.visible) {
        faceGoldRushHealthBarToCamera(target.userData.healthBar);
        updateGoldRushHealthBar(target.userData.healthBar, target.userData.health, target.userData.maxHealth);
      }
    }
    if (!target.userData.inMalfunctionZone && (target.userData.mintFrozenUntil || 0) <= clock.elapsedTime) {
      target.userData.moveSpeedMultiplier = 1;
    }
    const galeKnockbackRemaining = target.userData.galeKnockbackRemaining || 0;
    if (galeKnockbackRemaining > 0) {
      const knockbackStep = Math.min(galeKnockbackRemaining, target.userData.galeKnockbackSpeed * dt);
      target.position.x += target.userData.galeKnockbackX * knockbackStep;
      target.position.z += target.userData.galeKnockbackZ * knockbackStep;
      target.userData.galeKnockbackRemaining -= knockbackStep;
    }
    if (target.userData.kind === "jjajjal" && target.visible) {
      target.rotation.y += dt * 0.8;
    }
    const recoil = target.userData.hitRecoil || 0;
    if (recoil > 0.001) {
      target.position.x += (target.userData.knockbackX || 0) * dt;
      target.position.z += (target.userData.knockbackZ || 0) * dt;
      target.userData.knockbackX = THREE.MathUtils.damp(target.userData.knockbackX || 0, 0, 9, dt);
      target.userData.knockbackZ = THREE.MathUtils.damp(target.userData.knockbackZ || 0, 0, 9, dt);
      target.userData.hitRecoil = THREE.MathUtils.damp(recoil, 0, 11, dt);
      const tilt = Math.sin(recoil * Math.PI) * (target.userData.kind === "alphaBoss" ? 0.06 : 0.2);
      target.rotation.x = tilt;
      const baseScale = target.userData.baseScale || 1;
      target.scale.y = baseScale * (1 - Math.sin(recoil * Math.PI) * 0.08);
      target.scale.x = baseScale * (1 + Math.sin(recoil * Math.PI) * 0.05);
      target.scale.z = target.scale.x;
    } else if (target.userData.hitRecoil !== undefined) {
      target.userData.hitRecoil = 0;
      target.rotation.x = 0;
      const baseScale = target.userData.baseScale || 1;
      target.scale.setScalar(baseScale);
    }
  }
  if (!IS_BETA7_TEST && !IS_BETA8_TEST) water.material.opacity = 0.84 + Math.sin(clock.elapsedTime * 0.7) * 0.04;
  for (let index = 0; index < beta7AnimatedArtifacts.length; index += 1) {
    const artifact = beta7AnimatedArtifacts[index];
    artifact.mesh.rotation.y += dt * artifact.spin;
    artifact.mesh.position.y = artifact.baseY + Math.sin(clock.elapsedTime * 1.7 + index) * artifact.bob;
    if (artifact.mesh.material?.emissiveIntensity != null) {
      artifact.mesh.material.emissiveIntensity = 1.35 + Math.sin(clock.elapsedTime * 2.2 + index) * .3;
    }
  }
  const cameraFov = matchCameraActive() && !overview ? MATCH_CAMERA_FOV : ORBIT_CAMERA_FOV;
  if (camera.fov !== cameraFov) { camera.fov = cameraFov; camera.updateProjectionMatrix(); }
  if (overview) {
    camera.up.set(0, 1, 0);
    camera.position.lerp(new THREE.Vector3(0, 82, 0.01), 1 - Math.exp(-4 * dt));
    camera.lookAt(0, 0, 0);
    cameraLookTarget.set(0, 0, 0);
    cameraLookInitialized = true;
  } else if (getSoccerGoalCamZ() !== null) {
    // 득점한 골대를 필드 쪽 위에서 비춘다
    const goalZ = getSoccerGoalCamZ();
    const side = Math.sign(goalZ);
    camera.up.set(0, 1, 0);
    camera.position.lerp(new THREE.Vector3(0, SOCCER_FIELD_Y + 6, goalZ - side * 9), 1 - Math.exp(-4 * dt));
    cameraLookTarget.lerp(new THREE.Vector3(0, SOCCER_FIELD_Y + 1, goalZ), 1 - Math.exp(-4 * dt));
    camera.lookAt(cameraLookTarget);
  } else {
    // 수동 에임 중이면 카메라가 조준 방향 뒤로 부드럽게 돌아간다
    const spectator = goldRushState.active && goldRushState.mode === "knockout" && goldRushState.dead ? goldRushBots.find(bot=>bot.team==="a"&&!bot.dead) : null;
    cameraTarget.copy(spectator?.mesh.position ?? player.position).add(new THREE.Vector3(0, 1.2, 0));
    const zoom = haciendaExpanded() ? HACIENDA.ultimate.cameraZoom : 1; // 영역 확장 shows more of the map
    const horizontal = Math.cos(pitch) * distance * zoom;
    const matchCamera = matchCameraActive();
    camera.up.set(0, matchCamera ? 0 : 1, matchCamera ? -matchViewSide : 0);
    const desired = matchCamera
      ? new THREE.Vector3(cameraTarget.x, cameraTarget.y + MATCH_CAMERA_HEIGHT * zoom, cameraTarget.z + MATCH_CAMERA_DEPTH * matchViewSide * zoom)
      : new THREE.Vector3(
        cameraTarget.x - Math.sin(yaw) * horizontal,
        cameraTarget.y + Math.sin(pitch) * distance * zoom,
        cameraTarget.z - Math.cos(yaw) * horizontal,
      );
    if (cameraSnapPending) { camera.position.copy(desired); cameraLookTarget.copy(cameraTarget); cameraSnapPending = false; }
    else camera.position.lerp(desired, 1 - Math.exp(-8 * dt));
    // Smooth the view target at the same rate as the camera to avoid movement wobble.
    if (!cameraLookInitialized) {
      cameraLookTarget.copy(cameraTarget);
      cameraLookInitialized = true;
    } else {
      cameraLookTarget.lerp(cameraTarget, 1 - Math.exp(-dt * 8));
    }
    camera.lookAt(cameraLookTarget);
  }
  updateLocation();
  updateBossHealthHud();
  updateFactoryEffects(dt); // after the character moved: flashes sit on the fist or barrel
  renderer.render(scene, camera);
}

function bindGameSettings() {
  addEnglishSource(() => [BETA_CHARACTERS, CHARACTERS, BETA_SKINS]);
  const language = document.getElementById("beta-language");
  if (language) {
    language.value = isEnglish() ? "en" : "ko";
    language.addEventListener("change", () => {
      if (goldRushState.active && !goldRushState.ended) {
        language.value = isEnglish() ? "en" : "ko";
        showToast("경기를 마친 뒤 언어를 바꿀 수 있습니다.");
      } else setLanguage(language.value);
    });
  }

  for (const [id, setting] of [["music", "music"], ["sfx", "effects"]]) {
    const slider = document.getElementById("beta-" + id + "-volume");
    const output = document.getElementById(slider.id + "-value");
    slider.value = String(gameSettings[setting]);
    output.value = slider.value + "%";
    slider.addEventListener("input", () => {
      gameSettings[setting] = slider.valueAsNumber;
      output.value = slider.value + "%";
      applyAudioSettings();
      saveGameSettings();
    });
  }

  const quality = document.getElementById("beta-graphics-quality");
  quality.value = gameSettings.quality;
  quality.addEventListener("change", () => {
    const { lightModels } = GRAPHICS_QUALITY[gameSettings.quality], next = GRAPHICS_QUALITY[quality.value];
    gameSettings.quality = quality.value;
    applyGraphicsQuality(renderer, sun);
    applyMobileMode();
    if (Boolean(lightModels) !== Boolean(next.lightModels)) {
      setLightModels(next.lightModels);
      // Bots and other characters load at the new quality from now on; walls and stairs already in the scene stay.
      if (currentArenaMode === "lobby" && !goldRushState.active) setPlayerModel(betaState.selectedCharacter);
      showToast("벽과 계단까지 모두 바꾸려면 새로고침해 주세요.");
    }
    if (assetShowroomViewer) applyGraphicsQuality(assetShowroomViewer.renderer, assetShowroomViewer.keyLight, 512);
    saveGameSettings();
  });
}
function resize() {
  renderer.setSize(innerWidth, innerHeight, false);
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
}
addEventListener("resize", resize);
resize();
bindGameSettings();
resetTestCombatHud();
// Keep the match HUD below the menu when regular event buttons wrap.
const betaHeader = document.querySelector(".beta-header");
new ResizeObserver(() => {
  document.documentElement.style.setProperty("--beta-header-bottom", `${betaHeader.getBoundingClientRect().bottom + 12}px`);
}).observe(betaHeader);
modelLoading.ready();
animate();
