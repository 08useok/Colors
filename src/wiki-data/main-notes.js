// 메인 시즌 7·8 패치 노트(한·영). 끝난 시즌이라 더 바뀌지 않는다. 원본: main-season8.html + src/LANGS/archive-text.js
export const MAIN_NOTES = [
 {
  "version": [
   "v1.8.10",
   "v1.8.10"
  ],
  "date": "2026.11.27",
  "title": [
   "버그 수정",
   "Bug Fix"
  ],
  "sections": [
   {
    "key": "fix",
    "items": [
     {
      "target": [
       "챔피언스 일정",
       "Champions schedule"
      ],
      "text": [
       "탈락 처리가 늦어지면 그다음 탈락 시각까지 뒤로 밀리던 문제를 수정했습니다. 이제 탈락은 매일 18:10에 처리되고, 늦게 처리되더라도 다음 탈락 시각은 원래 일정대로 유지됩니다.",
       "Fixed an issue where a late elimination pushed back the following one too. Eliminations are now processed at 18:10 every day, and a late one keeps the next on its original schedule."
      ]
     }
    ]
   }
  ]
 },
 {
  "version": [
   "v1.8.9",
   "v1.8.9"
  ],
  "date": "2026.11.26",
  "title": [
   "밸런스",
   "Balance"
  ],
  "sections": [
   {
    "key": "system",
    "items": [
     {
      "target": [
       "체공 무적",
       "Airborne invulnerability"
      ],
      "text": [
       "공중에 떠 있는 동안에는 피해와 상태이상을 받지 않습니다. 퍼플 궁극기 「독성 대도약」으로 뛰어오른 동안, 살몬의 공격에 맞아 떠 있는 동안, 샤르트뢰즈 CC탄의 띄우기로 떠 있는 동안이 해당합니다. 살몬의 착지 피해와 뜨기 전에 걸린 독 피해는 그대로 들어갑니다.",
       "Characters in the air take no damage or crowd control: Purple during Toxic Leap, targets lifted by Salmon's attacks, and targets lifted by Chartreuse's CC round. Salmon's landing damage and poison applied before the lift still apply."
      ]
     }
    ]
   },
   {
    "key": "balance",
    "items": [
     {
      "target": [
       "옐로우",
       "Yellow"
      ],
      "dir": "buff",
      "lines": [
       [
        "체력: 5,800 → 6,800",
        "Health: 5,800 → 6,800"
       ],
       [
        "전기구슬 피해: 2,200 → 2,700",
        "Zappy Orb damage: 2,200 → 2,700"
       ],
       [
        "사거리: 12타일 → 14타일",
        "Range: 12 tiles → 14 tiles"
       ],
       [
        "탄속: 16 → 30",
        "Orb speed: 16 → 30"
       ],
       [
        "판정 크기: 0.4타일 → 1타일",
        "Hit size: 0.4 tiles → 1 tile"
       ],
       [
        "감전 둔화: 25% → 40%",
        "Shock slow: 25% → 40%"
       ],
       [
        "발사 지연: 0.12초 → 없음",
        "Firing delay: 0.12 s → none"
       ]
      ]
     },
     {
      "target": [
       "시안",
       "Cyan"
      ],
      "dir": "buff",
      "lines": [
       [
        "일반 공격 선딜: 0.08초 → 0.04초",
        "Basic attack windup: 0.08 s → 0.04 s"
       ],
       [
        "일반 공격 간격: 0.35초 → 0.3초",
        "Basic attack interval: 0.35 s → 0.3 s"
       ]
      ]
     },
     {
      "target": [
       "샤르트뢰즈",
       "Chartreuse"
      ],
      "dir": "buff",
      "lines": [
       [
        "일반 공격 피해: 1,320 → 1,450",
        "Basic round damage: 1,320 → 1,450"
       ],
       [
        "강화탄 피해: 2,640 → 2,900",
        "Enhanced round damage: 2,640 → 2,900"
       ],
       [
        "탄 크기: 0.3타일 → 0.33타일",
        "Round size: 0.3 → 0.33 tiles"
       ]
      ]
     },
     {
      "target": [
       "크림슨",
       "Crimson"
      ],
      "dir": "buff",
      "lines": [
       [
        "공격 간격: 0.74초 → 0.64초",
        "Attack interval: 0.74 s → 0.64 s"
       ]
      ]
     },
     {
      "target": [
       "살몬",
       "Salmon"
      ],
      "dir": "nerf",
      "lines": [
       [
        "직격 피해: 2,400 → 2,000",
        "Direct hit damage: 2,400 → 2,000"
       ]
      ]
     }
    ]
   }
  ]
 },
 {
  "version": [
   "v1.8.8",
   "v1.8.8"
  ],
  "date": "2026.11.25",
  "title": [
   "버그 수정",
   "Bug Fix"
  ],
  "sections": [
   {
    "key": "fix",
    "items": [
     {
      "target": [
       "레드",
       "Red"
      ],
      "text": [
       "벽 너머의 적에게도 일반 공격 펀치가 맞던 문제를 수정했습니다. 이제 벽에 가려진 적에게는 펀치가 들어가지 않습니다.",
       "Fixed basic-attack punches hitting enemies behind walls. Punches no longer land on enemies behind cover."
      ]
     }
    ]
   }
  ]
 },
 {
  "version": [
   "v1.8.7",
   "v1.8.7"
  ],
  "date": "2026.11.24",
  "title": [
   "버그 수정",
   "Bug Fix"
  ],
  "sections": [
   {
    "key": "fix",
    "items": [
     {
      "target": [
       "퍼플",
       "Purple"
      ],
      "text": [
       "궁극기 「독성 대도약」으로 뛰어오른 동안 기절·빙결 같은 행동 불가 효과를 받아도, 착지하는 순간 바로 풀리던 문제를 수정했습니다. 이제 도약 중에 받은 효과는 원래 시간만큼 유지됩니다.",
       "Fixed stuns and other action locks received during Toxic Leap ending the moment she landed. Effects received mid-air now last their full duration."
      ]
     },
     {
      "target": [
       "크림슨",
       "Crimson"
      ],
      "text": [
       "벽 너머의 적에게도 일반 공격 펀치가 맞던 문제를 수정했습니다. 이제 벽에 가려진 적에게는 펀치가 들어가지 않습니다.",
       "Fixed basic-attack punches hitting enemies behind walls. Punches no longer land on enemies behind cover."
      ]
     }
    ]
   }
  ]
 },
 {
  "version": [
   "v1.8.6",
   "v1.8.6"
  ],
  "date": "2026.11.24",
  "title": [
   "밸런스",
   "Balance"
  ],
  "sections": [
   {
    "key": "balance",
    "items": [
     {
      "target": [
       "레드",
       "Red"
      ],
      "dir": "nerf",
      "lines": [
       [
        "탄약 1발 재장전 시간: 0.9초 → 1.1초",
        "Reload time per ammo: 0.9 s → 1.1 s"
       ]
      ]
     },
     {
      "target": [
       "퍼플",
       "Purple"
      ],
      "dir": "buff",
      "lines": [
       [
        "「독성 대도약」 이륙·착지 중앙 피해: 1,000 → 5,000",
        "Toxic Leap takeoff and landing damage: 1,000 → 5,000"
       ],
       [
        "「독성 대도약」 가시 16발 방향: 사방 → 바라보는 방향 60도 부채꼴",
        "Toxic Leap thorns (16): every direction → 60-degree forward fan"
       ],
       [
        "「독성 대도약」 가시 사거리: 10타일 → 벽에 닿을 때까지",
        "Toxic Leap thorn range: 10 tiles → until they hit a wall"
       ]
      ]
     },
     {
      "target": [
       "시안",
       "Cyan"
      ],
      "dir": "buff",
      "lines": [
       [
        "사거리: 9 → 9.5타일",
        "Range: 9 → 9.5 tiles"
       ],
       [
        "궁극기 「질풍 강타」 사거리: 10 → 10.5타일",
        "Gale Strike range: 10 → 10.5 tiles"
       ]
      ]
     }
    ]
   }
  ]
 },
 {
  "version": [
   "v1.8.5",
   "v1.8.5"
  ],
  "date": "2026.11.22",
  "title": [
   "버그 수정",
   "Bug Fix"
  ],
  "sections": [
   {
    "key": "fix",
    "items": [
     {
      "target": [
       "라벤더",
       "Lavender"
      ],
      "text": [
       "궁극기 사용 중 쓰러져도 향기 장판이 남아 계속 피해를 주던 문제를 수정했습니다. 이제 라벤더가 쓰러지면 장판도 바로 사라집니다.",
       "Fixed her fragrance field lingering and dealing damage after she went down during her ultimate. The field now disappears as soon as she goes down."
      ]
     }
    ]
   }
  ]
 },
 {
  "version": [
   "v1.8.4",
   "v1.8.4"
  ],
  "date": "2026.11.19",
  "title": [
   "밸런스",
   "Balance"
  ],
  "sections": [
   {
    "key": "balance",
    "items": [
     {
      "target": [
       "레드",
       "Red"
      ],
      "dir": "nerf",
      "lines": [
       [
        "체력: 9,000 → 8,000",
        "HP: 9,000 → 8,000"
       ],
       [
        "일반 공격 피해: 2,400 → 2,200",
        "Basic attack damage: 2,400 → 2,200"
       ]
      ]
     },
     {
      "target": [
       "오렌지",
       "Orange"
      ],
      "dir": "nerf",
      "lines": [
       [
        "과즙 피해: 1,170 → 1,000",
        "Juice splash damage: 1,170 → 1,000"
       ]
      ]
     },
     {
      "target": [
       "시안",
       "Cyan"
      ],
      "dir": "buff",
      "lines": [
       [
        "체력: 6,200 → 7,000",
        "HP: 6,200 → 7,000"
       ],
       [
        "알약 피해: 700 → 900",
        "Pill damage: 700 → 900"
       ],
       [
        "사거리: 8.33 → 9타일",
        "Range: 8.33 → 9 tiles"
       ]
      ]
     },
     {
      "target": [
       "민트",
       "Mint"
      ],
      "dir": "buff",
      "lines": [
       [
        "체력: 6,600 → 7,000",
        "HP: 6,600 → 7,000"
       ],
       [
        "아이스크림 탄환 피해: 1,000 → 1,100",
        "Ice cream bullet damage: 1,000 → 1,100"
       ]
      ]
     }
    ]
   }
  ]
 },
 {
  "version": [
   "v1.8.3",
   "v1.8.3"
  ],
  "date": "2026.11.19",
  "title": [
   "버그 수정",
   "Bug Fix"
  ],
  "sections": [
   {
    "key": "fix",
    "items": [
     {
      "target": [
       "사커 킥",
       "Soccer Kick"
      ],
      "text": [
       "봇이 공을 쫓지 않고 몰려다니거나 제자리에 서 있던 문제와, 봇과 플레이어가 골대 뒤로 경기장을 벗어나던 문제를 수정했습니다. 이제 봇이 공을 차고 지원·수비 위치를 나눠 움직입니다.",
       "Fixed bots bunching up or standing still instead of chasing the ball, and bots and players leaving the field through the goals. Bots now kick the ball and split into support and defense positions."
      ]
     },
     {
      "target": [
       "젬 그랩",
       "Gem Grab"
      ],
      "text": [
       "양 팀이 모두 젬 10개 이상일 때 먼저 모은 팀이 아닌 팀의 탈출 시간이 표시될 수 있던 문제와, 결과 화면에 쓰지 않는 금 개수가 표시되던 문제를 수정했습니다.",
       "Fixed the escape timer sometimes following the wrong team when both teams held 10+ gems, and the result screen showing an unused gold count."
      ]
     },
     {
      "target": [
       "젬 그랩",
       "Gem Grab"
      ],
      "text": [
       "졌을 때 결과 화면에 아군이 탈출한 것처럼 읽히는 문구가 표시되던 문제를 수정했습니다.",
       "Fixed the result text reading as if your team had escaped after a loss."
      ]
     },
     {
      "target": [
       "살몬",
       "Salmon"
      ],
      "text": [
       "궁극기 「월척이다!」 장치가 설치되면 경기가 멈춰 끝나지 않던 문제를 수정했습니다.",
       "Fixed matches freezing and never ending after the devices from her ultimate were placed."
      ]
     },
     {
      "target": [
       "궁극기",
       "Ultimates"
      ],
      "text": [
       "가장 가까운 적이 덤불에 숨어 있으면 궁극기 버튼을 눌러도 나가지 않던 문제를 수정했습니다. 이제 보이는 적을 기준으로 쓰고, 보이는 적이 없으면 조준한 곳이나 바라보는 방향으로 나갑니다.",
       "Fixed ultimates not firing when the nearest enemy was hiding in a bush. They now use the nearest visible enemy, or your aim or facing direction when no enemy is visible."
      ]
     },
     {
      "target": [
       "크리스탈",
       "Crystal"
      ],
      "text": [
       "궁극기가 조준한 적이 아니라 가장 가까운 적을 노려 자주 빗나가던 문제를 수정했습니다. 이제 조준선(폭 2.4칸) 안의 첫 적을 붙잡습니다.",
       "Fixed her ultimate targeting the nearest enemy instead of the one you aimed at, which often made it miss. It now binds the first enemy inside the 2.4-tile-wide aim line."
      ]
     },
     {
      "target": [
       "핑크",
       "Pink"
      ],
      "text": [
       "녹아웃에서 궁극기를 쓸 수 없던 문제를 수정했습니다. 녹아웃에서는 쓰러진 아군을 부활시키지 않고, 주변의 살아 있는 아군에게 앙코르만 겁니다.",
       "Fixed her ultimate being unusable in Knockout. There it does not revive downed allies; it gives Encore to living allies nearby."
      ]
     },
     {
      "target": [
       "퍼플",
       "Purple"
      ],
      "text": [
       "궁극기 조준선에 뛰어오를 때와 착지할 때 퍼지는 가시의 사거리가 표시되지 않던 문제를 수정했습니다. 이제 10칸 범위도 함께 보입니다.",
       "Fixed the ultimate aim guide not showing the reach of the thorns burst on takeoff and landing. The 10-tile reach is now shown."
      ]
     },
     {
      "target": [
       "모바일",
       "Mobile"
      ],
      "text": [
       "조이스틱을 놓으면 캐릭터가 조이스틱이 있던 화면 쪽으로 돌던 문제를 수정했습니다. 이제 이동하던 방향을 계속 바라봅니다.",
       "Fixed your character turning toward the joystick on screen after you released it. It now keeps facing the way it was moving."
      ]
     },
     {
      "target": [
       "모바일",
       "Mobile"
      ],
      "text": [
       "이동하면서 궁극기 버튼을 끌면 손가락 위치가 무시되던 문제를 수정했습니다. 이제 조준선과 궁극기가 손가락이 가리키는 곳으로 향합니다.",
       "Fixed finger aiming being ignored when you dragged the ultimate button while moving. The aim guide and the ultimate now follow your finger."
      ]
     },
     {
      "target": [
       "챔피언스 왕관",
       "Champions Crown"
      ],
      "text": [
       "블루와 라벤더에게 챔피언스 왕관이 보이지 않던 문제를 수정했습니다.",
       "Fixed the Champions crown not showing on Blue and Lavender."
      ]
     }
    ]
   }
  ]
 },
 {
  "version": [
   "v1.8.2",
   "v1.8.2"
  ],
  "date": "2026.11.16",
  "title": [
   "메인 챔피언스 개막",
   "Main Champions Opens"
  ],
  "sections": [
   {
    "key": "new",
    "items": [
     {
      "target": [
       "메인 챔피언스",
       "Main Champions"
      ],
      "text": [
       "로비 오른쪽 위 「🏆 챔피언스」에서 참가합니다. 베타 챔피언스와 따로 집계하는 메인 전용 대회로, 11월 16일 18:10(KST)에 열립니다. 메인 17명이 젬 그랩·녹아웃 두 조로 생존전을 치르고 매일 18:10 각 조 최하위 1명이 탈락합니다(3차부터 두 조의 모드 교체). 10명 이하가 남으면 사커 킥 최종전(매일 하위 2명 탈락), 4명이 남으면 1대1 듀얼 토너먼트(4강 1위 vs 4위·2위 vs 3위 → 결승)로 우승 캐릭터를 정합니다.",
       "Join from 🏆 Champions at the top right of the lobby. A main-only event with its own standings, apart from the beta Champions, opening Nov 16 18:10 (KST). The 17 main characters play survival in two groups (Gem Grab and Knockout); every day at 18:10 the last character of each group is out (the groups swap modes from round 3). At 10 or fewer, a Soccer Kick final drops the bottom 2 daily; at 4, a 1v1 duel tournament (semifinals 1v4 and 2v3, then the final) decides the champion."
      ]
     },
     {
      "target": [
       "참가 방식",
       "How to play"
      ],
      "text": [
       "생존 캐릭터를 골라 참가하면 보유하지 않은 캐릭터도 그 경기에서 쓸 수 있고, 같은 조 생존 캐릭터 AI가 나머지 자리를 채웁니다. 플레이어와 AI 6명 전원의 승패·피해·처치를 서버에서 캐릭터별로 함께 집계하며, 승수 → 승률 → 피해량 → 처치 순으로 순위를 정합니다. 경기 중 나가면 기권(패배)으로 기록됩니다.",
       "Pick a surviving character to join, even one you do not own; AI characters from the same group fill the other seats. Wins, damage and kills of all six fighters (player and AI) count on the server per character, ranked by wins, then win rate, damage and kills. Leaving a match counts as a forfeit (loss)."
      ]
     },
     {
      "target": [
       "우승 보상",
       "Reward"
      ],
      "text": [
       "대회 경기를 한 번이라도 끝까지 치른 플레이어 모두에게 우승 캐릭터의 「챔피언스 왕관」 스킨을 지급합니다.",
       "Everyone who finished at least one event match gets the champion character's Champions Crown skin."
      ]
     }
    ]
   },
   {
    "key": "system",
    "items": [
     {
      "target": [
       "챔피언스 집계 (11.17)",
       "Champions cut (11.17)"
      ],
      "text": [
       "각 조는 그 조에 새 경기가 있을 때만 탈락자를 정하고, 경기에 한 번 이상 나온 캐릭터 중에서만 고릅니다. 첫 집계에서 녹아웃 조 경기가 없는데 탈락한 크리스탈은 대회에 복귀합니다.",
       "Each group is cut only when it has new matches, and only among characters that have played. Crystal, eliminated in the first cut although Knockout had no matches yet, is back in the event."
      ]
     },
     {
      "target": [
       "공지 로드맵",
       "Notice roadmap"
      ],
      "text": [
       "시즌 9 칸에 베타·메인 챔피언스 일정과 보상을 함께 표시합니다.",
       "The Season 9 entry now lists both the beta and main Champions schedules and rewards."
      ]
     }
    ]
   }
  ]
 },
 {
  "version": [
   "v1.8.1",
   "v1.8.1"
  ],
  "date": "2026.11.12",
  "title": [
   "3대3 진영 업데이트",
   "3v3 Team Side Update"
  ],
  "sections": [
   {
    "key": "system",
    "items": [
     {
      "target": [
       "3대3 시작 위치",
       "3v3 start side"
      ],
      "text": [
       "녹아웃·젬 그랩·사커 킥·찹 우드에서 내 팀 진영이 항상 화면 아래쪽에 보이고 상대는 위쪽에서 내려옵니다. 녹아웃·젬 그랩은 시작·부활 위치와 봇이 돌아가는 기지 위치를 바꿨고, 사커 킥·찹 우드는 내 기지가 위쪽인 팀일 때 고정 카메라가 반대편에서 비춥니다.",
       "In Knockout, Gem Grab, Soccer Kick and Chop Wood your team's side is always at the bottom of the screen and the enemy comes from the top. Knockout and Gem Grab move the spawn, respawn and bot home-base positions; in Soccer Kick and Chop Wood the fixed camera views from the other side when your base is at the top."
      ]
     },
     {
      "target": [
       "조작",
       "Controls"
      ],
      "text": [
       "WASD와 조이스틱은 화면 기준이라 위쪽 키를 누르면 항상 상대 진영으로 이동합니다. 마우스 조준은 그대로 정확합니다. 카메라는 지금처럼 위에서 내려다보는 고정 시점입니다.",
       "WASD and the joystick follow the screen, so up always moves toward the enemy side. Mouse aiming stays exact. The camera is still the fixed top-down view."
      ]
     }
    ]
   }
  ]
 },
 {
  "version": [
   "v1.8.0",
   "v1.8.0"
  ],
  "date": "2026.10.31",
  "title": [
   "베타 시즌 8 메인 업데이트",
   "Beta Season 8 Main Update"
  ],
  "sections": [
   {
    "key": "new",
    "items": [
     {
      "target": [
       "신규 모드 KNOCKOUT",
       "New mode: KNOCKOUT"
      ],
      "text": [
       "플레이어와 아군 AI 2명 대 적 AI 3명, 2라운드 선승. 라운드 중 부활이 없고 핑크 부활 궁극기를 쓸 수 없습니다. 45초부터 독안개가 좁혀지고 90초에 남은 인원·체력으로 판정합니다. 맵 3종(유령 결투장·저주받은 성벽·안개 묘지).",
       "You and two allied AI versus three enemy AI, first to two rounds. No respawns during a round and Pink's revive is disabled. Poison closes in from 45 seconds; at 90 seconds survivors and remaining health decide the round. Three maps (Ghost Duel, Cursed Ramparts, Misty Graveyard)."
      ]
     },
     {
      "target": [
       "신규 캐릭터",
       "New characters"
      ],
      "text": [
       "라벤더·살몬이 합류합니다. 살몬은 낚시찌를 꺼내 던져 적을 포획하고, 궁극기로 포획 장치를 설치합니다.",
       "Lavender and Salmon join the roster. Salmon draws and throws a fishing float to capture enemies, and places capture devices with the ultimate."
      ]
     },
     {
      "target": [
       "할로윈 스킨",
       "Halloween skins"
      ],
      "text": [
       "해골 아이보리·잭오랜턴 오렌지·마녀 퍼플·유령 신부 라벤더를 상점에서 각 2,500코인에 판매합니다.",
       "Skeleton Ivory, Jack-o'-Lantern Orange, Potion Witch Purple and Ghost Bride Lavender are on sale for 2,500 coins each."
      ]
     },
     {
      "target": [
       "시즌 퀘스트",
       "Season quests"
      ],
      "text": [
       "킬 1회 = 1점, 회복량 2,000 = 1점, 피해량 1,000 = 1점. 103단계·최종 10,000점, 합계 코인 8,400·크레딧 1,900. 개별·일괄 수령. 훈련장은 제외합니다.",
       "1 point per kill, per 2,000 healing and per 1,000 damage. 103 steps up to 10,000 points, worth 8,400 coins and 1,900 credits in total, claimed one by one or all at once. Training is excluded."
      ]
     },
     {
      "target": [
       "살몬",
       "Salmon"
      ],
      "dir": "new",
      "lines": [
       [
        "일반 포획 피해: 3,000 + 착지 600",
        "Basic capture damage: 3,000 + 600 on landing"
       ],
       [
        "공중 지속: 1.2초",
        "Time held in the air: 1.2 s"
       ],
       [
        "탄약: 5발 · 자동 재장전 없음",
        "Ammo: 5 · no automatic reload"
       ],
       [
        "궁극기 장치: 땅에 닿으면 즉시 설치 · 접촉 피해 3,000 + 착지 600 · 한 번 포획하면 소모",
        "Ultimate device: deploys on landing · 3,000 contact damage + 600 on landing · consumed after one capture"
       ]
      ]
     }
    ]
   },
   {
    "key": "system",
    "items": [
     {
      "target": [
       "부활 보호막",
       "Respawn shield"
      ],
      "text": [
       "부활한 캐릭터는 5초간 무적이며 하늘색 보호막으로 표시됩니다. 공격해도 보호 시간이 끝나지 않습니다.",
       "Respawned characters are invulnerable for five seconds, shown by a light-blue shield. Attacking does not end it."
      ]
     },
     {
      "target": [
       "테마",
       "Theme"
      ],
      "text": [
       "할로윈 바닥·벽 색상과 로비·전투·KNOCKOUT·젬 그랩 음악을 적용했습니다.",
       "Halloween floors, walls and new lobby, battle, KNOCKOUT and Gem Grab music."
      ]
     },
     {
      "target": [
       "모션·스킨 효과",
       "Animations and skin effects"
      ],
      "text": [
       "캐릭터별 일반 공격·궁극기 모션을 정비합니다. 스킨 등급별로 희귀는 외형, 초희귀는 일반 공격까지, 영웅은 궁극기까지, 전설은 주변 효과까지 변경합니다.",
       "Updates character basic and ultimate animations. Rare skins change appearance; super rare adds basic effects, epic adds ultimate effects, and legendary adds ambient effects."
      ]
     }
    ]
   },
   {
    "key": "balance",
    "items": [
     {
      "target": [
       "레드",
       "Red"
      ],
      "dir": "nerf",
      "lines": [
       [
        "이동 속도 배율: 1.4 → 1.15",
        "Movement-speed multiplier: 1.4 → 1.15"
       ]
      ]
     },
     {
      "target": [
       "시안",
       "Cyan"
      ],
      "dir": "buff",
      "lines": [
       [
        "궁극기 피해: 5,200",
        "Ultimate damage: 5,200"
       ],
       [
        "궁극기 충전 요구량: 10 → 1.5칸 (일반 공격 유효 명중 10회 → 3회)",
        "Ultimate charge requirement: 10 → 1.5 units (10 → 3 basic hits)"
       ],
       [
        "궁극기: 알약 6발 평행 발사",
        "Ultimate: fires six parallel pills"
       ]
      ]
     },
     {
      "target": [
       "골드",
       "Gold"
      ],
      "dir": "adjust",
      "lines": [
       [
        "체력: 7,380",
        "HP: 7,380"
       ],
       [
        "일반 공격 단계별 피해: 1,300 / 600 / 300",
        "Basic attack damage per stage: 1,300 / 600 / 300"
       ],
       [
        "받는 투사체 피해 감소: 1,650",
        "Incoming projectile damage reduction: 1,650"
       ],
       [
        "궁극기 틱 피해: 138",
        "Ultimate damage per tick: 138"
       ]
      ]
     },
     {
      "target": [
       "블루",
       "Blue"
      ],
      "dir": "adjust",
      "lines": [
       [
        "일반 공격 넉백: 삭제",
        "Basic attack knockback: removed"
       ],
       [
        "사거리: 20타일",
        "Range: 20 tiles"
       ],
       [
        "투사체 판정: 10% 확대",
        "Projectile hitbox: +10%"
       ],
       [
        "궁극기 충전: 일반 공격 5회 또는 궁극기 5회 유효 명중",
        "Ultimate charge: five basic hits or five ultimate hits"
       ],
       [
        "궁 준비·구르기 중 받는 피해: 70% 감소 (종료·중단 시 해제)",
        "Damage taken during preparation and rolling: −70% (ends on completion or interruption)"
       ]
      ]
     },
     {
      "target": [
       "애저",
       "Azure"
      ],
      "dir": "adjust",
      "lines": [
       [
        "일반 파도 크기: 4×3타일",
        "Basic wave size: 4×3 tiles"
       ],
       [
        "일반 파도 피해: 3,000",
        "Basic wave damage: 3,000"
       ],
       [
        "일반 공격 이동 거리: 2타일",
        "Basic ride distance: 2 tiles"
       ]
      ]
     },
     {
      "target": [
       "퍼플",
       "Purple"
      ],
      "dir": "adjust",
      "lines": [
       [
        "독 피해: 초당 1,250 · 5초",
        "Poison: 1,250 per second for 5 s"
       ],
       [
        "궁극기 충전: 일반 공격 2회 유효 명중",
        "Ultimate charge: two basic hits"
       ],
       [
        "궁극기 이륙·착지 중심 피해: 1,000",
        "Ultimate takeoff and landing central damage: 1,000"
       ],
       [
        "가시 피해: 550",
        "Thorn damage: 550"
       ],
       [
        "중심·첫 가시 명중 시 단계별 제한 재충전",
        "Limited recharge per phase from central and first-thorn hits"
       ]
      ]
     },
     {
      "target": [
       "크리스탈",
       "Crystal"
      ],
      "dir": "rework",
      "lines": [
       [
        "일반 공격 단계별 피해: 2,000 / 1,000 / 500",
        "Basic attack damage per stage: 2,000 / 1,000 / 500"
       ],
       [
        "궁극기: 사용 표시와 돌진 경로를 보여 주고 1.5초 후 돌진",
        "Ultimate: shows a warning and dash path, then dashes after 1.5 s"
       ],
       [
        "궁극기: 붙잡은 적을 8초 분석한 뒤 피해 감소 보호막을 무시하는 고정 28,000 피해",
        "Ultimate: after binding and analyzing for 8 s, deals a fixed 28,000 damage that ignores damage-reduction guards"
       ]
      ]
     }
    ]
   }
  ]
 },
 {
  "version": [
   "v1.7.0.1",
   "v1.7.0.1"
  ],
  "date": "2026.10.13",
  "title": [
   "베타 시즌 7 메인 업데이트",
   "Beta Season 7 Main Update"
  ],
  "sections": [
   {
    "key": "new",
    "items": [
     {
      "target": [
       "캐릭터·기술",
       "Characters and skills"
      ],
      "text": [
       "크리스탈과 오렌지 궁극기 「껍질 회수」·퍼플 궁극기 「독성 대도약」을 메인에 추가했습니다. 시즌 7 캐릭터 15종의 전투 수치를 반영했으며 라벤더는 시즌 8 출시 예정입니다.",
       "Added Crystal, Orange's Peel Recovery ultimate and Purple's Toxic Leap ultimate to the main game. Applied Season 7 combat stats for 15 characters; Lavender is planned for Season 8."
      ]
     },
     {
      "target": [
       "시즌 스킨",
       "Season skins"
      ],
      "text": [
       "파라오 골드·미라 그린·스카라베 블루·보석 공주 크리스탈을 추가하고 모델·걷기 모션을 연결했습니다.",
       "Added Pharaoh Gold, Mummy Green, Scarab Blue and Jewel Princess Crystal with their models and walking animations."
      ]
     },
     {
      "target": [
       "정규 이벤트",
       "Events"
      ],
      "text": [
       "젬 그랩 3대3과 SHOWDOWN+를 메인에 추가했습니다. 젬 그랩은 젬 10개 이상을 15초 유지하면 승리하며, SHOWDOWN+는 플레이어 처치당 트로피 +2를 제공합니다. 각 모드의 맵 3종을 지원합니다.",
       "Added 3v3 Gem Grab and SHOWDOWN+ to the main game, each with three maps. Hold at least 10 gems for 15 seconds to win Gem Grab; SHOWDOWN+ awards +2 trophies per player elimination."
      ]
     }
    ]
   },
   {
    "key": "system",
    "items": [
     {
      "target": [
       "테마",
       "Theme"
      ],
      "text": [
       "잃어버린 황금 유적의 사막·석벽·오벨리스크와 시즌 7 로비·젬 그랩 음악을 적용했습니다.",
       "Added the Lost Golden Ruins desert, stone walls and obelisks, plus Season 7 lobby and Gem Grab music."
      ]
     }
    ]
   }
  ]
 },
 {
  "version": [
   "시즌 6 후속",
   "Season 6 Follow-up"
  ],
  "date": "2026.10.06",
  "title": [
   "정규 이벤트 맵 3종",
   "Three Maps per Regular Event"
  ],
  "sections": [
   {
    "key": "system",
    "items": [
     {
      "target": [
       "메인",
       "Main"
      ],
      "text": [
       "쇼다운·찹 우드·골드 러쉬·사커 킥·테이크다운을 상시 운영하며, 모드별 기본·벽 중심·부쉬 중심 맵 3종과 새로운 맵 이름을 적용했습니다.",
       "Showdown, Chop Wood, Gold Rush, Soccer Kick and Take Down are permanent events. Each mode has three named maps: standard, wall-heavy and bush-heavy."
      ]
     },
     {
      "target": [
       "전투 지형",
       "Terrain"
      ],
      "text": [
       "부쉬 은신과 호수 통행 제한, 봇의 벽 우회 이동, 사커 공의 내부 벽 충돌을 반영했습니다. 같은 모드·같은 맵을 선택한 플레이어끼리 매칭합니다.",
       "Added bush concealment, blocked lake traversal, bot wall navigation and soccer ball collisions with interior walls. Matchmaking groups players by mode and map."
      ]
     },
     {
      "target": [
       "베타 전용",
       "Beta only"
      ],
      "text": [
       "젬 그랩·쇼다운+도 맵 3종을 제공합니다. 골드 러쉬를 로비와 분리하고, 높은 방 입구 4곳에 스카라베 신전 계단과 발판·난간 판정을 적용했습니다.",
       "Gem Grab and Showdown+ also have three maps. Gold Rush has a separate arena. Added Scarab Temple stairs, platform collision and railings at four high room entrances."
      ]
     }
    ]
   }
  ]
 }
];
