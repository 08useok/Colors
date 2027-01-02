import { applyRigAttackPose, restoreRigAttackPose } from "./visuals/rig-attack-motion.js?v=1";
import { BETA_ATTACK_PROFILES, applyBetaAttackPose, restoreBetaAttackPose } from "./visuals/beta-attack-motion.js?v=1";
import { crystalWalkInPlace } from "./visuals/crystal-motion.js?v=1";
import { createModelLoadingScreen } from "./visuals/model-loading.js?v=3";
import { characterDisplayName } from "./LANGS/character-names.js?v=2";
import { ARCHIVE_TEXT } from "./LANGS/archive-text.js?v=32";
import { MAIN_UI, mainUiText } from "./LANGS/main-ui.js?v=14";
import { attackGuide, ultimateGuide } from "./config/aim-guides.js?v=10";
import { createAimGuide } from "./visuals/aim-guide.js?v=1";
import { eventMap, bounceMapBall, MAIN_DENSE_WALLS } from "./config/event-maps.js?v=3";
import { parseAccountBackup, storeImportedAccount } from "./account-transfer.js";
import * as THREE from "three";
const modelLoading = createModelLoadingScreen(new THREE.LoadingManager());
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { FBXLoader } from "three/addons/loaders/FBXLoader.js";
import { clone as skeletonClone } from "three/addons/utils/SkeletonUtils.js";
import { LANGS } from "./LANGS/langs.js?v=1.5.153";
import { mp } from "./multiplayer.js?v=1.5.50";
import { CHARACTERS } from "./config/characters.js?v=1.7.0.3";
import { BETA_CHARACTERS } from "./config/beta-characters.js?v=1.7.0.4";
import { applyBeta7Balance } from "./config/beta7-balance.js?v=20";
import { applyBeta8Balance } from "./config/beta8-balance.js?v=10";
import { createMainSeasonCombat } from "./combat/main-season-combat.js?v=69";
import { createSeasonCombatVisuals } from "./visuals/season-combat.js?v=3";
import { createSalmonVisuals } from "./visuals/salmon-combat.js?v=1";
import { createSkinEffects } from "./visuals/skin-effects.js?v=1";
import { createRespawnShields, RESPAWN_PROTECTION_SECONDS } from "./visuals/respawn-shield.js?v=1";
import { GEM_GRAB_RULES, gemEscapeResult } from "./config/gem-grab.js?v=1";
import { KNOCKOUT_RULES, createKnockoutMatch, advanceKnockout, knockoutSafeHalf } from "./config/knockout.js?v=3";
import { BETA8_QUEST_REWARDS, questClaims, claimQuestReward, questStats, questPoints, addQuestStats } from "./config/beta8-quests.js?v=1";
import { navigateEventMap } from "./config/event-maps.js?v=2";
import { applyBetaObeliskModel } from "./visuals/beta-obelisk.js?v=12";
import { applyBetaWallModel } from "./visuals/beta-wall.js?v=14";
import { applyBeta6Balance } from "./config/beta6-balance.js?v=1.6.0";
import { SKINS, migrateSkinId } from "./config/skins.js?v=1.7.0.4";
import { MAIN_CHAMPIONS, mainChampionsCrownSkin } from "./config/main-champions.js?v=2";
import { createMainChampions } from "./main-champions.js?v=1";
import { createHighPolyCrown, fitCrownToHead, getCrownVariant } from "./visuals/crown.js";
import { createYellowCircuitDeviceMesh, createYellowCircuitWireMesh, updateYellowCircuitDeviceMesh } from "./visuals/yellow-circuit.js?v=1";

// ── i18n ────────────────────────────────────────────────────────────────
// LANGS는 ./LANGS/langs.js에서 import
// (LANGS 데이터는 ./LANGS/langs.js로 이동됨)

Object.assign(LANGS.ko,{salmon:"살몬",salmonDesc:"낚시찌로 적을 포획하고 포획 장치를 설치하는 캐릭터",crystal:"크리스탈",lavender:"라벤더",crystalDesc:"연쇄 수정탄과 수정 분석을 사용하는 캐릭터",lavenderDesc:"향수 스프레이와 둔화 장판을 사용하는 캐릭터",azureDesc:"파도를 타고 돌진하는 다이버"});
Object.assign(LANGS.en,{salmon:"Salmon",salmonDesc:"Captures enemies with fishing floats and sets capture devices",crystal:"Crystal",lavender:"Lavender",crystalDesc:"Cascading crystals and crystal analysis",lavenderDesc:"Perfume spray and a slowing fragrance field",azureDesc:"A diver who dashes forward on a wave"});
MAIN_UI.forEach(([ko, en], i) => { LANGS.ko["mainUi" + i] = ko; LANGS.en["mainUi" + i] = en; });
Object.assign(LANGS.ko,{"mainS8Title": "베타 시즌 8 · 할로윈 KNOCKOUT", "mainS8Summary": "자정의 묘지에 호박등이 켜졌습니다. 라벤더·살몬과 새 모드 KNOCKOUT, 할로윈 스킨과 시즌 퀘스트를 메인에서 만나 보세요.", "mainS8Characters": "신규 캐릭터 — 라벤더(향수 스프레이·둔화 장판)와 살몬(낚시찌 포획·포획 장치)이 합류해 17종이 됩니다.", "mainS8Knockout": "KNOCKOUT — 3대3, 2라운드 선승, 라운드 중 부활 없음, 45초부터 독안개.", "mainS8Skins": "할로윈 스킨 — 해골 아이보리·잭오랜턴 오렌지·마녀 퍼플·유령 신부 라벤더(각 2,500코인).", "mainS8Quests": "시즌 퀘스트 — 킬·회복·피해로 포인트를 모아 103단계 보상을 받으세요(사이드바 🎃 시즌 퀘스트).", "mainS8Balance": "밸런스·모션 — 베타 시즌 8 최종 수치와 17종 일반 공격·궁극기 모션, 스킨 등급별 효과, 부활 후 5초 보호막."});Object.assign(LANGS.en,{"mainS8Title": "Beta Season 8 · Halloween Knockout", "mainS8Summary": "Jack-o'-lanterns light up the midnight graveyard. Meet Lavender, Salmon, the new KNOCKOUT mode, Halloween skins and season quests in the main game.", "mainS8Characters": "New characters — Lavender (perfume spray, slowing field) and Salmon (fishing-float captures, capture devices) bring the roster to 17.", "mainS8Knockout": "KNOCKOUT — 3v3, first to two rounds, no in-round respawns, poison from 45 seconds.", "mainS8Skins": "Halloween skins — Skeleton Ivory, Jack-o'-Lantern Orange, Potion Witch Purple, Ghost Bride Lavender (2,500 coins each).", "mainS8Quests": "Season quests — earn points from kills, healing and damage for 103 reward steps (sidebar 🎃 Season Quests).", "mainS8Balance": "Balance and animation — final Beta Season 8 values, basic and ultimate animations for all 17, skin-tier effects and a five-second respawn shield."});
Object.assign(LANGS.ko,{mainS8MatchupDesc:"시즌 8 · 17종 · 6레벨 · 궁 충전 0에서 시작 · 총 32,640경기(상대별 240경기). 무승부는 0.5승입니다. 굵은 숫자는 지정 상성 연결, 이탤릭은 지정 외 100%·0%입니다. 장애물·팀 효과를 제외한 봇 시뮬레이션이며 실전 승률은 아닙니다."});Object.assign(LANGS.en,{mainS8MatchupDesc:"Season 8 · 17 characters · level 6 · ultimates start uncharged · 32,640 games (240 per pairing). Draws count as half a win. Bold marks designated counter links; italics mark other 100%/0% results. Bot simulation without obstacles or team effects, not live win rates."});
Object.assign(LANGS.ko,{mainUiKnockoutMode:"3대3 · 2라운드 선승 · 부활 없음",mainUiSeasonQuest:"🎃 시즌 퀘스트",mainUiOfficialSeason:"🏠 정식 시즌으로"});Object.assign(LANGS.en,{mainUiOfficialSeason:"🏠 Official Season",mainUiKnockoutMode:"3v3 · First to 2 rounds · No respawns",mainUiSeasonQuest:"🎃 Season Quests"});
Object.entries(ARCHIVE_TEXT).forEach(([key, value]) => { LANGS.ko[key] = value.ko; LANGS.en[key] = value.en; });
LANGS.ko.mainLanguagePatch = "v1.7.0.4 — 한·영 캐릭터 이름과 메뉴 번역을 정리했습니다. 베타에는 할로윈 스킨 모델 3종을 연결했습니다.";
LANGS.en.mainLanguagePatch = "v1.7.0.4 — Updated Korean/English character names and menu translations. Three Halloween skin models are connected in beta.";
LANGS.ko.mainVerificationPatch = "v1.7.0.7 — 캐릭터 모델과 텍스처가 준비될 때까지 로딩 화면을 표시합니다. 로딩 중 전투 시간과 입력을 멈추고, 실패 시 다시 시도할 수 있습니다.";
LANGS.en.mainVerificationPatch = "v1.7.0.7 — A loading screen stays until character models and textures are ready. Gameplay pauses during loading, and failed downloads can be retried.";
let currentLang = localStorage.getItem("skullCreekLang") === "en" ? "en" : "ko";
const displayName = (id) => characterDisplayName(id, currentLang);
const ui = (text) => mainUiText(text, currentLang);

function t(key, ...args) {
  let str = LANGS[currentLang]?.[key] ?? LANGS.ko[key] ?? key;
  args.forEach((v, i) => { str = str.replace(`{${i}}`, v); });
  return str;
}

function applyLanguage() {
  document.documentElement.lang = currentLang;
  document.querySelectorAll("[data-character-name]").forEach(el => { el.textContent = displayName(el.dataset.characterName); });
  document.querySelectorAll(".char-btn[data-char] .char-name").forEach(el => { el.textContent = displayName(el.closest(".char-btn").dataset.char); });
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
  document.getElementById("lang-toggle").textContent = currentLang === "ko" ? "EN" : "KO";
  applySeasonLabels();
  document.querySelectorAll("[data-i18n-aria]").forEach(el => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
  document.querySelectorAll("[data-i18n-title]").forEach(el => { el.title = t(el.dataset.i18nTitle); });
  document.dispatchEvent(new Event("colors-language-change"));
}

// 메인 로비와 사이드바의 시즌 문구를 현재 시즌에 맞춰 함께 갱신한다.
function applySeasonLabels() {
  const seasonLabel = CURRENT_SEASON === "beta8"
    ? (currentLang === "ko" ? "베타 시즌 8 · 할로윈 KNOCKOUT" : "Beta Season 8 · Halloween Knockout")
    : CURRENT_SEASON === "beta7"
    ? (currentLang === "ko" ? "베타 시즌 7 · 잃어버린 황금 유적" : "Beta Season 7 · Lost Golden Ruins")
    : CURRENT_SEASON === "beta6"
    ? (currentLang === "ko" ? "베타 시즌 6" : "Beta Season 6")
    : CURRENT_SEASON === "beta5"
    ? (currentLang === "ko" ? "베타 시즌 5" : "Beta Season 5")
    : CURRENT_SEASON === "beta4"
    ? (currentLang === "ko" ? "베타 시즌 4" : "Beta Season 4")
    : CURRENT_SEASON === "beta3"
    ? (currentLang === "ko" ? "베타 시즌 3" : "Beta Season 3")
    : CURRENT_SEASON === "beta2"
    ? (currentLang === "ko" ? "베타 시즌 2" : "Beta Season 2")
    : IS_BETA_SEASON
    ? (currentLang === "ko" ? "베타 시즌 1" : "Beta Season 1")
    : (currentLang === "ko" ? "알파 시즌 4" : "Alpha Season 4");
  const tag = document.querySelector(".lobby-season-tag");
  const sidebarSeason = document.getElementById("sidebar-profile-season");
  if (tag) tag.textContent = seasonLabel;
  if (sidebarSeason) sidebarSeason.textContent = seasonLabel;
  document.querySelectorAll(".lobby-version").forEach((el) => { el.textContent = CURRENT_VERSION; });
  document.querySelectorAll('[data-i18n="charCount"]').forEach((el) => {
    el.textContent = currentLang === "ko" ? `캐릭터 ${ROSTER.length}종` : `${ROSTER.length} Characters`;
  });
}

function setLanguage(lang) {
  currentLang = lang === "en" ? "en" : "ko";
  localStorage.setItem("skullCreekLang", currentLang);
  const account = loadAccount();
  if (account) {
    account.lang = currentLang;
    saveAccount(account);
  }
  applyLanguage();
  const updatedAccount = loadAccount();
  if (updatedAccount) updateLobbyUI(updatedAccount);
}

const canvas = document.getElementById("game-canvas");
const messageOverlay = document.getElementById("message-overlay");
const accountCreation = document.getElementById("account-creation");
const lobbyMain = document.getElementById("lobby-main");
const idInput = document.getElementById("id-input");
const nicknameInput = document.getElementById("nickname-input");
const createAccountBtn = document.getElementById("create-account-btn");
const dailyLogin = document.getElementById("daily-login");
const dailyLoginNickname = document.getElementById("daily-login-nickname");
const dailyLoginLevel = document.getElementById("daily-login-level");
const dailyIdInput = document.getElementById("daily-id-input");
const dailyLoginError = document.getElementById("daily-login-error");
const dailyLoginBtn = document.getElementById("daily-login-btn");
const dailyRewardToggle = document.getElementById("daily-reward-toggle");
const dailyRewardBadge = document.getElementById("daily-reward-badge");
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
const accountRecoveryBtn = document.getElementById("account-recovery-btn");
const accountRecoveryInfo = document.getElementById("account-recovery-info");
const accountSwitch = document.getElementById("account-switch");
const switchIdInput = document.getElementById("switch-id-input");
const switchNicknameInput = document.getElementById("switch-nickname-input");
const accountSwitchError = document.getElementById("account-switch-error");
const startBattleBtn = document.getElementById("start-battle-btn");
const lobbyEventMap = document.getElementById("lobby-event-map");
const mobileEventToggle = document.getElementById("mobile-event-toggle");
const eventCountdown = document.getElementById("event-countdown");
const modeSelector = document.getElementById("mode-selector");
const modeSoccerBtn = document.getElementById("mode-soccer");
const characterPanel = document.getElementById("character-panel");
const characterPanelClose = document.getElementById("character-panel-close");
const characterToggle = document.getElementById("character-toggle");
const characterActions = document.getElementById("character-actions");
const tryCharacterBtn = document.getElementById("try-character-btn");
const confirmCharacterBtn = document.getElementById("confirm-character-btn");
const exitTrainingBtn = document.getElementById("exit-training-btn");
const lobbyNickname = document.getElementById("lobby-nickname");
const lobbyLevel = document.getElementById("lobby-level");
const sidebarProfileNickname = document.getElementById("sidebar-profile-nickname");
const sidebarProfileLevel = document.getElementById("sidebar-profile-level");
const patchnotesDock = document.getElementById("patchnotes-dock");
const lobbyDockActions = document.getElementById("lobby-dock-actions");
const noticeToggle = document.getElementById("notice-toggle");
const noticePanel = document.getElementById("notice-panel");
const patchnotesToggle = document.getElementById("patchnotes-toggle");
const patchnotesPanel = document.getElementById("patchnotes");
const matchupToggle = document.getElementById("matchup-toggle");
const matchupPanel = document.getElementById("matchup-table");
lobbyDockActions.prepend(matchupToggle);
lobbyDockActions.append(patchnotesToggle);
patchnotesDock.append(matchupPanel);
patchnotesDock.append(patchnotesPanel);
const lobbyTrophies = document.getElementById("lobby-trophies");
const lobbyRecord = document.getElementById("lobby-record");
const lobbyWinrate = document.getElementById("lobby-winrate");
const resultOverlay = document.getElementById("result-overlay");
const resultTitle = document.getElementById("result-title");
const resultBody = document.getElementById("result-body");
const resultStats = document.getElementById("result-stats");
const resultStreak = document.getElementById("result-streak");
// Main Champions crown reward skins, one per character (only the champion's is granted to participants).
for (const id of MAIN_CHAMPIONS.roster) SKINS[mainChampionsCrownSkin(id)] ??= { id: mainChampionsCrownSkin(id), name: "챔피언스 왕관", nameEn: "Champions Crown", character: id, season: "mainChampions", rarity: "legendary", cost: 0, desc: "메인 시즌 8 챔피언스 우승 기념 왕관", descEn: "Crown for the Main Season 8 Champions winner" };
const playAgainButton = document.getElementById("play-again-button");
const restartButton = document.getElementById("restart-button");
const healthFill = document.getElementById("health-fill");
const healthValue = document.getElementById("health-value");
const healthText = document.getElementById("health-text");
const reloadState = document.getElementById("reload-state");
const attackState = document.getElementById("attack-state");
const charName = document.getElementById("char-name");
const spreadState = document.getElementById("spread-state");
const reloadBar = document.getElementById("reload-bar");
const survivorsLabel = document.getElementById("survivors");
const survivorsPanel = survivorsLabel.parentElement;
const showdownAnnounceEl = document.getElementById("showdown-announce");
const gameTitleAnnounceEl = document.getElementById("game-title-announce");
const showdownMusic = new Audio("./assets/showdown-theme.mp3");
showdownMusic.loop = true;
const showdownBgm = new Audio("./assets/unused/showdown-bgm.mp3");
showdownBgm.loop = true;
const lobbyBgm = new Audio("./assets/unused/lobby-bgm.mp3");
lobbyBgm.loop = true;
const betaLobbyBgm = new Audio("./assets/unused/beta-lobby-bgm.mp3");
betaLobbyBgm.loop = true;
const beta2LobbyBgm = new Audio("./assets/unused/beta2-lobby-bgm.mp3?v=1.5.2");
beta2LobbyBgm.loop = true;
const beta4LobbyBgm = new Audio("./assets/unused/beta4-rooftop-motion.mp3?v=1.5.4");
beta4LobbyBgm.loop = true;
const beta5LobbyBgm = new Audio("./assets/unused/beta5-clockwork-midway.mp3?v=1");
beta5LobbyBgm.loop = true;
const beta7LobbyBgm = new Audio("./assets/unused/beta7-beneath-sun-bleached-stone.mp3?v=1");
beta7LobbyBgm.loop = true;
const beta8LobbyBgm = new Audio("./assets/beta8-midnight-at-the-manor-gates.mp3?v=1");
beta8LobbyBgm.loop = true;
const gemGrabBgm = new Audio("./assets/unused/beta7-before-the-vault-closes.mp3?v=1");
gemGrabBgm.loop = true;
const beta6LobbyBgm = new Audio("./assets/unused/beta6-high-noon-tide.mp3?v=1");
beta6LobbyBgm.loop = true;
const storedMasterVolume = Number.parseFloat(localStorage.getItem("colorsMasterVolume"));
let masterVolume = Number.isFinite(storedMasterVolume) ? THREE.MathUtils.clamp(storedMasterVolume, 0, 1) : 1;

function applyMasterVolume() {
  // 설정에 표시되는 비율과 실제 출력 비율을 동일하게 유지한다.
  const outputVolume = masterVolume;
  const mediaTracks = [beta8LobbyBgm, beta7LobbyBgm, gemGrabBgm, lobbyBgm, betaLobbyBgm, beta2LobbyBgm, beta4LobbyBgm, beta5LobbyBgm, beta6LobbyBgm, showdownBgm, showdownMusic];
  const baseVolumes = [0.45, 0.45, 0.45, 0.45, 0.45, 0.45, 0.45, 0.45, 0.45, 0.5, 0.9];
  mediaTracks.forEach((track, index) => {
    track.volume = baseVolumes[index] * outputVolume;
    track.muted = outputVolume === 0;
  });
  if (state?.masterGain && state.audioContext) {
    state.masterGain.gain.setValueAtTime(outputVolume, state.audioContext.currentTime);
  }
}

function pauseLobbyBgm() {
  lobbyBgm.pause();
  betaLobbyBgm.pause();
  beta2LobbyBgm.pause();
  beta4LobbyBgm.pause();
  beta5LobbyBgm.pause();
  beta6LobbyBgm.pause(); beta8LobbyBgm.pause(); beta7LobbyBgm.pause(); gemGrabBgm.pause(); knockoutBgm.pause();
}

function stopAllBgm() {
  pauseLobbyBgm();
  showdownBgm.pause();
  showdownMusic.pause();
}

function playLobbyBgm() {
  if (!state.audioEnabled) return;
  showdownBgm.pause();
  showdownMusic.pause();
  const activeLobbyBgm = CURRENT_SEASON === "beta8" ? beta8LobbyBgm : CURRENT_SEASON === "beta7" ? beta7LobbyBgm : CURRENT_SEASON === "beta6" ? beta6LobbyBgm : CURRENT_SEASON === "beta5" ? beta5LobbyBgm : CURRENT_SEASON === "beta4" ? beta4LobbyBgm : CURRENT_SEASON === "beta2" ? beta2LobbyBgm : IS_BETA_SEASON ? betaLobbyBgm : lobbyBgm;
  [beta8LobbyBgm, beta7LobbyBgm, gemGrabBgm, lobbyBgm, betaLobbyBgm, beta2LobbyBgm, beta4LobbyBgm, beta5LobbyBgm, beta6LobbyBgm].filter((bgm) => bgm !== activeLobbyBgm).forEach((bgm) => bgm.pause());
  applyMasterVolume();
  activeLobbyBgm.play().catch(() => {});
}
const zonePanel = document.getElementById("zone-panel");
const zoneState = document.getElementById("zone-state");
const zoneTimer = document.getElementById("zone-timer");
const warning = document.getElementById("warning");
const ammoPips = document.getElementById("ammo-fan");
const killFeed = document.getElementById("kill-feed");
const spectatorExitButton = document.getElementById("spectator-exit-button");
const hitMarker = document.getElementById("hit-marker");
const damageTakenIndicator = document.getElementById("damage-taken-indicator");
const crosshairEl = document.getElementById("crosshair");
const mobileJoystick = document.getElementById("mobile-joystick");
const mobileJoystickThumb = document.getElementById("mobile-joystick-thumb");
const mobileAttackButton = document.getElementById("mobile-attack-button");
const aimModeButton = document.getElementById("aim-mode-button");
const ultimateButton = document.getElementById("ultimate-button");
const ultimateStateEl = document.getElementById("ultimate-state");
const mapNameEl = document.getElementById("map-name");
const cwHud = document.getElementById("chop-wood-hud");
const cwTreeAFill = document.getElementById("cw-tree-a-fill");
const cwTreeBFill = document.getElementById("cw-tree-b-fill");
const cwTreeAText = document.getElementById("cw-tree-a-text");
const cwTreeBText = document.getElementById("cw-tree-b-text");
const cwTreeALabel = document.getElementById("cw-tree-a-label");
const cwTreeBLabel = document.getElementById("cw-tree-b-label");
const cwAxeIcon = document.getElementById("cw-axe-icon");
const cwAxeName = document.getElementById("cw-axe-name");
const cwChopBar = document.getElementById("cw-chop-bar");
const cwChopLabel = document.getElementById("cw-chop-label");
const cwChopFill = document.getElementById("cw-chop-progress-fill");
const cwRespawnEl = document.getElementById("cw-respawn");
const lobbyCoins = document.getElementById("lobby-coins");
const lobbyCredits = document.getElementById("lobby-credits");
const shopOverlay = document.getElementById("shop-overlay");
const shopCoins = document.getElementById("shop-coins");
const shopCredits = document.getElementById("shop-credits");
const shopCloseBtn = document.getElementById("shop-close-btn");
const shopContent = document.getElementById("shop-levelup");
const shopCharsContent = document.getElementById("shop-chars");
const shopSkinsContent = document.getElementById("shop-skins");
const openShopBtn = document.getElementById("open-shop-btn");
const eventTakeDownBtn = document.getElementById("event-takedown-btn");
const noticeEventStartBtn = document.getElementById("notice-event-start-btn");
const tdMapInfoBtn = document.getElementById("td-map-info-btn");
const tdMapOverlay = document.getElementById("td-map-overlay");
const tdCharSelectOverlay = document.getElementById("td-char-select-overlay");
const tdCharSelectGrid = document.getElementById("td-char-select-grid");
const tdCharSelectCloseBtn = document.getElementById("td-char-select-close-btn");
const matchmakingOverlay = document.getElementById("matchmaking-overlay");
const matchmakingStatus = document.getElementById("matchmaking-status");
const matchmakingCountdown = document.getElementById("matchmaking-countdown");
const matchmakingPlayersList = document.getElementById("matchmaking-players");
const matchmakingCancelBtn = document.getElementById("matchmaking-cancel-btn");

// ── Multiplayer state ────────────────────────────────────────────────────
let mpConfig = null;           // null = solo, { players, isHost, hostId }
const mpNetFighters = {};      // networkId → fighter
let mpLastSync = 0;
let mpBossLastSync = 0;
let mpLastSentPosition = null;
const MP_SYNC_INTERVAL = 1 / 30; // 30 Hz player movement
const MP_BOSS_SYNC_INTERVAL = 0.08; // 12.5 Hz larger authoritative snapshot
const MP_MAX_PREDICTION = 0.1;
const tdMapCloseBtn = document.getElementById("td-map-close-btn");
const tdMapCanvas = document.getElementById("td-map-canvas");
const LOW_END_DEVICE = matchMedia("(pointer: coarse)").matches || (navigator.deviceMemory ?? 8) <= 4;
const GAME_PIXEL_RATIO = Math.min(window.devicePixelRatio, LOW_END_DEVICE ? 1 : 1.5);
const UI_PIXEL_RATIO = Math.min(GAME_PIXEL_RATIO, 1.25);

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  powerPreference: "high-performance",
});
renderer.setPixelRatio(GAME_PIXEL_RATIO);
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = !LOW_END_DEVICE;
renderer.shadowMap.type = LOW_END_DEVICE ? THREE.BasicShadowMap : THREE.PCFShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
const galeStrikeTexture = new THREE.TextureLoader().load("./assets/vfx/gale-strike.png");
galeStrikeTexture.colorSpace = THREE.SRGBColorSpace;
scene.background = new THREE.Color(0xc98353);
scene.fog = new THREE.Fog(0xc98353, 55, 120);

const camera = new THREE.PerspectiveCamera(80, window.innerWidth / window.innerHeight, 0.1, 250);
camera.position.set(0, 8, 10);

const clock = new THREE.Clock();
const listener = new THREE.AudioListener();
camera.add(listener);

const worldRadius = 52;

const tdMapRenderer = new THREE.WebGLRenderer({ canvas: tdMapCanvas, antialias: true, powerPreference: "high-performance" });
tdMapRenderer.setPixelRatio(UI_PIXEL_RATIO);
tdMapRenderer.setSize(480, 480);
tdMapRenderer.outputColorSpace = THREE.SRGBColorSpace;
const tdMapCamera = new THREE.OrthographicCamera(-58, 58, 58, -58, 0.1, 200);
tdMapCamera.up.set(0, 0, -1);
tdMapCamera.position.set(0, 100, 0);
tdMapCamera.lookAt(0, 0, 0);
let tdMapOpen = false;

const attackDepth = 6;
const attackWidth = 2.3;
const attackHalfWidth = attackWidth * 0.5;
// CHARACTERS.red.attackWidthMultiplier(1 + 0.5/1.7)는 베타 테스트 페이지의
// 기준폭(1.7) 대비 "+0.5타일"이 되도록 설계된 배율이다. 실제 게임의 attackWidth(2.3)는
// 그 기준과 달라서 배율을 그대로 곱하면 패치노트보다 훨씬 크게 버프된다.
// 패치노트 문구("0.5타일 증가")를 그대로 따르기 위해 여기선 배율 대신 고정폭을 더한다.
const redAttackHalfWidth = attackHalfWidth + 0.25;
const baseMoveSpeed = 10.4;
const turnSpeed = 4.4;

// 베타 시즌 1은 이 시각에 자동으로 열린다. 미리 배포해두면 클라이언트가
// 자정을 넘기는 순간(새로고침 기준) 알아서 전환된다 — 수동 배포가 필요 없다.
const BETA_SEASON_START_AT = new Date("2026-07-27T00:00:00+09:00").getTime();
const BETA_SEASON_2_START_AT = new Date("2026-08-03T00:00:00+09:00").getTime();
// v1.5.3은 2026-08-10 16:00 KST에 예약 오픈된다.
const BETA_SEASON_2_END_AT = new Date("2026-08-10T16:00:00+09:00").getTime();
const BETA_SEASON_3_START_AT = new Date("2026-08-10T16:00:00+09:00").getTime();
const BETA_SEASON_4_START_AT = new Date("2026-08-24T18:00:00+09:00").getTime();
const BETA_SEASON_5_START_AT = new Date("2026-09-07T18:00:00+09:00").getTime();
const BETA_SEASON_6_START_AT = new Date("2026-09-21T18:00:00+09:00").getTime();
const BETA_SEASON_7_START_AT = new Date("2026-10-13T00:00:00+09:00").getTime();
const BETA_SEASON_8_START_AT = new Date("2026-10-31T00:00:00+09:00").getTime();
const CURRENT_VERSION = Date.now() >= BETA_SEASON_8_START_AT ? "v1.8.10" : Date.now() >= BETA_SEASON_7_START_AT ? "v1.7.0.7" : Date.now() >= BETA_SEASON_6_START_AT ? "v1.6.0" : Date.now() >= BETA_SEASON_5_START_AT ? "v1.5.5" : Date.now() >= BETA_SEASON_4_START_AT ? "v1.5.4" : Date.now() >= BETA_SEASON_3_START_AT ? "v1.5.3" : "v1.5.2";
const CURRENT_SEASON = Date.now() >= BETA_SEASON_8_START_AT ? "beta8" : Date.now() >= BETA_SEASON_7_START_AT ? "beta7" : Date.now() >= BETA_SEASON_6_START_AT ? "beta6" : Date.now() >= BETA_SEASON_5_START_AT
  ? "beta5"
  : Date.now() >= BETA_SEASON_4_START_AT
  ? "beta4"
  : Date.now() >= BETA_SEASON_3_START_AT
  ? "beta3"
  : Date.now() >= BETA_SEASON_2_START_AT && Date.now() < BETA_SEASON_2_END_AT
  ? "beta2"
  : Date.now() >= BETA_SEASON_START_AT ? "beta1" : "alpha4";
const IS_BETA_SEASON = CURRENT_SEASON.startsWith("beta");
// Season 7 moved every main fighter onto the shared season combat engine; Season 8 keeps it.
const SEASON_ENGINE = ["beta7", "beta8"].includes(CURRENT_SEASON);
// Season 8 battle music from the beta: graveyard theme for matches, gem-heist theme for Gem Grab.
if (CURRENT_SEASON === "beta8") {
  showdownBgm.src = "./assets/beta8-graveyard-gambit.mp3?v=1";
  gemGrabBgm.src = "./assets/beta8-the-midnight-gem-heist.mp3?v=1";
}
document.body.dataset.season=CURRENT_SEASON;
if (["beta6", "beta7", "beta8"].includes(CURRENT_SEASON)) {
  // Season 8 uses the beta8 values unchanged; the Season 7 main-only tweaks below do not apply.
  const releaseStats = CURRENT_SEASON === "beta8" ? applyBeta8Balance(applyBeta7Balance(BETA_CHARACTERS)) : CURRENT_SEASON === "beta7" ? applyBeta7Balance(BETA_CHARACTERS) : applyBeta6Balance(BETA_CHARACTERS);
  if (CURRENT_SEASON === "beta8") {
    releaseStats.orange.orangeUltimateEnabled = true;
    releaseStats.purple.purpleUltimateEnabled = true;
    // Main aims Crystal's bind: the engine takes the first enemy inside this width, matching the warning line.
    releaseStats.crystal.ultimate.width = releaseStats.crystal.ultimate.telegraphWidth;
    // Main-only Season 8 balance (v1.8.4): pull the strongest and weakest 1v1 characters toward the pack.
    Object.assign(releaseStats.red, { maxHealth: 8000, attackDamage: 2200 });
    releaseStats.orange.bombSplashDamage = 1000;
    Object.assign(releaseStats.cyan, { maxHealth: 7000, spreadLineDamage: 900, spreadLineRange: 9.5 });
    releaseStats.cyan.basicAttack.description = releaseStats.cyan.basicAttack.description.replace("알약당 700 피해, 사거리 8.33타일", "알약당 900 피해, 사거리 9.5타일");
    releaseStats.cyan.basicAttack.descriptionEn = releaseStats.cyan.basicAttack.descriptionEn.replace("deals 700 damage with a 8.33-tile range", "deals 900 damage with a 9.5-tile range");
    Object.assign(releaseStats.mint, { maxHealth: 7000, iceBulletDamage: 1100 });
    // Main v1.8.6: the first beta/official balance pack (11.22) carried over to main.
    releaseStats.red.reloadDuration = 1.1;
    Object.assign(releaseStats.purple.ultimate, { damage: 5000, projectileRange: 60, projectileSpread: Math.PI / 3 });
    releaseStats.purple.ultimate.description = releaseStats.purple.ultimate.description.replace("즉시 1000 피해", "즉시 5000 피해").replace("가시 16발을 사방으로 발사합니다. 가시는 사거리 10타일,", "가시 16발을 바라보는 방향 60도 부채꼴로 발사합니다. 가시는 벽에 닿을 때까지 날아가고,");
    releaseStats.purple.ultimate.descriptionEn = releaseStats.purple.ultimate.descriptionEn.replace("deals 1000 damage", "deals 5000 damage").replace("fires 16 thorns from the center. Each thorn deals 550 damage with 10-tile range;", "fires 16 thorns forward in a 60-degree fan. Each thorn flies until it hits a wall and deals 550 damage;");
    releaseStats.cyan.ultimate.range = 10.5;
    // Main v1.8.9: Cyan fires sooner and more often (windup 0.08 → 0.04 s, cooldown 0.35 → 0.3 s).
    Object.assign(releaseStats.cyan, { attackWindup: 0.04, attackCooldown: 0.3 });
    // Main v1.8.9: the 11.26 beta/official adjustments by the same proportion.
    Object.assign(releaseStats.chartreuse, { chartreuseDamage: 1450, chartreuseEnhancedDamage: 2900, projectileSize: 0.33 });
    releaseStats.crimson.attackCooldown = 0.64;
    releaseStats.salmon.directDamage = 2000;
    releaseStats.salmon.basicAttack.description = releaseStats.salmon.basicAttack.description.replace("가장 가까운 적 1명에게 3000 피해", "가장 가까운 적 1명에게 2600 피해");
    // Main v1.8.9: Yellow takes the beta/official basic attack (main was last in knockout simulations).
    Object.assign(releaseStats.yellow, { maxHealth: 6800, electricDamage: 2700, electricRange: 14, electricSpeed: 30, electricRadius: 0.5, shockSlowPercent: 0.4, attackDelay: 0, attackWindup: 0, botCircuitOnlyOnEnemies: true });
    releaseStats.yellow.basicAttack.description = releaseStats.yellow.basicAttack.description.replace("이동속도를 25% 감소", "이동속도를 40% 감소");
    releaseStats.yellow.basicAttack.descriptionEn = releaseStats.yellow.basicAttack.descriptionEn.replace("by 25%", "by 40%");
  }
  // Main-only balance adjustments; beta definitions remain separate.
  if (CURRENT_SEASON === "beta7") {
    const azure = releaseStats.azure;
    const oldRideDuration = azure.surfDashDistance / azure.surfSpeed;
    azure.surfDashDistance += 2;
    azure.surfSpeed = azure.surfDashDistance / (oldRideDuration * 0.7);
    azure.basicAttack.description = `파도를 타고 전방 ${azure.surfDashDistance}타일 이동하며, 앞쪽 ${azure.surfLength}×${azure.surfWidth}타일 범위의 적에게 ${azure.surfDamage} 피해를 줍니다. 이동 시간이 30% 짧아집니다.`;
    azure.basicAttack.descriptionEn = `Rides a wave ${azure.surfDashDistance} tiles forward and deals ${azure.surfDamage} damage in a ${azure.surfLength}-by-${azure.surfWidth}-tile area ahead. Ride time is reduced by 30%.`;
    Object.assign(releaseStats.crimson, {
      projectileDodgeSpeedMultiplier: 1.35,
      projectileDodgeCooldown: 0.45,
      projectileDodgeThreatOnly: true,
    });
    releaseStats.crystal.crystalDamage = 2200;
    releaseStats.crystal.crystalHomingTurnRate = 2.2;
    releaseStats.crystal.fragmentDamage = 1100;
    releaseStats.crystal.shardDamage = 550;
    releaseStats.crystal.fragmentHitLimit = 3;
    releaseStats.crystal.shardHitLimit = 4;
    releaseStats.crystal.ultimate.width = 2.2;
    releaseStats.crystal.basicAttack.description = "2200 피해의 첫 수정탄이 발사 시 선택된 적을 향해 방향을 보정하며 날아갑니다. 6개 조각(각 1100 피해), 다시 12개 작은 조각(각 550 피해)으로 분열하며 조각은 추적하지 않습니다. 같은 적에게 첫 수정탄은 1회, 2단계 조각은 최대 3회, 3단계 조각은 최대 4회 적중합니다.";
    releaseStats.crystal.basicAttack.descriptionEn = "The first 2,200-damage crystal steers toward the enemy selected at launch. It splits into six fragments (1,100 damage each), then twelve shards (550 damage each); fragments do not home. The same target can be hit once by the first crystal, up to three times by stage-two fragments, and up to four times by stage-three shards.";
  }
  for (const [id, stats] of Object.entries(releaseStats)) {
    // 라벤더·살몬은 시즌 8 출시: 시즌 7 메인 로스터에 등록하지 않는다.
    if (CURRENT_SEASON !== "beta8" && ["lavender", "salmon"].includes(id)) continue;
    const current = CHARACTERS[id] || {};
    const merged = { ...current, ...stats, color: current.color ?? ({ azure: 0x007fff, crystal: 0x6ee7ff, lavender: 0xb48be8, salmon: 0xfe7974 }[id] ?? 0xffffff), walk: current.walk ?? CHARACTERS.red.walk };
    // 베타 궁극기 객체에는 이름·설명만 있는 경우가 있어 통째로 덮으면 피해·범위·충전량이 사라진다(NaN 판정).
    for (const key of ["ultimate", "special"]) {
      if (current[key] && stats[key]) merged[key] = { ...current[key], ...stats[key] };
    }
    if (stats.special) merged.ultimate = { ...stats.special };
    CHARACTERS[id] = merged;
  }
  // 베타 크림슨·골드는 궁극기 수치를 바깥 칸에 둔다. 본 게임이 읽는 ultimate 안으로 옮긴다.
  const crimson = releaseStats.crimson;
  Object.assign(CHARACTERS.crimson.ultimate, {
    damage: crimson.ultimateDamage ?? CHARACTERS.crimson.ultimate.damage,
    size: crimson.ultimateLength ?? CHARACTERS.crimson.ultimate.size,
    knockback: crimson.ultimateKnockback ?? CHARACTERS.crimson.ultimate.knockback,
    chargeRequired: crimson.ultimateChargeRequired ?? CHARACTERS.crimson.ultimate.chargeRequired,
  });
  CHARACTERS.gold.ultimate.chargeRequired = releaseStats.gold.ultimateChargeRequired ?? CHARACTERS.gold.ultimate.chargeRequired;
}
const ALPHA_SEASONS = ["alpha1", "alpha2", "alpha3", "alpha4"];
const ALPHA_REWARD_DATE = "2026-07-26";
const ALPHA_PARTICIPATION_REWARD_SKIN = "alpha_champion_cyan";
const SEASONS = {
  alpha1: "알파 시즌 1",
  alpha2: "알파 시즌 2",
  alpha3: "알파 시즌 3",
  alpha4: "알파 시즌 4",
  beta1: "베타 시즌 1",
  beta2: "베타 시즌 2",
  beta3: "베타 시즌 3",
  beta4: "베타 시즌 4",
  beta5: "베타 시즌 5",
  beta6: "베타 시즌 6",
  beta7: "베타 시즌 7",
  beta8: "베타 시즌 8",
};

// 베타 시즌 1 캐릭터 등급 — 일반은 기본 보유, 희귀/영웅은 크레딧으로 구매
// 본 게임에 실제로 구현된 궁극기만 여기에 넣는다. HUD 버튼, 발동, 캐릭터 설명이
// 모두 이 목록을 따르므로 구현 안 된 궁극기가 설명에만 노출되는 일이 없다.
// 레드 궁극기(레드 가드)는 아직 정식 출시 전이라 카드 노출·전투 사용 모두 비활성화한다.
const ULTIMATE_CHARACTERS = new Set([...(SEASON_ENGINE ? ["orange", "purple", "crystal"] : []), ...(CURRENT_SEASON === "beta8" ? ["lavender", "salmon"] : []),"red", "green", "blue", "yellow", "cyan", "crimson", "gold", "ivory", "pink", "chartreuse", "mint", "azure"]);

const CHARACTER_RARITY = {
  red: "common", green: "common", blue: "common",
  orange: "rare", yellow: "rare", cyan: "rare", purple: "rare", pink: "rare",
  crimson: "hero", gold: "legendary", ivory: "hero", chartreuse: "hero", mint: "hero", azure: "hero", crystal: "hero", lavender: "hero", salmon: "hero",
};
const RARITY_PRICE = { common: 0, rare: 200, hero: 900, legendary: 1200 };
const DEFAULT_OWNED_CHARACTERS = ["red", "green", "blue"];
// 베타 이전 계정은 이 8종을 이미 자유롭게 쓰고 있었으므로 그대로 승계한다
const PRE_BETA_CHARACTERS = ["red", "green", "blue", "orange", "yellow", "cyan", "purple", "pink"];
// 베타 시즌 전에는 크림슨과 등급 잠금이 아직 없다
const ROSTER = SEASON_ENGINE ? Object.keys(CHARACTERS) : ["beta2", "beta3", "beta4", "beta5", "beta6"].includes(CURRENT_SEASON)
  ? [...PRE_BETA_CHARACTERS, "crimson", "gold", "ivory", ...(["beta4", "beta5", "beta6"].includes(CURRENT_SEASON) ? ["chartreuse"] : []), ...(["beta5", "beta6"].includes(CURRENT_SEASON) ? ["mint"] : []), ...(CURRENT_SEASON === "beta6" ? ["azure"] : [])]
  : IS_BETA_SEASON ? [...PRE_BETA_CHARACTERS, "crimson"] : [...PRE_BETA_CHARACTERS];

function createCharacterStats(characterIds = ROSTER) {
  return Object.fromEntries(characterIds.map((characterId) => [characterId, { wins: 0, games: 0 }]));
}

function ensureCharacterStats(stats, characterIds = ROSTER) {
  let changed = false;
  for (const characterId of characterIds) {
    if (!stats[characterId]) {
      stats[characterId] = { wins: 0, games: 0 };
      changed = true;
    }
  }
  return changed;
}

// 계정 전체 트로피와 별개로 캐릭터별 트로피를 추적한다. 계산식과 적용 지점은
// 계정 트로피와 동일(recordGameResult)하되, 저장 위치만 캐릭터별로 나뉜다.
function createCharacterTrophies(characterIds = ROSTER) {
  return Object.fromEntries(characterIds.map((characterId) => [characterId, 0]));
}

function ensureCharacterTrophies(trophies, characterIds = ROSTER) {
  let changed = false;
  for (const characterId of characterIds) {
    if (typeof trophies[characterId] !== "number") {
      trophies[characterId] = 0;
      changed = true;
    }
  }
  return changed;
}

function getSeasonCharacterIds(stats) {
  const recordedIds = Object.keys(stats || {});
  return [...ROSTER, ...recordedIds.filter((characterId) => !ROSTER.includes(characterId))];
}

function getCharacterPrice(charKey) {
  return RARITY_PRICE[CHARACTER_RARITY[charKey]] ?? 0;
}

function ownsCharacter(account, charKey) {
  if (!IS_BETA_SEASON) return true;
  if (!account) return true;
  if (getCharacterPrice(charKey) === 0) return true;
  return (account.ownedCharacters ?? PRE_BETA_CHARACTERS).includes(charKey);
}

function showToast(msg) {
  const el = document.createElement("div");
  el.textContent = msg;
  el.style.cssText = "position:fixed;bottom:120px;left:50%;transform:translateX(-50%);background:#333;color:#fff;padding:8px 18px;border-radius:8px;font-size:13px;z-index:9999;pointer-events:none";
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2000);
}

const LEVEL_UP_COST = [0, 200, 500, 1000, 2000, 4000];
const MAX_CHAR_LEVEL = 6;
const LEVEL_BONUS_PER_LEVEL = 0.02;

const MASTERY_TIERS = [
  { name: "Bronze", emoji: "🥉", threshold: 10 },
  { name: "Silver", emoji: "🥈", threshold: 50 },
  { name: "Gold", emoji: "🥇", threshold: 100 },
  { name: "Diamond", emoji: "💎", threshold: 250 },
  { name: "Master", emoji: "👑", threshold: 500 },
];

function getMasteryTier(wins) {
  let tier = null;
  for (const t of MASTERY_TIERS) {
    if (wins >= t.threshold) tier = t;
  }
  return tier;
}

function getCharLevel(account, charKey) {
  if (!account.charLevels) return 1;
  return account.charLevels[charKey] ?? 1;
}

function getLevelMultiplier(level) {
  return 1 + (level - 1) * LEVEL_BONUS_PER_LEVEL;
}

function applySkin(group, skinId) {
  if (!skinId || !SKINS[skinId]) return;
  if (skinId === "alpha_red" || skinId === "alpha_champion_cyan" || skinId.startsWith("crown_")) {
    const crown = createHighPolyCrown(getCrownVariant(skinId));
    if (getHeadwearModel(group)) {
      crown.visible = false;
      crown.userData.autoFitHeadwear = true;
      crown.userData.seatBottomY = crown.userData.bottomY;
      // 0.22였을 때 왕관의 절반 이상이 머리 속에 파묻혀 보이던 문제 — 다른 머리
      // 장식(투구 0.02 등)과 비슷한 수준의 살짝 얹힌 느낌으로 줄임
      crown.userData.seatInset = 0.04;
      group.userData.headwear = crown;
    } else {
      fitCrownToHead(crown, 2.38);
    }
    group.add(crown);
    group.userData.crown = crown;
  }
  if (skinId.startsWith("beta_red_")) {
    applyRedThemePalette(group, skinId);
    const accessory = createRedThemeAccessory(skinId, Boolean(getHeadwearModel(group)));
    if (accessory) {
      group.add(accessory);
      group.userData.skinAccessory = accessory;
      const headwear = accessory.userData.headwearPart ?? accessory;
      if (headwear.userData.autoFitHeadwear) group.userData.headwear = headwear;
    }
  } else if (skinId.startsWith("beta2_gold_")) {
    applyRedThemePalette(group, skinId);
    const accessory = createGoldRushAccessory(skinId, Boolean(getHeadwearModel(group)));
    if (accessory) {
      group.add(accessory);
      group.userData.skinAccessory = accessory;
      const headwear = accessory.userData.headwearPart ?? accessory;
      if (headwear.userData.autoFitHeadwear) group.userData.headwear = headwear;
    }
  } else if (skinId.startsWith("beta6_")) {
    applyRedThemePalette(group, skinId);
  }
}

function applyRedThemePalette(group, skinId) {
  const model = group.userData.cyanModel ?? group;
  // GLB 캐릭터는 결국 MeshToonMaterial로 변환되어 metalness/roughness가 사라지므로
  // (금속 광택으로 스킨을 구별하던 원래 설계가 무의미해짐), 색 자체를 캐릭터 기본색과
  // 뚜렷이 다른 톤으로 잡고 emissive 글로우 + 반짝이 스프라이트로 구별한다.
  const tint = new THREE.Color({
    beta_red_orange: 0xb3261e,
    beta_red_crimson: 0x62000d,
    beta_red_red: 0xff2135,
    beta2_gold_yellow: 0xd9a520,
    beta2_gold_orange: 0xb8720a,
    beta2_gold_gold: 0xffc233,
    beta6_cyan_aqua_scout: 0x18d8e6,
    beta6_chartreuse_pufferfish_boy: 0xd8ee42,
    beta6_orange_citrus_luau_buddy: 0xff8730,
    beta6_azure_blue_wave_buddy: 0x16aee8,
  }[skinId] ?? 0xb3261e);
  const tintStrength = skinId === "beta_red_red" ? 0.72
    : skinId === "beta_red_crimson" ? 0.68
    : skinId === "beta2_gold_orange" ? 0.8
    : skinId === "beta2_gold_yellow" ? 0.75
    : skinId === "beta2_gold_gold" ? 0.78
    : 0.58;
  const isGoldSkin = skinId.startsWith("beta2_gold_");
  const emissive = isGoldSkin
    ? new THREE.Color(skinId === "beta2_gold_orange" ? 0x4a2a00 : skinId === "beta2_gold_gold" ? 0x4a3a00 : 0x3d2600)
    : null;
  const emissiveIntensity = skinId === "beta2_gold_orange" ? 0.65 : 0.5;
  const bodyMaterials = [];
  model.traverse((part) => {
    if (!part.isMesh || part.material?.isMeshBasicMaterial) return;
    const originals = Array.isArray(part.material) ? part.material : [part.material];
    const materials = originals.map((original) => {
      const material = original.clone();
      if (material.color) {
        // material.color는 map 텍스처 위에 곱해지는 값이라, 이미 오렌지/노랑으로
        // 칠해진 텍스처 위에 lerp만 하면 "살짝 어두운 원래 색"이 될 뿐 골드로
        // 안 바뀐다(곱셈이라 밝아질 수도 없음). map을 통째로 떼면 눈동자·흰자·입처럼
        // 같은 텍스처에 같이 그려진 얼굴 디테일까지 사라진다. 그래서 골드 스킨은
        // 채도 높은(피부색) 픽셀만 목표 색으로 다시 칠한 텍스처로 교체한다.
        if (isGoldSkin && material.map) {
          material.map = recolorSkinTintTexture(material.map, tint.getHex());
          material.color.set(0xffffff);
        } else if (isGoldSkin) {
          material.color.copy(tint);
        } else {
          material.color.lerp(tint, tintStrength);
        }
      }
      if ("roughness" in material) material.roughness = isGoldSkin ? 0.22 : skinId === "beta_red_red" ? 0.24 : 0.42;
      if ("metalness" in material) material.metalness = isGoldSkin ? 0.7 : skinId === "beta_red_red" ? 0.38 : 0.12;
      if (emissive && "emissive" in material) {
        material.emissive = emissive.clone();
        material.emissiveIntensity = emissiveIntensity;
      }
      bodyMaterials.push(material);
      return material;
    });
    part.material = Array.isArray(part.material) ? materials : materials[0];
  });
  group.userData.bodyMaterials = bodyMaterials;
  if (isGoldSkin) group.userData.goldSparkles = _addGoldSparkles(group, tint);
}

let _goldSparkleTex = null;
function _getGoldSparkleTexture() {
  if (_goldSparkleTex) return _goldSparkleTex;
  const c = document.createElement('canvas');
  c.width = 32; c.height = 32;
  const ctx = c.getContext('2d');
  const grad = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.35, 'rgba(255,244,190,0.9)');
  grad.addColorStop(1, 'rgba(255,244,190,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 32, 32);
  const tex = new THREE.CanvasTexture(c);
  return (_goldSparkleTex = tex);
}

// 골드 러쉬 스킨용 반짝임 — MeshToonMaterial엔 금속 광택이 없어서 색 변화만으론
// "고급스러운 느낌"이 안 나기 때문에, 카메라를 향하는 반짝이 스프라이트를 몸 주변에
// 붙여 시간에 따라 트윙클되게 한다. group(전투 유닛 기준 좌표계)에 직접 매단다.
function _addGoldSparkles(group, tint) {
  const tex = _getGoldSparkleTexture();
  const glintColor = tint.clone().lerp(new THREE.Color(0xffffff), 0.45);
  // [x, y, z, phase] — y는 GLB_FEET_Y(-1.85) ~ 머리 위(~1.9) 사이 전투 유닛 좌표
  const offsets = [
    [0.42, 1.05, 0.18, 0.0],
    [-0.42, 1.05, -0.18, 0.55],
    [0, 1.85, 0.1, 1.05],
    [0, 0.35, 0.4, 1.6],
    [0.25, -0.4, 0.35, 2.1],
  ];
  const sparkles = [];
  for (const [x, y, z, phase] of offsets) {
    const mat = new THREE.MeshBasicMaterial({
      map: tex, color: glintColor,
      transparent: true, opacity: 0, depthWrite: false,
      blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.24), mat);
    mesh.position.set(x, y, z);
    mesh.renderOrder = 15;
    mesh.frustumCulled = false;
    mesh.onBeforeRender = (renderer, scene, camera) => {
      const t = performance.now() * 0.0016 + phase * 2.2;
      const twinkle = Math.max(0, Math.sin(t)) ** 3;
      mesh.material.opacity = twinkle;
      const s = 0.5 + twinkle * 0.65;
      mesh.scale.set(s, s, s);
      mesh.lookAt(camera.position);
    };
    group.add(mesh);
    sparkles.push(mesh);
  }
  return sparkles;
}

// 베타 시즌 1 레드 테마 스킨 장식 — 등급이 높을수록 화려해진다
function createRedThemeAccessory(skinId, headAttached = false) {
  const accessory = new THREE.Group();
  const redMetal = new THREE.MeshStandardMaterial({
    color: skinId === "beta_red_crimson" ? 0x5a0010 : 0xd51f32,
    emissive: skinId === "beta_red_red" ? 0x5c0008 : 0x240002,
    emissiveIntensity: skinId === "beta_red_red" ? 0.8 : 0.35,
    metalness: 0.72,
    roughness: 0.24,
  });
  const gold = new THREE.MeshStandardMaterial({ color: 0xffc83d, metalness: 0.82, roughness: 0.2 });

  if (skinId === "beta_red_orange") {
    if (headAttached) {
      accessory.name = "OrangeSkinHat";
      accessory.visible = false;
      accessory.scale.set(1.74, 1.62, 1.74);
      accessory.userData.autoFitHeadwear = true;
      accessory.userData.seatBottomY = -0.045;
      accessory.userData.seatInset = 0.2;
    }
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.76, 0.09, 20), redMetal);
    brim.position.y = headAttached ? 0 : 2.25;
    const crownTop = new THREE.Mesh(new THREE.CylinderGeometry(0.43, 0.52, 0.48, 16), redMetal);
    crownTop.position.y = headAttached ? 0.24 : 2.48;
    const badge = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), gold);
    badge.position.set(0, headAttached ? 0.24 : 2.48, -0.48);
    accessory.add(brim, crownTop, badge);
    if (headAttached) {
      const band = new THREE.Mesh(new THREE.TorusGeometry(0.49, 0.045, 8, 28), gold);
      band.rotation.x = Math.PI / 2;
      band.position.y = 0.1;
      accessory.add(band);
    }
  } else if (skinId === "beta_red_crimson") {
    const hornGroup = new THREE.Group();
    hornGroup.name = "BloodCrimsonHorns";
    if (headAttached) {
      hornGroup.visible = false;
      hornGroup.userData.autoFitHeadwear = true;
      hornGroup.userData.seatBottomY = -0.08;
      hornGroup.userData.seatInset = 0.2;
      accessory.userData.headwearPart = hornGroup;
    } else {
      hornGroup.position.y = 2.38;
    }
    for (const side of [-1, 1]) {
      const horn = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.72, 10), redMetal);
      horn.position.set(side * 0.34, 0.28, 0);
      horn.rotation.z = side * THREE.MathUtils.degToRad(-15);
      hornGroup.add(horn);
      const hornBase = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.035, 7, 18), gold);
      hornBase.position.set(side * 0.34, -0.05, 0);
      hornBase.rotation.x = Math.PI / 2;
      hornGroup.add(hornBase);
    }
    accessory.add(hornGroup);

  } else if (skinId === "beta_red_red") {
    const halo = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.08, 10, 32), gold);
    halo.rotation.x = Math.PI / 2;
    halo.position.y = headAttached ? 0.34 : 2.6;
    const crest = new THREE.Mesh(new THREE.OctahedronGeometry(0.25), redMetal);
    crest.position.set(0, headAttached ? 0.08 : 2.25, -0.55);
    accessory.add(halo, crest);
    if (headAttached) {
      accessory.visible = false;
      accessory.userData.autoFitHeadwear = true;
      accessory.userData.seatInset = 0.02;
    }
  } else {
    return null;
  }

  accessory.traverse((part) => {
    if (!part.isMesh) return;
    part.castShadow = true;
    part.renderOrder = 5;
  });
  return accessory;
}

// 골드 러쉬 스킨용 소품 — 지금까지는 리컬러 + 반짝이 스프라이트만 있고
// beta_red_* 계열처럼 머리에 붙는 실제 소품이 없었다. 캐릭터별로 구분되는
// 골드 러쉬 테마 소품을 추가한다.
function createGoldRushAccessory(skinId, headAttached = false) {
  const accessory = new THREE.Group();
  const goldMetal = new THREE.MeshStandardMaterial({
    color: 0xffd34f, emissive: 0x7a4d00, emissiveIntensity: 0.4, metalness: 0.85, roughness: 0.2,
  });
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x3a2c12, metalness: 0.6, roughness: 0.4 });

  if (skinId === "beta2_gold_yellow") {
    // 채굴 램프 헬멧 — beta_red_orange 모자와 동일하게 회전 없이 Y축으로만
    // 쌓는다(원판형 브림 + 돔 + 전방 램프). 토러스에 X축 회전을 준 이전
    // 버전은 헤드본 자세에 따라 밴드가 옆으로 삐뚤어져 보이는 문제가 있었다.
    const helmetGroup = new THREE.Group();
    accessory.userData.headwearPart = helmetGroup;
    if (headAttached) {
      helmetGroup.visible = false;
      helmetGroup.userData.autoFitHeadwear = true;
      helmetGroup.userData.seatBottomY = -0.045;
      helmetGroup.userData.seatInset = 0.2;
    } else {
      helmetGroup.position.y = 2.25;
    }
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.82, 0.82, 0.09, 20), goldMetal);
    const dome = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.6, 0.34, 16), goldMetal);
    dome.position.y = 0.21;
    helmetGroup.add(brim, dome);
    // helmetGroup의 y=0은 오토핏 시스템이 "머리 꼭대기 바로 아래"로 앉히는
    // 기준점이라(브림이 그 높이에 있는 이유), 램프를 이마 높이로 내리려면
    // 거기서 한참 아래로 내려야 한다. y=0.02(브림과 거의 같은 높이)로 두면
    // 정수리 쪽에 붙어서 얼굴에서 한참 위로 떠 보였다.
    // 램프 혼자 이마에 떠 있으면 어색해서, 이마 밴드에 얹힌 검은 하우징
    // 뒤에 붙는 구조로 만든다.
    const lampHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.14, 10), darkMetal);
    lampHousing.rotation.x = Math.PI / 2;
    lampHousing.position.set(0, -0.45, 1.08);
    helmetGroup.add(lampHousing);
    // 밴드 높이(-0.45)는 머리가 가장 넓어지는 눈높이 부근이라, 브림(0.82)과
    // 같은 반경으로는 머리 표면 안쪽으로 파고들어 부분적으로 가려져
    // 끊긴 것처럼 보였다. 확실히 머리 밖으로 나오도록 반경을 키운다.
    const strapMat = new THREE.MeshStandardMaterial({ color: 0x1a120a, roughness: 0.5, metalness: 0.3, side: THREE.DoubleSide });
    const strap = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, 0.14, 24), strapMat);
    strap.position.y = -0.45;
    helmetGroup.add(strap);
    const lamp = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 10, 8),
      new THREE.MeshStandardMaterial({ color: 0xfff4c2, emissive: 0xffe066, emissiveIntensity: 1.4 }),
    );
    lamp.position.set(0, -0.45, 1.18);
    helmetGroup.add(lamp);
    accessory.add(helmetGroup);
  } else if (skinId === "beta2_gold_orange") {
    // 교차 곡괭이
    const pickGroup = new THREE.Group();
    accessory.userData.headwearPart = pickGroup;
    if (headAttached) {
      pickGroup.visible = false;
      pickGroup.userData.autoFitHeadwear = true;
      pickGroup.userData.seatBottomY = 0.1;
      pickGroup.userData.seatInset = 0.1;
    } else {
      pickGroup.position.y = 2.5;
    }
    for (const side of [-1, 1]) {
      const pick = new THREE.Group();
      const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.9, 8), darkMetal);
      pick.add(handle);
      const head = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.42, 6), goldMetal);
      head.position.y = 0.46;
      head.rotation.z = Math.PI;
      pick.add(head);
      pick.rotation.z = side * THREE.MathUtils.degToRad(40);
      pickGroup.add(pick);
    }
    accessory.add(pickGroup);
  } else if (skinId === "beta2_gold_gold") {
    // 원석 크리스탈 왕관 — 삐죽삐죽한 결정이 머리를 둘러싼다
    const crownGroup = new THREE.Group();
    accessory.userData.headwearPart = crownGroup;
    if (headAttached) {
      crownGroup.visible = false;
      crownGroup.userData.autoFitHeadwear = true;
      crownGroup.userData.seatBottomY = -0.05;
      crownGroup.userData.seatInset = 0.12;
    } else {
      crownGroup.position.y = 2.3;
    }
    const crystalCount = 6;
    for (let i = 0; i < crystalCount; i++) {
      const angle = (i / crystalCount) * Math.PI * 2;
      const height = 0.32 + (i % 2 === 0 ? 0.18 : 0);
      const crystal = new THREE.Mesh(new THREE.ConeGeometry(0.09, height, 5), goldMetal);
      crystal.position.set(Math.sin(angle) * 0.47, height / 2 - 0.05, Math.cos(angle) * 0.47);
      crystal.rotation.y = angle;
      crystal.rotation.z = (Math.random() - 0.5) * 0.3;
      crownGroup.add(crystal);
    }
    accessory.add(crownGroup);
  } else {
    return null;
  }

  accessory.traverse((part) => {
    if (!part.isMesh) return;
    part.castShadow = true;
    part.renderOrder = 5;
  });
  return accessory;
}

const skinHeadPosition = new THREE.Vector3();
const skinHatTopPosition = new THREE.Vector3();
const skinHeadWorldQuaternion = new THREE.Quaternion();
const skinGroupWorldQuaternion = new THREE.Quaternion();
const skinModelBounds = new THREE.Box3();
function getHeadwearModel(group) {
  if (group.userData.cyanModel) return group.userData.cyanModel;
  if (group.userData.blueModel) return group.userData.blueModel;
  if (group.userData.fallbackHead) return group.userData.fallbackHead;
  const scenes = Object.values(group.userData.pinkScenes ?? {});
  return scenes.find((sceneModel) => sceneModel?.visible) ?? scenes[0] ?? null;
}

function updateHeadAttachedSkin(group) {
  const hat = group.userData.headwear;
  if (!hat?.userData.autoFitHeadwear) return;
  const model = getHeadwearModel(group);
  let headBone = model?.getObjectByName("CC_Base_Head")
    ?? model?.getObjectByName("Head")
    ?? model?.getObjectByName("head")
    ?? model?.getObjectByName("mixamorigHead");
  if (!headBone && model) {
    model.traverse((node) => {
      if (!headBone && /(^|[_-])(head|cc_base_head)([_-]|$)/i.test(node.name ?? "")) headBone = node;
    });
  }
  if (!headBone && !model?.isMesh) {
    hat.visible = false;
    return;
  }
  group.updateWorldMatrix(true, true);
  if (headBone) {
    headBone.updateWorldMatrix(true, false);
    headBone.getWorldPosition(skinHeadPosition);
    headBone.getWorldQuaternion(skinHeadWorldQuaternion);
  } else {
    model.getWorldPosition(skinHeadPosition);
    model.getWorldQuaternion(skinHeadWorldQuaternion);
  }
  if (!Number.isFinite(hat.userData.seatY)) {
    skinModelBounds.setFromObject(model);
    skinHatTopPosition.set(skinHeadPosition.x, skinModelBounds.max.y, skinHeadPosition.z);
    group.worldToLocal(skinHatTopPosition);
    const bottomY = (hat.userData.seatBottomY ?? 0) * hat.scale.y;
    hat.userData.seatY = skinHatTopPosition.y - bottomY - (hat.userData.seatInset ?? 0.035);
  }
  group.worldToLocal(skinHeadPosition);
  group.getWorldQuaternion(skinGroupWorldQuaternion);
  skinGroupWorldQuaternion.invert();
  hat.position.copy(skinHeadPosition);
  hat.position.y = hat.userData.seatY;
  hat.quaternion.copy(skinGroupWorldQuaternion.multiply(skinHeadWorldQuaternion));
  hat.visible = true;
}

const EMOTES = {
  emote_thumbs: { emoji: "👍", name: "엄지척", price: 300 },
  emote_laugh:  { emoji: "😂", name: "웃음",   price: 300 },
  emote_cool:   { emoji: "😎", name: "선글라스", price: 300 },
  emote_fire:   { emoji: "🔥", name: "불꽃",   price: 300 },
  emote_skull:  { emoji: "💀", name: "해골",   price: 300 },
  beta6_pin_shark: { emoji: "🦈", name: "상어 핀", price: 300, image: "./assets/beta6-loading-badge-shark.png" },
  beta6_pin_pufferfish: { emoji: "🐡", name: "복어 핀", price: 300, image: "./assets/beta6-loading-badge-pufferfish.png" },
  beta7_pin_scarab: { emoji: "🪲", name: "스카라베 핀", price: 300 },
  beta7_pin_pharaoh: { emoji: "👑", name: "파라오 왕관 핀", price: 300 },
};

const emoteImages = new Map();
for (const [id, emote] of Object.entries(EMOTES)) {
  if (!emote.image) continue;
  const image = new Image(); image.src = emote.image;
  emoteImages.set(id, image);
}
const PROFILE_BGS = {
  bg_default: { name: "기본",   css: "linear-gradient(160deg,#1a1a2e,#16213e,#0f3460)",   price: 0 },
  bg_flame:   { name: "불꽃",   css: "linear-gradient(135deg,#ff6b00,#cc0000)",          price: 200 },
  bg_ocean:   { name: "바다",   css: "linear-gradient(135deg,#0066ff,#00ccbb)",          price: 200 },
  bg_night:   { name: "밤하늘", css: "linear-gradient(135deg,#1a0066,#6600cc)",          price: 200 },
  bg_forest:  { name: "숲",     css: "linear-gradient(135deg,#1a5c00,#5c6600)",          price: 200 },
  bg_gold:    { name: "황금",   css: "linear-gradient(135deg,#cc8800,#ffee00)",          price: 400 },
  bg_icecream: { name: "아이스크림 가게", css: "linear-gradient(135deg,#ffd6e7,#bdebe5)", price: 0 },
};

const SEASON_LOBBY_BACKGROUNDS = {
  alpha4: "radial-gradient(circle at 50% 38%, rgba(110, 74, 46, 0.42), rgba(14, 9, 7, 0.88) 78%)",
  beta1: "radial-gradient(circle at 50% 38%, rgba(166, 54, 42, 0.42), rgba(18, 7, 7, 0.9) 78%)",
  beta2: "radial-gradient(circle at 50% 38%, rgba(222, 166, 55, 0.42), rgba(24, 13, 5, 0.9) 78%)",
  beta3: "radial-gradient(circle at 50% 38%, rgba(100, 196, 214, 0.38), rgba(7, 22, 28, 0.9) 78%)",
  beta4: "radial-gradient(circle at 50% 38%, rgba(255, 214, 231, 0.38), rgba(17, 37, 40, 0.9) 78%)",
  beta5: "radial-gradient(circle at 50% 38%, rgba(255, 180, 215, 0.38), rgba(24, 18, 38, 0.9) 78%)",
  beta7: "radial-gradient(circle at 50% 30%, #d7ad64, #59412a 76%)",
  beta8: "radial-gradient(circle at 50% 30%, rgba(255, 122, 24, 0.45), rgba(23, 19, 33, 0.94) 76%)",
  beta6: "radial-gradient(circle at 50% 30%, rgba(72, 218, 235, 0.5), rgba(7, 62, 101, 0.92) 76%)",
};

const BADGES = {
  badge_none:  { emoji: "",   name: "없음",  price: 0 },
  badge_star:  { emoji: "⭐", name: "스타",  price: 150 },
  badge_crown: { emoji: "👑", name: "왕관",  price: 150 },
  badge_sword: { emoji: "⚔️", name: "검",    price: 150 },
  badge_skull: { emoji: "💀", name: "해골",  price: 150 },
  badge_fire:  { emoji: "🔥", name: "불꽃",  price: 150 },
  badge_bolt:  { emoji: "⚡", name: "번개",  price: 150 },
  badge_gem:   { emoji: "💎", name: "보석",  price: 300 },
  badge_icecream: { emoji: "🍦", name: "아이스크림", price: 0 },
};

const COIN_REWARDS = {
  win: 50,
  lose: 20,
  first: 50,
  streak3: 20,
  streak5: 50,
  streak10: 100,
};

const LEADERBOARD_API_URL =
  location.hostname === "localhost" || location.hostname === "127.0.0.1"
    ? "http://localhost:8787/api/leaderboard"
    : "https://colors-multiplayer.useok-jeju.workers.dev/api/leaderboard";
let lastLeaderboardSyncKey = "";

async function syncGlobalLeaderboard(account) {
  const response = await fetch(LEADERBOARD_API_URL, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      playerId: getLeaderboardPlayerId(account),
      nickname: account.nickname,
      trophies: account.trophies,
    }),
  });
  if (!response.ok) throw new Error("leaderboard sync failed");
  const data = await response.json();
  return Array.isArray(data.leaderboard) ? data.leaderboard : [];
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;",
  })[char]);
}

function hasAlphaParticipation(account) {
  if (account.alphaSeasonParticipated) return true;
  return ALPHA_SEASONS.some((season) => {
    const stats = account.seasonStats?.[season];
    return (Number(stats?.wins) || 0) + (Number(stats?.losses) || 0) > 0;
  });
}

function grantAlphaParticipationReward(account) {
  const rewardStartsAt = new Date(`${ALPHA_REWARD_DATE}T00:00:00+09:00`).getTime();
  if (Date.now() < rewardStartsAt || !hasAlphaParticipation(account)) return false;
  account.ownedSkins ??= [];
  if (account.ownedSkins.includes(ALPHA_PARTICIPATION_REWARD_SKIN)) return false;
  account.ownedSkins.push(ALPHA_PARTICIPATION_REWARD_SKIN);
  account.alphaParticipationRewardClaimed = true;
  return true;
}

function getLeaderboardPlayerId(account) {
  const value = `${account.id}\u0000${account.nickname}`;
  let hash = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return `legacy-${(hash >>> 0).toString(16)}`;
}

const BOT_NAMES_KO = ["하늘", "별빛", "소금", "달콤", "번개", "구름", "바람", "눈꽃", "폭풍", "태양",
  "은하", "수박", "딸기", "감자", "당근", "호랑이", "토끼", "펭귄", "고양이", "강아지",
  "치킨", "피자", "라면", "떡볶이", "김밥", "초코", "우유", "사이다", "콜라", "커피"];
const BOT_NAMES_EN = ["Shadow", "Storm", "Blaze", "Frost", "Nova", "Echo", "Pixel", "Spark", "Viper", "Comet",
  "Ghost", "Titan", "Flash", "Drift", "Blade", "Rocket", "Wolf", "Hawk", "Bear", "Fox",
  "Ace", "Zero", "Neo", "Max", "Rex", "Dash", "Bolt", "Fury", "Edge", "Pulse"];
const BOT_SUFFIXES = ["", "123", "YT", "TV", "Pro", "GG", "xD", "님", "킹", "짱", "_", "99", "77", "01"];

function randomBotName() {
  const style = Math.random();
  if (style < 0.4) {
    return BOT_NAMES_KO[Math.floor(Math.random() * BOT_NAMES_KO.length)] + BOT_SUFFIXES[Math.floor(Math.random() * BOT_SUFFIXES.length)];
  } else if (style < 0.8) {
    return BOT_NAMES_EN[Math.floor(Math.random() * BOT_NAMES_EN.length)] + BOT_SUFFIXES[Math.floor(Math.random() * BOT_SUFFIXES.length)];
  } else {
    return BOT_NAMES_KO[Math.floor(Math.random() * BOT_NAMES_KO.length)] + BOT_NAMES_EN[Math.floor(Math.random() * BOT_NAMES_EN.length)];
  }
}

let leaderboardBots = JSON.parse(localStorage.getItem("skullCreekLeaderboardBots") || "null");
if (!leaderboardBots) {
  leaderboardBots = [];
  for (let i = 0; i < 19; i++) {
    leaderboardBots.push({ name: randomBotName(), trophies: Math.floor(Math.random() * 600) });
  }
  localStorage.setItem("skullCreekLeaderboardBots", JSON.stringify(leaderboardBots));
}

const maxAmmo = 3;
const reloadDuration = 0.5;
const attackCooldown = 0.62;
const MOUSE_AIM_DRAG_THRESHOLD = 6;
const TOUCH_AIM_DRAG_THRESHOLD = 10;
const attackEvents = [
  { delay: 0.12, damage: 2200 },
  { delay: 0.36, damage: 2200 },
];

// ── 계정 관리 ──────────────────────────────────────────────────────────────
const ACCOUNT_KEY = "skullCreekAccount";
const ACCOUNTS_KEY = "skullCreekAccounts";
const ACTIVE_ACCOUNT_KEY = "skullCreekActiveAccountId";

function loadAccountRegistry() {
  try {
    const parsed = JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || "{}");
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

function findAccount(id, nickname) {
  const account = loadAccountRegistry()[id];
  return account && account.nickname === nickname ? account : null;
}

function activateAccount(account) {
  sessionStorage.setItem(ACTIVE_ACCOUNT_KEY, account.id);
  localStorage.setItem(ACCOUNT_KEY, JSON.stringify(account));
  return account;
}

function loadAccount() {
  try {
    const accounts = loadAccountRegistry();
    const activeId = sessionStorage.getItem(ACTIVE_ACCOUNT_KEY);
    let account = activeId ? accounts[activeId] : null;
    if (!account) {
      const raw = localStorage.getItem(ACCOUNT_KEY);
      if (!raw) return null;
      account = JSON.parse(raw);
      if (account?.id) {
        accounts[account.id] = account;
        localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
        sessionStorage.setItem(ACTIVE_ACCOUNT_KEY, account.id);
      }
    }
    let migrated = false;
    if (!ROSTER.includes(account.selectedCharacter)) {
      account.selectedCharacter = "red";
      migrated = true;
    }
    if (!account.charStats) {
      account.charStats = createCharacterStats();
      migrated = true;
    } else if (ensureCharacterStats(account.charStats)) migrated = true;
    if (!account.charTrophies) {
      account.charTrophies = createCharacterTrophies();
      migrated = true;
    } else if (ensureCharacterTrophies(account.charTrophies)) migrated = true;
    // charTrophies 도입 이전 승리는 순위별 정확한 델타가 남아있지 않아 재계산이
    // 불가능하다. 계정 전체 트로피를 캐릭터별 승수 비중으로 나눠 근사치로
    // 한 번만 채워 넣는다 (예: 전체 900트로피, 전체 100승 중 Red 60승 → 540).
    if (!account.charTrophiesBackfillDone) {
      const totalWins = Object.values(account.charStats).reduce((sum, s) => sum + (s.wins || 0), 0);
      if (totalWins > 0 && account.trophies > 0) {
        for (const [characterId, stat] of Object.entries(account.charStats)) {
          if (stat.wins > 0) {
            account.charTrophies[characterId] = Math.round(account.trophies * stat.wins / totalWins);
          }
        }
      }
      account.charTrophiesBackfillDone = true;
      migrated = true;
    }
    if (account.winStreak === undefined) account.winStreak = 0;
    if (account.bestStreak === undefined) account.bestStreak = 0;
    if (account.showdownWins === undefined) { account.showdownWins = account.wins || 0; migrated = true; }
    if (account.chopWoodWins === undefined) { account.chopWoodWins = 0; migrated = true; }
    if (account.chopWoodLosses === undefined) { account.chopWoodLosses = 0; migrated = true; }
    if (!account.chopWoodCharStats) {
      account.chopWoodCharStats = {};
      migrated = true;
    }
    if (ensureCharacterStats(account.chopWoodCharStats)) migrated = true;
    if (!account.lang) account.lang = "ko";
    if (!account.daily) { account.daily = { winRewards: 0, pendingRewards: 0 }; migrated = true; }
    if (!account.seasonStats) {
      account.seasonStats = {
        alpha1: { wins: account.wins, losses: account.losses },
      };
    }
    if (!account.seasonStats[CURRENT_SEASON]) {
      account.seasonStats[CURRENT_SEASON] = { wins: 0, losses: 0 };
    }
    if (!account.seasonCharStats) {
      account.seasonCharStats = {
        alpha1: JSON.parse(JSON.stringify(account.charStats)),
      };
    }
    if (!account.seasonCharStats[CURRENT_SEASON]) {
      account.seasonCharStats[CURRENT_SEASON] = createCharacterStats();
      migrated = true;
    } else if (ensureCharacterStats(account.seasonCharStats[CURRENT_SEASON])) migrated = true;
    if (!account.seasonChopWoodStats) {
      account.seasonChopWoodStats = {};
      migrated = true;
    }
    if (!account.seasonChopWoodStats[CURRENT_SEASON]) {
      account.seasonChopWoodStats[CURRENT_SEASON] = { wins: 0, losses: 0 };
      migrated = true;
    }
    if (!account.seasonChopWoodCharStats) {
      account.seasonChopWoodCharStats = {};
      migrated = true;
    }
    if (!account.seasonChopWoodCharStats[CURRENT_SEASON]) {
      account.seasonChopWoodCharStats[CURRENT_SEASON] = {};
      migrated = true;
    }
    if (ensureCharacterStats(account.seasonChopWoodCharStats[CURRENT_SEASON])) migrated = true;
    if (account.coins === undefined) { account.coins = 0; migrated = true; }
    if (!account.charLevels) {
      account.charLevels = { red: 1, green: 1, blue: 1, orange: 1, yellow: 1, cyan: 1, purple: 1, pink: 1 };
      migrated = true;
    }
    for(const id of ROSTER)if(!account.charLevels[id]){account.charLevels[id]=1;migrated=true;}
    if (!account.charLevels.yellow) { account.charLevels.yellow = 1; migrated = true; }
    if (!account.charLevels.cyan) { account.charLevels.cyan = 1; migrated = true; }
    if (!account.charLevels.purple) { account.charLevels.purple = 1; migrated = true; }
    if (!account.charLevels.pink) { account.charLevels.pink = 1; migrated = true; }
    if (!account.charLevels.crimson) { account.charLevels.crimson = 1; migrated = true; }
    if (!account.charLevels.gold) { account.charLevels.gold = 1; migrated = true; }
    if (!account.charLevels.ivory) { account.charLevels.ivory = 1; migrated = true; }
    if (!account.charLevels.chartreuse) { account.charLevels.chartreuse = 1; migrated = true; }
    if (!account.charLevels.mint) { account.charLevels.mint = 1; migrated = true; }
    // 베타 시즌 1 등급 시스템 — 기존 계정은 쓰던 8종을 그대로 보유, 크림슨만 신규 구매 대상
    if (!Array.isArray(account.ownedCharacters)) {
      account.ownedCharacters = [...PRE_BETA_CHARACTERS];
      migrated = true;
    }
    if (typeof account.credits !== "number") { account.credits = 0; migrated = true; }
    if (!account.ownedSkins) { account.ownedSkins = []; migrated = true; }
    if (!account.selectedSkins) { account.selectedSkins = {}; migrated = true; }
    const migratedOwnedSkins = [...new Set(account.ownedSkins.map(migrateSkinId))]
      .filter((skinId) => Boolean(SKINS[skinId]));
    if (JSON.stringify(migratedOwnedSkins) !== JSON.stringify(account.ownedSkins)) {
      account.ownedSkins = migratedOwnedSkins;
      migrated = true;
    }
    for (const [characterId, skinId] of Object.entries(account.selectedSkins)) {
      const migratedId = migrateSkinId(skinId);
      if (SKINS[migratedId]?.character === characterId && account.ownedSkins.includes(migratedId)) {
        if (migratedId !== skinId) {
          account.selectedSkins[characterId] = migratedId;
          migrated = true;
        }
      } else {
        delete account.selectedSkins[characterId];
        migrated = true;
      }
    }
    if (CURRENT_SEASON === "beta1" && !account.beta1SkinMigrationDone) {
      let betaState = {};
      try { betaState = JSON.parse(localStorage.getItem("colorsBetaSeasonTest") || "{}"); } catch { betaState = {}; }
      const betaOwnedSkins = (betaState.ownedSkins || [])
        .map(migrateSkinId)
        .filter((skinId) => SKINS[skinId]?.season === "beta1");
      account.ownedSkins = [...new Set([...account.ownedSkins, ...betaOwnedSkins])];
      for (const [characterId, skinId] of Object.entries(betaState.selectedSkins || {})) {
        const migratedId = migrateSkinId(skinId);
        if (SKINS[migratedId]?.character === characterId && account.ownedSkins.includes(migratedId)) {
          account.selectedSkins[characterId] = migratedId;
        }
      }
      account.beta1SkinMigrationDone = true;
      migrated = true;
    }
    if (!account.cosmetics) {
      account.cosmetics = {
        ownedEmotes: [], equippedEmotes: [null, null, null],
        ownedBgs: ["bg_default"], equippedBg: "bg_default",
        ownedBadges: ["badge_none"], equippedBadge: "badge_none",
      };
      migrated = true;
    }
    if (!account.cosmetics.equippedEmotes) {
      const old = account.cosmetics.equippedEmote ?? null;
      account.cosmetics.equippedEmotes = [old, null, null];
      delete account.cosmetics.equippedEmote;
      migrated = true;
    }
    if (grantAlphaParticipationReward(account)) migrated = true;
    if (migrated) saveAccount(account);
    return account;
  } catch {
    return null;
  }
}

function saveAccount(account) {
  try {
    const accounts = loadAccountRegistry();
    accounts[account.id] = account;
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
    sessionStorage.setItem(ACTIVE_ACCOUNT_KEY, account.id);
    localStorage.setItem(ACCOUNT_KEY, JSON.stringify(account));
  } catch {
    // storage unavailable — ignore
  }
}

function getTodayString() {
  return new Date().toISOString().slice(0, 10);
}

function isLoginDoneToday(account) {
  return account.lastLoginDate === getTodayString();
}

function getLoginAttemptsToday(account) {
  if (account.lastLoginDate !== getTodayString()) return 0;
  return account.loginAttempts ?? 0;
}

function isLockedToday(account) {
  return getLoginAttemptsToday(account) >= 5;
}

function createAccount(id, nickname) {
  const account = {
    id,
    nickname,
    trophies: 0,
    wins: 0,
    losses: 0,
    coins: 0,
    selectedCharacter: "red",
    lastLoginDate: getTodayString(),
    loginAttempts: 0,
    charStats: createCharacterStats(),
    charTrophies: createCharacterTrophies(),
    charTrophiesBackfillDone: true,
    charLevels: {
      red: 1, green: 1, blue: 1, orange: 1, yellow: 1, cyan: 1, purple: 1, pink: 1, crimson: 1, gold: 1, ivory: 1, chartreuse: 1, mint: 1,
    },
    ownedCharacters: [...DEFAULT_OWNED_CHARACTERS],
    credits: 0,
    daily: { winRewards: 0, pendingRewards: 0 },
    ownedSkins: [],
    selectedSkins: {},
    cosmetics: {
      ownedEmotes: [], equippedEmotes: [null, null, null],
      ownedBgs: ["bg_default"], equippedBg: "bg_default",
      ownedBadges: ["badge_none"], equippedBadge: "badge_none",
    },
    winStreak: 0,
    bestStreak: 0,
    showdownWins: 0,
    chopWoodWins: 0,
    chopWoodLosses: 0,
    chopWoodCharStats: createCharacterStats(),
    lang: currentLang,
    seasonStats: { [CURRENT_SEASON]: { wins: 0, losses: 0 } },
    seasonCharStats: {
      [CURRENT_SEASON]: createCharacterStats(),
    },
    seasonChopWoodStats: { [CURRENT_SEASON]: { wins: 0, losses: 0 } },
    seasonChopWoodCharStats: {
      [CURRENT_SEASON]: createCharacterStats(),
    },
  };
  saveAccount(account);
  return account;
}

function calcLevel(trophies) {
  return Math.floor(trophies / 300) + 1;
}

function applyProfileCosmetics(account) {
  const c = account.cosmetics;
  if (!c) return;
  const lobbyMain = document.getElementById("lobby-main");
  if (lobbyMain) lobbyMain.style.background = PROFILE_BGS[c.equippedBg]?.css ?? "#2a2a2a";
  const badge = BADGES[c.equippedBadge];
  const badgeEmoji = badge?.emoji ? badge.emoji + " " : "";
  lobbyNickname.textContent = badgeEmoji + account.nickname;
  sidebarProfileNickname.textContent = badgeEmoji + account.nickname;
}

function updateLobbyUI(account) {
  const leaderboardSyncKey = `${account.id}:${account.nickname}:${account.trophies}`;
  if (leaderboardSyncKey !== lastLeaderboardSyncKey) {
    lastLeaderboardSyncKey = leaderboardSyncKey;
    syncGlobalLeaderboard(account).catch(() => { lastLeaderboardSyncKey = ""; });
  }
  lobbyNickname.textContent = account.nickname;
  lobbyLevel.textContent = `Lv.${calcLevel(account.trophies)}`;
  sidebarProfileNickname.textContent = account.nickname;
  sidebarProfileLevel.textContent = `Lv.${calcLevel(account.trophies)}`;
  lobbyTrophies.textContent = account.trophies;
  if (lobbyCoins) lobbyCoins.textContent = account.coins ?? 0;
  if (lobbyCredits) lobbyCredits.textContent = account.credits ?? 0;
  const orderEventProgress = document.getElementById("order-event-progress");
  if (orderEventProgress) orderEventProgress.textContent = `${account.orderEvent?.progress ?? 0} / 100${currentLang === "en" ? " wins" : "승"}`;
  const orderEventClaim = document.getElementById("order-event-claim");
  if (orderEventClaim) {
    const milestones = [1, 3, 5, 10, 25, 40, 50, 75, 90, 100];
    const claimed = account.orderEvent?.claimed ?? [];
    const next = milestones.find((milestone) => (account.orderEvent?.progress ?? 0) >= milestone && !claimed.includes(milestone));
    orderEventClaim.disabled = !next;
    orderEventClaim.textContent = next ? (currentLang === "en" ? `Claim ${next}-Win Reward` : `${next}승 보상 받기`) : ui("보상 없음");
    orderEventClaim.onclick = () => {
      if (!next) return;
      account.orderEvent ??= { progress: 0, claimed: [], cosmetics: {} };
      account.orderEvent.claimed ??= [];
      if (account.orderEvent.claimed.includes(next)) return;
      if (next === 1) account.coins += 100;
      if (next === 3) account.credits += 50;
      if (next === 5) account.orderEvent.cosmetics.iceCreamPin = true;
      if (next === 10) account.coins += 200;
      if (next === 25) account.credits += 150;
      if (next === 40) { account.orderEvent.cosmetics.shopProfileBackground = true; account.cosmetics.ownedBgs.push("bg_icecream"); }
      if (next === 50) account.coins += 500;
      if (next === 75) account.credits += 300;
      if (next === 90) { account.orderEvent.cosmetics.shopProfileBadge = true; account.cosmetics.ownedBadges.push("badge_icecream"); }
      if (next === 100) account.orderEvent.cosmetics.specialVictoryEffect = true;
      account.orderEvent.claimed.push(next);
      saveAccount(account);
      updateLobbyUI(account);
      showToast(`${next}승 이벤트 보상을 받았습니다.`);
    };
  }
  updateDailyRewardBadge();
  lobbyRecord.textContent = t("record", account.wins, account.losses);
  if (lobbyWinrate) {
    const totalGames = account.wins + account.losses;
    const rate = totalGames === 0 ? 0 : Math.round((account.wins / totalGames) * 100);
    lobbyWinrate.textContent = t("winrate", rate, account.wins, totalGames);
  }

  // 최고 기록
  const bestRecordEl = document.getElementById("lobby-best-record");
  if (bestRecordEl) {
    bestRecordEl.textContent = t("bestStreakLabel", account.bestStreak);
  }

  // 캐릭터별 승률
  for (const char of ROSTER) {
    const el = document.getElementById(`winrate-${char}`);
    if (!el) continue;
    const s = account.charStats[char] ?? { games: 0, wins: 0 };
    if (s.games === 0) {
      el.textContent = t("firstGame");
    } else {
      const rate = Math.round((s.wins / s.games) * 100);
      el.textContent = t("winrate", rate, s.wins, s.games);
    }
  }

  // 캐릭터별 트로피 — winrate 루프와 달리 ROSTER를 그대로 써서 시즌에 새로
  // 추가되는 캐릭터(예: chartreuse)가 배지 렌더링에서 누락되지 않게 한다.
  for (const char of ROSTER) {
    const trophyEl = document.getElementById(`trophy-${char}`);
    if (trophyEl) trophyEl.textContent = `🏆 ${account.charTrophies[char] ?? 0}`;
  }

  // 연승 표시
  const streakEl = document.getElementById("streak-display");
  if (streakEl) {
    if (account.winStreak >= 2) {
      streakEl.textContent = t("streak", account.winStreak);
      streakEl.classList.remove("hidden");
    } else {
      streakEl.classList.add("hidden");
    }
  }

  // 캐릭터 선택 상태 반영
  document.querySelectorAll(".char-btn").forEach((btn) => {
    btn.classList.toggle("selected", btn.dataset.char === account.selectedCharacter);
  });
  document.querySelectorAll(".color-dot").forEach((dot) => {
    dot.classList.toggle("selected", dot.dataset.char === account.selectedCharacter);
  });
  renderCharacterRarity();
  renderCharacterLocks(account);
  renderCharacterSkinButtons(account);
  updateColorInfo(account.selectedCharacter, account);
  state.selectedCharacter = account.selectedCharacter;
  setPreviewCharacter(account.selectedCharacter);
  if (pinkFrontActive && frontModelCharType !== account.selectedCharacter) {
    setupFrontModel(account.selectedCharacter);
  }
  applyProfileCosmetics(account);
}

// 상점 캐릭터·스킨 카드와 동일한 등급 배지를 캐릭터 선택 목록에도 붙인다
function renderCharacterRarity() {
  document.querySelectorAll(".char-btn").forEach((btn) => {
    const rarity = CHARACTER_RARITY[btn.dataset.char];
    if (!rarity) return;
    let badge = btn.querySelector(".char-rarity");
    if (!badge) {
      badge = document.createElement("span");
      btn.querySelector(".char-name").insertAdjacentElement("beforebegin", badge);
    }
    badge.className = `char-rarity shop-card-rarity rarity-${rarity}`;
    badge.textContent = t("rarity_" + rarity);
  });
}

// 미보유 캐릭터 버튼에 자물쇠와 크레딧 가격을 붙인다
function renderCharacterLocks(account) {
  document.querySelectorAll(".char-btn").forEach((btn) => {
    const charKey = btn.dataset.char;
    // 시즌 전 캐릭터는 로비에서 아예 숨긴다
    btn.classList.toggle("hidden", !ROSTER.includes(charKey));
    const locked = !ownsCharacter(account, charKey);
    btn.classList.toggle("locked", locked);
    let lockEl = btn.querySelector(".char-lock");
    if (!locked) {
      lockEl?.remove();
      return;
    }
    if (!lockEl) {
      lockEl = document.createElement("span");
      lockEl.className = "char-lock";
      btn.appendChild(lockEl);
    }
    lockEl.textContent = `🔒 ${getCharacterPrice(charKey).toLocaleString()} ${t("creditUnit")}`;
  });
}

const CHAR_STAT_BARS = {
  red:    { hp: 10, atk: 9, range: 3, speed: 10 },
  green:  { hp: 8,  atk: 7, range: 4, speed: 8 },
  blue:   { hp: 4,  atk: 5, range: 10, speed: 6 },
  orange: { hp: 5,  atk: 6, range: 5, speed: 6 },
  yellow: { hp: 5,  atk: 7, range: 5, speed: 6 },
  cyan:   { hp: 6,  atk: 6, range: 5, speed: 6 },
  purple: { hp: 6,  atk: 8, range: 5, speed: 6 },
  pink:   { hp: 10, atk: 7, range: 3, speed: 10 },
  crimson: { hp: 10, atk: 8, range: 2, speed: 10 },
  gold: { hp: 6, atk: 10, range: 6, speed: 6 },
  azure: { hp: 10, atk: 9, range: 6, speed: 8 },
};

function statBar(label, value) {
  const pct = value * 10;
  return `<div class="ci-stat-row">`
    + `<span class="ci-stat-label">${label}</span>`
    + `<div class="ci-stat-bar"><div class="ci-stat-fill" style="width:${pct}%"></div></div>`
    + `</div>`;
}

// 캐릭터별 일반 공격의 대표 피해량 필드 — 카드에 실제 수치를 보여줄 때 쓴다
function getPrimaryAttackDamage(charKey, charDef) {
  if (!charDef) return null;
  // 레드는 캐릭터 설정이 아니라 공용 attackEvents 상수에서 펀치 데미지를 가져온다
  if (charKey === "red") return charDef.attackDamage ?? attackEvents[0]?.damage;
  if (charKey === "crystal") return charDef.crystalDamage;
  if (charKey === "lavender") return charDef.sprayDamage;
  if (charKey === "salmon") return (charDef.directDamage ?? 0) + (charDef.splashDamage ?? 0);
  if (charKey === "crimson") return charDef.attackDamage;
  if (charKey === "green") return charDef.boomerangDamage;
  if (charKey === "blue") return charDef.bulletDamage;
  if (charKey === "orange") return charDef.bombDamage;
  if (charKey === "yellow") return charDef.electricDamage;
  if (charKey === "cyan") return charDef.spreadLineDamage;
  if (charKey === "purple") return charDef.needleDamage;
  if (charKey === "pink") return charDef.healCircleDamage;
  if (charKey === "gold") return charDef.stage1Damage;
  if (charKey === "ivory") return charDef.iceCreamDamage;
  return null;
}

// 베타 전용 페이지에 있던 캐릭터 소개·기술 설명을 본 게임 캐릭터 정보에 그대로 보여준다
function characterLoreHtml(charKey, levelMult = 1) {
  const beta = BETA_CHARACTERS[charKey];
  if (!beta) return "";
  // 영어일 때는 ~En 필드를 쓰고, 번역이 없으면 한국어 원문으로 되돌아간다
  const pick = (source, field) => (currentLang === "en" ? source?.[`${field}En`] : null) ?? source?.[field];
  const block = (label, body, extra = "") => body
    ? `<div class="ci-lore-block"><strong>${label}</strong><p>${body}</p>${extra}</div>`
    : "";
  const skill = (labelKey, source, extra = "") => source
    ? block(`${t(labelKey)} · ${pick(source, "name")}`, pick(source, "description"), extra)
    : "";
  const baseDamage = getPrimaryAttackDamage(charKey, CHARACTERS[charKey]);
  const damageHtml = Number.isFinite(baseDamage)
    ? `<p class="ci-lore-damage">${t("loreAttackDamage", Math.round(baseDamage * levelMult))}</p>`
    : "";
  const html = block(t("loreIntro"), pick(beta, "description"))
    + skill("loreBasicAttack", beta.basicAttack, damageHtml)
    + skill("loreAbility", beta.officialAbility)
    + skill("loreUltimate", ULTIMATE_CHARACTERS.has(charKey) ? (beta.ultimate ?? beta.special) : null);
  return html ? `<div class="ci-lore">${html}</div>` : "";
}

function updateColorInfo(charKey, account) {
  const el = document.getElementById("color-info");
  if (!el) return;
  const charDef = CHARACTERS[charKey];
  if (!charDef) { el.innerHTML = ""; return; }
  const name = displayName(charKey);
  const desc = t(charKey + "Desc");
  const s = account?.charStats?.[charKey];
  let winrateText = t("firstGame");
  if (s && s.games > 0) {
    const rate = Math.round((s.wins / s.games) * 100);
    winrateText = t("winrate", rate, s.wins, s.games);
  }
  const bars = CHAR_STAT_BARS[charKey] || { hp: 5, atk: 5, range: 5, speed: 5 };
  const charLevel = account ? getCharLevel(account, charKey) : 1;
  const charWins = s ? s.wins : 0;
  const mastery = getMasteryTier(charWins);
  const masteryText = mastery ? `${mastery.emoji} ${mastery.name}` : "";
  const levelText = `Lv.${charLevel}`;
  const mult = getLevelMultiplier(charLevel);
  const effectiveHp = Math.round(charDef.maxHealth * mult).toLocaleString();

  let skinHtml = "";
  if (account) {
    for (const [skinId, skin] of Object.entries(SKINS)) {
      if (skin.character !== charKey) continue;
      if (!account.ownedSkins.includes(skinId)) continue;
      const equipped = account.selectedSkins[charKey] === skinId;
      skinHtml += `<div class="ci-skin-row">`
        + `<span class="ci-skin-info">`
        + `<span class="ci-skin-name">${(currentLang === "en" && skin.nameEn ? skin.nameEn : t(skin.nameKey || skin.name))}</span>`
        + `<span class="char-rarity shop-card-rarity rarity-${skin.rarity}">${t("rarity_" + skin.rarity)}</span>`
        + `</span>`
        + `<button class="ci-skin-btn${equipped ? " ci-skin-active" : ""}" data-skin="${skinId}" data-char="${charKey}" type="button">`
        + (equipped ? ui("장착 중") : ui("장착"))
        + `</button></div>`;
    }
  }

  el.innerHTML = `<div class="ci-name">${name}</div>`
    + `<div class="ci-hp">HP ${effectiveHp}</div>`
    + `<div class="ci-desc">${desc}</div>`
    + characterLoreHtml(charKey, mult)
    + `<div class="ci-stats">`
    + statBar(t("statHp"), bars.hp)
    + statBar(t("statAtk"), bars.atk)
    + statBar(t("statRange"), bars.range)
    + statBar(t("statSpeed"), bars.speed)
    + `</div>`
    + `<div class="ci-level-mastery">`
    + `<span class="ci-level">${levelText}</span>`
    + (masteryText ? `<span class="ci-mastery">${masteryText}</span>` : "")
    + `</div>`
    + (skinHtml ? `<div class="ci-skins">${skinHtml}</div>` : "")
    + `<div class="ci-winrate">${winrateText}</div>`;

  el.querySelectorAll(".ci-skin-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const acc = loadAccount();
      if (!acc) return;
      const sid = btn.dataset.skin;
      const ch = btn.dataset.char;
      if (acc.selectedSkins[ch] === sid) {
        delete acc.selectedSkins[ch];
      } else {
        acc.selectedSkins[ch] = sid;
      }
      saveAccount(acc);
      updateColorInfo(ch, acc);
      previewChar = null;
      setPreviewCharacter(ch);
    });
  });
}

function showDailyLogin(account) {
  dailyLoginNickname.textContent = account.nickname;
  dailyLoginLevel.textContent = `Lv.${calcLevel(account.trophies)}`;
  dailyIdInput.value = "";
  dailyLoginError.style.display = "none";
  dailyLoginError.textContent = "";
  accountRecoveryInfo.style.display = "none";
  accountRecoveryInfo.classList.add("hidden");

  // 날짜가 바뀌었으면 시도 횟수 리셋
  if (account.lastLoginDate !== getTodayString()) {
    account.loginAttempts = 0;
    saveAccount(account);
  }

  const locked = isLockedToday(account);
  dailyIdInput.disabled = locked;
  dailyLoginBtn.disabled = locked;
  // ID를 잊어도 로그인 창에서 바로 확인할 수 있도록 항상 노출한다.
  accountRecoveryBtn.style.display = "block";

  if (locked) {
    dailyLoginError.textContent = t("loginExceeded");
    dailyLoginError.style.display = "block";
  }

  setTimeout(() => { if (!locked) dailyIdInput.focus(); }, 50);
}

function renderCharacterSkinButtons(account) {
  document.querySelectorAll(".char-btn").forEach((charButton) => {
    const charKey = charButton.dataset.char;
    const ownedSkins = Object.entries(SKINS)
      .filter(([skinId, skin]) => skin.character === charKey && account?.ownedSkins?.includes(skinId));
    const equippedSkinId = account?.selectedSkins?.[charKey];
    const equippedSkin = ownedSkins.find(([skinId]) => skinId === equippedSkinId);
    let toggle = charButton.querySelector(".char-skin-toggle");
    if (!toggle) {
      toggle = document.createElement("span");
      toggle.className = "char-skin-toggle";
      charButton.appendChild(toggle);
    }
    toggle.dataset.char = charKey;
    toggle.classList.toggle("disabled", ownedSkins.length === 0);
    toggle.classList.toggle("equipped", Boolean(equippedSkin));
    toggle.textContent = ownedSkins.length === 0
      ? t("skinNone")
      : equippedSkin ? t("skinUnequip") : t("skinEquip");
  });
}

function toggleCharacterSkin(charKey) {
  const account = loadAccount();
  if (!account) return;
  const ownedSkins = Object.entries(SKINS)
    .filter(([skinId, skin]) => skin.character === charKey && account.ownedSkins.includes(skinId));
  if (ownedSkins.length === 0) return;

  const currentIndex = ownedSkins.findIndex(([skinId]) => account.selectedSkins[charKey] === skinId);
  if (currentIndex === ownedSkins.length - 1) delete account.selectedSkins[charKey];
  else account.selectedSkins[charKey] = ownedSkins[currentIndex + 1][0];
  saveAccount(account);
  renderCharacterSkinButtons(account);
  updateColorInfo(charKey, account);
  previewChar = null;
  setPreviewCharacter(charKey);
}

// 정규 이벤트는 시즌 종료일과 무관하게 로비에서 제공한다.
function showLobbyRegularEventMap() {
  lobbyEventMap.classList.remove("hidden");
  mobileEventToggle.classList.remove("hidden");
}

function formatCountdown(remaining) {
  const totalSeconds = Math.floor(remaining / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `D-${days} (${String(hours).padStart(2, "0")}시 ${String(minutes).padStart(2, "0")}분 ${String(seconds).padStart(2, "0")}초)`;
}

function updateRegularEventStatus() {
  eventCountdown.textContent = ui("상시 운영");
  updateBetaCountdown();
  updateBetaPatchVisibility();
}

// v1.5.0 패치노트는 베타 시즌이 실제로 시작된 뒤에만 공개한다.
function updateBetaPatchVisibility() {
  const patch = document.getElementById("beta-season-patch");
  patch?.classList.toggle("hidden", Date.now() < BETA_SEASON_START_AT);
  document.getElementById("beta-season-3-patch")?.classList.toggle("hidden", !["beta3", "beta4"].includes(CURRENT_SEASON));
  document.getElementById("beta-season-2-patch")?.classList.toggle("hidden", !["beta2", "beta3", "beta4"].includes(CURRENT_SEASON));
}

// 베타 시즌 전용 UI(크레딧 잔액, 캐릭터 구매 탭)는 시즌이 열릴 때까지 숨긴다
function applySeasonVisibility() {
  const betaOnly = [
    document.querySelector(".lobby-credits"),
    document.querySelector(".shop-credits"),
    document.querySelector('.shop-tab[data-tab="chars"]'),
    document.getElementById("shop-chars"),
  ];
  for (const el of betaOnly) el?.classList.toggle("hidden", !IS_BETA_SEASON);
  document.querySelectorAll("[data-beta2-only]").forEach((el) => {
    el.classList.toggle("hidden", !["beta2", "beta3"].includes(CURRENT_SEASON));
  });
  // 계정이 없어 updateLobbyUI가 아직 안 돈 상태에서도 시즌 전 캐릭터는 숨겨야 한다
  document.querySelectorAll(".char-btn").forEach((btn) => {
    btn.classList.toggle("hidden", !ROSTER.includes(btn.dataset.char));
  });
}

// 베타 시즌 시작까지 남은 시간. 시즌이 열리면 사라진다.
function updateBetaCountdown() {
  const el = document.getElementById("beta-countdown");
  if (!el) return;
  const remaining = BETA_SEASON_START_AT - Date.now();
  if (IS_BETA_SEASON || remaining <= 0) {
    el.classList.add("hidden");
    return;
  }
  el.classList.remove("hidden");
  el.textContent = `베타 시즌 1까지 ${formatCountdown(remaining)}`;
}

function syncLobbyStartButton() {
  const account = loadAccount();
  const blockingPanels = [
    characterPanel,
    modeSelector,
    shopOverlay,
    accountSwitch,
    document.getElementById("stats-panel"),
    document.getElementById("leaderboard-panel"),
    document.getElementById("matchup-table"),
    document.getElementById("notice-panel"),
    document.getElementById("patchnotes"),
    document.getElementById("pink-front-canvas"),
  ];
  const lobbyReady = Boolean(
    account?.id
    && isLoginDoneToday(account)
    && !lobbyMain.classList.contains("hidden")
    && messageOverlay.style.display !== "none"
    && !state.running
  );
  const hasOpenPanel = blockingPanels.some(panel => panel && !panel.classList.contains("hidden"));
  const mobileEventOpen = lobbyEventMap.classList.contains("mobile-open");
  startBattleBtn.classList.toggle("hidden", !lobbyReady || hasOpenPanel || mobileEventOpen);
}

function showLobby() {
  if (state.championsTicket) finishMainChampionsMatch({ won: false, draw: false, abandoned: true });
  document.body.classList.add("lobby-active");
  crosshairEl.classList.add("hidden");
  // 전투 HUD 잔여물 정리 — updateHud가 로비에서는 안 돌아 궁극기 버튼이 남는다
  ultimateButton?.classList.add("hidden");
  document.getElementById("emote-btns")?.classList.add("hidden");
  messageOverlay.style.display = "flex";
  messageOverlay.style.background = SEASON_LOBBY_BACKGROUNDS[CURRENT_SEASON] || SEASON_LOBBY_BACKGROUNDS.alpha4;
  resultOverlay.style.display = "none";
  showdownBgm.pause();
  showdownMusic.pause();
  playLobbyBgm();
  mapNameEl.classList.add("hidden");
  const sidePanel = document.getElementById("lobby-side-panel");
  const colorButtons = document.getElementById("color-buttons");
  const account = loadAccount();

  if (!account || !account.id) {
    startBattleBtn.classList.add("hidden");
    lobbyEventMap.classList.add("hidden");
    accountCreation.classList.remove("hidden");
    lobbyMain.classList.add("hidden");
    dailyLogin.classList.add("hidden");
    sidePanel.classList.add("hidden");
    colorButtons.classList.add("hidden");
    idInput.value = "";
    nicknameInput.value = "";
    createAccountBtn.disabled = true;
    setTimeout(() => idInput.focus(), 50);
  } else if (isLoginDoneToday(account)) {
    startBattleBtn.classList.remove("hidden");
    showLobbyRegularEventMap();
    accountCreation.classList.add("hidden");
    lobbyMain.classList.remove("hidden");
    characterPanel.classList.add("hidden");
    lobbyPreviewWrap?.classList.remove("preview-suppressed");
    dailyLogin.classList.add("hidden");
    sidePanel.classList.remove("hidden");
    colorButtons.classList.remove("hidden");
    if (account.lang && account.lang !== currentLang) setLanguage(account.lang);
    updateLobbyUI(account);
  } else {
    startBattleBtn.classList.add("hidden");
    lobbyEventMap.classList.add("hidden");
    accountCreation.classList.add("hidden");
    lobbyMain.classList.add("hidden");
    dailyLogin.classList.remove("hidden");
    sidePanel.classList.add("hidden");
    colorButtons.classList.add("hidden");
    showDailyLogin(account);
  }
  syncLobbyStartButton();
}

function calcTrophyChange(rank) {
  return 12 - rank * 2; // 1위 +10, 6위 0, 10위 -8
}

function streakBonus(streak) {
  if (streak <= 1) return 0;
  return Math.min(streak - 1, 4);
}

// 승리 결과를 계정의 일일 별 보상(대기 카운트)에 연결한다. 호출자가 이후
// saveAccount(account)를 호출해야 저장된다. 반환값은 이번 판까지 쌓인 대기 개수.
function grantBetaDailyWinReward(account) {
  if (!account) return 0;
  if (!account.daily) account.daily = { winRewards: 0, pendingRewards: 0 };
  account.daily.pendingRewards = (account.daily.pendingRewards || 0) + 1;
  return account.daily.pendingRewards;
}

function updateDailyRewardBadge() {
  if (!dailyRewardBadge) return;
  const account = loadAccount();
  const pending = account?.daily?.pendingRewards || 0;
  dailyRewardBadge.textContent = String(pending);
  dailyRewardBadge.classList.toggle("hidden", pending <= 0);
}

// 일일 승리 보상(별 뽑기) — beta-season.js의 동일 기능에서 포팅.
// 9단계 이름은 말 그대로 "???"다. 자리표시자가 아니라 확정된 이름.
const DAILY_REWARD_TIERS = [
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
let dailyRewardTierIndex = 0;
let dailyRewardMaxTierIndex = DAILY_REWARD_TIERS.length - 1;
let dailyRewardSpinning = false;
let dailyRewardComplete = false;
// 성공하면 기회를 1회 돌려주므로 실질적으로 기회를 소모하지 않는다.
// 즉 실패를 이 횟수만큼 쌓으면 종료된다.
const DAILY_REWARD_UPGRADE_ATTEMPTS = 4;
const DAILY_REWARD_UPGRADE_CHANCE = 0.12;
const DAILY_REWARD_COMMON_UPGRADE_CHANCE = 0.25;
const DAILY_REWARD_UPGRADE_ALL_BONUS = 0.03;
let dailyRewardAttemptsUsed = 0;
let dailyRewardLastEffectTier = -1;

// 성공 시 몇 단계를 뛰어넘을지 가중치 분포로 결정한다.
const DAILY_REWARD_JUMP_WEIGHTS = [
  { steps: 1, weight: 40 },
  { steps: 2, weight: 20 },
  { steps: 3, weight: 12 },
  { steps: 4, weight: 8 },
  { steps: 5, weight: 6 },
  { steps: 6, weight: 5 },
  { steps: 7, weight: 4 },
  { steps: 8, weight: 2.5 },
  { steps: 9, weight: 1.5 },
  { steps: 10, weight: 1 },
];
function formatDailyRewardChance(value) {
  return `${Number((value * 100).toFixed(2))}%`;
}

function renderDailyRewardOdds() {
  if (!dailyRewardUpgradeOddsBody || !dailyRewardJumpOddsBody) return;
  const bulkCommon = Math.min(1, DAILY_REWARD_COMMON_UPGRADE_CHANCE + DAILY_REWARD_UPGRADE_ALL_BONUS);
  const bulkLater = Math.min(1, DAILY_REWARD_UPGRADE_CHANCE + DAILY_REWARD_UPGRADE_ALL_BONUS);
  dailyRewardUpgradeOddsBody.innerHTML = `
    <tr><td>${currentLang === "en" ? "Click Star" : "별 클릭"}</td><td>${formatDailyRewardChance(DAILY_REWARD_COMMON_UPGRADE_CHANCE)}</td><td>${formatDailyRewardChance(DAILY_REWARD_UPGRADE_CHANCE)}</td></tr>
    <tr><td>${currentLang === "en" ? "Use All" : "한 번에 사용"}</td><td>${formatDailyRewardChance(bulkCommon)}</td><td>${formatDailyRewardChance(bulkLater)}</td></tr>
    <tr><td>${currentLang === "en" ? "Last Common Attempt" : "일반 마지막 기회"}</td><td>100%</td><td>-</td></tr>
  `;
  const totalWeight = DAILY_REWARD_JUMP_WEIGHTS.reduce((sum, item) => sum + item.weight, 0);
  const cells = DAILY_REWARD_JUMP_WEIGHTS.map(({ steps, weight }) =>
    `<td>${steps}${currentLang === "en" ? " tiers" : "단계"}</td><td>${formatDailyRewardChance(weight / totalWeight)}</td>`
  );
  dailyRewardJumpOddsBody.innerHTML = Array.from({ length: Math.ceil(cells.length / 4) }, (_, row) =>
    `<tr>${cells.slice(row * 4, row * 4 + 4).join("")}</tr>`
  ).join("");
}

function setDailyRewardOddsOpen(open) {
  dailyRewardOdds?.classList.toggle("hidden", !open);
}
function rollUpgradeJumpSteps() {
  const totalWeight = DAILY_REWARD_JUMP_WEIGHTS.reduce((sum, w) => sum + w.weight, 0);
  let roll = Math.random() * totalWeight;
  for (const { steps, weight } of DAILY_REWARD_JUMP_WEIGHTS) {
    if (roll < weight) return steps;
    roll -= weight;
  }
  return DAILY_REWARD_JUMP_WEIGHTS[0].steps;
}

function dailyRewardAttemptsLeft() {
  return Math.max(0, DAILY_REWARD_UPGRADE_ATTEMPTS - dailyRewardAttemptsUsed);
}

function dailyRewardAtTopTier() {
  return dailyRewardTierIndex >= dailyRewardMaxTierIndex;
}

function triggerDailyRewardTierEffect(tierIndex) {
  const legendaryTierIndex = DAILY_REWARD_TIERS.findIndex((tier) => tier.id === "legendary");
  if (!dailyRewardFx || tierIndex < legendaryTierIndex || tierIndex === dailyRewardLastEffectTier) return;
  dailyRewardLastEffectTier = tierIndex;
  const tier = DAILY_REWARD_TIERS[tierIndex];
  const tierNumber = tierIndex + 1;
  const isTierSevenPlus = tierNumber >= 7;
  const isMaxTier = tierNumber === DAILY_REWARD_TIERS.length;
  const colors = {
    legendary: "#ffd84d", mythic: "#ff657a", unique: "#b06bff",
    ultra: "#ff8a1e", transcend: "#00e5ff", unknown: "#e0aaff", absolute: "#ffffff",
  };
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

// 업그레이드 1회 판정. 최고 등급이면 더 오르지 않는다.
function rollDailyRewardUpgrade(chanceBonus = 0) {
  const canUpgrade = dailyRewardTierIndex < dailyRewardMaxTierIndex;
  // 일반 보상이 연속 확정되지 않도록 마지막 기회에는 최소 희귀를 보장한다.
  const guaranteedCommonUpgrade = dailyRewardTierIndex === 0 && dailyRewardAttemptsLeft() === 1;
  const baseUpgradeChance = dailyRewardTierIndex === 0
    ? DAILY_REWARD_COMMON_UPGRADE_CHANCE
    : DAILY_REWARD_UPGRADE_CHANCE;
  const upgradeChance = Math.min(1, baseUpgradeChance + chanceBonus);
  const upgraded = canUpgrade && (guaranteedCommonUpgrade || Math.random() < upgradeChance);
  if (upgraded) {
    const steps = rollUpgradeJumpSteps();
    dailyRewardTierIndex = Math.min(dailyRewardMaxTierIndex, dailyRewardTierIndex + steps);
  } else {
    dailyRewardAttemptsUsed += 1;
  }
  return upgraded;
}

function updateDailyRewardReveal() {
  const tier = DAILY_REWARD_TIERS[dailyRewardTierIndex];
  const remaining = dailyRewardAttemptsLeft();
  dailyRewardReveal.dataset.tier = tier.id;
  dailyRewardGrade.textContent = ui(tier.name);
  dailyRewardAttempts.textContent = dailyRewardComplete
    ? currentLang === "en" ? `${dailyRewardAttemptsUsed} upgrades completed` : `업그레이드 ${dailyRewardAttemptsUsed}회 완료`
    : currentLang === "en" ? `Upgrade attempts ${remaining} / ${DAILY_REWARD_UPGRADE_ATTEMPTS}` : `업그레이드 기회 ${remaining} / ${DAILY_REWARD_UPGRADE_ATTEMPTS}`;
  const showUpgradeAll = !dailyRewardComplete && remaining > 0 && !dailyRewardAtTopTier();
  dailyRewardUpgradeAll.classList.toggle("hidden", !showUpgradeAll);
  dailyRewardUpgradeAll.textContent = currentLang === "en" ? `Use all ${remaining} remaining attempts` : `남은 ${remaining}회 한 번에 사용`;
  triggerDailyRewardTierEffect(dailyRewardTierIndex);
}

function showDailyRewardReveal() {
  const account = loadAccount();
  if ((account?.daily?.pendingRewards || 0) <= 0) {
    showToast(ui("승리해서 별 보상을 획득하세요"));
    return false;
  }
  dailyRewardTierIndex = 0;
  // 절대 등급은 연속으로 지급하지 않는다. 직전 최종 보상이 절대였다면
  // 이번 보상만 최고 단계를 ???(9단계)로 제한한다.
  dailyRewardMaxTierIndex = account?.daily?.lastRewardTierId === "absolute"
    ? DAILY_REWARD_TIERS.length - 2
    : DAILY_REWARD_TIERS.length - 1;
  dailyRewardSpinning = false;
  dailyRewardComplete = false;
  dailyRewardAttemptsUsed = 0;
  dailyRewardLastEffectTier = -1;
  dailyRewardReveal.classList.remove("high-tier");
  dailyRewardReveal.classList.remove("tier-7-plus", "max-tier");
  dailyRewardReveal.style.removeProperty("--reward-fx");
  dailyRewardFx?.replaceChildren();
  dailyRewardStar.disabled = false;
  dailyRewardStar.classList.remove("spinning");
  dailyRewardUpgradeAll.disabled = false;
  dailyRewardMessage.textContent = ui("별을 클릭해 보상을 확인하세요");
  dailyRewardReturn.classList.add("hidden");
  setDailyRewardOddsOpen(false);
  updateDailyRewardReveal();
  dailyRewardReveal.classList.remove("hidden");
  return true;
}

function finishDailyReward() {
  const tier = DAILY_REWARD_TIERS[dailyRewardTierIndex];
  const rewardType = Math.random() < 0.5 ? "coins" : "credits";
  const rewardAmount = tier[rewardType];
  const rewardCurrency = rewardType === "coins" ? ui("코인") : ui("β 크레딧");
  dailyRewardComplete = true;
  updateDailyRewardReveal();
  const account = loadAccount();
  if (account) {
    account[rewardType] = (account[rewardType] || 0) + rewardAmount;
    if (!account.daily) account.daily = { winRewards: 0, pendingRewards: 0 };
    account.daily.pendingRewards = Math.max(0, (account.daily.pendingRewards || 0) - 1);
    account.daily.winRewards = (account.daily.winRewards || 0) + 1;
    account.daily.lastRewardTierId = tier.id;
    saveAccount(account);
    updateDailyRewardBadge();
    if (lobbyCoins) lobbyCoins.textContent = account.coins ?? 0;
    if (lobbyCredits) lobbyCredits.textContent = account.credits ?? 0;
  }
  dailyRewardStar.disabled = true;
  dailyRewardMessage.textContent = currentLang === "en" ? `${ui(tier.name)} reward · Received ${rewardAmount} ${rewardCurrency}!` : `${tier.name} 보상 · ${rewardAmount} ${rewardCurrency} 획득!`;
  dailyRewardReturn.classList.remove("hidden");
}

dailyRewardUpgradeAll?.addEventListener("click", () => {
  if (dailyRewardSpinning || dailyRewardComplete) return;
  if (dailyRewardAttemptsLeft() <= 0 || dailyRewardAtTopTier()) return;
  dailyRewardSpinning = true;
  dailyRewardUpgradeAll.disabled = true;
  const startTierIndex = dailyRewardTierIndex;
  const startTier = ui(DAILY_REWARD_TIERS[dailyRewardTierIndex].name);
  // 등급 판정을 먼저 끝낸 뒤, 확정된 등급의 색상과 이펙트로 회전한다.
  while (dailyRewardAttemptsLeft() > 0 && !dailyRewardAtTopTier()) {
    rollDailyRewardUpgrade(DAILY_REWARD_UPGRADE_ALL_BONUS);
  }
  const gained = dailyRewardTierIndex - startTierIndex;
  const endTier = ui(DAILY_REWARD_TIERS[dailyRewardTierIndex].name);
  updateDailyRewardReveal();
  dailyRewardMessage.textContent = currentLang === "en" ? `${endTier} confirmed · Revealing…` : `${endTier} 등급 확정 · 회전 연출 중…`;
  void dailyRewardStar.offsetWidth;
  dailyRewardStar.classList.add("spinning");
  setTimeout(() => {
    dailyRewardStar.classList.remove("spinning");
    dailyRewardSpinning = false;
    finishDailyReward();
    dailyRewardMessage.textContent = gained > 0
      ? currentLang === "en" ? `${startTier} → ${endTier} · Gained ${gained} tiers! ${dailyRewardMessage.textContent}` : `${startTier} → ${endTier} · ${gained}단계 상승! ${dailyRewardMessage.textContent}`
      : currentLang === "en" ? `${startTier} unchanged · ${dailyRewardMessage.textContent}` : `${startTier} 등급 유지 · ${dailyRewardMessage.textContent}`;
  }, 900);
});

dailyRewardStar?.addEventListener("click", () => {
  if (dailyRewardSpinning || dailyRewardComplete) return;
  dailyRewardSpinning = true;
  // 클릭 즉시 등급을 확정하고 UI를 바꾼 뒤 회전 연출을 시작한다.
  const upgraded = rollDailyRewardUpgrade();
  updateDailyRewardReveal();
  const attemptsRemaining = dailyRewardAttemptsLeft();
  const resultTier = ui(DAILY_REWARD_TIERS[dailyRewardTierIndex].name);
  dailyRewardMessage.textContent = currentLang === "en" ? `${resultTier} confirmed · Revealing…` : `${resultTier} 등급 확정 · 회전 연출 중…`;
  void dailyRewardStar.offsetWidth;
  dailyRewardStar.classList.add("spinning");
  setTimeout(() => {
    dailyRewardStar.classList.remove("spinning");
    dailyRewardSpinning = false;
    if (attemptsRemaining <= 0 || dailyRewardAtTopTier()) {
      finishDailyReward();
      return;
    }
    dailyRewardMessage.textContent = upgraded
      ? currentLang === "en" ? `Upgraded to ${ui(DAILY_REWARD_TIERS[dailyRewardTierIndex].name)}! ${attemptsRemaining} attempts remain` : `${DAILY_REWARD_TIERS[dailyRewardTierIndex].name} 등급으로 상승! 기회는 그대로 ${attemptsRemaining}회`
      : currentLang === "en" ? `Tier unchanged · ${attemptsRemaining} attempts remain` : `등급 유지 · 남은 기회 ${attemptsRemaining}회`;
  }, 900);
});

dailyRewardReturn?.addEventListener("click", () => {
  dailyRewardReveal.classList.add("hidden");
});

dailyRewardToggle?.addEventListener("click", () => {
  showDailyRewardReveal();
});

function recordGameResult(rank, mode = "showdown") {
  const account = loadAccount();
  if (!account) return { streakBefore: 0, streakAfter: 0, bonus: 0, milestone: false, coinsEarned: 0 };
  account.orderEvent ??= { progress: 0, claimed: [], cosmetics: {} };

  // 도시 봉쇄 작전 (베타 시즌 4 이벤트) — 전용 맵의 테이크다운만 점수 대상이다.
  // 참여 +10, 4위 이내 +20, 1위 +40이며 중앙 보스 처치에 참여하면 +30을 더한다.
  if (CURRENT_SEASON === "beta4" && state.takedownMode) {
    let eventScore = rank === 1 ? 40 : rank <= 4 ? 20 : 10;
    const eventPlayer = getPlayer();
    if (state.tdBoss?.health <= 0 && (eventPlayer?.tdBossDmg || 0) > 0) eventScore += 30;
    account.orderEvent.progress = Math.min(100, account.orderEvent.progress + eventScore);
  }

  if (CURRENT_SEASON.startsWith("alpha")) account.alphaSeasonParticipated = true;

  if (CURRENT_SEASON === "beta8" && state.questMatch && !state.trainingMode) {
    account.beta8Quests = addQuestStats(account.beta8Quests, state.questMatch);
    state.lastQuestPoints = questPoints(state.questMatch);
    state.questMatch = questStats();
  }
  const char = account.selectedCharacter;
  const killBonus=state.showdownPlus?(state.seasonKills??0)*2:0;
  account.trophies+=killBonus;account.charTrophies[char]=(account.charTrophies[char]??0)+killBonus;
  const prevStreak = account.winStreak;
  let bonus = 0;
  let milestone = false;
  let coinsEarned = 0;
  let betaCreditsEarned = 0;
  const isChopWood = mode === "chopwood";

  if (!isChopWood) account.charStats[char].games += 1;
  const chopWoodCharStat = isChopWood ? account.chopWoodCharStats[char] : null;
  if (chopWoodCharStat) chopWoodCharStat.games += 1;
  const ss = account.seasonStats[CURRENT_SEASON];
  const scs = account.seasonCharStats[CURRENT_SEASON][char];
  const seasonChopWood = isChopWood ? account.seasonChopWoodStats[CURRENT_SEASON] : null;
  const seasonChopWoodChar = isChopWood ? account.seasonChopWoodCharStats[CURRENT_SEASON][char] : null;
  if (!isChopWood) scs.games += 1;
  if (seasonChopWoodChar) seasonChopWoodChar.games += 1;
  if (rank <= 4) {
    if (isChopWood) {
      account.chopWoodWins = (account.chopWoodWins || 0) + 1;
      chopWoodCharStat.wins += 1;
      seasonChopWood.wins += 1;
      seasonChopWoodChar.wins += 1;
    } else {
      account.wins += 1;
      account.showdownWins = (account.showdownWins || 0) + 1;
      account.charStats[char].wins += 1;
      ss.wins += 1;
      scs.wins += 1;
      account.winStreak += 1;
      if (account.winStreak > account.bestStreak) account.bestStreak = account.winStreak;
      bonus = streakBonus(account.winStreak);
      if (account.charStats[char].wins > 0 && account.charStats[char].wins % 100 === 0) {
        account.trophies += 50;
        milestone = true;
      }
    }
    coinsEarned += COIN_REWARDS.win;
    betaCreditsEarned = grantBetaDailyWinReward(account);
    if (rank === 1) coinsEarned += COIN_REWARDS.first;
    if (!isChopWood) {
      if (account.winStreak >= 10) coinsEarned += COIN_REWARDS.streak10;
      else if (account.winStreak >= 5) coinsEarned += COIN_REWARDS.streak5;
      else if (account.winStreak >= 3) coinsEarned += COIN_REWARDS.streak3;
    }
  } else {
    if (isChopWood) {
      account.chopWoodLosses = (account.chopWoodLosses || 0) + 1;
      seasonChopWood.losses += 1;
    } else {
      account.losses += 1;
      ss.losses += 1;
      account.winStreak = 0;
    }
    coinsEarned += COIN_REWARDS.lose;
  }

  account.coins = (account.coins || 0) + coinsEarned;
  const delta = isChopWood ? 0 : calcTrophyChange(rank);
  account.trophies = Math.max(0, account.trophies + delta + bonus);
  if (!isChopWood) account.charTrophies[char] = Math.max(0, (account.charTrophies[char] ?? 0) + delta + bonus);
  saveAccount(account);

  if (!isChopWood) {
    for (const bot of leaderboardBots) {
      const botRank = Math.floor(Math.random() * 10) + 1;
      const botDelta = 12 - botRank * 2;
      bot.trophies = Math.max(0, bot.trophies + botDelta);
    }
    localStorage.setItem("skullCreekLeaderboardBots", JSON.stringify(leaderboardBots));
  }

  return { streakBefore: prevStreak, streakAfter: account.winStreak, bonus, milestone, coinsEarned, betaCreditsEarned, trophyDelta: delta + bonus };
}

// ──────────────────────────────────────────────────────────────────────────
const aimRaycaster = new THREE.Raycaster();
const groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
const mouseAimWorld = new THREE.Vector3();

// ── Chop Wood constants ──────────────────────────────────────────────────
const AXE_GRADES = [
  { key: "axeWooden",    damage: 1,  color: 0x8B6914 },
  { key: "axeStone",     damage: 2,  color: 0x999999 },
  { key: "axeIron",      damage: 3,  color: 0xC0C0C0 },
  { key: "axeGold",      damage: 5,  color: 0xFFD700 },
  { key: "axeDiamond",   damage: 6,  color: 0x00CED1 },
  { key: "axeEmerald",   damage: 7,  color: 0x50C878 },
  { key: "axeSapphire",  damage: 8,  color: 0x0F52BA },
  { key: "axeRuby",      damage: 9,  color: 0xE0115F },
  { key: "axeAmethyst",  damage: 10, color: 0x9966CC },
  { key: "axeRainbow",   damage: 12, color: 0xffffff },
];
const AXE_ABSORB = [0, 0, 0, 2, 2, 3, 3, 4, 5, 8];
const CHOP_WOOD_SPAWNS_A = [
  new THREE.Vector3(-8, 0, -28),
  new THREE.Vector3( 0, 0, -28),
  new THREE.Vector3( 8, 0, -28),
];
const CHOP_WOOD_SPAWNS_B = [
  new THREE.Vector3(-8, 0, 28),
  new THREE.Vector3( 0, 0, 28),
  new THREE.Vector3( 8, 0, 28),
];

const zonePhases = [
  { start: 0,   end: 15,  radius: 52, damage: 0,    labelKey: "zoneWaiting" },
  { start: 15,  end: 30,  radius: 42, damage: 150,  labelKey: "zonePhase1" },
  { start: 30,  end: 45,  radius: 32, damage: 250,  labelKey: "zonePhase2" },
  { start: 45,  end: 60,  radius: 23, damage: 400,  labelKey: "zonePhase3" },
  { start: 60,  end: 75,  radius: 15, damage: 650,  labelKey: "zonePhase4" },
  { start: 75,  end: 999, radius: 8,  damage: 1000, labelKey: "zoneFinal" },
];

const state = {
  gameTime: 0,
  running: false,
  gameOver: false,
  players: [],
  projectiles: [],
  ivoryZones: [],
  mintZones: [],
  deathOrder: [],
  resultRevealAt: 0,
  forceSpectatorExit: false,
  victoryCelebrating: false,
  outcomeSfxPlayed: false,
  solids: [],
  bushes: [],
  lakeRects: [],
  battleSolids: [],
  battleLakeRects: [],
  battleBushes: [],
  trainingSolids: [],
  showdownSolids: [],
  takedownSolids: [],
  takedownLakeRects: [],
  takedownBushes: [],
  safeCenter: new THREE.Vector2(0, 0),
  scheduledHits: [],
  effects: [],
  splashAccum: {},
  keyState: {},
  mode: "battle",
  mouse: {
    screenX: window.innerWidth * 0.5,
    screenY: window.innerHeight * 0.5,
  },
  mouseHeld: false,
  attackHoldStartedAt: 0,
  attackPointerStartX: 0,
  attackPointerStartY: 0,
  attackPointerTravel: 0,
  attackPointerType: "mouse",
  manualAimActive: false,
  trainingMode: false,
  mobileMove: {
    x: 0,
    y: 0,
    active: false,
    pointerId: null,
  },
  feedback: {
    hitFlashUntil: 0,
    warningPulseUntil: 0,
  },
  playerOutsideZone: false,
  audioEnabled: false,
  audioContext: null,
  masterGain: null,
  selectedCharacter: "red",
  currentMapId: 0,
  freezeUntil: 0,
  lastCountdownRemain: null,
  lastZonePhase: null,
  lowHealthAlerted: false,
  wasInBush: false,
  chopWoodMode: false,
  goldRushMode: false,
  goldRushItems: [],
  goldRushNextSpawnAt: 0,
  goldRushHoldStartedAt: 0,
  soccerSolids: [],
  malfunctionZones: [],
  teams: null,
  playerTeam: null,
  showdownAnnounced: false,
  lastHudUpdateAt: -Infinity,
  lastBushUpdateAt: -Infinity,
};

const battleMapGroup = new THREE.Group();
scene.add(battleMapGroup);
const trainingMapGroup = new THREE.Group();
scene.add(trainingMapGroup);
trainingMapGroup.visible = false;
const showdownMapGroup = new THREE.Group();
scene.add(showdownMapGroup);
showdownMapGroup.visible = false;
const takedownMapGroup = new THREE.Group();
scene.add(takedownMapGroup);
takedownMapGroup.visible = false;
const soccerMapGroup = new THREE.Group();
scene.add(soccerMapGroup);
soccerMapGroup.visible = false;

const tempVec3 = new THREE.Vector3();
const tempVec32 = new THREE.Vector3();
const tempVec2 = new THREE.Vector2();
const cameraTarget = new THREE.Vector3();
const cameraLookTarget = new THREE.Vector3();
let cameraLookInitialized = false;
const CAMERA_TILT_DEGREES = 2.5;
const CAMERA_HEIGHT = 18.5;
const CAMERA_DEPTH_OFFSET = Math.tan(THREE.MathUtils.degToRad(CAMERA_TILT_DEGREES)) * CAMERA_HEIGHT;
const FLASH_EMISSIVE = new THREE.Color(0x7f0f0f);
const SHOCK_EMISSIVE = new THREE.Color(0x2299cc);
const POISON_EMISSIVE = new THREE.Color(0x44aa22);
const NO_EMISSIVE = new THREE.Color(0x000000);
const GROUND_EFFECT_TYPES = new Set(["sonicWave", "healFill", "vialRing", "vialFill", "frostRing", "bombRing", "bombFlash", "bulletHit", "spreadHit", "needleHit", "boomerangHit", "ivoryZoneRing", "ivoryZoneFlash", "chartreuseUltimate", "chartreuseBurst", "yellowCircuit"]);

function disposeSceneObject(root, { disposeGeometry = true, disposeMaps = false } = {}) {
  if (!root) return;
  root.removeFromParent();
  root.traverse((object) => {
    object.userData.disposed=true;
    if (disposeGeometry) object.geometry?.dispose?.();
    if (!object.material) return;
    const materials = Array.isArray(object.material) ? object.material : [object.material];
    for (const material of materials) {
      if (disposeMaps) {
        for (const key of ["map", "alphaMap", "emissiveMap", "normalMap", "roughnessMap", "metalnessMap"]) {
          material[key]?.dispose?.();
        }
      }
      material.dispose?.();
    }
  });
}

function disposeFighter(fighter) {
  seasonCombat?.remove(fighter);
  if (!fighter) return;
  removeGreenUltimateBush(fighter);
  const data = fighter.mesh?.userData ?? {};
  for (const mixer of [data.cyanMixer, data.blueMixer, ...Object.values(data.pinkMixers ?? {})]) {
    mixer?.stopAllAction?.();
    if (mixer?.getRoot?.()) mixer.uncacheRoot(mixer.getRoot());
  }
  // GLB 복제본은 원본과 geometry를 공유하므로 재질만 해제한다.
  disposeSceneObject(fighter.mesh, { disposeGeometry: !data.isGlbModel });
  disposeSceneObject(fighter.shadow);
}

function moveAngleToward(current, target, maxStep) {
  const delta = THREE.MathUtils.euclideanModulo(target - current + Math.PI, Math.PI * 2) - Math.PI;
  if (Math.abs(delta) <= maxStep) {
    return target;
  }
  return current + Math.sign(delta) * maxStep;
}

function createAttackAimIndicator() {
  const group = new THREE.Group();
  const makeMat = () => new THREE.MeshBasicMaterial({
    color: 0xffffff, transparent: true, opacity: 0.17, side: THREE.DoubleSide, depthWrite: false,
  });

  const subA = new THREE.Group();
  subA.rotation.y = -20 * (Math.PI / 180);
  const meleeRange = attackDepth;
  const rectA = new THREE.Mesh(new THREE.PlaneGeometry(attackWidth, meleeRange), makeMat());
  rectA.rotation.x = -Math.PI / 2;
  rectA.position.set(0.5, 0.08, meleeRange * 0.5);
  subA.add(rectA);
  group.add(subA);

  const subB = new THREE.Group();
  subB.rotation.y = 20 * (Math.PI / 180);
  const rectB = new THREE.Mesh(new THREE.PlaneGeometry(attackWidth, meleeRange), makeMat());
  rectB.rotation.x = -Math.PI / 2;
  rectB.position.set(-1.0, 0.08, meleeRange * 0.5);
  subB.add(rectB);
  group.add(subB);

  group.renderOrder = 4;
  group.visible = false;
  group.userData = { rects: [rectA, rectB] };
  scene.add(group);
  return group;
}

const audio = {
  play(type) {
    if (!state.audioEnabled || !state.audioContext) {
      return;
    }

    const ctx = state.audioContext;
    const now = ctx.currentTime;
    const pulse = ({ wave = "triangle", from = 220, to = 140, duration = 0.12, peak = 0.08, attack = 0.005, delay = 0 }) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const startAt = now + delay;
      osc.type = wave;
      osc.frequency.setValueAtTime(from, startAt);
      if (to !== from) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, to), startAt + duration);
      }
      gain.gain.setValueAtTime(0.001, startAt);
      gain.gain.exponentialRampToValueAtTime(peak, startAt + attack);
      gain.gain.exponentialRampToValueAtTime(0.001, startAt + duration);
      osc.connect(gain);
      gain.connect(state.masterGain || ctx.destination);
      osc.start(startAt);
      osc.stop(startAt + duration + 0.02);
    };

    if (type === "attack") {
      pulse({ wave: "square", from: 180, to: 92, duration: 0.08, peak: 0.06 });
      pulse({ wave: "triangle", from: 260, to: 180, duration: 0.05, peak: 0.035, delay: 0.01 });
    } else if (type === "hit") {
      pulse({ wave: "square", from: 340, to: 140, duration: 0.07, peak: 0.085 });
      pulse({ wave: "sawtooth", from: 520, to: 260, duration: 0.045, peak: 0.03, delay: 0.004 });
    } else if (type === "reload") {
      pulse({ wave: "triangle", from: 210, to: 290, duration: 0.06, peak: 0.045 });
      pulse({ wave: "triangle", from: 260, to: 360, duration: 0.08, peak: 0.038, delay: 0.055 });
    } else if (type === "kill") {
      pulse({ wave: "square", from: 260, to: 180, duration: 0.07, peak: 0.06 });
      pulse({ wave: "triangle", from: 380, to: 520, duration: 0.12, peak: 0.055, delay: 0.03 });
    } else if (type === "warning") {
      pulse({ wave: "square", from: 170, to: 210, duration: 0.13, peak: 0.05 });
      pulse({ wave: "triangle", from: 140, to: 170, duration: 0.18, peak: 0.02, delay: 0.02 });
    } else if (type === "click") {
      pulse({ wave: "sine", from: 900, to: 600, duration: 0.04, peak: 0.22 });
    } else if (type === "hover") {
      pulse({ wave: "sine", from: 700, to: 750, duration: 0.03, peak: 0.12 });
    } else if (type === "open") {
      pulse({ wave: "triangle", from: 300, to: 600, duration: 0.1, peak: 0.2 });
    } else if (type === "close") {
      pulse({ wave: "triangle", from: 500, to: 260, duration: 0.08, peak: 0.18 });
    } else if (type === "purchase") {
      pulse({ wave: "triangle", from: 440, to: 660, duration: 0.08, peak: 0.22 });
      pulse({ wave: "square", from: 660, to: 880, duration: 0.06, peak: 0.2, delay: 0.07 });
    } else if (type === "purchaseFail") {
      pulse({ wave: "sawtooth", from: 180, to: 120, duration: 0.1, peak: 0.22 });
    } else if (type === "matchFound") {
      pulse({ wave: "sine", from: 520, to: 780, duration: 0.15, peak: 0.22 });
    } else if (type === "countdownTick") {
      pulse({ wave: "square", from: 440, to: 440, duration: 0.08, peak: 0.25 });
    } else if (type === "gameStart") {
      pulse({ wave: "sawtooth", from: 200, to: 500, duration: 0.2, peak: 0.25 });
      pulse({ wave: "triangle", from: 500, to: 700, duration: 0.15, peak: 0.2, delay: 0.05 });
    } else if (type === "projectileFire") {
      pulse({ wave: "sine", from: 800, to: 300, duration: 0.09, peak: 0.2 });
    } else if (type === "explosion") {
      pulse({ wave: "sawtooth", from: 90, to: 40, duration: 0.35, peak: 0.3 });
      pulse({ wave: "square", from: 60, to: 30, duration: 0.3, peak: 0.22, delay: 0.02 });
    } else if (type === "damaged") {
      pulse({ wave: "triangle", from: 220, to: 120, duration: 0.12, peak: 0.25 });
    } else if (type === "lowHealth") {
      pulse({ wave: "square", from: 300, to: 260, duration: 0.15, peak: 0.22 });
      pulse({ wave: "square", from: 260, to: 300, duration: 0.12, peak: 0.2, delay: 0.1 });
    } else if (type === "heal") {
      pulse({ wave: "sine", from: 500, to: 900, duration: 0.2, peak: 0.18 });
      pulse({ wave: "sine", from: 700, to: 1100, duration: 0.18, peak: 0.15, delay: 0.06 });
    } else if (type === "showdownStart") {
      // 승리 팡파르와 겹치지 않는 낮고 하강하는 결전 경고음.
      pulse({ wave: "sawtooth", from: 150, to: 58, duration: 0.62, peak: 0.24 });
      pulse({ wave: "square", from: 92, to: 54, duration: 0.2, peak: 0.16, delay: 0.12 });
      pulse({ wave: "triangle", from: 210, to: 105, duration: 0.3, peak: 0.14, delay: 0.32 });
      pulse({ wave: "sine", from: 72, to: 48, duration: 0.42, peak: 0.11, delay: 0.48 });
    } else if (type === "zoneShrink") {
      pulse({ wave: "triangle", from: 400, to: 150, duration: 0.4, peak: 0.2 });
    } else if (type === "win") {
      pulse({ wave: "triangle", from: 392, to: 523, duration: 0.16, peak: 0.16 });
      pulse({ wave: "triangle", from: 523, to: 659, duration: 0.18, peak: 0.17, delay: 0.13 });
      pulse({ wave: "triangle", from: 659, to: 1047, duration: 0.36, peak: 0.18, delay: 0.29 });
      pulse({ wave: "sine", from: 784, to: 1175, duration: 0.42, peak: 0.1, delay: 0.36 });
    } else if (type === "lose") {
      pulse({ wave: "sawtooth", from: 330, to: 155, duration: 0.34, peak: 0.16 });
      pulse({ wave: "triangle", from: 247, to: 92, duration: 0.48, peak: 0.14, delay: 0.2 });
      pulse({ wave: "square", from: 82, to: 52, duration: 0.24, peak: 0.08, delay: 0.48 });
    } else if (type === "chopWood") {
      pulse({ wave: "square", from: 220, to: 110, duration: 0.06, peak: 0.25 });
    } else if (type === "bushEnter") {
      pulse({ wave: "triangle", from: 350, to: 250, duration: 0.1, peak: 0.15 });
    } else if (type === "bushExit") {
      pulse({ wave: "triangle", from: 250, to: 350, duration: 0.1, peak: 0.15 });
    } else {
      return;
    }
  },
};

async function initAudio() {
  if (!state.audioContext) {
    state.audioContext = new window.AudioContext();
    state.masterGain = state.audioContext.createGain();
    state.masterGain.gain.value = masterVolume;
    state.masterGain.connect(state.audioContext.destination);
    state.audioEnabled = true;
  }
  if (state.audioContext.state === "suspended") {
    await state.audioContext.resume();
  }
}

function createLights() {
  const hemi = new THREE.HemisphereLight(0xfdeac4, 0x7d5131, 1.35);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight(0xfff3d8, 1.9);
  sun.position.set(24, 38, 10);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -70;
  sun.shadow.camera.right = 70;
  sun.shadow.camera.top = 70;
  sun.shadow.camera.bottom = -70;
  scene.add(sun);
}

function createGround(group = scene, theme = null) {
  const groundColor = theme?.ground ?? 0xc8895a;
  const gridMajor = theme?.gridMajor ?? 0xe2b27b;
  const gridMinor = theme?.gridMinor ?? 0xd6a071;
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(120, 120, 40, 40),
    new THREE.MeshStandardMaterial({
      color: groundColor,
      roughness: 0.98,
      metalness: 0,
    }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  group.add(ground);

  const grid = new THREE.GridHelper(120, 24, gridMajor, gridMinor);
  grid.position.y = 0.05;
  grid.material.opacity = 0.18;
  grid.material.transparent = true;
  group.add(grid);
}

// GLB 캐릭터 전투 모델의 목표 높이. 원본 GLB는 전부 높이 1로 정규화돼 있다.
// 발은 항상 group local y=-1.85에 오도록 맞춘다.
const GLB_BATTLE_HEIGHT = 3.67;
// 시안 리그를 공유하는 다섯 캐릭터도 다른 GLB 파이터와 같은 전투 높이를 사용한다.
const CYAN_BATTLE_HEIGHT = GLB_BATTLE_HEIGHT;
const GLB_FEET_Y = -1.85;

const CYAN_RIG_ARM_BONES = [
  "CC_Base_L_Upperarm", "CC_Base_R_Upperarm",
  "CC_Base_L_Forearm", "CC_Base_R_Forearm",
  "CC_Base_Spine02",
];

// 시안 리그를 쓰는 캐릭터의 색 → 로드된 GLB. 리컬러본은 리그와 애니메이션이
// 시안과 같아서 모델 생성 코드를 그대로 공유한다.
function getCyanRigGltf(color) {
  if (color === CHARACTERS.cyan.color) return _cyanWalkGlb;
  const charKey = CYAN_RIG_COLOR_TO_CHAR.get(color);
  if (!charKey) return null;
  return CYAN_RIG_TEMPLATE_CHARACTERS.includes(charKey) ? _cyanWalkGlb : _cyanRigGlb[charKey];
}

const cyanTemplateTextureCache = new Map();

function recolorCyanTemplateTexture(texture, targetHex) {
  if (!texture?.image) return texture;
  const cacheKey = `${texture.uuid}:${targetHex}`;
  if (cyanTemplateTextureCache.has(cacheKey)) return cyanTemplateTextureCache.get(cacheKey);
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
    // 시안 피부만 교체하고 흰자·눈동자·입처럼 채도가 낮은 얼굴 요소는 보존한다.
    if (g < r * 1.45 || b < r * 1.55 || b < 105) continue;
    // 얼굴은 그대로 두고 몸통 명암 대비만 줄여 더 선명한 단색으로 보이게 한다
    // (원래 범위 0.28~1.25 → 0.55~1.1로 압축).
    const shade = THREE.MathUtils.clamp(Math.max(r, g, b) / 200, 0.55, 1.1);
    image.data[i] = Math.min(255, tr * shade);
    image.data[i + 1] = Math.min(255, tg * shade);
    image.data[i + 2] = Math.min(255, tb * shade);
  }
  context.putImageData(image, 0, 0);
  const recolored = texture.clone();
  // Texture.clone()은 Source를 공유하므로 image만 바꾸면 마지막 캐릭터의 색이
  // 앞서 만든 캐릭터까지 덮어쓴다. 캐릭터별 Source를 따로 만든다.
  recolored.source = new THREE.Source(canvas);
  recolored.needsUpdate = true;
  cyanTemplateTextureCache.set(cacheKey, recolored);
  return recolored;
}

const skinTintTextureCache = new Map();

// beta2_gold_* 같은 스킨용 범용 텍스처 리컬러. recolorCyanTemplateTexture와 달리
// 시안 전용 색조 판별(hue 휴리스틱) 대신 채도로 판별한다 — 눈동자·흰자·입처럼
// 채도가 낮은(회색조) 픽셀은 그대로 두고, 채도가 높은(캐릭터 피부색) 픽셀만
// 목표 색으로 바꾼다. 오렌지/옐로우처럼 서로 다른 기본색을 가진 캐릭터에도 통한다.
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
    // 얼굴의 눈동자·눈썹·입과 흰자는 스킨 색상 변환에서 제외한다.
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

function applyCyanTemplateLook(model, charKey) {
  if (!CYAN_RIG_TEMPLATE_CHARACTERS.includes(charKey)) return;
  // 옐로우와 골드는 같은 리그를 쓰지만 원색은 유지한다. 옐로우는 레몬빛
  // 발광으로, 골드는 금속성 하이라이트와 따뜻한 그림자로 구분한다.
  const toonIdentity = {
    yellow: { tint: 0xfff21a, emissive: 0x5f5700, intensity: 0.34, roughness: 0.78, metalness: 0.01 },
    gold: { tint: 0xffd700, emissive: 0x6b4600, intensity: 0.18, roughness: 0.28, metalness: 0.62 },
  }[charKey];
  const targetHex = toonIdentity?.tint ?? CHARACTERS[charKey].color;
  model.traverse((part) => {
    if (!part.isMesh) return;
    const originals = Array.isArray(part.material) ? part.material : [part.material];
    const materials = originals.map((original) => {
      const material = original.clone();
      material.map = recolorCyanTemplateTexture(original.map, targetHex);
      material.roughness = toonIdentity?.roughness ?? (charKey === "gold" ? 0.42 : 0.72);
      material.metalness = toonIdentity?.metalness ?? (charKey === "gold" ? 0.28 : 0.02);
      if (toonIdentity && material.emissive) {
        material.emissive.setHex(toonIdentity.emissive);
        material.emissiveIntensity = toonIdentity.intensity;
      }
      return material;
    });
    part.material = materials.length === 1 ? materials[0] : materials;
  });
}

function buildCyanRigModel(gltf, charKey = "cyan") {
  const group = new THREE.Group();
  const model = skeletonClone(gltf.scene);
  applyCyanTemplateLook(model, charKey);
  model.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(model);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  // 크림슨·골드도 전투에서는 시안 및 다른 GLB 캐릭터와 같은 높이를 쓴다.
  // 템플릿 캐릭터에만 적용되던 1.6배 보정은 전투 모델을 과도하게 키웠다.
  const scale = CYAN_BATTLE_HEIGHT / Math.max(size.y, 0.001);
  model.scale.setScalar(scale);
  model.position.set(-center.x * scale, -box.min.y * scale + GLB_FEET_Y, -center.z * scale);
  model.rotation.y = 0;
  model.traverse(c => {
    if (!c.isMesh) return;
    c.frustumCulled = false;
    c.castShadow = true;
    c.receiveShadow = true;
  });
  group.add(model);

  const cyanMixer = new THREE.AnimationMixer(model);
  const cyanWalkAction = gltf.animations?.length
    ? cyanMixer.clipAction(gltf.animations[0])
    : null;
  if (cyanWalkAction) {
    cyanWalkAction.setLoop(THREE.LoopRepeat, Infinity);
    cyanWalkAction.play();
    cyanWalkAction.paused = true;
  }
  const bodyMaterials = [];
  model.traverse(c => {
    if (!c.isMesh) return;
    const mats = Array.isArray(c.material) ? c.material : [c.material];
    for (const material of mats) {
      if (!bodyMaterials.includes(material)) bodyMaterials.push(material);
    }
  });
  // 공격 모션용 팔 본과 바인드 자세. 걷기 포즈 위에 각도를 더하면 팔 위상에 따라
  // 결과가 달라지므로, 공격할 때는 바인드로 되돌린 뒤 다시 잡는다.
  const cyanArmBones = {};
  const cyanArmBind = {};
  model.traverse(o => {
    if (!o.isBone || !CYAN_RIG_ARM_BONES.includes(o.name)) return;
    cyanArmBones[o.name] = o;
    cyanArmBind[o.name] = o.quaternion.clone();
  });
  group.userData = {
    isGlbModel: true, isCyanGlb: true, cyanModel: model,
    cyanTemplateCharacter: charKey,
    cyanMixer, cyanWalkAction, cyanArmBones, cyanArmBind, bodyMaterials, guitar: null,
  };
  return group;
}

// 핑크 리그 공유 캐릭터(핑크 본체 + 리컬러본인 퍼플)의 3단계(start/loop/end)
// 걷기 애니메이션 모델을 만든다. glbSet은 { start, loop, end } 형태의 로드된 GLB.
function buildPinkRigModel(glbSet, skinId) {
  const group = new THREE.Group();

  // GLB 씬을 스케일/센터 맞춰서 추가하는 헬퍼
  function addScene(gltf, visible) {
    const s = skeletonClone(gltf.scene);
    s.updateMatrixWorld(true);
    // 아이보리처럼 장신구(스킨드 메시가 아닌 고정 프롭)가 몸통보다 위로 튀어나온
    // GLB는, 전체 바운딩 박스로 스케일을 정하면 장신구 때문에 몸통이 다른
    // 캐릭터보다 작게 렌더링된다. 스킨드 메시(실제 몸통)가 있으면 그것만으로
    // 높이를 재서 캐릭터 간 체감 크기를 맞춘다.
    const skinnedMeshes = [];
    s.traverse((c) => { if (c.isSkinnedMesh) skinnedMeshes.push(c); });
    const box = new THREE.Box3();
    if (skinnedMeshes.length > 0) {
      for (const mesh of skinnedMeshes) box.expandByObject(mesh);
    } else {
      box.setFromObject(s);
    }
    const sz = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    // 파이터 group은 항상 world y=1.85 → 발이 group local y=-1.85에 와야 지면에 닿는다
    const sc = GLB_BATTLE_HEIGHT / Math.max(sz.y, 0.001);
    s.scale.setScalar(sc);
    // Keep the imported rig centered like the beta build.  Ivory's GLB has
    // accessory meshes offset from the scene origin; without this correction
    // they appear detached and floating above the body in battle.
    s.position.set(-center.x * sc, -box.min.y * sc + GLB_FEET_Y, -center.z * sc);
    _applyPinkToon(s);
    s.traverse(c => { if (c.isMesh) { c.frustumCulled = false; c.castShadow = true; } });
    s.visible = visible;
    group.add(s);
    return s;
  }

  const scenes = {
    start: glbSet.start ? addScene(glbSet.start, false) : null,
    loop:  addScene(glbSet.loop, true),
    end:   glbSet.end   ? addScene(glbSet.end,   false) : null,
  };

  // 각 씬에 대한 AnimationMixer
  const mixers = {};
  const actions = {};
  for (const [key, sc] of Object.entries(scenes)) {
    if (!sc) continue;
    const gltf = glbSet[key];
    if (!gltf?.animations?.length) continue;
    mixers[key] = new THREE.AnimationMixer(sc);
    // 시즌 6 FBX는 첫 클립이 약 0.08초짜리 정지 포즈이고, 실제 걷기는
    // 두 번째 0.67초 클립이다. 첫 클립을 고정 선택하면 모델만 이동하고
    // 팔다리는 멈춰 보이므로 가장 긴 클립을 걷기 동작으로 사용한다.
    const clip = skinId?.startsWith("beta6_")
      ? gltf.animations.reduce((longest, candidate) => candidate.duration > longest.duration ? candidate : longest)
      : gltf.animations[0];
    const a = mixers[key].clipAction(clip);
    a.setLoop(key === 'loop' ? THREE.LoopRepeat : THREE.LoopOnce, Infinity);
    a.clampWhenFinished = true;
    actions[key] = a;
  }

  // 첫 번째 스킨드메시에서 재질 추출
  let skinnedMesh = null;
  scenes.loop.traverse(c => { if (c.isSkinnedMesh && !skinnedMesh) skinnedMesh = c; });
  const bMats = [];
  if (skinnedMesh) {
    const ms = Array.isArray(skinnedMesh.material) ? skinnedMesh.material : [skinnedMesh.material];
    ms.forEach(m => { if (!bMats.includes(m)) bMats.push(m); });
  }

  // 기본: loop의 첫 애니메이션 포즈를 즉시 계산한 뒤 재생 대기한다.
  // 평가 전 스킨드 메시를 표시하면 GLB 바인드 포즈(T포즈)가 걷기 시작 전이나
  // 정지 후 장면 전환 순간에 노출될 수 있다.
  if (actions.loop) {
    actions.loop.play();
    actions.loop.paused = false;
    mixers.loop.update(0);
    actions.loop.paused = true;
  }

  function showScene(key) {
    for (const k of Object.keys(scenes)) { if (scenes[k]) scenes[k].visible = (k === key); }
  }

  // RootMotion 노드: 게임 자체 이동 시스템 사용하므로 매 프레임 위치 리셋 필요
  const rootMotionNodes = {};
  for (const [key, sc] of Object.entries(scenes)) {
    if (!sc) continue;
    const rmNode = sc.getObjectByName('RootMotion');
    if (rmNode) rootMotionNodes[key] = rmNode;
  }

  group.userData = {
    isGlbModel: true, skeleton: skinnedMesh?.skeleton ?? null,
    glbMesh: skinnedMesh, bodyMaterials: bMats, guitar: null,
    pinkScenes: scenes, pinkMixers: mixers, pinkActions: actions,
    pinkWalkState: 'idle', pinkShowScene: showScene,
    pinkRootMotionNodes: rootMotionNodes,
  };
  if (skinId) applySkin(group, skinId);
  return group;
}

dailyRewardHelp?.addEventListener("click", () => {
  renderDailyRewardOdds();
  setDailyRewardOddsOpen(true);
});
dailyRewardOddsClose?.addEventListener("click", () => setDailyRewardOddsOpen(false));
dailyRewardOdds?.addEventListener("click", (event) => {
  if (event.target === dailyRewardOdds) setDailyRewardOddsOpen(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !dailyRewardOdds?.classList.contains("hidden")) {
    setDailyRewardOddsOpen(false);
  }
});

// 쇼다운 AI는 짧게 이동·정지를 반복해 걷기 시작(walk-m1s)/정지(walk-m3e)
// GLB 장면 전환이 겹치기 쉽고, 그 틈에 애니메이션이 아직 안 먹은 바인드
// 포즈(T포즈)가 노출된다. buildPinkRigModel을 공유하는 캐릭터(핑크·퍼플·
// 아이보리·샤르트뢰즈)는 이 함수로 걷기 GLB 세트를 결정해 중복 없이
// 동일하게 방어한다. forceLoopOnly는 샤르트뢰즈처럼 플레이어가 직접 조작할
// 때도 항상 loop만 쓰기로 한 캐릭터용이다.
function resolveWalkGlbSet(glbSet, isAiBot, forceLoopOnly = false) {
  if (!forceLoopOnly && !isAiBot) return glbSet;
  return { start: null, loop: glbSet.loop, end: null };
}

const SEASON6_SKIN_FBX = {
  beta6_cyan_aqua_scout: ["cyan", "cyan/skins/aqua-scout"],
  beta6_chartreuse_pufferfish_boy: ["chartreuse", "chartreuse/skins/pufferfish-boy"],
  beta6_orange_citrus_luau_buddy: ["orange", "orange/skins/citrus-luau-buddy"],
  beta6_azure_blue_wave_buddy: ["azure", "azure/skins/blue-wave-buddy"],
  beta7_gold_pharaoh: ["gold", "gold/skins/pharaoh-guardian"],
  beta7_green_mummy: ["green", "green/skins/emerald-mummy"],
  beta7_blue_scarab: ["blue", "blue/skins/scarab-blue"],
  beta7_crystal_ruin_explorer: ["crystal", "crystal/skins/gem-princess"],
  beta8_ivory_skeleton: ["ivory", "ivory/skins/skeleton"],
  beta8_orange_jack_o_lantern: ["orange", "orange/skins/jack-o-lantern"],
  beta8_purple_potion_witch: ["purple", "purple/skins/potion-witch"],
  beta8_lavender_ghost_bride: ["lavender", "lavender/skins/ghost-bride"],
};
const SEASON6_SKIN_MODEL_VERSION = "3";
// Beta 8 offered the Halloween skins as free trials. Main sells them at the regular epic price.
const SEASON8_MAIN_SKIN_TEXT = {
  beta8_ivory_skeleton: { desc: "뼈 장식과 유령빛 의상의 할로윈 아이보리", descEn: "A Halloween Ivory with bone ornaments and a ghostly outfit" },
  beta8_orange_jack_o_lantern: { nameEn: "Jack-o'-Lantern Orange", desc: "호박등과 망토를 두른 할로윈 오렌지", descEn: "A Halloween Orange with a jack-o'-lantern and cape" },
  beta8_purple_potion_witch: { nameEn: "Potion Witch Purple", desc: "초록 물약을 만드는 보라색 마녀", descEn: "A purple witch brewing green potions" },
  beta8_lavender_ghost_bride: { nameEn: "Ghost Bride Lavender", desc: "보라색 향기와 베일을 두른 유령 신부", descEn: "A ghost bride wrapped in violet perfume and a veil" },
};
for (const [skinId, text] of Object.entries(SEASON8_MAIN_SKIN_TEXT)) {
  if (!SKINS[skinId]) continue;
  Object.assign(SKINS[skinId], { cost: 2500, previewOnly: false }, text);
}

function createStickman(color, skinId, normalizeBattleModel = false, isAiBot = false, skipAssetLoading = false) {
  const season6Skin = SEASON6_SKIN_FBX[skinId];
  if (!skipAssetLoading && season6Skin) {
    const [characterId, folder] = season6Skin;
    const source = ensureSeason6SkinFbxLoading(characterId, folder);
    if (source.loop) {
      // 교체 스킨의 m1s/m2l/m3e 원본이 같은 파일이므로 전투에서는 한 장면만
      // 유지하고 아래 절차형 보행을 적용한다. 겹친 모델 세 개가 보이는 것도 막는다.
      const model = buildPinkRigModel(resolveWalkGlbSet(source, isAiBot, true), skinId);
      model.userData.season6SkinId = skinId;
      return model;
    }

    // 로비용 walk-m1s와 전투용 walk-m2l은 별도 캐시다. 쇼다운에 들어간 직후
    // 전투 FBX가 아직 내려오는 동안 아래 기본 캐릭터 분기로 진행하면 선택한
    // 스킨 대신 기본/절차 모델이 전장에 나타난다. 빈 루트를 유지했다가 loop가
    // 준비되는 즉시 refreshLoadedSeason6SkinModels에서 실제 스킨으로 교체한다.
    const pendingModel = new THREE.Group();
    pendingModel.userData = {
      isGlbModel: true,
      awaitingSeason6SkinModel: true,
      season6SkinId: skinId,
      bodyMaterials: [],
      guitar: null,
    };
    return pendingModel;
  }
  if (!skipAssetLoading && color === 0x0000ff) ensureBlueGlbLoading();
  if (!skipAssetLoading && color === 0x0000ff && _blueWalkGlb) {
    const group = new THREE.Group();
    const model = skeletonClone(_blueWalkGlb.scene);
    const rigHelpers = [];
    model.traverse(c => {
      if (c.isMesh && !c.isSkinnedMesh) rigHelpers.push(c);
    });
    for (const helper of rigHelpers) helper.removeFromParent();
    // skeletonClone 직후에는 월드 행렬이 낡아 있어 Box3가 Armature 스케일을
    // 반영하지 못한다. 갱신하지 않으면 배율 계산이 100배까지 어긋난다.
    model.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(model);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const scale = GLB_BATTLE_HEIGHT / Math.max(size.y, 0.001);
    model.scale.setScalar(scale);
    model.position.set(-center.x * scale, -box.min.y * scale + GLB_FEET_Y, -center.z * scale);
    model.rotation.y = Math.PI;
    _applyPinkToon(model);
    model.traverse(c => {
      if (!c.isMesh) return;
      c.frustumCulled = false;
      c.castShadow = true;
      c.receiveShadow = true;
    });
    group.add(model);

    const blueMixer = new THREE.AnimationMixer(model);
    const blueWalkAction = _blueWalkGlb.animations?.length
      ? blueMixer.clipAction(_blueWalkGlb.animations[0])
      : null;
    if (blueWalkAction) {
      blueWalkAction.setLoop(THREE.LoopRepeat, Infinity);
      blueWalkAction.play();
      blueWalkAction.paused = true;
    }

    const blueBoneNames = [
      'CC_Base_Spine01', 'CC_Base_L_Thigh', 'CC_Base_R_Thigh',
      'CC_Base_L_Calf', 'CC_Base_R_Calf',
      'CC_Base_L_Upperarm', 'CC_Base_R_Upperarm',
      'CC_Base_L_Forearm', 'CC_Base_R_Forearm',
    ];
    const blueBones = {};
    const blueBindQuaternions = {};
    for (const name of blueBoneNames) {
      const bone = model.getObjectByName(name);
      if (!bone) continue;
      blueBones[name] = bone;
      blueBindQuaternions[name] = bone.quaternion.clone();
    }
    const bodyMaterials = [];
    model.traverse(c => {
      if (!c.isMesh) return;
      const mats = Array.isArray(c.material) ? c.material : [c.material];
      for (const material of mats) {
        if (material.emissive && !bodyMaterials.includes(material)) bodyMaterials.push(material);
      }
    });
    group.userData = {
      isGlbModel: true, isBlueGlb: true, blueModel: model,
      blueBones, blueBindQuaternions, blueWalkTime: 0,
      blueMixer, blueWalkAction,
      bodyMaterials, guitar: null,
    };
    if (skinId) applySkin(group, skinId);
    return group;
  }

  // 시안 리그를 공유하는 캐릭터들(시안 + 시안에서 리컬러한 green/orange/red/yellow)
  if (!skipAssetLoading && color === CHARACTERS.cyan.color) {
    ensureCyanWalkGlbLoading();
  } else if (!skipAssetLoading && CYAN_RIG_COLOR_TO_CHAR.has(color)) {
    const pendingCharKey = CYAN_RIG_COLOR_TO_CHAR.get(color);
    if (CYAN_RIG_TEMPLATE_CHARACTERS.includes(pendingCharKey)) ensureCyanWalkGlbLoading();
    else ensureCyanRigCharGlbLoading(pendingCharKey);
  }
  const rigGltf = skipAssetLoading ? null : getCyanRigGltf(color);
  if (!skipAssetLoading && rigGltf) {
    const rigCharKey = color === CHARACTERS.cyan.color ? "cyan" : CYAN_RIG_COLOR_TO_CHAR.get(color);
    const group = buildCyanRigModel(rigGltf, rigCharKey);
    if (skinId) applySkin(group, skinId);
    _applyPinkToon(group);
    return group;
  }
  if (!skipAssetLoading && CYAN_RIG_COLOR_TO_CHAR.has(color)) {
    const group = new THREE.Group();
    group.userData = { isGlbModel: true, awaitingRigModel: true };
    return group;
  }

  if (!skipAssetLoading && color === 0xF4CDD3) {
    ensurePinkGlbLoading();
    if (_pinkGlb.loop) return buildPinkRigModel(resolveWalkGlbSet(_pinkGlb, isAiBot), skinId);
  }
  if (!skipAssetLoading && color === 0x800080) {
    ensurePurpleGlbLoading();
    if (_purpleGlb.loop) return buildPinkRigModel(resolveWalkGlbSet(_purpleGlb, isAiBot), skinId);
  }
  if (!skipAssetLoading && color === 0xfffff0 && skinId === "beta2_ivory_shopkeeper") {
    ensureIvoryShopkeeperGlbLoading();
    if (_ivoryShopkeeperGlb.loop) return buildPinkRigModel(resolveWalkGlbSet(_ivoryShopkeeperGlb, isAiBot), skinId);
  }
  if (!skipAssetLoading && color === 0xfffff0) {
    ensureIvoryGlbLoading();
    if (_ivoryGlb.loop) return buildPinkRigModel(resolveWalkGlbSet(_ivoryGlb, isAiBot), skinId);
  }
  if (!skipAssetLoading && color === 0xc1f80a) {
    ensureChartreuseGlbLoading();
    // 샤르트뢰즈는 플레이어가 직접 조작할 때도 항상 loop만 사용하도록 이미
    // 확정되어 있어(커밋 1962daf) forceLoopOnly로 그 동작을 그대로 유지한다.
    if (_chartreuseGlb.loop) return buildPinkRigModel(resolveWalkGlbSet(_chartreuseGlb, isAiBot, true), skinId);
  }
  if (!skipAssetLoading && color === CHARACTERS.mint.color) {
    ensureMintFbxLoading();
    if (_mintFbx.loop) {
      const group = buildPinkRigModel(resolveWalkGlbSet(_mintFbx, isAiBot), skinId);
      group.userData.isMintFbx = true;
      return group;
    }
  }
  if (!skipAssetLoading && color === CHARACTERS.azure?.color) {
    ensureAzureFbxLoading();
    if (_azureFbx.loop) return buildPinkRigModel(resolveWalkGlbSet(_azureFbx, isAiBot), skinId);
  }

  if (!skipAssetLoading && CHARACTERS.salmon && color === CHARACTERS.salmon.color) {
    const data = ensureSalmonModelLoading();
    if (data.loop) return buildPinkRigModel({ start: null, loop: data.loop, end: null }, skinId);
  }
  if (!skipAssetLoading && [CHARACTERS.crystal?.color, CHARACTERS.lavender?.color].includes(color)) {
    const id = color === CHARACTERS.crystal.color ? "crystal" : "lavender";
    const data = ensureSeason7NormalLoading(id);
    if (data.loop) return buildPinkRigModel({start:null,loop:data.loop,end:null},skinId);
  }
  const group = new THREE.Group();
  const material = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.82,
    metalness: 0.03,
    transparent: true,
    depthWrite: true,
  });
  const darkMaterial = material.clone();
  const hsl = {};
  darkMaterial.color.getHSL(hsl);
  darkMaterial.color.offsetHSL(0, 0, hsl.l < 0.25 ? 0.08 : -0.08);

  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.40, 1.0, 8, 14), material);
  body.position.y = 0.1;
  body.castShadow = true;
  group.add(body);

  const neck = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.08, 6, 8), material);
  neck.position.y = 0.9;
  neck.castShadow = true;
  group.add(neck);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.68, 18, 18), material);
  head.position.y = 1.7;
  head.castShadow = true;
  group.add(head);
  group.userData.fallbackHead = head;

  // 얼굴 (캔버스 텍스처 — 캐릭터별 표정)
  const faceCanvas = document.createElement('canvas');
  faceCanvas.width = 512; faceCanvas.height = 512;
  const fctx = faceCanvas.getContext('2d');

  // 공통: 눈 그리기 (흰 공막 + 검정 동공 + 하이라이트)
  const drawEye = (cx, cy, r) => {
    fctx.fillStyle = '#ffffff';
    fctx.beginPath(); fctx.arc(cx, cy, r, 0, Math.PI * 2); fctx.fill();
    fctx.fillStyle = '#111111';
    fctx.beginPath(); fctx.arc(cx, cy + 3, r * 0.65, 0, Math.PI * 2); fctx.fill();
    fctx.fillStyle = '#ffffff';
    fctx.beginPath(); fctx.arc(cx - r * 0.28, cy - r * 0.28, r * 0.22, 0, Math.PI * 2); fctx.fill();
  };

  if (color === 0xffd700) {
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xffd700, emissive: 0x744400, emissiveIntensity: 0.3, metalness: 0.78, roughness: 0.2 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x3b2a12, roughness: 0.7, metalness: 0.15 });
    const hardHat = new THREE.Mesh(new THREE.SphereGeometry(0.73, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2), goldMat);
    hardHat.position.set(0, 2.12, 0);
    group.add(hardHat);
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffc8 }));
    lamp.position.set(0, 2.2, 0.65);
    group.add(lamp);
    const pick = new THREE.Group();
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.9, 8), darkMat);
    handle.rotation.z = -0.55;
    pick.add(handle);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.10, 0.10), goldMat);
    head.rotation.z = 0.25;
    head.position.set(-0.22, 0.36, 0);
    pick.add(head);
    pick.position.set(0.02, -0.42, 0.1);
    rightForeArm.add(pick);
    group.userData.prop = pick;
  }

  if (color === 0xF4CDD3) {
    // Pink — 귀여운 큰 눈 + 볼터치 + 미소
    fctx.strokeStyle = '#c0184a'; fctx.lineWidth = 13; fctx.lineCap = 'round';
    fctx.beginPath(); fctx.moveTo(112, 138); fctx.quadraticCurveTo(155, 116, 198, 136); fctx.stroke();
    fctx.beginPath(); fctx.moveTo(314, 136); fctx.quadraticCurveTo(357, 116, 400, 138); fctx.stroke();
    for (const [ex, ey] of [[155, 195], [357, 195]]) {
      fctx.fillStyle = '#ffffff'; fctx.beginPath(); fctx.ellipse(ex, ey, 75, 70, 0, 0, Math.PI * 2); fctx.fill();
      fctx.fillStyle = '#111111'; fctx.beginPath(); fctx.ellipse(ex, ey + 4, 54, 58, 0, 0, Math.PI * 2); fctx.fill();
      fctx.fillStyle = '#ffffff'; fctx.beginPath(); fctx.arc(ex - 22, ey - 16, 18, 0, Math.PI * 2); fctx.fill();
    }
    fctx.strokeStyle = '#111111'; fctx.lineWidth = 7;
    for (const [[ex, ey], s] of [[[155, 195], -1], [[357, 195], 1]]) {
      for (let i = 0; i < 3; i++) {
        const a = (s < 0 ? -Math.PI * 0.82 : -Math.PI * 0.18) + s * i * 0.18;
        const sx = ex + Math.cos(a) * 73, sy = ey + Math.sin(a) * 68;
        fctx.beginPath(); fctx.moveTo(sx, sy); fctx.lineTo(sx + Math.cos(a - s * 0.35) * 22, sy + Math.sin(a - s * 0.35) * 22); fctx.stroke();
      }
    }
    fctx.fillStyle = 'rgba(215,60,100,0.38)';
    fctx.beginPath(); fctx.ellipse(100, 348, 62, 36, 0, 0, Math.PI * 2); fctx.fill();
    fctx.beginPath(); fctx.ellipse(412, 348, 62, 36, 0, 0, Math.PI * 2); fctx.fill();
    fctx.fillStyle = '#7a1040'; fctx.beginPath(); fctx.arc(256, 378, 58, 0, Math.PI); fctx.closePath(); fctx.fill();
    fctx.fillStyle = '#ff4480'; fctx.beginPath(); fctx.arc(256, 374, 48, 0, Math.PI); fctx.closePath(); fctx.fill();

  } else if (color === 0x800080) {
    // Purple — 우아한 미소
    fctx.strokeStyle = '#5a0878'; fctx.lineWidth = 13; fctx.lineCap = 'round';
    fctx.beginPath(); fctx.moveTo(112, 138); fctx.quadraticCurveTo(155, 116, 198, 136); fctx.stroke();
    fctx.beginPath(); fctx.moveTo(314, 136); fctx.quadraticCurveTo(357, 116, 400, 138); fctx.stroke();
    for (const [ex, ey] of [[155, 195], [357, 195]]) {
      fctx.fillStyle = '#ffffff'; fctx.beginPath(); fctx.ellipse(ex, ey, 75, 70, 0, 0, Math.PI * 2); fctx.fill();
      fctx.fillStyle = '#111111'; fctx.beginPath(); fctx.ellipse(ex, ey + 4, 54, 58, 0, 0, Math.PI * 2); fctx.fill();
      fctx.fillStyle = '#ffffff'; fctx.beginPath(); fctx.arc(ex - 22, ey - 16, 18, 0, Math.PI * 2); fctx.fill();
    }
    fctx.strokeStyle = '#111111'; fctx.lineWidth = 7;
    for (const [[ex, ey], s] of [[[155, 195], -1], [[357, 195], 1]]) {
      for (let i = 0; i < 3; i++) {
        const a = (s < 0 ? -Math.PI * 0.82 : -Math.PI * 0.18) + s * i * 0.18;
        const sx = ex + Math.cos(a) * 73, sy = ey + Math.sin(a) * 68;
        fctx.beginPath(); fctx.moveTo(sx, sy); fctx.lineTo(sx + Math.cos(a - s * 0.35) * 22, sy + Math.sin(a - s * 0.35) * 22); fctx.stroke();
      }
    }
    fctx.fillStyle = 'rgba(130,40,175,0.38)';
    fctx.beginPath(); fctx.ellipse(100, 348, 62, 36, 0, 0, Math.PI * 2); fctx.fill();
    fctx.beginPath(); fctx.ellipse(412, 348, 62, 36, 0, 0, Math.PI * 2); fctx.fill();
    fctx.fillStyle = '#3a0050'; fctx.beginPath(); fctx.arc(256, 378, 58, 0, Math.PI); fctx.closePath(); fctx.fill();
    fctx.fillStyle = '#a030d0'; fctx.beginPath(); fctx.arc(256, 374, 48, 0, Math.PI); fctx.closePath(); fctx.fill();

  } else if (color === 0xff0000) {
    // Red — 분노 (V자 눈썹, 굳은 입)
    fctx.strokeStyle = '#880000'; fctx.lineWidth = 16; fctx.lineCap = 'round';
    fctx.beginPath(); fctx.moveTo(108, 148); fctx.lineTo(198, 172); fctx.stroke();
    fctx.beginPath(); fctx.moveTo(404, 148); fctx.lineTo(314, 172); fctx.stroke();
    drawEye(155, 215, 42); drawEye(357, 215, 42);
    fctx.strokeStyle = '#880000'; fctx.lineWidth = 12; fctx.lineCap = 'round';
    fctx.beginPath(); fctx.moveTo(190, 395); fctx.quadraticCurveTo(256, 368, 322, 395); fctx.stroke();

  } else if (color === 0x00ff00) {
    // Green — 쿨한 스머크 (한쪽 눈썹 높음)
    fctx.strokeStyle = '#005500'; fctx.lineWidth = 12; fctx.lineCap = 'round';
    fctx.beginPath(); fctx.moveTo(112, 148); fctx.quadraticCurveTo(155, 124, 198, 148); fctx.stroke();
    fctx.beginPath(); fctx.moveTo(314, 162); fctx.quadraticCurveTo(357, 152, 400, 162); fctx.stroke();
    drawEye(155, 210, 42); drawEye(357, 210, 42);
    fctx.strokeStyle = '#005500'; fctx.lineWidth = 11;
    fctx.beginPath(); fctx.moveTo(195, 388); fctx.quadraticCurveTo(285, 375, 342, 358); fctx.stroke();

  } else if (color === 0x0000ff) {
    // Blue — 차분 (일자 눈썹, 살짝 미소)
    fctx.strokeStyle = '#000077'; fctx.lineWidth = 12; fctx.lineCap = 'round';
    fctx.beginPath(); fctx.moveTo(113, 158); fctx.lineTo(197, 155); fctx.stroke();
    fctx.beginPath(); fctx.moveTo(315, 155); fctx.lineTo(399, 158); fctx.stroke();
    drawEye(155, 210, 40); drawEye(357, 210, 40);
    fctx.strokeStyle = '#000077'; fctx.lineWidth = 10;
    fctx.beginPath(); fctx.moveTo(200, 388); fctx.quadraticCurveTo(256, 402, 312, 388); fctx.stroke();

  } else if (color === 0xffa500) {
    // Orange — 에너지 넘침 (높은 눈썹, 활짝 웃음)
    fctx.strokeStyle = '#884400'; fctx.lineWidth = 13; fctx.lineCap = 'round';
    fctx.beginPath(); fctx.moveTo(108, 138); fctx.quadraticCurveTo(155, 112, 202, 138); fctx.stroke();
    fctx.beginPath(); fctx.moveTo(310, 138); fctx.quadraticCurveTo(357, 112, 404, 138); fctx.stroke();
    drawEye(155, 208, 46); drawEye(357, 208, 46);
    fctx.fillStyle = '#884400'; fctx.beginPath(); fctx.arc(256, 385, 62, 0, Math.PI); fctx.closePath(); fctx.fill();
    fctx.fillStyle = '#ffcc44'; fctx.beginPath(); fctx.arc(256, 380, 52, 0, Math.PI); fctx.closePath(); fctx.fill();

  } else if (color === 0xffff00) {
    // Yellow — 쾌활 (초승달 눈, 활짝)
    fctx.strokeStyle = '#886600'; fctx.lineWidth = 12; fctx.lineCap = 'round';
    fctx.beginPath(); fctx.moveTo(110, 145); fctx.quadraticCurveTo(155, 122, 200, 145); fctx.stroke();
    fctx.beginPath(); fctx.moveTo(312, 145); fctx.quadraticCurveTo(357, 122, 402, 145); fctx.stroke();
    fctx.strokeStyle = '#111111'; fctx.lineWidth = 20;
    fctx.beginPath(); fctx.arc(155, 222, 44, Math.PI * 1.1, Math.PI * 1.9); fctx.stroke();
    fctx.beginPath(); fctx.arc(357, 222, 44, Math.PI * 1.1, Math.PI * 1.9); fctx.stroke();
    fctx.fillStyle = '#886600'; fctx.beginPath(); fctx.arc(256, 385, 64, 0, Math.PI); fctx.closePath(); fctx.fill();
    fctx.fillStyle = '#ffee44'; fctx.beginPath(); fctx.arc(256, 380, 54, 0, Math.PI); fctx.closePath(); fctx.fill();

  } else if (color === 0x0ff0fe) {
    // Cyan — 신비로움 (반감긴 눈, 옅은 스머크)
    fctx.strokeStyle = '#005566'; fctx.lineWidth = 12; fctx.lineCap = 'round';
    fctx.beginPath(); fctx.moveTo(113, 162); fctx.lineTo(197, 162); fctx.stroke();
    fctx.beginPath(); fctx.moveTo(314, 155); fctx.quadraticCurveTo(357, 138, 400, 155); fctx.stroke();
    // 반감긴 눈 (아래쪽 반원만)
    for (const cx of [155, 357]) {
      fctx.save();
      fctx.beginPath(); fctx.rect(cx - 50, 210, 100, 55); fctx.clip();
      fctx.fillStyle = '#ffffff'; fctx.beginPath(); fctx.arc(cx, 210, 44, 0, Math.PI * 2); fctx.fill();
      fctx.fillStyle = '#111111'; fctx.beginPath(); fctx.arc(cx, 213, 29, 0, Math.PI * 2); fctx.fill();
      fctx.fillStyle = '#ffffff'; fctx.beginPath(); fctx.arc(cx - 12, 202, 9, 0, Math.PI * 2); fctx.fill();
      fctx.restore();
    }
    fctx.strokeStyle = '#005566'; fctx.lineWidth = 10;
    fctx.beginPath(); fctx.moveTo(200, 388); fctx.quadraticCurveTo(290, 376, 345, 362); fctx.stroke();
  }
  const faceTex = new THREE.CanvasTexture(faceCanvas);
  const faceMat = new THREE.MeshBasicMaterial({ map: faceTex, transparent: true, depthWrite: false });
  // 머리 곡면에 밀착되는 구형 캡 (phiStart=0.698, phiLen=1.745, thetaStart=0.524, thetaLen=2.094)
  const faceCapGeo = new THREE.SphereGeometry(0.69, 20, 16, 0.698, 1.745, 0.524, 2.094);
  const faceCap = new THREE.Mesh(faceCapGeo, faceMat);
  faceCap.renderOrder = 1;
  head.add(faceCap);

  const upperArmGeo = new THREE.CapsuleGeometry(0.16, 0.40, 6, 10);
  const foreArmGeo = new THREE.CapsuleGeometry(0.14, 0.36, 6, 10);
  const upperLegGeo = new THREE.CapsuleGeometry(0.19, 0.42, 6, 10);
  const lowerLegGeo = new THREE.CapsuleGeometry(0.17, 0.38, 6, 10);

  const leftShoulder = new THREE.Group();
  leftShoulder.position.set(-0.58, 0.55, 0);
  group.add(leftShoulder);
  const rightShoulder = new THREE.Group();
  rightShoulder.position.set(0.58, 0.55, 0);
  group.add(rightShoulder);

  const leftArm = new THREE.Mesh(upperArmGeo, material);
  leftArm.position.set(-0.60, 0.20, 0);
  leftArm.castShadow = true;
  const leftForeArm = new THREE.Mesh(foreArmGeo, material);
  leftForeArm.position.set(0, -0.42, 0);
  leftForeArm.castShadow = true;
  const leftFist = new THREE.Mesh(new THREE.SphereGeometry(0.20, 12, 12), material);
  leftFist.position.set(0, -0.34, 0.02);
  leftFist.scale.set(1.15, 0.95, 1.1);
  leftFist.castShadow = true;
  leftForeArm.add(leftFist);
  leftArm.add(leftForeArm);
  group.add(leftArm);

  const rightArm = new THREE.Mesh(upperArmGeo, material);
  rightArm.position.set(0.60, 0.20, 0);
  rightArm.castShadow = true;
  const rightForeArm = new THREE.Mesh(foreArmGeo, material);
  rightForeArm.position.set(0, -0.42, 0);
  rightForeArm.castShadow = true;
  const rightFist = new THREE.Mesh(new THREE.SphereGeometry(0.20, 12, 12), material);
  rightFist.position.set(0, -0.34, 0.02);
  rightFist.scale.set(1.15, 0.95, 1.1);
  rightFist.castShadow = true;
  rightForeArm.add(rightFist);
  rightArm.add(rightForeArm);
  group.add(rightArm);

  const leftThigh = new THREE.Group();
  leftThigh.position.set(-0.18, -0.60, 0);
  group.add(leftThigh);
  const rightThigh = new THREE.Group();
  rightThigh.position.set(0.18, -0.60, 0);
  group.add(rightThigh);

  const leftLeg = new THREE.Mesh(upperLegGeo, material);
  leftLeg.position.set(-0.18, -0.90, 0);
  leftLeg.castShadow = true;
  const leftShin = new THREE.Mesh(lowerLegGeo, material);
  leftShin.position.set(0, -0.52, 0);
  leftShin.castShadow = true;
  const leftFoot = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 12), material);
  leftFoot.position.set(0, -0.36, 0.10);
  leftFoot.scale.set(1.1, 0.65, 1.45);
  leftFoot.castShadow = true;
  leftShin.add(leftFoot);
  leftLeg.add(leftShin);
  group.add(leftLeg);

  const rightLeg = new THREE.Mesh(upperLegGeo, material);
  rightLeg.position.set(0.18, -0.90, 0);
  rightLeg.castShadow = true;
  const rightShin = new THREE.Mesh(lowerLegGeo, material);
  rightShin.position.set(0, -0.52, 0);
  rightShin.castShadow = true;
  const rightFoot = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 12), material);
  rightFoot.position.set(0, -0.36, 0.10);
  rightFoot.scale.set(1.1, 0.65, 1.45);
  rightFoot.castShadow = true;
  rightShin.add(rightFoot);
  rightLeg.add(rightShin);
  group.add(rightLeg);

  group.userData = {
    body,
    neck,
    head,
    leftShoulder,
    rightShoulder,
    leftArm,
    rightArm,
    leftForeArm,
    rightForeArm,
    leftThigh,
    rightThigh,
    leftLeg,
    rightLeg,
    leftShin,
    rightShin,
    bodyMaterials: [material, darkMaterial],
    guitar: null,
  };

  if (color === 0xF4CDD3) {
    const guitarGroup = new THREE.Group();
    const gPinkMat = new THREE.MeshStandardMaterial({ color: 0xF4CDD3, roughness: 0.35, metalness: 0.3 });
    const gBlackMat = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.4, metalness: 0.2 });
    const gWhiteMat = new THREE.MeshStandardMaterial({ color: 0xf5f5f5, roughness: 0.5, metalness: 0.1 });
    const gSilverMat = new THREE.MeshStandardMaterial({ color: 0xcccccc, roughness: 0.2, metalness: 0.8 });

    const makeV = (inset) => {
      const s = new THREE.Shape();
      const w = 0.50 - inset, h = 0.42 - inset, top = 0.12 - inset * 0.3, g = 0.05 + inset * 0.15;
      s.moveTo(0, top); s.lineTo(-w, -h); s.lineTo(-(w - 0.12), -(h + 0.04));
      s.lineTo(-g, -g * 1.2); s.lineTo(g, -g * 1.2);
      s.lineTo(w - 0.12, -(h + 0.04)); s.lineTo(w, -h); s.lineTo(0, top);
      return s;
    };
    const extOpt = { depth: 0.09, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.012, bevelSegments: 2 };

    const gTrim = new THREE.Mesh(new THREE.ExtrudeGeometry(makeV(0), extOpt), gPinkMat);
    gTrim.rotation.x = -Math.PI / 2;
    gTrim.position.set(0, 0, -0.045);
    guitarGroup.add(gTrim);

    const gBody = new THREE.Mesh(new THREE.ExtrudeGeometry(makeV(0.03), { depth: 0.092, bevelEnabled: false }), gBlackMat);
    gBody.rotation.x = -Math.PI / 2;
    gBody.position.set(0, 0.003, -0.046);
    guitarGroup.add(gBody);

    const pgShape = new THREE.Shape();
    pgShape.moveTo(0, 0.05); pgShape.lineTo(-0.15, -0.13); pgShape.lineTo(-0.07, -0.16);
    pgShape.lineTo(0.07, -0.16); pgShape.lineTo(0.15, -0.13); pgShape.lineTo(0, 0.05);
    const gPG = new THREE.Mesh(new THREE.ExtrudeGeometry(pgShape, { depth: 0.012, bevelEnabled: false }), gWhiteMat);
    gPG.rotation.x = -Math.PI / 2;
    gPG.position.set(0, 0.048, -0.025);
    guitarGroup.add(gPG);

    const puGeo = new THREE.BoxGeometry(0.11, 0.022, 0.035);
    const pu1 = new THREE.Mesh(puGeo, gBlackMat);
    pu1.position.set(0, 0.058, -0.025);
    guitarGroup.add(pu1);
    const pu2 = new THREE.Mesh(puGeo, gBlackMat);
    pu2.position.set(0, 0.058, 0.025);
    guitarGroup.add(pu2);

    for (let p = 0; p < 2; p++) {
      for (let i = 0; i < 6; i++) {
        const dot = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.01, 6), gSilverMat);
        dot.position.set(-0.025 + i * 0.01, 0.07, (p === 0 ? -0.025 : 0.025));
        guitarGroup.add(dot);
      }
    }

    const knob1 = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.025, 10), gPinkMat);
    knob1.position.set(0.10, 0.06, -0.10);
    guitarGroup.add(knob1);
    const knob2 = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.02, 10), gBlackMat);
    knob2.position.set(0.08, 0.06, -0.14);
    guitarGroup.add(knob2);

    const jack = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.03, 6), gSilverMat);
    jack.rotation.x = Math.PI / 2;
    jack.position.set(0, 0.03, -0.20);
    guitarGroup.add(jack);

    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.02, 0.03), gSilverMat);
    bridge.position.set(0, 0.058, -0.06);
    guitarGroup.add(bridge);

    const gNeck = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.055, 1.0), gBlackMat);
    gNeck.position.set(0, 0.02, 0.65);
    guitarGroup.add(gNeck);
    const gFretboard = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.015, 0.98), new THREE.MeshStandardMaterial({ color: 0x3a1a10, roughness: 0.7 }));
    gFretboard.position.set(0, 0.05, 0.65);
    guitarGroup.add(gFretboard);

    for (let i = 0; i < 18; i++) {
      const fret = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.004, 0.004), gSilverMat);
      fret.position.set(0, 0.058, 0.20 + i * 0.055);
      guitarGroup.add(fret);
    }
    const dots = [2, 4, 6, 8, 11, 14];
    for (const d of dots) {
      const dot = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.005, 6), gWhiteMat);
      dot.position.set(0, 0.06, 0.20 + d * 0.055);
      guitarGroup.add(dot);
    }

    const nut = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.015, 0.015), gWhiteMat);
    nut.position.set(0, 0.055, 0.17);
    guitarGroup.add(nut);

    const hsShape = new THREE.Shape();
    hsShape.moveTo(0, 0.16); hsShape.lineTo(-0.08, 0); hsShape.lineTo(-0.06, -0.04);
    hsShape.lineTo(0.06, -0.04); hsShape.lineTo(0.08, 0); hsShape.lineTo(0, 0.16);
    const hsGeo = new THREE.ExtrudeGeometry(hsShape, { depth: 0.05, bevelEnabled: false });
    const gHead = new THREE.Mesh(hsGeo, gBlackMat);
    gHead.rotation.x = -Math.PI / 2;
    gHead.position.set(0, 0.015, 1.18);
    guitarGroup.add(gHead);
    const gHeadPink = new THREE.Mesh(hsGeo, gPinkMat);
    gHeadPink.rotation.x = -Math.PI / 2;
    gHeadPink.position.set(0, -0.01, 1.18);
    gHeadPink.scale.set(1.06, 1.06, 0.4);
    guitarGroup.add(gHeadPink);

    for (let i = 0; i < 6; i++) {
      const side = i < 3 ? -1 : 1;
      const row = i < 3 ? i : i - 3;
      const peg = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.05, 6), gSilverMat);
      peg.rotation.z = Math.PI / 2;
      peg.position.set(side * 0.065, 0.015, 1.24 + row * 0.05);
      guitarGroup.add(peg);
      const knobP = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.015, 6), gWhiteMat);
      knobP.rotation.z = Math.PI / 2;
      knobP.position.set(side * 0.095, 0.015, 1.24 + row * 0.05);
      guitarGroup.add(knobP);
    }

    for (let i = 0; i < 6; i++) {
      const s = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 1.5, 4), gSilverMat);
      s.rotation.x = Math.PI / 2;
      s.position.set(-0.025 + i * 0.01, 0.06, 0.45);
      guitarGroup.add(s);
    }

    const strapMat = new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.8 });
    const strap = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.015, 1.6), strapMat);
    strap.position.set(0.18, -0.02, 0.3);
    strap.rotation.set(0.25, 0, 0.55);
    guitarGroup.add(strap);

    guitarGroup.position.set(0.10, -0.10, 0.35);
    guitarGroup.rotation.set(0.0, Math.PI * 0.5, -0.5);
    guitarGroup.scale.set(1.15, 1.15, 1.15);
    group.add(guitarGroup);
    group.userData.guitar = guitarGroup;

    // 머리핀 (나비 리본)
    const pinGroup = new THREE.Group();
    const pinMat = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.4, metalness: 0.3 });
    const pinCenterMat = new THREE.MeshStandardMaterial({ color: color, roughness: 0.3, metalness: 0.2 });
    const leftWing = new THREE.Mesh(new THREE.SphereGeometry(0.27, 8, 6), pinMat);
    leftWing.scale.set(1.2, 1.2, 0.4);
    leftWing.position.set(-0.33, 0, 0);
    pinGroup.add(leftWing);
    const rightWing = new THREE.Mesh(new THREE.SphereGeometry(0.27, 8, 6), pinMat);
    rightWing.scale.set(1.2, 1.2, 0.4);
    rightWing.position.set(0.33, 0, 0);
    pinGroup.add(rightWing);
    const knot = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 8), pinCenterMat);
    pinGroup.add(knot);
    pinGroup.position.set(-0.35, 2.32, 0.1);
    pinGroup.rotation.z = Math.PI / 4;
    group.add(pinGroup);
    group.userData.hairPin = pinGroup;
  }

  if (color === 0x800080) {
    // 퍼플 머리핀 (나비 리본)
    const purplePinGroup = new THREE.Group();
    const purplePinMat = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.4, metalness: 0.3 });
    const purplePinCenterMat = new THREE.MeshStandardMaterial({ color: color, roughness: 0.3, metalness: 0.2 });
    const pLeftWing = new THREE.Mesh(new THREE.SphereGeometry(0.27, 8, 6), purplePinMat);
    pLeftWing.scale.set(1.2, 1.2, 0.4);
    pLeftWing.position.set(-0.33, 0, 0);
    purplePinGroup.add(pLeftWing);
    const pRightWing = new THREE.Mesh(new THREE.SphereGeometry(0.27, 8, 6), purplePinMat);
    pRightWing.scale.set(1.2, 1.2, 0.4);
    pRightWing.position.set(0.33, 0, 0);
    purplePinGroup.add(pRightWing);
    const pKnot = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 8), purplePinCenterMat);
    purplePinGroup.add(pKnot);
    purplePinGroup.position.set(-0.35, 2.32, 0.1);
    purplePinGroup.rotation.z = Math.PI / 4;
    group.add(purplePinGroup);
    group.userData.hairPin = purplePinGroup;

    // 독침 (syringe)
    const syringeGroup = new THREE.Group();
    const sClearMat = new THREE.MeshStandardMaterial({ color: 0xdde0ff, roughness: 0.1, metalness: 0.1, transparent: true, opacity: 0.72 });
    const sFluidMat = new THREE.MeshStandardMaterial({ color: 0x9b30ff, roughness: 0.2, transparent: true, opacity: 0.85, emissive: 0x4400aa, emissiveIntensity: 0.45 });
    const sMetalMat = new THREE.MeshStandardMaterial({ color: 0xbbbbbb, roughness: 0.15, metalness: 0.9 });
    const sBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.55, 10), sClearMat);
    syringeGroup.add(sBarrel);
    const sFluid = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.28, 10), sFluidMat);
    sFluid.position.y = -0.06;
    syringeGroup.add(sFluid);
    const sNeedle = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.002, 0.18, 8), sMetalMat);
    sNeedle.position.y = -0.365;
    syringeGroup.add(sNeedle);
    const sPlunger = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.06, 10), sMetalMat);
    sPlunger.position.y = 0.305;
    syringeGroup.add(sPlunger);
    const sHandle = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.025, 0.025), sMetalMat);
    sHandle.position.y = 0.345;
    syringeGroup.add(sHandle);
    const sRing = new THREE.Mesh(new THREE.CylinderGeometry(0.070, 0.070, 0.018, 12), sMetalMat);
    sRing.position.y = 0.26;
    syringeGroup.add(sRing);
    syringeGroup.position.set(0.02, -0.42, 0.10);
    syringeGroup.rotation.set(-0.15, 0, 0.08);
    rightForeArm.add(syringeGroup);
    group.userData.prop = syringeGroup;
  }

  // Green - 부메랑
  if (color === 0x00ff00) {
    const bGroup = new THREE.Group();
    const bMat = new THREE.MeshStandardMaterial({ color: 0x8B4513, roughness: 0.6, metalness: 0.05 });
    const bHighMat = new THREE.MeshStandardMaterial({ color: 0xb05a1a, roughness: 0.4, metalness: 0.1 });
    const ba1 = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.055, 0.52), bMat);
    ba1.position.set(0, 0, 0.18);
    bGroup.add(ba1);
    const ba2 = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.055, 0.52), bMat);
    ba2.rotation.y = Math.PI * 0.58;
    ba2.position.set(-0.15, 0, 0.10);
    bGroup.add(ba2);
    const bCenter = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 5), bHighMat);
    bGroup.add(bCenter);
    bGroup.position.set(0.02, -0.40, 0.10);
    bGroup.rotation.set(-0.5, 0.25, 0.55);
    rightForeArm.add(bGroup);
    group.userData.prop = bGroup;
  }

  // Orange - 오렌지 과일
  if (color === 0xffa500) {
    const oGroup = new THREE.Group();
    const oFruitMat = new THREE.MeshStandardMaterial({ color: 0xff8c00, roughness: 0.45, metalness: 0.0 });
    const oLeafMat = new THREE.MeshStandardMaterial({ color: 0x228B22, roughness: 0.7 });
    const oFruit = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10), oFruitMat);
    oGroup.add(oFruit);
    const oLeaf = new THREE.Mesh(new THREE.SphereGeometry(0.09, 6, 4), oLeafMat);
    oLeaf.scale.set(1.5, 0.5, 0.8);
    oLeaf.position.set(0.04, 0.20, 0);
    oGroup.add(oLeaf);
    const oStem = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.10, 5), oLeafMat);
    oStem.position.set(0, 0.24, 0);
    oGroup.add(oStem);
    oGroup.position.set(0.02, -0.42, 0.08);
    rightForeArm.add(oGroup);
    group.userData.prop = oGroup;
  }

  // Yellow - 저격총 (sniper rifle)
  if (color === 0xffff00) {
    const rGroup = new THREE.Group();
    const rYellowMat = new THREE.MeshStandardMaterial({ color: 0xffff00, roughness: 0.4, metalness: 0.2 });
    const rDarkMat = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.5, metalness: 0.5 });
    const rSilverMat = new THREE.MeshStandardMaterial({ color: 0xaaaaaa, roughness: 0.2, metalness: 0.8 });
    const rStock = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.10, 0.48), rYellowMat);
    rStock.position.z = -0.24;
    rGroup.add(rStock);
    const rRecv = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.13, 0.28), rDarkMat);
    rRecv.position.z = 0.10;
    rGroup.add(rRecv);
    const rBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.92, 8), rSilverMat);
    rBarrel.rotation.x = Math.PI / 2;
    rBarrel.position.z = 0.70;
    rGroup.add(rBarrel);
    const rScope = new THREE.Mesh(new THREE.CylinderGeometry(0.030, 0.030, 0.36, 8), rDarkMat);
    rScope.rotation.x = Math.PI / 2;
    rScope.position.set(0, 0.10, 0.10);
    rGroup.add(rScope);
    const rGrip = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.20, 0.08), rYellowMat);
    rGrip.position.set(0, -0.14, 0.06);
    rGrip.rotation.x = 0.3;
    rGroup.add(rGrip);
    rGroup.position.set(0.08, 0.18, 0.50);
    rGroup.rotation.set(-0.05, 0, 0.04);
    group.add(rGroup);
    group.userData.prop = rGroup;
  }

  // Cyan - SF 레이건
  if (color === 0x0ff0fe) {
    const rgGroup = new THREE.Group();
    const rgBodyMat = new THREE.MeshStandardMaterial({ color: 0x1a2a3a, roughness: 0.4, metalness: 0.6 });
    const rgCyanMat = new THREE.MeshStandardMaterial({ color: 0x0ff0fe, roughness: 0.2, metalness: 0.5 });
    const rgGlowMat = new THREE.MeshStandardMaterial({ color: 0x00ffff, emissive: 0x00aaff, emissiveIntensity: 1.2, roughness: 0.1 });
    const rgBody = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.13, 0.30), rgBodyMat);
    rgGroup.add(rgBody);
    const rgBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.042, 0.22, 8), rgCyanMat);
    rgBarrel.rotation.x = Math.PI / 2;
    rgBarrel.position.z = 0.26;
    rgGroup.add(rgBarrel);
    const rgMuzzle = new THREE.Mesh(new THREE.CircleGeometry(0.042, 10), rgGlowMat);
    rgMuzzle.position.z = 0.375;
    rgGroup.add(rgMuzzle);
    const rgCell = new THREE.Mesh(new THREE.SphereGeometry(0.052, 8, 8), rgGlowMat);
    rgCell.scale.set(1, 0.7, 1);
    rgCell.position.set(0, 0.06, 0.02);
    rgGroup.add(rgCell);
    const rgGrip = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.18, 0.08), rgBodyMat);
    rgGrip.position.set(0, -0.15, -0.04);
    rgGroup.add(rgGrip);
    const rgFin = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.04, 0.16), rgCyanMat);
    rgFin.position.set(0, -0.06, 0.04);
    rgGroup.add(rgFin);
    rgGroup.position.set(0.02, -0.42, 0.15);
    rgGroup.rotation.set(0.1, 0, 0);
    rightForeArm.add(rgGroup);
    group.userData.prop = rgGroup;
  }

  // 크림슨과 골드는 아직 절차형 모델을 사용하므로 GLB 캐릭터와 동일한
  // 전투 높이로 외형만 정규화한다. 바깥 그룹은 스케일하지 않아 이후 붙는
  // 체력바·이름표의 크기와 전투 판정에는 영향을 주지 않는다.
  let resultGroup = group;
  if (normalizeBattleModel && (color === 0xa00000 || color === 0xffd700)) {
    group.updateMatrixWorld(true);
    const modelBox = new THREE.Box3().setFromObject(group);
    const modelSize = modelBox.getSize(new THREE.Vector3());
    const modelCenter = modelBox.getCenter(new THREE.Vector3());
    const modelScale = GLB_BATTLE_HEIGHT / Math.max(modelSize.y, 0.001);
    group.scale.setScalar(modelScale);
    group.position.set(
      -modelCenter.x * modelScale,
      -modelBox.min.y * modelScale + GLB_FEET_Y,
      -modelCenter.z * modelScale,
    );
    resultGroup = new THREE.Group();
    resultGroup.userData = group.userData;
    resultGroup.add(group);
  }

  if (skinId) applySkin(resultGroup, skinId);
  _applyPinkToon(resultGroup);

  return resultGroup;
}

function createNameLabel(name, hexColor) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  ctx.font = "bold 24px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.strokeStyle = "rgba(0,0,0,0.85)";
  ctx.lineWidth = 4;
  const r = (hexColor >> 16) & 0xff;
  const g = (hexColor >> 8) & 0xff;
  const b = hexColor & 0xff;
  ctx.fillStyle = `rgb(${r},${g},${b})`;
  ctx.strokeText(name, 128, 32);
  ctx.fillText(name, 128, 32);
  const texture = new THREE.CanvasTexture(canvas);
  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: texture, transparent: true, depthTest: false }),
  );
  sprite.scale.set(2.5, 0.625, 1);
  sprite.position.set(0, 3.6, 0);
  return sprite;
}

// ── Lobby 3D character preview ──
const previewCanvas = document.getElementById("char-preview-canvas");
const lobbyPreviewCanvas = document.getElementById("lobby-preview-canvas");
const lobbyPreviewWrap = document.getElementById("lobby-preview-wrap");
const characterPreviewWrap = document.getElementById("char-preview-wrap");
const previewRenderer = new THREE.WebGLRenderer({ canvas: previewCanvas, antialias: true, alpha: true, powerPreference: "high-performance" });
const lobbyPreviewRenderer = new THREE.WebGLRenderer({ canvas: lobbyPreviewCanvas, antialias: true, alpha: true, powerPreference: "high-performance" });
previewRenderer.setPixelRatio(UI_PIXEL_RATIO);
previewRenderer.setSize(480, 480);
 lobbyPreviewRenderer.setPixelRatio(UI_PIXEL_RATIO);
 lobbyPreviewRenderer.setSize(480, 480);
previewRenderer.outputColorSpace = THREE.SRGBColorSpace;
lobbyPreviewRenderer.outputColorSpace = THREE.SRGBColorSpace;

const previewScene = new THREE.Scene();
const previewCamera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
previewCamera.position.set(0, 0.8, 12.0);
previewCamera.lookAt(0, 0.2, 0);
previewScene.add(new THREE.AmbientLight(0xffffff, 0.7));
const previewDirLight = new THREE.DirectionalLight(0xfff4e0, 1.2);
previewDirLight.position.set(3, 6, 4);
previewScene.add(previewDirLight);
const previewRimLight = new THREE.DirectionalLight(0xffe0c0, 0.4);
previewRimLight.position.set(-3, 2, -3);
previewScene.add(previewRimLight);

let previewModel, previewChar, previewCharType;
let pendingCharacter = null;
let previewTime = 0;
let previewIsGlb = false;

const _glbLoader = new GLTFLoader(modelLoading.manager);
const _fbxLoader = new FBXLoader(modelLoading.manager);
// Pink: start/loop/end 3개 GLB (root motion 트랙 제거 후 사용)
function _stripRootMotion(gltf) {
  for (const clip of (gltf.animations ?? [])) {
    clip.tracks = clip.tracks.filter(t => !/^RootMotion\.position/.test(t.name));
  }
  return gltf;
}

function _stripBlueHipMotion(gltf) {
  for (const clip of (gltf.animations ?? [])) {
    clip.tracks = clip.tracks.filter(track => track.name !== 'CC_Base_Hip.position');
  }
  return gltf;
}
let _pinkToonGrad = null;
function _getPinkToonGrad() {
  if (_pinkToonGrad) return _pinkToonGrad;
  const canvas = document.createElement('canvas');
  canvas.width = 3; canvas.height = 1;
  const ctx = canvas.getContext('2d');
  // 모든 카툰 캐릭터가 이 그라디언트 하나를 공유하므로, 여기서 밝기를 올리면
  // 텍스처와 무관하게 전 캐릭터가 균일하게 밝아진다 (기존 대비 어두운/중간
  // 음영 구간을 10% 밝게. 하이라이트는 이미 최대값이라 변화 없음).
  ctx.fillStyle = 'rgb(55,55,55)';    ctx.fillRect(0, 0, 1, 1);
  ctx.fillStyle = 'rgb(171,171,171)'; ctx.fillRect(1, 0, 1, 1);
  ctx.fillStyle = 'rgb(255,255,255)'; ctx.fillRect(2, 0, 1, 1);
  const tex = new THREE.CanvasTexture(canvas);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  return (_pinkToonGrad = tex);
}

function _applyPinkToon(scene) {
  const grad = _getPinkToonGrad();
  const materialMap = new Map();
  const meshes = [];
  scene.traverse(c => { if (c.isMesh && !c.userData.characterToonOutline) meshes.push(c); });
  for (const c of meshes) {
    if (c.userData.characterToonRendered) continue;
    const mats = Array.isArray(c.material) ? c.material : [c.material];
    const toonMats = mats.map((m) => {
      if (m.isMeshBasicMaterial || m.isMeshToonMaterial) return m;
      if (materialMap.has(m)) return materialMap.get(m);
      const toon = new THREE.MeshToonMaterial({
        map: m.map ?? null,
        color: m.color?.clone() ?? new THREE.Color(1, 1, 1),
        gradientMap: grad,
        transparent: m.transparent ?? false,
        opacity: m.opacity ?? 1,
        alphaTest: m.alphaTest ?? 0,
        side: m.side,
        depthWrite: m.depthWrite,
        depthTest: m.depthTest,
      });
      if (m.emissive && toon.emissive) {
        toon.emissive.copy(m.emissive);
        toon.emissiveIntensity = m.emissiveIntensity ?? 1;
      }
      materialMap.set(m, toon);
      return toon;
    });
    c.material = toonMats.length === 1 ? toonMats[0] : toonMats;
    c.userData.characterToonRendered = true;
    if (c.isSkinnedMesh) {
      const ol = new THREE.SkinnedMesh(
        c.geometry,
        new THREE.MeshBasicMaterial({ color: 0x111111, side: THREE.BackSide })
      );
      ol.bind(c.skeleton, c.bindMatrix);
      ol.scale.setScalar(1.12);
      ol.frustumCulled = false;
      ol.userData.characterToonOutline = true;
      c.parent.add(ol);
    }
  }
  if (scene.userData.bodyMaterials) {
    scene.userData.bodyMaterials = [...new Set(
      scene.userData.bodyMaterials.map((material) => materialMap.get(material) ?? material),
    )];
  }
}

let _bluePreviewGlb = null;
let _blueWalkGlb = null;
let _cyanWalkGlb = null;
let _cyanPreviewGlb = null;
const _pinkGlb = { start: null, loop: null, end: null };
const _purpleGlb = { start: null, loop: null, end: null };
const _ivoryGlb = { start: null, loop: null, end: null };
const _chartreuseGlb = { start: null, loop: null, end: null };
const _mintFbx = { start: null, loop: null, end: null };
const _azureFbx = { start: null, loop: null, end: null };
const _season6SkinFbx = new Map();
const _ivoryShopkeeperGlb = { start: null, loop: null, end: null };
let _ivoryPreviewGlb = null;

function refreshLoadedPurpleModels() {
  if (!_purpleGlb.loop || typeof state === "undefined" || !state?.players) return;
  for (const fighter of state.players) {
    if (fighter.characterType !== "purple" || !fighter.mesh || fighter.mesh.userData.isGlbModel) continue;
    const oldMesh = fighter.mesh;
    const replacement = createStickman(CHARACTERS.purple.color, fighter.skinId, false, !fighter.isPlayer);
    if (!replacement.userData.isGlbModel) continue;
    replacement.position.copy(oldMesh.position);
    replacement.rotation.copy(oldMesh.rotation);
    if (fighter.healthBar) replacement.add(fighter.healthBar);
    if (fighter.nameLabel) replacement.add(fighter.nameLabel);
    scene.remove(oldMesh);
    scene.add(replacement);
    fighter.mesh = replacement;
    fighter.flashMaterial = replacement.userData.bodyMaterials?.[0] ?? null;
    fighter.bodyMaterials = replacement.userData.bodyMaterials;
  }
}

function refreshLoadedIvoryModels() {
  // GLB callback can fire before the game state is initialized.  Avoid touching
  // the TDZ-bound state variable in that case; the next model refresh will retry.
  if (!_ivoryGlb.loop || typeof state === "undefined" || !state?.players) return;
  for (const fighter of state.players) {
    if (fighter.characterType !== "ivory" || !fighter.mesh || fighter.mesh.userData.isGlbModel) continue;
    const oldMesh = fighter.mesh;
    const replacement = createStickman(CHARACTERS.ivory.color, fighter.skinId, false, !fighter.isPlayer);
    if (!replacement.userData.isGlbModel) continue;
    replacement.position.copy(oldMesh.position);
    replacement.rotation.copy(oldMesh.rotation);
    if (fighter.healthBar) replacement.add(fighter.healthBar);
    if (fighter.nameLabel) replacement.add(fighter.nameLabel);
    scene.remove(oldMesh);
    scene.add(replacement);
    fighter.mesh = replacement;
    fighter.flashMaterial = replacement.userData.bodyMaterials?.[0] ?? null;
    fighter.bodyMaterials = replacement.userData.bodyMaterials;
  }
}

function refreshLoadedChartreuseModels() {
  if (!_chartreuseGlb.loop || typeof state === "undefined" || !state?.players) return;
  for (const fighter of state.players) {
    if (fighter.characterType !== "chartreuse" || !fighter.mesh || fighter.mesh.userData.isGlbModel) continue;
    const oldMesh = fighter.mesh;
    const replacement = createStickman(CHARACTERS.chartreuse.color, fighter.skinId, false, !fighter.isPlayer);
    if (!replacement.userData.isGlbModel) continue;
    replacement.position.copy(oldMesh.position);
    replacement.rotation.copy(oldMesh.rotation);
    if (fighter.healthBar) replacement.add(fighter.healthBar);
    if (fighter.nameLabel) replacement.add(fighter.nameLabel);
    scene.remove(oldMesh);
    scene.add(replacement);
    fighter.mesh = replacement;
    fighter.flashMaterial = replacement.userData.bodyMaterials?.[0] ?? null;
    fighter.bodyMaterials = replacement.userData.bodyMaterials;
  }
}

function refreshLoadedMintModels() {
  if (!_mintFbx.loop || typeof state === "undefined" || !state?.players) return;
  for (const fighter of state.players) {
    if (fighter.characterType !== "mint" || !fighter.mesh || fighter.mesh.userData.isGlbModel) continue;
    const oldMesh = fighter.mesh;
    const replacement = createStickman(CHARACTERS.mint.color, fighter.skinId, false, !fighter.isPlayer);
    if (!replacement.userData.isGlbModel) continue;
    replacement.position.copy(oldMesh.position);
    replacement.rotation.copy(oldMesh.rotation);
    if (fighter.healthBar) replacement.add(fighter.healthBar);
    if (fighter.nameLabel) replacement.add(fighter.nameLabel);
    scene.remove(oldMesh);
    scene.add(replacement);
    fighter.mesh = replacement;
    fighter.flashMaterial = replacement.userData.bodyMaterials?.[0] ?? null;
    fighter.bodyMaterials = replacement.userData.bodyMaterials;
  }
}
// 모든 캐릭터 GLB는 페이지 로드 시 한꺼번에 받지 않고, 실제로 그 캐릭터가
// 선택/미리보기/스폰될 때 처음 한 번만 지연 로딩한다 — 초기 로드 용량과
// 네트워크 동시 요청 경합을 줄여서, 방금 고른 캐릭터의 다운로드가 다른
// 캐릭터들 뒤에 밀리지 않게 한다.
let _blueGlbRequested = false;
function ensureBlueGlbLoading() {
  if (_blueGlbRequested) return;
  _blueGlbRequested = true;
  _glbLoader.load('./assets/3d/blue/blue_walk.glb', g => { _blueWalkGlb = _stripBlueHipMotion(g); });
}
let _bluePreviewGlbRequested = false;
function ensureBluePreviewGlbLoading() {
  if (_bluePreviewGlbRequested) return;
  _bluePreviewGlbRequested = true;
  _glbLoader.load('./assets/3d/blue/blue_preview.glb', g => {
    _bluePreviewGlb = g;
    if (previewCharType === 'blue') {
      previewChar = null;
      setPreviewCharacter('blue');
    }
    if (frontModelCharType === 'blue') setupFrontModel('blue');
  });
}

let _cyanWalkGlbRequested = false;
function ensureCyanWalkGlbLoading() {
  if (_cyanWalkGlbRequested) return;
  _cyanWalkGlbRequested = true;
  _glbLoader.load('./assets/3d/cyan/walk-m2l.glb', g => {
    _cyanWalkGlb = _stripRootMotion(g);
    // The shared rig contains an authored scale track that is useful for the
    // source animation preview but shrinks Crimson/Gold during gameplay.
    for (const clip of (_cyanWalkGlb.animations ?? [])) {
      clip.tracks = clip.tracks.filter((track) => !/\.scale$/.test(track.name));
    }
    refreshLoadedCyanTemplateModels();
    for (const charKey of CYAN_RIG_TEMPLATE_CHARACTERS) {
      if (previewCharType === charKey) {
        previewChar = null;
        setPreviewCharacter(charKey);
      }
      if (frontModelCharType === charKey) setupFrontModel(charKey);
    }
  });
}
let _cyanPreviewGlbRequested = false;
// 로비 프리뷰 전용 시안 모델 (애니메이션 없는 원본 포즈)
function ensureCyanPreviewGlbLoading() {
  if (_cyanPreviewGlbRequested) return;
  _cyanPreviewGlbRequested = true;
  _glbLoader.load('./assets/3d/cyan/cyan_preview.glb', g => {
    _cyanPreviewGlb = g;
    if (previewCharType === 'cyan' || CYAN_RIG_TEMPLATE_CHARACTERS.includes(previewCharType)) {
      const charKey = previewCharType;
      previewChar = null;
      setPreviewCharacter(charKey);
    }
    if (frontModelCharType === 'cyan') setupFrontModel('cyan');
  });
}
// 시안 리그를 리컬러해서 만든 캐릭터들 — 리그와 걷기 클립이 시안과 동일하다
const CYAN_RIG_CHARACTERS = ["green", "orange", "red", "yellow"];
const CYAN_RIG_TEMPLATE_CHARACTERS = ["crimson", "gold"];
const _cyanRigGlb = {};
const CYAN_RIG_COLOR_TO_CHAR = new Map(
  [...CYAN_RIG_CHARACTERS, ...CYAN_RIG_TEMPLATE_CHARACTERS]
    .map((charKey) => [CHARACTERS[charKey].color, charKey]),
);
const _cyanRigGlbRequested = {};
function ensureCyanRigCharGlbLoading(charKey) {
  if (_cyanRigGlbRequested[charKey]) return;
  _cyanRigGlbRequested[charKey] = true;
  _glbLoader.load(`./assets/3d/${charKey}/walk-m2l.glb`, g => {
    _cyanRigGlb[charKey] = _stripRootMotion(g);
    if (previewCharType === charKey) {
      previewChar = null;
      setPreviewCharacter(charKey);
    }
    if (frontModelCharType === charKey) setupFrontModel(charKey);
  });
}

let _pinkGlbRequested = false;
function ensurePinkGlbLoading() {
  if (_pinkGlbRequested) return;
  _pinkGlbRequested = true;
  _glbLoader.load('./assets/3d/pink/walk-m1s.glb', g => { _pinkGlb.start = _stripRootMotion(g); });
  _glbLoader.load('./assets/3d/pink/walk-m2l.glb', g => {
    _pinkGlb.loop = _stripRootMotion(g);
  });
  _glbLoader.load('./assets/3d/pink/walk-m3e.glb', g => { _pinkGlb.end   = _stripRootMotion(g); });
}

// 핑크 리그를 리컬러해서 만든 퍼플 (walk-m1s/m2l/m3e 3단계 애니메이션 구조를 그대로 재사용)
let _purpleGlbRequested = false;
function ensurePurpleGlbLoading() {
  if (_purpleGlbRequested) return;
  _purpleGlbRequested = true;
  _glbLoader.load('./assets/3d/purple/walk-m1s.glb', g => { _purpleGlb.start = _stripRootMotion(g); });
  _glbLoader.load('./assets/3d/purple/walk-m2l.glb', g => {
    _purpleGlb.loop = _stripRootMotion(g);
    refreshLoadedPurpleModels();
    refreshLoadedPreviewCharacter("purple");
    if (frontModelCharType === "purple") setupFrontModel("purple");
  });
  _glbLoader.load('./assets/3d/purple/walk-m3e.glb', g => { _purpleGlb.end   = _stripRootMotion(g); });
}

// Ivory base model — the beta test uses the same three-phase animation rig.
let _ivoryGlbRequested = false;
function ensureIvoryGlbLoading() {
  if (_ivoryGlbRequested) return;
  _ivoryGlbRequested = true;
  _glbLoader.load('./assets/3d/ivory/walk-m1s.glb', g => { _ivoryGlb.start = _stripRootMotion(g); });
  _glbLoader.load('./assets/3d/ivory/walk-m2l.glb', g => { _ivoryGlb.loop = _stripRootMotion(g); refreshLoadedIvoryModels(); refreshLoadedPreviewCharacter("ivory"); });
  _glbLoader.load('./assets/3d/ivory/walk-m3e.glb', g => { _ivoryGlb.end = _stripRootMotion(g); });
}
let _chartreuseGlbRequested = false;
function ensureChartreuseGlbLoading() {
  if (_chartreuseGlbRequested) return;
  _chartreuseGlbRequested = true;
  _glbLoader.load('./assets/3d/chartreuse/walk-m1s.glb', g => { _chartreuseGlb.start = _stripRootMotion(g); });
  _glbLoader.load('./assets/3d/chartreuse/walk-m2l.glb', g => {
    _chartreuseGlb.loop = _stripRootMotion(g);
    refreshLoadedChartreuseModels();
    refreshLoadedPreviewCharacter("chartreuse");
    if (frontModelCharType === "chartreuse") setupFrontModel("chartreuse");
  });
  _glbLoader.load('./assets/3d/chartreuse/walk-m3e.glb', g => { _chartreuseGlb.end = _stripRootMotion(g); });
}
function prepareMintFbx(asset) {
  // 실제 민트 FBX는 Z-up이다. r165 FBXLoader의 결과도 Z-up이므로
  // 크기를 측정하기 전에 Y-up으로 변환한다. 외부 씬의 방향/애니메이션
  // 초기화가 이 보정을 덮어쓰지 않도록 원본을 별도 그룹 안에 둔다.
  asset.rotation.x = -Math.PI / 2;
  asset.rotation.z = 0;
  for (const clip of (asset.animations ?? [])) {
    // 모델 전체를 움직이는 최상위 노드의 위치·회전 트랙은 게임의 이동 및
    // 방향 회전과 중복된다. 팔다리/몸통 본 애니메이션만 유지한다.
    clip.tracks = clip.tracks.filter((track) => !/^(?:RL_BoneRoot|RootNodeL|output_unwrapped|walk[_-]m(?:1s|2l|3e))\./i.test(track.name));
  }
  const scene = new THREE.Group();
  scene.name = "MintYUp";
  scene.add(asset);
  scene.updateMatrixWorld(true);
  return { scene, animations: asset.animations ?? [] };
}

let _mintFbxRequested = false;
function ensureMintFbxLoading() {
  if (_mintFbxRequested) return;
  _mintFbxRequested = true;
  _fbxLoader.load('./assets/3d/mint/normal/walk-m1s.fbx', asset => { _mintFbx.start = prepareMintFbx(asset); });
  _fbxLoader.load('./assets/3d/mint/normal/walk-m2l.fbx', asset => {
    _mintFbx.loop = prepareMintFbx(asset);
    refreshLoadedMintModels();
    refreshLoadedPreviewCharacter("mint");
    if (frontModelCharType === "mint") setupFrontModel("mint");
  });
  _fbxLoader.load('./assets/3d/mint/normal/walk-m3e.fbx', asset => { _mintFbx.end = prepareMintFbx(asset); });
}

function prepareSeason6SkinFbx(asset) {
  // 시즌 6 스킨 FBX는 FBXLoader가 이미 Y-up으로 변환한다. 민트처럼 다시
  // X축을 -90도 회전하면 모델이 눕기 때문에 루트 모션만 제거한다.
  asset.rotation.set(0, 0, 0);
  // 원본 파일에는 재질 확인용으로 쓰인 200x200 크기의 Icosphere가 함께
  // 저장되어 있다. 캐릭터 모델이 아니므로 장면과 크기 계산에서 제외한다.
  const previewSpheres = [];
  asset.traverse((part) => {
    if (part.isMesh && /^Icosphere(?:\.\d+)?$/i.test(part.name)) previewSpheres.push(part);
  });
  for (const sphere of previewSpheres) sphere.removeFromParent();
  for (const clip of (asset.animations ?? [])) {
    clip.tracks = clip.tracks.filter((track) => !/^(?:RL_BoneRoot|RootNodeL|output_unwrapped|target_character|walk[_-]m(?:1s|2l|3e))\.(?:position|quaternion|scale)$/i.test(track.name));
  }
  asset.updateMatrixWorld(true);
  return { scene: asset, animations: (asset.animations ?? []).map(crystalWalkInPlace) };
}

function refreshLoadedSeason6SkinModels(characterId) {
  refreshLoadedPreviewCharacter(characterId);
  if (frontModelCharType === characterId) setupFrontModel(characterId);
  if (typeof state === "undefined" || !state?.players) return;
  for (const fighter of state.players) {
    const skinSource = SEASON6_SKIN_FBX[fighter.skinId];
    if (fighter.characterType !== characterId || skinSource?.[0] !== characterId || !fighter.mesh) continue;
    if (fighter.mesh.userData.season6SkinId === fighter.skinId
      && !fighter.mesh.userData.awaitingSeason6SkinModel) continue;
    const oldMesh = fighter.mesh;
    const replacement = createStickman(CHARACTERS[characterId].color, fighter.skinId, false, !fighter.isPlayer);
    if (!replacement.userData.isGlbModel || replacement.userData.awaitingSeason6SkinModel) continue;
    replacement.position.copy(oldMesh.position); replacement.rotation.copy(oldMesh.rotation);
    replacement.visible = oldMesh.visible;
    if (fighter.healthBar) replacement.add(fighter.healthBar);
    if (fighter.nameLabel) replacement.add(fighter.nameLabel);
    if (fighter.teamMarker) replacement.add(fighter.teamMarker);
    scene.remove(oldMesh); scene.add(replacement); fighter.mesh = replacement;
    fighter.flashMaterial = replacement.userData.bodyMaterials?.[0] ?? null;
    fighter.bodyMaterials = replacement.userData.bodyMaterials;
  }
}

function ensureSeason6SkinFbxLoading(characterId, folder) {
  const cacheKey = `${characterId}:${folder}`;
  let entry = _season6SkinFbx.get(cacheKey);
  if (entry) return entry;
  entry = { start: null, loop: null, end: null, requested: true };
  _season6SkinFbx.set(cacheKey, entry);
  // 모델 교체 스킨은 폴더마다 walk-m1s.fbx 하나만 있고, 그 안에 정지·걷기
  // 클립이 함께 있다. 전투와 로비가 같은 파일을 쓴다.
  _fbxLoader.load(`./assets/3d/${folder}/walk-m1s.fbx?v=${SEASON6_SKIN_MODEL_VERSION}`, (asset) => {
    entry.loop = prepareSeason6SkinFbx(asset); refreshLoadedSeason6SkinModels(characterId);
  });
  return entry;
}

let _azureFbxRequested = false;
function ensureAzureFbxLoading() {
  if (_azureFbxRequested) return;
  _azureFbxRequested = true;
  _fbxLoader.load('./assets/3d/azure/normal/walk-m1s.fbx', (asset) => { _azureFbx.start = prepareMintFbx(asset); });
  _fbxLoader.load('./assets/3d/azure/normal/walk-m2l.fbx', (asset) => {
    _azureFbx.loop = prepareMintFbx(asset); refreshLoadedPreviewCharacter("azure");
    if (frontModelCharType === "azure") setupFrontModel("azure");
  });
  _fbxLoader.load('./assets/3d/azure/normal/walk-m3e.fbx', (asset) => { _azureFbx.end = prepareMintFbx(asset); });
}

// 로비는 걷기 시작 FBX 한 개만 사용한다. 전투용 3단계 로더와 캐시를
// 분리해 로비 진입 시 대형 FBX 세 개를 한꺼번에 받지 않도록 한다.
const _lobbyStartFbx = new Map();
function ensureLobbyStartFbx(characterId, skinId) {
  const season6Skin = SEASON6_SKIN_FBX[skinId];
  const folder = season6Skin?.[1] ?? (["azure","crystal","lavender"].includes(characterId) ? `${characterId}/normal` : null);
  if (!folder) return null;
  const key = `${characterId}:${skinId ?? "base"}`;
  let entry = _lobbyStartFbx.get(key);
  if (entry) return entry;
  entry = { model: null };
  _lobbyStartFbx.set(key, entry);
  _fbxLoader.load(`./assets/3d/${folder}/${characterId === "crystal" && !season6Skin ? "crystal-walk" : "walk-m1s"}.fbx?v=${SEASON6_SKIN_MODEL_VERSION}`, (asset) => {
    entry.model = season6Skin || ["crystal","lavender"].includes(characterId) ? prepareSeason6SkinFbx(asset) : prepareMintFbx(asset);
    refreshLoadedPreviewCharacter(characterId);
  });
  return entry;
}

function createLobbyStartFbxModel(characterId, skinId) {
  const entry = ensureLobbyStartFbx(characterId, skinId);
  if (!entry?.model) return null;
  // 루트의 100배 스케일 트랙은 prepareSeason6SkinFbx에서 제거한다.
  // 네 시즌 6 스킨 모두 바인드(T) 포즈 대신 walk-m1s의 첫 자세를 쓴다.
  const model = buildPinkRigModel({ start: null, loop: entry.model, end: null }, skinId);
  model.userData.isLobbyStartFbx = true;
  return model;
}

let _ivoryPreviewGlbRequested = false;
function ensureIvoryPreviewGlbLoading() {
  if (_ivoryPreviewGlbRequested) return;
  _ivoryPreviewGlbRequested = true;
  _glbLoader.load('./assets/3d/ivory/ivory_preview.glb', g => { _ivoryPreviewGlb = g; refreshLoadedPreviewCharacter("ivory"); });
}

// 아이보리 점원 스킨 3종(약 17MB)은 초기 로드 때 항상 받지 않고, 실제로 그
// 스킨이 필요해질 때(createStickman에서 처음 요청될 때)만 내려받는다.
let _ivoryShopkeeperGlbRequested = false;
function ensureIvoryShopkeeperGlbLoading() {
  if (_ivoryShopkeeperGlbRequested) return;
  _ivoryShopkeeperGlbRequested = true;
  _glbLoader.load('./assets/3d/ivory/skin-shopkeeper/walk-m1s.glb', g => { _ivoryShopkeeperGlb.start = _stripRootMotion(g); });
  _glbLoader.load('./assets/3d/ivory/skin-shopkeeper/walk-m2l.glb', g => {
    _ivoryShopkeeperGlb.loop = _stripRootMotion(g);
    refreshLoadedIvoryModels();
    refreshLoadedPreviewCharacter("ivory");
  });
  _glbLoader.load('./assets/3d/ivory/skin-shopkeeper/walk-m3e.glb', g => { _ivoryShopkeeperGlb.end = _stripRootMotion(g); });
}

// Register preloads during bootstrap, before releasing the initial loading gate.
// The shopkeeper skin remains on demand.
function preloadCharacterModels() {
  ensureBlueGlbLoading();
  ensureBluePreviewGlbLoading();
  ensureCyanWalkGlbLoading();
  ensureCyanPreviewGlbLoading();
  for (const charKey of CYAN_RIG_CHARACTERS) ensureCyanRigCharGlbLoading(charKey);
  ensurePinkGlbLoading();
  ensurePurpleGlbLoading();
  ensureIvoryGlbLoading();
  ensureIvoryPreviewGlbLoading();
  ensureChartreuseGlbLoading();
}

function createBluePreviewModel() {
  if (!_bluePreviewGlb) return null;
  const model = _bluePreviewGlb.scene.clone(true);
  model.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(model);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  const scale = 4.0 / Math.max(size.y, 0.001);
  model.scale.setScalar(scale);
  model.position.set(-center.x * scale, -center.y * scale, -center.z * scale);
  model.rotation.y = Math.PI;
  _applyPinkToon(model);
  model.traverse(c => {
    if (!c.isMesh) return;
    c.frustumCulled = false;
    c.castShadow = true;
  });
  model.userData.isBluePreview = true;
  return model;
}

function createCyanPreviewModel(skinId = null) {
  if (!_cyanPreviewGlb) return null;
  // Cyan's champion preview always shows its signature crown.
  skinId ||= "alpha_champion_cyan";
  const model = _cyanPreviewGlb.scene.clone(true);
  model.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(model);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  const scale = 4.0 / Math.max(size.y, 0.001);
  model.scale.setScalar(scale);
  model.position.set(-center.x * scale, -center.y * scale, -center.z * scale);
  _applyPinkToon(model);
  model.traverse(c => {
    if (!c.isMesh) return;
    c.frustumCulled = false;
    c.castShadow = true;
  });
  model.userData.isCyanPreview = true;
  model.userData.cyanModel = model;
  if (skinId) {
    model.updateMatrixWorld(true);
    const bodyBox = new THREE.Box3().setFromObject(model);
    applySkin(model, skinId);
    let crown = model.userData.crown;
    if (!crown) {
      crown = createHighPolyCrown(getCrownVariant("alpha_champion_cyan"));
      model.add(crown);
      model.userData.crown = crown;
    }
    if (crown) {
      model.updateMatrixWorld(true);
      const headPoint = new THREE.Vector3(0, bodyBox.max.y - 1, 0);
      model.worldToLocal(headPoint);
      crown.position.copy(headPoint);
      crown.visible = true;
    }
  }
  return model;
}

// 크림슨/골드는 시안 리그를 그대로 쓰지만 걷기 GLB(_cyanWalkGlb)의 기본 포즈가
// 지저분해서(시안도 같은 이유로 별도 cyan_preview.glb를 씀) 시안 프리뷰 모델을
// 캐릭터 색으로 리컬러해 재사용한다.
function createCyanTemplatePreviewModel(charKey, skinId) {
  if (!_cyanPreviewGlb) return null;
  const model = _cyanPreviewGlb.scene.clone(true);
  applyCyanTemplateLook(model, charKey);
  model.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(model);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  const scale = 4.0 / Math.max(size.y, 0.001);
  model.scale.setScalar(scale);
  model.position.set(-center.x * scale, -center.y * scale, -center.z * scale);
  _applyPinkToon(model);
  model.traverse(c => {
    if (!c.isMesh) return;
    c.frustumCulled = false;
    c.castShadow = true;
  });
  model.userData.isCyanPreview = true;
  model.userData.cyanModel = model;
  // 시안 리그를 공유하는 크림슨/골드도 스킨(리컬러·소품)을 로비 프리뷰에서
  // 보여줘야 하는데, 이 프리뷰 전용 모델은 배틀용 createStickman과 분리돼
  // 있어서 applySkin을 안 태우면 장착한 스킨이 프리뷰에 반영되지 않는다.
  if (skinId) applySkin(model, skinId);
  // 이 프리뷰 전용 GLB(cyan_preview.glb)엔 배틀용 리그의 헤드본이 없어서
  // getHeadwearModel이 못 찾고, createGoldRushAccessory는 배틀 스케일
  // 기준 고정 오프셋(예: y=2.3)으로 떨어지는데 이 프리뷰 모델은 스케일이
  // 달라 소품이 머리에서 한참 떨어져 붕 뜬다. applySkin 호출 전에 계산해둔
  // 원본(스케일 적용 전) 바운딩 박스의 머리 꼭대기로 다시 앉혀준다.
  const accessory = model.userData.skinAccessory;
  if (accessory) {
    const headwear = accessory.userData.headwearPart ?? accessory;
    // Preview models have no head bone, so place the crown directly above the body.
    const headPoint = new THREE.Vector3(0, box.max.y - 0.18, 0);
    model.worldToLocal(headPoint);
    headwear.position.copy(headPoint);
  }
  return model;
}

// Pink 앞모습 프리뷰
const pinkFrontCanvas = document.getElementById("pink-front-canvas");
const pinkFrontRenderer = new THREE.WebGLRenderer({ canvas: pinkFrontCanvas, antialias: true, alpha: true, powerPreference: "high-performance" });
pinkFrontRenderer.setPixelRatio(UI_PIXEL_RATIO);
pinkFrontRenderer.outputColorSpace = THREE.SRGBColorSpace;
const pinkFrontScene = new THREE.Scene();
const pinkFrontCamera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
pinkFrontCamera.position.set(0, 0.8, 12.0);
pinkFrontCamera.lookAt(0, 0.2, 0);
pinkFrontScene.add(new THREE.AmbientLight(0xffffff, 0.8));
const _pfl = new THREE.DirectionalLight(0xfff0f0, 1.2);
_pfl.position.set(2, 5, 4);
pinkFrontScene.add(_pfl);
const _pfl2 = new THREE.DirectionalLight(0xc0d8ff, 0.3);
_pfl2.position.set(-2, 1, -2);
pinkFrontScene.add(_pfl2);

let pinkFrontModel = null, pinkFrontTime = 0, pinkFrontActive = false;
let frontModelCharType = null;

function setupFrontModel(charType) {
  if (pinkFrontModel) { pinkFrontScene.remove(pinkFrontModel); pinkFrontModel = null; }
  frontModelCharType = charType;
  if (charType === "blue") ensureBluePreviewGlbLoading();
  else if (charType === "cyan" || CYAN_RIG_TEMPLATE_CHARACTERS.includes(charType)) ensureCyanPreviewGlbLoading();

  const _applyCamera = () => {
    const w = pinkFrontCanvas.clientWidth || 200;
    const h = Math.round(w * 1.2);
    pinkFrontRenderer.setSize(w, h);
    pinkFrontCamera.aspect = w / h;
    pinkFrontCamera.position.set(0, 0.8, 12.0);
    pinkFrontCamera.lookAt(0, 0.2, 0);
    pinkFrontCamera.updateProjectionMatrix();
  };

  if (charType === 'pink') {
    const setup = (gltf) => {
      if (frontModelCharType !== 'pink') return;
      const s = skeletonClone(gltf.scene);
      s.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(s);
      const sz = box.getSize(new THREE.Vector3());
      const sc = 1.8 / sz.y;
      const ctr = box.getCenter(new THREE.Vector3());
      s.scale.setScalar(sc);
      s.position.set(-ctr.x * sc, -ctr.y * sc - 1.8, -ctr.z * sc);
      _applyPinkToon(s);
      s.traverse(c => { if (c.isMesh) c.frustumCulled = false; });
      if (gltf.animations?.length) {
        const mx = new THREE.AnimationMixer(s);
        const a = mx.clipAction(gltf.animations[0]);
        a.play(); a.paused = true;
        mx.update(0.3);
      }
      pinkFrontModel = fitModelForPreview(s);
      _applyCamera();
      pinkFrontScene.add(pinkFrontModel);
    };
    if (_pinkGlb.loop) setup(_pinkGlb.loop);
    else _glbLoader.load('./assets/3d/pink/walk-m2l.glb', setup);
  } else if (charType === 'blue' && _bluePreviewGlb) {
    pinkFrontModel = fitModelForPreview(createBluePreviewModel());
    _applyCamera();
    pinkFrontScene.add(pinkFrontModel);
  } else if (charType === 'cyan' && _cyanPreviewGlb) {
    const acc = loadAccount();
    const skinId = acc?.selectedSkins?.cyan
      || (acc?.ownedSkins?.includes("alpha_champion_cyan") ? "alpha_champion_cyan" : null)
      || (acc?.ownedSkins?.includes("crown_cyan") ? "crown_cyan" : null);
    pinkFrontModel = fitModelForPreview(createCyanPreviewModel(skinId));
    _applyCamera();
    pinkFrontScene.add(pinkFrontModel);
  } else {
    const charDef = CHARACTERS[charType];
    if (!charDef) return;
    const acc = loadAccount();
    const skinId = acc?.selectedSkins?.[charType] || null;
    const m = createStickman(charDef.color, skinId);
    m.position.y = 0;
    fitModelForPreview(m);
    pinkFrontModel = m;
    _applyCamera();
    pinkFrontScene.add(pinkFrontModel);
  }
}

function renderPinkFront(dt) {
  if (!pinkFrontActive || !pinkFrontModel) return;
  pinkFrontTime += dt;
  const t = pinkFrontTime;
  pinkFrontModel.rotation.y = t * 0.6;
  pinkFrontRenderer.render(pinkFrontScene, pinkFrontCamera);
}

// 로비 프리뷰는 전투 배율과 무관하게 전부 같은 키로 맞춘다.
// 스틱맨(절차생성) 크기가 기준이다.
const PREVIEW_HEIGHT = 4.23;
const PREVIEW_FEET_Y = -1.85;

function fitModelForPreview(model) {
  if (!model) return model;
  // Skin accessories (crowns/horns) must not change the body reference height.
  // Otherwise equipping a skin makes the whole character appear smaller.
  const skinParts = [model.userData?.skinAccessory, model.userData?.crown].filter(Boolean);
  const skinVisibility = skinParts.map((part) => part.visible);
  skinParts.forEach((part) => { part.visible = false; });
  model.updateMatrixWorld(true);
  const size = new THREE.Box3().setFromObject(model).getSize(new THREE.Vector3());
  skinParts.forEach((part, index) => { part.visible = skinVisibility[index]; });
  if (size.y < 0.001) return model;
  const targetHeight = model.userData.isCyanTemplatePreview ? PREVIEW_HEIGHT * 2.1 : PREVIEW_HEIGHT;
  model.scale.multiplyScalar(targetHeight / size.y);
  model.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(model);
  const center = box.getCenter(new THREE.Vector3());
  model.position.x -= center.x;
  model.position.z -= center.z;
  model.position.y -= box.min.y - PREVIEW_FEET_Y;
  return model;
}

function setPreviewCharacter(charType) {
  const acc = loadAccount();
  const skinId = acc?.selectedSkins?.[charType]
    || (charType === "cyan" && acc?.ownedSkins?.includes("alpha_champion_cyan") ? "alpha_champion_cyan" : null)
    || (charType === "cyan" && acc?.ownedSkins?.includes("crown_cyan") ? "crown_cyan" : null);
  const key = charType + (skinId || "");
  if (previewChar === key && previewModel) return;
  if (previewModel) previewScene.remove(previewModel);
  lobbyPreviewWrap?.classList.add("preview-pending");
  characterPreviewWrap?.classList.add("preview-pending");
  previewChar = key;
  previewCharType = charType;
  const charDef = CHARACTERS[charType];
  if (!charDef) return;
  const usesLobbyStartFbx = ["azure","crystal","lavender"].includes(charType) || Boolean(SEASON6_SKIN_FBX[skinId]);
  const salmonSource = charType === "salmon" ? ensureSalmonModelLoading().loop : null;
  const lobbyStartFbx = usesLobbyStartFbx ? createLobbyStartFbxModel(charType, skinId) : salmonSource ? buildPinkRigModel({ start: null, loop: salmonSource, end: null }, skinId) : null;
  if (charType === "blue") ensureBluePreviewGlbLoading();
  else if (charType === "cyan" || CYAN_RIG_TEMPLATE_CHARACTERS.includes(charType)) ensureCyanPreviewGlbLoading();
  else if (charType === "ivory") ensureIvoryPreviewGlbLoading();

  if (lobbyStartFbx) {
    previewIsGlb = true;
    previewModel = fitModelForPreview(lobbyStartFbx);
    previewScene.add(previewModel);
    lobbyPreviewWrap?.classList.remove("preview-pending");
    characterPreviewWrap?.classList.remove("preview-pending");
  } else if (charType === "pink" || charType === "purple" || charType === "chartreuse") {
    previewIsGlb = true;
    const previewGlbSet = charType === "pink" ? _pinkGlb : charType === "purple" ? _purpleGlb : _chartreuseGlb;
    const previewGlbPath = `./assets/3d/${charType}/walk-m2l.glb`;
    const setupPinkPreview = (gltf) => {
      if (previewCharType !== charType) return;
      if (previewModel) previewScene.remove(previewModel);
      const m = skeletonClone(gltf.scene);
      m.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(m);
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());
      const scale = 1.8 / size.y;
      m.scale.setScalar(scale);
      m.position.set(-center.x * scale, -center.y * scale - 1.8, -center.z * scale);
      _applyPinkToon(m);
      m.traverse(c => { if (c.isMesh) c.frustumCulled = false; });
      m.userData = {};
      previewModel = fitModelForPreview(m);
      previewScene.add(previewModel);
      lobbyPreviewWrap?.classList.remove("preview-pending");
      characterPreviewWrap?.classList.remove("preview-pending");
    };
    if (previewGlbSet.loop) {
      setupPinkPreview(previewGlbSet.loop);
    } else {
      _glbLoader.load(previewGlbPath, setupPinkPreview);
    }
  } else if (charType === "blue" && _bluePreviewGlb) {
    previewIsGlb = true;
    previewModel = fitModelForPreview(createBluePreviewModel());
    previewScene.add(previewModel);
    lobbyPreviewWrap?.classList.remove("preview-pending");
    characterPreviewWrap?.classList.remove("preview-pending");
  } else if (charType === "cyan" && _cyanPreviewGlb) {
    previewIsGlb = true;
    previewModel = fitModelForPreview(createCyanPreviewModel(skinId));
    previewScene.add(previewModel);
    lobbyPreviewWrap?.classList.remove("preview-pending");
    characterPreviewWrap?.classList.remove("preview-pending");
  } else if (CYAN_RIG_TEMPLATE_CHARACTERS.includes(charType) && _cyanPreviewGlb) {
    previewIsGlb = true;
    previewModel = fitModelForPreview(createCyanTemplatePreviewModel(charType, skinId));
    previewScene.add(previewModel);
    lobbyPreviewWrap?.classList.remove("preview-pending");
    characterPreviewWrap?.classList.remove("preview-pending");
  } else if (charType === "ivory" && _ivoryPreviewGlb && characterPanel?.classList.contains("hidden")) {
    previewIsGlb = true;
    const model = skeletonClone(_ivoryPreviewGlb.scene);
    _applyPinkToon(model);
    model.traverse((part) => {
      if (!part.isMesh || !part.material) return;
      const materials = Array.isArray(part.material) ? part.material : [part.material];
      materials.forEach((material) => {
        if (!material.color) return;
        const r = material.color.r;
        const g = material.color.g;
        const b = material.color.b;
        const brightness = (r + g + b) / 3;
        const neutral = Math.max(r, g, b) - Math.min(r, g, b) < 0.12;
        // 밝은 본체·모자만 아이보리로 보정하고, 눈·입 같은 어두운 재질은 보존한다.
        if (neutral && brightness > 0.28) material.color.setHex(0xfffff0);
      });
    });
    model.traverse((part) => { if (part.isMesh) part.frustumCulled = false; });
    model.userData.isGlbModel = true;
    model.userData.isIvoryPreview = true;
    previewModel = fitModelForPreview(model);
    previewScene.add(previewModel);
    lobbyPreviewWrap?.classList.remove("preview-pending");
    characterPreviewWrap?.classList.remove("preview-pending");
  } else {
    // 로비용 시작 FBX를 기다리는 동안에는 추가 FBX 요청을 만들지 않는다.
    previewModel = createStickman(charDef.color, usesLobbyStartFbx ? null : skinId, false, false, usesLobbyStartFbx);
    previewIsGlb = Boolean(previewModel.userData.isGlbModel);
    previewModel.position.y = 0;
    fitModelForPreview(previewModel);
    previewScene.add(previewModel);
    lobbyPreviewWrap?.classList.remove("preview-pending");
    characterPreviewWrap?.classList.remove("preview-pending");
  }
}

function refreshLoadedPreviewCharacter(charType) {
  if (typeof previewCharType === "undefined" || previewCharType !== charType) return;
  if (previewModel?.userData?.isGlbModel) return;
  if (previewModel) previewScene.remove(previewModel);
  previewModel = null;
  previewChar = null;
  setPreviewCharacter(charType);
}

function renderPreview(dt) {
  if (!previewModel || (previewCanvas.offsetParent === null && lobbyPreviewCanvas.offsetParent === null)) return;
  previewTime += dt;
  const charDef = CHARACTERS[previewCharType];
  if (!charDef) return;

  previewModel.rotation.y = previewTime * 0.6;

  // GLB 모델은 로비 프리뷰에서 회전만 하고 걷기 애니메이션은 재생하지 않는다.
  // (레드/그린/오렌지/옐로우/크림슨/골드가 쓰는 시안 리그도 블루·시안·핑크처럼
  // 정지 포즈로 보여야 하는데, 예전에 시안 전용으로만 있던 애니메이션 강제
  // 재생 코드를 그대로 재사용하면서 걷는 도중 프레임에서 멈춘 것처럼 보였다)
  if (previewIsGlb) {
    updateHeadAttachedSkin(previewModel);
    if (previewCanvas.offsetParent !== null) previewRenderer.render(previewScene, previewCamera);
    if (lobbyPreviewCanvas.offsetParent !== null) lobbyPreviewRenderer.render(previewScene, previewCamera);
    return;
  }

  const parts = previewModel.userData;

  const w = charDef.walk;
  const cycle = Math.sin(previewTime * w.cycleSpeed * 0.4);
  let leftArmX = cycle * w.armAmp * 0.5;
  let rightArmX = -cycle * w.armAmp * 0.5;
  let leftArmZ = -w.armRestZ;
  let rightArmZ = w.armRestZ;
  let headX = 0;

  let leftElbowX = 0;
  let rightElbowX = 0;
  if (previewCharType === "red") {
    leftArmX += -0.7 + Math.sin(previewTime * 1.8) * 0.03;
    rightArmX += -0.7 + Math.sin(previewTime * 1.8 + 1.5) * 0.03;
    leftArmZ = -0.05; rightArmZ = 0.05; headX = -0.04;
    leftElbowX = -0.6 + Math.sin(previewTime * 1.8) * 0.05;
    rightElbowX = -0.6 + Math.sin(previewTime * 1.8 + 1.5) * 0.05;
  } else if (previewCharType === "pink") {
    leftArmX = -0.55; leftArmZ = -0.20;
    rightArmX = -0.25 + Math.sin(previewTime * 2.5) * 0.04; rightArmZ = 0.10;
    headX = -0.06;
    leftElbowX = -0.7;
    rightElbowX = -0.4 + Math.sin(previewTime * 2.5) * 0.06;
  } else if (previewCharType === "green") {
    rightArmX = -1.05 + Math.sin(previewTime * 1.5) * 0.04; rightArmZ = 0.22;
    rightElbowX = 0.25;
    leftArmX = -0.15; leftArmZ = -0.08;
    headX = -0.05;
  } else if (previewCharType === "blue") {
    leftArmX = -0.80; leftArmZ = 0.32;
    rightArmX = -0.80; rightArmZ = -0.32;
    leftElbowX = -0.55; rightElbowX = -0.55;
    headX = -0.10 + Math.sin(previewTime * 0.7) * 0.02;
  } else if (previewCharType === "orange") {
    rightArmX = -0.15 + Math.sin(previewTime * 1.2) * 0.02; rightArmZ = 0.50;
    rightElbowX = 0.85;
    leftArmX = -0.10; headX = -0.04;
  } else if (previewCharType === "yellow") {
    leftArmX = -1.10; leftArmZ = -0.10;
    rightArmX = -0.95; rightArmZ = 0.10;
    leftElbowX = -0.22; rightElbowX = -0.30;
    headX = -0.18;
  } else if (previewCharType === "cyan") {
    rightArmX = -0.65 + Math.sin(previewTime * 0.9) * 0.02; rightArmZ = 0.12;
    rightElbowX = -0.10;
    leftArmX = -0.15; leftArmZ = -0.08; headX = -0.06;
  } else if (previewCharType === "purple") {
    rightArmX = -0.90; rightArmZ = 0.18;
    rightElbowX = -0.75;
    leftArmX = -0.20;
    headX = -0.04 + Math.sin(previewTime * 1.3) * 0.02;
  }

  parts.leftArm.rotation.x = leftArmX;
  parts.rightArm.rotation.x = rightArmX;
  parts.leftArm.rotation.z = leftArmZ;
  parts.rightArm.rotation.z = rightArmZ;
  parts.leftForeArm.rotation.x = leftElbowX;
  parts.rightForeArm.rotation.x = rightElbowX;
  const leftLegX = -cycle * w.legAmp * 0.4;
  const rightLegX = cycle * w.legAmp * 0.4;
  parts.leftLeg.rotation.x = leftLegX;
  parts.rightLeg.rotation.x = rightLegX;
  parts.leftShin.rotation.x = Math.max(0, leftLegX * 0.5);
  parts.rightShin.rotation.x = Math.max(0, rightLegX * 0.5);
  parts.leftShoulder.rotation.x = leftArmX * 0.35;
  parts.rightShoulder.rotation.x = rightArmX * 0.35;
  parts.leftThigh.rotation.x = -cycle * w.legAmp * 0.18;
  parts.rightThigh.rotation.x = cycle * w.legAmp * 0.18;
  parts.body.rotation.z = Math.sin(previewTime * 1.2) * 0.02;
  parts.head.rotation.x = headX;

  if (previewCanvas.offsetParent !== null) previewRenderer.render(previewScene, previewCamera);
  if (lobbyPreviewCanvas.offsetParent !== null) lobbyPreviewRenderer.render(previewScene, previewCamera);
}

// 체력바 위에 얹는 숫자 라벨 — 값이 바뀔 때만 캔버스를 다시 그려서 매 프레임 갱신 비용을 피한다
function createHealthNumberLabel() {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 32;
  const ctx = canvas.getContext("2d");
  const texture = new THREE.CanvasTexture(canvas);
  texture.minFilter = THREE.LinearFilter;
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(1.2, 0.3),
    new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false, depthTest: false }),
  );
  // 체력바 안쪽 중앙에 겹쳐서 표시한다
  mesh.position.set(0, 0, 0.003);
  mesh.renderOrder = 32;
  mesh.userData.canvas = canvas;
  mesh.userData.ctx = ctx;
  mesh.userData.texture = texture;
  mesh.userData.lastText = "";
  return mesh;
}

function updateHealthNumberLabel(label, health, maxHealth) {
  if (!label) return;
  const text = `${Math.max(0, Math.ceil(health))}/${Math.round(maxHealth)}`;
  if (label.userData.lastText === text) return;
  label.userData.lastText = text;
  const { ctx, canvas, texture } = label.userData;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.font = "bold 22px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.lineWidth = 4;
  ctx.strokeStyle = "rgba(0, 0, 0, 0.75)";
  ctx.fillStyle = "#ffffff";
  ctx.strokeText(text, canvas.width / 2, canvas.height / 2);
  ctx.fillText(text, canvas.width / 2, canvas.height / 2);
  texture.needsUpdate = true;
}

function createHealthBarMesh() {
  const group = new THREE.Group();
  const bg = new THREE.Mesh(
    new THREE.PlaneGeometry(1.35, 0.32),
    new THREE.MeshBasicMaterial({ color: 0x2d1a11, transparent: true, opacity: 0.88 }),
  );
  const fill = new THREE.Mesh(
    new THREE.PlaneGeometry(1.31, 0.26),
    new THREE.MeshBasicMaterial({ color: 0xff8455 }),
  );
  fill.position.z = 0.001;
  const label = createHealthNumberLabel();
  group.add(bg);
  group.add(fill);
  group.add(label);
  group.userData.fill = fill;
  group.userData.label = label;
  return group;
}

function makeFighter(options) {
  const charDef = CHARACTERS[options.characterType ?? "red"];
  const isMeleeBot = !options.isPlayer && ["red", "crimson"].includes(options.characterType ?? "red");
  // 근접 AI가 전투 시작 프레임에 바로 펀치로 처치하지 않도록 대응 시간을 보장한다.
  const openingAttackDelay = isMeleeBot ? 1.4 : 0;
  let levelMult = 1;
  let skinId = null;
  const acc = loadAccount();
  if (options.isPlayer) {
    if (acc) {
      levelMult = getLevelMultiplier(getCharLevel(acc, options.characterType ?? "red"));
      skinId = acc.selectedSkins?.[options.characterType ?? "red"] || null;
    }
  }
  const effectiveMaxHealth = Math.round(charDef.maxHealth * levelMult);
  const fighter = {
    id: options.id,
    name: options.name,
    characterType: options.characterType ?? "red",
    isPlayer: options.isPlayer,
    skinId,
    levelMult,
    health: effectiveMaxHealth,
    maxHealth: effectiveMaxHealth,
    maxAmmo: charDef.maxAmmo ?? maxAmmo,
    ammo: charDef.maxAmmo ?? maxAmmo,
    reloadTimer: 0,
    nextAttackAt: (state.gameTime ?? 0) + openingAttackDelay,
    attackSequenceEndsAt: 0,
    spread: 0,
    spreadRecovery: 0,
    recoilKick: 0,
    pitchKick: 0,
    yaw: options.yaw ?? 0,
    radius: 1.05,
    dead: false,
    zoneDamageTick: 0,
    botDecisionAt: 0,
    botAimTargetId: null,
    botAimReadyAt: 0,
    botMoveTarget: new THREE.Vector3(options.position.x, 0, options.position.z),
    botStrafeDir: Math.random() > 0.5 ? 1 : -1,
    botDifficulty: 1,
    botHoldUntil: 0,
    attackSwing: 0,
    attackAnimTime: -1,
    lastCombatTime: -999,
    nextRegenAt: 0,
    damageDealt: 0,
    respawnAt: 0,
    revealedUntil: 0,
    team: null,
    axeLevel: 0,
    isChopping: false,
    chopTimer: 0,
    chopDamageDealt: 0,
    bestAxeLevel: 0,
    cwKills: 0,
    attackIndex: 0,
    poisonUntil: 0,
    mintIce: 0,
    mintFrozenUntil: 0,
    mintUltimateCharge: 0,
    azureUltimateCharge: 0,
    yellowUltimateCharge: 0,
    blueUltimateCharge: 0,
    blueDash: null,
    poisonSourceId: -1,
    poisonNextTick: 0,
    cyanUltimateCharge: 0,
    redUltimateCharge: 0,
    greenUltimateCharge: 0,
    ivoryUltimateCharge: 0,
    crimsonUltimateCharge: 0,
    goldUltimateCharge: 0,
    pinkUltimateCharge: 0,
    chartreuseUltimateCharge: 0,
    chartreuseFocusedUntil: 0,
    redGuardUntil: 0,
    redGuardMesh: null,
    revivePendingUntil: 0,
    reviveAt: 0,
    reviveHealthRatio: 0.4,
    goldAttackCharges: new Map(),
    ivoryZones: [],
    galeKnockbackRemaining: 0,
    galeKnockbackX: 0,
    galeKnockbackZ: 0,
    galeKnockbackSpeed: 0,
  };

  fighter.mesh = createStickman(charDef.color, skinId, true, !fighter.isPlayer);
  fighter.mesh.position.set(options.position.x, 1.85, options.position.z);
  fighter.mesh.rotation.y = fighter.yaw;
  if (fighter.mesh.userData.guitar) fighter.mesh.userData.guitar.visible = false;
  scene.add(fighter.mesh);

  fighter.shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.95, 16),
    new THREE.MeshBasicMaterial({ color: 0x20140f, transparent: true, opacity: 0.22 }),
  );
  fighter.shadow.rotation.x = -Math.PI / 2;
  fighter.shadow.position.set(options.position.x, 0.04, options.position.z);
  scene.add(fighter.shadow);

  fighter.healthBar = createHealthBarMesh();
  fighter.healthBar.position.set(0, 3.05, 0);
  fighter.mesh.add(fighter.healthBar);

  fighter.flashMaterial = fighter.mesh.userData.body?.material ?? fighter.mesh.userData.bodyMaterials?.[0] ?? null;
  fighter.bodyMaterials = fighter.mesh.userData.bodyMaterials;
  const charDef2 = CHARACTERS[options.characterType ?? "red"];
  fighter.nameLabel = createNameLabel(options.name, charDef2.color);
  fighter.mesh.add(fighter.nameLabel);
  fighter.teamMarker = null;
  return fighter;
}

function addTeamMarker(fighter, team) {
  const blueTeam = team === "a" || team === "blue";
  const color = blueTeam ? 0x4488ff : 0xff4444;
  const marker = new THREE.Mesh(
    new THREE.CircleGeometry(0.28, 12),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.9, depthWrite: false }),
  );
  marker.rotation.x = -Math.PI / 2;
  marker.position.set(0, 3.6, 0);
  fighter.mesh.add(marker);
  fighter.teamMarker = marker;

  const nameColor = blueTeam ? "#4488ff" : "#ff4444";
  fighter.teamNameColor = nameColor;
}

function areSameTeam(first, second) {
  return Boolean(
    first && second
    && (state.chopWoodMode || state.soccerMode || state.gemGrabMode)
    && first.team != null
    && first.team === second.team
  );
}

function createWall(x, z, width, depth, height = 2.8, group = scene, solidsArr = state.solids, color = 0xb77658, angle = 0) {
  const mesh = new THREE.Mesh(
    new THREE.BoxGeometry(width, height, depth),
    new THREE.MeshStandardMaterial({
      color,
      roughness: 0.9,
      metalness: 0.02,
    }),
  );
  mesh.position.set(x, height * 0.5, z);
  mesh.rotation.y = angle;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  group.add(mesh);
  if(SEASON_ENGINE)applyBetaWallModel(mesh,width,height,depth,canvas);
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const aabbHalfX = Math.abs(cos) * width * 0.5 + Math.abs(sin) * depth * 0.5;
  const aabbHalfZ = Math.abs(sin) * width * 0.5 + Math.abs(cos) * depth * 0.5;
  solidsArr.push({
    type: "wall",
    mesh,
    x,
    z,
    width,
    depth,
    angle,
    minX: x - aabbHalfX,
    maxX: x + aabbHalfX,
    minZ: z - aabbHalfZ,
    maxZ: z + aabbHalfZ,
  });
}

const bushClumpGeo = new THREE.IcosahedronGeometry(1, 0);
const bushClumpMats = [0x5a7d3a, 0x6f9447, 0x4f6f31, 0x7da84f].map(
  (color) => new THREE.MeshStandardMaterial({ color, roughness: 0.95 }),
);

function createBush(x, z, radius = 1.35, group = scene, bushArr = state.bushes) {
  const bush = new THREE.Group();
  const clumpCount = 4 + Math.floor(Math.random() * 2);
  for (let i = 0; i < clumpCount; i += 1) {
    const clumpRadius = radius * (0.5 + Math.random() * 0.3);
    const mat = bushClumpMats[i % bushClumpMats.length].clone();
    mat.transparent = true;
    const clump = new THREE.Mesh(bushClumpGeo, mat);
    const angle = (i / clumpCount) * Math.PI * 2 + Math.random() * 0.6;
    const offset = radius * 0.35;
    clump.position.set(Math.cos(angle) * offset, clumpRadius * 0.7, Math.sin(angle) * offset);
    clump.scale.set(clumpRadius, clumpRadius * 0.75, clumpRadius);
    clump.rotation.y = Math.random() * Math.PI * 2;
    clump.castShadow = true;
    bush.add(clump);
  }
  bush.position.set(x, 0, z);
  group.add(bush);
  bushArr.push({ x, z, radius: radius + 0.25, mesh: bush });
}

function removeGreenUltimateBush(fighter) {
  const bush = fighter?.greenUltimateBush;
  if (!bush) return;
  state.bushes = state.bushes.filter((entry) => entry !== bush);
  // 수풀 덩어리는 공용 geometry를 사용하므로 복제 재질만 정리한다.
  disposeSceneObject(bush.mesh, { disposeGeometry: false });
  fighter.greenUltimateBush = null;
}

function createSkullCluster(x, z, count = 7, group = scene) {
  const cluster = new THREE.Group();
  for (let i = 0; i < count; i += 1) {
    const skull = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 10, 10),
      new THREE.MeshStandardMaterial({ color: 0xf5e9d2, roughness: 0.95 }),
    );
    skull.scale.set(1, 0.88, 1);
    skull.position.set((Math.random() - 0.5) * 1.9, 0.28 + Math.random() * 0.12, (Math.random() - 0.5) * 1.6);
    skull.castShadow = true;
    cluster.add(skull);
  }
  cluster.position.set(x, 0, z);
  group.add(cluster);
}

function createLake(x, z, width, depth, group = scene, lakesArr = state.lakeRects) {
  const lake = new THREE.Mesh(
    new THREE.BoxGeometry(width, 0.1, depth),
    new THREE.MeshStandardMaterial({
      color: 0x2f96df,
      roughness: 0.2,
      metalness: 0,
      transparent: true,
      opacity: 0.92,
    }),
  );
  lake.position.set(x, 0.07, z);
  lake.receiveShadow = true;
  group.add(lake);
  lakesArr.push({
    x,
    z,
    width,
    depth,
    minX: x - width * 0.5,
    maxX: x + width * 0.5,
    minZ: z - depth * 0.5,
    maxZ: z + depth * 0.5,
  });
}

const MAP_POOL = [
  {
    id: 0,
    name: "해골 협곡",
    // 벽 형식: [중심 X, 중심 Z, 가로 길이(width), 세로 길이(depth)]
    // width > depth: 가로벽 ─ / depth > width: 세로벽 │ / 같으면 정사각 블록 ■
    wallSpecs: [
      // 북쪽 외곽 벽
      [-33, 34, 2, 6], [-18, 40, 8, 2], [-7, 35, 2, 8], [9, 36, 2, 10], [24, 38, 2, 8],
      // 북동쪽에서 중앙 북부로 이어지는 벽
      [41, 23, 2, 8], [36, 12, 6, 2], [22, 20, 2, 8], [14, 9, 8, 2], [0, 17, 10, 2],
      // 북서쪽과 서쪽 벽
      [-13, 18, 2, 8], [-24, 15, 6, 2], [-36, 20, 2, 10], [-42, 8, 6, 2], [-28, 4, 2, 8], [-15, -2, 10, 2],
      // 중앙과 동쪽 벽
      [-2, 4, 2, 10], [16, -2, 6, 2], [28, 4, 2, 8], [40, -2, 6, 2], [35, -18, 2, 12], [25, -24, 10, 2],
      // 남동쪽에서 남서쪽으로 이어지는 벽
      [15, -30, 2, 8], [0, -26, 8, 2], [-12, -30, 2, 8], [-28, -24, 10, 2], [-38, -16, 2, 8],
      // 남쪽 외곽 벽
      [-14, -40, 8, 2], [2, -40, 12, 2], [18, -38, 2, 10],
      // 중앙 남부의 미로 벽
      [-6, -14, 6, 2], [8, -14, 2, 8], [12, -12, 8, 2], [-20, -14, 2, 8], [-24, -8, 8, 2], [24, -10, 8, 2],
      // 중앙 북부의 보조 벽
      [31, -8, 2, 8], [5, 28, 8, 2], [15, 28, 2, 8], [-26, 28, 10, 2], [-18, 25, 2, 8], [32, 26, 8, 2],
    ],
    bushSpecs: [
      [-6, 44], [10, 44],
      [-34, 27], [-8, 27], [5, 31], [18, 30],
      [-44, 14], [-32, 12], [-17, 10], [16, 12], [43, 9],
      [-41, -2], [-29, -3], [0, -3], [34, -1],
      [-44, -18], [-31, -17], [13, -18], [28, -18], [42, -22],
      [-22, -36], [-6, -33], [8, -34], [24, -33],
    ],
    skullSpecs: [
      [-18, 12], [-6, 8], [8, 10], [18, 7], [-12, 24], [14, 24], [0, 28], [-28, 0], [30, -18], [-4, -22],
    ],
    lakes: [{ x: 0, z: -18, width: 18, depth: 5.5 }],
    spawns: [
      [-30, 0, 32], [-18, 0, 44], [6, 0, 43], [28, 0, 36], [43, 0, 12],
      [38, 0, -26], [12, 0, -42], [-16, 0, -41], [-39, 0, -22], [-44, 0, 10],
    ],
  },
  {
    id: 1,
    name: "마른 호수",
    // 벽 형식: [중심 X, 중심 Z, 가로 길이(width), 세로 길이(depth)]
    // width > depth: 가로벽 ─ / depth > width: 세로벽 │ / 같으면 정사각 블록 ■
    wallSpecs: [
      // 북쪽 외곽 벽
      [-20, 38, 2, 8], [0, 42, 10, 2], [18, 38, 2, 8],
      // 북쪽 중단 벽
      [-28, 22, 8, 2], [-10, 28, 2, 8], [10, 22, 8, 2], [28, 28, 2, 10], [42, 20, 6, 2],
      // 중앙 북부 벽
      [-36, 10, 6, 2], [-22, 6, 2, 8], [-8, 10, 8, 2], [8, 6, 2, 8], [22, 10, 6, 2], [38, 8, 2, 8],
      // 중앙 남부 벽
      [-40, -6, 8, 2], [-24, -10, 2, 8], [-6, -6, 6, 2], [10, -10, 2, 8], [26, -6, 8, 2], [42, -10, 2, 8],
      // 남쪽 중단 벽
      [-36, -22, 2, 10], [-18, -24, 8, 2], [0, -20, 2, 8], [18, -24, 8, 2], [36, -22, 2, 10],
      // 남쪽 외곽 벽
      [-26, -38, 2, 8], [-8, -40, 10, 2], [12, -38, 2, 8],
      // 중앙 사각 구역과 중앙 블록
      [-14, 14, 2, 6], [14, 14, 2, 6], [-14, -14, 2, 6], [14, -14, 2, 6], [0, 0, 4, 4],
      // 네 모서리의 가로 벽
      [-34, 34, 8, 2], [34, 34, 8, 2], [-34, -34, 8, 2], [34, -34, 8, 2],
    ],
    bushSpecs: [
      [-10, 44], [10, 44],
      [-16, 30], [16, 30],
      [-30, 8], [0, 12], [30, 8],
      [-30, -8], [0, -8],
      [-18, -42], [6, -42],
    ],
    skullSpecs: [
      [-20, 30], [20, 30], [-20, -30], [20, -30], [0, 18], [0, -18], [-30, 0], [30, 0],
    ],
    lakes: [
      { x: -30, z: -14, width: 10, depth: 6 },
      { x: 30, z: 14, width: 10, depth: 6 },
    ],
    spawns: [
      [-30, 0, 32], [-14, 0, 44], [14, 0, 44], [30, 0, 32], [44, 0, 14],
      [38, 0, -20], [14, 0, -42], [-14, 0, -42], [-38, 0, -20], [-44, 0, 14],
    ],
  },
  {
    id: 2,
    name: "뼈의 미로",
    // 벽 형식: [중심 X, 중심 Z, 가로 길이(width), 세로 길이(depth)]
    // width > depth: 가로벽 ─ / depth > width: 세로벽 │ / 같으면 정사각 블록 ■
    wallSpecs: [
      // 북쪽 외곽 벽
      [-24, 36, 2, 10], [0, 40, 12, 2], [24, 36, 2, 10],
      // 북쪽 미로 첫 번째 줄
      [-30, 18, 8, 2], [-14, 24, 2, 10], [0, 18, 10, 2], [14, 24, 2, 10], [30, 18, 8, 2],
      // 중앙 북부 미로
      [-38, 6, 6, 2], [-20, 2, 2, 10], [-6, 6, 6, 2], [6, 2, 2, 10], [20, 6, 6, 2], [38, 2, 2, 10],
      // 중앙 남부 미로
      [-42, -10, 8, 2], [-28, -14, 2, 8], [-10, -10, 10, 2], [10, -14, 2, 8], [28, -10, 8, 2], [42, -14, 2, 8],
      // 남쪽 미로 첫 번째 줄
      [-36, -26, 2, 10], [-18, -28, 8, 2], [0, -26, 2, 10], [18, -28, 8, 2], [36, -26, 2, 10],
      // 남쪽 외곽 벽
      [-22, -42, 2, 8], [0, -40, 12, 2], [22, -42, 2, 8],
      // 네 모서리의 가로 벽
      [-34, 34, 8, 2], [34, 34, 8, 2], [-34, -34, 8, 2], [34, -34, 8, 2],
    ],
    bushSpecs: [
      [0, 44],
      [-36, 28], [-6, 28], [6, 28], [36, 28],
      [-28, 8], [0, 8], [28, 8],
      [-14, -6], [14, -6],
      [-10, -22], [10, -22],
      [-10, -38], [10, -38],
    ],
    skullSpecs: [
      [-30, 30], [30, 30], [-30, -30], [30, -30], [0, 0],
      [-20, 14], [20, 14], [-20, -14], [20, -14], [0, 30],
    ],
    lakes: [{ x: 0, z: -34, width: 14, depth: 5 }],
    spawns: [
      [-30, 0, 32], [-10, 0, 42], [10, 0, 42], [30, 0, 32], [44, 0, 10],
      [44, 0, -18], [10, 0, -44], [-10, 0, -44], [-44, 0, -18], [-44, 0, 10],
    ],
  },
];

// ── Take Down 전용 8방향 대칭 맵 ──────────────────────────────────────
function rotateXZ(x, z, angleDeg) {
  const rad = angleDeg * (Math.PI / 180);
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  return [x * cos - z * sin, x * sin + z * cos];
}

const TD_ARENA_RADIUS = 14;
const TD_CORRIDOR_LENGTH = 30;
const TD_SPAWN_DIST = TD_ARENA_RADIUS + TD_CORRIDOR_LENGTH;

// 북쪽(+Z) 기준 통로 템플릿 — 8방향으로 회전 복제된다
// 측벽은 정사각형 블록을 이어붙여 구성한다 — 정사각형은 가로/세로가 같아서
// 어떤 각도(0°~315°)로 회전해도 모양이 동일하게 유지되어 8방향이 완벽히 대칭된다
const TD_RAIL_X = 7;
const TD_RAIL_WIDTH = 2.4;
const TD_RAIL_LENGTH = TD_SPAWN_DIST - TD_ARENA_RADIUS;
const TD_RAIL_CENTER_Z = TD_ARENA_RADIUS + TD_RAIL_LENGTH * 0.5;
const TD_SPOKE_BLOCKS = [
  [-2.5, 18, 2, 2],
  [2.5, 26, 2, 2],
  [-2.5, 34, 2, 2],
  [2.5, 40, 2, 2],
];
const TD_SPOKE_BUSHES = [[-4.5, 17], [4.5, 31]];
const TD_SPOKE_TREES = [[6, 21]];
// 통로 측벽 바깥쪽 열린 공간에 놓이는 호수 — 통로 진행을 막지 않는다
// 정사각형이라 8방향 회전해도 모양이 동일하다
const TD_SPOKE_LAKES = [[11, 24, 4, 4], [-11, 24, 4, 4]];

const TD_SPAWNS = Array.from({ length: 8 }, (_, i) => {
  const [x, z] = rotateXZ(0, TD_SPAWN_DIST, i * 45);
  return [x, 0, z];
});

function mainEventMapIndex() {
  return Number.isInteger(mpConfig?.mapId) ? mpConfig.mapId % 3 : state.currentMapId ?? 0;
}
function selectMainEventMap() {
  state.currentMapId = Number.isInteger(mpConfig?.mapId) ? mpConfig.mapId % 3 : Math.floor(Math.random() * 3);
}
function mainEventLayout(mode,halfWidth,halfDepth,reserved=[]) {
  const index = mainEventMapIndex();
  return eventMap(mode,index,halfWidth,halfDepth,reserved,index === 1 && mode !== "takedown" ? MAIN_DENSE_WALLS : null);
}
function addMainEventTerrain(layout,group,solids,lakes,bushes) {
  layout.walls.forEach(({x,z,width,depth})=>createWall(x,z,width,depth,2.8,group,solids));
  layout.lakes.forEach(({x,z,width,depth})=>createLake(x,z,width,depth,group,lakes));
  for(const patch of layout.bushes) {
    const nx=Math.max(1,Math.ceil(patch.width/2)),nz=Math.max(1,Math.ceil(patch.depth/2));
    for(let ix=0;ix<nx;ix++)for(let iz=0;iz<nz;iz++)createBush(patch.x-patch.width/2+(ix+.5)*patch.width/nx,patch.z-patch.depth/2+(iz+.5)*patch.depth/nz,1.4,group,bushes);
  }
  state.eventMapLayout=layout;
  group.userData.eventMapName=layout.name;
}
function disposeMainMapChildren(group) {
  const geometries=new Set(),materials=new Set();
  group.traverse(obj=>{obj.userData.disposed=true;if(obj.geometry && obj.geometry!==bushClumpGeo)geometries.add(obj.geometry);
    for(const mat of (Array.isArray(obj.material)?obj.material:[obj.material]))if(mat && !bushClumpMats.includes(mat))materials.add(mat);
  });
  geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());group.clear();
}

function createTakeDownMap() {
  clearTakeDownMap();
  scene.background = new THREE.Color(0x321b24);
  scene.fog.color.set(0x321b24);
  createGround(takedownMapGroup, { ground: 0x4b3642, gridMajor: 0xc94f64, gridMinor: 0x6f4b5b });

  const layout=mainEventLayout("takedown",worldRadius,worldRadius,TD_SPAWNS.map(([x,y,z])=>[x,z,2]));
  if(layout.index===0) for (let i = 0; i < 8; i += 1) {
    const angle = i * 45;
    const angleRad = angle * (Math.PI / 180);

    for (const sideX of [-TD_RAIL_X, TD_RAIL_X]) {
      const [rx, rz] = rotateXZ(sideX, TD_RAIL_CENTER_Z, angle);
      createWall(rx, rz, TD_RAIL_WIDTH, TD_RAIL_LENGTH, undefined, takedownMapGroup, state.takedownSolids, 0x3a2833, -angleRad);
    }
    TD_SPOKE_BLOCKS.forEach(([x, z, w, d]) => {
      const [rx, rz] = rotateXZ(x, z, angle);
      createWall(rx, rz, w, d, undefined, takedownMapGroup, state.takedownSolids, 0x7d3348);
    });
    TD_SPOKE_BUSHES.forEach(([x, z]) => {
      const [rx, rz] = rotateXZ(x, z, angle);
      createBush(rx, rz, 1.45, takedownMapGroup, state.takedownBushes);
    });
    TD_SPOKE_TREES.forEach(([x, z]) => {
      const [rx, rz] = rotateXZ(x, z, angle);
      createSkullCluster(rx, rz, 8, takedownMapGroup);
    });
    TD_SPOKE_LAKES.forEach(([x, z, w, d]) => {
      const [rx, rz] = rotateXZ(x, z, angle);
      createLake(rx, rz, w, d, takedownMapGroup, state.takedownLakeRects);
    });
  }

  addMainEventTerrain(layout,takedownMapGroup,state.takedownSolids,state.takedownLakeRects,state.takedownBushes);
  const boundary = worldRadius + 1;
  createWall(0, -worldRadius, boundary * 2, 2, undefined, takedownMapGroup, state.takedownSolids, 0x241820);
  createWall(0, worldRadius, boundary * 2, 2, undefined, takedownMapGroup, state.takedownSolids, 0x241820);
  createWall(-worldRadius, 0, 2, boundary * 2, undefined, takedownMapGroup, state.takedownSolids, 0x241820);
  createWall(worldRadius, 0, 2, boundary * 2, undefined, takedownMapGroup, state.takedownSolids, 0x241820);

  state.solids = state.takedownSolids;
  state.lakeRects = state.takedownLakeRects;
  state.bushes = state.takedownBushes;
}

function clearTakeDownMap() {
  takedownMapGroup.traverse((obj) => {
    if (obj.geometry && obj.geometry !== bushClumpGeo) obj.geometry.dispose();
    if (obj.material) {
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      mats.forEach((material) => { if (!bushClumpMats.includes(material)) material.dispose(); });
    }
  });
  takedownMapGroup.clear();
  state.takedownSolids = [];
  state.takedownLakeRects = [];
  state.takedownBushes = [];
}

function clearBattleMap() {
  clearMainYellowDevices();
  battleMapGroup.traverse((obj) => {
    if (obj.geometry && obj.geometry !== bushClumpGeo) obj.geometry.dispose();
    if (obj.material) {
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      mats.forEach((m) => { if (!bushClumpMats.includes(m)) m.dispose(); });
    }
  });
  battleMapGroup.clear();
  state.battleSolids = [];
  state.battleLakeRects = [];
  state.battleBushes = [];
}

const SOCCER_FIELD_HALF_WIDTH = 30;
const SOCCER_FIELD_HALF_LENGTH = 40;
const SOCCER_GOAL_HALF_WIDTH = 7;
const SOCCER_BLUE_SPAWNS = [[-9, -22], [0, -16], [9, -22]];
const SOCCER_RED_SPAWNS = [[-9, 22], [0, 16], [9, 22]];

function clearSoccerKickMap() {
  soccerMapGroup.traverse((object) => {
    if(object.geometry!==bushClumpGeo)object.geometry?.dispose?.();
    if (!object.material) return;
    const materials = Array.isArray(object.material) ? object.material : [object.material];
    materials.forEach((material) => {if(!bushClumpMats.includes(material))material.dispose?.();});
  });
  soccerMapGroup.clear();
  state.soccerSolids = [];
}

function createSoccerKickMap() {
  clearSoccerKickMap();
  scene.background = new THREE.Color(0x58c9e8);
  scene.fog.color.set(0x58c9e8);
  createGround(soccerMapGroup, { ground: 0xe8cf91, gridMajor: 0xf7e5b5, gridMinor: 0xd5b978 });

  const field = new THREE.Mesh(
    new THREE.PlaneGeometry(SOCCER_FIELD_HALF_WIDTH * 2, SOCCER_FIELD_HALF_LENGTH * 2),
    new THREE.MeshStandardMaterial({ color: 0x35b99a, roughness: 0.88, metalness: 0.02 }),
  );
  field.rotation.x = -Math.PI / 2;
  field.position.y = 0.025;
  field.receiveShadow = true;
  soccerMapGroup.add(field);

  const lineMaterial = new THREE.MeshBasicMaterial({ color: 0xf4fff8 });
  const addLine = (x, z, width, depth) => {
    const line = new THREE.Mesh(new THREE.BoxGeometry(width, 0.035, depth), lineMaterial);
    line.position.set(x, 0.065, z);
    soccerMapGroup.add(line);
  };
  addLine(0, 0, SOCCER_FIELD_HALF_WIDTH * 2, 0.22);
  addLine(-SOCCER_FIELD_HALF_WIDTH, 0, 0.22, SOCCER_FIELD_HALF_LENGTH * 2);
  addLine(SOCCER_FIELD_HALF_WIDTH, 0, 0.22, SOCCER_FIELD_HALF_LENGTH * 2);
  addLine(0, -SOCCER_FIELD_HALF_LENGTH, SOCCER_FIELD_HALF_WIDTH * 2, 0.22);
  addLine(0, SOCCER_FIELD_HALF_LENGTH, SOCCER_FIELD_HALF_WIDTH * 2, 0.22);
  for (const side of [-1, 1]) {
    addLine(-11, side * 31, 0.2, 18);
    addLine(11, side * 31, 0.2, 18);
    addLine(0, side * 22, 22, 0.2);
  }
  const centerCircle = new THREE.Mesh(
    new THREE.RingGeometry(6.8, 7.05, 64),
    new THREE.MeshBasicMaterial({ color: 0xf4fff8, side: THREE.DoubleSide }),
  );
  centerCircle.rotation.x = -Math.PI / 2;
  centerCircle.position.y = 0.07;
  soccerMapGroup.add(centerCircle);
  const kickoffSpot = new THREE.Mesh(new THREE.CircleGeometry(0.35, 20), lineMaterial);
  kickoffSpot.rotation.x = -Math.PI / 2;
  kickoffSpot.position.y = 0.071;
  soccerMapGroup.add(kickoffSpot);

  const railColor = 0x168b96;
  createWall(-31, 0, 2, 84, 1.3, soccerMapGroup, state.soccerSolids, railColor);
  createWall(31, 0, 2, 84, 1.3, soccerMapGroup, state.soccerSolids, railColor);
  for (const z of [-41, 41]) {
    createWall(-19, z, 24, 2, 1.3, soccerMapGroup, state.soccerSolids, railColor);
    createWall(19, z, 24, 2, 1.3, soccerMapGroup, state.soccerSolids, railColor);
  }

  const goalMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.42, metalness: 0.18 });
  const netMaterial = new THREE.MeshBasicMaterial({ color: 0xbcefff, transparent: true, opacity: 0.28, side: THREE.DoubleSide });
  for (const side of [-1, 1]) {
    const z = side * 40.7;
    for (const x of [-SOCCER_GOAL_HALF_WIDTH, SOCCER_GOAL_HALF_WIDTH]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 3.3, 12), goalMaterial);
      post.position.set(x, 1.65, z);
      soccerMapGroup.add(post);
    }
    const crossbar = new THREE.Mesh(new THREE.BoxGeometry(SOCCER_GOAL_HALF_WIDTH * 2.08, 0.35, 0.35), goalMaterial);
    crossbar.position.set(0, 3.25, z);
    soccerMapGroup.add(crossbar);
    const net = new THREE.Mesh(new THREE.BoxGeometry(SOCCER_GOAL_HALF_WIDTH * 2, 3, 0.08), netMaterial);
    net.position.set(0, 1.5, side * 44.5);
    soccerMapGroup.add(net);
    const goalFloor = new THREE.Mesh(new THREE.PlaneGeometry(SOCCER_GOAL_HALF_WIDTH * 2, 3.8), netMaterial);
    goalFloor.rotation.x = -Math.PI / 2;
    goalFloor.position.set(0, 0.08, side * 42.5);
    soccerMapGroup.add(goalFloor);
  }

  const standMaterial = new THREE.MeshStandardMaterial({ color: 0x126e79, roughness: 0.72 });
  for (const x of [-39, 39]) {
    const stand = new THREE.Mesh(new THREE.BoxGeometry(10, 3.5, 58), standMaterial);
    stand.position.set(x, 1.6, 0);
    soccerMapGroup.add(stand);
  }
  const lampMaterial = new THREE.MeshStandardMaterial({ color: 0xfff4b0, emissive: 0xffc84a, emissiveIntensity: 1.2 });
  for (const x of [-34, 34]) for (const z of [-34, 34]) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.2, 8, 8), goalMaterial);
    pole.position.set(x, 4, z);
    soccerMapGroup.add(pole);
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.55, 0.35), lampMaterial);
    lamp.position.set(x, 8, z);
    lamp.rotation.y = x * z > 0 ? -0.35 : 0.35;
    soccerMapGroup.add(lamp);
  }

  state.soccerLakeRects=[];state.soccerBushes=[];
  const layout=mainEventLayout("soccer",SOCCER_FIELD_HALF_WIDTH,SOCCER_FIELD_HALF_LENGTH,[...SOCCER_BLUE_SPAWNS,...SOCCER_RED_SPAWNS,[0,0,4]]);
  addMainEventTerrain(layout,soccerMapGroup,state.soccerSolids,state.soccerLakeRects,state.soccerBushes);
  state.soccerCoverRects=layout.walls;
  state.solids = state.soccerSolids;
  state.lakeRects = state.soccerLakeRects;
  state.bushes = state.soccerBushes;
}

function createMap(mapData) {
  clearBattleMap();

  const season3Theme = CURRENT_SEASON === "beta8"
    ? {ground:0x40324e,gridMajor:0xff7a18,gridMinor:0x69517b}
    : CURRENT_SEASON === "beta7"
    ? {ground:0xcaa267,gridMajor:0xb48d4c,gridMinor:0x9f8055}
    : CURRENT_SEASON === "beta6"
    ? { ground: 0xe8d19b, gridMajor: 0x39d5d0, gridMinor: 0x8fc9c4 }
    : CURRENT_SEASON === "beta3"
    ? { ground: [0xffe8c7, 0xdff6ef, 0xffd6e7][mapData.id % 3], gridMajor: 0xfff7df, gridMinor: 0xb7e7dd }
    : null;
  if (season3Theme) {
    const sky = CURRENT_SEASON === "beta8" ? 0x171321 : CURRENT_SEASON === "beta7" ? 0xd4ac71 : CURRENT_SEASON === "beta6" ? 0x54bfe8 : [0xffc9a8, 0xbdebe5, 0xf2c2dc][mapData.id % 3];
    scene.background = new THREE.Color(sky);
    scene.fog.color.set(sky);
  } else {
    scene.background = new THREE.Color(0xc98353);
    scene.fog.color.set(0xc98353);
  }
  createGround(battleMapGroup, season3Theme);

  mapData.wallSpecs.forEach((spec) => createWall(...spec, undefined, battleMapGroup, state.battleSolids));

  mapData.bushSpecs.forEach(([x, z]) => createBush(x, z, 1.45 + Math.random() * 0.25, battleMapGroup, state.battleBushes));

  mapData.skullSpecs.forEach(([x, z]) => createSkullCluster(x, z, 8 + Math.floor(Math.random() * 5), battleMapGroup));

  mapData.lakes.forEach((lake) => createLake(lake.x, lake.z, lake.width, lake.depth, battleMapGroup, state.battleLakeRects));

  state.solids = state.battleSolids;
  state.lakeRects = state.battleLakeRects;
  state.bushes = state.battleBushes;
}

function refreshLoadedCyanTemplateModels() {
  if (!_cyanWalkGlb || typeof state === "undefined" || !state?.players) return;
  for (const fighter of state.players) {
    if (!CYAN_RIG_TEMPLATE_CHARACTERS.includes(fighter.characterType) || !fighter.mesh) continue;
    if (fighter.mesh.userData.isCyanGlb && !fighter.mesh.userData.awaitingRigModel) continue;
    const oldMesh = fighter.mesh;
    const replacement = createStickman(CHARACTERS[fighter.characterType].color, fighter.skinId);
    if (!replacement.userData.isCyanGlb) continue;
    replacement.position.copy(oldMesh.position);
    replacement.rotation.copy(oldMesh.rotation);
    if (fighter.healthBar) replacement.add(fighter.healthBar);
    if (fighter.nameLabel) replacement.add(fighter.nameLabel);
    scene.remove(oldMesh);
    scene.add(replacement);
    fighter.mesh = replacement;
    fighter.flashMaterial = replacement.userData.bodyMaterials?.[0] ?? null;
    fighter.bodyMaterials = replacement.userData.bodyMaterials;
  }
}

function createShowdownThemeMap(mode="showdown") {
  disposeMainMapChildren(showdownMapGroup);
  state.showdownLakeRects=[];state.showdownBushes=[];
  state.showdownSolids = [];
  const ivory = new THREE.MeshStandardMaterial({ color: CURRENT_SEASON==="beta8"?0x40324e:CURRENT_SEASON==="beta7"?0xcaa267:0x252b30, roughness: 0.94 });
  const sky = new THREE.MeshStandardMaterial({ color: CURRENT_SEASON==="beta8"?0x69517b:CURRENT_SEASON==="beta7"?0xb99660:0x444d54, roughness: 0.9 });
  const iceWall = new THREE.MeshStandardMaterial({ color: CURRENT_SEASON==="beta8"?0x31233e:CURRENT_SEASON==="beta7"?0xbd975f:0x65717a, emissive: 0x26323a, emissiveIntensity: 0.08, roughness: 0.82 });
  const iceWallTop = new THREE.MeshStandardMaterial({ color: CURRENT_SEASON==="beta8"?0x514062:CURRENT_SEASON==="beta7"?0xdbb77f:0x8b969e, emissive: 0x39464f, emissiveIntensity: 0.06, roughness: 0.72 });
  const tile = (x, z, material) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(5, 0.12, 5), material);
    mesh.position.set(x, 0.06, z);
    mesh.receiveShadow = true;
    showdownMapGroup.add(mesh);
  };
  for (let x = -8; x < 8; x += 1) {
    for (let z = -8; z < 8; z += 1) tile(x * 5 + 2.5, z * 5 + 2.5, (x + z) % 2 ? sky : ivory);
  }
  // 바닥은 시각 요소일 뿐 충돌체가 아니다. 충돌 목록에는 벽만 등록한다.
  const wall = (x, z, width, depth) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, 2, depth), iceWall);
    mesh.position.set(x, 1.0, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    showdownMapGroup.add(mesh);
    if(SEASON_ENGINE)applyBetaWallModel(mesh,width,2,depth,canvas);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(width + 0.08, 0.14, depth + 0.08), iceWallTop);
    cap.position.set(x, 2.07, z);
    cap.castShadow = true;
    showdownMapGroup.add(cap);
    state.showdownSolids.push({
      type: "wall",
      x,
      z,
      width,
      depth,
      halfW: width / 2,
      halfD: depth / 2,
      minX: x - width / 2,
      maxX: x + width / 2,
      minZ: z - depth / 2,
      maxZ: z + depth / 2,
      top: 2.0,
      mesh,
    });
  };
  const teamArena=mode==="gemGrab"||mode==="knockout";
  const half=teamArena?20:40;
  [[0,-half,half*2,1],[0,half,half*2,1],[-half,0,1,half*2],[half,0,1,half*2]].forEach(spec=>wall(...spec));
  if(CURRENT_SEASON==="beta7")for(const x of [-half-1.5,half+1.5])for(const z of [-half-1.5,half+1.5]){const pillar=new THREE.Mesh(new THREE.BoxGeometry(1.8,6,1.8),new THREE.MeshStandardMaterial({color:0xd9b876}));pillar.position.set(x,3,z);showdownMapGroup.add(pillar);applyBetaObeliskModel(pillar,1.8,6,1.8,canvas);}
  const reserved=[[-30,-37],[0,-37],[30,-37],[37,0],[30,37],[0,37],[-30,37],[-37,0],[-8,0],[8,0],[0,0,3]];
  const layout=mainEventLayout(mode,half,half,mode==="knockout"?[[0,-15,2],[-6,-15,2],[6,-15,2],[-6,15,2],[0,15,2],[6,15,2]]:mode==="gemGrab"?[[0,0,3],[-6,-15,2],[0,-15,2],[6,-15,2],[-6,15,2],[0,15,2],[6,15,2]]:reserved);
  if(layout.index===0&&mode==="gemGrab")for(const side of [-1,1])for(const end of [-1,1])[[side*16,end*8,.8,8],[side*12,end*8,.8,8],[side*14,end*12,4.8,.8],[side*8.5,end*4,7.8,.8]].forEach(spec=>wall(...spec));
  if(layout.index===0&&!teamArena)[[-17,-14,11,2],[17,14,11,2],[-17,17,2,11],[17,-17,2,11],[0,0,8,2]].forEach(spec=>wall(...spec));
  addMainEventTerrain(layout,showdownMapGroup,state.showdownSolids,state.showdownLakeRects,state.showdownBushes);
  // Knockout poison: four green strips that close in from the edges after 45 s.
  state.knockoutPoison=[];
  if(mode==="knockout")for(let i=0;i<4;i++){const fog=new THREE.Mesh(new THREE.BoxGeometry(1,1.2,1),new THREE.MeshBasicMaterial({color:0x58d26b,transparent:true,opacity:.28,depthWrite:false}));fog.visible=false;showdownMapGroup.add(fog);state.knockoutPoison.push(fog);}
}

function createTrainingMap() {
  state.trainingSolids = [];

  // 콘크리트 바닥
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(50, 85, 25, 42),
    new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.96, metalness: 0 }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.set(0, 0.005, -7);
  ground.receiveShadow = true;
  trainingMapGroup.add(ground);

  // 그리드
  const grid = new THREE.GridHelper(50, 25, 0x8a8a8a, 0x4a4a4a);
  grid.position.set(0, 0.055, -7);
  grid.material.opacity = 0.28;
  grid.material.transparent = true;
  trainingMapGroup.add(grid);

  // 경계 벽 (콘크리트 색)
  const bWalls = [
    [0, 35, 50, 2],   // 앞벽
    [0, -49, 50, 2],  // 뒷벽
    [-26, -7, 2, 88], // 좌벽
    [26, -7, 2, 88],  // 우벽
  ];
  bWalls.forEach(([x, z, w, d]) => createWall(x, z, w, d, 3.5, trainingMapGroup, state.trainingSolids, 0x5c5c5c));

  // 거대 로봇 단상 (팔각형 받침대)
  const podium = new THREE.Mesh(
    new THREE.CylinderGeometry(3.8, 4.4, 0.45, 8),
    new THREE.MeshStandardMaterial({ color: 0x484848, roughness: 0.88, metalness: 0.05 }),
  );
  podium.position.set(0, 0.225, -5);
  podium.castShadow = true;
  podium.receiveShadow = true;
  trainingMapGroup.add(podium);

  // 사격 라인 (발사 위치 표시)
  const lineGeo = new THREE.PlaneGeometry(50, 0.3);
  const lineMat = new THREE.MeshBasicMaterial({ color: 0xffee44, transparent: true, opacity: 0.55 });
  const fireLine = new THREE.Mesh(lineGeo, lineMat);
  fireLine.rotation.x = -Math.PI / 2;
  fireLine.position.set(0, 0.07, 20);
  trainingMapGroup.add(fireLine);

  // 사격 레인 구분선 (세로)
  for (let i = -2; i <= 2; i += 1) {
    const lane = new THREE.Mesh(
      new THREE.PlaneGeometry(0.15, 55),
      new THREE.MeshBasicMaterial({ color: 0xaaaaaa, transparent: true, opacity: 0.25 }),
    );
    lane.rotation.x = -Math.PI / 2;
    lane.position.set(i * 8, 0.07, -7);
    trainingMapGroup.add(lane);
  }

  // 타겟 마커 (짤짝이 위치)
  for (let row = 0; row < 4; row += 1) {
    for (let col = 0; col < 5; col += 1) {
      const tx = (col - 2) * 4;
      const tz = -16 - row * 5;
      const marker = new THREE.Mesh(
        new THREE.CircleGeometry(1.3, 16),
        new THREE.MeshBasicMaterial({ color: 0xdd3311, transparent: true, opacity: 0.38, depthWrite: false }),
      );
      marker.rotation.x = -Math.PI / 2;
      marker.position.set(tx, 0.06, tz);
      trainingMapGroup.add(marker);
    }
  }

  // 거대 로봇 타겟 마커
  const bossMarker = new THREE.Mesh(
    new THREE.CircleGeometry(4, 24),
    new THREE.MeshBasicMaterial({ color: 0xff6600, transparent: true, opacity: 0.28, depthWrite: false }),
  );
  bossMarker.rotation.x = -Math.PI / 2;
  bossMarker.position.set(0, 0.06, -5);
  trainingMapGroup.add(bossMarker);
}

// ── Chop Wood Map & Init ─────────────────────────────────────────────────
const chopWoodMapGroup = new THREE.Group();
scene.add(chopWoodMapGroup);
chopWoodMapGroup.visible = false;

function createTreeMesh(color) {
  const group = new THREE.Group();
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.6, 0.8, 4, 8),
    new THREE.MeshStandardMaterial({ color: 0x8B5A2B, roughness: 0.9 }),
  );
  trunk.position.y = 2;
  trunk.castShadow = true;
  group.add(trunk);
  const leaves = new THREE.Mesh(
    new THREE.SphereGeometry(2.5, 10, 8),
    new THREE.MeshStandardMaterial({ color, roughness: 0.85 }),
  );
  leaves.position.y = 5;
  leaves.castShadow = true;
  group.add(leaves);
  return group;
}

function createTreeHealthBarMesh() {
  const bg = new THREE.Mesh(
    new THREE.PlaneGeometry(3.2, 0.4),
    new THREE.MeshBasicMaterial({ color: 0x222222, transparent: true, opacity: 0.7, depthWrite: false }),
  );
  const fill = new THREE.Mesh(
    new THREE.PlaneGeometry(3.0, 0.28),
    new THREE.MeshBasicMaterial({ color: 0x4caf50, depthWrite: false }),
  );
  fill.position.z = 0.001;
  bg.add(fill);
  bg.userData = { fill };
  return bg;
}

function createChopWoodMap() {
  chopWoodMapGroup.traverse((obj) => {
    if (obj.geometry && obj.geometry !== bushClumpGeo) obj.geometry.dispose();
    if (obj.material) {
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      mats.forEach((m) => { if (!bushClumpMats.includes(m)) m.dispose(); });
    }
  });
  chopWoodMapGroup.clear();
  state.battleSolids = [];
  state.battleLakeRects = [];
  state.battleBushes = [];

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(32, 62, 16, 31),
    new THREE.MeshStandardMaterial({ color: 0xc8895a, roughness: 0.98, metalness: 0 }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  chopWoodMapGroup.add(ground);

  const grid = new THREE.GridHelper(64, 16, 0xe2b27b, 0xd6a071);
  grid.position.y = 0.05;
  grid.material.opacity = 0.18;
  grid.material.transparent = true;
  chopWoodMapGroup.add(grid);

  const borderWalls = [
    [-15.5, 0, 1, 62], [15.5, 0, 1, 62],
    [0, -30.5, 32, 1], [0, 30.5, 32, 1],
  ];
  borderWalls.forEach(([x, z, w, d]) =>
    createWall(x, z, w, d, 3.5, chopWoodMapGroup, state.battleSolids, 0x7a5a3a));

  const layout=mainEventLayout("chopWood",15,30,[[-8,-28],[0,-28],[8,-28],[-8,28],[0,28],[8,28],[0,-25,4],[0,25,4]]);
  const midWalls = [
    [-6, -6, 4, 2], [6, -6, 4, 2],
    [-6, 6, 4, 2], [6, 6, 4, 2],
    [0, 0, 2, 6],
    [0, -12, 8, 2], [0, 12, 8, 2],
  ];
  if(layout.index===0) midWalls.forEach(([x, z, w, d]) =>
    createWall(x, z, w, d, undefined, chopWoodMapGroup, state.battleSolids));

  const bushPositions = [
    [-10, -10], [10, -10], [-10, 10], [10, 10],
    [-5, -18], [5, -18], [-5, 18], [5, 18],
    [-12, 0], [12, 0],
  ];
  if(layout.index===0) bushPositions.forEach(([x, z]) =>
    createBush(x, z, 1.4, chopWoodMapGroup, state.battleBushes));

  addMainEventTerrain(layout,chopWoodMapGroup,state.battleSolids,state.battleLakeRects,state.battleBushes);

  const treeA = createTreeMesh(0x4caf50);
  treeA.position.set(0, 0, -25);
  chopWoodMapGroup.add(treeA);

  const treeB = createTreeMesh(0xe53935);
  treeB.position.set(0, 0, 25);
  chopWoodMapGroup.add(treeB);

  const treeBarA = createTreeHealthBarMesh();
  treeBarA.position.set(0, 8.5, 0);
  treeA.add(treeBarA);

  const treeBarB = createTreeHealthBarMesh();
  treeBarB.position.set(0, 8.5, 0);
  treeB.add(treeBarB);

  state.teams = {
    a: { tree: { x: 0, z: -25, health: 50, maxHealth: 50 }, treeMesh: treeA, treeBar: treeBarA },
    b: { tree: { x: 0, z: 25, health: 50, maxHealth: 50 }, treeMesh: treeB, treeBar: treeBarB },
  };
  state.playerTeam = "a";
}

function createAxeIndicator() {
  const mesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.5, 0.5, 0.1),
    new THREE.MeshBasicMaterial({ color: AXE_GRADES[0].color, depthWrite: false }),
  );
  return mesh;
}

function initChopWoodPlayers() {
  state.players.forEach(disposeFighter);
  state.players = [];
  Object.keys(mpNetFighters).forEach((key) => delete mpNetFighters[key]);
  mpLastSync = 0;
  mpBossLastSync = 0;
  mpLastSentPosition = null;

  const botTypes = [...ROSTER].sort(() => Math.random() - 0.5);
  const teamASpawns = CHOP_WOOD_SPAWNS_A;
  const teamBSpawns = CHOP_WOOD_SPAWNS_B;
  const playerLabel = displayName(state.selectedCharacter);
  const participants = mpConfig?.mode === "chopwood"
    ? mpConfig.players.slice(0, 6)
    : [{ id: null, nickname: playerLabel, charType: state.selectedCharacter }];
  let botTypeIndex = 0;

  for (let i = 0; i < 6; i += 1) {
    const participant = participants[i] || null;
    const isLocal = participant ? (!mpConfig || participant.id === mp.myId) : false;
    const team = i % 2 === 0 ? "a" : "b";
    const slot = Math.floor(i / 2);
    const characterType = participant
      ? (isLocal ? state.selectedCharacter : participant.charType)
      : botTypes[botTypeIndex++ % botTypes.length];
    const name = participant ? participant.nickname : randomBotName();
    const fighter = makeFighter({
      id: i,
      name,
      characterType,
      isPlayer: isLocal,
      position: (team === "a" ? teamASpawns : teamBSpawns)[slot],
      yaw: team === "a" ? 0 : Math.PI,
    });
    fighter.team = team;
    fighter.chopRole = slot === 2 ? "defender" : "attacker";
    if (participant?.id) {
      fighter.networkId = participant.id;
      fighter.isNetworkPlayer = !isLocal;
      if (!isLocal) mpNetFighters[participant.id] = fighter;
    } else if (mpConfig) {
      fighter.syncId = `cw-bot-${i}`;
      fighter.isNetworkPlayer = !mpConfig.isHost;
      if (!mpConfig.isHost) mpNetFighters[fighter.syncId] = fighter;
    }
    addTeamMarker(fighter, team);
    const axeInd = createAxeIndicator();
    axeInd.position.set(0, 3.9, 0);
    fighter.mesh.add(axeInd);
    fighter.axeIndicator = axeInd;
    state.players.push(fighter);
  }
  state.playerTeam = getPlayer()?.team || "a";
}

// ── Take Down ─────────────────────────────────────────────────────────
const TD_BOSS_HP = 120000;
const TD_TIME_LIMIT = 120;
const TD_RESPAWN_TIME = 5;
const TD_SCORE_DAMAGE = 1;
const TD_SCORE_LAST_HIT = 500;
const TD_SCORE_KILL = 200;

const tdHud = document.getElementById("takedown-hud");
const tdBossHpFill = document.getElementById("td-boss-hp-fill");
const tdBossHpText = document.getElementById("td-boss-hp-text");
const tdTimer = document.getElementById("td-timer");
const tdMyRank = document.getElementById("td-my-rank");
const tdMyScore = document.getElementById("td-my-score");
const tdRanking = document.getElementById("td-ranking");
const bossDirectionIndicator = document.getElementById("boss-direction-indicator");
const bossDirectionArrow = document.getElementById("boss-direction-arrow");
const bossDirectionDistance = document.getElementById("boss-direction-distance");
const bossIndicatorWorld = new THREE.Vector3();
const bossIndicatorCamera = new THREE.Vector3();
const bossIndicatorProjected = new THREE.Vector3();

function createBossMesh() {
  const bossGroup = createStickman(0x880000);
  bossGroup.scale.set(2.5, 2.5, 2.5);
  const crownMat = new THREE.MeshStandardMaterial({ color: 0xff2200, roughness: 0.4, metalness: 0.5 });
  const horns = new THREE.Group();
  const hornGeo = new THREE.ConeGeometry(0.15, 0.5, 6);
  const lh = new THREE.Mesh(hornGeo, crownMat);
  lh.position.set(-0.4, 2.4, 0);
  lh.rotation.z = 0.3;
  horns.add(lh);
  const rh = new THREE.Mesh(hornGeo, crownMat);
  rh.position.set(0.4, 2.4, 0);
  rh.rotation.z = -0.3;
  horns.add(rh);
  bossGroup.add(horns);
  return bossGroup;
}

function initTakeDownPlayers() {
  state.players.forEach((f) => { scene.remove(f.mesh); scene.remove(f.shadow); });
  state.players = [];
  Object.keys(mpNetFighters).forEach((k) => delete mpNetFighters[k]);
  mpLastSync = 0;
  mpBossLastSync = 0;
  mpLastSentPosition = null;

  const shuffleTakeDown = (items) => {
    const shuffled = [...items];
    for (let i = shuffled.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };
  const spawns = shuffleTakeDown(TD_SPAWNS)
    .map(([x, y, z]) => new THREE.Vector3(x, y, z));
  const allTypes = [...ROSTER];

  // 전체 로스터에서 독립적으로 추첨하되 한 캐릭터는 최대 2명까지만 허용한다.
  // 첫 절반은 서로 다른 캐릭터를 보장하고, 나머지는 중복 가능한 전체 추첨으로
  // 판마다 조합 폭을 넓히면서도 한 캐릭터 쏠림을 막는다.
  const botCount = mpConfig ? 0 : 7;
  const botTypePool = shuffleTakeDown(allTypes).slice(0, Math.ceil(botCount / 2));
  const typeCounts = new Map(botTypePool.map((type) => [type, 1]));
  while (botTypePool.length < botCount) {
    const candidates = allTypes.filter((type) => (typeCounts.get(type) ?? 0) < 2);
    const characterType = candidates[Math.floor(Math.random() * candidates.length)];
    botTypePool.push(characterType);
    typeCounts.set(characterType, (typeCounts.get(characterType) ?? 0) + 1);
  }
  const randomizedBotTypes = shuffleTakeDown(botTypePool);
  let botTypeIdx = 0;
  let spawnIdx = 0;

  function addFighter(opts) {
    const f = makeFighter({ ...opts, position: spawns[spawnIdx % spawns.length] });
    f.tdScore = 0; f.tdBossDmg = 0; f.tdKills = 0; f.tdRespawnAt = 0;
    state.players.push(f);
    spawnIdx++;
    return f;
  }

  // 로컬 플레이어
  if (mpConfig) {
    for (const participant of mpConfig.players) {
      const isLocal = participant.id === mp.myId;
      const f = addFighter({
        id: spawnIdx,
        name: participant.nickname,
        characterType: participant.charType,
        isPlayer: isLocal,
        yaw: 0,
      });
      f.networkId = participant.id;
      f.isNetworkPlayer = !isLocal;
      if (!isLocal) mpNetFighters[participant.id] = f;
    }
  } else {
    addFighter({
      id: spawnIdx,
      name: displayName(state.selectedCharacter),
      characterType: state.selectedCharacter,
      isPlayer: true,
      yaw: Math.random() * Math.PI * 2,
    });
  }

  // 봇 (8명 - 실제 플레이어 수)
  for (let i = 0; i < botCount; i++) {
    const characterType = randomizedBotTypes[botTypeIdx++];
    const f = addFighter({
      id: spawnIdx,
      name: randomBotName(),
      characterType,
      isPlayer: false,
      yaw: Math.random() * Math.PI * 2,
    });
    f.botDifficulty = Math.floor(Math.random() * 3);
  }

  // 보스
  const boss = makeFighter({
    id: 99,
    name: "BOSS",
    characterType: "red",
    isPlayer: false,
    position: new THREE.Vector3(0, 0, 0),
    yaw: 0,
  });
  scene.remove(boss.mesh);
  scene.remove(boss.shadow);
  boss.mesh = createBossMesh();
  boss.mesh.position.set(0, 1.85 * 2.5, 0);
  scene.add(boss.mesh);
  boss.shadow = new THREE.Mesh(
    new THREE.CircleGeometry(2.4, 16),
    new THREE.MeshBasicMaterial({ color: 0x20140f, transparent: true, opacity: 0.3 }),
  );
  boss.shadow.rotation.x = -Math.PI / 2;
  boss.shadow.position.set(0, 0.04, 0);
  scene.add(boss.shadow);
  boss.health = TD_BOSS_HP;
  boss.maxHealth = TD_BOSS_HP;
  boss.radius = 2.5;
  boss.isBoss = true;
  boss.isDummy = false;
  boss.bossAttackCd = 0;
  boss.bossNextSlam = 0;
  boss.bossNextCharge = state.gameTime + 5;
  boss.bossNextWave = 0;
  boss.bossChargeTarget = null;
  boss.bossCharging = false;
  boss.bossRage = false;
  boss.bossRestUntil = 0;
  boss.bossAnim = "idle";
  boss.bossAnimStartedAt = 0;
  boss.bossAnimSeq = 0;
  boss.bodyMaterials = boss.mesh.userData.bodyMaterials || [];
  boss.healthBar = createHealthBarMesh();
  boss.healthBar.position.set(0, 1.5, 0);
  boss.mesh.add(boss.healthBar);
  state.tdBoss = boss;
  state.players.push(boss);
}

function startTakeDown() {
  selectMainEventMap();
  seasonCombat?.clear(); state.gemGrabMode=false; state.knockoutMode=false; state.knockoutMatch=null; knockoutBgm.pause();

  document.body.classList.remove("lobby-active");
  messageOverlay.style.display = "none";
  resultOverlay.style.display = "none";
  audio.play("gameStart");
  stopAllBgm();
  crosshairEl.classList.remove("hidden");
  crosshairEl.style.visibility = "visible";
  clock.getDelta();
  battleMapGroup.visible = false;
  trainingMapGroup.visible = false;
  showdownMapGroup.visible = false;
  chopWoodMapGroup.visible = false;
  takedownMapGroup.visible = true;
  state.chopWoodMode = false;
  state.goldRushMode = false;
  state.goldRushItems.forEach((item) => disposeSceneObject(item.mesh));
  state.goldRushItems = [];
  state.malfunctionZones.forEach((zone) => disposeSceneObject(zone.mesh));
  state.malfunctionZones = [];
  state.ivoryZones.forEach((zone) => disposeSceneObject(zone.mesh));
  state.ivoryZones = [];
  state.mintZones.forEach((zone) => disposeSceneObject(zone.mesh));
  state.mintZones = [];
  state.teams = null;
  state.playerTeam = null;
  state.trainingMode = false;
  state.takedownMode = true;
  state.mode = "takedown";
  createTakeDownMap();
  mapNameEl.textContent = `Take Down · ${ui(takedownMapGroup.userData.eventMapName)}`;
  mapNameEl.classList.remove("hidden");

  state.gameTime = 0;
  emoteCooldownUntil.fill(0); // gameTime이 0으로 돌아가므로 쿨다운도 같이 초기화해야 한다
  state.freezeUntil = 3;
  state.lowHealthAlerted = false;
  state.wasInBush = false;
  state.running = true;
  state.gameOver = false;
  state.mouseHeld = false;
  state.scheduledHits = [];
  state.projectiles.forEach((p) => disposeSceneObject(p.mesh));
  state.projectiles = [];
  state.deathOrder = [];
  state.effects.forEach((e) => scene.remove(e.mesh));
  state.effects = [];
  state.splashAccum = {};
  state.feedback.hitFlashUntil = 0;
  state.mobileMove.x = 0;
  state.mobileMove.y = 0;
  state.mobileMove.active = false;
  state.mobileMove.pointerId = null;
  mobileJoystickThumb.style.transform = "translate(-50%, -50%)";
  state.tdTimeLeft = TD_TIME_LIMIT;

  initTakeDownPlayers();
  rebuildAmmoPips();
  updateHud();
  tdHud.classList.remove("hidden");
  cwHud.classList.add("hidden");
}

function updateTakeDownHud() {
  if (!state.takedownMode || !state.tdBoss) return;
  const boss = state.tdBoss;
  const hpPct = Math.max(0, boss.health / boss.maxHealth) * 100;
  tdBossHpFill.style.width = `${hpPct}%`;
  tdBossHpText.textContent = `${Math.round(Math.max(0, boss.health))} / ${boss.maxHealth}`;

  const timeLeft = Math.max(0, state.tdTimeLeft);
  const mins = Math.floor(timeLeft / 60);
  const secs = Math.floor(timeLeft % 60);
  tdTimer.textContent = `${mins}:${secs.toString().padStart(2, "0")}`;

  const fighters = state.players.filter((f) => !f.isBoss);
  fighters.sort((a, b) => b.tdScore - a.tdScore);
  const player = getPlayer();
  const playerRank = fighters.findIndex((f) => f.isPlayer) + 1;
  tdMyRank.textContent = t("tdRank", playerRank);
  tdMyScore.textContent = t("tdScore", player ? player.tdScore : 0);

  let rankHtml = "";
  for (let i = 0; i < Math.min(5, fighters.length); i++) {
    const f = fighters[i];
    const isMe = f.isPlayer;
    rankHtml += `<div class="td-rank-row${isMe ? " me" : ""}">
      <span class="td-rank-pos">${i + 1}</span>
      <span class="td-rank-name">${f.name}</span>
      <span class="td-rank-score">${f.tdScore}</span>
    </div>`;
  }
  tdRanking.innerHTML = rankHtml;
}

function updateBossDirectionIndicator() {
  const boss = state.tdBoss;
  const player = getPlayer();
  if (!state.takedownMode || !state.running || !boss || boss.dead || !player) {
    bossDirectionIndicator.classList.add("hidden");
    return;
  }

  camera.updateMatrixWorld();
  bossIndicatorWorld.copy(boss.mesh.position);
  bossIndicatorCamera.copy(bossIndicatorWorld).applyMatrix4(camera.matrixWorldInverse);
  bossIndicatorProjected.copy(bossIndicatorWorld).project(camera);
  const inFront = bossIndicatorCamera.z < 0;
  const onScreen = inFront
    && Math.abs(bossIndicatorProjected.x) <= 0.9
    && Math.abs(bossIndicatorProjected.y) <= 0.84;
  if (onScreen) {
    bossDirectionIndicator.classList.add("hidden");
    return;
  }

  let dirX = bossIndicatorProjected.x * window.innerWidth * 0.5;
  let dirY = -bossIndicatorProjected.y * window.innerHeight * 0.5;
  if (!inFront) {
    dirX *= -1;
    dirY *= -1;
  }
  if (!Number.isFinite(dirX) || !Number.isFinite(dirY) || Math.hypot(dirX, dirY) < 0.001) {
    dirX = 0;
    dirY = window.innerHeight * 0.5;
  }
  const halfWidth = Math.max(30, window.innerWidth * 0.5 - 58);
  const halfHeight = Math.max(30, window.innerHeight * 0.5 - 68);
  const edgeScale = Math.min(
    halfWidth / Math.max(Math.abs(dirX), 0.001),
    halfHeight / Math.max(Math.abs(dirY), 0.001),
  );
  const x = window.innerWidth * 0.5 + dirX * edgeScale;
  const y = window.innerHeight * 0.5 + dirY * edgeScale;
  const angle = Math.atan2(dirY, dirX) * (180 / Math.PI) + 90;
  bossDirectionIndicator.style.left = `${x}px`;
  bossDirectionIndicator.style.top = `${y}px`;
  bossDirectionArrow.style.transform = `rotate(${angle}deg)`;
  bossDirectionDistance.textContent = `${Math.round(player.mesh.position.distanceTo(boss.mesh.position))}m`;
  bossDirectionIndicator.classList.remove("hidden");
}

function updateBossAI(dt) {
  const boss = state.tdBoss;
  if (!boss || boss.dead) return;
  if (state.gameTime < (boss.bossRestUntil || 0)) return;

  if (boss.health <= boss.maxHealth * 0.3 && !boss.bossRage) {
    boss.bossRage = true;
  }
  const speedMult = boss.bossRage ? 1.5 : 1.0;
  const cdMult = boss.bossRage ? 0.6 : 1.0;
  const dmgMult = boss.bossRage ? 1.4 : 1.0;

  const alivePlayers = state.players.filter((f) => !f.dead && !f.isBoss);
  if (alivePlayers.length === 0) return;

  let nearest = null;
  let nearDist = Infinity;
  for (const f of alivePlayers) {
    const d = Math.hypot(f.mesh.position.x - boss.mesh.position.x, f.mesh.position.z - boss.mesh.position.z);
    if (d < nearDist) { nearDist = d; nearest = f; }
  }
  if (!nearest) return;

  // 돌진 중
  if (boss.bossCharging && boss.bossChargeTarget) {
    const tx = boss.bossChargeTarget.x;
    const tz = boss.bossChargeTarget.z;
    const dx = tx - boss.mesh.position.x;
    const dz = tz - boss.mesh.position.z;
    const dist = Math.hypot(dx, dz);
    if (dist < 2) {
      boss.bossCharging = false;
      boss.bossRestUntil = state.gameTime + 1.5 * cdMult;
      setBossAnimation(boss, "chargeHit");
      // 돌진 도착 — 근처 플레이어에게 피해
      for (const f of alivePlayers) {
        const fd = Math.hypot(f.mesh.position.x - boss.mesh.position.x, f.mesh.position.z - boss.mesh.position.z);
        if (fd < 4) applyDamage(f, Math.round(2000 * dmgMult), boss);
      }
    } else {
      const speed = 9 * speedMult;
      const mx = (dx / dist) * speed * dt;
      const mz = (dz / dist) * speed * dt;
      boss.mesh.position.x += mx;
      boss.mesh.position.z += mz;
      boss.shadow.position.x = boss.mesh.position.x;
      boss.shadow.position.z = boss.mesh.position.z;
      boss.mesh.rotation.y = Math.atan2(dx, dz);
    }
    return;
  }

  // 보스 이동 (느리게 가장 가까운 플레이어 추적)
  const dx = nearest.mesh.position.x - boss.mesh.position.x;
  const dz = nearest.mesh.position.z - boss.mesh.position.z;
  if (nearDist > 3) {
    const speed = 1 * speedMult;
    const nx = (dx / nearDist) * speed * dt;
    const nz = (dz / nearDist) * speed * dt;
    boss.mesh.position.x += nx;
    boss.mesh.position.z += nz;
    boss.shadow.position.x = boss.mesh.position.x;
    boss.shadow.position.z = boss.mesh.position.z;
  }
  boss.mesh.rotation.y = Math.atan2(dx, dz);

  // ① 근접 내려찍기
  if (state.gameTime >= boss.bossNextSlam && nearDist < 5) {
    boss.bossNextSlam = state.gameTime + 3 * cdMult;
    boss.bossRestUntil = state.gameTime + 1.2 * cdMult;
    setBossAnimation(boss, "slam");
    for (const f of alivePlayers) {
      const fd = Math.hypot(f.mesh.position.x - boss.mesh.position.x, f.mesh.position.z - boss.mesh.position.z);
      if (fd < 5) applyDamage(f, Math.round(3000 * dmgMult), boss);
    }
    // 이펙트
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.5, 5, 24),
      new THREE.MeshBasicMaterial({ color: 0xff4400, transparent: true, opacity: 0.5, side: THREE.DoubleSide, depthWrite: false }),
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(boss.mesh.position.x, 0.15, boss.mesh.position.z);
    scene.add(ring);
    state.effects.push({ mesh: ring, life: 0.5, maxLife: 0.5, type: "frostRing" });
  }

  // ② 돌진
  if (state.gameTime >= boss.bossNextCharge && nearDist > 8) {
    boss.bossNextCharge = state.gameTime + 6 * cdMult;
    boss.bossCharging = true;
    boss.bossChargeTarget = nearest.mesh.position.clone();
    setBossAnimation(boss, "charge");
  }

  // ③ 충격파
  if (state.gameTime >= boss.bossNextWave) {
    boss.bossNextWave = state.gameTime + 4.5 * cdMult;
    boss.bossRestUntil = state.gameTime + 0.8 * cdMult;
    setBossAnimation(boss, "wave");
    const baseYaw = Math.atan2(dx, dz);
    for (let i = 0; i < 3; i += 1) {
      const waveYaw = baseYaw + i * (Math.PI * 2 / 3);
      const dirX = Math.sin(waveYaw);
      const dirZ = Math.cos(waveYaw);
      const wave = new THREE.Mesh(
        new THREE.SphereGeometry(0.8, 8, 8),
        new THREE.MeshBasicMaterial({ color: 0xff6600, transparent: true, opacity: 0.6, depthWrite: false }),
      );
      wave.position.set(boss.mesh.position.x + dirX * 3, 2, boss.mesh.position.z + dirZ * 3);
      wave.visible = i === 0;
      scene.add(wave);
      state.projectiles.push({
        mesh: wave, x: wave.position.x, z: wave.position.z,
        vx: dirX * 7, vz: dirZ * 7,
        range: 20, distTraveled: 0, farThreshold: Infinity, farMultiplier: 1,
        launchAt: state.gameTime + i * 0.18,
        damage: Math.round(1500 * dmgMult), ownerId: boss.id,
        projRadius: 1.5, isBossWave: true,
      });
    }
  }
}

function setBossAnimation(boss, type) {
  boss.bossAnim = type;
  boss.bossAnimStartedAt = state.gameTime;
  boss.bossAnimSeq = (boss.bossAnimSeq || 0) + 1;
  if (type === "slam" || type === "chargeHit") audio.play("explosion");
  else if (type === "wave") audio.play("projectileFire");
}

function playNetworkBossAttackCue(boss) {
  if (boss.bossAnim === "wave") {
    const yaw = boss.mesh.rotation.y;
    for (let i = 0; i < 3; i += 1) {
      const waveYaw = yaw + i * (Math.PI * 2 / 3);
      const dirX = Math.sin(waveYaw);
      const dirZ = Math.cos(waveYaw);
      const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.8, 8, 8),
        new THREE.MeshBasicMaterial({ color: 0xff6600, transparent: true, opacity: 0.6, depthWrite: false }),
      );
      mesh.position.set(boss.mesh.position.x + dirX * 3, 2, boss.mesh.position.z + dirZ * 3);
      mesh.visible = i === 0;
      scene.add(mesh);
      state.projectiles.push({
        mesh, x: mesh.position.x, z: mesh.position.z,
        vx: dirX * 7, vz: dirZ * 7,
        range: 20, distTraveled: 0, farThreshold: Infinity, farMultiplier: 1,
        launchAt: state.gameTime + i * 0.18, damage: 0, ownerId: boss.id,
        projRadius: 1.5, isBossWave: true, networkVisualOnly: true,
      });
    }
    audio.play("projectileFire");
  } else if (boss.bossAnim === "slam" || boss.bossAnim === "chargeHit") {
    const radius = boss.bossAnim === "slam" ? 5 : 4;
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.5, radius, 24),
      new THREE.MeshBasicMaterial({ color: 0xff4400, transparent: true, opacity: 0.5, side: THREE.DoubleSide, depthWrite: false }),
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(boss.mesh.position.x, 0.15, boss.mesh.position.z);
    scene.add(ring);
    state.effects.push({ mesh: ring, life: 0.5, maxLife: 0.5, type: "frostRing" });
    audio.play("explosion");
  }
}

function updateTakeDownRespawn() {
  if (!state.takedownMode) return;
  if (mpConfig && !mpConfig.isHost) return;
  for (const fighter of state.players) {
    if (!fighter.dead || fighter.isBoss) continue;
    if (fighter.tdRespawnAt && state.gameTime >= fighter.tdRespawnAt) {
      fighter.dead = false;
      fighter.mintIce = 0;
      fighter.mintFrozenUntil = 0;
      fighter.blueDash = null;
      fighter.blueKnockback = null;
      fighter.health = fighter.maxHealth;
      // Respawns refill ammo like the beta; Salmon has no auto reload and loses its floats on death.
      fighter.ammo = fighter.maxAmmo;
      fighter.mesh.visible = true;
      fighter.shadow.visible = true;
      fighter.healthBar.visible = true;
      const spawn = TD_SPAWNS[Math.floor(Math.random() * TD_SPAWNS.length)];
      fighter.mesh.position.set(spawn[0], 1.85, spawn[2]);
      fighter.shadow.position.set(fighter.mesh.position.x, 0.04, fighter.mesh.position.z);
      fighter.tdRespawnAt = 0;
      if (mpConfig?.isHost && fighter.networkId) {
        mp.relay("RESPAWN", {
          playerId: fighter.networkId,
          x: fighter.mesh.position.x,
          z: fighter.mesh.position.z,
        });
      }
    }
  }
}

function checkTakeDownEnd() {
  if (!state.takedownMode || state.gameOver) return;

  const boss = state.tdBoss;
  const bossKilled = boss && boss.dead;
  const timeUp = state.tdTimeLeft <= 0;

  if (bossKilled || timeUp) {
    state.gameOver = true;
    state.running = false;

    const fighters = state.players.filter((f) => !f.isBoss);
    fighters.sort((a, b) => b.tdScore - a.tdScore);
    const player = getPlayer();
    const playerRank = fighters.findIndex((f) => f.isPlayer) + 1;

    const coinRewards = [150, 100, 80, 60, 40, 30, 20, 10];
    const coinsEarned = coinRewards[playerRank - 1] || 10;
    const account = loadAccount();
    if (account) {
      if (CURRENT_SEASON.startsWith("alpha")) account.alphaSeasonParticipated = true;
      account.coins = (account.coins || 0) + coinsEarned;

      saveAccount(account);
    }

    const betaCreditsEarned = playerRank <= 4 ? grantBetaDailyWinReward(account) : 0;
    if (account && playerRank <= 4) saveAccount(account);
    const resultTag = playerRank <= 4 ? t("tdWin") : t("tdLose");
    audio.play(playerRank <= 4 ? "win" : "lose");
    resultTitle.textContent = bossKilled ? "💀 BOSS DOWN!" : t("tdTimeUp");
    resultBody.textContent = t("tdResultBody", resultTag, playerRank, player ? player.tdScore : 0, coinsEarned, "");
    const statsLines = [];
    if (player) {
      statsLines.push(t("tdBossDmg", player.tdBossDmg));
      statsLines.push(t("tdKills", player.tdKills));
    }
    if (betaCreditsEarned) statsLines.push(t("winRewardStar", betaCreditsEarned));
    resultStats.textContent = statsLines.join("  |  ");
    resultStreak.style.display = "none";
    resultOverlay.style.display = "flex";
    tdHud.classList.add("hidden");
    audio.play("close");
    tdMapOverlay.classList.add("hidden");
    tdMapOpen = false;
    document.exitPointerLock?.();
    // 멀티플레이어 종료 정리
    if (mpConfig) {
      mp.disconnect();
      mpConfig = null;
    }
  }
}

// ── Multiplayer sync ─────────────────────────────────────────────────────
function syncMp(dt) {
  mpLastSync += dt;
  mpBossLastSync += dt;
  const sendPlayerState = mpLastSync >= MP_SYNC_INTERVAL;
  const sendBossState = mpBossLastSync >= MP_BOSS_SYNC_INTERVAL;
  if (!sendPlayerState && !sendBossState) return;

  const player = getPlayer();
  if (player && sendPlayerState) {
    const elapsed = Math.max(mpLastSync, MP_SYNC_INTERVAL);
    const x = player.mesh.position.x;
    const z = player.mesh.position.z;
    const vx = mpLastSentPosition ? (x - mpLastSentPosition.x) / elapsed : 0;
    const vz = mpLastSentPosition ? (z - mpLastSentPosition.z) / elapsed : 0;
    mpLastSentPosition = { x, z };
    mpLastSync %= MP_SYNC_INTERVAL;
    mp.relay("PSTATE", {
      x,
      z,
      yaw: player.mesh.rotation.y,
      vx,
      vz,
      health: player.health,
      dead: !!player.dead,
    });
  }
  if (sendBossState) mpBossLastSync %= MP_BOSS_SYNC_INTERVAL;
  if (sendBossState && mpConfig.isHost && state.tdBoss) {
    const b = state.tdBoss;
    mp.relay("BSTATE", {
      x: b.mesh.position.x,
      z: b.mesh.position.z,
      yaw: b.mesh.rotation.y,
      health: b.health,
      dead: !!b.dead,
      timeLeft: state.tdTimeLeft,
      anim: b.bossAnim,
      animSeq: b.bossAnimSeq || 0,
      animTime: Math.max(0, state.gameTime - (b.bossAnimStartedAt || 0)),
      players: state.players.filter((f) => !f.isBoss && f.networkId).map((f) => ({
        id: f.networkId,
        x: f.mesh.position.x,
        z: f.mesh.position.z,
        health: f.health,
        dead: !!f.dead,
        score: f.tdScore,
        bossDmg: f.tdBossDmg,
        kills: f.tdKills,
      })),
    });
  } else if (sendBossState && mpConfig.isHost && mpConfig.mode === "showdown") {
    mp.relay("SSTATE", {
      players: state.players.map((f) => ({
        id: f.networkId ?? f.syncId,
        characterType: f.characterType,
        x: f.mesh.position.x,
        z: f.mesh.position.z,
        yaw: f.mesh.rotation.y,
        health: f.health,
        dead: !!f.dead,
      })).filter((f) => f.id),
      deathOrder: state.deathOrder
        .map((fighterId) => {
          const fighter = state.players.find((f) => f.id === fighterId);
          return fighter?.networkId ?? fighter?.syncId;
        })
        .filter(Boolean),
    });
  } else if (sendBossState && mpConfig.isHost && mpConfig.mode === "soccer" && state.soccerBall) {
    mp.relay("SKSTATE", {
      ballX: state.soccerBall.position.x,
      ballZ: state.soccerBall.position.z,
      ballVx: state.soccerBallVelocity.x,
      ballVz: state.soccerBallVelocity.y,
      score: state.soccerScore,
      endsAt: state.soccerEndsAt,
      players: state.players.slice(0, 6).map((f) => ({
        id: f.networkId ?? f.syncId,
        x: f.mesh.position.x,
        z: f.mesh.position.z,
        yaw: f.mesh.rotation.y,
        health: f.health,
        dead: !!f.dead,
      })).filter((f) => f.id),
    });
  } else if (sendBossState && mpConfig.isHost && mpConfig.mode === "chopwood" && state.teams) {
    mp.relay("CWSTATE", {
      treeA: state.teams.a.tree.health,
      treeB: state.teams.b.tree.health,
      players: state.players.map((f) => ({
        id: f.networkId ?? f.syncId,
        x: f.mesh.position.x,
        z: f.mesh.position.z,
        yaw: f.mesh.rotation.y,
        health: f.health,
        dead: !!f.dead,
        axeLevel: f.axeLevel,
      })).filter((f) => f.id),
    });
  }
}

function broadcastBossDefeated() {
  if (!mpConfig?.isHost || !state.tdBoss) return;
  mp.relay("BOSS_DEFEATED", {
    x: state.tdBoss.mesh.position.x,
    z: state.tdBoss.mesh.position.z,
    timeLeft: state.tdTimeLeft,
    players: state.players.filter((f) => !f.isBoss && f.networkId).map((f) => ({
      id: f.networkId,
      health: f.health,
      dead: !!f.dead,
      score: f.tdScore,
      bossDmg: f.tdBossDmg,
      kills: f.tdKills,
    })),
  });
}

function setupMpHandlers() {
  mp.on("RELAY", (msg) => {
    if (SEASON_ENGINE && ["S7_ULTIMATE","S7_ATTACK"].includes(msg.relayType)) {
      const f=msg.id==null?mpNetFighters[msg.fromId]:state.players.find(f=>(f.syncId??f.id)===msg.id);
      if(!f||!Number.isFinite(msg.yaw))return; f.yaw=msg.yaw;
      f.seasonAimPoint=Number.isFinite(msg.aimX)&&Number.isFinite(msg.aimZ)?{x:msg.aimX,z:msg.aimZ}:null;
      if(msg.relayType==="S7_ULTIMATE")getSeasonCombat().cast(f,true);else getSeasonCombat().fire(f,true);return;
    }
    if (msg.relayType === "PSTATE") {
      const f = mpNetFighters[msg.fromId];
      if (!f || !Number.isFinite(msg.x) || !Number.isFinite(msg.z) || !Number.isFinite(msg.yaw)) return;
      if (mpConfig?.isHost && msg.dead && !f.dead) return;
      f.netTargetX = msg.x;
      f.netTargetZ = msg.z;
      f.netTargetYaw = msg.yaw;
      f.netVelocityX = Number.isFinite(msg.vx) ? msg.vx : 0;
      f.netVelocityZ = Number.isFinite(msg.vz) ? msg.vz : 0;
      f.netReceivedAt = performance.now() / 1000;
      if (!f.netStateReady) {
        f.netStateReady = true;
        f.mesh.position.set(msg.x, 1.85, msg.z);
        f.shadow.position.set(msg.x, f.shadow.position.y, msg.z);
        f.mesh.rotation.y = msg.yaw;
      }
    } else if (msg.relayType === "ATTACK") {
      const f = mpNetFighters[msg.fromId];
      if (f) playNetworkAttack(f, msg);
    } else if (msg.relayType === "BOSS_DEFEATED" && !mpConfig?.isHost) {
      const b = state.tdBoss;
      if (!b) return;
      b.health = 0;
      b.dead = true;
      b.mesh.position.x = Number.isFinite(msg.x) ? msg.x : b.mesh.position.x;
      b.mesh.position.z = Number.isFinite(msg.z) ? msg.z : b.mesh.position.z;
      b.mesh.visible = false;
      b.shadow.visible = false;
      if (b.healthBar) b.healthBar.visible = false;
      if (Number.isFinite(msg.timeLeft)) state.tdTimeLeft = msg.timeLeft;
      for (const playerState of msg.players || []) {
        const f = playerState.id === mp.myId ? getPlayer() : mpNetFighters[playerState.id];
        if (!f) continue;
        f.health = playerState.health;
        f.tdScore = playerState.score;
        f.tdBossDmg = playerState.bossDmg;
        f.tdKills = playerState.kills;
      }
    } else if (msg.relayType === "RESPAWN" && !mpConfig?.isHost) {
      const f = msg.playerId === mp.myId ? getPlayer() : mpNetFighters[msg.playerId];
      if (!f || !Number.isFinite(msg.x) || !Number.isFinite(msg.z)) return;
      f.dead = false;
      f.mintIce = 0;
      f.mintFrozenUntil = 0;
      f.blueDash = null;
      f.blueKnockback = null;
      f.health = f.maxHealth;
      f.tdRespawnAt = 0;
      f.mesh.visible = true;
      f.shadow.visible = true;
      if (f.healthBar) f.healthBar.visible = true;
      f.mesh.position.set(msg.x, 1.85, msg.z);
      f.shadow.position.set(msg.x, 0.04, msg.z);
      if (f.isPlayer) {
        mpLastSentPosition = { x: msg.x, z: msg.z };
        state.feedback.hitFlashUntil = 0;
        state.lowHealthAlerted = false;
      }
    } else if (msg.relayType === "BSTATE" && !mpConfig?.isHost) {
      const b = state.tdBoss;
      if (!b) return;
      b.mesh.position.x = msg.x;
      b.mesh.position.z = msg.z;
      b.shadow.position.x = msg.x;
      b.shadow.position.z = msg.z;
      if (Number.isFinite(msg.yaw)) b.mesh.rotation.y = msg.yaw;
      b.health = msg.health;
      if (Number.isFinite(msg.animSeq) && (msg.animSeq !== b.bossAnimSeq || msg.anim !== b.bossAnim)) {
        const isNewAttack = msg.animSeq !== b.bossAnimSeq;
        b.bossAnimSeq = msg.animSeq;
        b.bossAnim = msg.anim || "idle";
        b.bossAnimStartedAt = state.gameTime - (Number.isFinite(msg.animTime) ? msg.animTime : 0);
        if (isNewAttack) playNetworkBossAttackCue(b);
      }
      if (msg.dead && !b.dead) { b.dead = true; }
      state.tdTimeLeft = msg.timeLeft;
      for (const playerState of msg.players || []) {
        const f = playerState.id === mp.myId ? getPlayer() : mpNetFighters[playerState.id];
        if (!f) continue;
        const wasDead = f.dead;
        const previousHealth = f.health;
        f.health = playerState.health;
        f.tdScore = playerState.score;
        f.tdBossDmg = playerState.bossDmg;
        f.tdKills = playerState.kills;
        if (f.isPlayer && playerState.health < previousHealth) {
          audio.play("damaged");
          state.feedback.hitFlashUntil = state.gameTime + 0.18;
        }
        if (playerState.dead !== f.dead) {
          f.dead = playerState.dead;
          f.mesh.visible = !f.dead;
          f.shadow.visible = !f.dead;
          if (f.healthBar) f.healthBar.visible = !f.dead;
          if (wasDead && !f.dead && Number.isFinite(playerState.x) && Number.isFinite(playerState.z)) {
            f.mesh.position.set(playerState.x, 1.85, playerState.z);
            f.shadow.position.set(playerState.x, 0.04, playerState.z);
          }
        }
      }
    } else if (msg.relayType === "TD_DAMAGE" && mpConfig?.isHost) {
      const attacker = mpNetFighters[msg.fromId];
      if (!attacker || attacker.dead) return;
      const target = msg.target === "boss"
        ? state.tdBoss
        : state.players.find((f) => f.networkId === msg.target);
      if (!target || target.dead || target.networkId === msg.fromId) return;
      const maxDamage = Math.max(3500, CHARACTERS[attacker.characterType]?.healCircleDamage || 0);
      applyDamage(target, Math.min(Math.max(0, Number(msg.amount) || 0), maxDamage), attacker);
    } else if (msg.relayType === "SD_DAMAGE" && mpConfig?.isHost && ["showdown", "soccer"].includes(mpConfig.mode)) {
      const attacker = mpNetFighters[msg.fromId];
      const target = state.players.find((f) => (f.networkId ?? f.syncId) === msg.target);
      if (!attacker || attacker.dead || !target || target.dead || (target.networkId ?? target.syncId) === msg.fromId) return;
      const maxDamage = Math.max(3500, CHARACTERS[attacker.characterType]?.healCircleDamage || 0);
      applyDamage(target, Math.min(Math.max(0, Number(msg.amount) || 0), maxDamage), attacker);
    } else if (msg.relayType === "SK_END" && !mpConfig?.isHost && mpConfig?.mode === "soccer") {
      if (msg.winningTeam === "blue" || msg.winningTeam === "red") endSoccerKick(msg.winningTeam, false);
    } else if (msg.relayType === "SKSTATE" && !mpConfig?.isHost && mpConfig?.mode === "soccer") {
      if (state.soccerBall && Number.isFinite(msg.ballX) && Number.isFinite(msg.ballZ)) {
        state.soccerBall.position.set(msg.ballX, 0.7, msg.ballZ);
        state.soccerBallVelocity.set(Number(msg.ballVx) || 0, Number(msg.ballVz) || 0);
      }
      if (Array.isArray(msg.score) && msg.score.length >= 2) {
        state.soccerScore = [Math.max(0, Number(msg.score[0]) || 0), Math.max(0, Number(msg.score[1]) || 0)];
      }
      if (Number.isFinite(msg.endsAt)) state.soccerEndsAt = msg.endsAt;
      for (const playerState of msg.players || []) {
        const fighter = playerState.id === mp.myId ? getPlayer() : mpNetFighters[playerState.id];
        if (!fighter) continue;
        fighter.health = Math.max(0, Math.min(fighter.maxHealth, Number(playerState.health) || 0));
        fighter.dead = !!playerState.dead;
        fighter.mesh.visible = !fighter.dead;
        fighter.shadow.visible = !fighter.dead;
        if (fighter.healthBar) fighter.healthBar.visible = !fighter.dead;
        if (!fighter.isPlayer && Number.isFinite(playerState.x) && Number.isFinite(playerState.z)) {
          fighter.netTargetX = playerState.x;
          fighter.netTargetZ = playerState.z;
          fighter.netTargetYaw = Number(playerState.yaw) || 0;
          fighter.netVelocityX = 0;
          fighter.netVelocityZ = 0;
          fighter.netReceivedAt = performance.now() / 1000;
          fighter.netStateReady = true;
        }
      }
    } else if (msg.relayType === "CWSTATE" && !mpConfig?.isHost && mpConfig?.mode === "chopwood") {
      if (state.teams) {
        state.teams.a.tree.health = Math.max(0, Number(msg.treeA) || 0);
        state.teams.b.tree.health = Math.max(0, Number(msg.treeB) || 0);
      }
      for (const playerState of msg.players || []) {
        const fighter = playerState.id === mp.myId ? getPlayer() : mpNetFighters[playerState.id];
        if (!fighter) continue;
        fighter.health = Math.max(0, Math.min(fighter.maxHealth, Number(playerState.health) || 0));
        fighter.dead = !!playerState.dead;
        fighter.axeLevel = Math.max(0, Math.min(9, Number(playerState.axeLevel) || 0));
        fighter.mesh.visible = !fighter.dead;
        fighter.shadow.visible = !fighter.dead;
        if (fighter.healthBar) fighter.healthBar.visible = !fighter.dead;
        if (fighter.axeIndicator) fighter.axeIndicator.material.color.setHex(AXE_GRADES[fighter.axeLevel].color);
        if (!fighter.isPlayer && Number.isFinite(playerState.x) && Number.isFinite(playerState.z)) {
          fighter.netTargetX = playerState.x;
          fighter.netTargetZ = playerState.z;
          fighter.netTargetYaw = Number(playerState.yaw) || 0;
          fighter.netVelocityX = 0;
          fighter.netVelocityZ = 0;
          fighter.netReceivedAt = performance.now() / 1000;
          fighter.netStateReady = true;
        }
      }
    } else if (msg.relayType === "SSTATE" && !mpConfig?.isHost && mpConfig?.mode === "showdown") {
      for (const playerState of msg.players || []) {
        let fighter = playerState.id === mp.myId ? getPlayer() : mpNetFighters[playerState.id];
        if (!fighter && String(playerState.id).startsWith("bot-")) {
          const botIndex = Number(String(playerState.id).slice(4)) || state.players.length;
          fighter = makeFighter({
            id: 1000 + state.players.length,
            name: `AI ${botIndex + 1}`,
            characterType: playerState.characterType || ROSTER[botIndex % ROSTER.length],
            isPlayer: false,
            position: new THREE.Vector3(playerState.x || 0, 1.85, playerState.z || 0),
            yaw: playerState.yaw || 0,
          });
          fighter.syncId = playerState.id;
          fighter.isNetworkPlayer = true;
          mpNetFighters[playerState.id] = fighter;
          state.players.push(fighter);
        }
        if (!fighter) continue;
        const previousHealth = fighter.health;
        const wasDead = fighter.dead;
        fighter.health = Math.max(0, Math.min(fighter.maxHealth, Number(playerState.health) || 0));
        fighter.dead = !!playerState.dead;
        fighter.mesh.visible = !fighter.dead;
        fighter.shadow.visible = !fighter.dead;
        if (fighter.healthBar) fighter.healthBar.visible = !fighter.dead;
        if (Number.isFinite(playerState.x) && Number.isFinite(playerState.z) && Number.isFinite(playerState.yaw)) {
          fighter.netTargetX = playerState.x;
          fighter.netTargetZ = playerState.z;
          fighter.netTargetYaw = playerState.yaw;
          fighter.netVelocityX = 0;
          fighter.netVelocityZ = 0;
          fighter.netReceivedAt = performance.now() / 1000;
          fighter.netStateReady = true;
        }
        if (fighter.isPlayer && fighter.health < previousHealth) {
          audio.play("damaged");
          state.feedback.hitFlashUntil = state.gameTime + 0.18;
        }
        if (!wasDead && fighter.dead) {
          const tone = fighter.isPlayer ? "defeat" : "victory";
          addKillFeed(fighter.isPlayer ? "처치되었습니다" : `${fighter.name} 처치`, null, null, tone);
          state.resultRevealAt = Math.max(state.resultRevealAt, state.gameTime + 3);
          audio.play("kill");
          if (fighter.isPlayer && !state.outcomeSfxPlayed) {
            state.outcomeSfxPlayed = true;
            audio.play("lose");
          }
        }
      }
      if (Array.isArray(msg.deathOrder)) {
        state.deathOrder = msg.deathOrder
          .map((syncId) => state.players.find((f) => (f.networkId ?? f.syncId) === syncId)?.id)
          .filter((id) => id !== undefined);
      }
    }
  });

  mp.on("PLAYER_LEFT", ({ playerId }) => {
    const f = mpNetFighters[playerId];
    if (f) {
      scene.remove(f.mesh);
      scene.remove(f.shadow);
      state.players = state.players.filter((fighter) => fighter !== f);
    }
    delete mpNetFighters[playerId];
  });

  mp.on("HOST_CHANGED", ({ hostId, players }) => {
    if (!mpConfig) return;
    const becameHost = hostId === mp.myId;
    mpConfig.hostId = hostId;
    mpConfig.isHost = becameHost;
    if (Array.isArray(players)) mpConfig.players = players;
    if (becameHost) {
      mpLastSync = MP_SYNC_INTERVAL;
      mpBossLastSync = MP_BOSS_SYNC_INTERVAL;
      mpLastSentPosition = null;
    }
    showMultiplayerToast(becameHost ? "호스트를 이어받았습니다." : "새 호스트가 지정되었습니다.");
  });

  mp.on("DISCONNECTED", () => {
    Object.values(mpNetFighters).forEach((f) => { f.isNetworkPlayer = false; f.botDifficulty = 1; });
    Object.keys(mpNetFighters).forEach((k) => delete mpNetFighters[k]);
    mpConfig = null;
  });
}

function showMultiplayerToast(message) {
  const el = document.createElement("div");
  el.textContent = message;
  el.style.cssText = "position:fixed;bottom:120px;left:50%;transform:translateX(-50%);background:#24170f;color:#ffd37a;padding:10px 20px;border:1px solid #8a6336;border-radius:10px;font-weight:700;z-index:9999;pointer-events:none";
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2500);
}

function updateNetworkPlayers(dt) {
  const now = performance.now() / 1000;
  for (const f of Object.values(mpNetFighters)) {
    // 첫 SSTATE 패킷을 받기 전에도 봇을 숨기지 않는다.
    // 전투 시작 직후 AI가 전부 사라지고 공격만 남는 현상을 막는다.
    if (f.syncId?.startsWith("bot-") && !f.dead && !f.netStateReady) {
      const player = getPlayer();
      if (player) {
        const dx = f.mesh.position.x - player.mesh.position.x;
        const dz = f.mesh.position.z - player.mesh.position.z;
        const distance = Math.hypot(dx, dz);
        if (distance > 14) {
          const scale = 14 / distance;
          f.mesh.position.x = player.mesh.position.x + dx * scale;
          f.mesh.position.z = player.mesh.position.z + dz * scale;
        }
        f.mesh.visible = true;
        f.shadow.visible = true;
        if (f.healthBar) f.healthBar.visible = true;
      }
    }
    if (!f.netStateReady || f.dead) continue;
    const age = Math.min(Math.max(0, now - f.netReceivedAt), MP_MAX_PREDICTION);
    const targetX = f.netTargetX + f.netVelocityX * age;
    const targetZ = f.netTargetZ + f.netVelocityZ * age;
    const dx = targetX - f.mesh.position.x;
    const dz = targetZ - f.mesh.position.z;
    const distance = Math.hypot(dx, dz);
    const blend = distance > 6 ? 1 : 1 - Math.exp(-24 * dt);
    f.mesh.position.x += dx * blend;
    f.mesh.position.z += dz * blend;
    f.mesh.position.y = 1.85;
    f.mesh.rotation.y = moveAngleToward(f.mesh.rotation.y, f.netTargetYaw, dt * 20);
    f.shadow.position.x = f.mesh.position.x;
    f.shadow.position.z = f.mesh.position.z;
    if (f.syncId?.startsWith("bot-") && !f.dead) {
      const player = getPlayer();
      if (player) {
        const dx = f.mesh.position.x - player.mesh.position.x;
        const dz = f.mesh.position.z - player.mesh.position.z;
        const distance = Math.hypot(dx, dz);
        const maxDistance = 14;
        if (distance > maxDistance) {
          const scale = maxDistance / distance;
          f.mesh.position.x = player.mesh.position.x + dx * scale;
          f.mesh.position.z = player.mesh.position.z + dz * scale;
          f.netTargetX = f.mesh.position.x;
          f.netTargetZ = f.mesh.position.z;
        }
        f.mesh.visible = true;
        f.shadow.visible = true;
        if (f.healthBar) f.healthBar.visible = true;
      }
    }
  }
}

function playNetworkAttack(fighter, msg) {
  if (SEASON_ENGINE) {if(Number.isFinite(msg.yaw)){fighter.yaw=msg.yaw;fighter.seasonAimPoint=Number.isFinite(msg.aimX)&&Number.isFinite(msg.aimZ)?{x:msg.aimX,z:msg.aimZ}:null;getSeasonCombat().fire(fighter,true);}return;}
  if (fighter.dead || !Number.isFinite(msg.yaw)) return;
  fighter.yaw = msg.yaw;
  fighter.netTargetYaw = msg.yaw;
  fighter.attackSwing = 1;
  fighter.attackAnimTime = 0;
  fighter.lastCombatTime = state.gameTime;

  if (fighter.characterType === "pink") {
    const charDef = CHARACTERS.pink;
    const range = charDef.healCircleRange;
    createHealCircleEffect(fighter.mesh.position.x, fighter.mesh.position.z, range);
    audio.play("attack");
    return;
  }

  const ammo = fighter.ammo;
  const nextAttackAt = fighter.nextAttackAt;
  const scheduledHitCount = state.scheduledHits.length;
  const projectileCount = state.projectiles.length;
  fighter.ammo = Math.max(1, fighter.ammo);
  fighter.nextAttackAt = -Infinity;
  if (fighter.characterType === "purple" && Number.isFinite(msg.attackIndex)) {
    fighter.attackIndex = Math.max(0, msg.attackIndex - 1);
  }
  beginAttackCore(fighter);
  state.scheduledHits.splice(scheduledHitCount);
  for (let i = projectileCount; i < state.projectiles.length; i += 1) {
    state.projectiles[i].networkVisualOnly = true;
  }
  fighter.ammo = ammo;
  fighter.nextAttackAt = nextAttackAt;
  const isMelee = fighter.characterType === "red" || fighter.characterType === "crimson";
  audio.play(isMelee ? "attack" : "projectileFire");
}

function updateMatchmakingUI() {
  const list = mp.roomPlayers;
  matchmakingStatus.textContent = t("mmWaiting", list.length);
  matchmakingPlayersList.innerHTML = list.map((p) => `
    <div class="mm-player-row${p.id === mp.myId ? " me" : ""}">
      <span class="mm-player-name">${p.nickname}${p.id === mp.myId ? ` ${t("mmMe")}` : ""}</span>
      <span class="mm-player-char">${p.charType}</span>
    </div>`).join("");
}

async function enterMatchmaking(mode = "takedown") {
  const account = loadAccount();
  if (!account) return;
  pauseLobbyBgm();

  audio.play("open");
  matchmakingOverlay.classList.remove("hidden");
  document.querySelector("#matchmaking-overlay h2").textContent = mode === "showdown"
    ? t("mmShowdownTitle")
    : mode === "chopwood" ? `${t("chopWood")} 매칭`
    : mode === "soccer" ? "SOCCER KICK 매칭" : t("mmTitle");
  matchmakingStatus.textContent = t("mmConnecting");
  matchmakingCountdown.classList.add("hidden");
  matchmakingCountdown.textContent = "";
  matchmakingPlayersList.innerHTML = "";

  try {
    await mp.connect(
      account.nickname,
      state.selectedCharacter,
      mode,
      -1, // The server chooses one map for every participant in the room.
    );
  } catch (e) {
    matchmakingStatus.textContent = t("mmConnFail", e.message);
    return;
  }

  updateMatchmakingUI();

  mp.on("ROOM_JOINED", () => { audio.play("matchFound"); updateMatchmakingUI(); });
  mp.on("PLAYER_JOINED", () => { audio.play("matchFound"); updateMatchmakingUI(); });
  mp.on("PLAYER_LEFT", () => updateMatchmakingUI());

  mp.on("COUNTDOWN", ({ seconds }) => {
    audio.play("countdownTick");
    matchmakingCountdown.classList.remove("hidden");
    matchmakingCountdown.textContent = seconds > 0 ? t("mmCountdown", seconds) : t("mmCountdownGo");
  });

  mp.on("COUNTDOWN_CANCELLED", () => {
    matchmakingCountdown.classList.add("hidden");
    matchmakingCountdown.textContent = "";
    updateMatchmakingUI();
  });

  mp.on("GAME_START", async (data) => {
    audio.play("close");
    matchmakingOverlay.classList.add("hidden");
    mpConfig = { players: data.players, isHost: mp.isHost, hostId: data.hostId, spawnSeed: data.spawnSeed, mapId:data.mapId, mode: data.mode ?? mode };
    setupMpHandlers();
    await initAudio();
    audio.play("close");
    modeSelector.classList.add("hidden");
    startBattleBtn.classList.remove("hidden");
    if (mpConfig.mode === "showdown") {
      state.currentMapId = Number.isInteger(data.mapId) ? data.mapId % MAP_POOL.length : 0;
      resetGame();
    } else if (mpConfig.mode === "chopwood") {
      startChopWood();
    } else if (mpConfig.mode === "soccer") {
      startSoccerKick();
    } else {
      startTakeDown();
    }
  });

  mp.on("DISCONNECTED", () => {
    matchmakingStatus.textContent = t("mmDisconnected");
  });
}

function startChopWood() {
  selectMainEventMap();
  seasonCombat?.clear(); state.gemGrabMode=false; state.knockoutMode=false; state.knockoutMatch=null; knockoutBgm.pause();

  document.body.classList.remove("lobby-active");
  messageOverlay.style.display = "none";
  resultOverlay.style.display = "none";
  audio.play("gameStart");
  stopAllBgm();
  crosshairEl.classList.remove("hidden");
  crosshairEl.style.visibility = "visible";
  clock.getDelta();
  battleMapGroup.visible = false;
  trainingMapGroup.visible = false;
  showdownMapGroup.visible = false;
  chopWoodMapGroup.visible = true;
  takedownMapGroup.visible = false;
  soccerMapGroup.visible = false;
  scene.background = new THREE.Color(0xc98353);
  scene.fog.color.set(0xc98353);
  state.chopWoodMode = true;
  state.goldRushMode = false;
  state.goldRushItems.forEach((item) => disposeSceneObject(item.mesh));
  state.goldRushItems = [];
  state.malfunctionZones.forEach((zone) => disposeSceneObject(zone.mesh));
  state.malfunctionZones = [];
  state.ivoryZones.forEach((zone) => disposeSceneObject(zone.mesh));
  state.ivoryZones = [];
  state.mintZones.forEach((zone) => disposeSceneObject(zone.mesh));
  state.mintZones = [];
  state.takedownMode = false;
  state.tdBoss = null;
  tdHud.classList.add("hidden");
  state.trainingMode = false;
  state.mode = "chopwood";
  mapNameEl.textContent = t("chopWood");
  mapNameEl.classList.remove("hidden");

  state.gameTime = 0;
  emoteCooldownUntil.fill(0); // gameTime이 0으로 돌아가므로 쿨다운도 같이 초기화해야 한다
  state.freezeUntil = 5;
  state.lowHealthAlerted = false;
  state.lastZonePhase = null;
  state.wasInBush = false;
  state.running = true;
  state.gameOver = false;
  state.mouseHeld = false;
  state.scheduledHits = [];
  state.projectiles.forEach((p) => scene.remove(p.mesh));
  state.projectiles = [];
  state.deathOrder = [];
  state.effects.forEach((effect) => disposeSceneObject(effect.mesh, {
    disposeMaps: effect.type === "damagePopup" || effect.type === "emote",
  }));
  state.effects = [];
  state.splashAccum = {};
  state.feedback.hitFlashUntil = 0;
  state.feedback.warningPulseUntil = 0;
  state.mobileMove.x = 0;
  state.mobileMove.y = 0;
  state.mobileMove.active = false;
  state.mobileMove.pointerId = null;
  mobileJoystickThumb.style.transform = "translate(-50%, -50%)";
  state.safeCenter.set(0, 0);

  createChopWoodMap();
  mapNameEl.textContent = `${t("chopWood")} · ${ui(chopWoodMapGroup.userData.eventMapName)}`;

  state.solids = state.battleSolids;
  state.lakeRects = state.battleLakeRects;
  state.bushes = state.battleBushes;

  initChopWoodPlayers();
  rebuildAmmoPips();
  updateHud();
}

const zoneRing = (() => {
  const geometry = new THREE.RingGeometry(0.96, 1.0, 96);
  const material = new THREE.MeshBasicMaterial({
    color: 0x5dea6a,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.9,
  });
  const ring = new THREE.Mesh(geometry, material);
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.08;
  scene.add(ring);

  const wall = new THREE.Mesh(
    new THREE.CylinderGeometry(1, 1, 12, 96, 1, true),
    new THREE.MeshBasicMaterial({
      color: 0x4ac75a,
      transparent: true,
      opacity: 0.08,
      side: THREE.DoubleSide,
    }),
  );
  wall.position.y = 6;
  scene.add(wall);
  return { ring, wall };
})();

const attackAimIndicator = createAttackAimIndicator();

function addIvorySprinkles(parent, radius, y = 0.12, ground = false) {
  const colors = [0xff5f6d, 0x4cc9f0, 0xffc857, 0x9b5de5, 0x55d66b];
  for (let i = 0; i < 12; i += 1) {
    const angle = (i / 12) * Math.PI * 2;
    const distance = radius * (ground ? 0.35 + (i % 4) * 0.14 : 0.55 + (i % 3) * 0.12);
    const sprinkle = new THREE.Mesh(
      new THREE.BoxGeometry(ground ? 0.16 : 0.12, ground ? 0.035 : 0.08, ground ? 0.045 : 0.035),
      new THREE.MeshStandardMaterial({ color: colors[i % colors.length], roughness: 0.45 }),
    );
    sprinkle.position.set(Math.cos(angle) * distance, y, Math.sin(angle) * distance);
    sprinkle.rotation.y = angle + i * 0.7;
    parent.add(sprinkle);
  }
}

function createIvoryScoopMesh() {
  const group = new THREE.Group();
  const scoop = new THREE.Mesh(
    new THREE.SphereGeometry(0.42, 16, 12),
    new THREE.MeshStandardMaterial({ color: 0xffffe8, roughness: 0.55, emissive: 0x173b42, emissiveIntensity: 0.08 }),
  );
  addIvorySprinkles(scoop, 0.4, 0.18);
  group.add(scoop);
  return group;
}

function createGreenAimIndicator() {
  const group = new THREE.Group();
  const range = CHARACTERS.green.boomerangRange;
  const halfAngle = 15 * (Math.PI / 180); // 15° = half of 30°

  // Fan fill (ShapeGeometry in XZ plane via rotation)
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  const segments = 24;
  for (let i = 0; i <= segments; i += 1) {
    const a = -halfAngle + (i / segments) * halfAngle * 2;
    shape.lineTo(Math.sin(a) * range, Math.cos(a) * range);
  }
  shape.lineTo(0, 0);
  const fanMesh = new THREE.Mesh(
    new THREE.ShapeGeometry(shape),
    new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.13,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
  );
  fanMesh.rotation.x = Math.PI / 2;
  fanMesh.position.y = 0.08;
  group.add(fanMesh);

  // Arc outline
  const arcPts = [];
  for (let i = 0; i <= 32; i += 1) {
    const a = -halfAngle + (i / 32) * halfAngle * 2;
    arcPts.push(new THREE.Vector3(Math.sin(a) * range, 0.09, Math.cos(a) * range));
  }
  const arcLine = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(arcPts),
    new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55 }),
  );
  group.add(arcLine);

  // Side lines
  [-halfAngle, halfAngle].forEach((a) => {
    const sideLine = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0.09, 0),
        new THREE.Vector3(Math.sin(a) * range, 0.09, Math.cos(a) * range),
      ]),
      new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55 }),
    );
    group.add(sideLine);
  });

  group.renderOrder = 4;
  group.visible = false;
  group.userData = { fanMesh };
  scene.add(group);
  return group;
}

const greenAimIndicator = createGreenAimIndicator();

function createBlueAimIndicator() {
  const group = new THREE.Group();
  const range = CHARACTERS.blue.bulletRange;

  const beam = new THREE.Mesh(
    new THREE.PlaneGeometry(1, range),
    new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
  );
  beam.rotation.x = -Math.PI / 2;
  beam.position.set(0, 0.08, range * 0.5);
  group.add(beam);

  // 사거리 끝 원형 마커
  const dot = new THREE.Mesh(
    new THREE.CircleGeometry(0.3, 12),
    new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.50,
      depthWrite: false,
    }),
  );
  dot.rotation.x = -Math.PI / 2;
  dot.position.set(0, 0.08, range);
  group.add(dot);

  group.renderOrder = 4;
  group.visible = false;
  group.userData = { beam, dot };
  scene.add(group);
  return group;
}

function createOrangeAimIndicator() {
  const group = new THREE.Group();
  const range = CHARACTERS.orange.bombRange;

  const beam = new THREE.Mesh(
    new THREE.PlaneGeometry(1, range),
    new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.2,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
  );
  beam.rotation.x = -Math.PI / 2;
  beam.position.set(0, 0.08, range * 0.5);
  group.add(beam);

  const dot = new THREE.Mesh(
    new THREE.CircleGeometry(0.4, 12),
    new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
    }),
  );
  dot.rotation.x = -Math.PI / 2;
  dot.position.set(0, 0.08, range);
  group.add(dot);

  group.renderOrder = 4;
  group.visible = false;
  group.userData = { beam, dot };
  scene.add(group);
  return group;
}

const blueAimIndicator = createBlueAimIndicator();
const orangeAimIndicator = createOrangeAimIndicator();

function createIvoryAimIndicator() {
  const group = new THREE.Group();
  const range = CHARACTERS.ivory.iceCreamRange;
  const radius = CHARACTERS.ivory.iceCreamZoneRadius;
  const materialOptions = {
    color: 0xffffff,
    transparent: true,
    side: THREE.DoubleSide,
    depthWrite: false,
  };

  const beam = new THREE.Mesh(
    new THREE.PlaneGeometry(0.55, range),
    new THREE.MeshBasicMaterial({ ...materialOptions, opacity: 0.2 }),
  );
  beam.rotation.x = -Math.PI / 2;
  beam.position.set(0, 0.08, range * 0.5);
  group.add(beam);

  const landingFill = new THREE.Mesh(
    new THREE.CircleGeometry(radius, 40),
    new THREE.MeshBasicMaterial({ ...materialOptions, opacity: 0.08 }),
  );
  landingFill.rotation.x = -Math.PI / 2;
  landingFill.position.set(0, 0.085, range);
  group.add(landingFill);

  const landingRing = new THREE.Mesh(
    new THREE.RingGeometry(Math.max(0.1, radius - 0.14), radius, 40),
    new THREE.MeshBasicMaterial({ ...materialOptions, opacity: 0.5 }),
  );
  landingRing.rotation.x = -Math.PI / 2;
  landingRing.position.set(0, 0.09, range);
  group.add(landingRing);

  group.renderOrder = 4;
  group.visible = false;
  group.userData = { beam, landingFill, landingRing };
  scene.add(group);
  return group;
}

const ivoryAimIndicator = createIvoryAimIndicator();

function createChartreuseAimIndicator() {
  const group = new THREE.Group();
  const range = CHARACTERS.chartreuse.chartreuseRange;
  const materialOptions = {
    color: 0xffffff,
    transparent: true,
    side: THREE.DoubleSide,
    depthWrite: false,
  };

  const beam = new THREE.Mesh(
    new THREE.PlaneGeometry(0.7, range),
    new THREE.MeshBasicMaterial({ ...materialOptions, opacity: 0.22 }),
  );
  beam.rotation.x = -Math.PI / 2;
  beam.position.set(0, 0.08, range * 0.5);
  group.add(beam);

  const dot = new THREE.Mesh(
    new THREE.CircleGeometry(0.42, 16),
    new THREE.MeshBasicMaterial({ ...materialOptions, opacity: 0.5 }),
  );
  dot.rotation.x = -Math.PI / 2;
  dot.position.set(0, 0.085, range);
  group.add(dot);

  group.renderOrder = 4;
  group.visible = false;
  group.userData = { beam, dot };
  scene.add(group);
  return group;
}

const chartreuseAimIndicator = createChartreuseAimIndicator();

function createYellowAimIndicator() {
  const group = new THREE.Group();
  const range = CHARACTERS.yellow.electricRange;

  const beam = new THREE.Mesh(
    new THREE.PlaneGeometry(1, range),
    new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.2,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
  );
  beam.rotation.x = -Math.PI / 2;
  beam.position.set(0, 0.08, range * 0.5);
  group.add(beam);

  const dot = new THREE.Mesh(
    new THREE.CircleGeometry(0.3, 12),
    new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
    }),
  );
  dot.rotation.x = -Math.PI / 2;
  dot.position.set(0, 0.08, range);
  group.add(dot);

  group.renderOrder = 4;
  group.visible = false;
  group.userData = { beam, dot };
  scene.add(group);
  return group;
}

const yellowAimIndicator = createYellowAimIndicator();

function createCyanAimIndicator() {
  const group = new THREE.Group();
  const range = CHARACTERS.cyan.spreadLineRange;
  const totalWidth = (CHARACTERS.cyan.spreadLineCount - 1) * CHARACTERS.cyan.spreadLineSpacing;

  const beam = new THREE.Mesh(
    new THREE.PlaneGeometry(totalWidth, range),
    new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.2,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
  );
  beam.rotation.x = -Math.PI / 2;
  beam.position.set(0, 0.08, range * 0.5);
  group.add(beam);

  const dot = new THREE.Mesh(
    new THREE.PlaneGeometry(totalWidth, 0.3),
    new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
    }),
  );
  dot.rotation.x = -Math.PI / 2;
  dot.position.set(0, 0.08, range);
  group.add(dot);

  group.renderOrder = 4;
  group.visible = false;
  group.userData = { beam, dot };
  scene.add(group);
  return group;
}

const cyanAimIndicator = createCyanAimIndicator();

function createPurpleAimIndicator() {
  const group = new THREE.Group();
  const range = CHARACTERS.purple.needleRange;
  const splashR = CHARACTERS.purple.vialSplashRadius;
  const halfAngle = CHARACTERS.purple.needleSpreadAngle * 0.5;

  const fanShape = new THREE.Shape();
  fanShape.moveTo(0, 0);
  for (let i = 0; i <= 32; i += 1) {
    const angle = -halfAngle + (i / 32) * halfAngle * 2;
    fanShape.lineTo(Math.sin(angle) * range, Math.cos(angle) * range);
  }
  fanShape.lineTo(0, 0);
  const fanMesh = new THREE.Mesh(
    new THREE.ShapeGeometry(fanShape),
    new THREE.MeshBasicMaterial({
      color: 0xb76cff,
      transparent: true,
      opacity: 0.18,
      side: THREE.DoubleSide,
      depthWrite: false,
      depthTest: false,
    }),
  );
  fanMesh.rotation.x = Math.PI / 2;
  fanMesh.position.y = 0.08;
  fanMesh.renderOrder = 20;
  group.add(fanMesh);

  const fanLines = [];
  for (const angle of [-halfAngle, 0, halfAngle]) {
    const line = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0.1, 0),
        new THREE.Vector3(Math.sin(angle) * range, 0.1, Math.cos(angle) * range),
      ]),
      new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55, depthTest: false }),
    );
    line.renderOrder = 21;
    group.add(line);
    fanLines.push(line);
  }

  const arcPoints = [];
  for (let i = 0; i <= 32; i += 1) {
    const angle = -halfAngle + (i / 32) * halfAngle * 2;
    arcPoints.push(new THREE.Vector3(Math.sin(angle) * range, 0.1, Math.cos(angle) * range));
  }
  const fanArc = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(arcPoints),
    new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55, depthTest: false }),
  );
  fanArc.renderOrder = 21;
  group.add(fanArc);

  const ringGeo = new THREE.RingGeometry(splashR - 0.12, splashR, 24);
  const ring = new THREE.Mesh(
    ringGeo,
    new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.4,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.set(0, 0.08, range);
  group.add(ring);

  const fill = new THREE.Mesh(
    new THREE.CircleGeometry(splashR, 24),
    new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.08,
      depthWrite: false,
    }),
  );
  fill.rotation.x = -Math.PI / 2;
  fill.position.set(0, 0.07, range);
  group.add(fill);

  const dot = new THREE.Mesh(
    new THREE.CircleGeometry(0.3, 12),
    new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
    }),
  );
  dot.rotation.x = -Math.PI / 2;
  dot.position.set(0, 0.08, range);
  dot.visible = false;
  group.add(dot);

  group.renderOrder = 4;
  group.visible = false;
  group.userData = { fanMesh, fanLines, fanArc, ring, fill, dot };
  scene.add(group);
  return group;
}

const purpleAimIndicator = createPurpleAimIndicator();

function createPinkAimIndicator() {
  const group = new THREE.Group();
  const range = CHARACTERS.pink.healCircleRange;

  const ring = new THREE.Mesh(
    new THREE.RingGeometry(range - 0.12, range, 32),
    new THREE.MeshBasicMaterial({ color: 0xF4CDD3, transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.set(0, 0.08, 0);
  group.add(ring);

  const fill = new THREE.Mesh(
    new THREE.CircleGeometry(range, 32),
    new THREE.MeshBasicMaterial({ color: 0xFF88CC, transparent: true, opacity: 0.06, depthWrite: false }),
  );
  fill.rotation.x = -Math.PI / 2;
  fill.position.set(0, 0.07, 0);
  group.add(fill);

  group.renderOrder = 4;
  group.visible = false;
  group.userData = { ring, fill };
  scene.add(group);
  return group;
}

const pinkAimIndicator = createPinkAimIndicator();

function createCrimsonAimIndicator() {
  const group = new THREE.Group();
  const range = CHARACTERS.crimson.attackRange;
  const attackOffsets = CHARACTERS.crimson.attackAngles;
  const halfAngle = CHARACTERS.crimson.attackHalfAngle + Math.max(...attackOffsets.map(Math.abs));
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  for (let i = 0; i <= 36; i += 1) {
    const angle = -halfAngle + (i / 36) * halfAngle * 2;
    shape.lineTo(Math.sin(angle) * range, Math.cos(angle) * range);
  }
  shape.lineTo(0, 0);

  const fanMesh = new THREE.Mesh(
    new THREE.ShapeGeometry(shape),
    new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.2,
      side: THREE.DoubleSide,
      depthWrite: false,
      depthTest: false,
    }),
  );
  fanMesh.rotation.x = Math.PI / 2;
  fanMesh.position.y = 0.1;
  fanMesh.renderOrder = 20;
  group.add(fanMesh);

  for (const angle of [-halfAngle, ...attackOffsets, halfAngle]) {
    const line = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0.11, 0),
        new THREE.Vector3(Math.sin(angle) * range, 0.11, Math.cos(angle) * range),
      ]),
      new THREE.LineBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.5,
        depthTest: false,
      }),
    );
    line.renderOrder = 21;
    group.add(line);
  }

  group.visible = false;
  group.userData = { fanMesh };
  scene.add(group);
  return group;
}

const crimsonAimIndicator = createCrimsonAimIndicator();

function chartreuseAmmoColor(type) {
  return { enhanced: "#c1f80a", cc: "#9acd32", plague: "#111111", blank: "#ffffff" }[type] || "#ffffff";
}

function ensureChartreuseAmmoQueue(fighter, count = fighter?.maxAmmo ?? 0) {
  if (!fighter || fighter.characterType !== "chartreuse") return;
  fighter.chartreuseAmmoTypes ??= [];
  while (fighter.chartreuseAmmoTypes.length < count) {
    fighter.chartreuseAmmoTypes.push(rollChartreuseAmmo(fighter));
  }
}

function rebuildAmmoPips() {
  const player = getPlayer();
  const count = player?.maxAmmo ?? maxAmmo;
  ensureChartreuseAmmoQueue(player, count);
  ammoPips.innerHTML = "";
  const spread = 64;
  const step = count > 1 ? spread / (count - 1) : 0;
  for (let i = 0; i < count; i += 1) {
    const pip = document.createElement("div");
    pip.className = "ammo-fan-segment filled";
    if (player?.characterType === "chartreuse") {
      const color = chartreuseAmmoColor(player.chartreuseAmmoTypes[i]);
      pip.style.background = color;
      pip.style.boxShadow = `0 0 8px ${color}`;
    }
    const angle = count > 1 ? -spread / 2 + i * step : 0;
    pip.style.transform = `rotate(${angle}deg)`;
    ammoPips.appendChild(pip);
  }
}

function updateAmmoPips(value) {
  const player = getPlayer();
  ensureChartreuseAmmoQueue(player, player?.maxAmmo ?? 0);
  [...ammoPips.children].forEach((pip, index) => {
    pip.classList.toggle("filled", index < value);
    if (player?.characterType === "chartreuse") {
      const color = chartreuseAmmoColor(player.chartreuseAmmoTypes[index]);
      pip.style.background = color;
      pip.style.boxShadow = `0 0 8px ${color}`;
    }
  });
}

function formatTime(seconds) {
  const clamped = Math.max(0, Math.ceil(seconds));
  const minutes = `${Math.floor(clamped / 60)}`.padStart(2, "0");
  const secs = `${clamped % 60}`.padStart(2, "0");
  return `${minutes}:${secs}`;
}

function addKillFeed(text, attackerColor, targetColor, tone = "") {
  const item = document.createElement("div");
  item.className = `kill-item${tone ? ` kill-item-${tone}` : ""}`;
  if (attackerColor || targetColor) {
    item.innerHTML = text;
  } else {
    item.textContent = text;
  }
  killFeed.prepend(item);
  if (killFeed.children.length > 6) {
    killFeed.lastChild?.remove();
  }
  window.setTimeout(() => item.remove(), 5200);
}

function getPersonalKillTone(attacker, target) {
  if (attacker?.isPlayer && !target?.isPlayer) return "victory";
  return "defeat";
}

function flashHitMarker() {
  hitMarker.classList.remove("flash");
  void hitMarker.offsetWidth;
  hitMarker.classList.add("flash");
}

function showDamageTakenIndicator(amount) {
  damageTakenIndicator.textContent = `-${Math.round(amount)}`;
  damageTakenIndicator.classList.remove("flash");
  void damageTakenIndicator.offsetWidth;
  damageTakenIndicator.classList.add("flash");
}

function createAttackEffect(attacker, hitIndex) {
  const tilt = (hitIndex === 0 ? -20 : 20) * (Math.PI / 180);
  const effectYaw = attacker.yaw + tilt;

  const fwdDist = attackDepth * 0.55;
  const cx = attacker.mesh.position.x + Math.sin(effectYaw) * fwdDist;
  const cz = attacker.mesh.position.z + Math.cos(effectYaw) * fwdDist;

  // Red's attack is a compact boxing glove: rounded palm, tucked thumb, and cuff.
  // Keep it as one billboarded group so it reads clearly from the arena camera.
  const glove = new THREE.Group();
  const gloveMaterial = new THREE.MeshBasicMaterial({
    color: 0xf01824,
    transparent: true,
    opacity: 0.95,
    depthWrite: false,
  });
  const gloveHighlight = new THREE.MeshBasicMaterial({
    color: 0xff5b55,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
  });
  const cuffMaterial = new THREE.MeshBasicMaterial({
    color: 0xb90818,
    transparent: true,
    opacity: 0.95,
    depthWrite: false,
  });
  const palm = new THREE.Mesh(new THREE.SphereGeometry(0.48, 16, 12), gloveMaterial);
  palm.scale.set(1.05, 1.12, 0.72);
  palm.position.set(0.02, 0.08, 0);
  glove.add(palm);
  const thumb = new THREE.Mesh(new THREE.SphereGeometry(0.25, 12, 8), gloveHighlight);
  thumb.scale.set(1.15, 0.8, 0.8);
  thumb.position.set(0.28, -0.12, 0.03);
  glove.add(thumb);
  const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.31, 0.42, 12), cuffMaterial);
  cuff.rotation.z = -0.32;
  cuff.position.set(-0.28, -0.42, 0);
  glove.add(cuff);
  const cuffPatch = new THREE.Mesh(
    new THREE.PlaneGeometry(0.22, 0.12),
    new THREE.MeshBasicMaterial({ color: 0xffd9d9, transparent: true, opacity: 0.9, depthWrite: false }),
  );
  cuffPatch.position.set(-0.23, -0.42, 0.31);
  cuffPatch.rotation.z = -0.32;
  glove.add(cuffPatch);
  glove.position.set(cx, 1.2, cz);
  scene.add(glove);
  state.effects.push({ mesh: glove, life: 0.2, maxLife: 0.2, type: "redGlove", materials: [gloveMaterial, gloveHighlight, cuffMaterial, cuffPatch.material] });

  const impact = new THREE.Mesh(
    new THREE.RingGeometry(0.3, 0.6, 12),
    new THREE.MeshBasicMaterial({
      color: hitIndex === 0 ? 0xffcb66 : 0xff8d57,
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
  );
  impact.rotation.y = effectYaw;
  impact.rotation.x = Math.PI / 2;
  impact.position.set(cx, 1.2, cz);
  scene.add(impact);
  state.effects.push({ mesh: impact, life: 0.25, maxLife: 0.25, type: "punchImpact" });

  const burst = new THREE.Mesh(
    new THREE.PlaneGeometry(1.6, 1.6),
    new THREE.MeshBasicMaterial({
      color: 0xffee88,
      transparent: true,
      opacity: 0.7,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
  );
  burst.rotation.set(0, effectYaw, (hitIndex === 0 ? -1 : 1) * 0.4);
  burst.position.set(cx, 1.2, cz);
  scene.add(burst);
  state.effects.push({ mesh: burst, life: 0.12, maxLife: 0.12, type: "punchBurst" });
}

function createHitSpark(position) {
  const spark = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.36, 0),
    new THREE.MeshBasicMaterial({ color: 0xffe388, transparent: true, opacity: 0.92 }),
  );
  spark.position.copy(position);
  scene.add(spark);
  state.effects.push({
    mesh: spark,
    life: 0.18,
    maxLife: 0.18,
    type: "spark",
  });
}

function createBombExplosionEffect(x, z, isGold) {
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.3, 0.5, 24),
    new THREE.MeshBasicMaterial({ color: isGold ? 0xffd700 : 0xff6600, transparent: true, opacity: 0.8, side: THREE.DoubleSide, depthWrite: false }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.set(x, 0.2, z);
  scene.add(ring);
  state.effects.push({ mesh: ring, life: 0.35, maxLife: 0.35, type: "bombRing" });

  const flash = new THREE.Mesh(
    new THREE.CircleGeometry(1.2, 16),
    new THREE.MeshBasicMaterial({ color: isGold ? 0xfff2b0 : 0xffaa33, transparent: true, opacity: 0.5, depthWrite: false }),
  );
  flash.rotation.x = -Math.PI / 2;
  flash.position.set(x, 0.15, z);
  scene.add(flash);
  state.effects.push({ mesh: flash, life: 0.2, maxLife: 0.2, type: "bombFlash" });

  // 골드 러쉬 오렌지: 색만 바꾼 링/플래시는 눈에 띄게 다르다고 느끼기 어려워서,
  // 폭발할 때 동전이 사방으로 튀는 버스트를 추가로 얹는다.
  if (isGold) {
    const tex = _getGoldSparkleTexture();
    const coinCount = 8;
    for (let i = 0; i < coinCount; i++) {
      const angle = (i / coinCount) * Math.PI * 2 + Math.random() * 0.4;
      const speed = 2.4 + Math.random() * 1.6;
      const coin = new THREE.Mesh(
        new THREE.CylinderGeometry(0.1, 0.1, 0.03, 10),
        new THREE.MeshBasicMaterial({
          map: tex, color: 0xffd700, transparent: true, opacity: 1,
          blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
        }),
      );
      coin.position.set(x, 0.3, z);
      coin.rotation.x = Math.PI / 2;
      scene.add(coin);
      state.effects.push({
        mesh: coin, life: 0.5, maxLife: 0.5, type: "goldCoinBurst",
        vx: Math.cos(angle) * speed, vy: 2.6 + Math.random() * 1.4, vz: Math.sin(angle) * speed,
        spin: (Math.random() - 0.5) * 10, baseScale: 1,
      });
    }
  }
}

function createElectricHitEffect(x, z) {
  const flash = new THREE.Mesh(
    new THREE.CircleGeometry(0.6, 12),
    new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9, depthWrite: false }),
  );
  flash.rotation.x = -Math.PI / 2;
  flash.position.set(x, 0.25, z);
  scene.add(flash);
  state.effects.push({ mesh: flash, life: 0.08, maxLife: 0.08, type: "electricFlash" });

  for (let i = 0; i < 4; i++) {
    const angle = (i / 4) * Math.PI * 2 + Math.random() * 0.5;
    const points = [new THREE.Vector3(0, 0, 0)];
    const len = 0.8 + Math.random() * 0.6;
    const segs = 3 + Math.floor(Math.random() * 2);
    for (let s = 1; s <= segs; s++) {
      const t = s / segs;
      const jx = (Math.random() - 0.5) * 0.4;
      const jz = (Math.random() - 0.5) * 0.4;
      points.push(new THREE.Vector3(
        Math.cos(angle) * len * t + jx,
        0,
        Math.sin(angle) * len * t + jz,
      ));
    }
    const geo = new THREE.BufferGeometry().setFromPoints(points);
    const line = new THREE.Line(
      geo,
      new THREE.LineBasicMaterial({ color: 0xffff00, transparent: true, opacity: 0.9, linewidth: 2 }),
    );
    line.position.set(x, 1.3, z);
    scene.add(line);
    state.effects.push({ mesh: line, life: 0.18, maxLife: 0.18, type: "electricBolt" });
  }

  for (let i = 0; i < 5; i++) {
    const spark = new THREE.Mesh(
      new THREE.SphereGeometry(0.12, 4, 4),
      new THREE.MeshBasicMaterial({ color: 0xffff88, transparent: true, opacity: 0.9, depthWrite: false }),
    );
    const a = Math.random() * Math.PI * 2;
    const r = 0.3 + Math.random() * 0.5;
    spark.position.set(x + Math.cos(a) * r, 1.0 + Math.random() * 0.6, z + Math.sin(a) * r);
    scene.add(spark);
    state.effects.push({
      mesh: spark, life: 0.2 + Math.random() * 0.1, maxLife: 0.3, type: "electricSpark",
      vx: Math.cos(a) * 3, vy: 2 + Math.random() * 2, vz: Math.sin(a) * 3,
    });
  }
}

function createBoomerangHitEffect(x, z) {
  const slash = new THREE.Mesh(
    new THREE.RingGeometry(0.3, 0.5, 4),
    new THREE.MeshBasicMaterial({ color: 0x00ff00, transparent: true, opacity: 0.7, side: THREE.DoubleSide, depthWrite: false }),
  );
  slash.rotation.x = -Math.PI / 2;
  slash.position.set(x, 0.2, z);
  scene.add(slash);
  state.effects.push({ mesh: slash, life: 0.2, maxLife: 0.2, type: "boomerangHit" });
}

function createBulletHitEffect(x, z) {
  const flash = new THREE.Mesh(
    new THREE.CircleGeometry(0.3, 8),
    new THREE.MeshBasicMaterial({ color: 0x6666ff, transparent: true, opacity: 0.8, depthWrite: false }),
  );
  flash.rotation.x = -Math.PI / 2;
  flash.position.set(x, 0.2, z);
  scene.add(flash);
  state.effects.push({ mesh: flash, life: 0.15, maxLife: 0.15, type: "bulletHit" });
}

function createSpreadLineHitEffect(x, z) {
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.15, 0.3, 8),
    new THREE.MeshBasicMaterial({ color: 0x0ff0fe, transparent: true, opacity: 0.7, side: THREE.DoubleSide, depthWrite: false }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.set(x, 0.2, z);
  scene.add(ring);
  state.effects.push({ mesh: ring, life: 0.18, maxLife: 0.18, type: "spreadHit" });
}

function createNeedleHitEffect(x, z) {
  const puff = new THREE.Mesh(
    new THREE.CircleGeometry(0.35, 8),
    new THREE.MeshBasicMaterial({ color: 0x800080, transparent: true, opacity: 0.6, depthWrite: false }),
  );
  puff.rotation.x = -Math.PI / 2;
  puff.position.set(x, 0.2, z);
  scene.add(puff);
  state.effects.push({ mesh: puff, life: 0.3, maxLife: 0.3, type: "needleHit" });
}

function createDamagePopup(position, amount, color = "#ffd27a", prefixOverride = null) {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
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

  const texture = new THREE.CanvasTexture(canvas);
  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: texture, transparent: true, depthTest: false }),
  );
  sprite.scale.set(1.4, 0.7, 1);
  sprite.position.copy(position);
  sprite.position.y += 3.6;
  sprite.position.x += (Math.random() - 0.5) * 0.6;
  scene.add(sprite);
  state.effects.push({
    mesh: sprite,
    life: 0.7,
    maxLife: 0.7,
    type: "damagePopup",
  });
}

function initPlayers() {
  // 혼자 시작한 쇼다운은 네트워크 동기화 경로를 타면
  // 카운트다운 후 AI 객체가 클라이언트에서 누락될 수 있다.
  // 단독 큐는 로컬 봇 전투로 전환해 동일한 AI 객체를 유지한다.
  if (mpConfig?.mode === "showdown" && (mpConfig.players?.length ?? 0) <= 1) {
    mpConfig = null;
    Object.keys(mpNetFighters).forEach((key) => delete mpNetFighters[key]);
  }
  state.players.forEach(disposeFighter);
  state.players = [];

  const mapData = MAP_POOL[state.currentMapId];
  let spawns = mapData.spawns.map(([x, y, z]) => new THREE.Vector3(x, y, z));
  const isSoccerMatch = mpConfig?.mode === "soccer";
  const isShowdown = showdownMapGroup.visible || mpConfig?.mode === "showdown";

  if (isSoccerMatch) {
    spawns = [...SOCCER_BLUE_SPAWNS, ...SOCCER_RED_SPAWNS]
      .map(([x, z]) => new THREE.Vector3(x, 0, z));
  } else if (isShowdown) {
    // 외곽 8개를 먼저 배치해 로컬 플레이어(index 0)가 중앙에서 AI와 붙어
    // 시작하지 않게 한다. 마지막 2개 슬롯만 중앙 양쪽에 배치한다.
    // 모서리 장식물(±35, ±35)과 겹치지 않도록 외곽 좌표는 벽을 따라 분산한다.
    spawns = [
      [-30, -37], [0, -37], [30, -37], [37, 0],
      [30, 37], [0, 37], [-30, 37], [-37, 0],
      [-8, 0], [8, 0],
    ].map(([x, z]) => new THREE.Vector3(x, 0, z));
  }

  // 단독 쇼다운은 위 고정 스폰을 사용하되 로컬 AI 생성 경로로 내려간다.
  // 실제 네트워크 참가 정보가 남아 있을 때만 동기화 스폰을 계산한다.
  if (mpConfig?.mode === "showdown" || isSoccerMatch) {
    let seed = 2166136261;
    const seedText = mpConfig.spawnSeed || `${mpConfig.hostId}:${state.currentMapId}:${mpConfig.players.map((p) => p.id).join(",")}`;
    for (let i = 0; i < seedText.length; i += 1) {
      seed ^= seedText.charCodeAt(i);
      seed = Math.imul(seed, 16777619);
    }
    const seededRandom = () => {
      seed += 0x6d2b79f5;
      let value = seed;
      value = Math.imul(value ^ (value >>> 15), value | 1);
      value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
      return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
    };
    const shuffle = (items) => {
      const result = [...items];
      for (let i = result.length - 1; i > 0; i -= 1) {
        const j = Math.floor(seededRandom() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
      }
      return result;
    };
    if (!isSoccerMatch) spawns = shuffle(spawns);
    Object.keys(mpNetFighters).forEach((key) => delete mpNetFighters[key]);
    mpLastSync = 0;
    mpBossLastSync = 0;
    mpLastSentPosition = null;
    mpConfig.players.forEach((participant, index) => {
      const isLocal = participant.id === mp.myId;
      const fighter = makeFighter({
        id: index,
        name: participant.nickname,
        // 로컬 플레이어는 서버의 이전/기본값보다 현재 선택 상태를 우선한다.
        characterType: isLocal ? state.selectedCharacter : participant.charType,
        isPlayer: isLocal,
        position: spawns[index % spawns.length],
        yaw: Math.random() * Math.PI * 2,
      });
      fighter.networkId = participant.id;
      fighter.isNetworkPlayer = !isLocal;
      if (!isLocal) mpNetFighters[participant.id] = fighter;
      state.players.push(fighter);
    });
    const baseBotTypes = [...ROSTER];
    const botCount = spawns.length - mpConfig.players.length;
    const botTypes = shuffle(Array.from({ length: botCount }, (_, index) => baseBotTypes[index % baseBotTypes.length]));
    for (let index = mpConfig.players.length; index < spawns.length; index += 1) {
      const characterType = botTypes[index - mpConfig.players.length];
      const fighter = makeFighter({
        id: index,
        name: `AI ${index - mpConfig.players.length + 1}`,
        characterType,
        isPlayer: false,
        position: spawns[index],
        yaw: (index / spawns.length) * Math.PI * 2,
      });
      fighter.syncId = `bot-${index}`;
      fighter.isNetworkPlayer = !mpConfig.isHost;
      fighter.botDifficulty = 1;
      if (!mpConfig.isHost) mpNetFighters[fighter.syncId] = fighter;
      state.players.push(fighter);
    }
    return;
  }

  // 봇마다 독립적으로 뽑으면 로스터가 9명보다 커도 캐릭터가 자주 겹친다.
  // 로스터를 한 번 섞어서 봇 슬롯에 순서대로 배정해 중복 없이 다양하게 나오게 한다.
  const championsRoster = state.championsTicket ? state.championsTicket.roster.filter((id) => id !== state.selectedCharacter) : null;
  const shuffledBotTypes = championsRoster?.length ? championsRoster : [...ROSTER];
  for (let i = shuffledBotTypes.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledBotTypes[i], shuffledBotTypes[j]] = [shuffledBotTypes[j], shuffledBotTypes[i]];
  }
  if (state.championsDuel) shuffledBotTypes.sort((a, b) => (b === state.championsDuel) - (a === state.championsDuel));
  let botTypeIndex = 0;
  spawns.forEach((spawn, index) => {
    const characterType = index === 0 ? state.selectedCharacter : shuffledBotTypes[botTypeIndex++ % shuffledBotTypes.length];
    const label = displayName(characterType);
    const name = index === 0 ? label : randomBotName();
    const fighter = makeFighter({
      id: index,
      name,
      characterType,
      isPlayer: index === 0,
      position: spawn,
      yaw: Math.random() * Math.PI * 2,
    });
    if (!fighter.isPlayer) {
      fighter.botDifficulty = state.championsTicket ? 1 : Math.floor(Math.random() * 3);
    }
    state.players.push(fighter);
  });
}

function initTrainingPlayers() {
  state.players.forEach((fighter) => {
    scene.remove(fighter.mesh);
    scene.remove(fighter.shadow);
  });
  state.players = [];

  // 플레이어
  const characterType = state.selectedCharacter;
  const label = displayName(characterType);
  const player = makeFighter({
    id: 0,
    name: label,
    characterType,
    isPlayer: true,
    position: new THREE.Vector3(0, 0, 25),
    yaw: Math.PI,
  });
  state.players.push(player);

  // 거대 로봇 (HP 150,000, 스케일 2)
  const giant = makeFighter({
    id: 1,
    name: "거대 로봇",
    characterType: "red",
    isPlayer: false,
    position: new THREE.Vector3(0, 0, -5),
    yaw: 0,
  });
  giant.isDummy = true;
  giant.health = 150000;
  giant.maxHealth = 150000;
  giant.radius = 2.1;
  giant.mesh.scale.set(2, 2, 2);
  giant.mesh.position.y = 3.7;
  giant.shadow.geometry.dispose();
  giant.shadow.geometry = new THREE.CircleGeometry(1.9, 16);
  state.players.push(giant);

  // 짤짝이 로봇 (HP 1,500) — 5열 × 4행
  let dummyId = 2;
  for (let row = 0; row < 4; row += 1) {
    for (let col = 0; col < 5; col += 1) {
      const x = (col - 2) * 4;
      const z = -16 - row * 5;
      const small = makeFighter({
        id: dummyId,
        name: "짤짝이",
        characterType: "red",
        isPlayer: false,
        position: new THREE.Vector3(x, 0, z),
        yaw: 0,
          });
      small.isDummy = true;
      small.health = 1500;
      small.maxHealth = 1500;
      state.players.push(small);
      dummyId += 1;
    }
  }
}

function startTraining() {
  seasonCombat?.clear(); state.gemGrabMode=false; state.knockoutMode=false; state.knockoutMatch=null; knockoutBgm.pause();
  // 로비에서 바로 진입할 때 남아 있는 로비 상태가 캔버스와 HUD를 숨기지 않게 한다.
  document.body.classList.remove("lobby-active");
  messageOverlay.style.display = "none";
  resultOverlay.style.display = "none";
  crosshairEl.classList.remove("hidden");
  crosshairEl.style.visibility = "visible";
  pauseLobbyBgm();
  clock.getDelta();
  battleMapGroup.visible = false;
  trainingMapGroup.visible = true;
  takedownMapGroup.visible = false;
  state.solids = state.trainingSolids;
  state.lakeRects = [];
  state.bushes = [];
  state.trainingMode = true;
  mapNameEl.classList.add("hidden");
  state.gameTime = 0;
  emoteCooldownUntil.fill(0); // gameTime이 0으로 돌아가므로 쿨다운도 같이 초기화해야 한다
  state.freezeUntil = 0;
  state.running = true;
  state.gameOver = false;
  document.getElementById("emote-btns")?.classList.remove("hidden");
  state.mouseHeld = false;
  state.scheduledHits = [];
  state.projectiles.forEach((p) => scene.remove(p.mesh));
  state.projectiles = [];
  state.deathOrder = [];
  state.effects.forEach((effect) => scene.remove(effect.mesh));
  state.effects = [];
  state.splashAccum = {};
  state.feedback.hitFlashUntil = 0;
  state.feedback.warningPulseUntil = 0;
  state.mobileMove.x = 0;
  state.mobileMove.y = 0;
  state.mobileMove.active = false;
  state.mobileMove.pointerId = null;
  mobileJoystickThumb.style.transform = "translate(-50%, -50%)";
  state.safeCenter.set(0, 0);
  initTrainingPlayers();
  battleMapGroup.visible = false;
  trainingMapGroup.visible = true;
  trainingMapGroup.traverse((object) => { object.visible = true; });
  rebuildAmmoPips();
  updateHud();
}

function exitTraining() {
  seasonCombat?.clear();
  state.running = false;
  state.gameOver = true;
  state.trainingMode = false;
  state.mouseHeld = false;
  battleMapGroup.visible = false;
  trainingMapGroup.visible = false;
  takedownMapGroup.visible = false;
  soccerMapGroup.visible = false;
  mapNameEl.classList.add("hidden");
  exitTrainingBtn.classList.add("hidden");

  state.players.forEach((fighter) => {
    scene.remove(fighter.mesh);
    scene.remove(fighter.shadow);
  });
  state.players = [];
  state.projectiles.forEach((p) => scene.remove(p.mesh));
  state.projectiles = [];
  state.effects.forEach((effect) => {
    scene.remove(effect.mesh);
    if (effect.type === "damagePopup") {
      effect.mesh.material.map.dispose();
      effect.mesh.material.dispose();
    }
  });
  state.effects = [];
  state.splashAccum = {};

  document.exitPointerLock?.();
  showLobby();
}

function resetGame(mode="showdown") {
  respawnShields.clear();
  selectMainEventMap();
  state.showdownPlus=mode==="showdownPlus";state.mode=mode;state.seasonKills=0;state.championsLastMatch=false;
  state.questMatch = questStats();
  seasonCombat?.clear(); state.gemGrabMode=false; state.knockoutMode=false; state.knockoutMatch=null; knockoutBgm.pause();

  createShowdownThemeMap(mode);
  document.body.classList.remove("lobby-active");
  // 전투 초기화 중 오류가 나더라도 로비 UI와 결과창이 겹치지 않도록 먼저 닫는다.
  messageOverlay.style.display = "none";
  resultOverlay.style.display = "none";
  audio.play("gameStart");
  stopAllBgm();
  crosshairEl.classList.remove("hidden");
  clock.getDelta();
  // 쇼다운은 시즌과 관계없이 베타의 얼음 벽·바닥 테마를 사용한다.
  const useIceCreamShowdown = true;
  battleMapGroup.visible = !useIceCreamShowdown;
  trainingMapGroup.visible = false;
  showdownMapGroup.visible = useIceCreamShowdown;
  takedownMapGroup.visible = false;
  soccerMapGroup.visible = false;
  // 쇼다운 진입 때 맵 그룹의 자식(벽 포함)이 이전 모드 상태로 숨겨지지 않도록 보장한다.
  if (useIceCreamShowdown) showdownMapGroup.traverse((node) => { node.visible = true; });
  if (useIceCreamShowdown) {
    const sky=CURRENT_SEASON==="beta8"?0x171321:CURRENT_SEASON==="beta7"?0xd4ac71:0x8ac9dc;
    scene.background = new THREE.Color(sky);
    scene.fog.color.set(sky);
  }
  chopWoodMapGroup.visible = false;
  state.chopWoodMode = false;
  if (state.soccerBall) disposeSceneObject(state.soccerBall);
  state.soccerBall = null;
  state.soccerMode = false;
  state.goldRushMode = false;
  state.goldRushItems.forEach((item) => disposeSceneObject(item.mesh));
  state.goldRushItems = [];
  state.malfunctionZones.forEach((zone) => disposeSceneObject(zone.mesh));
  state.malfunctionZones = [];
  state.ivoryZones.forEach((zone) => disposeSceneObject(zone.mesh));
  state.ivoryZones = [];
  state.mintZones.forEach((zone) => disposeSceneObject(zone.mesh));
  state.mintZones = [];
  state.takedownMode = false;
  state.tdBoss = null;
  tdHud.classList.add("hidden");
  state.teams = null;
  state.playerTeam = null;
  state.solids = useIceCreamShowdown ? state.showdownSolids : state.battleSolids;
  // 얼음 쇼다운에서는 이전 일반 쇼다운 맵의 호수/지형 충돌을 완전히 분리한다.
  // 보이지 않는 battleLakeRects가 남으면 과거 테마의 히트박스처럼 이동을 막는다.
  state.lakeRects = useIceCreamShowdown ? state.showdownLakeRects : state.battleLakeRects;
  // 쇼다운 맵에는 일반 전투 맵의 풀 은신 판정을 적용하지 않는다.
  // 기존 목록을 그대로 쓰면 카운트다운 후 AI가 풀숲에 숨은 것으로 판정되어 사라진다.
  state.bushes = useIceCreamShowdown ? state.showdownBushes : state.battleBushes;
  state.trainingMode = false;
  const currentMap = MAP_POOL[state.currentMapId];
  mapNameEl.textContent = useIceCreamShowdown ? ui(showdownMapGroup.userData.eventMapName) : t("mapPrefix") + ui(currentMap.name);
  mapNameEl.classList.remove("hidden");
  state.gameTime = 0;
  emoteCooldownUntil.fill(0); // gameTime이 0으로 돌아가므로 쿨다운도 같이 초기화해야 한다
  state.freezeUntil = 5;
  state.lowHealthAlerted = false;
  state.lastZonePhase = null;
  state.wasInBush = false;
  state.running = true;
  document.getElementById("emote-btns")?.classList.remove("hidden");
  state.gameOver = false;
  state.mouseHeld = false;
  state.scheduledHits = [];
  state.projectiles.forEach((p) => disposeSceneObject(p.mesh));
  state.projectiles = [];
  state.deathOrder = [];
  state.resultRevealAt = 0;
  state.forceSpectatorExit = false;
  spectatorExitButton.classList.add("hidden");
  state.victoryCelebrating = false;
  state.outcomeSfxPlayed = false;
  state.showdownAnnounced = false;
  showdownAnnounceEl.classList.add("hidden");
  showdownAnnounceEl.classList.remove("showdown-pop");
  showdownMusic.pause();
  pauseLobbyBgm();
  if (state.audioEnabled) {
    showdownBgm.currentTime = 0;
    applyMasterVolume();
    showdownBgm.play().catch(() => {});
  }
  state.effects.forEach((effect) => disposeSceneObject(effect.mesh, {
    disposeMaps: effect.type === "damagePopup" || effect.type === "emote",
  }));
  state.effects = [];
  state.splashAccum = {};
  state.feedback.hitFlashUntil = 0;
  state.feedback.warningPulseUntil = 0;
  state.mobileMove.x = 0;
  state.mobileMove.y = 0;
  state.mobileMove.active = false;
  state.mobileMove.pointerId = null;
  mobileJoystickThumb.style.transform = "translate(-50%, -50%)";
  state.safeCenter.set(0, 0);
  initPlayers();
  rebuildAmmoPips();
  updateHud();
  resultOverlay.style.display = "none";
  messageOverlay.style.display = "none";
}

function spawnGoldRushPickup(x, z) {
  const mesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.34, 0), new THREE.MeshStandardMaterial({ color: state.gemGrabMode ? 0xc539d8 : 0xffd34f, emissive: 0xaa6400, emissiveIntensity: 0.8, metalness: 0.7, roughness: 0.2 }));
  mesh.position.set(x, 0.6, z);
  scene.add(mesh);
  state.goldRushItems.push({ mesh, x, z, spawnedAt: state.gameTime });
}

function startGoldRush() {
  resetGame("goldRush");
  state.goldRushMode = true;
  state.freezeUntil = 3;
  state.goldRushEndsAt = 180;
  state.goldRushNextSpawnAt = 0;
  state.goldRushHoldStartedAt = 0;
  for (const fighter of state.players) fighter.goldCount = 0;
  mapNameEl.textContent = `GOLD RUSH · ${ui(showdownMapGroup.userData.eventMapName)}`;
}

function startSoccerKick() {
  resetGame("soccer");
  battleMapGroup.visible = false; trainingMapGroup.visible = false; showdownMapGroup.visible = false; takedownMapGroup.visible = false;
  createSoccerKickMap(); soccerMapGroup.visible = true;
  state.goldRushMode = true; state.soccerMode = true; state.mode = "soccer"; state.freezeUntil = 3;
  state.soccerEndsAt = 183; state.soccerScore = [0, 0]; state.soccerBallVelocity = new THREE.Vector2();
  state.players.slice(6).forEach((f) => { f.dead=true; f.mesh.visible=false; f.shadow.visible=false; f.healthBar.visible=false; });
  state.players.slice(0,6).forEach((f,i)=>{
    const blue=i<3; const spawn=(blue?SOCCER_BLUE_SPAWNS:SOCCER_RED_SPAWNS)[i%3];
    f.team=blue?"blue":"red";
    f.mesh.position.set(spawn[0],1.85,spawn[1]); f.shadow.position.set(spawn[0],0.04,spawn[1]);
    addTeamMarker(f, f.team);
  });
  state.playerTeam = getPlayer()?.team ?? "blue";
  state.soccerBall = new THREE.Mesh(new THREE.SphereGeometry(.65,18,12),new THREE.MeshStandardMaterial({color:0xffffff,roughness:.65}));
  state.soccerBall.position.set(0,.7,0); scene.add(state.soccerBall); mapNameEl.textContent=`SOCCER KICK · ${ui(soccerMapGroup.userData.eventMapName)}`;
}
function endSoccerKick(winningTeam, relayResult = true) {
  if(state.gameOver)return;
  const won = winningTeam === state.playerTeam;
  if (relayResult && mpConfig?.mode === "soccer" && mpConfig.isHost) mp.relay("SK_END", { winningTeam });
  state.gameOver=true; state.running=false; const rewards=recordGameResult(won?1:2);
  finishMainChampionsMatch({won,draw:false,abandoned:false});
  const account=loadAccount(); if(account){account.beta6SoccerStats??={wins:0,losses:0,games:0,goals:0};account.beta6SoccerStats.games++;account.beta6SoccerStats[won?"wins":"losses"]++;account.beta6SoccerStats.goals+=state.soccerScore[0];saveAccount(account);}
  resultTitle.textContent=won?"SOCCER KICK 승리!":"SOCCER KICK 패배"; resultBody.textContent=`BLUE ${state.soccerScore[0]} : ${state.soccerScore[1]} RED`;
  resultStats.textContent=`코인 +${rewards.coinsEarned}`; resultStreak.style.display="none"; resultOverlay.style.display="flex"; document.exitPointerLock?.();
}
function resetSoccerBall(){state.soccerBall.position.set(0,.7,0);state.soccerBallVelocity.set(0,0);state.freezeUntil=state.gameTime+1.5;}
function updateSoccerKick(dt){
  if(!state.soccerMode||!state.soccerBall||state.gameOver)return;
  if(mpConfig?.mode==="soccer"&&!mpConfig.isHost){survivorsLabel.textContent=`SOCCER KICK · BLUE ${state.soccerScore[0]} : ${state.soccerScore[1]} RED · ${formatTime(Math.max(0,state.soccerEndsAt-state.gameTime))}`;return;}
  if(state.gameTime>=state.soccerEndsAt){if(state.soccerScore[0]===state.soccerScore[1])state.soccerEndsAt+=60;else endSoccerKick(state.soccerScore[0]>state.soccerScore[1]?"blue":"red");return;}
  const ball=state.soccerBall;
  for(const f of state.players.slice(0,6)){if(f.dead)continue;if(Math.hypot(ball.position.x-f.mesh.position.x,ball.position.z-f.mesh.position.z)<2&&state.gameTime>=(f.soccerKickReadyAt??0)){const yaw=f.isPlayer?f.yaw:Math.atan2(-ball.position.x,(f.team==="blue"?45:-45)-ball.position.z);state.soccerBallVelocity.set(Math.sin(yaw)*24,Math.cos(yaw)*24);f.soccerKickReadyAt=state.gameTime+.65;}}
  const previousBall={x:ball.position.x,z:ball.position.z};
  ball.position.x+=state.soccerBallVelocity.x*dt;ball.position.z+=state.soccerBallVelocity.y*dt;state.soccerBallVelocity.multiplyScalar(Math.pow(.985,dt*60));
  const velocity={x:state.soccerBallVelocity.x,z:state.soccerBallVelocity.y};
  bounceMapBall(ball.position,velocity,state.soccerCoverRects || [],.65,previousBall);state.soccerBallVelocity.set(velocity.x,velocity.z);
  if(Math.abs(ball.position.x)>SOCCER_FIELD_HALF_WIDTH){ball.position.x=Math.sign(ball.position.x)*SOCCER_FIELD_HALF_WIDTH;state.soccerBallVelocity.x*=-.8;}
  if(Math.abs(ball.position.z)>SOCCER_FIELD_HALF_LENGTH){if(Math.abs(ball.position.x)<SOCCER_GOAL_HALF_WIDTH){const blue=ball.position.z>0;const scoringTeam=blue?"blue":"red";state.soccerScore[blue?0:1]++;if(state.soccerScore[blue?0:1]>=2)endSoccerKick(scoringTeam);else resetSoccerBall();}else{ball.position.z=Math.sign(ball.position.z)*SOCCER_FIELD_HALF_LENGTH;state.soccerBallVelocity.y*=-.8;}}
  survivorsLabel.textContent=`SOCCER KICK · BLUE ${state.soccerScore[0]} : ${state.soccerScore[1]} RED · ${formatTime(Math.max(0,state.soccerEndsAt-state.gameTime))}`;
}

function finishGoldRush(winner) {
  if (state.gameOver) return;
  state.gameOver = true;
  state.running = false;
  const player = getPlayer();
  const rank = state.gemGrabMode ? (winner?.team===state.playerTeam?1:10) : winner?.isPlayer ? 1 : Math.max(2, state.players.filter((fighter) => (fighter.goldCount ?? 0) > (player?.goldCount ?? 0)).length + 2);
  const { coinsEarned, betaCreditsEarned } = recordGameResult(rank);
  resultTitle.textContent = winner?.isPlayer ? (currentLang === "en" ? "GOLD RUSH Victory!" : "GOLD RUSH 승리!") : (currentLang === "en" ? "GOLD RUSH Finished" : "GOLD RUSH 종료");
  resultBody.textContent = winner?.isPlayer
    ? (currentLang === "en" ? "You held 10 gold for 10 seconds." : "금 10개를 10초간 지켰습니다.")
    : (currentLang === "en" ? `${winner?.name ?? "AI"} held the gold.` : `${winner?.name ?? "AI"}가 금을 지켰습니다.`);
  // Gem Grab adds both teams' gems after this line, so it shows coins only (no gold count).
  const goldText = state.gemGrabMode ? "" : currentLang === "en" ? `Gold ${player?.goldCount ?? 0}/10 · ` : `보유 금 ${player?.goldCount ?? 0}/10 · `;
  resultStats.textContent = currentLang === "en"
    ? `${goldText}Coins +${coinsEarned}${betaCreditsEarned ? ` · ★ Pending ${betaCreditsEarned}` : ""}`
    : `${goldText}코인 +${coinsEarned}${betaCreditsEarned ? ` · ★ 대기 ${betaCreditsEarned}` : ""}`;
  resultStreak.style.display = "none";
  resultOverlay.style.display = "flex";
  document.exitPointerLock?.();
}

function updateGoldRush(dt) {
  if (!state.goldRushMode || state.gameOver) return;
  if (state.soccerMode) return;
  if (state.knockoutMode) { updateMainKnockout(dt); return; }
  if (state.gemGrabMode) { updateMainGemGrab(dt); return; }
  if (state.gameTime >= state.goldRushEndsAt) {
    const winner = [...state.players].filter((fighter) => !fighter.dead).sort((a, b) => (b.goldCount ?? 0) - (a.goldCount ?? 0))[0];
    finishGoldRush(winner);
    return;
  }
  if (state.gameTime >= state.goldRushNextSpawnAt && state.goldRushItems.length < 20) {
    const angle = Math.random() * Math.PI * 2;
    const radius = state.goldRushItems.length < 4 ? 2 + Math.random() * 4 : 6 + Math.random() * 18;
    spawnGoldRushPickup(Math.cos(angle) * radius, Math.sin(angle) * radius);
    state.goldRushNextSpawnAt = state.gameTime + (state.goldRushItems.length < 4 ? 3 : 5);
  }
  for (let i = state.goldRushItems.length - 1; i >= 0; i -= 1) {
    const item = state.goldRushItems[i];
    item.mesh.rotation.y += dt * 3;
    item.mesh.position.y = 0.62 + Math.sin((state.gameTime - item.spawnedAt) * 4) * 0.09;
    const collector = state.players.find((fighter) => !fighter.dead && Math.hypot(fighter.mesh.position.x - item.x, fighter.mesh.position.z - item.z) < fighter.radius + 0.45);
    if (!collector) continue;
    collector.goldCount = (collector.goldCount ?? 0) + 1;
    scene.remove(item.mesh);
    item.mesh.geometry.dispose();
    item.mesh.material.dispose();
    state.goldRushItems.splice(i, 1);
  }
  const leader = state.players.find((fighter) => !fighter.dead && (fighter.goldCount ?? 0) >= 10);
  if (leader) {
    if (state.goldRushHoldOwner !== leader.id) { state.goldRushHoldOwner = leader.id; state.goldRushHoldStartedAt = state.gameTime; }
    if (state.gameTime - state.goldRushHoldStartedAt >= 10) finishGoldRush(leader);
  } else {
    state.goldRushHoldOwner = null;
  }
}

function getPlayer() {
  return state.players.find((fighter) => fighter.isPlayer) ?? state.players[0];
}

function clampToWorld(position, radius) {
  const dist = Math.hypot(position.x, position.z);
  const maxDist = worldRadius - radius;
  if (dist > maxDist) {
    const scale = maxDist / dist;
    position.x *= scale;
    position.z *= scale;
  }
}

function clampToShowdownBounds(position, radius) {
  if (!showdownMapGroup.visible && mpConfig?.mode !== "showdown") return;
  // 외곽 벽 중심은 ±40, 두께는 1이므로 안쪽 면(±39.5)에 투명 경계를 맞춘다.
  const innerEdge = 39.5;
  const limit = Math.max(0, innerEdge - radius);
  position.x = THREE.MathUtils.clamp(position.x, -limit, limit);
  position.z = THREE.MathUtils.clamp(position.z, -limit, limit);
}

function clampToZone(position, radius, zoneRadius) {
  const dx = position.x - state.safeCenter.x;
  const dz = position.z - state.safeCenter.y;
  const dist = Math.hypot(dx, dz);
  const maxDist = Math.max(0, zoneRadius - radius);
  if (dist > maxDist && dist > 0) {
    const scale = maxDist / dist;
    position.x = state.safeCenter.x + dx * scale;
    position.z = state.safeCenter.y + dz * scale;
  }
}

function intersectsRect(x, z, radius, rect) {
  if (rect.angle) {
    const cos = Math.cos(rect.angle);
    const sin = Math.sin(rect.angle);
    const dx = x - rect.x;
    const dz = z - rect.z;
    const localX = dx * cos - dz * sin;
    const localZ = dx * sin + dz * cos;
    const closestX = THREE.MathUtils.clamp(localX, -rect.width * 0.5, rect.width * 0.5);
    const closestZ = THREE.MathUtils.clamp(localZ, -rect.depth * 0.5, rect.depth * 0.5);
    return (localX - closestX) ** 2 + (localZ - closestZ) ** 2 < radius * radius;
  }
  const minX = rect.minX ?? (rect.x - (rect.halfW ?? rect.width * 0.5));
  const maxX = rect.maxX ?? (rect.x + (rect.halfW ?? rect.width * 0.5));
  const minZ = rect.minZ ?? (rect.z - (rect.halfD ?? rect.depth * 0.5));
  const maxZ = rect.maxZ ?? (rect.z + (rect.halfD ?? rect.depth * 0.5));
  const closestX = THREE.MathUtils.clamp(x, minX, maxX);
  const closestZ = THREE.MathUtils.clamp(z, minZ, maxZ);
  const dx = x - closestX;
  const dz = z - closestZ;
  return dx * dx + dz * dz < radius * radius;
}

function resolveMovementCollision(position, radius, zoneRadius = null) {
  const isShowdown = showdownMapGroup.visible || mpConfig?.mode === "showdown";
  if (isShowdown) clampToShowdownBounds(position, radius);
  else clampToWorld(position, radius);
  // Soccer Kick: the goal mouths have no wall, so keep everyone inside the touchlines and goal lines.
  if (state.soccerMode) {
    position.x = THREE.MathUtils.clamp(position.x, -SOCCER_FIELD_HALF_WIDTH + radius, SOCCER_FIELD_HALF_WIDTH - radius);
    position.z = THREE.MathUtils.clamp(position.z, -SOCCER_FIELD_HALF_LENGTH + radius, SOCCER_FIELD_HALF_LENGTH - radius);
  }

  if (zoneRadius !== null) {
    clampToZone(position, radius, zoneRadius);
  }

  for (const rect of state.lakeRects) {
    if (intersectsRect(position.x, position.z, radius, rect)) {
      const pushX = Math.min(Math.abs(position.x - rect.minX), Math.abs(position.x - rect.maxX));
      const pushZ = Math.min(Math.abs(position.z - rect.minZ), Math.abs(position.z - rect.maxZ));
      if (pushX < pushZ) {
        position.x = position.x < rect.x ? rect.minX - radius : rect.maxX + radius;
      } else {
        position.z = position.z < rect.z ? rect.minZ - radius : rect.maxZ + radius;
      }
    }
  }

  for (const solid of state.solids) {
    if (solid.type === "platform") continue;
    if (!intersectsRect(position.x, position.z, radius, solid)) {
      continue;
    }

    if (solid.angle) {
      const cos = Math.cos(solid.angle);
      const sin = Math.sin(solid.angle);
      const dx = position.x - solid.x;
      const dz = position.z - solid.z;
      let localX = dx * cos - dz * sin;
      let localZ = dx * sin + dz * cos;
      const halfWidth = solid.width * 0.5 + radius;
      const halfDepth = solid.depth * 0.5 + radius;
      const pushX = halfWidth - Math.abs(localX);
      const pushZ = halfDepth - Math.abs(localZ);
      if (pushX < pushZ) localX = Math.sign(localX || 1) * halfWidth;
      else localZ = Math.sign(localZ || 1) * halfDepth;
      position.x = solid.x + localX * cos + localZ * sin;
      position.z = solid.z - localX * sin + localZ * cos;
      continue;
    }

    const minX = solid.minX ?? (solid.x - (solid.halfW ?? solid.width * 0.5));
    const maxX = solid.maxX ?? (solid.x + (solid.halfW ?? solid.width * 0.5));
    const minZ = solid.minZ ?? (solid.z - (solid.halfD ?? solid.depth * 0.5));
    const maxZ = solid.maxZ ?? (solid.z + (solid.halfD ?? solid.depth * 0.5));
    const left = Math.abs((minX - radius) - position.x);
    const right = Math.abs((maxX + radius) - position.x);
    const top = Math.abs((minZ - radius) - position.z);
    const bottom = Math.abs((maxZ + radius) - position.z);
    const minPush = Math.min(left, right, top, bottom);
    if (minPush === left) {
      position.x = minX - radius;
    } else if (minPush === right) {
      position.x = maxX + radius;
    } else if (minPush === top) {
      position.z = minZ - radius;
    } else {
      position.z = maxZ + radius;
    }
  }

  if (zoneRadius !== null) {
    clampToZone(position, radius, zoneRadius);
  }
  clampToShowdownBounds(position, radius);
}

function isWallAhead(fighter, dirX, dirZ, lookahead) {
  const len = Math.hypot(dirX, dirZ);
  if (len < 0.0001) {
    return false;
  }
  const checkX = fighter.mesh.position.x + (dirX / len) * lookahead;
  const checkZ = fighter.mesh.position.z + (dirZ / len) * lookahead;
  const movementRadius = fighter.characterType === "chartreuse" ? 1.55 : fighter.radius;
  for (const solid of state.solids) {
    if (solid.type === "platform") continue;
    if (intersectsRect(checkX, checkZ, movementRadius, solid)) return true;
  }
  for (const rect of state.lakeRects) {
    if (intersectsRect(checkX, checkZ, movementRadius, rect)) return true;
  }
  return false;
}

function isPathBlocked(ax, az, bx, bz, radius) {
  const dx = bx - ax;
  const dz = bz - az;
  const len = Math.hypot(dx, dz);
  if (len < 0.1) return false;
  const step = Math.max(radius, 2);
  const steps = Math.ceil(len / step);
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    const cx = ax + dx * t;
    const cz = az + dz * t;
    for (const solid of state.solids) {
      if (intersectsRect(cx, cz, radius, solid)) return true;
    }
    for (const rect of state.lakeRects) {
      if (intersectsRect(cx, cz, radius, rect)) return true;
    }
  }
  return false;
}

function findNavTarget(fighter, targetX, targetZ) {
  const fx = fighter.mesh.position.x;
  const fz = fighter.mesh.position.z;
  const navRadius = fighter.radius * 0.85;
  const goalShift = Math.hypot(
    targetX - (fighter._navGoalX ?? targetX),
    targetZ - (fighter._navGoalZ ?? targetZ),
  );
  const waypointDistance = fighter._navResult
    ? Math.hypot(fighter._navResult.x - fx, fighter._navResult.z - fz)
    : 0;
  const canKeepWaypoint = fighter._navResult?.isWaypoint
    && waypointDistance > 1
    && goalShift < 4
    && !isPathBlocked(fx, fz, fighter._navResult.x, fighter._navResult.z, navRadius);
  if (canKeepWaypoint || (fighter._navUntil && state.gameTime < fighter._navUntil && goalShift < 1)) {
    return fighter._navResult;
  }
  const result = _computeNavTarget(fighter, targetX, targetZ);
  fighter._navUntil = state.gameTime + 0.6;
  fighter._navGoalX = targetX;
  fighter._navGoalZ = targetZ;
  fighter._navResult = result;
  return result;
}

function _computeNavTarget(fighter, targetX, targetZ) {
  const fx = fighter.mesh.position.x;
  const fz = fighter.mesh.position.z;
  const navRadius = fighter.radius * 0.85;
  if (!isPathBlocked(fx, fz, targetX, targetZ, navRadius)) {
    return { x: targetX, z: targetZ, isWaypoint: false };
  }
  const pad = fighter.radius + 0.6;
  const searchRange = 25;
  let bestCorner = null;
  let bestScore = Infinity;
  const obstacles = state.solids.concat(state.lakeRects);
  for (const ob of obstacles) {
    if (Math.abs(ob.x - fx) > searchRange && Math.abs(ob.x - targetX) > searchRange) continue;
    if (Math.abs(ob.z - fz) > searchRange && Math.abs(ob.z - targetZ) > searchRange) continue;
    const corners = [
      { x: ob.minX - pad, z: ob.minZ - pad },
      { x: ob.maxX + pad, z: ob.minZ - pad },
      { x: ob.minX - pad, z: ob.maxZ + pad },
      { x: ob.maxX + pad, z: ob.maxZ + pad },
    ];
    for (const c of corners) {
      const distToCorner = Math.hypot(c.x - fx, c.z - fz);
      if (distToCorner < 1 || distToCorner > searchRange) continue;
      const cornerToTarget = Math.hypot(c.x - targetX, c.z - targetZ);
      const score = distToCorner + cornerToTarget;
      if (score >= bestScore) continue;
      if (isPathBlocked(fx, fz, c.x, c.z, navRadius)) continue;
      bestScore = score;
      bestCorner = { ...c, isWaypoint: true };
    }
  }
  return bestCorner || { x: targetX, z: targetZ, isWaypoint: false };
}

function findWallEscapeDir(fighter, dirX, dirZ, lookahead) {
  if (!isWallAhead(fighter, dirX, dirZ, lookahead)) {
    return null;
  }
  const baseAngle = Math.atan2(dirX, dirZ);
  const step = Math.PI / 8;
  for (let i = 1; i <= 8; i++) {
    for (const sign of [1, -1]) {
      const angle = baseAngle + sign * step * i;
      const dx = Math.sin(angle);
      const dz = Math.cos(angle);
      if (!isWallAhead(fighter, dx, dz, lookahead)) {
        return { x: dx, z: dz };
      }
    }
  }
  return null;
}

function moveFighter(fighter, desiredMove, dt) {
  if (fighter.dead || fighter.seasonActionLocked || (fighter.mintFrozenUntil ?? 0) > state.gameTime) {
    return;
  }

  const pos = fighter.mesh.position;
  const next = tempVec32.copy(pos);
  next.x += desiredMove.x * dt;
  next.z += desiredMove.z * dt;
  const zone = (fighter.isPlayer && !state.goldRushMode && !state.chopWoodMode && !state.trainingMode && !state.takedownMode) ? getCurrentZone() : null;
  // 샤르트뢰즈 GLB는 기본 파이터보다 몸의 가로 폭이 넓다. 실제 피격 판정은
  // 유지하되 이동 충돌만 넓혀서 벽 안으로 몸이 파고들어 보이지 않게 한다.
  const movementRadius = fighter.characterType === "chartreuse" ? 1.55 : fighter.radius;
  resolveMovementCollision(next, movementRadius, zone ? zone.radius : null);

  pos.x = next.x;
  pos.z = next.z;
  fighter.shadow.position.set(pos.x, 0.04, pos.z);
}

function getCurrentZone() {
  const first = zonePhases[0];
  if (state.gameTime < first.end) {
    return {
      label: first.label,
      radius: first.radius,
      damage: first.damage,
      phaseEnd: first.end,
    };
  }

  for (let i = 1; i < zonePhases.length; i += 1) {
    const phase = zonePhases[i];
    const previous = zonePhases[i - 1];
    if (state.gameTime < phase.end) {
      const t = phase.end === phase.start ? 1 : THREE.MathUtils.clamp((state.gameTime - phase.start) / (phase.end - phase.start), 0, 1);
      const radius = THREE.MathUtils.lerp(previous.radius, phase.radius, t);
      return {
        label: phase.label,
        radius,
        damage: phase.damage,
        phaseEnd: phase.end,
      };
    }
  }

  const finalPhase = zonePhases[zonePhases.length - 1];
  return {
    label: finalPhase.label,
    radius: finalPhase.radius,
    damage: finalPhase.damage,
    phaseEnd: finalPhase.end,
  };
}

// Season 8 plays per-character basic and ultimate rig motions; older seasons keep the 0.6 s swing.
function seasonAttackMotionId(fighter) {
  return fighter.characterType + (fighter.attackMotionUltimate ? "Ultimate" : "");
}
function seasonAttackMotionDuration(fighter) {
  if (CURRENT_SEASON !== "beta8") return 0.6;
  return Math.max(0.6, BETA_ATTACK_PROFILES[seasonAttackMotionId(fighter)]?.duration ?? 0.6);
}

// ── Season 8 quest track: kills + healing/2,000 + damage/1,000 in real matches ──
// Rules and the 103 rewards are shared with the beta (config/beta8-quests.js); progress lives on the main account.
function recordSeasonQuestStat(kind, amount) {
  if (CURRENT_SEASON !== "beta8" || state.trainingMode || !state.running || state.gameOver || !state.questMatch) return;
  if (!Number.isFinite(amount) || amount <= 0) return;
  state.questMatch[kind] += amount;
}
function recordSeasonQuestDamage(target, attacker, dealt) {
  if (!attacker?.isPlayer || target === attacker || dealt <= 0) return;
  if (target.team != null && target.team === attacker.team) return;
  recordSeasonQuestStat("damage", dealt);
  if (target.health <= 0) recordSeasonQuestStat("kills", 1);
}
let questPanelPage = 0;
function renderSeasonQuestPanel(page = questPanelPage) {
  const panel = document.getElementById("season-quest-panel");
  const account = loadAccount();
  if (!panel) return;
  if (!account) { panel.innerHTML = `<p>${currentLang === "en" ? "Log in to track season quests." : "로그인하면 시즌 퀘스트가 기록됩니다."}</p>`; return; }
  const en = currentLang === "en";
  const points = questPoints(account.beta8Quests);
  const claimed = new Set(questClaims(account.beta8QuestClaimed));
  const number = n => n.toLocaleString(en ? "en-US" : "ko-KR", { maximumFractionDigits: 2 });
  const size = 10, lastPage = Math.ceil(BETA8_QUEST_REWARDS.length / size) - 1;
  questPanelPage = page = Math.max(0, Math.min(lastPage, Math.floor(Number(page) || 0)));
  const available = BETA8_QUEST_REWARDS.filter(r => points >= r.goal && !claimed.has(r.goal)).length;
  const rewardText = r => [r.coins ? `🪙 ${number(r.coins)}` : "", r.credits ? `★ ${number(r.credits)}` : ""].filter(Boolean).join(" + ");
  panel.innerHTML = `<div class="season-quest-summary"><strong>${en ? "Season points" : "시즌 누적"} ${number(points)}</strong><progress max="10000" value="${Math.min(10000, points)}"></progress>`
    + `<small>${en ? "Kill = 1 · Healing 2,000 = 1 · Damage 1,000 = 1 · Training excluded" : "킬 1 = 1점 · 회복 2,000 = 1점 · 피해 1,000 = 1점 · 훈련장 제외"}</small>`
    + `<small>${en ? "Claimed" : "수령"} ${claimed.size} / ${BETA8_QUEST_REWARDS.length}</small>`
    + `<button type="button" data-quest-claim-all ${available ? "" : "disabled"}>${en ? "Claim all" : "모두 받기"} (${available})</button></div>`
    + `<ol class="season-quest-list">` + BETA8_QUEST_REWARDS.slice(page * size, page * size + size).map(r => {
      const done = claimed.has(r.goal), ready = points >= r.goal;
      return `<li class="${done ? "is-claimed" : ready ? "is-ready" : ""}"><span>${number(r.goal)}${en ? " pts" : "점"}</span><span>${rewardText(r)}</span>`
        + (done ? `<em>${en ? "Claimed" : "수령 완료"}</em>` : `<button type="button" data-quest-claim="${r.goal}" ${ready ? "" : "disabled"}>${en ? "Claim" : "받기"}</button>`) + `</li>`;
    }).join("") + `</ol>`
    + `<nav class="season-quest-nav"><button type="button" data-quest-page="${page - 1}" ${page === 0 ? "disabled" : ""}>‹</button><span>${page + 1} / ${lastPage + 1}</span><button type="button" data-quest-page="${page + 1}" ${page === lastPage ? "disabled" : ""}>›</button></nav>`;
  panel.querySelectorAll("[data-quest-page]").forEach(b => b.addEventListener("click", () => renderSeasonQuestPanel(Number(b.dataset.questPage))));
  const claim = goals => {
    const acc = loadAccount(); if (!acc) return;
    const earned = { coins: 0, credits: 0 }; let count = 0;
    for (const goal of goals) { const reward = claimQuestReward(acc, goal); if (reward) { earned.coins += reward.coins; earned.credits += reward.credits; count++; } }
    if (!count) return;
    saveAccount(acc); audio.play("purchase"); renderSeasonQuestPanel(); updateLobbyUI(acc);
    showToast(`${count}${en ? " rewards · " : "단계 · "}${rewardText(earned)}`);
  };
  panel.querySelectorAll("[data-quest-claim]").forEach(b => b.addEventListener("click", () => claim([Number(b.dataset.questClaim)])));
  panel.querySelector("[data-quest-claim-all]")?.addEventListener("click", () => claim(BETA8_QUEST_REWARDS.map(r => r.goal)));
}
{
  const toggle = document.getElementById("season-quest-toggle");
  const panel = document.getElementById("season-quest-panel");
  if (toggle && panel) {
    toggle.hidden = CURRENT_SEASON !== "beta8";
    toggle.addEventListener("click", () => { panel.classList.toggle("hidden"); if (!panel.classList.contains("hidden")) renderSeasonQuestPanel(); });
  }
}

function getReloadInterval(fighter) {
  const reloadDur = CHARACTERS[fighter.characterType]?.reloadDuration ?? reloadDuration;
  return reloadDur;
}

function queueAttackHit(attacker, hitIndex, damage, executeAt) {
  state.scheduledHits.push({
    executeAt,
    attackerId: attacker.id,
    hitIndex,
    damage,
  });
}

// 크림슨 3연속 펀치 — 부채꼴 범위에 -25°, 0°, +25° 순서로 세 번 때린다
function beginCrimsonPunchCombo(fighter) {
  if (fighter.dead || fighter.ammo <= 0 || state.gameTime < fighter.nextAttackAt) {
    return false;
  }
  const charDef = CHARACTERS.crimson;
  fighter.ammo -= 1;
  fighter.nextAttackAt = state.gameTime + charDef.attackCooldown;
  fighter.attackSequenceEndsAt = state.gameTime + charDef.attackCooldown;
  fighter.attackSwing = 1;
  fighter.attackAnimTime = 0;
  fighter.spread = Math.min(1, fighter.spread + 0.12);
  fighter.recoilKick = Math.min(1.5, fighter.recoilKick + 0.4);
  fighter.lastCombatTime = state.gameTime;
  if (isInBush(fighter)) fighter.revealedUntil = state.gameTime + 3;

  const interval = charDef.attackIntervalMs / 1000;
  for (let i = 0; i < charDef.attackCount; i += 1) {
    queueAttackHit(fighter, i, charDef.attackDamages?.[i] ?? charDef.attackDamage, state.gameTime + interval * i);
  }
  // 원격 플레이어는 예약된 타격이 취소되고 이 이펙트만 남으므로 여기서 한 번 띄운다
  createCrimsonPunchEffect(fighter, fighter.yaw, charDef.attackRange);
  if (fighter.isPlayer) audio.play("attack");
  return true;
}

// 부채꼴 판정 — 범위 안 적을 전부 때리고, 명중하면 궁극기 게이지가 찬다
function resolveCrimsonPunch(attacker, hitIndex, damage) {
  const charDef = CHARACTERS.crimson;
  const centerYaw = attacker.yaw + (charDef.attackAngles[hitIndex] ?? 0);
  const range = charDef.attackRange;
  let hitCount = 0;

  for (const target of state.players) {
    if (target.id === attacker.id || target.dead) continue;
    if (areSameTeam(target, attacker)) continue;

    const deltaX = target.mesh.position.x - attacker.mesh.position.x;
    const deltaZ = target.mesh.position.z - attacker.mesh.position.z;
    const dist = Math.hypot(deltaX, deltaZ);
    if (dist > range + target.radius) continue;
    if (!isFighterVisible(attacker, target)) continue;

    const targetYaw = Math.atan2(deltaX, deltaZ);
    let diff = targetYaw - centerYaw;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    if (Math.abs(diff) > charDef.attackHalfAngle) continue;

    applyDamage(target, damage, attacker);
    tempVec3.copy(target.mesh.position);
    tempVec3.y = 1.6;
    createHitSpark(tempVec3);
    hitCount += 1;
  }

  createCrimsonPunchEffect(attacker, centerYaw, range);

  if (hitCount > 0) {
    attacker.crimsonUltimateCharge = Math.min(
      charDef.ultimate.chargeRequired,
      (attacker.crimsonUltimateCharge ?? 0) + 1,
    );
    if (attacker.isPlayer) {
      flashHitMarker();
      audio.play("hit");
    }
  }
}

function createCrimsonPunchEffect(attacker, yaw, range) {
  const cx = attacker.mesh.position.x + Math.sin(yaw) * range * 0.6;
  const cz = attacker.mesh.position.z + Math.cos(yaw) * range * 0.6;

  const fist = new THREE.Mesh(
    new THREE.SphereGeometry(0.38, 8, 6),
    new THREE.MeshBasicMaterial({ color: 0xa00000, transparent: true, opacity: 0.9 }),
  );
  fist.position.set(cx, 1.2, cz);
  scene.add(fist);
  state.effects.push({ mesh: fist, life: 0.14, maxLife: 0.14, type: "fist" });

  const impact = new THREE.Mesh(
    new THREE.RingGeometry(0.25, 0.55, 12),
    new THREE.MeshBasicMaterial({
      color: 0xff5a4a,
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
  );
  impact.rotation.y = yaw;
  impact.rotation.x = Math.PI / 2;
  impact.position.set(cx, 1.2, cz);
  scene.add(impact);
  state.effects.push({ mesh: impact, life: 0.2, maxLife: 0.2, type: "punchImpact" });
}

function createGoldIngotGeometry() {
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array([
    -0.28, -0.11, -0.18, 0.28, -0.11, -0.18, 0.28, -0.11, 0.18, -0.28, -0.11, 0.18,
    -0.19, 0.11, -0.11, 0.19, 0.11, -0.11, 0.19, 0.11, 0.11, -0.19, 0.11, 0.11,
  ]), 3));
  geometry.setIndex([0, 2, 1, 0, 3, 2, 4, 5, 6, 4, 6, 7, 0, 1, 5, 0, 5, 4, 1, 2, 6, 1, 6, 5, 2, 3, 7, 2, 7, 6, 3, 0, 4, 3, 4, 7]);
  geometry.computeVertexNormals();
  return geometry;
}

function spawnGoldProjectile(fighter, position, yaw, stage, attackId) {
  const def = CHARACTERS.gold;
  const colors = [0, 0xffd347, 0xf6b91f, 0xffed8a];
  const radii = [0, def.stage1Size / 2, 0.26, def.projectileRadius];
  const geometry = stage === 1 ? new THREE.DodecahedronGeometry(def.stage1Size / 2, 0)
    : stage === 3 ? createGoldIngotGeometry() : new THREE.SphereGeometry(radii[stage], 8, 6);
  const mesh = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color: colors[stage], emissive: colors[stage], emissiveIntensity: 0.8, metalness: 0.55, roughness: 0.25 }));
  mesh.position.set(position.x, 1.3, position.z);
  mesh.rotation.y = yaw;
  scene.add(mesh);
  state.projectiles.push({
    ownerId: fighter.id, x: position.x, z: position.z,
    vx: Math.sin(yaw) * def[`stage${stage}Speed`], vz: Math.cos(yaw) * def[`stage${stage}Speed`],
    damage: def[`stage${stage}Damage`], range: def[`stage${stage}Range`], distTraveled: 0,
    launchAt: state.gameTime, mesh, projRadius: radii[stage], hitTargetIds: new Set(),
    goldStage: stage, goldAttackId: attackId, goldYaw: yaw,
  });
}

function splitGoldProjectile(proj, fighter) {
  const origin = new THREE.Vector3(proj.x, 0, proj.z);
  if (proj.goldStage === 1) {
    spawnGoldProjectile(fighter, origin, proj.goldYaw - Math.PI / 2, 2, proj.goldAttackId);
    spawnGoldProjectile(fighter, origin, proj.goldYaw + Math.PI / 2, 2, proj.goldAttackId);
    createGoldImpactEffect(origin, CHARACTERS.gold.stage1SplashRadius);
  } else if (proj.goldStage === 2) {
    for (let i = 0; i < 6; i += 1) spawnGoldProjectile(fighter, origin, proj.goldYaw + i * Math.PI / 3, 3, proj.goldAttackId);
  }
}

function createGoldImpactEffect(position, radius = 1) {
  const ring = new THREE.Mesh(new THREE.RingGeometry(Math.max(0.16, radius - 0.18), radius, 24), new THREE.MeshBasicMaterial({ color: 0xffd347, transparent: true, opacity: 0.78, side: THREE.DoubleSide, depthWrite: false }));
  ring.rotation.x = -Math.PI / 2;
  ring.position.set(position.x, 0.14, position.z);
  scene.add(ring);
  state.effects.push({ mesh: ring, life: 0.35, maxLife: 0.35, type: "goldImpact" });
}

function applyGoldProjectileHit(proj, target, fighter) {
  const hitStages = fighter.goldAttackCharges.get(proj.goldAttackId) ?? { charge: 0, targets: new Map() };
  fighter.goldAttackCharges.set(proj.goldAttackId, hitStages);
  const dealStage = (hitTarget) => {
    const stages = hitStages.targets.get(hitTarget.id) ?? new Set();
    if (stages.has(proj.goldStage)) return;
    stages.add(proj.goldStage);
    hitStages.targets.set(hitTarget.id, stages);
    const dealt = applyDamage(hitTarget, proj.damage, fighter);
    if (dealt <= 0) return;
    const value = [0, 3, 2, 1][proj.goldStage];
    const award = Math.max(0, Math.min(value, CHARACTERS.gold.maxChargePerAttack - hitStages.charge));
    hitStages.charge += award;
    fighter.goldUltimateCharge = Math.min(CHARACTERS.gold.ultimate.chargeRequired, fighter.goldUltimateCharge + award);
  };
  dealStage(target);
  if (proj.goldStage === 1) {
    for (const other of state.players) {
      if (other.dead || other.id === fighter.id) continue;
      if (areSameTeam(other, fighter)) continue;
      if (Math.hypot(other.mesh.position.x - target.mesh.position.x, other.mesh.position.z - target.mesh.position.z) <= CHARACTERS.gold.stage1SplashRadius) dealStage(other);
    }
  }
  createGoldImpactEffect(target.mesh.position, proj.goldStage === 1 ? CHARACTERS.gold.stage1SplashRadius : 0.65);
}

function beginGoldAttack(fighter) {
  if (fighter.dead || fighter.ammo <= 0 || state.gameTime < fighter.nextAttackAt) return false;
  fighter.ammo -= 1;
  fighter.nextAttackAt = state.gameTime + CHARACTERS.gold.attackCooldown;
  fighter.attackSequenceEndsAt = fighter.nextAttackAt;
  fighter.attackSwing = 1;
  fighter.attackAnimTime = 0;
  fighter.lastCombatTime = state.gameTime;
  const attackId = `${fighter.id}:${state.gameTime.toFixed(3)}`;
  fighter.goldAttackCharges.set(attackId, { charge: 0, targets: new Map() });
  spawnGoldProjectile(fighter, fighter.mesh.position, fighter.yaw, 1, attackId);
  if (fighter.isPlayer) audio.play("projectileFire");
  return true;
}

function hitForwardArea(fighter, range, width, damage, knockback = 0) {
  let hitCount = 0;
  const sx = Math.sin(fighter.yaw), sz = Math.cos(fighter.yaw);
  for (const target of state.players) {
    if (target === fighter || target.dead || (fighter.team && target.team === fighter.team)) continue;
    const dx = target.mesh.position.x - fighter.mesh.position.x, dz = target.mesh.position.z - fighter.mesh.position.z;
    const forward = dx * sx + dz * sz, side = dx * sz - dz * sx;
    if (forward < 0 || forward > range || Math.abs(side) > width / 2 + target.radius) continue;
    if (applyDamage(target, damage, fighter) <= 0) continue;
    hitCount++;
    if (knockback) target.blueKnockback = { x: sx * knockback, z: sz * knockback };
  }
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, .25, range), new THREE.MeshBasicMaterial({ color: 0x66eaff, transparent: true, opacity: .55 }));
  mesh.position.set(fighter.mesh.position.x + sx * range / 2, .3, fighter.mesh.position.z + sz * range / 2); mesh.rotation.y = fighter.yaw;
  scene.add(mesh); state.effects.push({ mesh, life: .3, maxLife: .3, type: "azureWave" });
  return hitCount;
}

function beginAzureAttack(fighter) {
  const def = CHARACTERS.azure;
  if (fighter.dead || fighter.ammo <= 0 || state.gameTime < fighter.nextAttackAt) return false;
  fighter.ammo--; fighter.nextAttackAt = state.gameTime + def.attackCooldown; fighter.attackAnimTime = 0;
  moveFighter(fighter, new THREE.Vector3(Math.sin(fighter.yaw) * def.surfDashDistance, 0, Math.cos(fighter.yaw) * def.surfDashDistance), 1);
  if (hitForwardArea(fighter, def.surfLength, def.surfWidth, def.surfDamage)) fighter.azureUltimateCharge = Math.min(def.ultimate.chargeRequired, fighter.azureUltimateCharge + 1);
  return true;
}

function tryUseAzureUltimate(fighter) {
  const def = CHARACTERS.azure.ultimate;
  if (fighter.azureUltimateCharge < def.chargeRequired) return false;
  fighter.azureUltimateCharge = 0;
  hitForwardArea(fighter, def.range, def.width, def.damage, def.knockback);
  return true;
}

const mainYellowDevices = [];
const mainYellowWires = [];

function clearMainYellowWires() {
  while (mainYellowWires.length) disposeSceneObject(mainYellowWires.pop());
}

function createMainYellowWire(start, end) {
  const wire = createYellowCircuitWireMesh(start, end);
  scene.add(wire);
  mainYellowWires.push(wire);
}

function refreshMainYellowWires() {
  clearMainYellowWires();
  const ownerIds = new Set(mainYellowDevices.map((device) => device.ownerId));
  for (const ownerId of ownerIds) {
    const devices = mainYellowDevices.filter((device) => device.ownerId === ownerId);
    for (let index = 1; index < devices.length; index += 1) {
      const start = devices[index - 1].mesh.position.clone();
      const end = devices[index].mesh.position.clone();
      start.y += 0.5;
      end.y += 0.5;
      createMainYellowWire(start, end);
    }
  }
}

function clearMainYellowDevices() {
  clearMainYellowWires();
  while (mainYellowDevices.length) disposeSceneObject(mainYellowDevices.pop().mesh);
}

function pointToSegmentDistance2D(pointX, pointZ, startX, startZ, endX, endZ) {
  const dx = endX - startX;
  const dz = endZ - startZ;
  const lengthSquared = dx * dx + dz * dz;
  const t = lengthSquared > 0
    ? THREE.MathUtils.clamp(((pointX - startX) * dx + (pointZ - startZ) * dz) / lengthSquared, 0, 1)
    : 0;
  return Math.hypot(pointX - (startX + dx * t), pointZ - (startZ + dz * t));
}

function installMainYellowDevice(projectile, owner) {
  const def = CHARACTERS.yellow.ultimate;
  projectile.mesh.position.set(projectile.x, 0.02, projectile.z);
  const device = { mesh: projectile.mesh, ownerId: owner.id };
  mainYellowDevices.push(device);
  const owned = mainYellowDevices.filter((entry) => entry.ownerId === owner.id);
  if (owned.length > def.maxDevices) {
    const oldest = owned[0];
    const index = mainYellowDevices.indexOf(oldest);
    if (index >= 0) mainYellowDevices.splice(index, 1);
    disposeSceneObject(oldest.mesh);
  }
  refreshMainYellowWires();
  createElectricHitEffect(projectile.x, projectile.z);
}

function activateMainYellowCircuit(owner) {
  const def = CHARACTERS.yellow.ultimate;
  const devices = mainYellowDevices.filter((entry) => entry.ownerId === owner.id);
  if (devices.length < 2) return false;
  for (let i = 1; i < devices.length; i += 1) {
    const a = devices[i - 1].mesh.position;
    const b = devices[i].mesh.position;
    if (Math.hypot(b.x - a.x, b.z - a.z) <= 0.001) continue;
    const line = createYellowCircuitWireMesh(
      new THREE.Vector3(a.x, a.y + 0.54, a.z),
      new THREE.Vector3(b.x, b.y + 0.54, b.z),
      true,
    );
    line.material.transparent = true;
    line.material.opacity = 1;
    scene.add(line);
    state.effects.push({ mesh: line, life: def.circuitDuration, maxLife: def.circuitDuration, type: "yellowCircuit" });
    for (const target of state.players) {
      if (target === owner || target.dead || areSameTeam(target, owner)) continue;
      if (pointToSegmentDistance2D(target.mesh.position.x, target.mesh.position.z, a.x, a.z, b.x, b.z) > def.connectionRadius + target.radius) continue;
      const dealt = applyDamage(target, def.connectionDamage, owner);
      if (dealt <= 0) continue;
      target.shockUntil = state.gameTime + CHARACTERS.yellow.shockDuration;
      target.shockSlowOverride = null;
      createElectricHitEffect(target.mesh.position.x, target.mesh.position.z);
    }
  }
  return true;
}

function tryUseYellowUltimate(fighter) {
  const def = CHARACTERS.yellow.ultimate;
  if ((fighter.yellowUltimateCharge ?? 0) < def.chargeRequired) return false;
  fighter.yellowUltimateCharge = 0;
  let castDistance = CHARACTERS.yellow.electricRange;
  if (fighter.isPlayer && Number.isFinite(mouseAimWorld.x) && Number.isFinite(mouseAimWorld.z)) {
    const aimedDistance = Math.hypot(mouseAimWorld.x - fighter.mesh.position.x, mouseAimWorld.z - fighter.mesh.position.z);
    if (aimedDistance > 0.5) castDistance = aimedDistance;
  }
  const yaw = fighter.yaw;
  const startX = fighter.mesh.position.x + Math.sin(yaw) * 0.75;
  const startZ = fighter.mesh.position.z + Math.cos(yaw) * 0.75;
  const mesh = createYellowCircuitDeviceMesh();
  mesh.position.set(startX, 1.25, startZ);
  scene.add(mesh);
  state.projectiles.push({
    mesh,
    ownerId: fighter.id,
    x: startX,
    z: startZ,
    vx: Math.sin(yaw) * def.deviceThrowSpeed,
    vz: Math.cos(yaw) * def.deviceThrowSpeed,
    damage: 0,
    range: Math.max(0.25, castDistance - 0.75),
    farThreshold: Infinity,
    farMultiplier: 1,
    distTraveled: 0,
    launchAt: state.gameTime,
    projRadius: 0.4,
    isYellowDevice: true,
  });
  if (fighter.isPlayer) audio.play("projectileFire");
  return true;
}

function beginAttackCore(fighter) {
  if (modelLoading.blocking) return false;
  if (SEASON_ENGINE) return state.gameTime >= state.freezeUntil && !fighter.dead && getSeasonCombat().fire(fighter);
  if (state.gameTime < state.freezeUntil || (fighter.mintFrozenUntil ?? 0) > state.gameTime) return false;
  if (fighter.malfunctionUntil > state.gameTime) return false;
  if (fighter.characterType === "green") {
    return beginBoomerangAttack(fighter);
  }
  if (fighter.characterType === "blue") {
    return beginBulletAttack(fighter);
  }
  if (fighter.characterType === "orange") {
    return beginBombAttack(fighter);
  }
  if (fighter.characterType === "yellow") {
    return beginElectricAttack(fighter);
  }
  if (fighter.characterType === "cyan") {
    return beginSpreadLineAttack(fighter);
  }
  if (fighter.characterType === "purple") {
    return beginPoisonAttack(fighter);
  }
  if (fighter.characterType === "pink") {
    return beginHealCircleAttack(fighter);
  }
  if (fighter.characterType === "crimson") {
    return beginCrimsonPunchCombo(fighter);
  }
  if (fighter.characterType === "gold") {
    return beginGoldAttack(fighter);
  }
  if (fighter.characterType === "ivory") {
    return beginIvoryAttack(fighter);
  }
  if (fighter.characterType === "chartreuse") {
    return beginChartreuseAttack(fighter);
  }
  if (fighter.characterType === "mint") {
    return beginMintAttack(fighter);
  }
  if (fighter.characterType === "azure") return beginAzureAttack(fighter);
  if (fighter.dead || fighter.ammo <= 0 || state.gameTime < fighter.nextAttackAt) {
    return false;
  }

  const charCooldown = CHARACTERS[fighter.characterType]?.attackCooldown ?? attackCooldown;
  fighter.ammo -= 1;
  fighter.nextAttackAt = state.gameTime + charCooldown;
  fighter.attackSequenceEndsAt = state.gameTime + charCooldown;
  fighter.attackSwing = 1;
  fighter.attackAnimTime = 0;
  fighter.spread = Math.min(1, fighter.spread + 0.18);
  fighter.recoilKick = Math.min(1.5, fighter.recoilKick + 0.5);
  fighter.lastCombatTime = state.gameTime;
  if (isInBush(fighter)) fighter.revealedUntil = state.gameTime + 3;

  attackEvents.forEach((event, index) => {
    queueAttackHit(fighter, index, event.damage, state.gameTime + event.delay);
  });

  createAttackEffect(fighter, 0);
  if (fighter.isPlayer) {
    audio.play("attack");
  }
  return true;
}

function beginAttack(fighter) {
  const started = beginAttackCore(fighter);
  if (started && fighter.isPlayer && mpConfig) {
    mp.relay("ATTACK", {
      yaw: fighter.yaw,
      attackIndex: fighter.attackIndex ?? 0,
      ...(SEASON_ENGINE ? {aimX:mouseAimWorld.x,aimZ:mouseAimWorld.z} : {}),
    });
  }
  return started;
}

function findAutoAimTarget(player) {
  let best = null;
  let bestDistance = Infinity;
  for (const fighter of state.players) {
    if (fighter.id === player.id || fighter.dead) continue;
    if (areSameTeam(fighter, player)) continue;
    if (!isFighterVisible(player, fighter)) continue;
    const dx = fighter.mesh.position.x - player.mesh.position.x;
    const dz = fighter.mesh.position.z - player.mesh.position.z;
    const dist = Math.hypot(dx, dz);
    if (dist < bestDistance) {
      bestDistance = dist;
      best = fighter;
    }
  }
  return best;
}

function getAttackRange(fighter) {
  if (SEASON_ENGINE) return getSeasonCombat().world.range(getSeasonCombat().actor(fighter));
  let baseRange = attackDepth;
  if (fighter.characterType === "green") baseRange = CHARACTERS.green.boomerangRange;
  else if (fighter.characterType === "blue") baseRange = CHARACTERS.blue.bulletRange;
  else if (fighter.characterType === "orange") baseRange = CHARACTERS.orange.bombRange;
  else if (fighter.characterType === "yellow") baseRange = CHARACTERS.yellow.electricRange;
  else if (fighter.characterType === "cyan") baseRange = CHARACTERS.cyan.spreadLineRange;
  else if (fighter.characterType === "purple") baseRange = CHARACTERS.purple.needleRange;
  else if (fighter.characterType === "pink") baseRange = CHARACTERS.pink.healCircleRange;
  else if (fighter.characterType === "crimson") baseRange = CHARACTERS.crimson.attackRange;
  else if (fighter.characterType === "gold") baseRange = CHARACTERS.gold.stage1Range;
  else if (fighter.characterType === "ivory") baseRange = CHARACTERS.ivory.iceCreamRange;
  else if (fighter.characterType === "chartreuse") baseRange = CHARACTERS.chartreuse.chartreuseRange;
  else if (fighter.characterType === "mint") baseRange = CHARACTERS.mint.iceBulletRange;
  return baseRange;
}

function getMoveSpeed(fighter) {
  if (SEASON_ENGINE) return 8 * CHARACTERS[fighter.characterType].moveSpeedMultiplier * (fighter.seasonSlow ?? 1);
  if ((fighter.mintFrozenUntil ?? 0) > state.gameTime) return 0;
  const multiplier = CHARACTERS[fighter.characterType]?.moveSpeedMultiplier ?? 1.0;
  let speed = baseMoveSpeed * multiplier;
  if (fighter.shockUntil && state.gameTime < fighter.shockUntil) {
    const slowPercent = fighter.shockSlowOverride ?? CHARACTERS.yellow.shockSlowPercent;
    speed *= (1 - slowPercent);
  }
  if (fighter.malfunctionUntil > state.gameTime) speed *= 0.5;
  return speed;
}

function createBulletMesh(position, yaw) {
  const mesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.18, 8, 6),
    new THREE.MeshBasicMaterial({ color: 0x0000ff }),
  );
  mesh.position.set(
    position.x + Math.sin(yaw) * 0.9,
    1.3,
    position.z + Math.cos(yaw) * 0.9,
  );
  scene.add(mesh);
  return mesh;
}

function beginBulletAttack(fighter) {
  if (fighter.dead || fighter.ammo <= 0 || state.gameTime < fighter.nextAttackAt) {
    return false;
  }
  const charDef = CHARACTERS.blue;
  fighter.ammo -= 1;
  fighter.nextAttackAt = state.gameTime + charDef.attackCooldown;
  fighter.attackSequenceEndsAt = state.gameTime + charDef.attackCooldown;
  fighter.attackSwing = 1;
  fighter.attackAnimTime = 0;
  fighter.spread = Math.min(1, fighter.spread + 0.06);
  fighter.lastCombatTime = state.gameTime;
  if (isInBush(fighter)) fighter.revealedUntil = state.gameTime + 3;

  const yaw = fighter.yaw;
  const mesh = createBulletMesh(fighter.mesh.position, yaw);
  state.projectiles.push({
    ownerId: fighter.id,
    x: fighter.mesh.position.x + Math.sin(yaw) * 0.9,
    z: fighter.mesh.position.z + Math.cos(yaw) * 0.9,
    vx: Math.sin(yaw) * charDef.bulletSpeed,
    vz: Math.cos(yaw) * charDef.bulletSpeed,
    damage: charDef.bulletDamage,
    range: charDef.bulletRange,
    farThreshold: Infinity,
    farMultiplier: 1,
    distTraveled: 0,
    launchAt: state.gameTime,
    mesh,
    isBullet: true,
    isPenetrating: false,
  });

  if (fighter.isPlayer) {
    audio.play("projectileFire");
  }
  return true;
}

function createBoomerangMesh(position, yaw) {
  const mesh = new THREE.Mesh(
    new THREE.TorusGeometry(0.28, 0.08, 6, 14, Math.PI * 1.4),
    new THREE.MeshStandardMaterial({ color: 0x5dea6a, roughness: 0.5, metalness: 0.1 }),
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.rotation.z = yaw;
  mesh.position.set(position.x, 1.2, position.z);
  mesh.castShadow = false;
  scene.add(mesh);
  return mesh;
}

function beginBoomerangAttack(fighter) {
  if (fighter.dead || fighter.ammo <= 0 || state.gameTime < fighter.nextAttackAt) {
    return false;
  }

  const charDef = CHARACTERS.green;
  fighter.ammo -= 1;
  fighter.nextAttackAt = state.gameTime + charDef.attackCooldown;
  fighter.attackSequenceEndsAt = state.gameTime + charDef.attackCooldown;
  fighter.attackSwing = 1;
  fighter.attackAnimTime = 0;
  fighter.spread = Math.min(1, fighter.spread + 0.12);
  fighter.lastCombatTime = state.gameTime;
  if (isInBush(fighter) || fighter.greenUltimateBush?.expiresAt > state.gameTime) {
    fighter.revealedUntil = Math.max(fighter.revealedUntil ?? 0, state.gameTime + CHARACTERS.green.ultimate.revealDuration);
    setGreenConcealedVisual(fighter, false);
  }

  charDef.boomerangAngles.forEach((angleOffset, index) => {
    const yaw = fighter.yaw + angleOffset;
    const mesh = createBoomerangMesh(fighter.mesh.position, yaw);
    mesh.visible = false;
    state.projectiles.push({
      ownerId: fighter.id,
      x: fighter.mesh.position.x,
      z: fighter.mesh.position.z,
      vx: Math.sin(yaw) * charDef.boomerangSpeed,
      vz: Math.cos(yaw) * charDef.boomerangSpeed,
      damage: charDef.boomerangDamage,
      range: charDef.boomerangRange,
      farThreshold: charDef.boomerangFarThreshold,
      farMultiplier: charDef.boomerangFarMultiplier,
      distTraveled: 0,
      launchAt: state.gameTime + index * 0.08,
      mesh,
      projRadius: 0.34,
      isBoomerang: true,
      bounceCount: 0,
    });
  });

  if (fighter.isPlayer) {
    audio.play("projectileFire");
  }
  return true;
}

function beginIvoryAttack(fighter) {
  if (fighter.dead || fighter.ammo <= 0 || state.gameTime < fighter.nextAttackAt) return false;
  const def = CHARACTERS.ivory;
  fighter.ammo -= 1;
  fighter.nextAttackAt = state.gameTime + def.attackCooldown;
  fighter.attackSequenceEndsAt = state.gameTime + def.attackCooldown;
  fighter.attackSwing = 1;
  fighter.attackAnimTime = 0;
  fighter.lastCombatTime = state.gameTime;
  const yaw = fighter.yaw;
  const mesh = createIvoryScoopMesh();
  mesh.position.set(fighter.mesh.position.x + Math.sin(yaw), 1.2, fighter.mesh.position.z + Math.cos(yaw));
  // 아이보리는 직선 즉발탄이 아니라 손에서 잠깐 준비한 뒤 포물선으로 던진다.
  // launchAt 전에는 숨겨 두어 클릭 순간 투사체가 먼저 튀어나오는 현상도 막는다.
  mesh.visible = false;
  scene.add(mesh);
  state.projectiles.push({ ownerId: fighter.id, x: mesh.position.x, z: mesh.position.z, vx: Math.sin(yaw) * def.iceCreamSpeed, vz: Math.cos(yaw) * def.iceCreamSpeed, damage: def.iceCreamDamage, range: def.iceCreamRange, farThreshold: Infinity, farMultiplier: 1, distTraveled: 0, launchAt: state.gameTime + 0.2, mesh, isIvoryIceCream: true, projRadius: 0.42 });
  if (fighter.isPlayer) audio.play("projectileFire");
  return true;
}

function spawnMintIceBullet(fighter, yaw) {
  if (fighter.dead || !fighter.mesh?.parent || (fighter.mintFrozenUntil ?? 0) > state.gameTime) return;
  const charDef = CHARACTERS.mint;
  const mesh = new THREE.Group();
  const core = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.2, 0.34, 6, 12),
    new THREE.MeshStandardMaterial({
      color: 0xb9ffe8, emissive: 0x42dcb2, emissiveIntensity: 0.7,
      roughness: 0.28, metalness: 0.02,
    }),
  );
  core.rotation.x = Math.PI / 2;
  const frost = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.24, 0),
    new THREE.MeshBasicMaterial({
      color: 0xeaffff, transparent: true, opacity: 0.72,
      depthWrite: false, blending: THREE.AdditiveBlending,
    }),
  );
  frost.scale.set(0.62, 0.62, 1.35);
  frost.rotation.z = Math.PI / 4;
  mesh.add(core, frost);
  mesh.position.set(
    fighter.mesh.position.x + Math.sin(yaw) * 0.9,
    1.3,
    fighter.mesh.position.z + Math.cos(yaw) * 0.9,
  );
  mesh.rotation.y = yaw;
  scene.add(mesh);
  createMintIceHitEffect(mesh.position.x, mesh.position.z, 0.45);
  state.projectiles.push({
    ownerId: fighter.id,
    x: mesh.position.x,
    z: mesh.position.z,
    vx: Math.sin(yaw) * charDef.iceBulletSpeed,
    vz: Math.cos(yaw) * charDef.iceBulletSpeed,
    damage: charDef.iceBulletDamage,
    range: charDef.iceBulletRange,
    farThreshold: Infinity,
    farMultiplier: 1,
    distTraveled: 0,
    launchAt: state.gameTime,
    mesh,
    isBullet: true,
    isMintIce: true,
    isPenetrating: false,
    projRadius: 0.24,
  });
}

function applyMintIce(target, amount) {
  if (!target || target.dead || target.health <= 0) return;
  const def = CHARACTERS.mint;
  target.mintIce = Math.min(def.freezeThreshold, (target.mintIce ?? 0) + amount);
  if (target.mintIce >= def.freezeThreshold) {
    target.mintIce = 0;
    target.mintFrozenUntil = state.gameTime + def.freezeDuration;
  }
}

function applyMintBulletHit(attacker, target, dealt) {
  if (dealt <= 0) return;
  applyMintIce(target, CHARACTERS.mint.icePerHit);
  if (attacker?.characterType === "mint") {
    attacker.mintUltimateCharge = Math.min(CHARACTERS.mint.ultimate.chargeRequired, (attacker.mintUltimateCharge ?? 0) + 1);
  }
}

function tryUseMintUltimate(fighter = getPlayer()) {
  if (!fighter || fighter.dead || fighter.characterType !== "mint" || !state.running) return false;
  if ((fighter.mintFrozenUntil ?? 0) > state.gameTime || (fighter.malfunctionUntil ?? 0) > state.gameTime) return false;
  const def = CHARACTERS.mint.ultimate;
  if ((fighter.mintUltimateCharge ?? 0) < def.chargeRequired) return false;
  fighter.mintUltimateCharge = 0;
  fighter.lastCombatTime = state.gameTime;
  const x = fighter.mesh.position.x + Math.sin(fighter.yaw) * def.castRange;
  const z = fighter.mesh.position.z + Math.cos(fighter.yaw) * def.castRange;
  const launchY = (fighter.mesh.position.y ?? 0) + 1.35;
  const mesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.34, 14, 10),
    new THREE.MeshStandardMaterial({ color: 0x8fffe9, emissive: 0x38cfc4, emissiveIntensity: 0.5, roughness: 0.35 }),
  );
  mesh.position.set(fighter.mesh.position.x, launchY, fighter.mesh.position.z);
  scene.add(mesh);
  state.projectiles.push({ mesh, ownerId: fighter.id, isMintSpecial: true,
    startX: fighter.mesh.position.x, startZ: fighter.mesh.position.z,
    landingX: x, landingZ: z, launchY, range: def.castRange,
    speed: 14, distTraveled: 0, launchAt: state.gameTime, landedAt: null });
  if (fighter.isPlayer) audio.play("projectileFire");
  return true;
}

function updateMintSpecialProjectile(proj, dt) {
  if (proj.landedAt == null) {
    proj.distTraveled = Math.min(proj.range, proj.distTraveled + proj.speed * dt);
    const progress = proj.distTraveled / proj.range;
    proj.mesh.position.set(
      proj.startX + (proj.landingX - proj.startX) * progress,
      proj.launchY + Math.sin(progress * Math.PI) * 4.2 - progress * (proj.launchY - 0.35),
      proj.startZ + (proj.landingZ - proj.startZ) * progress,
    );
    proj.mesh.rotation.x += dt * 6;
    if (progress >= 1) proj.landedAt = state.gameTime;
    return false;
  }
  if (state.gameTime - proj.landedAt < 0.08) return false;
  createMintIceZone(proj.landingX, proj.landingZ, proj.ownerId);
  return true;
}

function createMintIceZone(x, z, ownerId) {
  const def = CHARACTERS.mint.ultimate;
  const mesh = new THREE.Mesh(
    new THREE.CircleGeometry(def.radius, 56),
    new THREE.MeshStandardMaterial({ color: 0x8fffe9, emissive: 0x38cfc4, emissiveIntensity: 0.55, side: THREE.DoubleSide }),
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(x, 0.17, z);
  scene.add(mesh);
  state.mintZones.push({ mesh, x, z, ownerId, startedAt: state.gameTime, expiresAt: state.gameTime + def.duration, nextTickAt: state.gameTime });
  createMintIceHitEffect(x, z);
}

function updateMintUltimateAim(player) {
  const visible = player?.characterType === "mint" && !player.dead && state.running
    && (state.mouseHeld || state.manualAimActive)
    && (player.mintUltimateCharge ?? 0) >= CHARACTERS.mint.ultimate.chargeRequired;
  if (visible && !state.mintUltimateAim) {
    const def = CHARACTERS.mint.ultimate;
    const group = new THREE.Group();
    const beam = new THREE.Mesh(new THREE.PlaneGeometry(0.3, def.castRange),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.58, toneMapped: false, side: THREE.DoubleSide, depthWrite: false }));
    beam.rotation.x = -Math.PI / 2;
    beam.position.z = def.castRange / 2;
    const ring = new THREE.Mesh(new THREE.RingGeometry(def.radius - 0.16, def.radius, 56),
      new THREE.MeshBasicMaterial({ color: 0xa9fff0, transparent: true, opacity: 0.72, toneMapped: false, side: THREE.DoubleSide, depthWrite: false }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.z = def.castRange;
    group.add(beam, ring);
    scene.add(group);
    state.mintUltimateAim = group;
  }
  if (!state.mintUltimateAim) return;
  state.mintUltimateAim.visible = Boolean(visible);
  if (visible) {
    state.mintUltimateAim.position.set(player.mesh.position.x, 0.18, player.mesh.position.z);
    state.mintUltimateAim.rotation.y = player.yaw;
  }
}

function updateMintZones(dt) {
  const def = CHARACTERS.mint.ultimate;
  for (let i = state.mintZones.length - 1; i >= 0; i--) {
    const zone = state.mintZones[i];
    zone.mesh.rotation.z += dt * 0.08;
    if (state.gameTime >= zone.expiresAt) {
      disposeSceneObject(zone.mesh);
      state.mintZones.splice(i, 1);
      continue;
    }
    const owner = state.players.find(f => f.id === zone.ownerId);
    if (!owner) continue;
    const tick = state.gameTime >= zone.nextTickAt;
    if (tick) zone.nextTickAt += 1;
    const speed = def.slideStrength + def.slideAcceleration * (state.gameTime - zone.startedAt);
    for (const target of state.players) {
      if (target.dead || target.id === owner.id || areSameTeam(target, owner)) continue;
      const dx = target.mesh.position.x - zone.x, dz = target.mesh.position.z - zone.z;
      const distance = Math.hypot(dx, dz);
      if (distance > def.radius) continue;
      if (tick) {
        applyDamage(target, def.damagePerSecond, owner);
        applyMintIce(target, def.icePerSecond);
      }
      if (distance > 0 && (target.mintFrozenUntil ?? 0) <= state.gameTime) {
        tempVec3.set(dx / distance * speed, 0, dz / distance * speed);
        moveFighter(target, tempVec3, dt);
      }
    }
  }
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

function updateMintIndicators() {
  for (const fighter of state.players) {
    if (fighter.dead) { fighter.mintIce = 0; fighter.mintFrozenUntil = 0; }
    const frozen = (fighter.mintFrozenUntil ?? 0) > state.gameTime;
    const ice = fighter.mintIce ?? 0;
    if ((ice > 0 || frozen) && !fighter.mintIceIndicator && fighter.healthBar) {
      const indicator = createMintIceIndicator();
      // Attach to the camera-facing health bar, matching the beta badge placement.
      fighter.healthBar.add(indicator);
      fighter.mintIceIndicator = indicator;
    }
    if (frozen && !fighter.mintFreezeShell) {
      const shell = new THREE.Mesh(
        new THREE.IcosahedronGeometry(fighter.isBoss ? 2.2 : 0.95, 1),
        new THREE.MeshStandardMaterial({ color: 0x9fffee, emissive: 0x4bdacb, emissiveIntensity: 0.75, transparent: true, opacity: 0.48, roughness: 0.2 }),
      );
      shell.position.y = fighter.isBoss ? 3.8 : 1.05;
      fighter.mesh.add(shell);
      fighter.mintFreezeShell = shell;
    }
    updateMintIceIndicator(fighter.mintIceIndicator, ice, CHARACTERS.mint.freezeThreshold, frozen);
    if (fighter.mintFreezeShell) fighter.mintFreezeShell.visible = !fighter.dead && frozen;
  }
}

function createMintIceHitEffect(x, z, scale = 1) {
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.16 * scale, 0.42 * scale, 24),
    new THREE.MeshBasicMaterial({
      color: 0xb9ffe8, transparent: true, opacity: 0.78,
      side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending,
    }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.set(x, 0.16, z);
  scene.add(ring);
  state.effects.push({ mesh: ring, life: 0.28, maxLife: 0.28, type: "mintIceBurst" });
  for (let index = 0; index < 6; index += 1) {
    const angle = index / 6 * Math.PI * 2;
    const shard = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.11 * scale, 0),
      new THREE.MeshBasicMaterial({ color: index % 2 ? 0xffffff : 0x86f8d5, transparent: true, opacity: 0.9 }),
    );
    shard.position.set(x, 0.45, z);
    scene.add(shard);
    state.effects.push({
      mesh: shard, life: 0.3, maxLife: 0.3, type: "mintIceShard",
      vx: Math.cos(angle) * 2.2 * scale, vy: 2.4 * scale, vz: Math.sin(angle) * 2.2 * scale,
    });
  }
}

function beginMintAttack(fighter) {
  if (fighter.dead || fighter.ammo <= 0 || state.gameTime < fighter.nextAttackAt) return false;
  const charDef = CHARACTERS.mint;
  fighter.ammo -= 1;
  fighter.nextAttackAt = state.gameTime + charDef.attackCooldown;
  fighter.attackSequenceEndsAt = fighter.nextAttackAt;
  fighter.attackSwing = 1;
  fighter.attackAnimTime = 0;
  fighter.lastCombatTime = state.gameTime;
  const yaw = fighter.yaw;
  for (let shot = 0; shot < charDef.burstCount; shot += 1) {
    window.setTimeout(() => spawnMintIceBullet(fighter, yaw), shot * charDef.burstIntervalMs);
  }
  if (fighter.isPlayer) audio.play("projectileFire");
  return true;
}

function createIvoryZoneSpawnEffect(x, z, radius) {
  const flash = new THREE.Mesh(
    new THREE.CircleGeometry(radius * 0.82, 40),
    new THREE.MeshBasicMaterial({
      color: 0xfffff4, transparent: true, opacity: 0.62, side: THREE.DoubleSide,
      depthWrite: false, blending: THREE.AdditiveBlending,
    }),
  );
  flash.rotation.x = -Math.PI / 2;
  flash.position.set(x, 0.2, z);
  flash.scale.setScalar(0.12);
  flash.renderOrder = 5;
  scene.add(flash);
  state.effects.push({ mesh: flash, life: 0.38, maxLife: 0.38, type: "ivoryZoneFlash" });

  const ring = new THREE.Mesh(
    new THREE.RingGeometry(radius * 0.68, radius, 48),
    new THREE.MeshBasicMaterial({
      color: 0xbff3ff, transparent: true, opacity: 0.95, side: THREE.DoubleSide,
      depthWrite: false, blending: THREE.AdditiveBlending,
    }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.set(x, 0.23, z);
  ring.scale.setScalar(0.16);
  ring.renderOrder = 6;
  scene.add(ring);
  state.effects.push({ mesh: ring, life: 0.58, maxLife: 0.58, type: "ivoryZoneRing" });

  const burst = new THREE.Group();
  burst.position.set(x, 0.28, z);
  for (let index = 0; index < 16; index += 1) {
    const sprinkle = index % 3 !== 0;
    const particle = new THREE.Mesh(
      sprinkle ? new THREE.BoxGeometry(0.06, 0.18, 0.06) : new THREE.SphereGeometry(0.13, 6, 5),
      new THREE.MeshBasicMaterial({
        color: sprinkle ? [0xff7197, 0x6bdcff, 0xffd75c, 0x9bec70][index % 4] : 0xfffff0,
        transparent: true, opacity: 0.95, depthWrite: false,
      }),
    );
    const angle = (index / 16) * Math.PI * 2 + Math.random() * 0.22;
    const speed = 2.4 + Math.random() * 2.2;
    particle.position.set(Math.cos(angle) * 0.2, 0.05, Math.sin(angle) * 0.2);
    particle.rotation.z = angle;
    particle.userData.velocity = new THREE.Vector3(
      Math.cos(angle) * speed,
      2.8 + Math.random() * 2.4,
      Math.sin(angle) * speed,
    );
    particle.userData.spin = (Math.random() - 0.5) * 12;
    burst.add(particle);
  }
  scene.add(burst);
  state.effects.push({ mesh: burst, life: 0.72, maxLife: 0.72, type: "ivoryZoneBurst" });
}

function spawnIvoryZone(x, z, ownerId) {
  const def = CHARACTERS.ivory;
  const mesh = new THREE.Group();
  const puddle = new THREE.Mesh(new THREE.CircleGeometry(def.iceCreamZoneRadius, 36), new THREE.MeshStandardMaterial({
    color: 0xffffe8,
    emissive: 0x91dff2,
    emissiveIntensity: 0.24,
    transparent: true,
    opacity: 0.9,
    side: THREE.DoubleSide,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  }));
  puddle.rotation.x = -Math.PI / 2;
  puddle.renderOrder = 3;
  const overturnedScoop = new THREE.Mesh(new THREE.SphereGeometry(0.58, 14, 9, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xfffff2, roughness: 0.7 }));
  overturnedScoop.scale.y = 0.45;
  overturnedScoop.position.y = 0.12;
  addIvorySprinkles(overturnedScoop, 0.58, 0.13);
  const cone = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.9, 12), new THREE.MeshStandardMaterial({ color: 0xd7a45b, roughness: 0.88 }));
  cone.position.y = 0.55;
  addIvorySprinkles(mesh, def.iceCreamZoneRadius, 0.035, true);
  mesh.add(puddle, overturnedScoop, cone);
  // 쇼다운 타일 윗면(Y=0.12)보다 높게 배치해 장판이 바닥에 묻히지 않게 한다.
  mesh.position.set(x, 0.16, z);
  mesh.scale.setScalar(0.12);
  mesh.rotation.y = -0.34;
  scene.add(mesh);
  createIvoryZoneSpawnEffect(x, z, def.iceCreamZoneRadius);
  state.ivoryZones.push({
    mesh, x, z, ownerId, spawnedAt: state.gameTime,
    nextTickAt: state.gameTime, expiresAt: state.gameTime + def.iceCreamZoneDuration,
  });
}

function tryUseIvoryUltimate(fighter = getPlayer()) {
  if (!fighter || fighter.dead || fighter.characterType !== "ivory" || !state.running) return false;
  const ultimate = CHARACTERS.ivory.ultimate;
  if ((fighter.ivoryUltimateCharge ?? 0) < ultimate.chargeRequired) return false;
  fighter.ivoryUltimateCharge = 0;
  const yaw = fighter.yaw;
  const centerX = fighter.mesh.position.x + Math.sin(yaw) * ultimate.castRange;
  const centerZ = fighter.mesh.position.z + Math.cos(yaw) * ultimate.castRange;
  const diagonal = ultimate.patternRadius / Math.sqrt(2);
  const targets = [[0, 0], [diagonal, diagonal], [-diagonal, diagonal], [diagonal, -diagonal], [-diagonal, -diagonal]];
  for (let index = 0; index < targets.length; index += 1) {
    const [ox, oz] = targets[index];
    const targetX = centerX + ox;
    const targetZ = centerZ + oz;
    const dx = targetX - fighter.mesh.position.x;
    const dz = targetZ - fighter.mesh.position.z;
    const distance = Math.max(0.01, Math.hypot(dx, dz));
    const dirX = dx / distance;
    const dirZ = dz / distance;
    const mesh = createIvoryScoopMesh();
    const startX = fighter.mesh.position.x + dirX * 0.9;
    const startZ = fighter.mesh.position.z + dirZ * 0.9;
    mesh.position.set(startX, 1.2, startZ);
    mesh.visible = false;
    scene.add(mesh);
    state.projectiles.push({
      ownerId: fighter.id, x: startX, z: startZ,
      vx: dirX * CHARACTERS.ivory.iceCreamSpeed,
      vz: dirZ * CHARACTERS.ivory.iceCreamSpeed,
      damage: CHARACTERS.ivory.iceCreamDamage,
      range: Math.max(0.1, Math.hypot(targetX - startX, targetZ - startZ)),
      farThreshold: Infinity, farMultiplier: 1, distTraveled: 0,
      launchAt: state.gameTime + 0.2 + index * 0.06,
      mesh, isIvoryIceCream: true, isIvoryUltimate: true, projRadius: 0.42,
    });
  }
  if (fighter.isPlayer) audio.play("projectileFire");
  return true;
}

function createBombMesh(position, yaw, isGold) {
  const mesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.24, 10, 8),
    new THREE.MeshStandardMaterial(
      isGold
        ? { color: 0xffd700, roughness: 0.2, metalness: 0.75, emissive: 0x8a5a00, emissiveIntensity: 0.5 }
        : { color: 0xffa500, roughness: 0.4, metalness: 0.2 },
    ),
  );
  mesh.position.set(position.x + Math.sin(yaw) * 0.9, 1.2, position.z + Math.cos(yaw) * 0.9);
  mesh.castShadow = false;
  scene.add(mesh);
  return mesh;
}

function beginBombAttack(fighter) {
  if (fighter.dead || fighter.ammo <= 0 || state.gameTime < fighter.nextAttackAt) return false;
  const charDef = CHARACTERS.orange;
  fighter.ammo -= 1;
  fighter.nextAttackAt = state.gameTime + charDef.attackCooldown;
  fighter.attackSequenceEndsAt = state.gameTime + charDef.attackCooldown;
  fighter.attackSwing = 1;
  fighter.attackAnimTime = 0;
  fighter.spread = Math.min(1, fighter.spread + 0.08);
  fighter.lastCombatTime = state.gameTime;
  if (isInBush(fighter)) fighter.revealedUntil = state.gameTime + 3;

  const yaw = fighter.yaw;
  const isGold = fighter.skinId === "beta2_gold_orange";
  const mesh = createBombMesh(fighter.mesh.position, yaw, isGold);
  state.projectiles.push({
    ownerId: fighter.id,
    x: fighter.mesh.position.x + Math.sin(yaw) * 0.9,
    z: fighter.mesh.position.z + Math.cos(yaw) * 0.9,
    vx: Math.sin(yaw) * charDef.bombSpeed,
    vz: Math.cos(yaw) * charDef.bombSpeed,
    damage: charDef.bombDamage,
    range: charDef.bombRange,
    farThreshold: Infinity,
    farMultiplier: 1,
    distTraveled: 0,
    launchAt: state.gameTime,
    mesh,
    isBomb: true,
    isGold,
    projRadius: 0.70,
  });
  if (fighter.isPlayer) audio.play("projectileFire");
  return true;
}

function spawnBombSplash(x, z, ownerId, directHitTargetId) {
  const charDef = CHARACTERS.orange;
  const owner = state.players.find((fighter) => fighter.id === ownerId) ?? null;
  const blastR = 3;
  const blastR2 = blastR * blastR;
  for (const target of state.players) {
    if (target.dead || target.id === ownerId) continue;
    if (areSameTeam(target, owner)) continue;
    const dx = target.mesh.position.x - x;
    const dz = target.mesh.position.z - z;
    if (dx * dx + dz * dz <= blastR2) {
      const dealt = applyDamage(target, charDef.bombDamage, owner ?? null, true, true);
      if (owner?.isPlayer) {
        flashHitMarker();
        audio.play("hit");
        if (dealt > 0) {
          const key = `${ownerId}_${target.id}`;
          if (!state.splashAccum[key]) state.splashAccum[key] = { damage: 0, pos: target.mesh.position.clone(), expireAt: 0 };
          state.splashAccum[key].damage += dealt;
          state.splashAccum[key].expireAt = state.gameTime + 0.6;
        }
      }
    }
  }
  // 직격당한 대상은 설정된 bombDirectHitJuiceCount만큼 과즙을 그 자리에서 확정 적중시킨다.
  // 예전엔 5개 중 1개만 재적중 차단하고 나머지는 날아가는 투사체가 실제로 닿아야
  // 데미지가 들어가서, 명중 개수가 판정 타이밍에 따라 3~4개로 들쭉날쭉했다.
  const directHitTarget = directHitTargetId != null
    ? state.players.find((p) => p.id === directHitTargetId && !p.dead)
    : null;
  if (directHitTarget) {
    for (let i = 0; i < charDef.bombDirectHitJuiceCount; i++) {
      const dealt = applyDamage(directHitTarget, charDef.bombSplashDamage, owner ?? null, true, true);
      if (owner?.isPlayer) {
        flashHitMarker();
        audio.play("hit");
        if (dealt > 0) {
          const key = `${ownerId}_${directHitTarget.id}`;
          if (!state.splashAccum[key]) state.splashAccum[key] = { damage: 0, pos: directHitTarget.mesh.position.clone(), expireAt: 0 };
          state.splashAccum[key].damage += dealt;
          state.splashAccum[key].expireAt = state.gameTime + 0.6;
        }
      }
    }
  }
  const isGold = owner?.skinId === "beta2_gold_orange";
  // 직격 시엔 확정 적중분을 제외한 나머지 과즙만 날려 근처 다른 대상을 노린다.
  // 직격이 아니면 설정된 과즙을 모두 그대로 날린다.
  const fragmentCount = directHitTarget
    ? Math.max(0, charDef.bombSplashCount - charDef.bombDirectHitJuiceCount)
    : charDef.bombSplashCount;
  for (let i = 0; i < fragmentCount; i++) {
    const angle = (i / charDef.bombSplashCount) * Math.PI * 2;
    // 골드 러쉬 오렌지는 과즙 대신 동전이 튀는 모양으로 — 색만으론 안 바뀐 것처럼
    // 보인다는 피드백이 있어서 모양 자체를 과즙(구)에서 동전(원판)으로 바꾼다.
    const splashMesh = isGold
      ? new THREE.Mesh(
          new THREE.CylinderGeometry(0.16, 0.16, 0.04, 10),
          new THREE.MeshStandardMaterial({ color: 0xffd700, roughness: 0.2, metalness: 0.8, emissive: 0x8a5a00, emissiveIntensity: 0.4 }),
        )
      : new THREE.Mesh(
          new THREE.SphereGeometry(0.14, 6, 6),
          new THREE.MeshBasicMaterial({ color: 0xffcc44, transparent: true, opacity: 0.9 }),
        );
    if (isGold) splashMesh.rotation.x = Math.PI / 2;
    splashMesh.position.set(x, 1.0, z);
    scene.add(splashMesh);
    state.projectiles.push({
      ownerId,
      x, z,
      vx: Math.sin(angle) * charDef.bombSplashSpeed,
      vz: Math.cos(angle) * charDef.bombSplashSpeed,
      damage: charDef.bombSplashDamage,
      range: charDef.bombSplashRange,
      farThreshold: Infinity,
      farMultiplier: 1,
      distTraveled: 0,
      launchAt: state.gameTime,
      mesh: splashMesh,
      isSplash: true,
      projRadius: charDef.bombSplashHitRadius,
      // 직격 대상은 위에서 이미 확정 적중으로 처리했으니, 날아가는 파편이
      // 같은 대상을 또 맞혀 중복 데미지를 주지 않도록 전부 차단한다.
      hitTargetIds: directHitTarget ? new Set([directHitTarget.id]) : undefined,
    });
  }
}

function createElectricMesh(position, yaw) {
  const mesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.2, 8, 6),
    new THREE.MeshBasicMaterial({ color: 0xffff00 }),
  );
  mesh.position.set(position.x + Math.sin(yaw) * 0.9, 1.3, position.z + Math.cos(yaw) * 0.9);
  mesh.castShadow = false;
  scene.add(mesh);
  return mesh;
}

function beginElectricAttack(fighter) {
  if (fighter.dead || fighter.ammo <= 0 || state.gameTime < fighter.nextAttackAt) return false;
  const charDef = CHARACTERS.yellow;
  fighter.ammo -= 1;
  fighter.nextAttackAt = state.gameTime + charDef.attackCooldown;
  fighter.attackSequenceEndsAt = state.gameTime + charDef.attackCooldown;
  fighter.attackSwing = 1;
  fighter.attackAnimTime = 0;
  fighter.spread = Math.min(1, fighter.spread + 0.06);
  fighter.lastCombatTime = state.gameTime;
  if (isInBush(fighter)) fighter.revealedUntil = state.gameTime + 3;

  setTimeout(() => {
    if (fighter.dead || !fighter.mesh?.parent || (fighter.mintFrozenUntil ?? 0) > state.gameTime || (fighter.malfunctionUntil ?? 0) > state.gameTime) return;
    let yaw = fighter.yaw;
    if (!fighter.isPlayer) {
      const devices = mainYellowDevices.filter((device) => device.ownerId === fighter.id);
      if (devices.length >= 2) {
        const device = devices
          .filter((entry) => Math.hypot(entry.mesh.position.x - fighter.mesh.position.x, entry.mesh.position.z - fighter.mesh.position.z) <= charDef.electricRange)
          .sort((a, b) => fighter.mesh.position.distanceToSquared(a.mesh.position) - fighter.mesh.position.distanceToSquared(b.mesh.position))[0];
        if (device) yaw = Math.atan2(device.mesh.position.x - fighter.mesh.position.x, device.mesh.position.z - fighter.mesh.position.z);
      }
    }
    const mesh = createElectricMesh(fighter.mesh.position, yaw);
    state.projectiles.push({
      ownerId: fighter.id,
      x: fighter.mesh.position.x + Math.sin(yaw) * 0.9,
      z: fighter.mesh.position.z + Math.cos(yaw) * 0.9,
      vx: Math.sin(yaw) * charDef.electricSpeed,
      vz: Math.cos(yaw) * charDef.electricSpeed,
      damage: charDef.electricDamage,
      range: charDef.electricRange,
      farThreshold: Infinity,
      farMultiplier: 1,
      distTraveled: 0,
      launchAt: state.gameTime,
      mesh,
      isElectric: true,
    });
    if (fighter.isPlayer) audio.play("projectileFire");
  }, charDef.attackDelay * 1000);
  return true;
}

function createSpreadLineMesh(position, yaw, offsetX) {
  const r = 0.12, halfLen = 0.14;
  const matCyan  = new THREE.MeshBasicMaterial({ color: 0x0ff0fe });
  const matWhite = new THREE.MeshBasicMaterial({ color: 0xffffff });

  const group = new THREE.Group();

  // 위쪽 반 — 시안
  const topCap = new THREE.Mesh(new THREE.SphereGeometry(r, 6, 4, 0, Math.PI * 2, 0, Math.PI / 2), matCyan);
  topCap.position.y = halfLen;
  group.add(topCap);
  const topCyl = new THREE.Mesh(new THREE.CylinderGeometry(r, r, halfLen, 6, 1, true), matCyan);
  topCyl.position.y = halfLen / 2;
  group.add(topCyl);

  // 아래쪽 반 — 흰색
  const botCyl = new THREE.Mesh(new THREE.CylinderGeometry(r, r, halfLen, 6, 1, true), matWhite);
  botCyl.position.y = -halfLen / 2;
  group.add(botCyl);
  const botCap = new THREE.Mesh(new THREE.SphereGeometry(r, 6, 4, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), matWhite);
  botCap.position.y = -halfLen;
  group.add(botCap);

  const perpX = Math.cos(yaw);
  const perpZ = -Math.sin(yaw);
  group.position.set(
    position.x + Math.sin(yaw) * 0.9 + perpX * offsetX,
    1.3,
    position.z + Math.cos(yaw) * 0.9 + perpZ * offsetX,
  );
  group.rotation.x = Math.PI / 2;
  group.rotation.z = -yaw;
  scene.add(group);
  return group;
}

function beginSpreadLineAttack(fighter) {
  if (fighter.dead || fighter.ammo <= 0 || state.gameTime < fighter.nextAttackAt) return false;
  const charDef = CHARACTERS.cyan;
  fighter.ammo -= 1;
  fighter.nextAttackAt = state.gameTime + charDef.attackCooldown;
  fighter.attackSequenceEndsAt = state.gameTime + charDef.attackCooldown;
  fighter.attackSwing = 1;
  fighter.attackAnimTime = 0;
  fighter.spread = Math.min(1, fighter.spread + 0.06);
  fighter.lastCombatTime = state.gameTime;
  if (isInBush(fighter)) fighter.revealedUntil = state.gameTime + 3;

  const yaw = fighter.yaw;
  const count = charDef.spreadLineCount;
  const spacing = charDef.spreadLineSpacing;
  const halfWidth = (count - 1) * spacing * 0.5;

  for (let j = 0; j < count; j++) {
    const offsetX = -halfWidth + j * spacing;
    const mesh = createSpreadLineMesh(fighter.mesh.position, yaw, offsetX);
    const perpX = Math.cos(yaw);
    const perpZ = -Math.sin(yaw);
    state.projectiles.push({
      ownerId: fighter.id,
      x: fighter.mesh.position.x + Math.sin(yaw) * 0.9 + perpX * offsetX,
      z: fighter.mesh.position.z + Math.cos(yaw) * 0.9 + perpZ * offsetX,
      vx: Math.sin(yaw) * charDef.spreadLineSpeed,
      vz: Math.cos(yaw) * charDef.spreadLineSpeed,
      damage: charDef.spreadLineDamage,
      range: charDef.spreadLineRange,
      farThreshold: Infinity,
      farMultiplier: 1,
      distTraveled: 0,
      launchAt: state.gameTime,
      mesh,
      isSpreadLine: true,
    });
  }
  if (fighter.isPlayer) audio.play("projectileFire");
  return true;
}

function autoAimCyanUltimate(fighter, range) {
  let nearest = null;
  let nearestDistance = range;
  for (const target of state.players) {
    if (target.id === fighter.id || target.dead) continue;
    if (areSameTeam(target, fighter)) continue;
    const dx = target.mesh.position.x - fighter.mesh.position.x;
    const dz = target.mesh.position.z - fighter.mesh.position.z;
    const distance = Math.hypot(dx, dz);
    if (distance < nearestDistance) {
      nearest = target;
      nearestDistance = distance;
    }
  }
  if (nearest) {
    fighter.yaw = Math.atan2(
      nearest.mesh.position.x - fighter.mesh.position.x,
      nearest.mesh.position.z - fighter.mesh.position.z,
    );
    fighter.mesh.rotation.y = fighter.yaw;
  }
}

function tryUseCyanUltimate(fighter = getPlayer()) {
  if (!fighter || fighter.dead || fighter.characterType !== "cyan" || !state.running) return false;
  const ultimate = CHARACTERS.cyan.ultimate;
  if (fighter.cyanUltimateCharge < ultimate.chargeRequired) return false;

  autoAimCyanUltimate(fighter, ultimate.range);
  fighter.cyanUltimateCharge = 0;
  const yaw = fighter.yaw;
  const speed = CHARACTERS.cyan.spreadLineSpeed * ultimate.speedMultiplier;
  const forward = new THREE.Vector3(Math.sin(yaw), 0, Math.cos(yaw));
  const sideways = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(ultimate.width, 2.8),
    new THREE.MeshBasicMaterial({
      map: galeStrikeTexture,
      color: 0xffffff,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
      depthTest: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    }),
  );
  mesh.quaternion.setFromRotationMatrix(
    new THREE.Matrix4().makeBasis(sideways, forward, new THREE.Vector3(0, -1, 0)),
  );
  mesh.position.set(
    fighter.mesh.position.x + forward.x,
    1.05,
    fighter.mesh.position.z + forward.z,
  );
  mesh.renderOrder = 30;
  scene.add(mesh);
  state.projectiles.push({
    ownerId: fighter.id,
    x: mesh.position.x,
    z: mesh.position.z,
    vx: forward.x * speed,
    vz: forward.z * speed,
    speed,
    damage: ultimate.damage,
    range: ultimate.range,
    knockback: ultimate.knockback,
    distTraveled: 0,
    launchAt: state.gameTime,
    mesh,
    isGaleStrike: true,
    hitTargetIds: new Set(),
  });
  audio.play("projectileFire");
  return true;
}

// 궁극기 범위 안의 벽을 영구 제거한다. 맵 경계벽(20타일 이상)은 남긴다.
function destroyWallsInArea(centerX, centerZ, half) {
  const minX = centerX - half;
  const maxX = centerX + half;
  const minZ = centerZ - half;
  const maxZ = centerZ + half;
  let destroyed = 0;
  for (let i = state.solids.length - 1; i >= 0; i -= 1) {
    const solid = state.solids[i];
    if (solid.type !== "wall") continue;
    if (solid.width >= 20 || solid.depth >= 20) continue;
    if (solid.maxX < minX || solid.minX > maxX) continue;
    if (solid.maxZ < minZ || solid.minZ > maxZ) continue;
    if (solid.mesh) {
      solid.mesh.parent?.remove(solid.mesh);
      solid.mesh.geometry?.dispose();
      solid.mesh.material?.dispose();
    }
    state.solids.splice(i, 1);
    destroyed += 1;
  }
  return destroyed;
}

function createCrimsonUltimateEffect(centerX, centerZ, yaw, size) {
  const shock = new THREE.Mesh(
    new THREE.PlaneGeometry(size, size),
    new THREE.MeshBasicMaterial({
      color: 0xff2b2b,
      transparent: true,
      opacity: 0.55,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
  );
  shock.rotation.x = -Math.PI / 2;
  shock.rotation.z = -yaw;
  shock.position.set(centerX, 0.12, centerZ);
  scene.add(shock);
  state.effects.push({ mesh: shock, life: 10, maxLife: 10, type: "punchImpact" });

  const burst = new THREE.Mesh(
    new THREE.SphereGeometry(size * 0.42, 12, 10),
    new THREE.MeshBasicMaterial({ color: 0xff6a4a, transparent: true, opacity: 0.5, depthWrite: false }),
  );
  burst.position.set(centerX, 1.4, centerZ);
  scene.add(burst);
  state.effects.push({ mesh: burst, life: 10, maxLife: 10, type: "punchBurst" });
}

// KO 스트레이트 — 정면 5×5에 피해·넉백, 범위 안 벽은 부순다
function tryUseCrimsonUltimate(fighter = getPlayer()) {
  if (!fighter || fighter.dead || fighter.characterType !== "crimson" || !state.running) return false;
  const ultimate = CHARACTERS.crimson.ultimate;
  if ((fighter.crimsonUltimateCharge ?? 0) < ultimate.chargeRequired) return false;

  fighter.crimsonUltimateCharge = 0;
  const yaw = fighter.yaw;
  const forwardX = Math.sin(yaw);
  const forwardZ = Math.cos(yaw);
  const half = ultimate.size * 0.5;
  const centerX = fighter.mesh.position.x + forwardX * half;
  const centerZ = fighter.mesh.position.z + forwardZ * half;

  for (const target of state.players) {
    if (target.id === fighter.id || target.dead) continue;
    if (areSameTeam(target, fighter)) continue;
    const dx = target.mesh.position.x - centerX;
    const dz = target.mesh.position.z - centerZ;
    const forwardDistance = Math.abs(dx * forwardX + dz * forwardZ);
    const sideDistance = Math.abs(dx * forwardZ - dz * forwardX);
    if (forwardDistance > half + target.radius || sideDistance > half + target.radius) continue;

    applyDamage(target, ultimate.damage, fighter);
    target.galeKnockbackX = forwardX;
    target.galeKnockbackZ = forwardZ;
    target.galeKnockbackRemaining = ultimate.knockback;
    target.galeKnockbackSpeed = 12;
    tempVec3.copy(target.mesh.position);
    tempVec3.y = 1.6;
    createHitSpark(tempVec3);
    if (fighter.isPlayer) {
      flashHitMarker();
      audio.play("hit");
    }
  }

  destroyWallsInArea(centerX, centerZ, half);
  createCrimsonUltimateEffect(centerX, centerZ, yaw, ultimate.size);
  audio.play("attack");
  return true;
}

function tryUseGoldUltimate(fighter = getPlayer()) {
  if (!fighter || fighter.dead || fighter.characterType !== "gold" || !state.running) return false;
  const ultimate = CHARACTERS.gold.ultimate;
  if ((fighter.goldUltimateCharge ?? 0) < ultimate.chargeRequired) return false;
  fighter.goldUltimateCharge = 0;
  window.setTimeout(() => {
    if (!state.running || fighter.dead) return;
    const mesh = new THREE.Mesh(
      new THREE.CircleGeometry(ultimate.radius, 40),
      new THREE.MeshBasicMaterial({
        color: 0xffd700, transparent: true, opacity: 0.42, side: THREE.DoubleSide,
        depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4,
      }),
    );
    const border = new THREE.Mesh(
      new THREE.RingGeometry(ultimate.radius * 0.88, ultimate.radius, 48),
      new THREE.MeshBasicMaterial({
        color: 0xffed9e, transparent: true, opacity: 0.9, side: THREE.DoubleSide,
        depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6,
      }),
    );
    border.position.z = 0.025;
    border.renderOrder = 5;
    mesh.add(border);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(fighter.mesh.position.x, 0.18, fighter.mesh.position.z);
    mesh.renderOrder = 4;
    scene.add(mesh);
    state.malfunctionZones.push({ mesh, border, ownerId: fighter.id, radius: ultimate.radius, expiresAt: state.gameTime + ultimate.duration });
    createGoldImpactEffect(fighter.mesh.position, ultimate.radius);
  }, ultimate.delay * 1000);
  return true;
}

function tryUseGreenUltimate(fighter = getPlayer()) {
  if (!fighter || fighter.dead || fighter.characterType !== "green" || !state.running) return false;
  const ultimate = CHARACTERS.green.ultimate;
  if ((fighter.greenUltimateCharge ?? 0) < ultimate.chargeRequired) return false;
  fighter.greenUltimateCharge = 0;
  removeGreenUltimateBush(fighter);
  const before = state.bushes.length;
  createBush(fighter.mesh.position.x, fighter.mesh.position.z, ultimate.radius);
  fighter.greenUltimateBush = state.bushes[before];
  fighter.greenUltimateBush.expiresAt = state.gameTime + ultimate.duration;
  fighter.revealedUntil = 0;
  return true;
}

function tryUseRedUltimate(fighter = getPlayer()) {
  if (!fighter || fighter.dead || fighter.characterType !== "red" || !state.running) return false;
  const ultimate = CHARACTERS.red.ultimate;
  if ((fighter.redUltimateCharge ?? 0) < ultimate.chargeRequired) return false;
  fighter.redUltimateCharge = 0;
  fighter.redGuardUntil = state.gameTime + ultimate.duration;
  if (!fighter.redGuardMesh) {
    fighter.redGuardMesh = new THREE.Mesh(
      new THREE.SphereGeometry(1.45, 24, 16),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.2, depthWrite: false, side: THREE.DoubleSide }),
    );
    fighter.redGuardMesh.position.y = 0.05;
    fighter.mesh.add(fighter.redGuardMesh);
  }
  fighter.redGuardMesh.visible = true;
  return true;
}

function rollChartreuseAmmo(fighter) {
  const focused = (fighter.chartreuseFocusedUntil ?? 0) > state.gameTime;
  const roll = Math.random();
  if (focused) return roll < 1 / 3 ? "enhanced" : roll < 2 / 3 ? "cc" : "plague";
  if (roll < 0.45) return "enhanced";
  if (roll < 0.9) return "cc";
  if (roll < 0.95) return "plague";
  return "blank";
}

function beginChartreuseAttack(fighter) {
  if (fighter.dead || fighter.ammo <= 0 || state.gameTime < fighter.nextAttackAt) return false;
  const charDef = CHARACTERS.chartreuse;
  fighter.ammo -= 1;
  fighter.nextAttackAt = state.gameTime + charDef.attackCooldown;
  fighter.attackSequenceEndsAt = fighter.nextAttackAt;
  fighter.attackSwing = 1;
  fighter.attackAnimTime = 0;
  fighter.lastCombatTime = state.gameTime;
  ensureChartreuseAmmoQueue(fighter);
  const ammoType = fighter.chartreuseAmmoTypes?.shift() || rollChartreuseAmmo(fighter);
  ensureChartreuseAmmoQueue(fighter);
  if (fighter.isPlayer) rebuildAmmoPips();
  if (ammoType === "blank") {
    createAttackEffect(fighter, 0);
    return true;
  }
  const yaw = fighter.yaw;
  const colors = { enhanced: 0xc1f80a, cc: 0x55ccff, plague: 0x151018 };
  const mesh = new THREE.Mesh(
    new THREE.SphereGeometry(ammoType === "plague" ? 0.24 : 0.19, 10, 8),
    new THREE.MeshBasicMaterial({ color: colors[ammoType] }),
  );
  mesh.position.set(fighter.mesh.position.x + Math.sin(yaw) * 0.9, 1.3, fighter.mesh.position.z + Math.cos(yaw) * 0.9);
  scene.add(mesh);
  state.projectiles.push({
    ownerId: fighter.id,
    x: mesh.position.x, z: mesh.position.z,
    vx: Math.sin(yaw) * charDef.chartreuseSpeed,
    vz: Math.cos(yaw) * charDef.chartreuseSpeed,
    damage: ammoType === "enhanced" ? charDef.chartreuseEnhancedDamage : charDef.chartreuseDamage,
    range: charDef.chartreuseRange,
    farThreshold: Infinity, farMultiplier: 1, distTraveled: 0,
    launchAt: state.gameTime, mesh, projRadius: 0.22,
    isChartreuse: true, chartreuseAmmoType: ammoType,
  });
  if (fighter.isPlayer) audio.play("projectileFire");
  return true;
}

function createChartreuseUltimateEffect(fighter) {
  const burstGroup = new THREE.Group();
  const burstColors = [0xc1f80a, 0x65ffe0, 0xffffff];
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
  burstGroup.position.copy(fighter.mesh.position);
  burstGroup.position.y += 1.05;
  scene.add(burstGroup);
  state.effects.push({ mesh: burstGroup, life: 0.9, maxLife: 0.9, type: "chartreuseBurst", owner: fighter });

  const group = new THREE.Group();
  const core = new THREE.Mesh(
    new THREE.SphereGeometry(0.62, 20, 14),
    new THREE.MeshBasicMaterial({ color: 0xc1f80a, transparent: true, opacity: 0.78, blending: THREE.AdditiveBlending }),
  );
  const burst = new THREE.Mesh(
    new THREE.RingGeometry(0.55, 0.66, 64),
    new THREE.MeshBasicMaterial({ color: 0x65ffe0, transparent: true, opacity: 0.85, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }),
  );
  const outer = new THREE.Mesh(
    new THREE.TorusGeometry(1.65, 0.075, 8, 64),
    new THREE.MeshBasicMaterial({ color: 0xc1f80a, transparent: true, opacity: 0.98, blending: THREE.AdditiveBlending }),
  );
  const inner = new THREE.Mesh(
    new THREE.TorusGeometry(1.12, 0.04, 8, 48),
    new THREE.MeshBasicMaterial({ color: 0x65ffe0, transparent: true, opacity: 0.86, blending: THREE.AdditiveBlending }),
  );
  const groundRing = new THREE.Mesh(
    new THREE.RingGeometry(0.9, 1.35, 48),
    new THREE.MeshBasicMaterial({ color: 0xc1f80a, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }),
  );
  burst.rotation.x = -Math.PI / 2;
  outer.rotation.x = Math.PI / 2;
  inner.rotation.x = Math.PI / 2;
  groundRing.rotation.x = -Math.PI / 2;
  groundRing.position.y = -1.0;
  group.add(core, burst, outer, inner, groundRing);
  group.position.copy(fighter.mesh.position);
  group.position.y += 1.05;
  scene.add(group);
  state.effects.push({ mesh: group, life: CHARACTERS.chartreuse.ultimate.duration, maxLife: CHARACTERS.chartreuse.ultimate.duration, type: "chartreuseUltimate", owner: fighter, core, burst, outer, inner, groundRing });
}

function tryUseChartreuseUltimate(fighter = getPlayer()) {
  if (!fighter || fighter.dead || fighter.characterType !== "chartreuse" || !state.running) return false;
  const ultimate = CHARACTERS.chartreuse.ultimate;
  if ((fighter.chartreuseUltimateCharge ?? 0) < ultimate.chargeRequired) return false;
  fighter.chartreuseUltimateCharge = 0;
  fighter.chartreuseFocusedUntil = state.gameTime + ultimate.duration;
  createChartreuseUltimateEffect(fighter);
  return true;
}

function tryUseBlueUltimate(fighter = getPlayer()) {
  if (!fighter || fighter.dead || fighter.characterType !== "blue" || !state.running || fighter.blueDash) return false;
  if ((fighter.mintFrozenUntil ?? 0) > state.gameTime || (fighter.malfunctionUntil ?? 0) > state.gameTime) return false;
  const def = CHARACTERS.blue.ultimate;
  if ((fighter.blueUltimateCharge ?? 0) < def.chargeRequired) return false;
  fighter.blueUltimateCharge = 0;
  fighter.lastCombatTime = state.gameTime;
  fighter.blueDash = { x: Math.sin(fighter.yaw), z: Math.cos(fighter.yaw), remaining: def.duration, hits: new Set(), bounces: 0 };
  if (fighter.isPlayer) audio.play("attack");
  return true;
}

function updateBlueDashes(dt) {
  const def = CHARACTERS.blue.ultimate;
  for (const fighter of state.players) {
    if (fighter.blueKnockback) {
      if (fighter.dead || (fighter.mintFrozenUntil ?? 0) > state.gameTime) fighter.blueKnockback = null;
      else {
        const push = fighter.blueKnockback;
        tempVec3.set(push.x, 0, push.z);
        moveFighter(fighter, tempVec3, dt);
        push.x *= Math.exp(-9 * dt); push.z *= Math.exp(-9 * dt);
        if (Math.hypot(push.x, push.z) < 0.01) fighter.blueKnockback = null;
      }
    }
    const dash = fighter.blueDash;
    if (!dash) continue;
    if (fighter.dead || (fighter.mintFrozenUntil ?? 0) > state.gameTime || (fighter.malfunctionUntil ?? 0) > state.gameTime) {
      fighter.blueDash = null;
      continue;
    }
    const duration = Math.min(dt, dash.remaining);
    const steps = Math.max(1, Math.ceil(def.speed * duration / 0.3));
    const step = def.speed * duration / steps;
    const pos = fighter.mesh.position;
    for (let i = 0; i < steps; i++) {
      const nextX = pos.x + dash.x * step, nextZ = pos.z + dash.z * step;
      const wall = state.solids.find(s => s.type !== "platform" && intersectsRect(nextX, nextZ, fighter.radius, s));
      if (wall) {
        // Reflect in the wall's local axes so rotated walls bounce correctly too.
        const angle = wall.angle ?? 0, c = Math.cos(angle), s = Math.sin(angle);
        const centerX = wall.x ?? (wall.minX + wall.maxX) / 2;
        const centerZ = wall.z ?? (wall.minZ + wall.maxZ) / 2;
        const localX = (pos.x - centerX) * c - (pos.z - centerZ) * s;
        const localZ = (pos.x - centerX) * s + (pos.z - centerZ) * c;
        let vx = dash.x * c - dash.z * s, vz = dash.x * s + dash.z * c;
        const hitX = Math.abs(localX) > (wall.halfW ?? (wall.width ?? wall.maxX - wall.minX) / 2);
        const hitZ = Math.abs(localZ) > (wall.halfD ?? (wall.depth ?? wall.maxZ - wall.minZ) / 2);
        if (hitX) vx *= -1;
        if (hitZ) vz *= -1;
        if (!hitX && !hitZ) { if (Math.abs(vx) >= Math.abs(vz)) vx *= -1; else vz *= -1; }
        dash.x = vx * c + vz * s; dash.z = -vx * s + vz * c;
        dash.bounces++;
        createBulletHitEffect(pos.x, pos.z);
      } else {
        pos.x = nextX; pos.z = nextZ;
      }
      for (const target of state.players) {
        if (target.dead || target.id === fighter.id || dash.hits.has(target.id) || areSameTeam(target, fighter)) continue;
        if (Math.hypot(target.mesh.position.x - pos.x, target.mesh.position.z - pos.z) > def.hitRadius) continue;
        dash.hits.add(target.id);
        const dealt = applyDamage(target, def.damage, fighter);
        if (dealt > 0) {
          fighter.blueUltimateCharge = Math.min(def.chargeRequired, (fighter.blueUltimateCharge ?? 0) + def.rechargePerHit);
        }
        const dx = target.mesh.position.x - pos.x, dz = target.mesh.position.z - pos.z;
        const length = Math.hypot(dx, dz) || 1;
        const strength = target.isBoss ? 2.2 : 5.5;
        target.blueKnockback = { x: dx / length * strength, z: dz / length * strength };
      }
    }
    fighter.yaw = Math.atan2(dash.x, dash.z);
    fighter.mesh.rotation.y = fighter.yaw;
    fighter.shadow?.position.set(pos.x, 0.04, pos.z);
    dash.remaining -= duration;
    if (dash.remaining <= 0) fighter.blueDash = null;
  }
}

function tryUseUltimate(fighter = getPlayer()) {
  if (modelLoading.blocking) return false;
  if (!fighter) return false;
  if (SEASON_ENGINE) {
    if(fighter.dead||state.gameTime<state.freezeUntil)return false;
    if(fighter.isPlayer)updatePointerAim(fighter);
    const used = getSeasonCombat().cast(fighter);
    if (used && fighter.isPlayer && mpConfig) mp.relay("S7_ULTIMATE", {yaw:fighter.yaw,aimX:mouseAimWorld.x,aimZ:mouseAimWorld.z});
    return used;
  }
  if (fighter.dead || (fighter.mintFrozenUntil ?? 0) > state.gameTime || (fighter.malfunctionUntil ?? 0) > state.gameTime) return false;
  if (!ULTIMATE_CHARACTERS.has(fighter.characterType)) return false;
  if (fighter.characterType === "blue") return tryUseBlueUltimate(fighter);
  if (fighter.characterType === "mint") return tryUseMintUltimate(fighter);
  if (fighter.characterType === "azure") return tryUseAzureUltimate(fighter);
  if (fighter.characterType === "yellow") return tryUseYellowUltimate(fighter);
  if (fighter.characterType === "green") return tryUseGreenUltimate(fighter);
  if (fighter.characterType === "red") return tryUseRedUltimate(fighter);
  if (fighter.characterType === "ivory") return tryUseIvoryUltimate(fighter);
  if (fighter.characterType === "crimson") return tryUseCrimsonUltimate(fighter);
  if (fighter.characterType === "gold") return tryUseGoldUltimate(fighter);
  if (fighter.characterType === "pink") return tryUsePinkUltimate(fighter);
  if (fighter.characterType === "chartreuse") return tryUseChartreuseUltimate(fighter);
  return tryUseCyanUltimate(fighter);
}

function createNeedleMesh(position, yaw) {
  const mesh = new THREE.Mesh(
    new THREE.ConeGeometry(0.08, 0.5, 6),
    new THREE.MeshBasicMaterial({ color: 0x800080 }),
  );
  mesh.position.set(
    position.x + Math.sin(yaw) * 0.9,
    1.3,
    position.z + Math.cos(yaw) * 0.9,
  );
  mesh.rotation.z = Math.PI / 2;
  mesh.rotation.y = -yaw;
  scene.add(mesh);
  return mesh;
}

// 독병은 일반 벽(2.8)보다 높은 위치에서 출발한다.
const VIAL_LAUNCH_HEIGHT = 3.4;

function createVialMesh(position, yaw) {
  const mesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.22, 8, 6),
    new THREE.MeshStandardMaterial({ color: 0x660066, roughness: 0.4, metalness: 0.2 }),
  );
  mesh.position.set(
    position.x + Math.sin(yaw) * 0.9,
    VIAL_LAUNCH_HEIGHT,
    position.z + Math.cos(yaw) * 0.9,
  );
  scene.add(mesh);
  return mesh;
}

function beginHealCircleAttack(fighter) {
  if (fighter.dead || fighter.ammo <= 0 || state.gameTime < fighter.nextAttackAt) return false;
  const charDef = CHARACTERS.pink;
  fighter.ammo -= 1;
  fighter.nextAttackAt = state.gameTime + charDef.attackCooldown;
  fighter.attackSequenceEndsAt = state.gameTime + charDef.attackCooldown;
  fighter.attackSwing = 1;
  fighter.attackAnimTime = 0;
  fighter.spread = Math.min(1, fighter.spread + 0.06);
  fighter.lastCombatTime = state.gameTime;
  if (isInBush(fighter)) fighter.revealedUntil = state.gameTime + 3;

  const fx = fighter.mesh.position.x;
  const fz = fighter.mesh.position.z;
  let effectiveRange = charDef.healCircleRange;
  const r2 = effectiveRange * effectiveRange;

  for (const target of state.players) {
    if (target.dead || target.id === fighter.id) continue;
    const dx = target.mesh.position.x - fx;
    const dz = target.mesh.position.z - fz;
    if (dx * dx + dz * dz > r2) continue;

    const isAlly = areSameTeam(target, fighter);
    if (isAlly) {
      const healDebuff = (target.poisonUntil && target.poisonUntil > state.gameTime) ? 0.5 : 1;
      const healAmount = charDef.healCircleHeal * healDebuff;
      const healthBeforeHeal = target.health;
      target.health = Math.min(target.maxHealth, target.health + healAmount);
      const healed = target.health - healthBeforeHeal;
      if (healed > 0) {
        tempVec3.copy(target.mesh.position);
        createDamagePopup(tempVec3, healed, "#55e676", "+");
      }
      createHealEffect(target.mesh.position.x, target.mesh.position.z);
      if (fighter.isPlayer || target.isPlayer) audio.play("heal");
    } else if (!areSameTeam(target, fighter)) {
      applyDamage(target, charDef.healCircleDamage, fighter);
      fighter.pinkUltimateCharge = Math.min(CHARACTERS.pink.ultimate.chargeRequired, (fighter.pinkUltimateCharge ?? 0) + 1);
      if (fighter.isPlayer) {
        flashHitMarker();
        audio.play("hit");
      }
    }
  }

  createHealCircleEffect(fx, fz, effectiveRange);
  if (fighter.isPlayer) audio.play("attack");
  return true;
}

function createNoteShape() {
  const shape = new THREE.Shape();
  shape.ellipse(0, 0, 0.12, 0.15, 0, Math.PI * 2, false, -0.3);
  shape.moveTo(0.12, 0);
  shape.lineTo(0.12, 0.5);
  shape.lineTo(0.10, 0.5);
  shape.lineTo(0.10, 0);
  const geo = new THREE.ShapeGeometry(shape);
  return geo;
}

function createHealCircleEffect(x, z, radius) {
  for (let w = 0; w < 2; w++) {
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.5, 0.7, 32),
      new THREE.MeshBasicMaterial({ color: 0xF4CDD3, transparent: true, opacity: 0.7, side: THREE.DoubleSide, depthWrite: false }),
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(x, 0.15 + w * 0.5, z);
    scene.add(ring);
    state.effects.push({ mesh: ring, life: 0.5 + w * 0.1, maxLife: 0.5 + w * 0.1, type: "sonicWave", targetRadius: radius });
  }

  const fill = new THREE.Mesh(
    new THREE.CircleGeometry(radius, 32),
    new THREE.MeshBasicMaterial({ color: 0xFF88CC, transparent: true, opacity: 0.18, depthWrite: false }),
  );
  fill.rotation.x = -Math.PI / 2;
  fill.position.set(x, 0.1, z);
  scene.add(fill);
  state.effects.push({ mesh: fill, life: 0.4, maxLife: 0.4, type: "healFill" });

  const noteGeo = createNoteShape();
  for (let i = 0; i < 5; i++) {
    const angle = (i / 5) * Math.PI * 2 + Math.random() * 0.5;
    const colors = [0xF4CDD3, 0xFF88CC, 0xFFAADD, 0xFF55AA, 0xFFCCEE];
    const note = new THREE.Mesh(
      noteGeo,
      new THREE.MeshBasicMaterial({ color: colors[i], transparent: true, opacity: 0.9, side: THREE.DoubleSide, depthWrite: false }),
    );
    const dist = 0.8 + Math.random() * 0.5;
    note.position.set(x + Math.cos(angle) * dist, 1.0 + Math.random() * 0.5, z + Math.sin(angle) * dist);
    note.rotation.z = (Math.random() - 0.5) * 0.6;
    note.scale.setScalar(1.5 + Math.random() * 1.0);
    scene.add(note);
    state.effects.push({
      mesh: note, life: 0.7 + Math.random() * 0.3, maxLife: 1.0, type: "musicNote",
      vx: Math.cos(angle) * (2 + Math.random()), vy: 1.5 + Math.random() * 1.5, vz: Math.sin(angle) * (2 + Math.random()),
      wobblePhase: Math.random() * Math.PI * 2,
    });
  }
}

function createHealEffect(x, z) {
  const cross = new THREE.Mesh(
    new THREE.PlaneGeometry(0.5, 0.5),
    new THREE.MeshBasicMaterial({ color: 0x44ff88, transparent: true, opacity: 0.9, side: THREE.DoubleSide, depthWrite: false }),
  );
  cross.position.set(x, 2.5, z);
  scene.add(cross);
  state.effects.push({ mesh: cross, life: 0.6, maxLife: 0.6, type: "healPopup", vy: 1.2 });
}

function beginPoisonAttack(fighter) {
  if (fighter.dead || fighter.ammo <= 0 || state.gameTime < fighter.nextAttackAt) return false;
  const charDef = CHARACTERS.purple;
  fighter.ammo -= 1;
  fighter.nextAttackAt = state.gameTime + charDef.attackCooldown;
  fighter.attackSequenceEndsAt = state.gameTime + charDef.attackCooldown;
  fighter.attackSwing = 1;
  fighter.attackAnimTime = 0;
  fighter.spread = Math.min(1, fighter.spread + 0.06);
  fighter.lastCombatTime = state.gameTime;
  if (isInBush(fighter)) fighter.revealedUntil = state.gameTime + 3;

  const yaw = fighter.yaw;
  // 오래된 세이브/네트워크 상태에 attackIndex가 없으면 NaN이 되어
  // 독침 차례가 영원히 선택되지 않던 문제를 방지한다.
  const attackIndex = Number.isFinite(fighter.attackIndex) ? fighter.attackIndex : 0;
  const isNeedle = attackIndex % 2 === 0;
  fighter.attackIndex = attackIndex + 1;

  if (isNeedle) {
    for (let i = 0; i < charDef.needleCount; i++) {
      const angle = charDef.needleRadial
        ? yaw + (i / charDef.needleCount) * Math.PI * 2
        : charDef.needleCount > 1
          ? yaw - charDef.needleSpreadAngle / 2 + i * (charDef.needleSpreadAngle / (charDef.needleCount - 1))
          : yaw;
      const mesh = createNeedleMesh(fighter.mesh.position, angle);
      state.projectiles.push({
        ownerId: fighter.id,
        x: fighter.mesh.position.x + Math.sin(angle) * 0.9,
        z: fighter.mesh.position.z + Math.cos(angle) * 0.9,
        vx: Math.sin(angle) * charDef.needleSpeed,
        vz: Math.cos(angle) * charDef.needleSpeed,
        damage: charDef.needleDamage,
        range: charDef.needleRange,
        farThreshold: Infinity,
        farMultiplier: 1,
        distTraveled: 0,
        launchAt: state.gameTime,
        mesh,
        isNeedle: true,
      });
    }
  } else {
    const mesh = createVialMesh(fighter.mesh.position, yaw);
    const vialRange = charDef.vialRange;
    const flightTime = vialRange / charDef.vialSpeed;
    const gravity = 20;
    const vy0 = gravity * flightTime * 0.5;
    state.projectiles.push({
      ownerId: fighter.id,
      x: fighter.mesh.position.x + Math.sin(yaw) * 0.9,
      z: fighter.mesh.position.z + Math.cos(yaw) * 0.9,
      y: VIAL_LAUNCH_HEIGHT,
      vx: Math.sin(yaw) * charDef.vialSpeed,
      vz: Math.cos(yaw) * charDef.vialSpeed,
      vy: vy0,
      gravity,
      damage: charDef.vialDamage,
      range: vialRange,
      farThreshold: Infinity,
      farMultiplier: 1,
      distTraveled: 0,
      launchAt: state.gameTime,
      mesh,
      isVial: true,
    });
  }
  if (fighter.isPlayer) audio.play("projectileFire");
  return true;
}

function createVialSplashEffect(x, z) {
  const splashR = CHARACTERS.purple.vialSplashRadius;

  const ring = new THREE.Mesh(
    new THREE.RingGeometry(splashR * 0.3, splashR * 0.35, 32),
    new THREE.MeshBasicMaterial({
      color: 0x800080,
      transparent: true,
      opacity: 0.6,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.set(x, 0.15, z);
  scene.add(ring);
  state.effects.push({ mesh: ring, life: 0.5, maxLife: 0.5, type: "vialRing", targetScale: splashR });

  const fill = new THREE.Mesh(
    new THREE.CircleGeometry(splashR, 32),
    new THREE.MeshBasicMaterial({
      color: 0x660066,
      transparent: true,
      opacity: 0.25,
      depthWrite: false,
    }),
  );
  fill.rotation.x = -Math.PI / 2;
  fill.position.set(x, 0.12, z);
  scene.add(fill);
  state.effects.push({ mesh: fill, life: 0.4, maxLife: 0.4, type: "vialFill" });
}

function spawnVialSplash(x, z, ownerId) {
  const charDef = CHARACTERS.purple;
  const attacker = state.players.find((p) => p.id === ownerId);
  for (const target of state.players) {
    if (target.id === ownerId || target.dead) continue;
    if (areSameTeam(target, attacker)) continue;
    const dx = target.mesh.position.x - x;
    const dz = target.mesh.position.z - z;
    if (dx * dx + dz * dz < charDef.vialSplashRadius * charDef.vialSplashRadius) {
      applyDamage(target, charDef.vialDamage, attacker ?? null);
      if (ownerId === 0) {
        flashHitMarker();
        audio.play("hit");
      }
    }
  }
  createVialSplashEffect(x, z);
}

function findProjectileWallHit(startX, startZ, endX, endZ, radius = 0.2) {
  let nearestProgress = Infinity;
  for (const solid of state.solids) {
    if (solid.type === "platform") continue;
    const angle = solid.angle || 0;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const centerX = solid.x ?? ((solid.minX + solid.maxX) * 0.5);
    const centerZ = solid.z ?? ((solid.minZ + solid.maxZ) * 0.5);
    const halfWidth = solid.halfW ?? (solid.width ?? (solid.maxX - solid.minX)) * 0.5;
    const halfDepth = solid.halfD ?? (solid.depth ?? (solid.maxZ - solid.minZ)) * 0.5;
    const startDx = startX - centerX;
    const startDz = startZ - centerZ;
    const endDx = endX - centerX;
    const endDz = endZ - centerZ;
    const localStartX = startDx * cos - startDz * sin;
    const localStartZ = startDx * sin + startDz * cos;
    const localEndX = endDx * cos - endDz * sin;
    const localEndZ = endDx * sin + endDz * cos;
    const dx = localEndX - localStartX;
    const dz = localEndZ - localStartZ;
    let entry = 0;
    let exit = 1;
    const expandedWidth = halfWidth + radius;
    const expandedDepth = halfDepth + radius;
    if (Math.abs(dx) < 1e-8) {
      if (Math.abs(localStartX) > expandedWidth) continue;
    } else {
      const tx1 = (-expandedWidth - localStartX) / dx;
      const tx2 = (expandedWidth - localStartX) / dx;
      entry = Math.max(entry, Math.min(tx1, tx2));
      exit = Math.min(exit, Math.max(tx1, tx2));
      if (entry > exit) continue;
    }
    if (Math.abs(dz) < 1e-8) {
      if (Math.abs(localStartZ) > expandedDepth) continue;
    } else {
      const tz1 = (-expandedDepth - localStartZ) / dz;
      const tz2 = (expandedDepth - localStartZ) / dz;
      entry = Math.max(entry, Math.min(tz1, tz2));
      exit = Math.min(exit, Math.max(tz1, tz2));
      if (entry > exit) continue;
    }
    if (entry <= exit && entry >= 0 && entry <= 1) nearestProgress = Math.min(nearestProgress, entry);
  }
  if (!Number.isFinite(nearestProgress)) return null;
  return {
    x: THREE.MathUtils.lerp(startX, endX, nearestProgress),
    z: THREE.MathUtils.lerp(startZ, endZ, nearestProgress),
  };
}

function updateProjectiles(dt) {
  for (let i = state.projectiles.length - 1; i >= 0; i -= 1) {
    const proj = state.projectiles[i];

    // 사망한 AI가 남긴 투사체가 계속 피해를 주면
    // 보이지 않는 AI에게 공격받는 것처럼 보인다.
    const owner = state.players.find((fighter) => fighter.id === proj.ownerId);
    if (!owner || owner.dead || owner.health <= 0) {
      disposeSceneObject(proj.mesh);
      state.projectiles.splice(i, 1);
      continue;
    }

    if (state.gameTime < proj.launchAt) {
      continue;
    }
    proj.mesh.visible = true;

    // Like the beta throw, ignore targets/walls in flight and create the field only after landing.
    if (proj.isMintSpecial) {
      if (updateMintSpecialProjectile(proj, dt)) {
        disposeSceneObject(proj.mesh);
        state.projectiles.splice(i, 1);
      }
      continue;
    }

    if (proj.isBoomerang && proj.isReturning) {
      const owner = state.players.find((fighter) => fighter.id === proj.ownerId && !fighter.dead);
      if (!owner) {
        disposeSceneObject(proj.mesh);
        state.projectiles.splice(i, 1);
        continue;
      }
      const returnX = owner.mesh.position.x - proj.x;
      const returnZ = owner.mesh.position.z - proj.z;
      const returnDistance = Math.hypot(returnX, returnZ);
      if (returnDistance < owner.radius + 0.35) {
        disposeSceneObject(proj.mesh);
        state.projectiles.splice(i, 1);
        continue;
      }
      const returnSpeed = CHARACTERS.green.boomerangSpeed * CHARACTERS.green.boomerangReturnSpeedMultiplier;
      proj.vx = (returnX / returnDistance) * returnSpeed;
      proj.vz = (returnZ / returnDistance) * returnSpeed;
    }

    const previousX = proj.x;
    const previousZ = proj.z;
    const step = Math.hypot(proj.vx, proj.vz) * dt;
    proj.x += proj.vx * dt;
    proj.z += proj.vz * dt;
    proj.distTraveled += step;
    if (proj.isVial) {
      proj.vy -= proj.gravity * dt;
      proj.y += proj.vy * dt;
      proj.mesh.position.set(proj.x, proj.y, proj.z);
      proj.mesh.rotation.z += dt * 6;
      if (proj.y <= 0.2) {
        if (proj.networkVisualOnly) createVialSplashEffect(proj.x, proj.z);
        else spawnVialSplash(proj.x, proj.z, proj.ownerId);
        tempVec3.set(proj.x, 0.5, proj.z);
        createHitSpark(tempVec3);
        disposeSceneObject(proj.mesh);
        state.projectiles.splice(i, 1);
        continue;
      }
    } else {
      const ivoryProgress = proj.isIvoryIceCream ? Math.min(1, proj.distTraveled / Math.max(0.01, proj.range)) : 0;
      const projectileY = proj.isIvoryIceCream
        ? 1.2 + Math.sin(ivoryProgress * Math.PI) * 4.2 - ivoryProgress * 0.85
        : proj.isBossWave ? 2 : proj.isGaleStrike ? 1.05 : (proj.isBullet || proj.isElectric || proj.isSpreadLine || proj.isNeedle || proj.isChartreuse) ? 1.3 : 1.2;
      proj.mesh.position.set(proj.x, projectileY, proj.z);
      if (!proj.isBullet && !proj.isElectric && !proj.isSpreadLine && !proj.isNeedle && !proj.isGaleStrike) {
        proj.mesh.rotation.z += dt * 10;
      }
    }

    if (proj.isYellowDevice) {
      updateYellowCircuitDeviceMesh(proj.mesh, state.gameTime);
      const progress = Math.min(1, proj.distTraveled / Math.max(0.01, proj.range));
      proj.mesh.position.set(proj.x, 0.2 + Math.sin(progress * Math.PI) * 2.4, proj.z);
      if (proj.distTraveled < proj.range) continue;
      proj.vx = 0;
      proj.vz = 0;
      proj.mesh.position.y = 0.2;
      proj.installAt ??= state.gameTime + CHARACTERS.yellow.ultimate.deviceInstallDelay;
      if (state.gameTime < proj.installAt) continue;
      installMainYellowDevice(proj, owner);
      state.projectiles.splice(i, 1);
      continue;
    }

    // 아이보리 아이스크림은 지면 투사체가 아니라 벽 위로 넘기는 포물선 투척이다.
    // 부메랑은 벽을 만나면 귀환하고, 귀환 경로에서는 벽을 통과해야
    // 충돌 지점(entry=0)에 매 프레임 다시 걸려 벽에 박힌 채 멈추지 않는다.
    const sweptWallHit = proj.isIvoryIceCream || (proj.isVial && proj.y > 1.5)
      || (proj.isBoomerang && proj.isReturning)
      ? null
      : findProjectileWallHit(previousX, previousZ, proj.x, proj.z, proj.projRadius || 0.2);
    if (sweptWallHit) {
      proj.x = sweptWallHit.x;
      proj.z = sweptWallHit.z;
      proj.mesh.position.x = proj.x;
      proj.mesh.position.z = proj.z;
    }

    if (proj.isElectric) {
      const hitDevice = mainYellowDevices.find((device) => device.ownerId === proj.ownerId
        && pointToSegmentDistance2D(device.mesh.position.x, device.mesh.position.z, previousX, previousZ, proj.x, proj.z) <= 0.8 + (proj.projRadius || 0.2));
      if (hitDevice) {
        activateMainYellowCircuit(owner);
        createElectricHitEffect(hitDevice.mesh.position.x, hitDevice.mesh.position.z);
        disposeSceneObject(proj.mesh);
        state.projectiles.splice(i, 1);
        continue;
      }
    }

    const trailSpacing = proj.isElectric ? 0.55 : 0.35;
    if ((proj.isBullet || proj.isElectric || proj.isNeedle)
      && proj.distTraveled >= (proj.nextTrailDistance ?? 0)) {
      proj.nextTrailDistance = proj.distTraveled + trailSpacing;
      const color = proj.isMintIce ? 0xb9ffe8 : proj.isBullet ? 0x0000ff : proj.isElectric ? 0xffff00 : 0x800080;
      const size = proj.isMintIce ? 0.15 : proj.isBullet ? 0.2 : proj.isElectric ? 0.14 : 0.16;
      const trailLife = proj.isMintIce ? 0.16 : proj.isElectric ? 0.055 : 0.09;
      const trail = new THREE.Mesh(
        new THREE.SphereGeometry(size, 4, 4),
        new THREE.MeshBasicMaterial({
          color, transparent: true, opacity: proj.isMintIce ? 0.62 : proj.isElectric ? 0.32 : 0.42,
          depthWrite: false, blending: proj.isMintIce ? THREE.AdditiveBlending : THREE.NormalBlending,
        }),
      );
      trail.position.set(proj.x, proj.mesh.position.y, proj.z);
      scene.add(trail);
      state.effects.push({
        mesh: trail, life: trailLife, maxLife: trailLife, type: "trail",
        peakOpacity: proj.isMintIce ? 0.62 : proj.isElectric ? 0.32 : 0.42,
      });
    }

    if (proj.networkVisualOnly) {
      if (sweptWallHit) {
        if (proj.isBomb) {
          createBombExplosionEffect(proj.x, proj.z);
          audio.play("explosion");
        } else if (proj.isVial) {
          createVialSplashEffect(proj.x, proj.z);
        }
        disposeSceneObject(proj.mesh);
        state.projectiles.splice(i, 1);
        continue;
      }
      if (proj.distTraveled >= proj.range) {
        if (proj.isBomb) {
          createBombExplosionEffect(proj.x, proj.z);
          audio.play("explosion");
        } else if (proj.isVial) {
          createVialSplashEffect(proj.x, proj.z);
        }
        disposeSceneObject(proj.mesh);
        state.projectiles.splice(i, 1);
      }
      continue;
    }

    if (proj.isGaleStrike) {
      const attacker = state.players.find((fighter) => fighter.id === proj.ownerId);
      const directionLength = Math.hypot(proj.vx, proj.vz) || 1;
      const forwardX = proj.vx / directionLength;
      const forwardZ = proj.vz / directionLength;
      for (const target of state.players) {
        if (target.id === proj.ownerId || target.dead || proj.hitTargetIds.has(target.id)) continue;
        if (areSameTeam(target, attacker)) continue;
        const dx = target.mesh.position.x - proj.x;
        const dz = target.mesh.position.z - proj.z;
        const forwardDistance = Math.abs(dx * forwardX + dz * forwardZ);
        const sideDistance = Math.abs(dx * forwardZ - dz * forwardX);
        if (forwardDistance > 1 || sideDistance > CHARACTERS.cyan.ultimate.width * 0.5 + target.radius) continue;
        proj.hitTargetIds.add(target.id);
        applyDamage(target, proj.damage, attacker ?? null);
        target.galeKnockbackX = forwardX;
        target.galeKnockbackZ = forwardZ;
        target.galeKnockbackRemaining = proj.knockback;
        target.galeKnockbackSpeed = proj.speed;
        if (attacker?.isPlayer) {
          flashHitMarker();
          audio.play("hit");
        }
      }
      proj.mesh.material.opacity = 0.82 + Math.sin(proj.distTraveled * 3) * 0.1;
      if (proj.distTraveled >= proj.range) {
        disposeSceneObject(proj.mesh);
        state.projectiles.splice(i, 1);
      }
      continue;
    }

    if (proj.goldStage) {
      const attacker = state.players.find((fighter) => fighter.id === proj.ownerId);
      let resolved = false;
      for (const target of state.players) {
        if (!attacker || target.id === proj.ownerId || target.dead) continue;
        if (areSameTeam(target, attacker)) continue;
        const dx = target.mesh.position.x - proj.x;
        const dz = target.mesh.position.z - proj.z;
        const hitRadius = target.radius + proj.projRadius;
        if (dx * dx + dz * dz > hitRadius * hitRadius) continue;
        applyGoldProjectileHit(proj, target, attacker);
        resolved = true;
        break;
      }
      if (!resolved) resolved = state.solids.some((solid) => solid.type !== "platform" && intersectsRect(proj.x, proj.z, proj.projRadius, solid));
      if (resolved || proj.distTraveled >= proj.range) {
        if (attacker && proj.goldStage < 3) splitGoldProjectile(proj, attacker);
        disposeSceneObject(proj.mesh);
        state.projectiles.splice(i, 1);
      }
      continue;
    }

    let hit = false;
    const attacker = state.players.find((p) => p.id === proj.ownerId);
    for (const target of state.players) {
      if (target.id === proj.ownerId || target.dead) {
        continue;
      }
      if (proj.hitTargetIds?.has(target.id)) continue;
      if (areSameTeam(target, attacker)) continue;
      const dx = target.mesh.position.x - proj.x;
      const dz = target.mesh.position.z - proj.z;
      const hitDist = target.radius + (proj.projRadius || 0);
      if (dx * dx + dz * dz < hitDist * hitDist) {
        if (proj.isVial) {
          spawnVialSplash(proj.x, proj.z, proj.ownerId);
          tempVec3.set(proj.x, 0.5, proj.z);
          createHitSpark(tempVec3);
          hit = true;
          break;
        }
        const isFar = proj.distTraveled > proj.farThreshold;
        let dmg = isFar ? proj.damage * proj.farMultiplier : proj.damage;
        if (proj.isChartreuse && proj.chartreuseAmmoType === "plague") dmg = target.health;
        if (proj.isBoomerang && proj.isReturning) dmg *= CHARACTERS.green.boomerangReturnDamageMultiplier;
        const dealt = applyDamage(target, dmg, attacker ?? null, true, !!proj.isSplash);
        if (proj.isBullet && !proj.isMintIce && attacker?.characterType === "blue" && dealt > 0) {
          attacker.blueUltimateCharge = Math.min(CHARACTERS.blue.ultimate.chargeRequired, (attacker.blueUltimateCharge ?? 0) + 1);
        }
        if (proj.isIvoryIceCream) spawnIvoryZone(proj.x, proj.z, proj.ownerId);
        if (proj.isIvoryIceCream && !proj.isIvoryUltimate && attacker?.characterType === "ivory" && dealt > 0) {
          attacker.ivoryUltimateCharge = Math.min(CHARACTERS.ivory.ultimate.chargeRequired, (attacker.ivoryUltimateCharge ?? 0) + 1);
        }
        proj.hitTargetIds?.add(target.id);
        if (proj.isSpreadLine && attacker?.characterType === "cyan" && dealt > 0) {
          attacker.cyanUltimateCharge = Math.min(
            CHARACTERS.cyan.ultimate.chargeRequired,
            attacker.cyanUltimateCharge + 1,
          );
        }
        if (proj.isElectric && attacker?.characterType === "yellow" && dealt > 0) {
          attacker.yellowUltimateCharge = Math.min(CHARACTERS.yellow.ultimate.chargeRequired, attacker.yellowUltimateCharge + 1);
        }
        if (proj.isBoomerang && attacker?.characterType === "green" && dealt > 0) {
          attacker.greenUltimateCharge = Math.min(
            CHARACTERS.green.ultimate.chargeRequired,
            (attacker.greenUltimateCharge ?? 0) + 1,
          );
        }
        if (proj.isChartreuse && attacker?.characterType === "chartreuse" && dealt > 0) {
          attacker.chartreuseUltimateCharge = Math.min(
            CHARACTERS.chartreuse.ultimate.chargeRequired,
            (attacker.chartreuseUltimateCharge ?? 0) + 1,
          );
          if (proj.chartreuseAmmoType === "cc" && !target.dead) {
            const ccTypes = ["slow", "malfunction", "reveal", "poison", "knockback", "ice"];
            const ccType = ccTypes[Math.floor(Math.random() * ccTypes.length)];
            if (ccType === "slow") {
              target.shockUntil = state.gameTime + 2;
              target.shockSlowOverride = 0.35;
            } else if (ccType === "malfunction") {
              target.malfunctionUntil = state.gameTime + 2;
            } else if (ccType === "reveal") {
              target.revealedUntil = state.gameTime + 4;
            } else if (ccType === "poison") {
              target.poisonUntil = state.gameTime + 4;
              target.poisonSourceId = attacker.id;
              target.poisonNextTick = state.gameTime + 1;
            } else if (ccType === "knockback") {
              const speed = Math.hypot(proj.vx, proj.vz) || 1;
              target.galeKnockbackX = proj.vx / speed;
              target.galeKnockbackZ = proj.vz / speed;
              target.galeKnockbackRemaining = 3.5;
              target.galeKnockbackSpeed = 12;
            } else {
              // 얼음: 2초 동안 이동과 공격을 모두 봉쇄한다.
              target.shockUntil = state.gameTime + 2;
              target.shockSlowOverride = 1;
              target.malfunctionUntil = state.gameTime + 2;
            }
          }
        }
        if (attacker && attacker.isPlayer) {
          flashHitMarker();
          audio.play("hit");
          if (proj.isSplash && dealt > 0) {
            const key = `${attacker.id}_${target.id}`;
            if (!state.splashAccum[key]) state.splashAccum[key] = { damage: 0, pos: target.mesh.position.clone(), expireAt: 0 };
            state.splashAccum[key].damage += dealt;
            state.splashAccum[key].expireAt = state.gameTime + 0.4;
          }
        }
        tempVec3.set(proj.x, 1.6, proj.z);
        createHitSpark(tempVec3);
        if (proj.isBomb) {
          spawnBombSplash(proj.x, proj.z, proj.ownerId, target.id);
          createBombExplosionEffect(proj.x, proj.z, proj.isGold);
          audio.play("explosion");
        }
        if (proj.isElectric) {
          target.shockUntil = state.gameTime + CHARACTERS.yellow.shockDuration;
          target.shockSlowOverride = null;
          createElectricHitEffect(proj.x, proj.z);
        }
        if (proj.isMintIce) {
          createMintIceHitEffect(proj.x, proj.z);
          applyMintBulletHit(attacker, target, dealt);
        }
        else if (proj.isBullet) createBulletHitEffect(proj.x, proj.z);
        if (proj.isBoomerang) {
          createBoomerangHitEffect(proj.x, proj.z);
        }
        if (proj.isSpreadLine) createSpreadLineHitEffect(proj.x, proj.z);
        if (proj.isNeedle) {
          createNeedleHitEffect(proj.x, proj.z);
          target.poisonUntil = state.gameTime + CHARACTERS.purple.poisonDuration;
          target.poisonSourceId = proj.ownerId;
          target.revealedUntil = state.gameTime + CHARACTERS.purple.poisonDuration;
          if (!target.poisonNextTick || target.poisonNextTick < state.gameTime) {
            target.poisonNextTick = state.gameTime + 1;
          }
        }
        hit = true;
        if (!proj.isPenetrating) break;
      }
    }

    // 벽 충돌 시 소멸 (폭탄은 벽에 맞아도 폭발, 독병은 공중이면 무시)
    if (!hit && sweptWallHit) {
      if (proj.isBomb) { spawnBombSplash(proj.x, proj.z, proj.ownerId); createBombExplosionEffect(proj.x, proj.z, proj.isGold); audio.play("explosion"); }
      if (proj.isVial) spawnVialSplash(proj.x, proj.z, proj.ownerId);
      hit = true;
    }

    if (proj.isBoomerang && !proj.isReturning && (hit || proj.distTraveled >= proj.range)) {
      proj.isReturning = true;
      proj.distTraveled = 0;
      proj.hitTargetIds ??= new Set();
      continue;
    }

    if (proj.isBoomerang && proj.isReturning && hit) {
      continue;
    }

      if (hit || (!proj.isBoomerang && proj.distTraveled >= proj.range)) {
      if (proj.isIvoryIceCream && !hit) spawnIvoryZone(proj.x, proj.z, proj.ownerId);
      if (proj.isBomb && !hit) { spawnBombSplash(proj.x, proj.z, proj.ownerId); createBombExplosionEffect(proj.x, proj.z, proj.isGold); audio.play("explosion"); }
      if (proj.isVial && !hit) spawnVialSplash(proj.x, proj.z, proj.ownerId);
      disposeSceneObject(proj.mesh);
      state.projectiles.splice(i, 1);
    }
  }
}

function updateIvoryZones() {
  for (let i = state.ivoryZones.length - 1; i >= 0; i -= 1) {
    const zone = state.ivoryZones[i];
    if (state.gameTime >= zone.expiresAt) {
      disposeSceneObject(zone.mesh);
      state.ivoryZones.splice(i, 1);
      continue;
    }
    const spawnAge = state.gameTime - (zone.spawnedAt ?? state.gameTime);
    if (spawnAge < 0.42) {
      const t = THREE.MathUtils.clamp(spawnAge / 0.42, 0, 1);
      const c1 = 1.70158;
      const c3 = c1 + 1;
      const pop = 1 + c3 * (t - 1) ** 3 + c1 * (t - 1) ** 2;
      zone.mesh.scale.setScalar(Math.max(0.12, pop));
      zone.mesh.rotation.y = -0.34 * (1 - t);
    } else {
      zone.mesh.scale.setScalar(1);
      zone.mesh.rotation.y = 0;
    }
    if (state.gameTime < zone.nextTickAt) continue;
    zone.nextTickAt += CHARACTERS.ivory.iceCreamZoneTickInterval;
    const owner = state.players.find((fighter) => fighter.id === zone.ownerId);
    for (const target of state.players) {
      if (target.dead || target.id === zone.ownerId) continue;
      if (areSameTeam(target, owner)) continue;
      const dx = target.mesh.position.x - zone.x;
      const dz = target.mesh.position.z - zone.z;
      if (dx * dx + dz * dz <= CHARACTERS.ivory.iceCreamZoneRadius ** 2) applyDamage(target, CHARACTERS.ivory.iceCreamDamage, owner ?? null, true, true);
    }
  }
}

function updatePoisonTicks() {
  const purpleDef = CHARACTERS.purple;
  for (const fighter of state.players) {
    if (fighter.dead || !fighter.poisonUntil || state.gameTime >= fighter.poisonUntil) {
      fighter.poisonUntil = 0;
      continue;
    }
    if (state.gameTime >= fighter.poisonNextTick) {
      const attacker = state.players.find((p) => p.id === fighter.poisonSourceId) ?? null;
      applyDamage(fighter, purpleDef.poisonDPS, attacker);
      fighter.poisonNextTick = state.gameTime + 1;
      for (let pi = 0; pi < 6; pi++) {
        const pa = Math.random() * Math.PI * 2;
        const pr = 0.4 + Math.random() * 0.8;
        const size = 0.18 + Math.random() * 0.14;
        const pp = new THREE.Mesh(
          new THREE.SphereGeometry(size, 6, 6),
          new THREE.MeshBasicMaterial({ color: pi % 2 === 0 ? 0x88ff44 : 0x66cc22, transparent: true, opacity: 0.85, depthWrite: false }),
        );
        pp.position.set(
          fighter.mesh.position.x + Math.cos(pa) * pr,
          0.5 + Math.random() * 1.5,
          fighter.mesh.position.z + Math.sin(pa) * pr,
        );
        scene.add(pp);
        state.effects.push({
          mesh: pp, life: 0.8, maxLife: 0.8, type: "poisonBubble",
          vy: 0.8 + Math.random() * 0.6,
          wobbleSpeed: 4 + Math.random() * 4,
          wobbleAmp: 0.3 + Math.random() * 0.3,
          wobblePhase: Math.random() * Math.PI * 2,
        });
      }
    }
  }
}

function updateMalfunctionZones() {
  for (let i = state.malfunctionZones.length - 1; i >= 0; i -= 1) {
    const zone = state.malfunctionZones[i];
    const owner = state.players.find((fighter) => fighter.id === zone.ownerId && !fighter.dead);
    if (!owner || state.gameTime >= zone.expiresAt) {
      disposeSceneObject(zone.mesh);
      state.malfunctionZones.splice(i, 1);
      continue;
    }
    zone.mesh.position.set(owner.mesh.position.x, 0.18, owner.mesh.position.z);
    zone.mesh.material.opacity = 0.38 + Math.sin(state.gameTime * 9) * 0.08;
    if (zone.border) {
      zone.border.material.opacity = 0.72 + Math.sin(state.gameTime * 9) * 0.18;
      zone.border.rotation.z += 0.004;
    }
    for (const target of state.players) {
      if (target.dead || target.id === owner.id) continue;
      if (areSameTeam(target, owner)) continue;
      const dx = target.mesh.position.x - owner.mesh.position.x;
      const dz = target.mesh.position.z - owner.mesh.position.z;
      if (dx * dx + dz * dz > zone.radius * zone.radius) continue;
      target.malfunctionUntil = state.gameTime + 0.15;
      if (!target.malfunctionIndicator) {
        const indicator = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.06, 6, 20), new THREE.MeshBasicMaterial({ color: 0xffc928, transparent: true, opacity: 0.9 }));
        indicator.rotation.x = Math.PI / 2;
        indicator.position.y = 2.45;
        target.mesh.add(indicator);
        target.malfunctionIndicator = indicator;
      }
      target.malfunctionIndicator.visible = true;
      target.malfunctionIndicator.rotation.z += 0.18;
    }
  }
  for (const fighter of state.players) {
    if (fighter.malfunctionIndicator) fighter.malfunctionIndicator.visible = fighter.malfunctionUntil > state.gameTime;
  }
}

function isVisibleThroughBush(observer, target) {
  tempVec2.set(target.mesh.position.x - observer.mesh.position.x, target.mesh.position.z - observer.mesh.position.z);
  const lengthSq = tempVec2.lengthSq();
  if (lengthSq < 1) {
    return true;
  }

  for (const bush of state.bushes) {
    const originToBush = new THREE.Vector2(bush.x - observer.mesh.position.x, bush.z - observer.mesh.position.z);
    const proj = originToBush.dot(tempVec2) / lengthSq;
    if (proj <= 0 || proj >= 1) {
      continue;
    }
    const closestX = observer.mesh.position.x + tempVec2.x * proj;
    const closestZ = observer.mesh.position.z + tempVec2.y * proj;
    const dx = bush.x - closestX;
    const dz = bush.z - closestZ;
    if (dx * dx + dz * dz < bush.radius * bush.radius) {
      return false;
    }
  }

  return true;
}

// 수풀 안에 들어가면 일정 거리 밖에서는 완전히 보이지 않음
const bushStealthRevealRangeSq = 3 * 3;

function isInBush(fighter) {
  for (const bush of state.bushes) {
    const dx = fighter.mesh.position.x - bush.x;
    const dz = fighter.mesh.position.z - bush.z;
    if (dx * dx + dz * dz < bush.radius * bush.radius) {
      return true;
    }
  }
  return false;
}

function isFighterVisible(observer, target) {
  if (target.seasonHidden && target !== observer && !areSameTeam(observer,target)) return Math.hypot(observer.mesh.position.x-target.mesh.position.x,observer.mesh.position.z-target.mesh.position.z)<=3;
  if (state.gameTime < target.revealedUntil) return true;
  // 그린 궁극기 은신은 일반 수풀의 근거리 감지 규칙과 별개다.
  // 발각 디버프가 없으면 AI와 자동 조준 모두에게 완전히 숨긴다.
  if (target.characterType === "green" && target.greenUltimateBush?.expiresAt > state.gameTime) {
    return false;
  }
  const dx = target.mesh.position.x - observer.mesh.position.x;
  const dz = target.mesh.position.z - observer.mesh.position.z;
  if (isInBush(target) && dx * dx + dz * dz > bushStealthRevealRangeSq) {
    return false;
  }
  return isVisibleThroughBush(observer, target);
}

function findNearestBush(pos) {
  let nearest = null;
  let bestDistSq = Infinity;
  for (const bush of state.bushes) {
    const dx = bush.x - pos.x;
    const dz = bush.z - pos.z;
    const distSq = dx * dx + dz * dz;
    if (distSq < bestDistSq) {
      bestDistSq = distSq;
      nearest = bush;
    }
  }
  return nearest;
}

function resolveAttack(attacker, hitIndex, damage) {
  if (!attacker || attacker.dead) {
    return;
  }

  if (attacker.characterType === "crimson") {
    resolveCrimsonPunch(attacker, hitIndex, damage);
    return;
  }

  const spreadOffset = attacker.spread * 0.2 * (Math.random() * 2 - 1);
  // X자형: hitIndex 0 -20도(오른→왼), hitIndex 1 +20도(왼→오른)
  const tilt = (hitIndex === 0 ? -20 : 20) * (Math.PI / 180);
  const effectiveYaw = attacker.yaw + tilt;
  const sinYaw = Math.sin(effectiveYaw);
  const cosYaw = Math.cos(effectiveYaw);
  // 첫 번째 공격(hitIndex 0): 오른쪽(+0.5), 두 번째(hitIndex 1): 왼쪽(-1)
  const punchSide = hitIndex === 0 ? 0.5 : -1;
  let bestTarget = null;
  let bestScore = -Infinity;
  const hitTargets = [];

  for (const target of state.players) {
    if (target.id === attacker.id || target.dead || target.health <= 0) {
      continue;
    }
    if (areSameTeam(target, attacker)) continue;

    const deltaX = target.mesh.position.x - attacker.mesh.position.x;
    const deltaZ = target.mesh.position.z - attacker.mesh.position.z;
    const localX = deltaX * cosYaw - deltaZ * sinYaw - spreadOffset;
    const localZ = deltaX * sinYaw + deltaZ * cosYaw;
    if (localZ < 0 || localZ > getAttackRange(attacker)) {
      continue;
    }
    if (Math.abs(localX - punchSide) > redAttackHalfWidth) {
      continue;
    }

    if (!isFighterVisible(attacker, target)) {
      continue;
    }

    hitTargets.push(target);
    const score = localZ * -1 - Math.abs(localX - punchSide) * 0.2;
    if (score > bestScore) {
      bestScore = score;
      bestTarget = target;
    }
  }

  createAttackEffect(attacker, hitIndex);

  // 레드: 관통 (히트박스 내 전체 타격)
  const penetrate = attacker.characterType === "red";
  const targets = penetrate ? hitTargets : (bestTarget ? [bestTarget] : []);

  for (const t of targets) {
    const dealt = applyDamage(t, damage, attacker);
    if (attacker.characterType === "red" && dealt > 0) {
      attacker.redUltimateCharge = Math.min(CHARACTERS.red.ultimate.chargeRequired, (attacker.redUltimateCharge ?? 0) + 1);
    }
    tempVec3.copy(t.mesh.position);
    tempVec3.y = 1.6;
    createHitSpark(tempVec3);
  }
  if (targets.length > 0 && attacker.isPlayer) {
    flashHitMarker();
    audio.play("hit");
  }
}

function applyDamage(target, amount, attacker = null, updateCombatTime = true, noPopup = false, resolved = false) {
  if ((target?.invulnerableUntil ?? 0) > state.gameTime) return 0;
  if (!target || target.dead || target.health <= 0) return 0;
  if (target.dead) {
    return 0;
  }

  if (state.takedownMode && mpConfig && !mpConfig.isHost && attacker?.isPlayer && (target.isBoss || target.networkId)) {
    mp.relay("TD_DAMAGE", {
      target: target.isBoss ? "boss" : target.networkId,
      amount,
    });
    if (!noPopup) flashHitMarker();
    return 0;
  }
  const showdownTargetId = target.networkId ?? target.syncId;
  if (!state.takedownMode && ["showdown", "soccer"].includes(mpConfig?.mode) && !mpConfig.isHost && attacker?.isPlayer && showdownTargetId) {
    mp.relay("SD_DAMAGE", { target: showdownTargetId, amount });
    if (!noPopup) flashHitMarker();
    return 0;
  }

  const scaledAmount = (!resolved && attacker && attacker.levelMult) ? Math.round(amount * attacker.levelMult) : amount;
  const guardActive = target.characterType === "red" && (target.redGuardUntil ?? 0) > state.gameTime;
  const finalAmount = guardActive && !resolved ? Math.round(scaledAmount * (1 - CHARACTERS.red.ultimate.damageReduction)) : scaledAmount;
  const healthBefore = target.health;
  target.health = Math.max(0, target.health - finalAmount);
  target.flashTimer = 0.12;
  target.pitchKick = Math.min(1, target.pitchKick + 0.55);
  if (updateCombatTime) {
    target.lastCombatTime = state.gameTime;
  }
  if (isInBush(target)) target.revealedUntil = state.gameTime + 3;
  if (attacker && isInBush(attacker)) attacker.revealedUntil = state.gameTime + 3;
  const dealt = healthBefore - target.health;
  recordSeasonQuestDamage(target, attacker, dealt);
  if (attacker) {
    attacker.lastCombatTime = state.gameTime;
    attacker.damageDealt += dealt;
    if (state.takedownMode && target.isBoss && !attacker.isBoss && dealt > 0) {
      attacker.tdScore = (attacker.tdScore || 0) + Math.round(dealt * TD_SCORE_DAMAGE);
      attacker.tdBossDmg = (attacker.tdBossDmg || 0) + dealt;
    }
    if (attacker.isPlayer && target.id !== attacker.id && !noPopup) {
      tempVec3.copy(target.mesh.position);
      createDamagePopup(tempVec3, dealt);
    }
  }

  if (target.isPlayer) {
    state.feedback.hitFlashUntil = state.gameTime + 0.18;
    audio.play("damaged");
    if (!attacker || target.id !== attacker.id) {
      tempVec3.copy(target.mesh.position);
      if (!noPopup) createDamagePopup(tempVec3, dealt, "#ff5c5c");
      showDamageTakenIndicator(dealt);
    }
    if (target.health / target.maxHealth < 0.3) {
      if (!state.lowHealthAlerted) {
        state.lowHealthAlerted = true;
        audio.play("lowHealth");
      }
    } else {
      state.lowHealthAlerted = false;
    }
  }

  if (target.health <= 0) {
    if(state.showdownPlus&&attacker?.isPlayer&&attacker!==target)state.seasonKills=(state.seasonKills??0)+1;
    if (target.revivePendingUntil > state.gameTime && !target.reviveAt) {
      target.reviveAt = state.gameTime + CHARACTERS.pink.ultimate.reviveDelay;
      createHealEffect(target.mesh.position.x, target.mesh.position.z);
    }
    target.dead = true;
    if (attacker && attacker !== target) attacker.matchKills = (attacker.matchKills ?? 0) + 1;
    removeGreenUltimateBush(target);
    target.mesh.visible = false;
    target.shadow.visible = false;
    target.healthBar.visible = false;
    if (state.trainingMode && target.isDummy) {
      target.respawnAt = state.gameTime + 3;
    } else if (state.takedownMode) {
      if (target.isBoss) {
        if (attacker && !attacker.isBoss) {
          attacker.tdScore = (attacker.tdScore || 0) + TD_SCORE_LAST_HIT;
          addKillFeed(t("tdBossKill", attacker.name), null, null, getPersonalKillTone(attacker, target));
          if (attacker.isPlayer) audio.play("kill");
        }
        broadcastBossDefeated();
      } else {
        target.tdRespawnAt = state.gameTime + TD_RESPAWN_TIME;
        if (attacker && !attacker.isBoss && attacker.id !== target.id) {
          attacker.tdScore = (attacker.tdScore || 0) + TD_SCORE_KILL;
          attacker.tdKills = (attacker.tdKills || 0) + 1;
          addKillFeed(t("killFeed", attacker.name, target.name), null, null, getPersonalKillTone(attacker, target));
          if (attacker.isPlayer || target.isPlayer) audio.play("kill");
        }
      }
    } else if (state.chopWoodMode) {
      target.respawnAt = state.gameTime + 5;
      target.axeLevel = 0;
      target.chopTimer = 0;
      target.isChopping = false;
      if (target.axeIndicator) target.axeIndicator.material.color.setHex(AXE_GRADES[0].color);
      if (attacker && attacker.team !== target.team) {
        onChopWoodKill(attacker, target);
        const ac = attacker.teamNameColor || "#fff";
        const tc = target.teamNameColor || "#fff";
        addKillFeed(`<span style="color:${ac}">${attacker.name}</span> 처치 → <span style="color:${tc}">${target.name}</span>`, ac, tc, getPersonalKillTone(attacker, target));
        if (attacker.isPlayer || target.isPlayer) audio.play("kill");
      }
    } else if (state.knockoutMode) {
      // Knockout has no in-round respawns; the round ends when a team is wiped out.
      target.respawnAt = 0;
      if (attacker) addKillFeed(t("killFeed", attacker.name, target.name), null, null, getPersonalKillTone(attacker, target));
    } else if (state.goldRushMode) {
      target.respawnAt = state.gameTime + (state.gemGrabMode?GEM_GRAB_RULES.respawnDelay:3);
      if(state.gemGrabMode){for(let i=0;i<(target.goldCount??0);i++)spawnGoldRushPickup(target.mesh.position.x+Math.cos(i)*.7,target.mesh.position.z+Math.sin(i)*.7);target.goldCount=0;}
      target.goldCount = Math.max(0, (target.goldCount ?? 0) - 1);
      if (attacker) addKillFeed(t("killFeed", attacker.name, target.name), null, null, getPersonalKillTone(attacker, target));
    } else {
      state.deathOrder.push(target.id);
      const personalTone = getPersonalKillTone(attacker, target);
      if (personalTone) state.resultRevealAt = Math.max(state.resultRevealAt, state.gameTime + 3);
      if (attacker) {
        addKillFeed(t("killFeed", attacker.name, target.name), null, null, personalTone);
        if (attacker.isPlayer || target.isPlayer) {
          audio.play("kill");
        }
      } else {
        addKillFeed(`${target.name} 사망`, null, null, "defeat");
        if (target.isPlayer) state.resultRevealAt = Math.max(state.resultRevealAt, state.gameTime + 3);
      }
      if (target.isPlayer && !state.outcomeSfxPlayed) {
        state.outcomeSfxPlayed = true;
        audio.play("lose");
      }
    }
  }
  return dealt;
}

function updateScheduledHits() {
  for (let i = state.scheduledHits.length - 1; i >= 0; i -= 1) {
    const hit = state.scheduledHits[i];
    if (state.gameTime < hit.executeAt) {
      continue;
    }
    state.scheduledHits.splice(i, 1);
    const attacker = state.players.find((player) => player.id === hit.attackerId);
    if (!attacker || attacker.dead || attacker.health <= 0 || (attacker.mintFrozenUntil ?? 0) > state.gameTime || (attacker.malfunctionUntil ?? 0) > state.gameTime) {
      continue;
    }
    resolveAttack(attacker, hit.hitIndex, hit.damage);
  }
}

const EMOTE_KEYS = ["emote-btn-0", "emote-btn-1", "emote-btn-2"];
const emoteBtns = EMOTE_KEYS.map(id => document.getElementById(id));
const emoteCooldownUntil = [0, 0, 0];

function updateEmoteBtns(account) {
  const slots = account?.cosmetics?.equippedEmotes ?? [null, null, null];
  emoteBtns.forEach((btn, i) => {
    if (!btn) return;
    const id = slots[i];
    if (!id) { btn.classList.add("hidden"); return; }
    const emote = EMOTES[id];
    if (!emote) { btn.classList.add("hidden"); return; }
    btn.innerHTML = emote.image ? '<img src="'+emote.image+'" alt="'+emote.name+'" style="width:34px;height:34px;object-fit:contain;pointer-events:none">' : emote.emoji;
    btn.setAttribute("aria-label", ui(emote.name) + " · " + (i + 1));
    btn.classList.remove("hidden");
  });
}

function triggerEmote(slot = 0) {
  if (!state.running || state.gameOver || !Number.isInteger(slot) || slot < 0 || slot > 2) return;
  if (state.gameTime < emoteCooldownUntil[slot]) return;
  const player = getPlayer();
  if (!player || player.dead) return;
  const acc = loadAccount();
  const eq = acc?.cosmetics?.equippedEmotes?.[slot];
  if (!EMOTES[eq] || !acc.cosmetics.ownedEmotes.includes(eq)) return;
  const emoji = EMOTES[eq]?.emoji ?? "😊";
  emoteCooldownUntil.fill(state.gameTime + 5);

  const canvas = document.createElement("canvas");
  canvas.width = 128; canvas.height = 128;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "rgba(0,0,0,0.45)";
  ctx.beginPath();
  ctx.arc(64, 64, 58, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = "72px serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const image = emoteImages.get(eq);
  if (image?.complete && image.naturalWidth > 0) ctx.drawImage(image, 14, 14, 100, 100);
  else ctx.fillText(emoji, 64, 66);
  const tex = new THREE.CanvasTexture(canvas);
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
  const sprite = new THREE.Sprite(mat);
  sprite.renderOrder = 999;
  sprite.scale.set(3.0, 3.0, 1);
  sprite.position.set(
    player.mesh.position.x,
    player.mesh.position.y + 4.5,
    player.mesh.position.z,
  );
  scene.add(sprite);
  state.effects.push({ mesh: sprite, life: 2.5, maxLife: 2.5, type: "emote", emoteId: eq });
}

emoteBtns.forEach((btn, i) => {
  if (btn) btn.addEventListener("click", () => triggerEmote(i));
});
updateEmoteBtns(loadAccount());

function updateEffects(dt) {
  for (const device of mainYellowDevices) updateYellowCircuitDeviceMesh(device.mesh, state.gameTime);
  for (const key of Object.keys(state.splashAccum)) {
    const entry = state.splashAccum[key];
    if (entry.expireAt <= state.gameTime) {
      createDamagePopup(entry.pos, entry.damage);
      delete state.splashAccum[key];
    }
  }
  for (let i = state.effects.length - 1; i >= 0; i -= 1) {
    const effect = state.effects[i];
    effect.life -= dt;
    if (effect.life <= 0) {
      disposeSceneObject(effect.mesh, {
        disposeMaps: effect.type === "damagePopup" || effect.type === "emote",
      });
      state.effects.splice(i, 1);
      continue;
    }
    if (effect.type === "emote") {
      const player = getPlayer();
      const elapsed = effect.maxLife - effect.life;

      // 팝인: easeOutBack (0~0.35s)
      let scale = 3.0;
      if (elapsed < 0.35) {
        const t = elapsed / 0.35;
        const c1 = 1.70158, c3 = c1 + 1;
        const eob = 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
        scale = 3.0 * Math.max(0, eob);
      }

      // 팝아웃: 마지막 0.4s — 축소 + 페이드
      let opacity = 1;
      if (effect.life < 0.4) {
        const t = effect.life / 0.4;
        opacity = t;
        scale *= 0.5 + t * 0.5;
      }

      // 위로 살짝 떠오름
      const floatY = elapsed * 0.4;

      if (player) {
        effect.mesh.position.set(
          player.mesh.position.x,
          player.mesh.position.y + 6.0 + floatY,
          player.mesh.position.z,
        );
      }
      effect.mesh.scale.set(scale, scale, 1);
      effect.mesh.material.opacity = opacity;
      continue;
    }
    if (effect.type === "chartreuseUltimate") {
      const owner = effect.owner;
      if (!owner?.dead) {
        effect.mesh.position.copy(owner.mesh.position);
        effect.mesh.position.y += 1.05;
      }
      effect.outer.rotation.z += dt * 3.2;
      effect.inner.rotation.z -= dt * 4.6;
      effect.burst.scale.setScalar(Math.min(3.8, 0.6 + (1 - effect.life / effect.maxLife) * 3.2));
      effect.burst.material.opacity = effect.life > effect.maxLife * 0.82 ? 0.85 * ((effect.life - effect.maxLife * 0.82) / (effect.maxLife * 0.18)) : 0;
      effect.core.scale.setScalar(1 + Math.sin(state.gameTime * 12) * 0.12);
      effect.core.material.opacity = 0.6 + Math.sin(state.gameTime * 10) * 0.16;
      const fadeIn = effect.life < 0.45 ? effect.life / 0.45 : 1;
      effect.outer.material.opacity = Math.max(0, 0.98 * fadeIn);
      effect.inner.material.opacity = Math.max(0, 0.86 * fadeIn);
      effect.groundRing.rotation.z += dt * 1.6;
      effect.groundRing.material.opacity = Math.max(0, (0.4 + Math.sin(state.gameTime * 6) * 0.15) * fadeIn);
      effect.mesh.scale.setScalar(1 + Math.sin(state.gameTime * 10) * 0.08);
      continue;
    }
    if (effect.type === "ivoryZoneBurst") {
      const burstAlpha = effect.life / effect.maxLife;
      for (const particle of effect.mesh.children) {
        particle.position.addScaledVector(particle.userData.velocity, dt);
        particle.userData.velocity.y -= 9.5 * dt;
        particle.rotation.x += particle.userData.spin * dt;
        particle.rotation.z += particle.userData.spin * 0.7 * dt;
        particle.scale.setScalar(Math.max(0.05, burstAlpha));
        particle.material.opacity = burstAlpha * 0.95;
      }
      continue;
    }
    if (effect.type === "chartreuseBurst") {
      const owner = effect.owner;
      if (!owner?.dead) {
        effect.mesh.position.x = owner.mesh.position.x;
        effect.mesh.position.z = owner.mesh.position.z;
      }
      const burstAlpha = effect.life / effect.maxLife;
      for (const particle of effect.mesh.children) {
        particle.position.addScaledVector(particle.userData.velocity, dt);
        particle.userData.velocity.y -= 4.8 * dt;
        particle.material.opacity = Math.max(0, 0.95 * burstAlpha);
      }
      continue;
    }
    const alpha = effect.life / effect.maxLife;
    if (!GROUND_EFFECT_TYPES.has(effect.type)) {
      effect.mesh.quaternion.copy(camera.quaternion);
    }
    if (effect.type === "redGlove") {
      const punch = 1 + (1 - alpha) * 0.7;
      effect.mesh.scale.set(punch * 1.08, punch * 0.96, punch);
      effect.mesh.position.x += Math.sin(effect.maxLife - effect.life) * 0.015;
      for (const material of effect.materials) material.opacity = alpha * 0.95;
    } else if (effect.type === "fist") {
      effect.mesh.scale.setScalar(1 + (1 - alpha) * 0.5);
      effect.mesh.material.opacity = alpha * 0.9;
    } else if (effect.type === "punchImpact") {
      effect.mesh.scale.setScalar(1 + (1 - alpha) * 3.0);
      effect.mesh.material.opacity = alpha * 0.85;
    } else if (effect.type === "punchBurst") {
      effect.mesh.scale.setScalar(1 + (1 - alpha) * 2.0);
      effect.mesh.material.opacity = alpha * alpha * 0.7;
    } else if (effect.type === "attack") {
      effect.mesh.scale.setScalar(1 + (1 - alpha) * 0.28);
      effect.mesh.material.opacity = alpha * 0.85;
    } else if (effect.type === "slash") {
      effect.mesh.scale.x = 1 + (1 - alpha) * 1.8;
      effect.mesh.scale.y = 1.0;
      effect.mesh.material.opacity = alpha * alpha;
    } else if (effect.type === "bombRing") {
      effect.mesh.scale.setScalar(1 + (1 - alpha) * 3.0);
      effect.mesh.material.opacity = alpha * 0.8;
    } else if (effect.type === "bombFlash") {
      effect.mesh.scale.setScalar(1 + (1 - alpha) * 1.5);
      effect.mesh.material.opacity = alpha * alpha * 0.5;
    } else if (effect.type === "ivoryZoneFlash") {
      const progress = 1 - alpha;
      const eased = 1 - (1 - progress) ** 3;
      effect.mesh.scale.setScalar(0.12 + eased * 1.05);
      effect.mesh.material.opacity = alpha * alpha * 0.62;
    } else if (effect.type === "ivoryZoneRing") {
      const progress = 1 - alpha;
      const eased = 1 - (1 - progress) ** 3;
      effect.mesh.scale.setScalar(0.16 + eased * 1.08);
      effect.mesh.rotation.z += dt * 1.8;
      effect.mesh.material.opacity = alpha * 0.95;
    } else if (effect.type === "yellowCircuit") {
      effect.mesh.material.opacity = 0.55 + Math.sin(state.gameTime * 24) * 0.35;
    } else if (effect.type === "electricFlash") {
      effect.mesh.scale.setScalar(1 + (1 - alpha) * 2.0);
      effect.mesh.material.opacity = alpha * 0.9;
    } else if (effect.type === "electricBolt") {
      effect.mesh.material.opacity = alpha * 0.9;
    } else if (effect.type === "electricSpark") {
      effect.mesh.position.x += (effect.vx ?? 0) * dt;
      effect.mesh.position.y += (effect.vy ?? 0) * dt;
      effect.mesh.position.z += (effect.vz ?? 0) * dt;
      if (effect.vy !== undefined) effect.vy -= 12 * dt;
      effect.mesh.scale.setScalar(alpha);
      effect.mesh.material.opacity = alpha * 0.9;
    } else if (effect.type === "goldCoinBurst") {
      effect.mesh.position.x += effect.vx * dt;
      effect.mesh.position.y += effect.vy * dt;
      effect.mesh.position.z += effect.vz * dt;
      effect.vy -= 9 * dt;
      effect.mesh.rotation.z += dt * effect.spin;
      effect.mesh.scale.setScalar((0.6 + alpha * 0.6) * effect.baseScale);
      effect.mesh.material.opacity = alpha;
    } else if (effect.type === "electricHit") {
      effect.mesh.scale.setScalar(1 + (1 - alpha) * 2.5);
      effect.mesh.rotation.z += dt * 15;
      effect.mesh.material.opacity = alpha * 0.9;
    } else if (effect.type === "boomerangHit") {
      effect.mesh.scale.setScalar(1 + (1 - alpha) * 2.0);
      effect.mesh.rotation.z += dt * 12;
      effect.mesh.material.opacity = alpha * 0.7;
    } else if (effect.type === "iceCrystal") {
      const elapsed = effect.maxLife - effect.life;
      const a = effect.angle + elapsed * 5;
      effect.mesh.position.set(
        effect.cx + Math.cos(a) * effect.radius,
        0.3 + Math.sin(elapsed * 8) * 0.15,
        effect.cz + Math.sin(a) * effect.radius,
      );
      effect.mesh.rotation.y += dt * 6;
      effect.mesh.rotation.x += dt * 4;
      effect.mesh.material.opacity = alpha * 0.8;
    } else if (effect.type === "frostRing") {
      effect.mesh.material.opacity = alpha * 0.4;
    } else if (effect.type === "poisonBubble") {
      effect.mesh.position.y += (effect.vy ?? 0.8) * dt;
      const elapsed = effect.maxLife - effect.life;
      effect.mesh.position.x += Math.sin(elapsed * (effect.wobbleSpeed ?? 5) + (effect.wobblePhase ?? 0)) * (effect.wobbleAmp ?? 0.3) * dt;
      effect.mesh.scale.setScalar(0.6 + alpha * 0.6);
      effect.mesh.material.opacity = alpha * 0.85;
    } else if (effect.type === "trail") {
      effect.mesh.scale.setScalar(alpha);
      effect.mesh.material.opacity = alpha * (effect.peakOpacity ?? 0.42);
    } else if (effect.type === "mintIceBurst") {
      effect.mesh.scale.setScalar(1 + (1 - alpha) * 2.4);
      effect.mesh.material.opacity = alpha * 0.78;
    } else if (effect.type === "mintIceShard") {
      effect.mesh.position.x += effect.vx * dt;
      effect.mesh.position.y += effect.vy * dt;
      effect.mesh.position.z += effect.vz * dt;
      effect.vy -= 8 * dt;
      effect.mesh.rotation.x += dt * 9;
      effect.mesh.rotation.z += dt * 7;
      effect.mesh.material.opacity = alpha * 0.9;
    } else if (effect.type === "bulletHit" || effect.type === "spreadHit" || effect.type === "needleHit") {
      effect.mesh.scale.setScalar(1 + (1 - alpha) * 1.8);
      effect.mesh.material.opacity = alpha * alpha;
    } else if (effect.type === "sonicWave") {
      const expand = (1 - alpha) * effect.targetRadius / 0.6;
      effect.mesh.scale.setScalar(1 + expand);
      effect.mesh.material.opacity = alpha * 0.7;
    } else if (effect.type === "healFill") {
      effect.mesh.material.opacity = alpha * 0.18;
    } else if (effect.type === "musicNote") {
      effect.mesh.position.x += (effect.vx ?? 0) * dt;
      effect.mesh.position.y += (effect.vy ?? 1.5) * dt;
      effect.mesh.position.z += (effect.vz ?? 0) * dt;
      if (effect.vy !== undefined) effect.vy -= 2.0 * dt;
      const elapsed = effect.maxLife - effect.life;
      effect.mesh.rotation.z += Math.sin(elapsed * 6 + (effect.wobblePhase ?? 0)) * dt * 2;
      effect.mesh.scale.setScalar((1.5 + Math.random() * 0.3) * (0.5 + alpha * 0.5));
      effect.mesh.material.opacity = alpha * 0.9;
    } else if (effect.type === "healPopup") {
      effect.mesh.position.y += (effect.vy ?? 1.2) * dt;
      effect.mesh.scale.setScalar(0.7 + alpha * 0.3);
      effect.mesh.material.opacity = alpha * 0.9;
    } else if (effect.type === "vialRing") {
      const expand = 1 + (1 - alpha) * 2.0;
      effect.mesh.scale.setScalar(expand);
      effect.mesh.material.opacity = alpha * 0.6;
    } else if (effect.type === "vialFill") {
      effect.mesh.material.opacity = alpha * 0.25;
    } else if (effect.type === "damagePopup") {
      effect.mesh.position.y += dt * 1.4;
      effect.mesh.material.opacity = alpha;
    } else {
      effect.mesh.scale.setScalar(1 + (1 - alpha) * 1.6);
      effect.mesh.material.opacity = alpha;
    }
  }
}

function updatePointerAim(player = getPlayer()) {
  // A finger dragging the ultimate button aims even while the joystick moves the player.
  if (!player || (state.mobileMove.active && !state.ultimateTouchAim)) return;
  const rect = canvas.getBoundingClientRect();
  aimRaycaster.setFromCamera({x:((state.mouse.screenX-rect.left)/Math.max(rect.width,1))*2-1,y:-((state.mouse.screenY-rect.top)/Math.max(rect.height,1))*2+1},camera);
  if (!aimRaycaster.ray.intersectPlane(groundPlane,mouseAimWorld)) return;
  const dx=mouseAimWorld.x-player.mesh.position.x,dz=mouseAimWorld.z-player.mesh.position.z;
  if (Math.hypot(dx,dz)>.3) player.yaw=Math.atan2(dx,dz);
}

function updatePlayerControls(dt) {
  const player = getPlayer();
  if (!player || player.dead || player.blueDash || player.seasonActionLocked) {
    return;
  }

  const keyboardX = (state.keyState.KeyD ? 1 : 0) - (state.keyState.KeyA ? 1 : 0);
  const keyboardZ = (state.keyState.KeyW ? 1 : 0) - (state.keyState.KeyS ? 1 : 0);
  // Input is screen-relative: when the camera looks from the other side, flip it to world directions.
  const screenFlip = playerHomeAtTop() ? -1 : 1;
  const inputX = THREE.MathUtils.clamp(keyboardX + state.mobileMove.x, -1, 1) * screenFlip;
  const inputZ = THREE.MathUtils.clamp(keyboardZ + state.mobileMove.y, -1, 1) * screenFlip;

  tempVec3.set(0, 0, 0);
  if (Math.abs(inputX) > 0.001 || Math.abs(inputZ) > 0.001) {
    const inputLength = Math.hypot(inputX, inputZ) || 1;
    tempVec3.set(inputX / inputLength, 0, -inputZ / inputLength).multiplyScalar(getMoveSpeed(player));
  }

  // 오토에임: 모바일 조이스틱에서만 사거리 내 가장 가까운 적을 자동 추적
  let autoTarget = null;
  if (state.mouseHeld && state.mobileMove.active) {
    const autoAimRange = Math.max(15, getAttackRange(player));
    let autoTargetDist = autoAimRange;
    for (const fighter of state.players) {
      if (fighter.id === player.id || fighter.dead) continue;
      if (areSameTeam(fighter, player)) continue;
      if (!isFighterVisible(player, fighter)) continue;
      const dx = fighter.mesh.position.x - player.mesh.position.x;
      const dz = fighter.mesh.position.z - player.mesh.position.z;
      const dist = Math.hypot(dx, dz);
      if (dist < autoTargetDist) { autoTargetDist = dist; autoTarget = fighter; }
    }
  }

  if (autoTarget && !state.ultimateAiming) {
    // 타겟 발견 → 마우스/조이스틱 무시하고 자동 추적
    const dx = autoTarget.mesh.position.x - player.mesh.position.x;
    const dz = autoTarget.mesh.position.z - player.mesh.position.z;
    const targetYaw = Math.atan2(dx, dz);
    player.yaw = moveAngleToward(player.yaw, targetYaw, dt * 28);
  } else {
    // 타겟 없음 → 일반 조준 (조이스틱 or 마우스)
    const isMobile = state.mobileMove.active && !state.ultimateTouchAim;
    if (isMobile) {
      if (Math.abs(inputX) > 0.001 || Math.abs(inputZ) > 0.001) {
        const desiredYaw = Math.atan2(tempVec3.x, tempVec3.z);
        player.yaw = moveAngleToward(player.yaw, desiredYaw, dt * turnSpeed * 2.4);
      }
    } else {
      // 베타와 동일하게 실제 캔버스 영역을 기준으로 포인터를 월드 좌표로 변환한다.
      const rect = canvas.getBoundingClientRect();
      const ndcX = ((state.mouse.screenX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ndcY = -((state.mouse.screenY - rect.top) / Math.max(rect.height, 1)) * 2 + 1;
      aimRaycaster.setFromCamera({ x: ndcX, y: ndcY }, camera);
      if (aimRaycaster.ray.intersectPlane(groundPlane, mouseAimWorld)) {
        const dx = mouseAimWorld.x - player.mesh.position.x;
        const dz = mouseAimWorld.z - player.mesh.position.z;
        if (Math.hypot(dx, dz) > 0.3) {
          player.yaw = Math.atan2(dx, dz);
        }
      }
    }
  }

  player.mesh.rotation.y = player.yaw;

  moveFighter(player, tempVec3, dt);
}

function chooseBotTarget(bot) {
  if (state.takedownMode && !bot.isBoss) {
    const boss = state.tdBoss;
    let nearPlayer = null;
    let nearPlayerDist = Infinity;
    for (const f of state.players) {
      if (f.id === bot.id || f.dead || f.isBoss) continue;
      const d = Math.hypot(f.mesh.position.x - bot.mesh.position.x, f.mesh.position.z - bot.mesh.position.z);
      if (d < 8 && f.health < f.maxHealth * 0.4 && d < nearPlayerDist) {
        nearPlayerDist = d;
        nearPlayer = f;
      }
    }
    if (nearPlayer && Math.random() < 0.4) return nearPlayer;
    if (boss && !boss.dead) {
      if (boss.bossRage && bot.health < bot.maxHealth * 0.3) {
        const bDist = Math.hypot(boss.mesh.position.x - bot.mesh.position.x, boss.mesh.position.z - bot.mesh.position.z);
        if (bDist < 8) return nearPlayer || null;
      }
      return boss;
    }
    return nearPlayer;
  }

  let best = null;
  let bestScore = Infinity;
  const playerDead = getPlayer()?.dead ?? false;
  const visionRange = playerDead ? 200 : (state.chopWoodMode ? 12 : 50);
  const bushVisionRange = playerDead ? 200 : 9;
  for (const fighter of state.players) {
    if (fighter.id === bot.id || fighter.dead) continue;
    if (areSameTeam(fighter, bot)) continue;
    const dx = fighter.mesh.position.x - bot.mesh.position.x;
    const dz = fighter.mesh.position.z - bot.mesh.position.z;
    const distanceSq = dx * dx + dz * dz;
    if (distanceSq > visionRange * visionRange) continue;
    const greenUltimateConcealed = fighter.characterType === "green"
      && fighter.greenUltimateBush?.expiresAt > state.gameTime
      && state.gameTime >= fighter.revealedUntil;
    if (greenUltimateConcealed) continue;
    if (!isFighterVisible(bot, fighter) && distanceSq > bushVisionRange * bushVisionRange) continue;
    const revealed = state.gameTime < (fighter.revealedUntil ?? 0);
    if (!revealed && isInBush(fighter) && distanceSq > bushStealthRevealRangeSq) continue;

    const healthRatio = fighter.health / fighter.maxHealth;
    const lowHpBonus = healthRatio * 200;
    const bushPenalty = isInBush(fighter) ? 240 : 0;
    const score = distanceSq + lowHpBonus + bushPenalty;

    if (score < bestScore) {
      bestScore = score;
      best = fighter;
    }
  }
  return best;
}

const BOT_DIFF = [
  { speedMult: 0.9, aimMult: 1.3, fleePct: 0.15, reactDelay: 0.3 },
  { speedMult: 0.95, aimMult: 1.05, fleePct: 0.25, reactDelay: 0.1 },
  { speedMult: 1.0, aimMult: 0.9, fleePct: 0.35, reactDelay: 0 },
];

// AI는 목표를 사거리 안에 포착한 즉시 발사하지 않는다.
// 첫 발에는 조준 시간을, 연사 사이에는 재조준 시간을 둬 플레이어가 대응할 틈을 만든다.
function tryBotAttackWithWindup(bot, target) {
  const now = state.gameTime;
  const melee = ["red", "crimson"].includes(bot.characterType);
  const firstAimDelay = melee ? 0.42 : 0.3;
  const followUpAimDelay = melee ? 0.2 : 0.18;

  if ((bot.malfunctionUntil ?? 0) > now) {
    bot.botAimTargetId = null;
    bot.botAimReadyAt = now + firstAimDelay;
    return false;
  }

  if (bot.botAimTargetId !== target.id) {
    bot.botAimTargetId = target.id;
    bot.botAimReadyAt = now + firstAimDelay;
    return false;
  }
  if (now < bot.botAimReadyAt) return false;
  if (!beginAttack(bot)) return false;

  bot.botAimReadyAt = Math.max(bot.nextAttackAt, now) + followUpAimDelay;
  return true;
}

function updateBot(bot, dt, zone) {
  if (SEASON_ENGINE && !state.chopWoodMode && !state.takedownMode) return;
  if (bot.dead || bot.blueDash || bot.isDummy || bot.isBoss || bot.isNetworkPlayer) {
    return;
  }

  const diff = BOT_DIFF[bot.botDifficulty] ?? BOT_DIFF[1];
  const target = chooseBotTarget(bot);
  const botPos = bot.mesh.position;
  const botSpeed = getMoveSpeed(bot) * diff.speedMult;
  tempVec3.set(0, 0, 0);

  const dxZone = botPos.x - state.safeCenter.x;
  const dzZone = botPos.z - state.safeCenter.y;
  const distToZoneCenter = Math.hypot(dxZone, dzZone);
  const outsideZone = !state.chopWoodMode && !state.takedownMode && zone && distToZoneCenter > zone.radius * 0.85;

  if (outsideZone && zone.damage > 0) {
    const toCenter = Math.atan2(-dxZone, -dzZone);
    bot.yaw = toCenter;
    tempVec3.set(Math.sin(toCenter), 0, Math.cos(toCenter)).multiplyScalar(botSpeed);
    if (target) {
      const toTargetX = target.mesh.position.x - botPos.x;
      const toTargetZ = target.mesh.position.z - botPos.z;
      if (Math.hypot(toTargetX, toTargetZ) <= getAttackRange(bot) * 1.05) {
        bot.yaw = Math.atan2(toTargetX, toTargetZ);
        tryBotAttackWithWindup(bot, target);
      }
    }
  } else if (bot.health < bot.maxHealth * diff.fleePct && target) {
    const toTargetX = target.mesh.position.x - botPos.x;
    const toTargetZ = target.mesh.position.z - botPos.z;
    const distance = Math.hypot(toTargetX, toTargetZ);
    const nearBush = findNearestBush(botPos);
    if (nearBush && !isInBush(bot)) {
      const toBushX = nearBush.x - botPos.x;
      const toBushZ = nearBush.z - botPos.z;
      const bushDist = Math.hypot(toBushX, toBushZ);
      if (bushDist < 15) {
        bot.yaw = Math.atan2(toBushX, toBushZ);
        tempVec3.set(Math.sin(bot.yaw), 0, Math.cos(bot.yaw)).multiplyScalar(botSpeed);
      } else {
        const fleeYaw = Math.atan2(-toTargetX, -toTargetZ);
        bot.yaw = fleeYaw;
        tempVec3.set(Math.sin(fleeYaw), 0, Math.cos(fleeYaw)).multiplyScalar(botSpeed * 0.9);
      }
    } else if (isInBush(bot)) {
      tempVec3.set(0, 0, 0);
    } else {
      const fleeYaw = Math.atan2(-toTargetX, -toTargetZ);
      bot.yaw = fleeYaw;
      tempVec3.set(Math.sin(fleeYaw), 0, Math.cos(fleeYaw)).multiplyScalar(botSpeed * 0.9);
    }
    if (distance <= getAttackRange(bot) * 1.05) {
      bot.yaw = Math.atan2(toTargetX, toTargetZ);
      tryBotAttackWithWindup(bot, target);
    }
  } else if (target) {
    const nav = findNavTarget(bot, target.mesh.position.x, target.mesh.position.z);
    const toTargetX = nav.x - botPos.x;
    const toTargetZ = nav.z - botPos.z;
    const distance = Math.hypot(target.mesh.position.x - botPos.x, target.mesh.position.z - botPos.z);
    bot.yaw = Math.atan2(toTargetX, toTargetZ);
    const atkRange = getAttackRange(bot);
    const ct = bot.characterType;
    let idealDist;
    if (ct === "green") idealDist = 1.5;
    else if (ct === "red") idealDist = 3.5;
    else if (ct === "orange") idealDist = 8;
    else if (ct === "blue") idealDist = 14;
    else if (ct === "yellow") idealDist = 9;
    else if (ct === "cyan") idealDist = 6;
    else if (ct === "purple") idealDist = 11;
    else if (ct === "pink") idealDist = 3;
    else if (ct === "crimson") idealDist = 2; // 근접 브루저 — 최대한 붙는다
    else if (ct === "gold") idealDist = 7;
    else idealDist = atkRange * 0.6;

    let purpleIsVialTurn = false;
    if (ct === "purple") {
      purpleIsVialTurn = ((bot.attackIndex || 0) % 2) === 1;
      if (!purpleIsVialTurn) {
        idealDist = 11; // 침 턴: 최대 사거리 유지
      } else if (state.gameTime < bot.nextAttackAt) {
        idealDist = 14; // 침 발사 직후: 독 틱 동안 후퇴
      } else {
        idealDist = 8;  // 약병 준비됨: 접근
      }
    }

    if (ct === "pink" && state.chopWoodMode) {
      // 체력 낮은 아군 근처에서 싸우기
      let lowestAlly = null, lowestHpPct = 0.7;
      for (const f of state.players) {
        if (f.dead || f.id === bot.id || f.team !== bot.team) continue;
        const hpPct = f.health / f.maxHealth;
        if (hpPct < lowestHpPct) { lowestHpPct = hpPct; lowestAlly = f; }
      }
      if (lowestAlly) {
        const allyDist = Math.hypot(lowestAlly.mesh.position.x - botPos.x, lowestAlly.mesh.position.z - botPos.z);
        if (allyDist > CHARACTERS.pink.healCircleRange + 1) {
          const allyNav = findNavTarget(bot, lowestAlly.mesh.position.x, lowestAlly.mesh.position.z);
          bot.yaw = Math.atan2(allyNav.x - botPos.x, allyNav.z - botPos.z);
          tempVec3.set(Math.sin(bot.yaw), 0, Math.cos(bot.yaw)).multiplyScalar(botSpeed);
        } else {
          tempVec3.set(Math.sin(bot.yaw + Math.PI / 2), 0, Math.cos(bot.yaw + Math.PI / 2)).multiplyScalar(botSpeed * 0.3 * bot.botStrafeDir);
        }
      }
    } else if (ct === "blue" && distance < 8) {
      // 적이 반사거리 이내로 접근하면 전속력 후퇴
      const fleeYaw = Math.atan2(-toTargetX, -toTargetZ);
      tempVec3.set(Math.sin(fleeYaw), 0, Math.cos(fleeYaw)).multiplyScalar(botSpeed);
    } else if (ct === "orange" && distance < 8) {
      // 적이 반사거리 이내로 접근하면 전속력 후퇴 (탱커 견제용 거리 유지)
      const fleeYaw = Math.atan2(-toTargetX, -toTargetZ);
      tempVec3.set(Math.sin(fleeYaw), 0, Math.cos(fleeYaw)).multiplyScalar(botSpeed);
    } else if (ct === "cyan" && distance < 8) {
      // 적이 반사거리 이내로 접근하면 전속력 후퇴
      const fleeYaw = Math.atan2(-toTargetX, -toTargetZ);
      tempVec3.set(Math.sin(fleeYaw), 0, Math.cos(fleeYaw)).multiplyScalar(botSpeed);
    } else if (ct === "yellow" && state.gameTime < (bot.yellowKiteUntil || 0)) {
      // 감전 후 키팅: 거리 벌리며 계속 견제
      const fleeYaw = Math.atan2(-toTargetX, -toTargetZ);
      tempVec3.set(Math.sin(fleeYaw), 0, Math.cos(fleeYaw)).multiplyScalar(botSpeed * 0.75);
    } else if (ct === "purple" && !purpleIsVialTurn && distance >= idealDist - 1.5) {
      const sYaw = bot.yaw + Math.PI / 2 * bot.botStrafeDir;
      tempVec3.set(Math.sin(sYaw), 0, Math.cos(sYaw)).multiplyScalar(botSpeed * 0.55);
    } else if (ct === "green" && distance > idealDist + 1.5 && getAttackRange(target) > atkRange) {
      const zigzag = Math.sin(state.gameTime * 4 + bot.id) * 0.8;
      const rushYaw = bot.yaw + zigzag;
      tempVec3.set(Math.sin(rushYaw), 0, Math.cos(rushYaw)).multiplyScalar(botSpeed);
    } else if (distance > idealDist + 1.5) {
      tempVec3.set(Math.sin(bot.yaw), 0, Math.cos(bot.yaw)).multiplyScalar(botSpeed * 0.85);
    } else if (distance < idealDist - 1) {
      const fleeYaw = Math.atan2(-toTargetX, -toTargetZ);
      tempVec3.set(Math.sin(fleeYaw), 0, Math.cos(fleeYaw)).multiplyScalar(botSpeed * 0.6);
    } else {
      tempVec3.set(Math.sin(bot.yaw + Math.PI / 2), 0, Math.cos(bot.yaw + Math.PI / 2))
        .multiplyScalar(botSpeed * 0.3 * bot.botStrafeDir);
    }

    // 오렌지: 매 프레임 상대 위치 기록 (선조준용)
    if (ct === "orange") {
      bot.prevTargetX = target.mesh.position.x;
      bot.prevTargetZ = target.mesh.position.z;
      bot.prevTargetTime = state.gameTime;
    }

    if (distance <= atkRange * diff.aimMult && Math.random() > diff.reactDelay) {
      // 오렌지: 폭탄 비행시간 × 상대 속도로 선조준
      if (ct === "orange") {
        const bombSpd = CHARACTERS.orange.bombSpeed;
        const travelTime = distance / bombSpd;
        const prevX = bot.prevPrevTargetX ?? target.mesh.position.x;
        const prevZ = bot.prevPrevTargetZ ?? target.mesh.position.z;
        const prevT = bot.prevPrevTargetTime ?? state.gameTime;
        const dtPrev = state.gameTime - prevT;
        if (dtPrev > 0.02) {
          const tvx = (bot.prevTargetX - prevX) / dtPrev;
          const tvz = (bot.prevTargetZ - prevZ) / dtPrev;
          const predX = target.mesh.position.x + tvx * travelTime;
          const predZ = target.mesh.position.z + tvz * travelTime;
          bot.yaw = Math.atan2(predX - botPos.x, predZ - botPos.z);
        }
        bot.prevPrevTargetX = bot.prevTargetX;
        bot.prevPrevTargetZ = bot.prevTargetZ;
        bot.prevPrevTargetTime = bot.prevTargetTime;
      }
      if (ct === "yellow") bot.yellowKiteUntil = state.gameTime + 1.5;
      if (ct === "purple" && target.health < target.maxHealth * 0.3) {
        if ((bot.attackIndex || 0) % 2 === 0) bot.attackIndex = (bot.attackIndex || 0) + 1;
      }
      // 크림슨 봇: 근접 교전 중 게이지가 차면 바로 궁극기
      const canUseAttack = (bot.malfunctionUntil ?? 0) <= state.gameTime && (bot.mintFrozenUntil ?? 0) <= state.gameTime;
      if (canUseAttack && ct === "mint") tryUseMintUltimate(bot);
      if (canUseAttack && ct === "blue") tryUseBlueUltimate(bot);
      if (canUseAttack && ct === "yellow") tryUseYellowUltimate(bot);
      if (canUseAttack && ct === "crimson" && (bot.crimsonUltimateCharge ?? 0) >= CHARACTERS.crimson.ultimate.chargeRequired) {
        tryUseCrimsonUltimate(bot);
      }
      if (canUseAttack && ct === "gold" && (bot.goldUltimateCharge ?? 0) >= CHARACTERS.gold.ultimate.chargeRequired && distance < 5) {
        tryUseGoldUltimate(bot);
      }
      tryBotAttackWithWindup(bot, target);
    }
  } else if (state.chopWoodMode) {
    const objective = bot.chopRole === "defender"
      ? state.teams?.[bot.team]?.tree
      : getChopWoodEnemyTree(bot);
    if (objective) {
      const treeDist = Math.hypot(objective.x - botPos.x, objective.z - botPos.z);
      if (treeDist > 2.5) {
        const treeNav = findNavTarget(bot, objective.x, objective.z);
        bot.yaw = Math.atan2(treeNav.x - botPos.x, treeNav.z - botPos.z);
        tempVec3.set(Math.sin(bot.yaw), 0, Math.cos(bot.yaw)).multiplyScalar(botSpeed * 0.75);
      } else {
        tempVec3.set(0, 0, 0);
      }
    }
  } else {
    if (state.gameTime >= bot.botDecisionAt) {
      bot.botDecisionAt = state.gameTime + 1.6 + Math.random() * 2.1;
      const angle = Math.random() * Math.PI * 2;
      const radius = 8 + Math.random() * 16;
      bot.botMoveTarget.set(
        THREE.MathUtils.clamp(botPos.x + Math.cos(angle) * radius, -46, 46),
        0,
        THREE.MathUtils.clamp(botPos.z + Math.sin(angle) * radius, -46, 46),
      );
    }

    const wanderNav = findNavTarget(bot, bot.botMoveTarget.x, bot.botMoveTarget.z);
    tempVec3.set(wanderNav.x - botPos.x, 0, wanderNav.z - botPos.z);
    if (tempVec3.lengthSq() > 1) {
      bot.yaw = Math.atan2(tempVec3.x, tempVec3.z);
      tempVec3.normalize().multiplyScalar(botSpeed * 0.62);
    } else {
      tempVec3.set(0, 0, 0);
    }
  }

  if (zone && !state.chopWoodMode && !state.takedownMode) {
    const distFromCenter = Math.hypot(botPos.x - state.safeCenter.x, botPos.z - state.safeCenter.y);
    if (distFromCenter > zone.radius - 4) {
      const zoneNav = findNavTarget(bot, state.safeCenter.x, state.safeCenter.y);
      const toCenterX = zoneNav.x - botPos.x;
      const toCenterZ = zoneNav.z - botPos.z;
      const len = Math.hypot(toCenterX, toCenterZ) || 1;
      tempVec3.set((toCenterX / len) * botSpeed, 0, (toCenterZ / len) * botSpeed);
      bot.yaw = Math.atan2(tempVec3.x, tempVec3.z);
    }
  }

  const moveSpeed = Math.hypot(tempVec3.x, tempVec3.z);
  if (moveSpeed > 0.0001) {
    const lookahead = bot.radius + 0.35;
    const dirX = tempVec3.x / moveSpeed;
    const dirZ = tempVec3.z / moveSpeed;
    const escapeDir = findWallEscapeDir(bot, dirX, dirZ, lookahead);
    if (escapeDir) {
      tempVec3.set(escapeDir.x * moveSpeed, 0, escapeDir.z * moveSpeed);
      bot.yaw = Math.atan2(escapeDir.x, escapeDir.z);
    }
  }

  bot.mesh.rotation.y = bot.yaw;
  moveFighter(bot, tempVec3, dt);
  if (showdownMapGroup.visible || mpConfig?.mode === "showdown") {
    // 쇼다운 플랫폼 바깥으로 AI가 이탈하면 화면과 전투에서 사라진 것처럼 보인다.
    // 플레이어 주변이 아니라 80×80 경기장 전체 안쪽으로만 제한한다.
    const edge = 38;
    bot.mesh.position.x = THREE.MathUtils.clamp(bot.mesh.position.x, -edge, edge);
    bot.mesh.position.z = THREE.MathUtils.clamp(bot.mesh.position.z, -edge, edge);
    bot.shadow.position.x = bot.mesh.position.x;
    bot.shadow.position.z = bot.mesh.position.z;
  }
}

function updateBossAnimation(boss, dt) {
  const parts = boss.mesh.userData;
  if (!parts.leftArm || !parts.rightArm) return;
  const t = Math.max(0, state.gameTime - (boss.bossAnimStartedAt || 0));
  const dx = boss.mesh.position.x - (boss.bossAnimLastX ?? boss.mesh.position.x);
  const dz = boss.mesh.position.z - (boss.bossAnimLastZ ?? boss.mesh.position.z);
  const speed = Math.hypot(dx, dz) / Math.max(dt, 0.001);
  boss.bossAnimLastX = boss.mesh.position.x;
  boss.bossAnimLastZ = boss.mesh.position.z;

  const cycle = state.gameTime * (boss.bossRage ? 11 : 7);
  const walk = Math.min(1, speed / 5);
  let leftArmX = Math.sin(cycle) * 0.45 * walk - 0.25;
  let rightArmX = -Math.sin(cycle) * 0.45 * walk - 0.25;
  let leftArmZ = -0.12;
  let rightArmZ = 0.12;
  let leftLegX = -Math.sin(cycle) * 0.55 * walk;
  let rightLegX = Math.sin(cycle) * 0.55 * walk;
  let bodyX = 0;
  let bodyZ = Math.sin(cycle * 0.5) * 0.025 * walk;
  let headX = 0;
  let bodyScaleY = 1;

  if (boss.bossAnim === "slam") {
    if (t < 0.34) {
      const p = t / 0.34;
      leftArmX = rightArmX = -0.25 - p * 2.45;
      leftArmZ = -0.35 * p;
      rightArmZ = 0.35 * p;
      bodyX = -0.18 * p;
      headX = 0.15 * p;
    } else if (t < 0.52) {
      const p = (t - 0.34) / 0.18;
      leftArmX = rightArmX = -2.7 + p * 3.75;
      bodyX = -0.18 + p * 0.62;
      bodyScaleY = 1 - p * 0.16;
      leftLegX = rightLegX = -0.35 * p;
    } else {
      const p = Math.min(1, (t - 0.52) / 0.68);
      leftArmX = rightArmX = 1.05 * (1 - p) - 0.25 * p;
      bodyX = 0.44 * (1 - p);
      bodyScaleY = 0.84 + p * 0.16;
    }
    if (t > 1.2) boss.bossAnim = "idle";
  } else if (boss.bossAnim === "wave") {
    const p = Math.min(1, t / 0.18);
    const recover = t > 0.38 ? Math.min(1, (t - 0.38) / 0.42) : 0;
    const pose = p * (1 - recover);
    leftArmX = rightArmX = -1.55 * pose - 0.25 * (1 - pose);
    leftArmZ = -0.45 * pose;
    rightArmZ = 0.45 * pose;
    bodyX = -0.22 * pose;
    headX = 0.12 * pose;
    if (t > 0.8) boss.bossAnim = "idle";
  } else if (boss.bossAnim === "charge") {
    bodyX = -0.42;
    headX = 0.3;
    leftArmX = 0.85 + Math.sin(cycle * 1.5) * 0.18;
    rightArmX = 0.85 - Math.sin(cycle * 1.5) * 0.18;
    leftLegX = -Math.sin(cycle * 1.5) * 0.85;
    rightLegX = Math.sin(cycle * 1.5) * 0.85;
  } else if (boss.bossAnim === "chargeHit") {
    const p = Math.min(1, t / 0.18);
    const recover = t > 0.3 ? Math.min(1, (t - 0.3) / 0.5) : 0;
    const pose = p * (1 - recover);
    bodyX = 0.5 * pose;
    headX = -0.35 * pose;
    leftArmX = rightArmX = -1.0 * pose;
    leftArmZ = -0.5 * pose;
    rightArmZ = 0.5 * pose;
    bodyScaleY = 1 - 0.18 * pose;
    if (t > 0.8) boss.bossAnim = "idle";
  }

  parts.leftArm.rotation.set(leftArmX, 0, leftArmZ);
  parts.rightArm.rotation.set(rightArmX, 0, rightArmZ);
  parts.leftForeArm.rotation.x = boss.bossAnim === "slam" ? -0.45 : 0;
  parts.rightForeArm.rotation.x = boss.bossAnim === "slam" ? -0.45 : 0;
  parts.leftLeg.rotation.x = leftLegX;
  parts.rightLeg.rotation.x = rightLegX;
  parts.leftShin.rotation.x = Math.max(0, leftLegX * 0.45);
  parts.rightShin.rotation.x = Math.max(0, rightLegX * 0.45);
  parts.body.rotation.set(bodyX, 0, bodyZ);
  parts.body.scale.y = bodyScaleY;
  parts.head.rotation.x = headX;
  if (boss.healthBar) {
    const fill = boss.healthBar.userData.fill;
    const ratio = THREE.MathUtils.clamp(boss.health / boss.maxHealth, 0, 1);
    fill.scale.x = ratio;
    fill.position.x = (-1.31 * (1 - ratio)) * 0.5;
    updateHealthNumberLabel(boss.healthBar.userData.label, boss.health, boss.maxHealth);
    // 체력바는 fighter.mesh의 자식이므로 카메라 회전을 그대로 대입하면
    // 캐릭터 방향 회전이 한 번 더 누적된다. 부모의 월드 회전을 역산한다.
    const bossParentWorldQuaternion = boss.healthBar.userData.parentWorldQuaternion ??= new THREE.Quaternion();
    boss.mesh.getWorldQuaternion(bossParentWorldQuaternion);
    boss.healthBar.quaternion.copy(bossParentWorldQuaternion).invert().multiply(camera.quaternion);
  }
}

function updateGaleKnockback(dt) {
  for (const fighter of state.players) {
    if (fighter.dead || fighter.galeKnockbackRemaining <= 0) continue;
    const step = Math.min(fighter.galeKnockbackRemaining, fighter.galeKnockbackSpeed * dt);
    const beforeX = fighter.mesh.position.x;
    const beforeZ = fighter.mesh.position.z;
    tempVec3.set(
      fighter.galeKnockbackX * fighter.galeKnockbackSpeed,
      0,
      fighter.galeKnockbackZ * fighter.galeKnockbackSpeed,
    );
    moveFighter(fighter, tempVec3, step / Math.max(fighter.galeKnockbackSpeed, 0.001));
    const moved = Math.hypot(fighter.mesh.position.x - beforeX, fighter.mesh.position.z - beforeZ);
    fighter.galeKnockbackRemaining -= step;
    // 벽에 막혔는데 남은 넉백을 계속 적용하면 모서리를 타고 넘어갈 수 있다.
    if (moved < step * 0.5) fighter.galeKnockbackRemaining = 0;
  }
}

function updateFighterAnimation(fighter, dt) {
  if (fighter.isBoss) {
    updateBossAnimation(fighter, dt);
    return;
  }
  if (fighter.dead) {
    return;
  }

  const pulse = (time, start, peak, end) => {
    if (time <= start || time >= end) {
      return 0;
    }
    if (time <= peak) {
      return (time - start) / Math.max(peak - start, 0.0001);
    }
    return 1 - (time - peak) / Math.max(end - peak, 0.0001);
  };

  const body = fighter.mesh.userData;
  (CURRENT_SEASON === "beta8" ? restoreBetaAttackPose : restoreRigAttackPose)(body.rigAttackPose);
  body.rigAttackPose = [];
  const _mdx = fighter.mesh.position.x - (fighter.lastX ?? fighter.mesh.position.x);
  const _mdz = fighter.mesh.position.z - (fighter.lastZ ?? fighter.mesh.position.z);
  const speed = Math.hypot(_mdx, _mdz) / Math.max(dt, 0.001);
  if (body.isGlbModel && _mdx * _mdx + _mdz * _mdz > 1e-6) {
    body.pinkMoveYaw = Math.atan2(_mdx, _mdz);
  }
  fighter.lastX = fighter.mesh.position.x;
  fighter.lastZ = fighter.mesh.position.z;

  const charType = fighter.characterType;
  const walkStyle = CHARACTERS[charType]?.walk ?? CHARACTERS.red.walk;
  const walkCycle = state.gameTime * walkStyle.cycleSpeed + fighter.id;
  const swing = Math.min(1, speed / 8);
  let leftLeg = Math.sin(walkCycle) * walkStyle.legAmp * swing;
  let rightLeg = -Math.sin(walkCycle) * walkStyle.legAmp * swing;
  let leftArmX = -Math.sin(walkCycle) * walkStyle.armAmp * swing;
  let rightArmX = Math.sin(walkCycle) * walkStyle.armAmp * swing;
  let leftArmZ = -walkStyle.armRestZ;
  let rightArmZ = walkStyle.armRestZ;
  let bodyZ = Math.sin(walkCycle * 0.5) * 0.03;
  let bodyY = 0;
  let headX = 0;
  let headY = 0;
  let leftElbowX = 0;
  let rightElbowX = 0;

  if (charType === "red") {
    leftArmX += -0.7 + Math.sin(state.gameTime * 2.5) * 0.04;
    rightArmX += -0.7 + Math.sin(state.gameTime * 2.5 + 1) * 0.04;
    leftArmZ = -0.05;
    rightArmZ = 0.05;
    leftElbowX = -1.0 + Math.sin(state.gameTime * 2.5) * 0.05;
    rightElbowX = -1.0 + Math.sin(state.gameTime * 2.5 + 1) * 0.05;
    bodyZ += Math.sin(walkCycle) * 0.02 * swing;
    headX += -0.06;
  } else if (charType === "pink") {
    leftArmX = -0.55;
    leftArmZ = -0.20;
    leftElbowX = -0.7;
    rightArmX = -0.25 + Math.sin(state.gameTime * 2.5) * 0.04;
    rightArmZ = 0.10;
    rightElbowX = -0.8 + Math.sin(state.gameTime * 3) * 0.1;
    headX = -0.05;
  } else if (charType === "green") {
    rightArmX = -1.05 + Math.sin(state.gameTime * 1.5) * 0.04; rightArmZ = 0.22;
    rightElbowX = 0.25;
    leftArmX += -0.15; leftArmZ = -0.08; headX = -0.05;
  } else if (charType === "blue") {
    leftArmX = -0.80; leftArmZ = 0.32;
    rightArmX = -0.80; rightArmZ = -0.32;
    leftElbowX = -0.55; rightElbowX = -0.55;
    headX = -0.10 + Math.sin(state.gameTime * 0.7) * 0.02;
  } else if (charType === "orange") {
    rightArmX = -0.15 + Math.sin(state.gameTime * 1.2) * 0.02; rightArmZ = 0.50;
    rightElbowX = 0.85; leftArmX += -0.10; headX = -0.04;
  } else if (charType === "yellow") {
    leftArmX = -1.10; leftArmZ = -0.10;
    rightArmX = -0.95; rightArmZ = 0.10;
    leftElbowX = -0.22; rightElbowX = -0.30; headX = -0.18;
  } else if (charType === "cyan") {
    rightArmX = -0.65 + Math.sin(state.gameTime * 0.9) * 0.03; rightArmZ = 0.12;
    rightElbowX = -0.10; leftArmX += -0.15; leftArmZ = -0.08; headX = -0.06;
  } else if (charType === "purple") {
    rightArmX = -0.90; rightArmZ = 0.18;
    rightElbowX = -0.75; leftArmX += -0.20; headX = -0.04;
  }

  if (fighter.attackAnimTime >= 0) {
    fighter.attackAnimTime += dt;
    const t = fighter.attackAnimTime;

    if (charType === "green") {
      // 부메랑 던지기: 팔을 뒤로 젖혔다가 앞으로 내던짐
      const windup = pulse(t, 0, 0.1, 0.2);
      const release = pulse(t, 0.2, 0.28, 0.5);
      rightArmX += windup * 0.9 - release * 1.6;
      rightArmZ += -windup * 0.4 - release * 0.2;
      leftArmX += -windup * 0.15 + release * 0.25;
      bodyY += windup * 0.12 - release * 0.28;
      bodyZ += -windup * 0.04 + release * 0.06;
      headY += windup * 0.06 - release * 0.14;
      rightLeg += -windup * 0.08 + release * 0.15;
    } else if (charType === "blue") {
      // 사격: 양팔로 조준 후 발사 반동
      const raise = Math.min(1, t / 0.06) * (t > 0.5 ? Math.max(0, 1 - (t - 0.5) / 0.1) : 1);
      const recoil = pulse(t, 0.06, 0.1, 0.25);
      rightArmX += -raise * 1.3 + recoil * 0.3;
      leftArmX += -raise * 1.1 + recoil * 0.2;
      bodyZ += -recoil * 0.05;
      headX += recoil * 0.04;
    } else if (charType === "pink") {
      const slam = pulse(t, 0.02, 0.12, 0.25);
      const recover = pulse(t, 0.25, 0.4, 0.55);
      leftArmX += -slam * 1.2 + recover * 0.3;
      rightArmX += -slam * 1.2 + recover * 0.3;
      leftArmZ += slam * 0.4;
      rightArmZ += -slam * 0.4;
      bodyZ += slam * 0.06 - recover * 0.02;
      bodyY += -slam * 0.08;
    } else if (charType === "purple") {
      const raise = Math.min(1, t / 0.08) * (t > 0.5 ? Math.max(0, 1 - (t - 0.5) / 0.1) : 1);
      const recoil = pulse(t, 0.08, 0.14, 0.3);
      rightArmX += -raise * 1.2 + recoil * 0.4;
      leftArmX += -raise * 0.6 + recoil * 0.15;
      bodyZ += -recoil * 0.04;
      headX += recoil * 0.03;
    } else if (charType === "orange" || charType === "cyan" || charType === "yellow") {
      const windup = pulse(t, 0.00, 0.10, 0.18);
      const throwRelease = pulse(t, 0.18, 0.24, 0.32);
      const recover = pulse(t, 0.32, 0.50, 0.60);
      rightArmX += -windup * 1.2 + throwRelease * 1.8 - recover * 0.4;
      rightArmZ += -windup * 0.5;
      leftArmX += windup * 0.2 - throwRelease * 0.3;
      bodyY += windup * 0.1 - throwRelease * 0.15;
      bodyZ += -windup * 0.08 + throwRelease * 0.1;
      headY += windup * 0.05;
      leftLeg += -windup * 0.05 + recover * 0.08;
      rightLeg += windup * 0.05 - recover * 0.08;
    } else if (charType === "red") {
      // Red 더블 펀치 — 몸 전체로 치는 강펀치
      const punchOne = pulse(t, 0.02, 0.10, 0.18);
      const punchTwo = pulse(t, 0.20, 0.30, 0.40);
      const recover = pulse(t, 0.40, 0.50, 0.6);
      rightArmX += -fighter.attackSwing * 0.5 - punchOne * 1.8 + recover * 0.3;
      leftArmX += -fighter.attackSwing * 0.3 - punchTwo * 1.7 + recover * 0.25;
      rightArmZ += -punchOne * 0.25;
      leftArmZ += punchTwo * 0.25;
      rightElbowX += punchOne * 0.5 - recover * 0.3;
      leftElbowX += punchTwo * 0.5 - recover * 0.3;
      leftLeg += -punchOne * 0.15 + punchTwo * 0.25;
      rightLeg += punchOne * 0.25 - punchTwo * 0.15;
      bodyY += -punchOne * 0.30 + punchTwo * 0.30;
      bodyZ += punchOne * 0.08 - punchTwo * 0.07;
      headY += -punchOne * 0.18 + punchTwo * 0.18;
      headX += punchOne * 0.06 + punchTwo * 0.04;
    } else if (charType === "crimson") {
      // 크림슨 3연속 펀치 — 0.12초 간격으로 좌·우·좌 난타
      const punchOne = pulse(t, 0.00, 0.06, 0.12);
      const punchTwo = pulse(t, 0.12, 0.18, 0.24);
      const punchThree = pulse(t, 0.24, 0.31, 0.40);
      const recover = pulse(t, 0.40, 0.50, 0.62);
      rightArmX += -fighter.attackSwing * 0.45 - (punchOne + punchThree) * 1.7 + recover * 0.3;
      leftArmX += -fighter.attackSwing * 0.35 - punchTwo * 1.7 + recover * 0.25;
      rightArmZ += -(punchOne + punchThree) * 0.22;
      leftArmZ += punchTwo * 0.22;
      rightElbowX += (punchOne + punchThree) * 0.45 - recover * 0.25;
      leftElbowX += punchTwo * 0.45 - recover * 0.25;
      leftLeg += -punchOne * 0.12 + punchTwo * 0.2 - punchThree * 0.12;
      rightLeg += punchOne * 0.2 - punchTwo * 0.12 + punchThree * 0.2;
      bodyY += -(punchOne + punchThree) * 0.22 + punchTwo * 0.24;
      bodyZ += (punchOne + punchThree) * 0.07 - punchTwo * 0.06;
      headY += -(punchOne + punchThree) * 0.14 + punchTwo * 0.14;
      headX += (punchOne + punchTwo + punchThree) * 0.04;
    } else {
      // 기본 더블 펀치 콤보
      const punchOne = pulse(t, 0.02, 0.11, 0.2);
      const punchTwo = pulse(t, 0.2, 0.31, 0.43);
      const recover = pulse(t, 0.43, 0.5, 0.6);
      leftLeg += -punchOne * 0.08 + punchTwo * 0.18;
      rightLeg += punchOne * 0.18 - punchTwo * 0.08;
      leftArmX += -fighter.attackSwing * 0.32 - punchTwo * 1.25 + recover * 0.18;
      rightArmX += -fighter.attackSwing * 0.42 - punchOne * 1.35 + recover * 0.2;
      leftArmZ += punchTwo * 0.18;
      rightArmZ += -punchOne * 0.18;
      bodyZ += punchOne * 0.06 - punchTwo * 0.05;
      bodyY += -punchOne * 0.22 + punchTwo * 0.22;
      headY += -punchOne * 0.12 + punchTwo * 0.12;
      headX += punchOne * 0.03 + punchTwo * 0.03;
    }

    if (t > seasonAttackMotionDuration(fighter)) {
      fighter.attackAnimTime = -1;
    }
  }

  if (body.isGlbModel) {
    // 시안 계열 리그가 비동기로 준비되는 동안에는 빈 임시 그룹만 존재한다.
    // 이 그룹에는 mixer/action이 없으므로 GLB 애니메이션 분기로 진입하지 않는다.
    if (body.awaitingRigModel) return;

    if (body.isBlueGlb) {
      if (body.blueWalkAction) {
        const moving = speed > 0.5;
        body.blueWalkAction.paused = !moving;
        body.blueWalkAction.timeScale = THREE.MathUtils.clamp(speed / 5, 0.65, 1.5);
        body.blueMixer.update(dt);
      } else {
      const moving = speed > 0.5;
      if (moving) body.blueWalkTime += dt * THREE.MathUtils.clamp(speed / 5, 0.65, 1.5) * 7;
      const phase = moving ? Math.sin(body.blueWalkTime) : 0;
      const liftLeft = moving ? Math.max(0, -phase) : 0;
      const liftRight = moving ? Math.max(0, phase) : 0;
      const poseBone = (name, x = 0, z = 0) => {
        const bone = body.blueBones?.[name];
        const bind = body.blueBindQuaternions?.[name];
        if (!bone || !bind) return;
        bone.quaternion.copy(bind);
        if (z) bone.rotateZ(z);
        if (x) bone.rotateX(x);
      };
      poseBone('CC_Base_L_Thigh', phase * 0.48);
      poseBone('CC_Base_R_Thigh', -phase * 0.48);
      poseBone('CC_Base_L_Calf', liftLeft * 0.55);
      poseBone('CC_Base_R_Calf', liftRight * 0.55);
      poseBone('CC_Base_L_Upperarm', -phase * 0.38, -1.05);
      poseBone('CC_Base_R_Upperarm', phase * 0.38, 1.05);
      poseBone('CC_Base_L_Forearm', 0, -0.25);
      poseBone('CC_Base_R_Forearm', 0, 0.25);
      poseBone('CC_Base_Spine01', 0, moving ? phase * 0.025 : 0);
      }
    } else if (body.isCyanGlb) {
      if (body.cyanWalkAction) {
        const moving = speed > 0.5;
        body.cyanWalkAction.paused = !moving;
        body.cyanWalkAction.timeScale = THREE.MathUtils.clamp(speed / 5, 0.65, 1.5);
        body.cyanMixer.update(dt);
      }
    } else {
    const moving = speed >= (fighter.characterType === "ivory" ? 0.1 : 0.5);
    const { pinkMixers: mx, pinkActions: ac, pinkShowScene: show } = body;
    // 핑크식 3단계 걷기 세트가 아닌 GLB가 이 분기에 들어와도 게임 루프를
    // 중단하지 않는다. 해당 모델의 전용 갱신기가 준비될 때까지 정지 포즈를 유지한다.
    if (!mx || !ac || typeof show !== "function") return;
    let state = body.pinkWalkState;

    if (state === 'idle' && moving) {
      // idle → start → loop
      if (ac.start) {
        show('start'); ac.start.reset().play();
        state = 'starting';
        mx.start.addEventListener('finished', function onDone() {
          mx.start.removeEventListener('finished', onDone);
          show('loop'); ac.loop.paused = false;
          body.pinkWalkState = 'looping';
        });
      } else {
        show('loop'); ac.loop.paused = false; state = 'looping';
      }
    } else if (state === 'looping' && !moving) {
      // loop → end → idle
      if (ac.end) {
        show('end'); ac.end.reset().play();
        ac.loop.paused = true;
        state = 'stopping';
        mx.end.addEventListener('finished', function onDone() {
          mx.end.removeEventListener('finished', onDone);
          show('loop'); ac.loop.paused = true;
          body.pinkWalkState = 'idle';
        });
      } else {
        ac.loop.paused = true; state = 'idle';
      }
    } else if (state === 'stopping' && moving) {
      // 멈추는 도중 다시 움직이면 loop로 복귀
      mx.end.removeEventListener('finished', () => {});
      show('loop'); ac.loop.paused = false; state = 'looping';
    }

    body.pinkWalkState = state;
    if (mx.start) mx.start.update(dt);
    if (mx.loop)  mx.loop.update(dt);
    if (mx.end)   mx.end.update(dt);
    // root motion 리셋: 게임이 직접 이동 처리하므로 x/z 오프셋 제거
    for (const node of Object.values(body.pinkRootMotionNodes ?? {})) {
      node.position.x = 0;
      node.position.z = 0;
    }
    // 이동 방향으로 모델 회전 (group.rotation.y = fighter.yaw 기준 상대 오프셋)
    if (body.pinkMoveYaw != null) {
      let targetOffset = body.pinkMoveYaw - fighter.yaw;
      let curOffset = body.pinkFacingOffset ?? targetOffset;
      // 최단경로 각도 차이
      let diff = ((targetOffset - curOffset + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
      body.pinkFacingOffset = curOffset + diff * Math.min(1, dt * 12);
    }
    // 민트 FBX는 바깥 fighter.mesh가 이미 회전한다. 내부 장면까지 Y축으로
    // 회전시키면 방향이 두 번 적용되므로 민트만 로컬 회전을 고정한다.
    const faceOff = body.isMintFbx ? 0 : (body.pinkFacingOffset ?? 0);
    for (const sc of Object.values(body.pinkScenes ?? {})) {
      if (sc) {
        if (body.isMintFbx) sc.rotation.x = 0;
        sc.rotation.y = faceOff;
        if (body.isMintFbx) sc.rotation.z = 0;
      }
    }
    }
    const attackModel = Object.values(body.pinkScenes ?? {}).find(model => model?.visible) ?? fighter.mesh;
    body.rigAttackPose = CURRENT_SEASON === "beta8"
      ? applyBetaAttackPose(attackModel, seasonAttackMotionId(fighter), fighter.attackAnimTime)
      : applyRigAttackPose(attackModel, fighter.characterType, fighter.attackAnimTime);
    updateHeadAttachedSkin(fighter.mesh);
  } else {
    body.leftArm.rotation.x = leftArmX;
    body.rightArm.rotation.x = rightArmX;
    body.leftArm.rotation.z = leftArmZ;
    body.rightArm.rotation.z = rightArmZ;
    body.leftForeArm.rotation.x = leftElbowX;
    body.rightForeArm.rotation.x = rightElbowX;
    body.leftLeg.rotation.x = leftLeg;
    body.rightLeg.rotation.x = rightLeg;
    body.leftShin.rotation.x = Math.max(0, leftLeg * 0.5);
    body.rightShin.rotation.x = Math.max(0, rightLeg * 0.5);
    body.leftShoulder.rotation.x = leftArmX * 0.35;
    body.leftShoulder.rotation.z = (leftArmZ + Math.PI * 0.1) * 0.3;
    body.rightShoulder.rotation.x = rightArmX * 0.35;
    body.rightShoulder.rotation.z = (rightArmZ - Math.PI * 0.1) * 0.3;
    body.leftThigh.rotation.x = leftLeg * 0.45;
    body.rightThigh.rotation.x = rightLeg * 0.45;
    body.body.rotation.z = bodyZ;
    body.body.rotation.y = bodyY;
    body.head.rotation.y = headY;
    body.head.rotation.x = headX;
  }

  fighter.attackSwing = Math.max(0, fighter.attackSwing - dt * 5);
  fighter.spread = Math.max(0, fighter.spread - dt * 0.13);
  fighter.recoilKick = Math.max(0, fighter.recoilKick - dt * 3.4);
  fighter.pitchKick = Math.max(0, fighter.pitchKick - dt * 4.2);

  const setEmissive = (color, intensity) => {
    for (const material of fighter.bodyMaterials) {
      if (!material.emissive) continue;
      material.emissive.copy(color);
      material.emissiveIntensity = intensity;
    }
  };
  if (fighter.flashTimer > 0) {
    fighter.flashTimer -= dt;
    setEmissive(FLASH_EMISSIVE, fighter.flashTimer > 0 ? 0.75 : 0);
  } else if (fighter.shockUntil && state.gameTime < fighter.shockUntil) {
    const pulse = Math.sin(state.gameTime * 12) * 0.15 + 0.3;
    setEmissive(SHOCK_EMISSIVE, pulse);
    if (!fighter.nextShockVfx || state.gameTime >= fighter.nextShockVfx) {
      fighter.nextShockVfx = state.gameTime + 0.5;
      const fx = fighter.mesh.position.x;
      const fz = fighter.mesh.position.z;
      for (let ci = 0; ci < 4; ci++) {
        const crystal = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.5, 0),
          new THREE.MeshBasicMaterial({ color: 0x88ddff, transparent: true, opacity: 0.8, depthWrite: false }),
        );
        const baseAngle = (ci / 4) * Math.PI * 2;
        crystal.position.set(fx + Math.cos(baseAngle) * 1.5, 1.2, fz + Math.sin(baseAngle) * 1.5);
        scene.add(crystal);
        state.effects.push({ mesh: crystal, life: 0.5, maxLife: 0.5, type: "iceCrystal", cx: fx, cz: fz, angle: baseAngle, radius: 1.5 });
      }
      const frost = new THREE.Mesh(
        new THREE.RingGeometry(1.4, 1.65, 6),
        new THREE.MeshBasicMaterial({ color: 0xaaeeff, transparent: true, opacity: 0.4, side: THREE.DoubleSide, depthWrite: false }),
      );
      frost.rotation.x = -Math.PI / 2;
      frost.position.set(fx, 0.1, fz);
      scene.add(frost);
      state.effects.push({ mesh: frost, life: 0.5, maxLife: 0.5, type: "frostRing" });
    }
  } else if (fighter.poisonUntil && state.gameTime < fighter.poisonUntil) {
    const pulse = Math.sin(state.gameTime * 8) * 0.15 + 0.25;
    setEmissive(POISON_EMISSIVE, pulse);
  } else {
    setEmissive(NO_EMISSIVE, 0);
  }

  const fill = fighter.healthBar.userData.fill;
  const healthRatio = fighter.health / fighter.maxHealth;
  fill.scale.x = THREE.MathUtils.clamp(healthRatio, 0, 1);
  fill.position.x = (-1.31 * (1 - fill.scale.x)) * 0.5;
  updateHealthNumberLabel(fighter.healthBar.userData.label, fighter.health, fighter.maxHealth);
  // 캐릭터가 회전해도 체력바는 항상 카메라를 향하게 한다.
  const parentWorldQuaternion = fighter.healthBar.userData.parentWorldQuaternion ??= new THREE.Quaternion();
  fighter.mesh.getWorldQuaternion(parentWorldQuaternion);
  fighter.healthBar.quaternion.copy(parentWorldQuaternion).invert().multiply(camera.quaternion);
}

function updateAmmoRegen(dt) {
  if (SEASON_ENGINE) return;
  for (const fighter of state.players) {
    if (fighter.dead) {
      continue;
    }
    if (fighter.ammo >= fighter.maxAmmo) {
      fighter.reloadTimer = 0;
      continue;
    }
    if (state.gameTime < fighter.nextAttackAt) {
      continue;
    }
    fighter.reloadTimer += dt;
    const interval = getReloadInterval(fighter);
    while (fighter.reloadTimer >= interval && fighter.ammo < fighter.maxAmmo) {
      fighter.reloadTimer -= interval;
      fighter.ammo += 1;
      if (fighter.isPlayer && fighter.ammo >= fighter.maxAmmo) {
        audio.play("reload");
      }
    }
  }
}

function updateZoneDamage(dt, zone) {
  if (state.trainingMode || state.chopWoodMode || state.takedownMode || !zone) return;
  state.playerOutsideZone = false;
  for (const fighter of state.players) {
    if (fighter.dead || zone.damage <= 0) {
      continue;
    }

    const dx = fighter.mesh.position.x - state.safeCenter.x;
    const dz = fighter.mesh.position.z - state.safeCenter.y;
    const distance = Math.hypot(dx, dz);
    if (distance > zone.radius) {
      applyDamage(fighter, zone.damage * dt);
      if (fighter.isPlayer) {
        state.playerOutsideZone = true;
        warning.classList.remove("hidden");
        if (state.gameTime > state.feedback.warningPulseUntil) {
          audio.play("warning");
          state.feedback.warningPulseUntil = state.gameTime + 1.25;
        }
      }
    }
  }
}

// Team modes: the fixed camera always shows the local player's home base at the bottom of the screen.
// Soccer (blue) and Chop Wood (team a) bases sit at -z, Knockout/Gem Grab team b starts at -z,
// so for those players the camera looks from the other side and screen-relative input flips with it.
function playerHomeAtTop() {
  const team = getPlayer()?.team;
  if (state.soccerMode) return team === "blue";
  if (state.chopWoodMode) return team === "a";
  if (state.knockoutMode || state.gemGrabMode) return team === "b";
  return false;
}

function updateCamera(dt) {
  const player = getPlayer();
  if (!player) {
    return;
  }

  const hasFinitePosition = (fighter) => fighter?.mesh
    && Number.isFinite(fighter.mesh.position.x)
    && Number.isFinite(fighter.mesh.position.y)
    && Number.isFinite(fighter.mesh.position.z);
  const spectatorTarget = player.dead
    ? state.players.find((fighter) => !fighter.dead && hasFinitePosition(fighter))
      || (hasFinitePosition(player) ? player : null)
    : (hasFinitePosition(player) ? player : null);

  // 충돌·관전 대상 전환 중 잘못된 좌표가 한 번 들어오면 카메라에 붙은
  // AudioListener가 매 프레임 non-finite AudioParam 오류를 발생시킨다.
  // 유효한 대상을 찾지 못하면 안전한 월드 중앙으로 즉시 복구한다.
  if (spectatorTarget) {
    cameraTarget.copy(spectatorTarget.mesh.position);
    cameraTarget.y = 0.8;
  } else {
    cameraTarget.set(0, 0.8, 0);
  }

  const viewSide = playerHomeAtTop() ? -1 : 1;
  camera.up.set(0, 0, -viewSide);
  const followRate = 1 - Math.exp(-dt * 10);
  if (!cameraLookInitialized || state.gameTime <= dt * 1.5) {
    cameraLookTarget.copy(cameraTarget);
    cameraLookInitialized = true;
  } else {
    cameraLookTarget.lerp(cameraTarget, followRate);
  }

  // 하나의 보간된 시선 중심점을 기준으로 카메라 위치도 함께 계산한다.
  // 위치와 시선을 따로 보간하지 않으므로 캐릭터는 중앙에 남고 각도도 흔들리지 않는다.
  if (state.victoryCelebrating) {
    cameraLookTarget.y = 1.5;
    camera.position.set(cameraLookTarget.x, cameraLookTarget.y + 6.8, cameraLookTarget.z + 1.3 * viewSide);
  } else {
    camera.position.set(
      cameraLookTarget.x,
      cameraLookTarget.y + CAMERA_HEIGHT,
      cameraLookTarget.z + CAMERA_DEPTH_OFFSET * viewSide,
    );
  }
  camera.lookAt(cameraLookTarget);
}

function updateAttackAimIndicator() {
  season7AttackAim.visible=false;
  supplementalAttackAim.hide();
  seasonUltimateAim.hide();
  const player = getPlayer();
  if (!state.running || !player || player.dead) state.ultimateAiming = false;
  if (state.mintUltimateAim) state.mintUltimateAim.visible = false;
  if (player && !player.dead && state.running && state.ultimateAiming) {
    const position = {x:player.mesh.position.x,y:showdownMapGroup.visible ? .16 : trainingMapGroup.visible ? .08 : 0,z:player.mesh.position.z};
    const guide = ultimateGuide(player.characterType, CHARACTERS[player.characterType], { distance: Math.hypot(mouseAimWorld.x-position.x, mouseAimWorld.z-position.z), yaw: player.yaw });
    // Purple's takeoff and landing bursts also scatter thorns; outline their reach around both burst rings.
    const purpleUltimate = player.characterType === "purple" ? CHARACTERS.purple.ultimate : null;
    // Forward-fan thorns (projectileSpread) fly to the wall, so no reach ring is drawn for them.
    if (purpleUltimate?.projectileCount && !purpleUltimate.projectileSpread) guide.push(...guide.filter((part) => part.type === "ring").map((part) => ({ ...part, radius: purpleUltimate.projectileRange ?? part.radius })));
    seasonUltimateAim.show(guide, position, player.yaw);
  }
  const charType = player?.characterType;

  if (!player || player.dead || !state.running || (!state.mouseHeld && !state.manualAimActive)) {
    attackAimIndicator.visible = false;
    greenAimIndicator.visible = false;
    blueAimIndicator.visible = false;
    orangeAimIndicator.visible = false;
    yellowAimIndicator.visible = false;
    cyanAimIndicator.visible = false;
    purpleAimIndicator.visible = false;
    pinkAimIndicator.visible = false;
    crimsonAimIndicator.visible = false;
    ivoryAimIndicator.visible = false;
    chartreuseAimIndicator.visible = false;
    return;
  }

  const pos = player.mesh.position;
  const yaw = player.yaw;
  const unavailable = player.ammo <= 0;
  // 쇼다운 타일의 윗면은 Y=0.12이므로 바닥 조준 표시를 그보다 높게 둔다.
  const aimGroundY = showdownMapGroup.visible ? 0.16 : trainingMapGroup.visible ? 0.08 : 0;

  attackAimIndicator.visible = false;
  greenAimIndicator.visible = false;
  blueAimIndicator.visible = false;
  orangeAimIndicator.visible = false;
  yellowAimIndicator.visible = false;
  cyanAimIndicator.visible = false;
  purpleAimIndicator.visible = false;
  pinkAimIndicator.visible = false;
  crimsonAimIndicator.visible = false;
  ivoryAimIndicator.visible = false;
  chartreuseAimIndicator.visible = false;

  if (state.ultimateAiming) return;
  const alpha = unavailable ? 0.06 : 0.2;
  if (["gold", "mint", "azure", "ivory", "crystal"].includes(charType)) {
    const distance = Math.hypot(mouseAimWorld.x-pos.x, mouseAimWorld.z-pos.z);
    supplementalAttackAim.show(attackGuide(charType, CHARACTERS[charType], { distance }), {x:pos.x,y:aimGroundY,z:pos.z}, yaw, unavailable ? .07 : .35);
    return;
  }
  if (["crystal","lavender"].includes(charType)) {
    const d=CHARACTERS[charType],range=charType==="crystal"?d.crystalRange:d.attackRange;
    season7AttackAim.children[0].visible=charType==="crystal";season7AttackAim.children[1].visible=charType==="lavender";
    season7AttackAim.visible=true;season7AttackAim.position.set(pos.x,aimGroundY+.02,pos.z);season7AttackAim.rotation.y=yaw-Math.PI/2;season7AttackAim.scale.set(range,1,range);return;
  }

  if (charType === "red") {
    attackAimIndicator.visible = true;
    attackAimIndicator.position.set(pos.x, aimGroundY, pos.z);
    attackAimIndicator.rotation.y = yaw;
    attackAimIndicator.userData.rects.forEach((r) => { r.material.opacity = alpha; });
  } else if (charType === "green") {
    greenAimIndicator.visible = true;
    greenAimIndicator.position.set(pos.x, aimGroundY, pos.z);
    greenAimIndicator.rotation.y = yaw;
    greenAimIndicator.userData.fanMesh.material.opacity = unavailable ? 0.05 : 0.13;
  } else if (charType === "blue") {
    blueAimIndicator.visible = true;
    blueAimIndicator.position.set(pos.x, aimGroundY, pos.z);
    blueAimIndicator.rotation.y = yaw;
    blueAimIndicator.userData.beam.scale.set(1, 1, 1);
    blueAimIndicator.userData.beam.material.opacity = unavailable ? 0.07 : 0.22;
    blueAimIndicator.userData.dot.material.opacity = unavailable ? 0.15 : 0.50;
  } else if (charType === "orange") {
    orangeAimIndicator.visible = true;
    orangeAimIndicator.position.set(pos.x, aimGroundY, pos.z);
    orangeAimIndicator.rotation.y = yaw;
    orangeAimIndicator.userData.beam.scale.set(1, 1, 1);
    orangeAimIndicator.userData.beam.material.opacity = unavailable ? 0.06 : 0.2;
    orangeAimIndicator.userData.dot.material.opacity = unavailable ? 0.12 : 0.45;
  } else if (charType === "yellow") {
    yellowAimIndicator.visible = true;
    yellowAimIndicator.position.set(pos.x, aimGroundY, pos.z);
    yellowAimIndicator.rotation.y = yaw;
    yellowAimIndicator.userData.beam.scale.set(1, 1, 1);
    yellowAimIndicator.userData.beam.material.opacity = unavailable ? 0.06 : 0.2;
    yellowAimIndicator.userData.dot.material.opacity = unavailable ? 0.12 : 0.45;
  } else if (charType === "cyan") {
    cyanAimIndicator.visible = true;
    cyanAimIndicator.position.set(pos.x, aimGroundY, pos.z);
    cyanAimIndicator.rotation.y = yaw;
    cyanAimIndicator.userData.beam.scale.set(1, 1, 1);
    cyanAimIndicator.userData.beam.material.opacity = unavailable ? 0.06 : 0.2;
    cyanAimIndicator.userData.dot.material.opacity = unavailable ? 0.12 : 0.45;
  } else if (charType === "purple") {
    const isNeedle = (player.attackIndex ?? 0) % 2 === 0;
    purpleAimIndicator.visible = true;
    purpleAimIndicator.position.set(pos.x, aimGroundY, pos.z);
    purpleAimIndicator.rotation.y = yaw;
    purpleAimIndicator.userData.fanMesh.visible = isNeedle;
    purpleAimIndicator.userData.fanLines.forEach((line) => { line.visible = isNeedle; });
    purpleAimIndicator.userData.fanArc.visible = isNeedle;
    purpleAimIndicator.userData.fanMesh.material.opacity = unavailable ? 0.05 : 0.18;
    purpleAimIndicator.userData.fanLines.forEach((line) => { line.material.opacity = unavailable ? 0.16 : 0.55; });
    purpleAimIndicator.userData.fanArc.material.opacity = unavailable ? 0.16 : 0.55;
    purpleAimIndicator.userData.ring.visible = !isNeedle;
    purpleAimIndicator.userData.fill.visible = !isNeedle;
    purpleAimIndicator.userData.dot.visible = false;
    if (!isNeedle) {
      purpleAimIndicator.userData.ring.material.opacity = unavailable ? 0.1 : 0.4;
      purpleAimIndicator.userData.fill.material.opacity = unavailable ? 0.02 : 0.08;
    }
  } else if (charType === "pink") {
    pinkAimIndicator.visible = true;
    pinkAimIndicator.position.set(pos.x, aimGroundY, pos.z);
    pinkAimIndicator.scale.setScalar(1);
    pinkAimIndicator.userData.ring.material.opacity = unavailable ? 0.1 : 0.35;
    pinkAimIndicator.userData.fill.material.opacity = unavailable ? 0.02 : 0.06;
  } else if (charType === "crimson") {
    crimsonAimIndicator.visible = true;
    crimsonAimIndicator.position.set(pos.x, aimGroundY, pos.z);
    crimsonAimIndicator.rotation.y = yaw;
    crimsonAimIndicator.userData.fanMesh.material.opacity = unavailable ? 0.06 : 0.2;
  } else if (charType === "ivory") {
    ivoryAimIndicator.visible = true;
    ivoryAimIndicator.position.set(pos.x, aimGroundY, pos.z);
    ivoryAimIndicator.rotation.y = yaw;
    ivoryAimIndicator.userData.beam.material.opacity = unavailable ? 0.06 : 0.2;
    ivoryAimIndicator.userData.landingFill.material.opacity = unavailable ? 0.02 : 0.08;
    ivoryAimIndicator.userData.landingRing.material.opacity = unavailable ? 0.12 : 0.5;
  } else if (charType === "chartreuse") {
    chartreuseAimIndicator.visible = true;
    chartreuseAimIndicator.position.set(pos.x, aimGroundY, pos.z);
    chartreuseAimIndicator.rotation.y = yaw;
    chartreuseAimIndicator.userData.beam.material.opacity = unavailable ? 0.07 : 0.22;
    chartreuseAimIndicator.userData.dot.material.opacity = unavailable ? 0.15 : 0.5;
  }
}

function updateBushVisuals() {
  for (const fighter of state.players) {
    if (fighter.redGuardMesh) fighter.redGuardMesh.visible = !fighter.dead && (fighter.redGuardUntil ?? 0) > state.gameTime;
    const bush = fighter.greenUltimateBush;
    if (bush && (fighter.dead || bush.expiresAt <= state.gameTime)) removeGreenUltimateBush(fighter);
  }
  const player = getPlayer();
  if (!player) return;
  if (state.gameTime >= state.lastBushUpdateAt && state.gameTime - state.lastBushUpdateAt < 0.067) return;
  state.lastBushUpdateAt = state.gameTime;

  const inBushNow = isInBush(player);
  if (inBushNow !== state.wasInBush) {
    audio.play(inBushNow ? "bushEnter" : "bushExit");
    state.wasInBush = inBushNow;
  }

  for (const bush of state.bushes) {
    if (!bush.mesh) continue;
    const dx = player.mesh.position.x - bush.x;
    const dz = player.mesh.position.z - bush.z;
    const playerInThis = dx * dx + dz * dz < bush.radius * bush.radius;
    bush.mesh.traverse((child) => {
      if (child.isMesh) child.material.opacity = playerInThis ? 0.35 : 1.0;
    });
  }

  const greenVisualActive = player.seasonHidden || player.characterType === "green"
    && Boolean(player.greenUltimateBush)
    && player.greenUltimateBush.expiresAt > state.gameTime
    && state.gameTime >= player.revealedUntil;
  setGreenConcealedVisual(player, greenVisualActive);

  for (const fighter of state.players) {
    if (fighter.isPlayer || fighter.dead) continue;
    const inBush = isInBush(fighter);
    const dx = fighter.mesh.position.x - player.mesh.position.x;
    const dz = fighter.mesh.position.z - player.mesh.position.z;
    const distSq = dx * dx + dz * dz;
    const revealed = state.gameTime < fighter.revealedUntil;
    // 쇼다운에서는 AI 모델을 숨기지 않는다. 생존 인원에는 남아 있는데
    // 은신 가시성 갱신으로 모델만 사라지는 현상을 방지한다.
    const shouldHide = (inBush && !revealed || fighter.seasonHidden) && distSq > bushStealthRevealRangeSq;
    fighter.mesh.visible = !shouldHide && !fighter.dead;
    fighter.shadow.visible = !shouldHide && !fighter.dead;
    fighter.healthBar.visible = !shouldHide;
  }
}

// 카운트다운 종료 시 GLB의 루트는 살아 있지만 내부 씬이 숨겨진 채 남는
// 경우가 있다. 쇼다운의 생존 AI는 은신 처리와 관계없이 실제 모델 전체를
// 계속 렌더링해야 하므로, 전투 프레임마다 하위 노드까지 표시 상태를 복구한다.
function keepShowdownModelsVisible() {
  if (!state.running || state.trainingMode || state.chopWoodMode
    || state.takedownMode || state.goldRushMode) return;
  for (const fighter of state.players) {
    if (fighter.isPlayer || fighter.dead || fighter.health <= 0 || !fighter.mesh) continue;
    if(state.player && isInBush(fighter) && !isFighterVisible(state.player,fighter))continue;
    fighter.mesh.visible = true;
    fighter.mesh.traverse((node) => {
      if (node.isMesh || node.isSkinnedMesh || node.isGroup || node.isObject3D) node.visible = true;
    });
    if (fighter.shadow) fighter.shadow.visible = true;
    if (fighter.healthBar) fighter.healthBar.visible = true;
  }
}

const GREEN_CONCEAL_OPACITY = 0.28;

function setGreenConcealedVisual(fighter, concealed) {
  if (!fighter?.mesh || fighter.greenConcealedVisual === concealed) return;
  fighter.greenConcealedVisual = concealed;
  fighter.greenConcealMaterialCache ??= new Map();
  const excluded = new Set();
  for (const root of [fighter.healthBar, fighter.nameLabel, fighter.teamMarker]) {
    root?.traverse((node) => excluded.add(node));
  }
  fighter.mesh.traverse((node) => {
    if (!node.isMesh || !node.material || excluded.has(node)) return;
    const materials = Array.isArray(node.material) ? node.material : [node.material];
    for (const material of materials) {
      if (!fighter.greenConcealMaterialCache.has(material)) {
        fighter.greenConcealMaterialCache.set(material, {
          transparent: material.transparent,
          opacity: material.opacity,
          depthWrite: material.depthWrite,
        });
      }
      const original = fighter.greenConcealMaterialCache.get(material);
      material.transparent = concealed ? true : original.transparent;
      material.opacity = concealed ? GREEN_CONCEAL_OPACITY : original.opacity;
      material.depthWrite = concealed ? false : original.depthWrite;
      material.needsUpdate = true;
    }
  });
}

function triggerGameTitleAnnounce() {
  gameTitleAnnounceEl.classList.remove("title-pop");
  void gameTitleAnnounceEl.offsetWidth;
  gameTitleAnnounceEl.classList.remove("hidden");
  gameTitleAnnounceEl.classList.add("title-pop");
  setTimeout(() => gameTitleAnnounceEl.classList.add("hidden"), 2000);
}

function triggerShowdownAnnounce() {
  showdownAnnounceEl.classList.remove("showdown-pop");
  void showdownAnnounceEl.offsetWidth;
  showdownAnnounceEl.classList.remove("hidden");
  showdownAnnounceEl.classList.add("showdown-pop");
  setTimeout(() => showdownAnnounceEl.classList.add("hidden"), 1800);
  if (state.audioEnabled) {
    showdownBgm.pause();
    pauseLobbyBgm();
    showdownMusic.currentTime = 0;
    applyMasterVolume();
    showdownMusic.play().catch(() => {});
  }
}

function updateHud() {
  document.getElementById("emote-btns")?.classList.toggle("hidden", !state.running || state.gameOver);
  const player = getPlayer();
  if (!player) {
    return;
  }
  if (state.gameTime >= state.lastHudUpdateAt && state.gameTime - state.lastHudUpdateAt < 0.08) return;
  state.lastHudUpdateAt = state.gameTime;

  const healthRatio = THREE.MathUtils.clamp(player.health / player.maxHealth, 0, 1);
  healthFill.style.width = `${healthRatio * 100}%`;
  healthText.textContent = `${Math.round(player.health)} / ${player.maxHealth}`;
  healthValue.textContent = `${Math.round(player.health)}`;
  charName.textContent = displayName(player.characterType);
  const reloadInterval = getReloadInterval(player);
  const reloadProgress = player.ammo >= player.maxAmmo
    ? 1
    : THREE.MathUtils.clamp(player.reloadTimer / reloadInterval, 0, 1);

  reloadBar.style.width = `${reloadProgress * 100}%`;
  reloadBar.dataset.state = player.ammo >= player.maxAmmo ? "full" : "reloading";

  if (player.ammo >= player.maxAmmo) {
    reloadState.textContent = t("ammoFull");
  } else if (!Number.isFinite(reloadInterval)) {
    // Salmon has no automatic reload; floats are recovered or restored by captures.
    reloadState.textContent = currentLang === "en" ? "Recover floats to reload" : "찌를 회수해 장전";
  } else {
    const remain = Math.max(0, reloadInterval - player.reloadTimer);
    reloadState.textContent = t("nextAmmo", remain.toFixed(1));
  }
  const attackLabel =
  player.characterType === "red" ? t("redAttack") :
  player.characterType === "green" ? t("boomerang") :
  player.characterType === "blue" ? t("sniper") :
  player.characterType === "orange" ? t("bombAttack") :
  player.characterType === "yellow" ? t("electricAttack") :
  player.characterType === "cyan" ? t("spreadLineAttack") :
  player.characterType === "purple" ? t("poisonAttack") :
  player.characterType === "pink" ? t("healCircleAttack") :
  player.characterType === "crimson" ? t("crimsonAttack") :
  player.characterType === "gold" ? t("goldAttack") :
  player.characterType === "ivory" ? t("ivoryAttack") :
  player.characterType === "chartreuse" ? t("chartreuseAttack") :
  (currentLang === "en" ? BETA_CHARACTERS[player.characterType]?.basicAttack?.nameEn : BETA_CHARACTERS[player.characterType]?.basicAttack?.name) ?? t("attack");
  attackState.textContent = player.ammo <= 0 ? t("noAmmo") : attackLabel;
  spreadState.textContent = t("stability", Math.round((1 - player.spread * 0.55) * 100));
  if (state.goldRushMode) {
    const escape = state.gemEscapeTeam
      ? (currentLang === "en" ? "Escape in " : "유적 탈출까지 ") + Math.max(0, 15 - (state.gameTime - state.gemEscapeAt)).toFixed(1) + (currentLang === "en" ? "s" : "초")
      : (currentLang === "en" ? "Collect gems" : "젬을 모으세요");
    survivorsLabel.textContent = state.knockoutMode ? knockoutHudText() : state.gemGrabMode
      ? `GEM GRAB · ${currentLang === "en" ? "Allies" : "아군"} ${gemTeamCount(state.playerTeam)}/10 · ${currentLang === "en" ? "Enemies" : "적"} ${gemTeamCount(state.playerTeam === "a" ? "b" : "a")}/10 · ${escape}`
      : `GOLD RUSH · ${currentLang === "en" ? "Gold" : "금"} ${player.goldCount ?? 0}/10 · ${formatTime(Math.max(0, state.goldRushEndsAt - state.gameTime))}`;
  }
  updateAmmoPips(player.ammo);

  const hasUltimate = ULTIMATE_CHARACTERS.has(player.characterType)
    && !player.dead && state.running;
  ultimateButton.classList.toggle("hidden", !hasUltimate);
  ultimateButton.classList.toggle("crimson", player.characterType === "crimson");
  if (hasUltimate) {
    const isCrimson = player.characterType === "crimson";
    const ultimate = CHARACTERS[player.characterType].ultimate;
    const charge = SEASON_ENGINE ? (player.seasonUltimateCharge ?? 0) : isCrimson ? (player.crimsonUltimateCharge ?? 0)
      : player.characterType === "red" ? (player.redUltimateCharge ?? 0)
      : player.characterType === "green" ? (player.greenUltimateCharge ?? 0)
      : player.characterType === "mint" ? (player.mintUltimateCharge ?? 0)
      : player.characterType === "blue" ? (player.blueUltimateCharge ?? 0)
      : player.characterType === "ivory" ? (player.ivoryUltimateCharge ?? 0)
      : player.characterType === "gold" ? (player.goldUltimateCharge ?? 0)
      : player.characterType === "pink" ? (player.pinkUltimateCharge ?? 0)
      : player.characterType === "chartreuse" ? (player.chartreuseUltimateCharge ?? 0)
      : player.characterType === "yellow" ? (player.yellowUltimateCharge ?? 0)
      : player.characterType === "azure" ? (player.azureUltimateCharge ?? 0)
      : player.cyanUltimateCharge;
    const ratio = Math.min(1, charge / ultimate.chargeRequired);
    ultimateButton.style.setProperty("--charge", `${ratio * 360}deg`);
    const fieldActive = Boolean(player.seasonUltimateFieldActive);
    ultimateButton.classList.toggle("ready", ratio >= 1 && !fieldActive);
    ultimateStateEl.textContent = fieldActive ? (currentLang === "en" ? "ACTIVE" : "사용 중") : ratio >= 1 ? "READY" : `${Math.round(ratio * 100)}%`;
    ultimateButton.title = fieldActive ? (currentLang === "en" ? "Ultimate field active" : "궁극기 사용 중 · 장판 종료 후 재사용 가능") : ratio >= 1
      ? `Space / Q · ${currentLang === "en" ? (BETA_CHARACTERS[player.characterType]?.ultimate?.nameEn ?? ultimate.name) : ultimate.name}`
      : `${t("loreUltimate")} ${charge}/${ultimate.chargeRequired}`;
  }

  emoteBtns.forEach((btn, i) => {
    if (!btn || btn.classList.contains("hidden")) return;
    const cdLeft = Math.ceil(emoteCooldownUntil[i] - state.gameTime);
    let cdLabel = btn.querySelector(".emote-cd-label");
    if (cdLeft > 0) {
      btn.classList.add("cooldown");
      if (!cdLabel) { cdLabel = document.createElement("span"); cdLabel.className = "emote-cd-label"; btn.appendChild(cdLabel); }
      cdLabel.textContent = `${cdLeft}s`;
    } else {
      btn.classList.remove("cooldown");
      if (cdLabel) cdLabel.remove();
    }
  });

  if (state.takedownMode) {
    survivorsPanel.style.display = "none";
    zonePanel.classList.add("is-hidden-panel");
    warning.classList.add("hidden");
    zoneRing.ring.visible = false;
    zoneRing.wall.visible = false;
    exitTrainingBtn.classList.add("hidden");
    cwHud.classList.add("hidden");
  } else if (state.chopWoodMode) {
    survivorsPanel.style.display = "none";
    zonePanel.classList.add("is-hidden-panel");
    warning.classList.add("hidden");
    zoneRing.ring.visible = false;
    zoneRing.wall.visible = false;
    exitTrainingBtn.classList.add("hidden");
    cwHud.classList.remove("hidden");

    if (state.teams) {
      const allyTeam = state.playerTeam || "a";
      const enemyTeam = allyTeam === "a" ? "b" : "a";
      const allyTree = state.teams[allyTeam].tree;
      const enemyTree = state.teams[enemyTeam].tree;

      cwTreeALabel.textContent = t("cwTeamA");
      cwTreeBLabel.textContent = t("cwTeamB");
      cwTreeAFill.style.width = `${(allyTree.health / allyTree.maxHealth) * 100}%`;
      cwTreeBFill.style.width = `${(enemyTree.health / enemyTree.maxHealth) * 100}%`;
      cwTreeAText.textContent = `${Math.round(allyTree.health)} / ${allyTree.maxHealth}`;
      cwTreeBText.textContent = `${Math.round(enemyTree.health)} / ${enemyTree.maxHealth}`;

      const treeBarA = state.teams[allyTeam].treeBar;
      const treeBarB = state.teams[enemyTeam].treeBar;
      if (treeBarA) {
        const fill = treeBarA.userData.fill;
        fill.scale.x = THREE.MathUtils.clamp(allyTree.health / allyTree.maxHealth, 0, 1);
        fill.position.x = (-3.0 * (1 - fill.scale.x)) * 0.5;
        treeBarA.quaternion.copy(camera.quaternion);
      }
      if (treeBarB) {
        const fill = treeBarB.userData.fill;
        fill.scale.x = THREE.MathUtils.clamp(enemyTree.health / enemyTree.maxHealth, 0, 1);
        fill.position.x = (-3.0 * (1 - fill.scale.x)) * 0.5;
        treeBarB.quaternion.copy(camera.quaternion);
      }
    }

    const grade = AXE_GRADES[player.axeLevel];
    cwAxeIcon.style.backgroundColor = `#${grade.color.toString(16).padStart(6, "0")}`;
    cwAxeName.textContent = `${t("cwAxeLabel")}: ${t(grade.key)}`;

    if (player.dead && player.respawnAt > 0) {
      const remain = Math.max(0, player.respawnAt - state.gameTime);
      cwRespawnEl.textContent = t("cwRespawn", Math.ceil(remain));
      cwRespawnEl.classList.remove("hidden");
    } else {
      cwRespawnEl.classList.add("hidden");
    }

    if (player.isChopping && !player.dead) {
      cwChopBar.classList.remove("hidden");
      cwChopLabel.textContent = t("cwChopping");
      cwChopFill.style.width = `${(player.chopTimer / 1) * 100}%`;
    } else {
      cwChopBar.classList.add("hidden");
    }

    for (const fighter of state.players) {
      if (fighter.axeIndicator) {
        fighter.axeIndicator.quaternion.copy(camera.quaternion);
      }
    }
   } else if (state.goldRushMode) {
    survivorsPanel.style.display="";survivorsPanel.classList.add("event-scoreboard");survivorsPanel.querySelector('.stat-label').textContent=state.knockoutMode?'KNOCKOUT':state.gemGrabMode?'젬 그랩':state.soccerMode?'사커 킥':'골드 러쉬';
    if(state.soccerMode)survivorsLabel.textContent='BLUE '+state.soccerScore[0]+' : '+state.soccerScore[1]+' RED';
    zonePanel.classList.add('is-hidden-panel');warning.classList.add('hidden');zoneRing.ring.visible=false;zoneRing.wall.visible=false;exitTrainingBtn.classList.add('hidden');cwHud.classList.add('hidden');
  } else if (state.trainingMode) {
    cwHud.classList.add("hidden");
    survivorsPanel.style.display = "none";
    zonePanel.classList.add("is-hidden-panel");
    warning.classList.add("hidden");
    zoneRing.ring.visible = false;
    zoneRing.wall.visible = false;
    exitTrainingBtn.classList.remove("hidden");
  } else {
    cwHud.classList.add("hidden");
    exitTrainingBtn.classList.add("hidden");
    survivorsPanel.style.display = "";
    survivorsPanel.classList.remove("event-scoreboard");survivorsPanel.querySelector(".stat-label").textContent=t("survivorsLabel");
    const alive = state.players.filter((fighter) => !fighter.dead).length;
    survivorsLabel.textContent = `${alive}`;
    if (alive === 2 && !state.showdownAnnounced && !state.gameOver) {
      state.showdownAnnounced = true;
      audio.play("showdownStart");
      triggerShowdownAnnounce();
    }
    const zone = getCurrentZone();
    if (state.lastZonePhase !== null && state.lastZonePhase !== zone.phaseEnd) {
      audio.play("zoneShrink");
    }
    state.lastZonePhase = zone.phaseEnd;
    const showZoneEvent = state.gameTime >= zonePhases[1].start;
    zonePanel.classList.toggle("is-hidden-panel", !showZoneEvent);
    zoneState.textContent = t(zone.labelKey);
    zoneTimer.textContent = formatTime(zone.phaseEnd - state.gameTime);
    warning.classList.toggle("hidden", !state.playerOutsideZone);
    zoneRing.ring.visible = true;
    zoneRing.wall.visible = true;
  }
}

function updateNaturalRegen() {
  for (const fighter of state.players) {
    if (fighter.dead || fighter.isDummy || fighter.isBoss || fighter.health >= fighter.maxHealth) continue;
    const regenDelay = fighter.isPlayer ? 3 : 5;
    if (state.gameTime - fighter.lastCombatTime >= regenDelay && state.gameTime >= fighter.nextRegenAt) {
      fighter.health = Math.min(fighter.maxHealth, fighter.health + fighter.maxHealth * 0.25);
      fighter.nextRegenAt = state.gameTime + 1;
    }
  }
}

// Season 8: every genuine respawn grants 5 s of invulnerability, shown as a light-blue shield.
// Knockout has no in-round respawns, so it never reaches these paths.
const respawnShields = createRespawnShields();
function grantRespawnProtection(fighter) {
  if (CURRENT_SEASON !== "beta8") return;
  fighter.invulnerableUntil = Math.max(fighter.invulnerableUntil ?? 0, state.gameTime + RESPAWN_PROTECTION_SECONDS);
}
function updateRespawnShields() {
  if (CURRENT_SEASON !== "beta8") return;
  for (const fighter of state.players) {
    // Models load late and swap fighter.mesh; re-attach to whichever mesh is current.
    if (!fighter.dead && (fighter.invulnerableUntil ?? 0) > state.gameTime) respawnShields.show(fighter.mesh, fighter.invulnerableUntil, { radius: 2, height: 0 });
    else respawnShields.remove(fighter.mesh);
  }
  respawnShields.update(state.gameTime);
}

function updateTrainingRespawn() {
  if (!state.trainingMode) return;
  for (const fighter of state.players) {
    if (!fighter.isDummy || !fighter.dead || !fighter.respawnAt) continue;
    if (state.gameTime >= fighter.respawnAt) {
      fighter.dead = false;
      fighter.mintIce = 0;
      fighter.mintFrozenUntil = 0;
      fighter.blueDash = null;
      fighter.blueKnockback = null;
      fighter.health = fighter.maxHealth;
      // Respawns refill ammo like the beta; Salmon has no auto reload and loses its floats on death.
      fighter.ammo = fighter.maxAmmo;
      fighter.mesh.visible = true;
      fighter.shadow.visible = true;
      fighter.healthBar.visible = true;
      fighter.respawnAt = 0;
      grantRespawnProtection(fighter);
    }
  }
}

// ── Chop Wood mechanics ───────────────────────────────────────────────────
function updateChopping(dt) {
  if (!state.chopWoodMode || !state.teams) return;
  for (const fighter of state.players) {
    if (fighter.dead) {
      fighter.isChopping = false;
      continue;
    }
    const enemyTeam = fighter.team === "a" ? "b" : "a";
    const tree = state.teams[enemyTeam].tree;
    const dx = fighter.mesh.position.x - tree.x;
    const dz = fighter.mesh.position.z - tree.z;
    const dist = Math.hypot(dx, dz);
    if (dist <= 3) {
      fighter.isChopping = true;
      fighter.chopTimer += dt;
      if (fighter.chopTimer >= 1) {
        fighter.chopTimer -= 1;
        const dmg = AXE_GRADES[fighter.axeLevel].damage;
        tree.health = Math.max(0, tree.health - dmg);
        fighter.chopDamageDealt += dmg;
        if (fighter.isPlayer) {
          audio.play("chopWood");
        }
      }
    } else {
      fighter.isChopping = false;
      fighter.chopTimer = Math.min(fighter.chopTimer, 0);
    }
  }
}

function onChopWoodKill(attacker, target) {
  if (!attacker) return;
  attacker.cwKills += 1;
  let upgrade = 1;
  upgrade += AXE_ABSORB[target.axeLevel] ?? 0;
  attacker.axeLevel = Math.min(9, attacker.axeLevel + upgrade);
  if (attacker.axeLevel > attacker.bestAxeLevel) attacker.bestAxeLevel = attacker.axeLevel;
  if (attacker.axeIndicator) {
    const grade = AXE_GRADES[attacker.axeLevel];
    attacker.axeIndicator.material.color.setHex(grade.color);
  }
}

function updateChopWoodRespawn() {
  if (!state.chopWoodMode && !state.goldRushMode) return;
  if (state.chopWoodMode && mpConfig && !mpConfig.isHost) return;
  for (const fighter of state.players) {
    if (!fighter.dead || !fighter.respawnAt) continue;
    if (state.gameTime >= fighter.respawnAt) {
      fighter.dead = false;
      fighter.mintIce = 0;
      fighter.mintFrozenUntil = 0;
      fighter.blueDash = null;
      fighter.blueKnockback = null;
      fighter.health = fighter.maxHealth;
      // Respawns refill ammo like the beta; Salmon has no auto reload and loses its floats on death.
      fighter.ammo = fighter.maxAmmo;
      fighter.mesh.visible = true;
      fighter.shadow.visible = true;
      fighter.healthBar.visible = true;
      fighter.respawnAt = 0;
      grantRespawnProtection(fighter);
      fighter.shockUntil = 0;
      fighter.axeLevel = 0;
      fighter.chopTimer = 0;
      fighter.isChopping = false;
      if (fighter.axeIndicator) {
        fighter.axeIndicator.material.color.setHex(AXE_GRADES[0].color);
      }
      const spawns = state.soccerMode
        ? (fighter.team === "blue" ? SOCCER_BLUE_SPAWNS : SOCCER_RED_SPAWNS)
        : state.gemGrabMode ? (fighter.team==="a"?[[-6,15],[0,15],[6,15]]:[[-6,-15],[0,-15],[6,-15]])
        : state.goldRushMode ? MAP_POOL[state.currentMapId].spawns
        : (fighter.team === "a" ? CHOP_WOOD_SPAWNS_A : CHOP_WOOD_SPAWNS_B);
      const spawn = spawns[Math.floor(Math.random() * spawns.length)];
      const spawnX = spawn.x ?? spawn[0];
      const spawnZ = spawn.z ?? spawn[2] ?? spawn[1];
      fighter.mesh.position.set(spawnX, 1.85, spawnZ);
      fighter.shadow.position.set(spawnX, 0.04, spawnZ);
    }
  }
}

function getChopWoodEnemyTree(fighter) {
  if (!state.teams) return null;
  const enemyTeam = fighter.team === "a" ? "b" : "a";
  return state.teams[enemyTeam].tree;
}

function updateZoneVisual(zone) {
  zoneRing.ring.scale.set(zone.radius, zone.radius, zone.radius);
  zoneRing.wall.scale.set(zone.radius, 1, zone.radius);
  zoneRing.ring.position.set(state.safeCenter.x, 0.08, state.safeCenter.y);
  zoneRing.wall.position.set(state.safeCenter.x, 6, state.safeCenter.y);
}

function checkEndState() {
  if (state.gameOver) {
    return;
  }

  if (state.takedownMode) return;
  if (state.goldRushMode) return;

  if (state.chopWoodMode && state.teams) {
    const player = getPlayer();
    const allyTeam = state.playerTeam || "a";
    const enemyTeam = allyTeam === "a" ? "b" : "a";
    let winningTeam = null;
    if (state.teams[allyTeam].tree.health <= 0) winningTeam = enemyTeam;
    if (state.teams[enemyTeam].tree.health <= 0) winningTeam = allyTeam;
    if (winningTeam) {
      state.gameOver = true;
      state.running = false;
      const playerWon = winningTeam === allyTeam;
      const resultRank = playerWon ? 1 : 10;
      const { coinsEarned, betaCreditsEarned } = recordGameResult(resultRank, "chopwood");
      const account = loadAccount();
      if (playerWon) {
        audio.play("win");
        resultTitle.textContent = t("cwWin");
      } else {
        audio.play("lose");
        resultTitle.textContent = t("cwLose");
      }
      const coinText = coinsEarned > 0 ? `  🪙 +${coinsEarned}` : "";
      const chopRecord = account ? t("record", account.chopWoodWins || 0, account.chopWoodLosses || 0) : "";
      resultBody.textContent = `${t("statsChopWood")} ${chopRecord}${coinText}`;
      const statsLines = [];
      if (player) {
        statsLines.push(t("cwKills", player.cwKills));
        statsLines.push(t("cwChopDmg", player.chopDamageDealt));
        statsLines.push(t("cwBestAxe", t(AXE_GRADES[player.bestAxeLevel].key)));
      }
      if (betaCreditsEarned) statsLines.push(t("winRewardStar", betaCreditsEarned));
      resultStats.textContent = statsLines.join("  |  ");
      resultStreak.style.display = "none";
      resultOverlay.style.display = "flex";
      document.exitPointerLock?.();
    }
    return;
  }

  if (state.trainingMode) {
    const player = getPlayer();
    if (player && player.dead) {
      state.gameOver = true;
      state.running = false;
      audio.play("lose");
      resultTitle.textContent = t("resultKO");
      resultBody.textContent = t("trainingKO");
      resultStats.textContent = t("dmgDealt", Math.round(player.damageDealt));
      resultStreak.style.display = "none";
      resultOverlay.style.display = "flex";
      document.exitPointerLock?.();
    }
    return;
  }

  const alive = state.players.filter((fighter) => !fighter.dead);
  const player = getPlayer();
  const playerDead = !!player?.dead;
  const soloPlayerWatchingAi = !mpConfig && playerDead && alive.length > 1;
  spectatorExitButton.classList.toggle("hidden", !soloPlayerWatchingAi);
  spectatorExitButton.disabled = !soloPlayerWatchingAi;
  if (soloPlayerWatchingAi && !state.forceSpectatorExit) return;
  if (alive.length <= 1 || playerDead) {
    const winner = alive[0];
    const playerRank = (!player || !player.dead)
      ? 1
      : state.players.length - state.deathOrder.indexOf(player.id);
    const playerWon = alive.length === 1 && winner?.isPlayer && !playerDead;
    const aiWonAgainstRunnerUp = alive.length === 1 && !winner?.isPlayer && !winner?.networkId && playerDead && playerRank === 2;
    if ((playerWon || aiWonAgainstRunnerUp) && !state.victoryCelebrating) {
      state.victoryCelebrating = true;
      state.resultRevealAt = Math.max(state.resultRevealAt, state.gameTime + 2);
      state.mouseHeld = false;
      state.scheduledHits = [];
    }
    if (state.gameTime < state.resultRevealAt) return;
    state.victoryCelebrating = false;
    state.gameOver = true;
    state.running = false;
    spectatorExitButton.classList.add("hidden");
    showdownBgm.pause();
    showdownMusic.pause();
    try {
      const { streakBefore, streakAfter, bonus, milestone, coinsEarned, betaCreditsEarned } = recordGameResult(playerRank);
      const account = loadAccount();
      const delta = calcTrophyChange(playerRank);
      const deltaText = delta > 0 ? `+${delta}` : `${delta}`;
      const totalText = account ? t("totalTrophy", account.trophies) : "";
      const coinText = coinsEarned > 0 ? `  🪙 +${coinsEarned}` : "";

      if (playerDead && alive.length > 1) {
        resultTitle.textContent = t("rankN", playerRank);
        resultBody.textContent = t("resultDead", deltaText, totalText);
      } else if (!winner) {
        resultTitle.textContent = t("rankN", playerRank);
        resultBody.textContent = t("resultDraw", deltaText, totalText);
      } else if (winner.isPlayer) {
        resultTitle.textContent = t("rank1");
        resultBody.textContent = t("resultWin", deltaText, totalText);
      } else {
        resultTitle.textContent = playerRank === 1 ? t("rank1") : t("rankN", playerRank);
        resultBody.textContent = t("resultLose", winner.name, deltaText, totalText);
      }
      const betaRewardText = betaCreditsEarned ? `  ${t("winRewardStar", betaCreditsEarned)}` : "";
      resultStats.textContent = (player ? t("dmgDealt", Math.round(player.damageDealt)) : "") + coinText + betaRewardText;

      let streakMsg = "";
      if (milestone) streakMsg += t("milestone100");
      if (streakAfter >= 2) {
        const bonusText = bonus > 0 ? t("streakBonus", bonus) : "";
        streakMsg += t("streakAchieve", streakAfter, bonusText);
      } else if (streakBefore >= 2 && streakAfter === 0) {
        streakMsg += t("streakBroken", account?.bestStreak ?? streakBefore);
      }
      resultStreak.textContent = streakMsg;
      resultStreak.style.display = streakMsg ? "block" : "none";
    } catch (e) {
      console.error("End state error:", e);
      resultTitle.textContent = t("rank1");
      resultBody.textContent = "";
      resultStats.textContent = "";
    }
    clearBattleMap();
    resultOverlay.style.display = "flex";
    // 결과 화면을 표시한 다음 승리/패배 효과음을 재생해 순서를 맞춘다.
    if (!state.outcomeSfxPlayed) {
      state.outcomeSfxPlayed = true;
      const outcomeSound = playerRank === 1 ? "win" : "lose";
      requestAnimationFrame(() => requestAnimationFrame(() => audio.play(outcomeSound)));
    }
    document.exitPointerLock?.();
  }
}

let bgInterval = null;
let inBackground = false;
let idleRenderAccumulator = 0;
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    inBackground = true;
    if (!bgInterval) bgInterval = setInterval(animate, 50);
  } else {
    inBackground = false;
    if (bgInterval) { clearInterval(bgInterval); bgInterval = null; }
    clock.getDelta();
    requestAnimationFrame(animate);
  }
});

// Keep revive processing available to the main game loop. The original helper
// lived inside setupInput(), so animate() could not resolve it at runtime.
function updatePinkRevives() {
  if (!state?.players) return;
  for (const fighter of state.players) {
    if (!fighter.dead || !fighter.reviveAt) continue;
    // The buff is checked when death schedules the revive. Its expiry must not
    // cancel a revive already earned just before the buff ended.
    if (state.gameTime < fighter.reviveAt) continue;
    fighter.dead = false;
    fighter.mintIce = 0;
    fighter.mintFrozenUntil = 0;
      fighter.blueDash = null;
      fighter.blueKnockback = null;
    fighter.health = fighter.maxHealth * fighter.reviveHealthRatio;
    fighter.invulnerableUntil = state.gameTime + CHARACTERS.pink.ultimate.invulnerabilityDuration;
    fighter.mesh.visible = true;
    fighter.shadow.visible = true;
    fighter.healthBar.visible = true;
    fighter.reviveAt = 0;
    fighter.respawnAt = 0;
    fighter.revivePendingUntil = 0;
    createHealEffect(fighter.mesh.position.x, fighter.mesh.position.z);
  }
}

function tryUsePinkUltimate(fighter = getPlayer()) {
  if (!fighter || fighter.dead || fighter.characterType !== "pink" || !state.running) return false;
  const ultimate = CHARACTERS.pink.ultimate;
  if ((fighter.pinkUltimateCharge ?? 0) < ultimate.chargeRequired) return false;
  fighter.pinkUltimateCharge = 0;
  for (const target of state.players) {
    const ally = (state.chopWoodMode || state.soccerMode) ? fighter.team != null && target.team === fighter.team
      : state.takedownMode && !fighter.isBoss && !target.isBoss;
    if (target.id === fighter.id || !ally) continue;
    const dx = target.mesh.position.x - fighter.mesh.position.x;
    const dz = target.mesh.position.z - fighter.mesh.position.z;
    if (dx * dx + dz * dz > ultimate.radius * ultimate.radius) continue;
    target.revivePendingUntil = state.gameTime + ultimate.duration;
    target.reviveHealthRatio = ultimate.reviveHealthRatio;
    if (target.dead) target.reviveAt = state.gameTime || -Number.EPSILON;
    if (!target.dead) createHealEffect(target.mesh.position.x, target.mesh.position.z);
  }
  updatePinkRevives();
  return true;
}

function animate() {
  if (!inBackground) requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);

  if (state.running && !modelLoading.blocking) {
    state.gameTime += dt;
    const usesZone = !state.trainingMode && !state.chopWoodMode && !state.takedownMode && !state.goldRushMode;
    const zone = usesZone ? getCurrentZone() : null;
    const countdownFrozen = state.gameTime < state.freezeUntil;
    const victoryFrozen = state.victoryCelebrating && state.gameTime < state.resultRevealAt;
    const frozen = countdownFrozen || victoryFrozen;

    if (!frozen) {
      updateGaleKnockback(dt);
      // 고장 지대 판정을 입력과 AI 공격보다 먼저 갱신해야 장판 진입 프레임에도
      // 플레이어와 봇의 공격이 즉시 차단된다.
      updateMalfunctionZones();
      updateBlueDashes(dt);
      updatePlayerControls(dt);
      for (const fighter of state.players) {
        if (!fighter.isPlayer && !fighter.isNetworkPlayer) updateBot(fighter, dt, zone);
      }
      if (SEASON_ENGINE) getSeasonCombat().update(dt);
      updateRespawnShields();
      updateAmmoRegen(dt);
      updatePinkRevives();
      if (!mpConfig || mpConfig.isHost) updateNaturalRegen();
      updateTrainingRespawn();
      updateChopWoodRespawn();
      updateTakeDownRespawn();
      if (state.takedownMode) {
        if (!mpConfig || mpConfig.isHost) updateBossAI(dt);
        state.tdTimeLeft -= dt;
        updateTakeDownHud();
        checkTakeDownEnd();
      }
      if (!mpConfig || mpConfig.isHost) updateChopping(dt);
      updateScheduledHits();
      updateProjectiles(dt);
      updateIvoryZones();
      updateMintZones(dt);
      updateMintIndicators();
      updatePoisonTicks();
      updateGoldRush(dt);
      updateSoccerKick(dt);
      if (usesZone) {
        if (!mpConfig || mpConfig.isHost) updateZoneDamage(dt, zone);
      }
      if (mpConfig) syncMp(dt);
    }
    if (usesZone) {
      updateZoneVisual(zone);
    }
    if (mpConfig) updateNetworkPlayers(dt);
    updateEffects(dt);

    for (const fighter of state.players) {
      updateFighterAnimation(fighter, dt);
    }

    updateCamera(dt);
    updateBossDirectionIndicator();
    updateAttackAimIndicator();
    updateBushVisuals();
    keepShowdownModelsVisible();
    const inShowdownBattle = state.running
      && !state.trainingMode
      && !state.chopWoodMode
      && !state.takedownMode
      && !state.goldRushMode;
    if (inShowdownBattle) {
      for (const fighter of state.players) {
        if (fighter.dead || fighter.health <= 0) {
          fighter.dead = true;
          fighter.mesh.visible = false;
          fighter.shadow.visible = false;
          if (fighter.healthBar) fighter.healthBar.visible = false;
          continue;
        }
        if (fighter.isPlayer) continue;
        // 화면 밖 모델도 렌더링 상태만 유지한다. 위치를 플레이어 주변으로
        // 끌어오면 외곽 스폰 8개가 한곳에 압축되어 시작부터 전원이 몰린다.
        fighter.mesh.visible = !state.player || isFighterVisible(state.player,fighter);
        fighter.shadow.visible = fighter.mesh.visible;
        if (fighter.healthBar) fighter.healthBar.visible = true;
      }
    }
    updateHud();

    if (countdownFrozen) {
      const remain = Math.ceil(state.freezeUntil - state.gameTime);
      mapNameEl.textContent = remain > 0 ? `${remain}` : "";
      if (remain !== state.lastCountdownRemain) {
        state.lastCountdownRemain = remain;
        if (remain > 0) audio.play("countdownTick");
      }
    } else {
      if (state.lastCountdownRemain !== null && !state.chopWoodMode && !state.takedownMode && !state.trainingMode) {
        triggerGameTitleAnnounce();
      }
      if(state.lastCountdownRemain!==null && state.eventMapLayout)mapNameEl.textContent=ui(state.eventMapLayout.name);
      state.lastCountdownRemain = null;
    }

    checkEndState();
  } else {
    updateAttackAimIndicator();
  }

  if (state.running) {
    renderer.render(scene, camera);
    if (tdMapOpen && state.takedownMode) tdMapRenderer.render(scene, tdMapCamera);
  } else {
    idleRenderAccumulator += dt;
    if (idleRenderAccumulator >= 1 / 30) {
      const idleDt = idleRenderAccumulator;
      idleRenderAccumulator %= 1 / 30;
      renderer.render(scene, camera);
      renderPreview(idleDt);
      renderPinkFront(idleDt);
    }
  }
}

function setupInput() {
  const settingsPanel = document.getElementById("settings-panel");
  const settingsVolume = document.getElementById("settings-volume");
  const settingsVolumeValue = document.getElementById("settings-volume-value");
  const closeSettings = () => settingsPanel.classList.add("hidden");
  settingsVolume.value = String(Math.round(masterVolume * 100));
  settingsVolumeValue.value = `${settingsVolume.value}%`;
  applyMasterVolume();
  document.getElementById("settings-toggle").addEventListener("click", () => {
    settingsPanel.classList.remove("hidden");
    audio.play("open");
  });
  document.getElementById("settings-close").addEventListener("click", closeSettings);
  settingsPanel.addEventListener("click", (event) => {
    if (event.target === settingsPanel) closeSettings();
  });
  const updateVolumeSetting = () => {
    masterVolume = Number(settingsVolume.value) / 100;
    settingsVolumeValue.value = `${settingsVolume.value}%`;
    localStorage.setItem("colorsMasterVolume", String(masterVolume));
    applyMasterVolume();
  };
  settingsVolume.addEventListener("input", updateVolumeSetting);
  settingsVolume.addEventListener("change", updateVolumeSetting);
  settingsVolume.addEventListener("pointerdown", (event) => event.stopPropagation());
  settingsVolume.addEventListener("mousedown", (event) => event.stopPropagation());
  settingsVolume.addEventListener("dragstart", (event) => event.preventDefault());
  document.querySelectorAll("[data-volume]").forEach((button) => {
    button.addEventListener("click", () => {
      settingsVolume.value = button.dataset.volume;
      updateVolumeSetting();
    });
  });

  function renderAccountStats(refresh = false) {
    const panel = document.getElementById("stats-panel");
    const btn = document.getElementById("stats-toggle");
    if (!refresh) panel.classList.toggle("hidden");
    btn.textContent = panel.classList.contains("hidden") ? t("statsBtn") : t("statsBtnClose");
    if (!panel.classList.contains("hidden")) {
      const account = loadAccount();
      if (account) {
        const totalGames = account.wins + account.losses;
        const winRate = totalGames === 0 ? 0 : Math.round((account.wins / totalGames) * 100);
        let html = `<div class="stats-header">👤 ${t("accountTitle")} · ${account.nickname}</div>`;
        html += `<div class="stats-row">Lv.${calcLevel(account.trophies)}</div>`;
        html += `<div class="stats-row">🏆 ${t("trophyLabel")}: ${account.trophies}</div>`;
        html += `<div class="stats-row">${t("record", account.wins, account.losses)}</div>`;
        html += `<div class="stats-row">${t("winrate", winRate, account.wins, totalGames)}</div>`;
        html += `<div class="stats-row">${t("bestStreakLabel", account.bestStreak)}</div>`;
        html += `<div class="stats-row">${t("showdownWins", account.showdownWins || 0)}</div>`;
        html += `<div class="stats-row">${t("chopWoodWins", account.chopWoodWins || 0)}</div>`;
        html += `<div class="stats-divider"></div>`;
    for (const char of ROSTER) {
          const s = account.charStats?.[char];
          if (!s || s.games === 0) {
            html += `<div class="stats-char">${displayName(char)}: ${t("statsNoRecord")}</div>`;
          } else {
            const r = Math.round((s.wins / s.games) * 100);
            html += `<div class="stats-char">${displayName(char)}: ${t("charWinrate", r, s.wins, s.games)}</div>`;
          }
        }
        html += `<div class="stats-divider"></div>`;
        html += `<div class="stats-row" style="font-weight:700">🪓 ${t("statsChopWood")}</div>`;
        for (const char of ROSTER) {
          const s = account.chopWoodCharStats?.[char];
          const name = displayName(char);
          if (!s || s.games === 0) {
            html += `<div class="stats-char">${name}: ${t("statsNoRecord")}</div>`;
          } else {
            const rate = Math.round((s.wins / s.games) * 100);
            html += `<div class="stats-char">${name}: ${t("charWinrate", rate, s.wins, s.games)}</div>`;
          }
        }
        html += `<div class="stats-divider"></div>`;
        html += `<div class="stats-row" style="font-weight:700">📅 ${currentLang === "en" ? "Season Records" : "시즌별 전적"}</div>`;
        for (const [key, label] of Object.entries(SEASONS)) {
          const ss = account.seasonStats?.[key];
          if (!ss) { html += `<div class="stats-char">${currentLang === "en" ? label.replace("알파 시즌", "Alpha Season").replace("베타 시즌", "Beta Season") : label}: -</div>`; continue; }
          const sg = ss.wins + ss.losses;
          const sr = sg === 0 ? 0 : Math.round((ss.wins / sg) * 100);
          const current = key === CURRENT_SEASON ? " ⬅" : "";
          const expanded = key === CURRENT_SEASON;
          html += `<div class="stats-char season-toggle" data-season="${key}" style="font-weight:600">`;
          html += `<span class="season-arrow">${expanded ? "▼" : "▶"}</span> ${currentLang === "en" ? label.replace("알파 시즌", "Alpha Season").replace("베타 시즌", "Beta Season") : label}: ${sr}% (${ss.wins}W/${sg}G)${current}`;
          html += `</div>`;
          html += `<div class="season-detail${expanded ? "" : " hidden"}" data-season-detail="${key}">`;
          const scs = account.seasonCharStats?.[key];
          if (scs) {
            for (const c of getSeasonCharacterIds(scs)) {
              const cs = scs[c];
              if (!cs || cs.games === 0) {
                html += `<div class="stats-char" style="padding-left:12px;font-size:11px;color:var(--muted)">  ${displayName(c)}: -</div>`;
              } else {
                const cr = Math.round((cs.wins / cs.games) * 100);
                html += `<div class="stats-char" style="padding-left:12px;font-size:11px;color:var(--muted)">  ${displayName(c)}: ${cr}% (${cs.wins}W/${cs.games}G)</div>`;
              }
            }
          }
          const cwSeason = account.seasonChopWoodStats?.[key];
          const cwSeasonChars = account.seasonChopWoodCharStats?.[key];
          const cwGames = cwSeason ? cwSeason.wins + cwSeason.losses : 0;
          html += `<div class="stats-char" style="padding-left:12px;font-weight:700">🪓 ${t("statsChopWood")}</div>`;
          if (cwGames === 0) {
            html += `<div class="stats-char" style="padding-left:12px;font-size:11px;color:var(--muted)">${t("statsNoRecord")}</div>`;
          } else {
            const cwRate = Math.round((cwSeason.wins / cwGames) * 100);
            html += `<div class="stats-char" style="padding-left:12px;font-size:11px">${t("charWinrate", cwRate, cwSeason.wins, cwGames)}</div>`;
          }
          if (cwSeasonChars) {
            for (const c of getSeasonCharacterIds(cwSeasonChars)) {
              const cs = cwSeasonChars[c];
              const name = displayName(c);
              if (!cs || cs.games === 0) {
                html += `<div class="stats-char" style="padding-left:24px;font-size:11px;color:var(--muted)">${name}: ${t("statsNoRecord")}</div>`;
              } else {
                const rate = Math.round((cs.wins / cs.games) * 100);
                html += `<div class="stats-char" style="padding-left:24px;font-size:11px;color:var(--muted)">${name}: ${t("charWinrate", rate, cs.wins, cs.games)}</div>`;
              }
            }
          }
          html += `</div>`;
        }
        panel.innerHTML = html;
        if (account.id === "sidebar-test") {
          panel.insertAdjacentHTML("afterbegin", `<button id="test-grant-credits" class="side-nav-btn" type="button">테스트 크레딧 +1,000</button>`);
          panel.querySelector("#test-grant-credits")?.addEventListener("click", () => {
            const acc = loadAccount();
            if (!acc || acc.id !== "sidebar-test") return;
            acc.credits = (acc.credits ?? 0) + 1000;
            saveAccount(acc);
            updateLobbyUI(acc);
            panel.querySelector("#test-grant-credits").textContent = ui("크레딧 지급 완료");
          });
        }
        panel.querySelectorAll(".season-toggle").forEach((row) => {
          row.addEventListener("click", () => {
            const detail = panel.querySelector(`.season-detail[data-season-detail="${row.dataset.season}"]`);
            const arrow = row.querySelector(".season-arrow");
            if (!detail) return;
            const willShow = detail.classList.contains("hidden");
            detail.classList.toggle("hidden");
            if (arrow) arrow.textContent = willShow ? "▼" : "▶";
          });
        });
      }
    }
  }
  document.getElementById("stats-toggle").addEventListener("click", () => renderAccountStats());

  document.getElementById("leaderboard-toggle").addEventListener("click", async () => {
    const panel = document.getElementById("leaderboard-panel");
    const btn = document.getElementById("leaderboard-toggle");
    panel.classList.toggle("hidden");
    btn.textContent = panel.classList.contains("hidden") ? t("leaderboardBtn") : t("leaderboardBtnClose");
    if (!panel.classList.contains("hidden")) {
      const account = loadAccount();
      if (account) {
        panel.innerHTML = `<div class="stats-row">${t("mmConnecting")}</div>`;
        let entries = [];
        try {
          entries = await syncGlobalLeaderboard(account);
        } catch {
          entries = [{ playerId: getLeaderboardPlayerId(account), nickname: account.nickname, trophies: account.trophies }];
        }
        const myPlayerId = getLeaderboardPlayerId(account);
        let html = `<div class="stats-row" style="font-weight:700;margin-bottom:6px">🏆 ${t("leaderboardBtn")}</div>`;
        entries.forEach((e, i) => {
          const medal = i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : `${i + 1}.`;
          const highlight = e.playerId === myPlayerId ? ' style="color:#ffcc66;font-weight:700"' : '';
          html += `<div class="stats-char"${highlight}>${medal} ${escapeHtml(e.nickname)} — ${e.trophies}</div>`;
        });
        const characterRanking = Object.entries(account.charStats || {}).map(([id, stats]) => {
          const games = Number(stats?.games) || 0;
          const wins = Number(stats?.wins) || 0;
          return { id, games, wins, winRate: games > 0 ? Math.round((wins / games) * 100) : 0 };
        }).sort((a, b) => b.wins - a.wins || b.winRate - a.winRate || b.games - a.games);
        html += `<div class="leaderboard-divider"></div><div class="leaderboard-section-title">${ui("캐릭터 랭킹")}</div>`;
        html += `<div class="character-ranking-head"><span>${ui("순위 · 캐릭터")}</span><span>${ui("승리 / 승률")}</span></div>`;
        characterRanking.forEach((entry, index) => {
          const name = displayName(entry.id);
          html += `<div class="character-ranking-row char-${entry.id}"><span><b>${index + 1}</b> ${name}</span><span>${entry.wins}${currentLang === "en" ? " wins" : "승"} · ${entry.winRate}%</span></div>`;
        });
        panel.innerHTML = html;
      }
    }
  });

  matchupToggle.addEventListener("click", () => {
    noticePanel.classList.add("hidden");
    noticeToggle.textContent = ui("📢 공지");
    patchnotesPanel.classList.add("hidden");
    patchnotesToggle.textContent = t("patchnotesBtn");
    matchupPanel.classList.toggle("hidden");
    matchupToggle.textContent = matchupPanel.classList.contains("hidden") ? t("matchupBtn") : t("matchupBtnClose");
  });

  patchnotesToggle.addEventListener("click", () => {
    noticePanel.classList.add("hidden");
    noticeToggle.textContent = ui("📢 공지");
    matchupPanel.classList.add("hidden");
    matchupToggle.textContent = t("matchupBtn");
    patchnotesPanel.classList.toggle("hidden");
    patchnotesToggle.textContent = patchnotesPanel.classList.contains("hidden") ? t("patchnotesBtn") : t("patchnotesBtnClose");
  });

  noticeToggle.addEventListener("click", () => {
    patchnotesPanel.classList.add("hidden");
    patchnotesToggle.textContent = t("patchnotesBtn");
    matchupPanel.classList.add("hidden");
    matchupToggle.textContent = t("matchupBtn");
    noticePanel.classList.toggle("hidden");
    noticeToggle.textContent = noticePanel.classList.contains("hidden") ? ui("📢 공지") : ui("닫기");
  });

  document.querySelectorAll("[data-notice-tab]").forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.noticeTab;
      document.querySelectorAll("[data-notice-tab]").forEach((button) => {
        const selected = button === tab;
        button.classList.toggle("active", selected);
        button.setAttribute("aria-selected", String(selected));
      });
      document.querySelectorAll("[data-notice-content]").forEach((content) => {
        content.classList.toggle("hidden", content.dataset.noticeContent !== target);
      });
    });
  });

  document.getElementById("pinkfront-toggle").addEventListener("click", () => {
    const canvas = document.getElementById("pink-front-canvas");
    pinkFrontActive = !pinkFrontActive;
    canvas.classList.toggle("hidden", !pinkFrontActive);
    if (pinkFrontActive) setupFrontModel(state.selectedCharacter);
  });

  document.getElementById("lang-toggle").addEventListener("click", () => {
    setLanguage(currentLang === "ko" ? "en" : "ko");
  });

  const coarsePointerQuery = window.matchMedia("(hover: none) and (pointer: coarse)");
  const syncVirtualControlsVisibility = () => {
    mobileJoystick.style.display = "block";
    mobileAttackButton.style.display = coarsePointerQuery.matches ? "block" : "none";
  };
  syncVirtualControlsVisibility();
  coarsePointerQuery.addEventListener?.("change", syncVirtualControlsVisibility);

  const isTextInputEvent = (event) => {
    const target = event.target;
    return target instanceof HTMLInputElement
      || target instanceof HTMLTextAreaElement
      || target?.isContentEditable;
  };

  window.addEventListener("keydown", (event) => {
    if (isTextInputEvent(event)) return;
    if (["KeyW", "KeyA", "KeyS", "KeyD", "Space"].includes(event.code)) {
      event.preventDefault();
    }
    if (event.code === "Digit1" || event.code === "Numpad1") triggerEmote(0);
    if (event.code === "Digit2" || event.code === "Numpad2") triggerEmote(1);
    if (event.code === "Digit3" || event.code === "Numpad3") triggerEmote(2);
    if (!event.repeat && (event.code === "Space" || event.code === "KeyQ") && state.running) state.ultimateAiming = true;
    state.keyState[event.code] = true;
  });

  window.addEventListener("keyup", (event) => {
    if (isTextInputEvent(event)) return;
    if (["KeyW", "KeyA", "KeyS", "KeyD", "Space"].includes(event.code)) {
      event.preventDefault();
    }
    if ((event.code === "Space" || event.code === "KeyQ") && state.ultimateAiming) { state.ultimateAiming = false; tryUseUltimate(); }
    state.keyState[event.code] = false;
  });

  canvas.addEventListener("contextmenu", (event) => {
    event.preventDefault();
  });

  mobileJoystick.addEventListener("contextmenu", (event) => {
    event.preventDefault();
  });

  function startAiming(event) {
    if (event.button !== 0 && event.button !== 2) return;
    if (event.target.closest?.("button, input, select, textarea, label, a, [role='dialog']")) return;
    if (state.running) {
      event.preventDefault();
      state.mouseHeld = true;
      state.attackHoldStartedAt = performance.now();
      state.attackPointerStartX = event.clientX;
      state.attackPointerStartY = event.clientY;
      state.attackPointerTravel = 0;
      state.attackPointerType = event.pointerType || "mouse";
    }
  }

  function applyTapAutoAim(player) {
    const dragThreshold = state.attackPointerType === "touch"
      ? TOUCH_AIM_DRAG_THRESHOLD : MOUSE_AIM_DRAG_THRESHOLD;
    if (state.manualAimActive || state.attackPointerTravel >= dragThreshold
      || !player || player.dead) return;
    const target = findAutoAimTarget(player);
    if (!target) return;
    const dx = target.mesh.position.x - player.mesh.position.x;
    const dz = target.mesh.position.z - player.mesh.position.z;
    player.yaw = Math.atan2(dx, dz);
    player.mesh.rotation.y = player.yaw;
    // A tap chooses the enemy's position as well as its direction for throws.
    mouseAimWorld.copy(target.mesh.position);
  }

  function attackOnRelease() {
    if (state.mouseHeld && state.running) {
      state.mouseHeld = false;
      const player = getPlayer();
      updatePointerAim(player);
      applyTapAutoAim(player);
      beginAttack(player);
    } else {
      state.mouseHeld = false;
    }
  }

  const releaseHold = () => { state.mouseHeld = false; };

  aimModeButton?.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    state.manualAimActive = !state.manualAimActive;
    aimModeButton.classList.toggle("active", state.manualAimActive);
    aimModeButton.setAttribute("aria-pressed", String(state.manualAimActive));
    aimModeButton.textContent = state.manualAimActive
      ? ui("수동 에임 고정")
      : ui("좌클릭 공격 · 드래그해 조준");
  });
  window.addEventListener("mousedown", startAiming);
  window.addEventListener("mouseup", attackOnRelease);
  window.addEventListener("pointerup", attackOnRelease);
  window.addEventListener("pointercancel", releaseHold);
  window.addEventListener("blur", releaseHold);
  document.addEventListener("mouseleave", releaseHold);
  canvas.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse") startAiming(event);
  });

  function setJoystickFromEvent(event) {
    const rect = mobileJoystick.getBoundingClientRect();
    const centerX = rect.left + rect.width * 0.5;
    const centerY = rect.top + rect.height * 0.5;
    const dx = event.clientX - centerX;
    const dy = event.clientY - centerY;
    const maxRadius = rect.width * 0.34;
    const distance = Math.hypot(dx, dy);
    const clampedDistance = Math.min(distance, maxRadius);
    const angle = distance > 0 ? Math.atan2(dy, dx) : 0;
    const knobX = Math.cos(angle) * clampedDistance;
    const knobY = Math.sin(angle) * clampedDistance;

    mobileJoystickThumb.style.transform = `translate(calc(-50% + ${knobX}px), calc(-50% + ${knobY}px))`;
    state.mobileMove.x = THREE.MathUtils.clamp(knobX / maxRadius, -1, 1);
    state.mobileMove.y = THREE.MathUtils.clamp(-knobY / maxRadius, -1, 1);
  }

  function resetJoystick() {
    state.mobileMove.x = 0;
    state.mobileMove.y = 0;
    state.mobileMove.active = false;
    state.mobileMove.pointerId = null;
    mobileJoystickThumb.style.transform = "translate(-50%, -50%)";
    // Standing aim follows state.mouse, which still holds the joystick finger. Point it just ahead of the
    // player so releasing the stick keeps the movement facing instead of turning toward the joystick.
    const player = getPlayer();
    if (state.running && player && !player.dead) {
      const ahead = new THREE.Vector3(player.mesh.position.x + Math.sin(player.yaw) * 5, 0, player.mesh.position.z + Math.cos(player.yaw) * 5).project(camera);
      const rect = canvas.getBoundingClientRect();
      state.mouse.screenX = rect.left + (ahead.x + 1) / 2 * rect.width;
      state.mouse.screenY = rect.top + (1 - ahead.y) / 2 * rect.height;
    }
  }

  mobileJoystick.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    state.mobileMove.active = true;
    state.mobileMove.pointerId = event.pointerId;
    mobileJoystick.setPointerCapture(event.pointerId);
    setJoystickFromEvent(event);
  });

  mobileJoystick.addEventListener("pointermove", (event) => {
    if (!state.mobileMove.active || state.mobileMove.pointerId !== event.pointerId) {
      return;
    }
    event.preventDefault();
    setJoystickFromEvent(event);
  });

  mobileJoystick.addEventListener("pointerup", (event) => {
    if (state.mobileMove.pointerId !== event.pointerId) {
      return;
    }
    event.preventDefault();
    resetJoystick();
  });

  mobileJoystick.addEventListener("pointercancel", (event) => {
    if (state.mobileMove.pointerId !== event.pointerId) {
      return;
    }
    event.preventDefault();
    resetJoystick();
  });

  window.addEventListener("pointermove", (event) => {
    state.mouse.screenX = event.clientX;
    state.mouse.screenY = event.clientY;
    if (state.mouseHeld) {
      state.attackPointerTravel = Math.hypot(
        event.clientX - state.attackPointerStartX,
        event.clientY - state.attackPointerStartY,
      );
    }
  });

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  document.addEventListener("pointerdown", async () => {
    await initAudio();
    if (messageOverlay.style.display !== "none") {
      playLobbyBgm();
    }
  }, { once: true });

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (btn && !btn.disabled) {
      audio.play("click");
      if (messageOverlay.contains(btn)) {
        btn.classList.remove("lobby-button-click");
        void btn.offsetWidth;
        btn.classList.add("lobby-button-click");
      }
      syncLobbyStartButton();
    }
  });

  let lastHoverBtn = null;
  document.addEventListener("pointerover", (e) => {
    const btn = e.target.closest("button:not(:disabled)");
    if (btn === lastHoverBtn) return;
    lastHoverBtn = btn;
    if (btn) audio.play("hover");
  });

  const accountImportFile = document.getElementById("account-import-file");
  document.querySelectorAll("[data-import-account]").forEach(button => button.addEventListener("click", () => {
    accountImportFile.value = "";
    accountImportFile.click();
  }));
  document.getElementById("export-account-btn").addEventListener("click", () => {
    try {
      const account = loadAccount();
      if (!account) throw new Error("내보낼 계정이 없습니다.");
      const data = JSON.stringify({ format: "colors-account", version: 1, account }, null, 2);
      parseAccountBackup(data);
      const url = URL.createObjectURL(new Blob([data], { type: "application/json" }));
      const link = document.createElement("a");
      link.href = url;
      link.download = "colors-account-backup.json";
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
      showToast(ui("계정 파일을 내보냈습니다. 새 브라우저에서 가져오기를 선택하세요."));
    } catch (error) { showToast(error.message); }
  });
  accountImportFile.addEventListener("change", async () => {
    const file = accountImportFile.files?.[0];
    if (!file) return;
    try {
      if (file.size > 2000000) throw new Error("계정 파일이 너무 큽니다.");
      const account = parseAccountBackup(await file.text());
      account.lastLoginDate = getTodayString();
      account.loginAttempts = 0;
      storeImportedAccount(account, localStorage, sessionStorage);
      mp.disconnect();
      location.reload();
    } catch (error) { showToast(error.message); }
    finally { accountImportFile.value = ""; }
  });

  // 계정 생성 — 버튼 활성화 검사
  function validateCreateBtn() {
    createAccountBtn.disabled = !idInput.value.trim() || !nicknameInput.value.trim();
  }
  idInput.addEventListener("input", validateCreateBtn);
  nicknameInput.addEventListener("input", validateCreateBtn);
  idInput.addEventListener("keydown", (e) => { if (e.key === "Enter") nicknameInput.focus(); });

  createAccountBtn.addEventListener("click", () => {
    const id = idInput.value.trim();
    const nick = nicknameInput.value.trim();
    if (!id || !nick) return;
    const existing = loadAccountRegistry()[id];
    const account = existing
      ? (existing.nickname === nick ? activateAccount(existing) : null)
      : createAccount(id, nick);
    if (!account) return;
    accountCreation.classList.add("hidden");
    lobbyMain.classList.remove("hidden");
    startBattleBtn.classList.remove("hidden");
    showLobbyRegularEventMap();
    document.getElementById("lobby-side-panel").classList.remove("hidden");
    updateLobbyUI(account);
  });

  nicknameInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") createAccountBtn.click();
  });

  // 일일 아이디 인증
  let accountSwitchFromSignup = false;
  function closeAccountSwitch(loggedIn = false) {
    if (accountSwitchFromSignup && !loggedIn) {
      accountSwitch.classList.add("hidden");
      accountCreation.classList.remove("hidden");
      accountSwitchFromSignup = false;
      idInput.focus();
      return;
    }
    accountSwitchFromSignup = false;
    accountSwitch.classList.add("hidden");
    lobbyMain.classList.remove("hidden");
    document.getElementById("lobby-side-panel").classList.remove("hidden");
    startBattleBtn.classList.remove("hidden");
    showLobbyRegularEventMap();
    accountSwitchError.classList.add("hidden");
    accountSwitchError.textContent = "";
  }

  document.getElementById("existing-account-login-btn").addEventListener("click", () => {
    document.getElementById("open-account-switch-btn").click();
    accountSwitchFromSignup = true;
    accountCreation.classList.add("hidden");
    switchIdInput.value = idInput.value.trim();
  });

  document.getElementById("open-account-switch-btn").addEventListener("click", () => {
    accountSwitchFromSignup = false;
    closeSettings();
    lobbyMain.classList.add("hidden");
    document.getElementById("lobby-side-panel").classList.add("hidden");
    startBattleBtn.classList.add("hidden");
    lobbyEventMap.classList.add("hidden");
    accountSwitch.classList.remove("hidden");
    switchIdInput.value = "";
    switchNicknameInput.value = "";
    accountSwitchError.classList.add("hidden");
    switchIdInput.focus();
  });

  document.getElementById("cancel-account-switch-btn").addEventListener("click", () => closeAccountSwitch());

  function readSwitchCredentials() {
    return { id: switchIdInput.value.trim(), nickname: switchNicknameInput.value.trim() };
  }

  document.getElementById("switch-account-btn").addEventListener("click", () => {
    const { id, nickname } = readSwitchCredentials();
    const account = findAccount(id, nickname);
    if (!account) {
      accountSwitchError.textContent = ui("이 브라우저에 저장된 계정과 아이디·닉네임이 일치하지 않습니다. 다른 브라우저나 기기에서 만든 계정은 자동으로 불러올 수 없습니다.");
      accountSwitchError.classList.remove("hidden");
      return;
    }
    mp.disconnect();
    activateAccount(account);
    closeAccountSwitch(true);
    updateLobbyUI(loadAccount());
  });

  document.getElementById("add-account-btn").addEventListener("click", () => {
    const { id, nickname } = readSwitchCredentials();
    if (!id || !nickname) {
      accountSwitchError.textContent = ui("아이디와 닉네임을 모두 입력하세요.");
      accountSwitchError.classList.remove("hidden");
      return;
    }
    if (loadAccountRegistry()[id]) {
      accountSwitchError.textContent = ui("이미 사용 중인 아이디입니다.");
      accountSwitchError.classList.remove("hidden");
      return;
    }
    mp.disconnect();
    const account = createAccount(id, nickname);
    closeAccountSwitch(true);
    updateLobbyUI(account);
  });

  switchNicknameInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") document.getElementById("switch-account-btn").click();
  });
  switchIdInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      switchNicknameInput.focus();
    }
  });

  function handleDailyLogin() {
    const account = loadAccount();
    if (!account) return;

    const today = getTodayString();
    // 날짜 바뀌었으면 시도 리셋
    if (account.lastLoginDate !== today) {
      account.loginAttempts = 0;
    }

    const entered = dailyIdInput.value.trim();
    if (!entered) { dailyIdInput.focus(); return; }

    if (entered === account.id) {
      // 성공
      account.lastLoginDate = today;
      account.loginAttempts = 0;
      saveAccount(account);
      dailyLogin.classList.add("hidden");
      lobbyMain.classList.remove("hidden");
      startBattleBtn.classList.remove("hidden");
      showLobbyRegularEventMap();
      document.getElementById("lobby-side-panel").classList.remove("hidden");
      if (account.lang && account.lang !== currentLang) setLanguage(account.lang);
      updateLobbyUI(account);
    } else {
      // 실패
      account.loginAttempts += 1;
      saveAccount(account);

      const remaining = Math.max(0, 5 - account.loginAttempts);
      if (account.loginAttempts >= 5) {
        dailyLoginError.textContent = t("loginWrong");
        dailyLoginError.style.display = "block";
        dailyIdInput.disabled = true;
        dailyLoginBtn.disabled = true;
        accountRecoveryBtn.style.display = "block";
      } else {
        dailyLoginError.textContent = t("loginRemain", remaining);
        dailyLoginError.style.display = "block";
      }
      dailyIdInput.value = "";
      dailyIdInput.focus();
    }
  }

  dailyLoginBtn.addEventListener("click", handleDailyLogin);
  dailyIdInput.addEventListener("keydown", (e) => { if (e.key === "Enter") handleDailyLogin(); });

  // 계정 문제 해결하기
  accountRecoveryBtn.addEventListener("click", () => {
    const account = loadAccount();
    if (!account) return;
    accountRecoveryInfo.textContent = t("myId", account.id);
    accountRecoveryInfo.classList.remove("hidden");
    accountRecoveryInfo.style.display = "block";
  });

  // 캐릭터 선택 (선택만, 게임 시작은 전투 시작 버튼)
  document.querySelectorAll(".char-btn").forEach((btn) => btn.addEventListener("click", (event) => {
    if (event.target.closest(".char-skin-toggle")) return;
    const account = loadAccount();
    if (!ownsCharacter(account, btn.dataset.char)) {
      showToast(t("charLockedHint"));
      openShopCharactersTab();
      return;
    }
    pendingCharacter = btn.dataset.char;
    // Keep the gameplay selection synchronized with the card selection.
    // The confirmation button still persists the choice to the account.
    state.selectedCharacter = pendingCharacter;
    document.querySelectorAll(".char-btn").forEach((item) => {
      item.classList.toggle("selected", item.dataset.char === pendingCharacter);
    });
    updateColorInfo(pendingCharacter, account);
    setPreviewCharacter(pendingCharacter);
    characterActions.classList.remove("hidden");
  }));

  document.querySelectorAll(".char-btn").forEach((btn) => {
    btn.addEventListener("click", (event) => {
      if (!event.target.closest(".char-skin-toggle")) return;
      event.preventDefault();
      event.stopPropagation();
      toggleCharacterSkin(btn.dataset.char);
    });
  });

  tryCharacterBtn.addEventListener("click", async () => {
    if (!pendingCharacter) return;
    await initAudio();
    state.selectedCharacter = pendingCharacter;
    startTraining();
  });

  confirmCharacterBtn.addEventListener("click", () => {
    if (!pendingCharacter) return;
    const account = loadAccount();
    if (!account) return;
    account.selectedCharacter = pendingCharacter;
    saveAccount(account);
    updateLobbyUI(account);
    characterPanel.classList.add("hidden");
    characterActions.classList.add("hidden");
    characterToggle.classList.remove("active");
    pendingCharacter = null;
  });

  document.querySelectorAll(".color-dot").forEach((dot) => {
    dot.addEventListener("click", () => {
      const account = loadAccount();
      if (!account) return;
      account.selectedCharacter = dot.dataset.char;
      saveAccount(account);
      updateLobbyUI(account);
    });
  });

  // 전투 시작
  characterToggle.addEventListener("click", () => {
    const willShow = characterPanel.classList.contains("hidden");
    // 화면 전환을 먼저 반영해 버튼 클릭 즉시 선택 화면을 보여준다.
    characterPanel.classList.toggle("hidden", !willShow);
    // 직전 결과창을 안 닫고 캐릭터 패널을 열면, 투명한 3D 미리보기 캔버스
    // 뒤로 이전 전투의 "데미지: N" 문구가 비쳐 보이는 문제가 있었다.
    if (willShow) resultOverlay.style.display = "none";
    lobbyPreviewWrap?.classList.toggle("preview-suppressed", willShow);
    modeSelector.classList.add("hidden");
    characterToggle.classList.toggle("active", willShow);
    startBattleBtn.classList.remove("active");
    if (willShow) {
      const account = loadAccount();
      pendingCharacter = null;
      characterActions.classList.add("hidden");
      if (account) {
        requestAnimationFrame(() => {
          if (characterPanel.classList.contains("hidden")) return;
          previewTime = 0;
          previewChar = null;
          updateLobbyUI(account);
          setPreviewCharacter(account.selectedCharacter);
        });
      }
    }
  });

  characterPanelClose?.addEventListener("click", () => {
    characterPanel.classList.add("hidden");
    characterActions.classList.add("hidden");
    characterToggle.classList.remove("active");
    lobbyPreviewWrap?.classList.remove("preview-suppressed");
    pendingCharacter = null;
  });

  mobileEventToggle.addEventListener("click", (event) => {
    const button = event.currentTarget;
    const willOpen = !lobbyEventMap.classList.contains("mobile-open");
    lobbyEventMap.classList.toggle("mobile-open", willOpen);
    button.classList.toggle("active", willOpen);
  });

  startBattleBtn.addEventListener("click", () => {
    characterPanel.classList.add("hidden");
    modeSelector.classList.remove("hidden");
    characterToggle.classList.remove("active");
    startBattleBtn.classList.add("active");
  });

  document.getElementById("mode-back").addEventListener("click", () => {
    modeSelector.classList.add("hidden");
    characterPanel.classList.add("hidden");
    characterToggle.classList.remove("active");
    lobbyPreviewWrap?.classList.remove("preview-suppressed");
    startBattleBtn.classList.remove("active");
  });

  document.getElementById("mode-showdown").addEventListener("click", async () => {
    await initAudio();
    modeSelector.classList.add("hidden");
    startBattleBtn.classList.remove("active");
    enterMatchmaking("showdown");
  });

document.getElementById("mode-chopwood").addEventListener("click", async () => {
    await initAudio();
    modeSelector.classList.add("hidden");
    startBattleBtn.classList.remove("active");
    enterMatchmaking("chopwood");
});

if (window.location.hash === "#chop-wood") {
  // 베타 iframe의 자동 진입은 사용자 제스처가 아니므로 AudioContext.resume()을
  // 기다리면 브라우저 정책에 의해 맵만 보인 채 시작이 멈출 수 있다.
  queueMicrotask(() => {
    modeSelector.classList.add("hidden");
    startBattleBtn.classList.remove("active");
    startChopWood();
  });
}

  document.getElementById("mode-showdown-plus")?.addEventListener("click",async()=>{await initAudio();modeSelector.classList.add("hidden");startBattleBtn.classList.remove("active");resetGame("showdownPlus");});
  const modeKnockoutBtn=document.getElementById("mode-knockout");
  if(modeKnockoutBtn){modeKnockoutBtn.hidden=CURRENT_SEASON!=="beta8";modeKnockoutBtn.addEventListener("click",async()=>{await initAudio();modeSelector.classList.add("hidden");startBattleBtn.classList.remove("active");startMainKnockout();});}
  document.getElementById("mode-gemgrab")?.addEventListener("click",async()=>{await initAudio();modeSelector.classList.add("hidden");startBattleBtn.classList.remove("active");startMainGemGrab();});
  document.getElementById("mode-goldrush")?.addEventListener("click", async () => {
    await initAudio();
    modeSelector.classList.add("hidden");
    startBattleBtn.classList.remove("active");
    startGoldRush();
  });
  modeSoccerBtn?.addEventListener("click", async () => {
    await initAudio(); modeSelector.classList.add("hidden"); startBattleBtn.classList.remove("active"); enterMatchmaking("soccer");
  });

  // 훈련장 시작
  // 훈련장 나가기
  exitTrainingBtn.addEventListener("click", () => {
    exitTraining();
  });

  // ── 상점 ──
  function renderShopLevelUp() {
    const account = loadAccount();
    if (!account) return;
    const chars = [...ROSTER];
    const colorMap = { red: "#ff4444", green: "#44ff44", blue: "#4488ff", orange: "#ffa500", yellow: "#ffff00", cyan: "#0ff0fe", purple: "#aa44ff", pink: "#f4cdd3", crimson: "#a00000", gold: "#ffd700", ivory: "#fffaf0", chartreuse: "#c1f80a", mint: "#98ffdc" };
    let html = '<div class="shop-grid">';
    for (const c of chars) {
      if (!CHARACTERS[c]) continue;
      const lv = getCharLevel(account, c);
      const name = displayName(c);
      const wins = account.charStats[c]?.wins ?? 0;
      const mastery = getMasteryTier(wins);
      const masteryText = mastery ? `${mastery.emoji} ${mastery.name}` : "";
      const charDef = CHARACTERS[c];
      const curMult = getLevelMultiplier(lv);
      const curHp = Math.round(charDef.maxHealth * curMult);
      const lvDots = Array.from({length: MAX_CHAR_LEVEL}, (_, i) =>
        `<span class="shop-lv-dot${i < lv ? " filled" : ""}" style="background:${i < lv ? colorMap[c] || "#fff" : "rgba(255,255,255,0.15)"}"></span>`
      ).join("");

      if (lv >= MAX_CHAR_LEVEL) {
        html += `<div class="shop-card shop-card-max" style="border-color:${colorMap[c]}">
          <div class="shop-card-name" style="color:${colorMap[c]}">${name}</div>
          <div class="shop-card-level">Lv.${lv} <span class="shop-max-badge">MAX</span></div>
          <div class="shop-lv-dots">${lvDots}</div>
          <div class="shop-card-stat">HP ${curHp.toLocaleString()} · +${Math.round((curMult - 1) * 100)}%</div>
          ${masteryText ? `<div class="shop-card-mastery">${masteryText}</div>` : ""}
        </div>`;
      } else {
        const cost = LEVEL_UP_COST[lv];
        const canBuy = account.coins >= cost;
        const nextMult = getLevelMultiplier(lv + 1);
        const nextHp = Math.round(charDef.maxHealth * nextMult);
        html += `<div class="shop-card" style="border-color:${colorMap[c]}">
          <div class="shop-card-name" style="color:${colorMap[c]}">${name}</div>
          <div class="shop-card-level">Lv.${lv} → Lv.${lv + 1}</div>
          <div class="shop-lv-dots">${lvDots}</div>
          <div class="shop-card-stat">HP ${curHp.toLocaleString()} → <span class="shop-stat-up">${nextHp.toLocaleString()}</span></div>
          <div class="shop-card-effect">${t("shopCardEffect")}</div>
          ${masteryText ? `<div class="shop-card-mastery">${masteryText}</div>` : ""}
          <button class="shop-buy-btn${canBuy ? "" : " disabled"}" data-char="${c}" data-cost="${cost}" type="button"${canBuy ? "" : " disabled"}>
            🪙 ${cost}${!canBuy ? ` <span class="shop-coin-short">${t("shopCoinShort")}</span>` : ""}
          </button>
        </div>`;
      }
    }
    html += "</div>";
    shopContent.innerHTML = html;
    if (shopCoins) shopCoins.textContent = account.coins ?? 0;

    shopContent.querySelectorAll(".shop-buy-btn:not(.disabled)").forEach((btn) => {
      btn.addEventListener("click", () => {
        const acc = loadAccount();
        if (!acc) return;
        const char = btn.dataset.char;
        const cost = parseInt(btn.dataset.cost);
        const curLv = getCharLevel(acc, char);
        if (curLv >= MAX_CHAR_LEVEL || acc.coins < cost) return;
        audio.play("purchase");
        acc.coins -= cost;
        acc.charLevels[char] = curLv + 1;
        saveAccount(acc);
        const card = btn.closest(".shop-card");
        if (card) {
          card.classList.add("shop-card-bought");
          setTimeout(() => renderShopLevelUp(), 400);
        } else {
          renderShopLevelUp();
        }
      });
    });
  }

  // 크레딧으로 구매하는 희귀·영웅 캐릭터 목록
  function renderShopCharacters() {
    const account = loadAccount();
    if (!account || !shopCharsContent) return;
    const colorMap = { orange: "#ffa500", yellow: "#ffff00", cyan: "#0ff0fe", purple: "#aa44ff", pink: "#f4cdd3", crimson: "#a00000", gold: "#ffd700", ivory: "#fffaf0", chartreuse: "#c1f80a", mint: "#98ffdc" };
    const buyable = Object.keys(CHARACTER_RARITY).filter((c) => getCharacterPrice(c) > 0);
    let html = '<div class="shop-grid">';
    for (const charKey of buyable) {
      const owned = ownsCharacter(account, charKey);
      const price = getCharacterPrice(charKey);
      const canBuy = !owned && (account.credits ?? 0) >= price;
      const borderColor = colorMap[charKey] || "#fff";
      const name = displayName(charKey);
      html += `<div class="shop-card" style="border-color:${borderColor}">`;
      html += `<div class="shop-card-name" style="color:${borderColor}">${name}</div>`;
      html += `<div class="shop-card-rarity rarity-${CHARACTER_RARITY[charKey]}">${t("rarity_" + CHARACTER_RARITY[charKey])}</div>`;
      html += `<div class="shop-card-effect">${t(charKey + "Desc")}</div>`;
      if (owned) {
        html += `<button class="shop-buy-btn disabled" type="button" disabled>${t("charOwned")}</button>`;
      } else {
        html += `<button class="shop-buy-btn${canBuy ? "" : " disabled"}" data-buychar="${charKey}" data-price="${price}" type="button"${canBuy ? "" : " disabled"}>β ${price.toLocaleString()}</button>`;
      }
      html += `</div>`;
    }
    html += "</div>";
    shopCharsContent.innerHTML = html;
    if (shopCredits) shopCredits.textContent = account.credits ?? 0;

    shopCharsContent.querySelectorAll(".shop-buy-btn[data-buychar]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const acc = loadAccount();
        if (!acc) return;
        const charKey = btn.dataset.buychar;
        const price = parseInt(btn.dataset.price, 10);
        if (ownsCharacter(acc, charKey)) return;
        if ((acc.credits ?? 0) < price) {
          audio.play("purchaseFail");
          showToast(t("creditShort"));
          return;
        }
        audio.play("purchase");
        acc.credits -= price;
        acc.ownedCharacters = [...new Set([...(acc.ownedCharacters ?? []), charKey])];
        saveAccount(acc);
        renderShopCharacters();
        renderCharacterLocks(acc);
        if (lobbyCredits) lobbyCredits.textContent = acc.credits;
        showToast(t("charUnlocked", displayName(charKey)));
      });
    });
  }

  function openShopCharactersTab() {
    shopOverlay.classList.remove("hidden");
    document.querySelectorAll(".shop-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.tab === "chars");
    });
    document.getElementById("shop-levelup").classList.add("hidden");
    document.getElementById("shop-skins").classList.add("hidden");
    document.getElementById("shop-cosmetics").classList.add("hidden");
    shopCharsContent?.classList.remove("hidden");
    renderShopCharacters();
  }

  function renderShopSkins() {
    const account = loadAccount();
    if (!account) return;
    const colorMap = { red: "#ff4444", green: "#44ff44", blue: "#4488ff", orange: "#ffa500", yellow: "#ffff00", cyan: "#0ff0fe", pink: "#f4cdd3", crimson: "#a00000", gold: "#ffd700", ivory: "#fffaf0" };
    let html = '<div class="shop-grid">';
    for (const [skinId, skin] of Object.entries(SKINS)) {
      // 아직 안 열린 시즌의 스킨은 "시즌 종료"로 오해되지 않게 아예 숨긴다
      const seasonAvailable = skin.season === CURRENT_SEASON || (CURRENT_SEASON === "beta3" && skin.season === "beta2");
      if (!seasonAvailable) continue;
      const owned = account.ownedSkins.includes(skinId);
      const equipped = account.selectedSkins[skin.character] === skinId;
      const canBuy = !owned && account.coins >= skin.cost;
      const seasonOk = seasonAvailable;
      const borderColor = colorMap[skin.character] || "#fff";
      html += `<div class="shop-card" style="border-color:${borderColor}">`;
      html += `<div class="shop-card-name" style="color:${borderColor}">${currentLang === "en" && skin.nameEn ? skin.nameEn : t(skin.nameKey || skin.name)}</div>`;
      html += `<div class="shop-card-rarity rarity-${skin.rarity}">${t("rarity_" + skin.rarity)}</div>`;
      html += `<div class="shop-card-effect">${(currentLang === "en" && skin.descEn ? skin.descEn : t(skin.desc))}</div>`;
      if (!seasonOk && !owned) {
        html += `<div class="shop-card-mastery">${t("shopSeasonEnded")}</div>`;
      } else if (equipped) {
        html += `<button class="shop-buy-btn shop-skin-unequip" data-skin="${skinId}" type="button">${t("skinUnequip")}</button>`;
      } else if (owned) {
        html += `<button class="shop-buy-btn shop-skin-equip" data-skin="${skinId}" type="button">${t("skinEquip")}</button>`;
      } else {
        const priceLabel = skin.cost === 0 ? t("shopFree") : `🪙 ${skin.cost}`;
        html += `<button class="shop-buy-btn${canBuy ? "" : " disabled"}" data-skin="${skinId}" data-cost="${skin.cost}" type="button"${canBuy ? "" : " disabled"}>${priceLabel}</button>`;
      }
      html += `</div>`;
    }
    html += "</div>";
    shopSkinsContent.innerHTML = html;

    shopSkinsContent.querySelectorAll(".shop-buy-btn[data-cost]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const acc = loadAccount();
        if (!acc) return;
        const sid = btn.dataset.skin;
        const cost = parseInt(btn.dataset.cost);
        if (acc.ownedSkins.includes(sid) || acc.coins < cost) return;
        audio.play("purchase");
        acc.coins -= cost;
        acc.ownedSkins.push(sid);
        acc.selectedSkins[SKINS[sid].character] = sid;
        saveAccount(acc);
        renderShopSkins();
        if (shopCoins) shopCoins.textContent = acc.coins;
      });
    });
    shopSkinsContent.querySelectorAll(".shop-skin-equip").forEach((btn) => {
      btn.addEventListener("click", () => {
        const acc = loadAccount();
        if (!acc) return;
        const sid = btn.dataset.skin;
        acc.selectedSkins[SKINS[sid].character] = sid;
        saveAccount(acc);
        renderShopSkins();
      });
    });
    shopSkinsContent.querySelectorAll(".shop-skin-unequip").forEach((btn) => {
      btn.addEventListener("click", () => {
        const acc = loadAccount();
        if (!acc) return;
        const sid = btn.dataset.skin;
        delete acc.selectedSkins[SKINS[sid].character];
        saveAccount(acc);
        renderShopSkins();
      });
    });
  }

  document.addEventListener("colors-language-change", () => {
    if (!shopOverlay.classList.contains("hidden")) { renderShopLevelUp(); renderShopCharacters(); renderShopSkins(); renderCosmeticsShop(); }
    matchupToggle.textContent = t(matchupPanel.classList.contains("hidden") ? "matchupBtn" : "matchupBtnClose");
    patchnotesToggle.textContent = t(patchnotesPanel.classList.contains("hidden") ? "patchnotesBtn" : "patchnotesBtnClose");
    noticeToggle.textContent = ui(noticePanel.classList.contains("hidden") ? "📢 공지" : "닫기");
    updateRegularEventStatus();
    if (!document.getElementById("stats-panel").classList.contains("hidden")) renderAccountStats(true);
    renderDailyRewardOdds();
    updateEmoteBtns(loadAccount() ?? {});
    if (state.running) { state.lastHudUpdateAt = -1; updateHud(); }
  });
  openShopBtn.addEventListener("click", () => {
    audio.play("open");
    shopOverlay.classList.remove("hidden");
    renderShopLevelUp();
    renderShopCharacters();
    renderShopSkins();
  });

  const TD_CHAR_COLORS = {
    red: "#ff4444", green: "#44ff44", blue: "#4488ff", orange: "#ffa500",
    yellow: "#ffff00", cyan: "#0ff0fe", purple: "#aa44ff", pink: "#f4cdd3",
    crimson: "#a00000", gold: "#ffd700", ivory: "#fffaf0", chartreuse: "#c1f80a",
  };
  const TD_CHAR_EMOJIS = {
    red: "🔴", green: "🟢", blue: "🔵", orange: "🟠",
    yellow: "🟡", cyan: "🩵", purple: "🟣", pink: "🩷",
    crimson: "🔻", gold: "🟨", ivory: "🍦", chartreuse: "🟩",
  };

  let tdCharSelectCancelAction = null;

  function openTdCharSelect(onSelect, onCancel = null) {
    tdCharSelectCancelAction = onCancel;
    const chars = [...ROSTER];

    tdCharSelectGrid.innerHTML = chars.map((c) => {
      const name = displayName(c);
      const color = TD_CHAR_COLORS[c] ?? "#ffffff";
      const emoji = TD_CHAR_EMOJIS[c] ?? "⚪";
      return `<button class="td-char-btn"
        data-char="${c}" style="color:${color}; border-color:${color}22">
        ${emoji}<br>${name}
      </button>`;
    }).join("");

    tdCharSelectGrid.querySelectorAll(".td-char-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedCharacter = btn.dataset.char;
        const acc = loadAccount();
        if (acc) { acc.selectedCharacter = btn.dataset.char; saveAccount(acc); }
        audio.play("close");
        tdCharSelectOverlay.classList.add("hidden");
        tdCharSelectCancelAction = null;
        onSelect();
      });
    });

    audio.play("open");
    tdCharSelectOverlay.classList.remove("hidden");
  }

  tdCharSelectCloseBtn.addEventListener("click", () => {
    audio.play("close");
    tdCharSelectOverlay.classList.add("hidden");
    const cancelAction = tdCharSelectCancelAction;
    tdCharSelectCancelAction = null;
    cancelAction?.();
  });

  const openTakeDownDirectly = () => {
    openTdCharSelect(() => {
      state.tdSolo = true;
      startTakeDown();
    });
  };
  noticeEventStartBtn?.addEventListener("click", () => {
    noticePanel.classList.add("hidden");
    noticeToggle.textContent = ui("📢 공지");
    startBattleBtn.click();
  });
  eventTakeDownBtn?.addEventListener("click", openTakeDownDirectly);
  document.getElementById("mode-takedown")?.addEventListener("click", () => {
    modeSelector.classList.add("hidden");
    startBattleBtn.classList.remove("active");
    openTakeDownDirectly();
  });


  matchmakingCancelBtn.addEventListener("click", () => {
    mp.disconnect();
    mpConfig = null;
    audio.play("close");
    matchmakingOverlay.classList.add("hidden");
  });

  tdMapInfoBtn.addEventListener("click", () => {
    audio.play("open");
    tdMapOverlay.classList.remove("hidden");
    tdMapOpen = true;
  });

  tdMapCloseBtn.addEventListener("click", () => {
    audio.play("close");
    tdMapOverlay.classList.add("hidden");
    tdMapOpen = false;
  });

  shopCloseBtn.addEventListener("click", () => {
    audio.play("close");
    shopOverlay.classList.add("hidden");
    const acc = loadAccount();
    if (acc) {
      updateLobbyUI(acc);
      previewChar = null;
      setPreviewCharacter(acc.selectedCharacter);
    }
  });

  document.querySelectorAll(".shop-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".shop-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      const target = tab.dataset.tab;
      document.getElementById("shop-levelup").classList.toggle("hidden", target !== "levelup");
      document.getElementById("shop-chars").classList.toggle("hidden", target !== "chars");
      document.getElementById("shop-skins").classList.toggle("hidden", target !== "skins");
      document.getElementById("shop-cosmetics").classList.toggle("hidden", target !== "cosmetics");
      if (target === "cosmetics") renderCosmeticsShop();
      if (target === "chars") renderShopCharacters();
    });
  });

  // 꾸미기 서브탭
  document.querySelectorAll(".cosmetics-subtab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".cosmetics-subtab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      const sub = tab.dataset.subtab;
      document.getElementById("cosmetics-emote-grid").classList.toggle("hidden", sub !== "emote");
      document.getElementById("cosmetics-bg-grid").classList.toggle("hidden", sub !== "bg");
      document.getElementById("cosmetics-badge-grid").classList.toggle("hidden", sub !== "badge");
    });
  });

  function renderCosmeticsShop() {
    const acc = loadAccount();
    if (!acc) return;
    const c = acc.cosmetics;

    function makeCard(preview, name, price, owned, equipped, onBuy, onEquip) {
      const card = document.createElement("div");
      card.className = "cosmetics-card";
      card.innerHTML = `<div class="cosmetics-preview">${preview}</div>
        <div class="cosmetics-name">${name}</div>
        <div class="cosmetics-price">${price === 0 ? ui("무료") : `🪙 ${price}`}</div>`;
      const btn = document.createElement("button");
      btn.className = "cosmetics-btn";
      if (equipped) {
        btn.textContent = ui("장착됨");
        btn.classList.add("equipped");
        btn.disabled = true;
      } else if (owned) {
        btn.textContent = ui("장착");
        btn.addEventListener("click", () => { onEquip(); renderCosmeticsShop(); });
      } else {
        btn.textContent = `${currentLang === "en" ? "Buy" : "구매"} 🪙${price}`;
        if ((acc.coins ?? 0) < price) btn.disabled = true;
        btn.addEventListener("click", () => { onBuy(); renderCosmeticsShop(); });
      }
      card.appendChild(btn);
      return card;
    }

    function toast(msg) {
      const el = document.createElement("div");
      el.textContent = msg;
      el.style.cssText = "position:fixed;bottom:120px;left:50%;transform:translateX(-50%);background:#333;color:#fff;padding:8px 18px;border-radius:8px;font-size:13px;z-index:9999;pointer-events:none";
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 2000);
    }

    // 이모트
    const emoteGrid = document.getElementById("cosmetics-emote-grid");
    emoteGrid.innerHTML = "";
    for (const [id, em] of Object.entries(EMOTES)) {
      const owned = c.ownedEmotes.includes(id);
      const slots = c.equippedEmotes ?? [null, null, null];
      const equippedSlot = slots.indexOf(id);
      const equipped = equippedSlot !== -1;
      emoteGrid.appendChild(makeCard(em.image ? `<img src="${em.image}" alt="${ui(em.name)}" style="width:64px;height:64px;object-fit:contain">` : em.emoji, ui(em.name), em.price, owned, equipped,
        () => {
          const a = loadAccount();
          if ((a.coins ?? 0) < em.price) { audio.play("purchaseFail"); return toast("코인이 부족합니다"); }
          audio.play("purchase");
          a.coins -= em.price;
          a.cosmetics.ownedEmotes.push(id);
          const firstEmpty = a.cosmetics.equippedEmotes.indexOf(null);
          a.cosmetics.equippedEmotes[firstEmpty !== -1 ? firstEmpty : 0] = id;
          saveAccount(a);
          updateEmoteBtns(a);
          if (document.getElementById("shop-coins")) document.getElementById("shop-coins").textContent = a.coins;
          if (typeof lobbyCoins !== "undefined" && lobbyCoins) lobbyCoins.textContent = a.coins;
          renderCosmeticsShop();
        },
        () => {
          const a = loadAccount();
          const s = a.cosmetics.equippedEmotes;
          const idx = s.indexOf(id);
          if (idx !== -1) {
            s[idx] = null; // 해제
          } else {
            const empty = s.indexOf(null);
            s[empty !== -1 ? empty : 0] = id; // 빈 슬롯 or 슬롯0 교체
          }
          saveAccount(a);
          updateEmoteBtns(a);
          renderCosmeticsShop();
        }
      ));
    }

    // 배경
    const bgGrid = document.getElementById("cosmetics-bg-grid");
    bgGrid.innerHTML = "";
    for (const [id, bg] of Object.entries(PROFILE_BGS)) {
      const owned = c.ownedBgs.includes(id);
      const equipped = c.equippedBg === id;
      const preview = `<div class="cosmetics-bg-preview" style="background:${bg.css}"></div>`;
      bgGrid.appendChild(makeCard(preview, ui(bg.name), bg.price, owned, equipped,
        () => {
          const a = loadAccount();
          if ((a.coins ?? 0) < bg.price) { audio.play("purchaseFail"); return toast("코인이 부족합니다"); }
          audio.play("purchase");
          a.coins -= bg.price;
          a.cosmetics.ownedBgs.push(id);
          a.cosmetics.equippedBg = id;
          saveAccount(a);
          applyProfileCosmetics(a);
          if (document.getElementById("shop-coins")) document.getElementById("shop-coins").textContent = a.coins;
          if (typeof lobbyCoins !== "undefined" && lobbyCoins) lobbyCoins.textContent = a.coins;
        },
        () => {
          const a = loadAccount();
          a.cosmetics.equippedBg = id;
          saveAccount(a);
          applyProfileCosmetics(a);
        }
      ));
    }

    // 뱃지
    const badgeGrid = document.getElementById("cosmetics-badge-grid");
    badgeGrid.innerHTML = "";
    for (const [id, badge] of Object.entries(BADGES)) {
      const owned = c.ownedBadges.includes(id);
      const equipped = c.equippedBadge === id;
      const preview = badge.emoji || "—";
      badgeGrid.appendChild(makeCard(preview, ui(badge.name), badge.price, owned, equipped,
        () => {
          const a = loadAccount();
          if ((a.coins ?? 0) < badge.price) { audio.play("purchaseFail"); return toast("코인이 부족합니다"); }
          audio.play("purchase");
          a.coins -= badge.price;
          a.cosmetics.ownedBadges.push(id);
          a.cosmetics.equippedBadge = id;
          saveAccount(a);
          applyProfileCosmetics(a);
          if (document.getElementById("shop-coins")) document.getElementById("shop-coins").textContent = a.coins;
          if (typeof lobbyCoins !== "undefined" && lobbyCoins) lobbyCoins.textContent = a.coins;
        },
        () => {
          const a = loadAccount();
          a.cosmetics.equippedBadge = id;
          saveAccount(a);
          applyProfileCosmetics(a);
        }
      ));
    }
  }

  // 다시 시작
  spectatorExitButton.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    const player = getPlayer();
    if (!state.running || !player?.dead) return;
    state.forceSpectatorExit = true;
    state.resultRevealAt = state.gameTime;
    spectatorExitButton.classList.add("hidden");
    checkEndState();
  });

  playAgainButton.addEventListener("click", () => {
    if (state.championsLastMatch) { state.championsLastMatch = false; restartButton.click(); openMainChampions(); return; }
    // Local 3v3 event modes restart themselves instead of queueing for Showdown.
    if (!mpConfig && state.knockoutMode) { resultOverlay.style.display = "none"; startMainKnockout(); return; }
    if (!mpConfig && state.gemGrabMode) { resultOverlay.style.display = "none"; startMainGemGrab(); return; }
    if (state.soccerMode || mpConfig?.mode === "soccer") {
      mp.disconnect();
      mpConfig = null;
      resultOverlay.style.display = "none";
      enterMatchmaking("soccer");
    } else if (showdownMapGroup.visible || mpConfig?.mode === "showdown") {
      mp.disconnect();
      mpConfig = null;
      resultOverlay.style.display = "none";
      enterMatchmaking("showdown");
    } else if (state.takedownMode) {
      resultOverlay.style.display = "none";
      if (state.tdSolo) {
        openTdCharSelect(() => startTakeDown(), () => { resultOverlay.style.display = "flex"; });
      } else {
        openTdCharSelect(() => enterMatchmaking(), () => { resultOverlay.style.display = "flex"; });
      }
    } else if (state.chopWoodMode) {
      resultOverlay.style.display = "none";
      if (mpConfig?.mode === "chopwood") {
        mp.disconnect();
        mpConfig = null;
        enterMatchmaking("chopwood");
      } else {
        startChopWood();
      }
    } else if (state.trainingMode) {
      startTraining();
    } else {
      resetGame();
    }
  });

  // 재시작 → 로비
  restartButton.addEventListener("click", () => {
    seasonCombat?.clear(); state.gemGrabMode=false; state.knockoutMode=false; state.knockoutMatch=null; knockoutBgm.pause(); state.knockoutPoison?.forEach(m=>m.visible=false);
    if (state.soccerMode || mpConfig?.mode === "soccer") {
      mp.disconnect();
      mpConfig = null;
      state.soccerMode = false;
      state.playerTeam = null;
      soccerMapGroup.visible = false;
    } else if (mpConfig?.mode === "showdown") {
      mp.disconnect();
      mpConfig = null;
    } else if (state.takedownMode) {
      state.takedownMode = false;
      state.tdBoss = null;
      tdHud.classList.add("hidden");
      audio.play("close");
    tdMapOverlay.classList.add("hidden");
      tdMapOpen = false;
      state.running = false;
      state.gameOver = true;
      state.players.forEach(disposeFighter);
      state.players = [];
      state.projectiles.forEach((p) => disposeSceneObject(p.mesh));
      state.projectiles = [];
      state.effects.forEach((effect) => disposeSceneObject(effect.mesh, {
        disposeMaps: effect.type === "damagePopup" || effect.type === "emote",
      }));
      state.effects = [];
  state.splashAccum = {};
    } else if (state.chopWoodMode) {
      if (mpConfig?.mode === "chopwood") {
        mp.disconnect();
        mpConfig = null;
      }
      state.chopWoodMode = false;
      state.teams = null;
      state.playerTeam = null;
      chopWoodMapGroup.visible = false;
      cwHud.classList.add("hidden");
      state.running = false;
      state.gameOver = true;
      state.players.forEach(disposeFighter);
      state.players = [];
      state.projectiles.forEach((p) => disposeSceneObject(p.mesh));
      state.projectiles = [];
      state.effects.forEach((effect) => disposeSceneObject(effect.mesh, {
        disposeMaps: effect.type === "damagePopup" || effect.type === "emote",
      }));
      state.effects = [];
  state.splashAccum = {};
    }
    // 모드별 분기에서 빠져도 다시 시작 시 이전 경기 객체가 남지 않도록 공통 정리한다.
    state.running = false;
    state.gameOver = true;
    state.mouseHeld = false;
    state.players.forEach(disposeFighter);
    state.players = [];
    state.projectiles.forEach((projectile) => disposeSceneObject(projectile.mesh));
    state.projectiles = [];
    state.effects.forEach((effect) => disposeSceneObject(effect.mesh, {
      disposeMaps: effect.type === "damagePopup" || effect.type === "emote",
    }));
    state.effects = [];
    state.goldRushItems.forEach((item) => disposeSceneObject(item.mesh));
    state.goldRushItems = [];
    state.malfunctionZones.forEach((zone) => disposeSceneObject(zone.mesh));
    state.malfunctionZones = [];
    state.ivoryZones.forEach((zone) => disposeSceneObject(zone.mesh));
    state.ivoryZones = [];
    state.mintZones.forEach((zone) => disposeSceneObject(zone.mesh));
    state.mintZones = [];
    state.splashAccum = {};
    state.scheduledHits = [];
    state.deathOrder = [];
    battleMapGroup.visible = false;
    trainingMapGroup.visible = false;
    chopWoodMapGroup.visible = false;
    takedownMapGroup.visible = false;
    clearBattleMap();
    stopAllBgm();
    showLobby();
  });

  mobileAttackButton.addEventListener("pointerdown", async (event) => {
    event.preventDefault();
    await initAudio();
    if (state.running) state.mouseHeld = true;
  });
  mobileAttackButton.addEventListener("pointerup", () => {
    if (state.mouseHeld && state.running) {
      state.mouseHeld = false;
      beginAttack(getPlayer());
    } else {
      state.mouseHeld = false;
    }
  });
  mobileAttackButton.addEventListener("pointercancel", () => { state.mouseHeld = false; });
  ultimateButton.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    if (!state.running) return;
    state.ultimateAiming = true; state.ultimateTouchAim = false;
    ultimateButton.setPointerCapture(event.pointerId);
  });
  ultimateButton.addEventListener("pointermove", (event) => {
    if (!state.ultimateAiming) return;
    state.mouse.screenX = event.clientX; state.mouse.screenY = event.clientY; state.ultimateTouchAim = true;
  });
  ultimateButton.addEventListener("pointerup", () => {
    if (!state.ultimateAiming) return;
    state.ultimateAiming = false; tryUseUltimate(); state.ultimateTouchAim = false;
  });
  ultimateButton.addEventListener("pointercancel", () => { state.ultimateAiming = false; state.ultimateTouchAim = false; seasonUltimateAim.hide(); });
  window.addEventListener("blur", () => { for (const code of Object.keys(state.keyState)) state.keyState[code] = false; state.ultimateAiming = false; state.ultimateTouchAim = false; seasonUltimateAim.hide(); });
}


// Soccer Kick roles for each team's bots: the nearest bot goes behind the ball and kicks it, the next supports
// up the field, and the rest guard their half. Only non-chasers stop to fight an enemy that comes close.
function soccerBotGoal(f,target){
 const ball=state.soccerBall.position,dir=f.team==='blue'?1:-1,W=SOCCER_FIELD_HALF_WIDTH-1.5,L=SOCCER_FIELD_HALF_LENGTH-1.5;
 const inField=(x,z)=>({x:THREE.MathUtils.clamp(x,-W,W),z:THREE.MathUtils.clamp(z,-L,L)}),ballDistance=b=>Math.hypot(ball.x-b.mesh.position.x,ball.z-b.mesh.position.z);
 const bots=state.players.slice(0,6).filter(b=>!b.dead&&b.team===f.team&&!b.isPlayer&&!b.isNetworkPlayer).sort((a,b)=>ballDistance(a)-ballDistance(b)||a.id-b.id),role=bots.indexOf(f);
 if(role===0){const gx=-ball.x,gz=dir*(SOCCER_FIELD_HALF_LENGTH+5)-ball.z,length=Math.hypot(gx,gz)||1;return inField(ball.x-gx/length*.9,ball.z-gz/length*.9);}
 if(target&&Math.hypot(target.x-f.mesh.position.x,target.z-f.mesh.position.z)<5)return target;
 return role===1?inField(ball.x+(ball.x>0?-8:8),ball.z+dir*7):inField(ball.x*.35,-dir*L*.55+ball.z*.35);
}
let seasonCombat=null,seasonCombatVisuals=null,salmonCombatVisuals=null,seasonSkinEffects=null,seasonSkinEffectsTime=0;
// Skin tier effects follow the equipped skin rarity (rare look only → legendary ambient).
const fighterGround=f=>new THREE.Vector3(f.mesh.position.x,0,f.mesh.position.z);
function getSeasonCombat(){
 if(seasonCombat)return seasonCombat;
 seasonCombatVisuals=createSeasonCombatVisuals(scene,CHARACTERS);salmonCombatVisuals=createSalmonVisuals(scene,()=>0);if(CURRENT_SEASON==="beta8")seasonSkinEffects=createSkinEffects(scene);
 seasonCombat=createMainSeasonCombat(CHARACTERS,{
  fighters:()=>state.players,time:()=>state.gameTime,
  blocked:(x,z,r)=>(state.soccerMode&&(Math.abs(x)>SOCCER_FIELD_HALF_WIDTH-r||Math.abs(z)>SOCCER_FIELD_HALF_LENGTH-r))||state.solids.some(s=>Math.abs(x-s.x)<(s.halfW??s.width/2)+r&&Math.abs(z-s.z)<(s.halfD??s.depth/2)+r)||state.lakeRects.some(s=>Math.abs(x-s.x)<s.width/2+r&&Math.abs(z-s.z)<s.depth/2+r),
  bushAt:(x,z)=>state.bushes.some(b=>Math.hypot(x-b.x,z-b.z)<(b.radius??2)),
  destination:(f,target)=>{
   let goal=target;if(state.soccerMode&&state.soccerBall)goal=soccerBotGoal(f,target);else if(state.gemGrabMode&&gemTeamCount(f.team)>=10)goal={x:0,z:f.team==='a'?15:-15};else if(state.goldRushMode&&!state.soccerMode&&state.goldRushItems.length){const item=[...state.goldRushItems].sort((a,b)=>Math.hypot(a.x-f.mesh.position.x,a.z-f.mesh.position.z)-Math.hypot(b.x-f.mesh.position.x,b.z-f.mesh.position.z))[0];goal={x:item.x,z:item.z};}
   return state.eventMapLayout?navigateEventMap(state.eventMapLayout,{x:f.mesh.position.x,z:f.mesh.position.z},goal):goal;
  },
  aim:f=>f.isNetworkPlayer?f.seasonAimPoint:f.isPlayer&&(!state.mobileMove.active||state.ultimateTouchAim)&&["ivory","mint","yellow","purple","salmon"].includes(f.characterType)?{x:mouseAimWorld.x,z:mouseAimWorld.z}:null,
  automatic:f=>!state.chopWoodMode&&!state.takedownMode&&(!mpConfig||mpConfig.isHost),
  allowRevives:()=>!state.knockoutMode,
  damage:(target,amount,source)=>{if(!mpConfig||mpConfig.isHost)applyDamage(target,amount,source,true,false,true);},
  heal:(f,hp,revive)=>{if(mpConfig&&!mpConfig.isHost)return;f.health=hp;if(revive){f.dead=false;f.mesh.visible=true;f.shadow.visible=true;f.healthBar.visible=true;f.respawnAt=0;}},
  event:e=>{const f=e.owner?.fighter;if(e.type==='heal'&&f?.isPlayer&&e.target?.fighter!==f)recordSeasonQuestStat('healing',e.amount);if(seasonSkinEffects&&f?.skinId&&['attack','ultimate'].includes(e.type)&&!e.miss)seasonSkinEffects.burst(f.characterType,f.skinId,e.type==='attack'?'basic':'ultimate',fighterGround(f));if(e.type==='attack'&&f&&['red','crimson'].includes(f.characterType))createAttackEffect(f,0);if(e.type==='ultimate'&&f?.isPlayer)audio.play('attack');if(mpConfig?.isHost&&f&&!f.isPlayer&&!f.isNetworkPlayer&&['attack','ultimate'].includes(e.type))mp.relay(e.type==='attack'?'S7_ATTACK':'S7_ULTIMATE',{id:f.syncId??f.id,yaw:Math.PI/2-e.owner.angle});},
  render:world=>{seasonCombatVisuals.sync(world);salmonCombatVisuals.update(world);if(seasonSkinEffects){const dt=Math.max(0,Math.min(.1,world.time-seasonSkinEffectsTime));seasonSkinEffectsTime=world.time;seasonSkinEffects.update(dt,state.players.filter(f=>f.skinId).map(f=>({key:f,characterId:f.characterType,skinId:f.skinId,position:fighterGround(f),visible:!f.dead&&f.mesh.visible})));}},clear:()=>{seasonCombatVisuals.clear();salmonCombatVisuals.clear();seasonSkinEffects?.clear();seasonSkinEffectsTime=0;},
 });return seasonCombat;
}
// Salmon ships one GLB with idle and in-place walk clips. The shared rig builder plays the first clip,
// so expose the walk loop first; standing still holds its first frame like the other rigs.
const salmonModelEntry={loop:null,requested:false};
function ensureSalmonModelLoading(){
 if(salmonModelEntry.requested)return salmonModelEntry;salmonModelEntry.requested=true;
 _glbLoader.load('./assets/3d/salmon/normal/salmon-preview.glb?v=4',(gltf)=>{
  const walk=gltf.animations.find(c=>c.name==='Salmon_Walk_InPlace');
  salmonModelEntry.loop={...gltf,animations:walk?[walk,...gltf.animations.filter(c=>c!==walk)]:gltf.animations};
  refreshLoadedPreviewCharacter('salmon');if(frontModelCharType==='salmon')setupFrontModel('salmon');
  for(const f of state.players){if(f.characterType!=='salmon'||f.mesh.userData.isGlbModel)continue;const old=f.mesh,replacement=createStickman(CHARACTERS.salmon.color,null,false,!f.isPlayer);replacement.position.copy(old.position);replacement.rotation.copy(old.rotation);replacement.visible=old.visible;if(f.healthBar)replacement.add(f.healthBar);if(f.nameLabel)replacement.add(f.nameLabel);if(f.teamMarker)replacement.add(f.teamMarker);scene.remove(old);scene.add(replacement);f.mesh=replacement;f.bodyMaterials=replacement.userData.bodyMaterials;}
 });return salmonModelEntry;
}
const season7NormalModels=new Map();
function ensureSeason7NormalLoading(id){
 let entry=season7NormalModels.get(id);if(entry)return entry;entry={loop:null};season7NormalModels.set(id,entry);
 const name=id==='crystal'?'crystal-walk':'walk-m1s';
 _fbxLoader.load('./assets/3d/'+id+'/normal/'+name+'.fbx?v=1',(asset)=>{entry.loop=prepareSeason6SkinFbx(asset);refreshLoadedPreviewCharacter(id);if(frontModelCharType===id)setupFrontModel(id);for(const f of state.players){if(f.characterType!==id||f.skinId||f.mesh.userData.isGlbModel)continue;const old=f.mesh,replacement=createStickman(CHARACTERS[id].color,null,false,!f.isPlayer);replacement.position.copy(old.position);replacement.rotation.copy(old.rotation);replacement.visible=old.visible;if(f.healthBar)replacement.add(f.healthBar);if(f.nameLabel)replacement.add(f.nameLabel);if(f.teamMarker)replacement.add(f.teamMarker);scene.remove(old);scene.add(replacement);f.mesh=replacement;f.bodyMaterials=replacement.userData.bodyMaterials;}});return entry;
}

function gemTeamCount(team){return state.players.filter(f=>f.team===team&&!f.dead).reduce((sum,f)=>sum+(f.goldCount??0),0);}
// ── KNOCKOUT (Season 8): local 3v3, best of three rounds, no in-round respawns ──
// Team a (the local player's team) starts at the bottom of the fixed camera (+z) and pushes up the screen.
const KNOCKOUT_SPAWNS={a:[[-6,15],[0,15],[6,15]],b:[[-6,-15],[0,-15],[6,-15]]};
const knockoutBgm=new Audio("./assets/beta8-the-midnight-gambit.mp3?v=1");knockoutBgm.loop=true;
function knockoutText(ko,en){return currentLang==="en"?en:ko;}
function placeKnockoutTeams(){
 const fighters=knockoutFighters();
 fighters.forEach((f,i)=>{const team=state.championsDuel?(i?'b':'a'):i<3?'a':'b',[x,z]=KNOCKOUT_SPAWNS[team][state.championsDuel?1:i%3];
  Object.assign(f,{dead:false,health:f.maxHealth,ammo:f.maxAmmo,respawnAt:0,invulnerableUntil:0,mintIce:0,mintFrozenUntil:0,blueDash:null,blueKnockback:null,shockUntil:0,seasonUltimateCharge:0,[`${f.characterType}UltimateCharge`]:0});
  f.mesh.position.set(x,1.85,z);f.shadow.position.set(x,.04,z);f.yaw=team==='a'?Math.PI:0;f.mesh.visible=true;f.shadow.visible=true;f.healthBar.visible=true;});
 // Recreate engine actors so charge, statuses, projectiles, fields and Salmon devices reset.
 seasonCombat?.clear();
 state.projectiles.forEach(p=>disposeSceneObject(p.mesh));state.projectiles=[];state.scheduledHits=[];
}
// Fighters in a Knockout match: six for 3v3, two for a Champions 1v1 duel.
function knockoutFighters(){return state.players.slice(0,state.championsDuel?2:6);}
function startMainKnockout(){
 resetGame('knockout');state.knockoutMode=true;state.goldRushMode=true;
 state.players.slice(knockoutFighters().length).forEach(f=>{f.dead=true;f.mesh.visible=false;f.shadow.visible=false;f.healthBar.visible=false;});
 knockoutFighters().forEach((f,i)=>{f.team=state.championsDuel?(i?'b':'a'):i<3?'a':'b';addTeamMarker(f,f.team);});state.playerTeam=getPlayer().team;
 placeKnockoutTeams();
 state.knockoutMatch=createKnockoutMatch(state.gameTime);state.freezeUntil=state.knockoutMatch.until;
 stopAllBgm();if(state.audioEnabled){knockoutBgm.currentTime=0;applyMasterVolume();knockoutBgm.volume=.45*masterVolume;knockoutBgm.play().catch(()=>{});}
 mapNameEl.textContent='KNOCKOUT · '+ui(showdownMapGroup.userData.eventMapName);
}
function updateKnockoutPoison(elapsed,dt){
 const fog=state.knockoutPoison??[];
 if(elapsed<KNOCKOUT_RULES.poisonStarts){fog.forEach(m=>m.visible=false);return;}
 const half=knockoutSafeHalf(elapsed),outer=20,band=Math.max(.01,outer-half),mid=(outer+half)/2;
 [[0,-mid,outer*2,band],[0,mid,outer*2,band],[-mid,0,band,half*2],[mid,0,band,half*2]].forEach(([x,z,w,d],i)=>{const m=fog[i];if(!m)return;m.visible=band>.05;m.position.set(x,.6,z);m.scale.set(w,1,Math.max(.01,d));});
 if(mpConfig&&!mpConfig.isHost)return;
 for(const f of knockoutFighters()){if(f.dead)continue;const p=f.mesh.position;if(Math.abs(p.x)>half||Math.abs(p.z)>half)applyDamage(f,f.maxHealth*.1*dt,null,true,false,true);}
}
function updateMainKnockout(dt){
 const m=state.knockoutMatch;if(!m)return;
 const event=advanceKnockout(m,knockoutFighters(),state.gameTime);
 if(event==='round-end'){
  state.freezeUntil=m.until+KNOCKOUT_RULES.countdown;
  showKnockoutAnnounce(m.lastWinner?(m.lastWinner===state.playerTeam?knockoutText('라운드 승리!','Round won!'):knockoutText('라운드 패배','Round lost')):knockoutText('무승부 · 점수 없음','Draw · no point'));
 }
 if(event==='next-round'){placeKnockoutTeams();state.freezeUntil=m.until;showKnockoutAnnounce(knockoutText(`라운드 ${m.round}`,`Round ${m.round}`));}
 if(event==='match-end'){finishMainKnockout();return;}
 const fighting=m.phase==='fighting';
 updateKnockoutPoison(fighting?state.gameTime-m.startedAt:0,dt);
 survivorsLabel.textContent=knockoutHudText();
}
function knockoutHudText(){
 const m=state.knockoutMatch;if(!m)return 'KNOCKOUT';
 const alive=team=>knockoutFighters().filter(f=>f.team===team&&!f.dead).length;
 const mine=state.playerTeam,theirs=mine==='a'?'b':'a';
 const clockText=m.phase==='fighting'?formatTime(Math.max(0,KNOCKOUT_RULES.roundSeconds-(state.gameTime-m.startedAt))):String(Math.ceil(Math.max(0,m.until-state.gameTime)));
 return `R${m.round} · ${knockoutText('아군','ALLY')} ${m.wins[mine]} : ${m.wins[theirs]} ${knockoutText('적','ENEMY')} · ${alive(mine)}v${alive(theirs)} · ${clockText}`;
}
function showKnockoutAnnounce(text){
 showdownAnnounceEl.textContent=text;showdownAnnounceEl.classList.remove('hidden','showdown-pop');void showdownAnnounceEl.offsetWidth;showdownAnnounceEl.classList.add('showdown-pop');
 setTimeout(()=>showdownAnnounceEl.classList.add('hidden'),1800);
}
function finishMainKnockout(){
 if(state.gameOver)return;state.gameOver=true;state.running=false;knockoutBgm.pause();
 state.knockoutPoison?.forEach(m=>m.visible=false);
 const m=state.knockoutMatch,won=m.winner===state.playerTeam,mine=state.playerTeam,theirs=mine==='a'?'b':'a';
 finishMainChampionsMatch({won,draw:!m.winner,abandoned:false});
 const {coinsEarned,betaCreditsEarned}=recordGameResult(won?1:10);
 resultTitle.textContent=won?knockoutText('KNOCKOUT 승리!','KNOCKOUT Victory!'):knockoutText('KNOCKOUT 패배','KNOCKOUT Defeat');
 resultBody.textContent=knockoutText(`2라운드 선승 · 최종 ${m.wins[mine]} : ${m.wins[theirs]}`,`First to two rounds · Final ${m.wins[mine]} : ${m.wins[theirs]}`);
 resultStats.textContent=knockoutText(`코인 +${coinsEarned}`,`Coins +${coinsEarned}`)+(betaCreditsEarned?` · ★ ${betaCreditsEarned}`:'');
 resultStreak.style.display='none';resultOverlay.style.display='flex';document.exitPointerLock?.();
}
function startMainGemGrab(){
 resetGame('gemGrab');state.gemGrabMode=true;state.goldRushMode=true;state.freezeUntil=3;state.gemEscapeTeam=null;state.gemEscapeAt=0;state.gemEscape={a:null,b:null};state.gemStartedAt=3;state.gemNextSpawnAt=3+GEM_GRAB_RULES.firstSpawnDelay;
 state.players.slice(6).forEach(f=>{f.dead=true;f.mesh.visible=false;f.shadow.visible=false;f.healthBar.visible=false;});
 state.players.slice(0,6).forEach((f,i)=>{f.team=i<3?'a':'b';f.goldCount=0;f.mesh.position.set((i%3-1)*6,1.85,i<3?15:-15);f.yaw=i<3?Math.PI:0;f.shadow.position.set(f.mesh.position.x,.04,f.mesh.position.z);addTeamMarker(f,f.team);});state.playerTeam=getPlayer().team;
 const altar=new THREE.Mesh(new THREE.CylinderGeometry(2,2.4,.4,24),new THREE.MeshStandardMaterial({color:0x9d733b,emissive:0xaa38cc,emissiveIntensity:.2}));altar.position.y=.2;showdownMapGroup.add(altar);
 stopAllBgm();gemGrabBgm.currentTime=0;gemGrabBgm.play().catch(()=>{});mapNameEl.textContent='GEM GRAB · '+ui(showdownMapGroup.userData.eventMapName);
}
function updateMainGemGrab(dt){
 if(state.gameTime>=state.gemNextSpawnAt&&state.goldRushItems.length+gemTeamCount("a")+gemTeamCount("b")<GEM_GRAB_RULES.maxInPlay){spawnGoldRushPickup(0,0);state.gemNextSpawnAt=state.gameTime+GEM_GRAB_RULES.spawnInterval;}
 for(let i=state.goldRushItems.length-1;i>=0;i--){const item=state.goldRushItems[i];item.mesh.rotation.y+=dt*3;const f=state.players.find(f=>!f.dead&&Math.hypot(f.mesh.position.x-item.x,f.mesh.position.z-item.z)<=GEM_GRAB_RULES.pickupRange);if(f){f.goldCount=(f.goldCount??0)+1;disposeSceneObject(item.mesh);state.goldRushItems.splice(i,1);}}
 const a=gemTeamCount('a'),b=gemTeamCount('b');let escaped=gemEscapeResult(state.gemEscape,{a,b},state.gameTime);const ta=state.gemEscape.a,tb=state.gemEscape.b,leader=ta!=null&&(tb==null||ta<=tb)?'a':tb!=null?'b':null;state.gemEscapeTeam=leader;state.gemEscapeAt=leader?state.gemEscape[leader]:0;
 const timedOut=state.gameTime-state.gemStartedAt>=GEM_GRAB_RULES.matchSeconds;if(timedOut)escaped=a>b?'a':b>a?'b':null;
 document.body.classList.toggle('temple-countdown-final',!!leader&&state.gameTime-state.gemEscapeAt>=12);
 if(escaped||timedOut){const won=escaped===state.playerTeam;finishMainChampionsMatch({won,draw:!escaped,abandoned:false});const winner=won?getPlayer():escaped?state.players.find(f=>f.team===escaped):null;finishGoldRush(winner);resultTitle.textContent=timedOut&&!escaped?ui("시간 종료 · 무승부"):won?ui("유적 탈출 성공!"):ui("유적 탈출 실패");resultBody.textContent=timedOut?ui("경기 시간이 종료됐습니다."):(won?ui("아군 팀이 젬 10개 이상을 확보하고 15초를 버텼습니다."):ui("적 팀이 젬 10개 이상을 확보하고 15초를 버텼습니다."));resultStats.textContent+=(currentLang==='en'?' · Allied gems ':' · 아군 젬 ')+gemTeamCount(state.playerTeam)+(currentLang==='en'?' · Enemy gems ':' · 적 젬 ')+gemTeamCount(state.playerTeam==='a'?'b':'a');document.body.classList.remove('temple-countdown-final');gemGrabBgm.pause();}
}
const supplementalAttackAim=createAimGuide(THREE,scene);
const seasonUltimateAim=createAimGuide(THREE,scene,0xffdf65);
const season7AttackAim=new THREE.Group();
for(const geometry of [new THREE.PlaneGeometry(1,.04),new THREE.CircleGeometry(1,32,-Math.PI/6,Math.PI/3)]){const mesh=new THREE.Mesh(geometry,new THREE.MeshBasicMaterial({color:0xc9a7f5,transparent:true,opacity:.2,depthWrite:false,side:THREE.DoubleSide}));mesh.rotation.x=-Math.PI/2;if(season7AttackAim.children.length===0)mesh.position.x=.5;season7AttackAim.add(mesh);}scene.add(season7AttackAim);season7AttackAim.visible=false;
// ── Main Champions (own event, separate from the beta Champions) ──
const mainChampionsOverlay = document.getElementById("main-champions-overlay");
const mainChampions = createMainChampions({
  title: document.getElementById("main-champions-title"),
  content: document.getElementById("main-champions-content"),
  name: (id) => displayName(id),
  notify: (message) => showToast(message),
  onPlay: playMainChampions,
  onState: grantMainChampionsReward,
});
function openMainChampions() { mainChampionsOverlay.classList.remove("hidden"); void mainChampions.render(); }
function closeMainChampions() { mainChampionsOverlay.classList.add("hidden"); }
document.getElementById("main-champions-toggle")?.addEventListener("click", openMainChampions);
document.getElementById("main-champions-close")?.addEventListener("click", closeMainChampions);
mainChampionsOverlay.addEventListener("click", (event) => { if (event.target === mainChampionsOverlay) closeMainChampions(); });
window.addEventListener("keydown", (event) => { if (event.key === "Escape" && !mainChampionsOverlay.classList.contains("hidden")) closeMainChampions(); });
// Plays a Champions match with the ticket's character (owned or not); the lobby character comes back afterwards.
async function playMainChampions(ticket) {
  mainChampions.begin(ticket, state.selectedCharacter);
  state.championsTicket = ticket;
  state.championsDuel = ticket.mode === "duel" ? ticket.opponent : null;
  state.selectedCharacter = ticket.character;
  closeMainChampions();
  try {
    await initAudio();
    if (ticket.mode === "gemGrab") startMainGemGrab();
    else if (ticket.mode === "soccer") startSoccerKick();
    else startMainKnockout();
    // Team modes report all six fighters; the player's side is always "a".
    if (!state.championsDuel) mainChampions.setParticipants(championsSlots().map(({ id, f }) => ({ id, character: f.characterType, team: f.team === state.playerTeam ? "a" : "b" })));
  } catch (error) {
    finishMainChampionsMatch({ won: false, draw: false, abandoned: true });
    showLobby();
    showToast(error.message);
  }
}
// The six fighters of a team match by slot: the player, then AI 1-5.
function championsSlots() { let ai = 0; return state.players.slice(0, 6).map((f) => ({ id: f.isPlayer ? "player" : `ai-${++ai}`, f })); }
function finishMainChampionsMatch(outcome) {
  if (!state.championsTicket) return;
  const player = getPlayer();
  const ticket = mainChampions.finish({ ...outcome, damage: player?.damageDealt ?? 0, kills: player?.matchKills ?? 0,
    participants: championsSlots().map(({ id, f }) => ({ id, damage: f.damageDealt ?? 0, kills: f.matchKills ?? 0 })) });
  state.selectedCharacter = ticket?.previousCharacter ?? state.selectedCharacter;
  state.championsTicket = null; state.championsDuel = null; state.championsLastMatch = true;
  if (!outcome.abandoned) {
    const account = loadAccount();
    if (account && account.mainChampionsParticipated !== MAIN_CHAMPIONS.id) { account.mainChampionsParticipated = MAIN_CHAMPIONS.id; saveAccount(account); }
  }
}
// Once the event is over, everyone who finished a Champions match gets the champion's crown skin.
function grantMainChampionsReward(snapshot) {
  if (snapshot?.phase !== "complete" || !snapshot.champion) return;
  const account = loadAccount();
  if (!account || account.mainChampionsParticipated !== MAIN_CHAMPIONS.id) return;
  const skin = mainChampionsCrownSkin(snapshot.champion);
  account.ownedSkins ??= [];
  if (account.ownedSkins.includes(skin)) return;
  account.ownedSkins.push(skin); saveAccount(account);
  showToast(`🏆 챔피언스 우승 ${displayName(snapshot.champion)} · 「챔피언스 왕관」 스킨을 받았습니다!`);
}
if (Date.now() >= MAIN_CHAMPIONS.start) void mainChampions.refresh();
createLights();
createMap(MAP_POOL[0]);
createTrainingMap();
createShowdownThemeMap();
setupInput();
animate();
rebuildAmmoPips();
updateHud();
applyLanguage();
showLobby();
applySeasonVisibility();
updateRegularEventStatus();
setInterval(updateRegularEventStatus, 1000);
preloadCharacterModels();
modelLoading.ready();

