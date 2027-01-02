# Colors 오디오 용어집

게임 기획, 개발 요청, 코드에서 오디오 이름을 일관되게 사용하기 위한 기준 문서다.

## 베타 시즌 9 (챔피언스) 음악 — 2026-11-01

기본 베타 페이지(`beta-season.html`)의 음악. 신곡 5곡을 쓰고, 신곡이 없는 이벤트는 시즌 8 곡을 다시 재생한다.

| 장면 | 음원 |
|---|---|
| 로비 | `assets/beta9-the-final-ascent.mp3` (신곡) |
| 녹아웃 | `assets/beta9-one-round-remains.mp3` (신곡) |
| 사커 킥 | `assets/beta9-the-final-kick.mp3` (신곡) |
| 젬 그랩 | `assets/beta9-gilded-apex.mp3` (신곡) |
| 찹 우드 | `assets/beta9-victory-at-timber-peak.mp3` (신곡) |
| 쇼다운 | `assets/beta8-graveyard-gambit.mp3` (시즌 8 재사용) |
| 골드 러시 | `assets/beta8-vault-of-the-greedy-phantom.mp3` (시즌 8 재사용) |
| 훈련장 | `assets/beta8-violet-courtyard-study.mp3` (시즌 8 재사용) |

현재 메인(시즌 8)과 기본 베타에서 재생되지 않는 지난 곡은 `assets/unused/`로 옮겼다. 지난 시즌 테스트 페이지(`?test=beta5~7`)와 메인의 지난 시즌 분기는 그 경로를 그대로 가리킨다.

## 정식 시즌 1-4 음악 — 2027-01-02

2027-03-16 00:00(KST)부터 나온다. 원곡 앞뒤의 무음(2~3초)을 재인코딩 없이 잘라 반복이 끊기지 않게 했다.

| 장면 | 음원 |
|---|---|
| 로비 | `assets/official-sunlight-on-the-stalls.mp3` |
| 젬 그랩·핫 존 | `assets/official-bazaar-sprint.mp3` |
| 녹아웃·찹 우드 | `assets/official-petals-under-steel.mp3` |
| 쇼다운·사커 킥·골드 러쉬·훈련장 | 1-3과 같다 |

## 정식 시즌 1-3 음악 — 2026-12-28

2027-01-31 00:00(KST)부터 나온다. 원곡 끝의 무음(약 2.5초)을 잘라 반복이 끊기지 않게 했다.

| 장면 | 음원 |
|---|---|
| 로비 | `assets/official-gearbox-carnival.mp3` |
| 녹아웃·쇼다운(쇼다운+ 포함) | `assets/official-iron-pendulum.mp3` |
| 사커 킥 | `assets/official-anvil-brass-blitz.mp3` |
| 젬 그랩 | `assets/official-center-court-rush.mp3` (1-2 재사용) |
| 골드 러쉬 | `assets/unused/beta2-lobby-bgm.mp3` (베타 시즌 2 로비 곡, 30초 반복. 폴더 이름과 달리 쓰는 파일이니 지우지 않는다) |
| 찹 우드·핫 존 | `assets/official-ring-tempo.mp3` (1-2 재사용) |
| 훈련장 | `assets/beta8-violet-courtyard-study.mp3` |

## 시즌별 로비 BGM 연결

2026-09-16 코드와 로컬 MP3 확인 기준이다. 전투 BGM은 로비 BGM과 별도로 선택한다.

| 환경·시즌 | 음원 |
|---|---|
| 메인 베타 1·3 | `assets/unused/beta-lobby-bgm.mp3` 공통 사용 |
| 메인 베타 2 | `assets/unused/beta2-lobby-bgm.mp3` |
| 메인 베타 4 | `assets/unused/beta4-rooftop-motion.mp3` |
| 메인·테스트 베타 5 | `assets/unused/beta5-clockwork-midway.mp3` |
| 테스트 베타 6 | `assets/unused/beta6-high-noon-tide.mp3` |
| 테스트 베타 7 | `assets/unused/beta7-beneath-sun-bleached-stone.mp3` |
| 테스트 베타 8 | 전용 음원 미등록, 베타 6 음원 공유 |

테스트 페이지의 젬 그랩 경기 중에는 전용 음악 `assets/unused/beta7-before-the-vault-closes.mp3`가 흐르고, 경기가 끝나면 로비 음악으로 돌아간다.

테스트 페이지는 지원되지 않는 시즌 쿼리도 실제 활성 시즌인 베타 6과 같은 음악을 선택한다. 메인에서는 시즌 5 음악에도 전체 볼륨·음소거·전투 진입 시 일시 정지가 적용된다.

## 가장 중요한 구분

