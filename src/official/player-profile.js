// 로비 「내 정보」: 이 브라우저에 저장하는 닉네임과 플레이어 ID (서버 계정이 아님, 다른 기기와 공유되지 않음).
export const NICKNAME_MAX = 12;
const ID_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const ID_PATTERN = /^[A-HJ-NP-Z2-9]{4}-[A-HJ-NP-Z2-9]{4}$/;
export const cleanNickname = value => typeof value === 'string' ? value.replace(/\s+/g, ' ').trim().slice(0, NICKNAME_MAX) : '';
export function makePlayerId(random = Math.random) {
  let id = '';
  for (let i = 0; i < 8; i++) id += ID_CHARS[Math.floor(random() * ID_CHARS.length)];
  return `${id.slice(0, 4)}-${id.slice(4)}`;
}
// Reads the saved profile (or makes one) and writes it back. fallbackNickname: the carried main account's nickname.
export function loadProfile(storage, key, fallbackNickname) {
  let saved = null;
  try { saved = JSON.parse(storage.getItem(key) || 'null'); } catch { saved = null; }
  const profile = {
    id: typeof saved?.id === 'string' && ID_PATTERN.test(saved.id) ? saved.id : makePlayerId(),
    nickname: cleanNickname(saved?.nickname) || cleanNickname(fallbackNickname) || '플레이어',
  };
  try { storage.setItem(key, JSON.stringify(profile)); } catch { /* storage full or blocked: keep it for this visit */ }
  return profile;
}
export function saveProfile(storage, key, profile) {
  try { storage.setItem(key, JSON.stringify(profile)); return true; } catch { return false; }
}