| 구분 | 뜻 | 재생 방식 |
|---|---|---|
| BGM | 일정 시간 계속 흐르는 배경 음악 | MP3 파일 반복 재생 |
| SFX | 사건이 발생할 때 짧게 한 번 나오는 효과음 | Web Audio 실시간 합성 |
| 스팅어 | 장면 전환이나 중요한 순간을 알리는 매우 짧은 음악형 효과음 | 현재는 SFX로 합성 |
| 루프 | 음악이 끝나면 처음부터 다시 재생되는 설정 | `Audio.loop = true` |
| 오디오 활성화 | 브라우저 정책상 사용자가 화면을 한 번 누른 뒤 소리를 재생할 수 있는 상태 | `state.audioEnabled` |

## 공식 BGM 명칭

앞으로 요청할 때는 아래의 **권장 이름**을 사용한다.

| 권장 이름 | 코드 이름 | 파일 | 음량 | 시작 조건 | 종료 조건 |
|---|---|---|---:|---|---|
| 로비 BGM | `lobbyBgm` | `assets/unused/lobby-bgm.mp3` | 30% | 오디오가 활성화된 상태에서 로비 진입 | 전투·훈련 진입 |
| 쇼다운 전투 BGM | `showdownBgm` | `assets/unused/showdown-bgm.mp3` | 35% | 쇼다운 경기 시작 | 생존자 2명 또는 경기 종료 |
| 최후의 쇼다운 BGM | `showdownMusic` | `assets/showdown-theme.mp3` | 60% | 생존자가 정확히 2명이 되는 순간 | 경기 종료 또는 로비 이동 |

### 혼동하기 쉬운 표현

- `쇼다운 전투 BGM`은 쇼다운 모드의 평상시 전투 음악이다.
- `최후의 쇼다운 BGM`은 쇼다운 모드에서 마지막 2명이 남았을 때 바뀌는 음악이다.
- 코드의 `showdownMusic`이라는 이름은 모호하므로 기획 대화에서는 **최후의 쇼다운 BGM**이라고 부른다.
- 현재 별도의 `승리 BGM` MP3는 없다. 승리 때 들리는 소리는 짧은 **승리 SFX**다.

## 주요 SFX 명칭

| 권장 이름 | 코드 호출 | 발생 조건 | 길이/성격 |
|---|---|---|---|
| 게임 시작 SFX | `audio.play("gameStart")` | 쇼다운·찹우드·테이크다운·훈련 시작 | 약 0.3초 상승음 |
| 최후의 쇼다운 스팅어 | `audio.play("showdownStart")` | 생존자가 정확히 2명이 되는 순간 | 약 0.7초 긴장음 |
| 승리 SFX | `audio.play("win")` | 쇼다운 1위 또는 찹우드 승리 | 약 0.8초 상승 팡파르 |
| 패배 SFX | `audio.play("lose")` | 플레이어 사망 또는 모드 패배 | 약 0.7초 하강음 |
| 매칭 발견 SFX | `audio.play("matchFound")` | 방 참가자 입장 | 짧은 확인음 |
| 카운트다운 SFX | `audio.play("countdownTick")` | 시작 카운트 숫자가 바뀔 때 | 짧은 비프음 |
| 자기장 축소 SFX | `audio.play("zoneShrink")` | 자기장 단계 전환 | 하강 경고음 |
| 자기장 피해 경고 SFX | `audio.play("warning")` | 플레이어가 자기장 밖에 있을 때 | 반복 경고음 |
| 처치 SFX | `audio.play("kill")` | 플레이어가 관여한 처치 | 짧은 처치 확인음 |
| 피격 SFX | `audio.play("damaged")` | 로컬 플레이어가 피해를 받음 | 둔탁한 하강음 |

## 최후의 쇼다운 전환 순서

생존 인원이 `3명 → 2명`으로 바뀌는 프레임에 다음 순서로 실행된다.

1. `쇼다운 전투 BGM` 정지
2. `최후의 쇼다운 스팅어` 1회 재생
3. `최후의 쇼다운 BGM`을 처음부터 반복 재생
4. 화면에 쇼다운 안내 문구를 약 1.8초 표시

## 결과 연출 용어

| 용어 | 뜻 |
|---|---|
| 1위 확정 | 마지막 생존자가 결정된 순간 |
| 우승 줌 | 우승 캐릭터를 약 2초간 가까이 보여주는 카메라 연출 |
| 결과 대기 | 우승 줌 또는 사망 연출이 끝나기 전 결과창을 숨기는 시간 |
| 결과창 | 순위, 트로피 변화, 코인, 피해량을 표시하는 화면 |
| AI 우승 연출 | 플레이어가 2위이고 AI가 1위일 때 AI에게 적용하는 우승 줌 |

## 요청 문장 예시

- "로비 BGM 음량을 20%로 줄여줘."
- "쇼다운 전투 BGM을 다른 파일로 교체해줘."
- "생존자 2명부터 최후의 쇼다운 BGM을 재생해줘."
- "최후의 쇼다운 스팅어를 0.5초로 줄여줘."
- "승리 SFX가 우승 줌 시작과 동시에 나오게 해줘."

`쇼다운 음악`, `시작 음악`, `승리 음악`처럼 여러 의미로 해석될 수 있는 표현 대신 위 권장 이름을 사용한다.
