# 적대적 검증 보고서

## 고양이별 스토리 분리 (S-006)

### 수동 시나리오 체크리스트
1. **캐릭터 선택**: 부제 "꼬마 고양이 둘, 서로 다른 두 이야기." / "Two little cats. Two stories of their own."
   두 카드 모두 Lv.1 (새 게임만 이 화면을 거친다)
2. **인트로**: 설이 → 첫 줄 "회색 무늬 흰 고양이가 에메랄드빛 눈을 떠요", 마지막 줄 "바람처럼 달려 보자!"
   보미 → "작은 검은 고양이가 눈을 깜빡여요", "가서 인사해 보자!"
3. **일시정지 메뉴**: 계속하기 / 메인 메뉴 + 언어 행만 있다 (캐릭터 선택 없음)
4. **엔딩**: 진행 중인 고양이의 트랙 (보미 → `"...보미야!"`)
5. **기존 세이브**: 교체로 두 고양이 기록이 다 있는 슬롯 → 이어하기 시 `characterId` 고양이로 재개,
   다른 고양이 기록은 슬롯에 그대로 남는다

### 자동 검증
- `npm run validate` — 검사군 "story": 모든 플레이어 캐릭터에 트랙, intro/ending이 비어 있지 않음,
  없는 캐릭터의 트랙 없음, 트랙의 모든 키가 en/ko에 존재
- `npm test` — `tests/story-tracks.test.mjs`(트랙 존재·두 언어 키·두 고양이가 키를 공유하지 않음·
  구 캐릭터 id 매핑), `tests/save-slots.test.mjs`의 분리 이전 세이브 이어하기
- Chromium 캡처(ko/en): 위 1~4 확인. page error는 BGM 디코드 오류(B-001)뿐

### 알려진 한계
- 인트로·엔딩 문구는 첫·마지막 줄만 다른 임시본이다. 실제 사연은 S-007에서 쓴다

## v0.9 언어 선택 (English / 한국어)

### 수동 시나리오 체크리스트
1. **첫 실행 기본값**: 저장된 설정이 없고 `navigator.language`가 `ko`로 시작하면 한국어,
   그 외엔 영어. 이 기본값은 `boso.settings`에 쓰지 않는다 (직접 고른 경우에만 기록)
2. **타이틀 토글**: 오른쪽 위 `EN | 한국어` — 클릭/탭, 또는 키보드로 메뉴 끝까지 이동 후 ENTER.
   모든 텍스트(제목·메뉴·힌트·푸터)가 즉시 바뀐다 (씬 재시작, 페이지 새로고침 없음).
   현재 언어 버튼이 주황색, 전환 뒤에도 키보드 포커스 유지
3. **지속**: 새로고침 후에도 선택한 언어 유지, `<html lang>`과 탭 제목도 따라감.
   저장은 `boso.settings.lang` 하나 — 세이브 슬롯과 무관하게 모든 슬롯에 적용
4. **게임 중 전환**: ESC → 일시정지 메뉴 하단 `Language` 행에서 전환 → HUD(맵 이름·간식·레벨),
   미니맵 이름표, NPC 이름표, 안내판, 포털 라벨, 퀘스트 트래커, 일시정지 메뉴 자신,
   열려 있는 대화창(현재 줄)·가방·월드맵이 즉시 새 언어로 다시 그려진다. 터치 UI 버튼도 갱신
5. **전 화면 확인 (두 언어)**: 타이틀, 슬롯 목록(+덮어쓰기 확인), 캐릭터 선택, 인트로,
   20개 맵 전부, 대화·퀘스트 수락/완료/토스트, 가방, 월드맵(지역 3종), 보스 경고·보스바,
   케이지 이동(카운트다운·부릉/우르릉 경고), 사망 화면(맵/케이지), 엔딩
6. **두부(□) 없음**: 한국어 전 화면에서 깨진 글리프 없음. 폰트 파일의 cmap으로 모든 문자열을
   자동 검증한다 (아래)
7. **넘침 확인**: 1024×768, 390×844(세로 폰), 667×375(가로 폰)에서 대화창·슬롯 목록·버튼·
   보스 이름·월드맵 노드·가방 확인

### 자동 검증
- `npm run validate` — 신규 검사군 "i18n": en/ko 키 집합과 `{placeholder}` 일치, 데이터의
  모든 `*Key`/`*Keys` 필드와 정적 `t('key')`가 en에 존재, `t()`가 문자열이 요구하는
  파라미터를 정확히 넘기는지, 두 로캘의 모든 글리프가 Galmuri 9/11/14에 존재(두부 없음),
  폰트 라이선스 동봉. 소스 스캔: `src/i18n/ko.*` 밖의 한글 금지(src·scripts·tests·index.html),
  `add.text(`/`setText(`에 직접 넘긴 문자열 리터럴 금지, 제거된 텍스트 필드(`data.dialogue`,
  `npc.name` 등) 읽기 금지
- `npm test` — `tests/i18n.test.mjs`: 키 패리티, 보간/폴백(현재 언어 → en → 키), 첫 실행
  언어 감지(`ko-KR`/`ko`/`KO-kr` → ko, `en-US`/`ja-JP`/빈 값 → en), 저장값 우선·잘못된 값 무시,
  `setLang` 지속(`boso.settings`만 갱신, 슬롯 키 불변, 이벤트 1회, 동일 언어는 no-op),
  `addLocalizedText` 재번역·파괴 시 구독 해제, `pixelFont` 격자 스냅, 폰트 커버리지·라이선스
- Chromium + Playwright 스크립트로 위 1~7을 실제 브라우저에서 확인 (dev 서버에서는 누락 키마다
  `console.warn`이 나가므로 20개 맵·이동·사망·엔딩을 두 언어로 순회해 경고 0건 확인).
  스크립트는 저장소에 포함하지 않았다

### 검증 중 발견·수정한 문제
- NPC 대화 시작 조건이 제거된 `data.dialogue` 필드를 읽고 있어 대화가 열리지 않았다
  (브라우저 검증에서 발견) → `dialogueKeys`로 수정하고, 같은 종류의 실수를 막는
  "제거된 필드" 스캔을 validate에 추가
- 픽셀 폰트가 Arial보다 커서 미니맵 이름표가 화면 위로 잘렸다 → 미니맵/퀘스트 트래커를 14px 아래로
- 터치 테스트의 모듈 로더가 다이아몬드 임포트(i18n → SaveManager)에서 링크 전 모듈을 돌려주던
  문제 → 진행 중인 link promise를 캐시하도록 수정

### 알려진 한계 / 결정 사항
- 모든 텍스트(영어 포함)가 Galmuri로 바뀌었다. 한 폰트에서 한글/라틴이 같이 나와야 폴백 폰트
  깜빡임과 두부가 없기 때문이다. 영어 화면의 글꼴 인상이 달라진다
- 크기는 폰트 격자(9/11/14px)의 정수배로만 쓴다 (`pixelFont`). 10~12px 요청은 11px, 13~15px은
  14px, 동률은 작은 쪽으로 맞춘다. 굵게/기울임은 가짜 변형이라 제거했다
- 터치 기기의 HUD는 컨테이너를 0.72배로 축소하므로 그 안의 글자는 격자에서 벗어난다 (기존 레이아웃 유지)
- 한글 이름: Seoli = 설이, Bomi = 보미, Owen = 영이. Biggie, Dr. Embrace와 나머지 NPC 이름의
  고유 부분은 캐릭터 구성이 바뀔 예정이라 보류하고 로마자 그대로 둔다.
  `{player}` 뒤 조사는 받침 없는 이름(설이/보미) 기준이다 (영이도 받침 없음)
- 언어 변경은 같은 브라우저의 다른 탭에는 실시간 반영되지 않는다 (다음 로드 때 적용)

## v0.8 세이브 슬롯 & 이어하기

### 수동 시나리오 체크리스트
1. **저장 없음**: 타이틀에 `START`만 표시 → 슬롯 1에서 시작 (캐릭터 선택 → 인트로).
   인트로 도중 탭을 닫으면 슬롯은 만들어지지 않음 (런이 실제로 시작될 때 기록)
2. **이어하기**: 포탈로 맵 이동 후 새로고침 → `CONTINUE` → 슬롯 선택 →
   같은 맵의 진입 스폰(`spawnId`)에서 같은 HP/플래그/레벨로 재개
3. **빈 슬롯 새 게임**: 다른 슬롯은 바이트 단위로 변하지 않음
4. **덮어쓰기**: 채워진/손상된 슬롯 선택 시 "Overwrite this save?" —
   기본 포커스 No, ESC/No 선택 시 슬롯 불변. Yes 후 캐릭터 선택에서 이탈해도 불변
5. **새 게임 초기화**: 이전에 처치한 보스가 다시 살아 있음, 레벨/트릿/아이템/
   플래그/HP/플레이타임 모두 초기값 (이전 런에서 새지 않음)
6. **구세이브**: `boso_save_v1`만 있는 상태로 부팅 → 슬롯 1로 변환 후 레거시 키
   삭제 (튜토리얼 완료 시 `high_table`, 아니면 `shelter_ward`), 두 번째 부팅은 no-op
7. **손상**: 잘못된 JSON / 알 수 없는 version / 사라진 mapId → 목록에 "Corrupted",
   이어하기 불가, 자동 삭제 없음. 알 수 없는 spawnId는 기본 스폰으로 대체
8. **저장소 차단**: 사생활 모드 등에서 타이틀에 "Progress can't be saved in this
   browser" 표시, 게임은 정상 진행
9. **자동 저장 시점**: 맵 진입(포탈/사망 리스폰/케이지 도착), 보스 처치,
   탭 숨김(`visibilitychange`) — 숨겨진 동안 플레이타임 정지, 사망 중 HP 0은 저장 안 함
10. **일시정지 메뉴 → Character Select**: 같은 슬롯·같은 맵에서 동료만 교체
    (각 고양이의 레벨은 슬롯 안에서 별도 유지)

### 자동 검증
- `npm run validate` — 신규 검사군 "save slots": 모든 맵 기본 스폰, 모든 포탈의
  `from:<맵>` 스폰 ID 해석, 슬롯 스키마 create→serialize→parse 동등성,
  잘못된 version / 알 수 없는 mapId 거부
- `npm test` — `tests/save-slots.test.mjs`: 라운드트립, 로더 거부 규칙, 슬롯 독립성,
  새 게임 초기화, 이어하기, 플레이타임 누적 규칙, 보스 기록, 손상 슬롯 비삭제,
  레거시 마이그레이션(성공/건너뜀/실패 시 레거시 키 보존), 저장소 차단 폴백
- Chromium + Playwright 스크립트로 위 1~10을 실제 브라우저에서 확인 (데스크톱 + 모바일 가로/세로 터치).
  스크립트는 저장소에 포함하지 않았다

### 알려진 한계 / 결정 사항
- 캐릭터 진행도(레벨/EXP/트릿/아이템/퀘스트)는 슬롯 안으로 이동했다. 기존의
  "새 게임에서도 캐릭터 진행도 유지(MapleStory식)"는 스펙의 "새 게임은 모든 상태를
  초기화"와 양립할 수 없어 폐기했다.
- MP는 저장하지 않는다 (스펙의 스키마는 hp만 포함). 이어하기 시 MP는 가득 찬 상태.
- 두 탭에서 같은 슬롯을 동시에 플레이하면 마지막 쓰기가 이긴다.

## v0.7 튜토리얼 섬 + 케이지 이동 + 친구집 월드 업데이트

### 전체 시나리오 체크리스트 (수동 플레이 검증 절차)
1. **새 게임**: 타이틀 → 캐릭터 선택 (Brave Paw / Swift Paw / **Bomi** 3종,
   저장된 레벨 표시) → 인트로 (셸터 프롤로그, `{player}` 이름 치환) →
   `shelter_ward` 시작 (START_MAP)
2. **이동 튜토리얼** (Recovery Ward): 가이드 표지판 확인 — 이동(←→)/점프(ALT)/
   로프(↑↓)/하향 점프(↓+ALT)/포탈(↑). Nurse Mimsy 대화
3. **전투 튜토리얼** (Clinic Hallway): Dust Mote(부유)·Lonesome(움찔 후퇴)·
   Stray Kitten(연속 점프+돌진) 3종 고유 움직임 확인, CTRL 공격,
   Keeper Tobi 퀘스트(Dust Busters 3마리) 수주→완료
4. **튜토리얼 보스** (Shelter Yard): Dr. Embrace — armSweep/slam/fieldHug
   축소판 패턴 (Hug Guardian과 공용 HugBossBase), 처치 시
   `drEmbraceDefeated` + `tutorialCompleted` 플래그 저장 확인
5. **Owen 대화 → 케이지 15초** (Route A): 탑승 페이지에서 SPACE 탑승
   (걸어서 이탈 시 취소, 연타 방지 600ms), 케이지 내부 자유 이동,
   HUD 카운트다운, 습격 없음, 종료 시 `high_table` 자동 도착
6. **친구집 월드**: High Table Village 허브에서 5개 맵 순회 —
   sofa_ridge(Sock Slinker 수축-이완/Yarn Roller 가속 구르기),
   kitchen_floor(Crumb Hopper 다단 점프), hallway_run(RC Racer 드리프트
   텔레그래프), bookshelf_cliffs(세로맵, Moth Circler 램프 궤도+이탈 돌진),
   backyard_gate. Granny Tabby 퀘스트 체인(Sock Roundup → The Big Dog)
7. **Biggie**: 짖음 충격파(원형 넉백 파동)/덮치기 점프(포물선 낙하 텔레그래프)/
   Zoomies(좌우 왕복 질주, 접촉 데미지 증가). HP 0 → "친해짐" 연출
   (하트+배너+퇴장), `biggieDefeated` 저장 → 숨은 지름길 포탈 개방 +
   Owen 귀가 항로 잠금 해제 (이전에는 travelLockedLines)
8. **60초 항로 습격** (Route B): Owen 대화 → 케이지 60초 —
   Vroom(가장자리 텔레그래프 후 플레이어 높이 관통 돌진, 무적) /
   Rumble(저속 압박 + 확산 진동 파동, 처치 가능·트릿/EXP 직접 보상)
   윈도우 내 랜덤 타이밍 스폰 확인 → `yard` 도착 → 기존 하우스 스토리 진행
9. **사망 규칙**: 지역별 홈 리스폰 (shelter→ward / buddy→village / house→yard,
   사망 화면에 목적지 표기), 이동 중 사망 → 출발지 맵 풀피 복귀
10. **구세이브 호환**: v1 세이브(버전 필드 없음) 로드 → version:2 마이그레이션,
    기존 flags/characters 유실 없음, 기존 캐릭터 레벨/트릿/퀘스트 유지

### 자동 검증
- `npm run validate` — 1569 체크 통과. 신규 검사군: 여행 라우트 정합성
  (from/to 실존, duration>0, bgm 키, ambush 타입/스폰 윈도우), 도달성 BFS에
  케이지 라우트 엣지 포함(20/20), buddy 맵 마을(high_table) 기점 도달성,
  지역 태그/REGION_HOME/월드맵 레이아웃·타이틀 커버리지, NPC travelRoute
  참조(출발맵 일치/케이지 프롭 존재/잠금 대사), 가이드·케이지 배치,
  몬스터 14종·보스 4종·ambush 텍스처 키 레지스트리 정합성,
  보스 필수 배치 4곳(attic/closet/shelter_yard/backyard_gate)
- `npm run build` — vite build 에러 0

### 적대적 코드 리뷰 (서브에이전트 전체 델타 트레이스) — 발견 8건 전부 수정
1. **[HIGH] 사망 유예 1.5초 동안 죽은 채 상호작용 가능**: hp 0 → player-died
   이벤트까지 1.5초 사이에 대화 열기/탑승/포탈 진입이 가능 → 탑승 시 사망
   타이머가 씬 전환으로 소멸, 0 HP 동결 상태로 이동 후 도착 시 1 HP 부활
   → checkInteractions/updateDialogue/startTravel에 hp 가드 (포탈 진입도
   동일 가드로 차단 — 기존 main에도 있던 인접 버그 함께 해소)
2. **[MED] 이동 종료 직전 사망이 도착으로 무마**: 사망 후 1.5초 창에서
   elapsedMs가 계속 진행 → arrive()가 사망을 삼킴 → 라이드 클록을
   hp>0일 때만 진행 (사망은 항상 출발지 복귀 계약 유지)
3. **[MED] 덮치기 공중에서 Biggie 우호화 시 공중 정지 연출**: die()가
   공중 좌표에서 body를 끄고 하트/퇴장 트윈 재생 → 우호 연출 전
   지면 스냅 + 각도/스케일 리셋
4. **[MED] Bookshelf Cliffs 우측 기둥 진입 불가 (Brave Paw)**: 우측 첫
   로프 bottom(1290)이 Brave Paw 점프 정점(1299.5)보다 9.5px 높아
   사실상 진입 불가(메인 진행 경로) → 로프 bottomY 1290→1420 연장,
   지상에서 양쪽 기둥 모두 등반 가능
5. **[LOW] 튜토리얼 보스 스킵 가능**: 셸터 Owen 항로가 미게이트 →
   `travelRequiresFlag: 'drEmbraceDefeated'` + 잠금 대사 추가
   (셸터는 일방향이라 스킵 시 플래그 영구 미설정 문제 예방)
6. **[LOW] 일시정지가 탑승 잠금 타이머를 건너뜀**: boardingReadyAt을
   pause 시프트 목록에 추가
7. **[LOW] Zoomies 예열 래틀 트윈이 질주와 위치 경합** (+die 시 잔존):
   텔레그래프 해제/우호화 진입 시 killTweensOf
8. **[LOW] shyGhost 움찔 트윈이 후퇴 상태까지 잔존**: flinch→retreat
   전이 시 killTweensOf

리뷰 클린 판정(발췌): HugBossBase 추출은 원본 HugGuardian과 시맨틱 동일
(회귀 없음), 신규 AI 14종 상태기계 데드엔드 없음, pause 시프트가 신규
타이머 필드 전부 커버, MAP_STATE 인덱스 복원/탑승 저장 안전, 탑승 SPACE
이중 발화 불가, proj_bark 텍스처 가용성(TravelScene은 GameScene 경유로만
진입), 세이브 v2 마이그레이션 왕복 무손실, 포탈 도착 지점 핑퐁 산술 전수
확인, High Table 로프 체인 전 캐릭터 등반 가능, 검증기 신규 체크 건전성.

수정 후 재검증: `npm run validate` 1571 체크 통과, `npm run build` 에러 0.

## v0.6 Treats & Tasks 업데이트 검증 패스
- 자동 검증 976체크 통과 (기존 9그룹 + 신규: 퀘스트 무결성 — id 중복/
  실존 NPC giver/유효 타깃/보상 아이템 키, 드롭 테이블 — 범위/확률/아이템 키)
- vite build 에러 0
- 수동 트레이스 검증 및 수정:
  - **미드프레임 전환 가드**: Bark로 보스 막타 → 같은 프레임 엔딩 시작 시
    나머지 update 단계(핫키/상호작용)가 오버레이를 엔딩 위에 열 수 있던
    경로 차단 (isTransitioning 재확인)
  - 드롭 미끄러짐 방지 (setDragX), 토스트 스택 오프셋 (동시 표시 겹침 방지)
  - 프레임 순서: updateDialogue가 SPACE를 먼저 소비 → checkInteractions
    재오픈 불가 ✓; 드롭 타이머/barkReadyAt/MP리젠 일시정지 시프트 포함 ✓
  - updateBarks 중 killMonster/onBossDefeated 재진입 안전 (monsters 배열
    불변, boss null 가드) ✓; 사망 플레이어 줍기/물약/바크 전부 hp 가드 ✓
  - 구세이브 호환: characters.<id>에 treats/items/quests 없으면 기본값
    정규화 (getCharacter) ✓
  - 텍스처 키 4종(proj_bark/drop_*) 생성 크기 = ASSETS.md 표 일치 ✓

## v0.5 오픈월드 업데이트 검증 패스
- 자동 검증 915체크 통과 (11맵: 지지 규칙/로프 앵커/포탈 타깃/도달성 BFS
  루프 포함), vite build 에러 0
- 적대적 리뷰 (신규 델타 전체 트레이스) 발견 사항 전부 수정:
  - 월드맵 오버레이가 사망 화면/엔딩 위에 잔류 (update 게이트로 닫기 불가)
    → handlePlayerDeath/startEndingSequence에서 오버레이 강제 종료
  - 로보 windup 래틀 트윈이 넉백 변위를 상쇄 → 피격 시 windup 스태거
    (트윈 킬 + patrol 복귀 + 쿨다운)
  - 대화창이 HUD 상단 24px 가림 → 대화창 y 오프셋 상향
  - RESIZE 모드에서 오버레이가 구 뷰포트 크기로 잔류 → 리사이즈 시
    오버레이 자동 종료 (핸들러는 shutdown에서 해제)
  - 월드맵 뒤에서 대화가 보이지 않게 열리는 경로 차단
  - 스폰-포탈 여유 64px→90px+ 상향 (yard 스폰/부엌/복도 도착점),
    지하실 로보 스폰을 복도 도착점에서 이격
  - HUD 폭 380 (Lv 텍스트와 HP 수치 충돌 방지), EXP 바 최소 폭 가드
- 리뷰 클린 판정: JustDown 소비 순서(대화 재오픈 불가), charger 상태기계
  (넉백/월드바운드/일시정지 시프트), EXP 루프 종결성/영속 왕복,
  월드맵 레이아웃 11키 커버/엣지 dedupe/closet 게이트



## 2차 검증 패스 (Fable 5 재검토)
1차 수정 8건 전원 회귀 없음 확인 (Phaser 3.90 소스 레벨 검증:
Clock/TweenManager pause 시맨틱, Canvas 렌더러에서 postFX 안전성,
포탈 12쌍 도착 거리 전수 재계산). 추가 발견 및 수정:
- **B1**: 처치 프레임에 보스가 계속 행동 (접촉 데미지/패턴 발동) →
  handleTakingDamage 직후 defeated 재확인 + handleContactDamage/
  startPattern 가드
- **B2**: 벽시계(Date.now) AI 타이머가 일시정지를 무시 → 재개 시
  일시정지 시간만큼 몬스터/보스 타이머 시프트 (버스트 방지)
- **B3**: 사망 지연 1.5초 동안 죽은 플레이어가 공격 가능 →
  Player.update hp 가드 + 보스 handleTakingDamage에 hp 가드
  (엔딩과 사망 화면 동시 진행 경로 차단, handlePlayerDeath에
  isTransitioning 가드 추가)
- **B4**: repeat -1 트윈이 파괴된 대상에 계속 기록 →
  killTweensOf를 텔레그래프/먼지 파괴 경로 전체에 적용
- **B6**: 타이틀 화면 클릭+SPACE 중복 진입 → isStarting 가드
- 셧다운 시 time.paused/tweens 방어적 복원 (Clock은 restart를
  가로질러 유지되므로)
- **밸런스**: closet 공격 발판 580→560 (Brave Paw 제자리 공격 도달),
  fieldHug 안전지대를 플레이어 ±350px 내로 (항상 회피 가능),
  attic 우측 파리 스폰을 히든 포탈 leash 범위 밖으로 이동
- 홀드 SPACE 키 반복이 타이틀→캐릭터선택→스토리를 관통하는 문제 →
  씬 진입 입력 유예 + 스토리 진행 디바운스



## 자동 검증 (scripts/validate.mjs) — PASSED (548 checks)
- 7개 맵 전 필드/지면 규칙, 포탈 target 존재 & 대상 스폰 지지 플랫폼 확인
- 스폰/포탈/NPC/지상몬스터 지지 규칙 (220px 이내 플랫폼)
- yard 기점 도달성 BFS: 7/7 (히든 포탈 엣지 포함)
- 몬스터 5종 타입 정의 일치, 보스 2종 배치(attic=hugGuardian, closet=vacuumKing)
- 로프 앵커링(topY=플랫폼 표면, x가 플랫폼 범위 내), BGM 키 5종 registry 일치
- 컨벤션: src/ 내 한글 0건, console.log 0건

## 빌드 검증 — PASSED
- vite build 에러 0 (번들 ~1.56MB는 Phaser 자체 크기, 정상)

## 적대적 코드 리뷰 (서브에이전트) — 발견 8건 전부 수정 완료
1. **포탈 핑퐁**: playroom→hallway 복귀 스폰이 상단 포탈 위(10px) →
   스폰 80px 오프셋 + 맵 진입 후 700ms 전역 포탈 잠금 추가
2. **일시정지 중 보스 공격 판정**: physics만 pause → time.paused +
   tweens.pauseAll/resumeAll 추가 (텔레그래프/리스폰 타이머 동결)
3. **사망 화면 고정 1024x768 가정**: RESIZE 모드에서 오정렬 →
   scrollFactor(0) + 실시간 scale 크기로 재작성
4. **보스 처치 플래그 유실**: 사망 트윈 onComplete에서 onBossDefeated 호출 →
   die() 즉시 호출로 이동 (트윈 중 씬 전환에도 킬 인정, 엔딩 보장)
5. **몬스터 넉백 1프레임 무효화**: AI가 매 프레임 속도 덮어씀 →
   knockedUntil(250ms) 동안 AI 조향 정지
6. **죽어가는 몬스터 300ms 판정 잔존**: isDying 플래그로 이중 킬/접촉
   데미지/음수 HP바 차단, 리스폰 타이머 중복 방지
7. **사망한 플레이어 반복 피격**: 접촉 데미지에 player.hp>0 가드 +
   Player.takeDamage 재진입 가드
8. **캐릭터 선택 중복 진입**: isLaunching 가드 (fade 리스너 중첩 방지)

추가 수정 (suspicion 대응):
- 새 게임 시작 시 MAP_STATE(인메모리 몬스터 상태) 초기화 (freshRun 플래그)
- VacuumKing 호스 텍스처 클리핑 3px 보정, 보스 부양 고도 380→430
  (Brave Paw 점프 도달성 개선)
- 로프 등반 중 피격 시 releaseRope (중력 복원, 유령 활강 방지)
- HUD/TitleScene 전역 resize 리스너 shutdown 시 해제 (씬 재시작 누적 방지)
- docs/ASSETS.md에 mp3 우선 권장 명시 (브라우저 포맷 선택 특성)

## 코드 교차 검증 — PASSED
- 텍스처 키 14종(OPTIONAL_TEXTURES): 생성처(exists 가드) ↔ 사용처 1:1
- 씬 키 5종 등록/전이 payload(mapKey/characterData/HP/MP/freshRun) 일치
- 구 시스템 잔재 0건: haven/bomi/seoli/MONSTER_ELITE/monster_elite 등
- 보스 ↔ 씬 표면 API 전수 확인 (takeDamage 시그니처, onBossDefeated 단일 호출)
- update 순서: Player → 몬스터 → 보스 (흡입이 입력 속도 위에 누적) 보장

## 알려진 한계 (다음 스레드 후보)
- 브라우저 실기 플레이테스트는 로컬에서 npm run dev로 확인 필요
  (컨테이너는 headless — 물리 밸런스 수치는 튜닝 여지 있음)
- 일시정지 중 Date.now() 기반 AI 타이머는 계속 진행 (재개 시 즉시 행동
  가능성 — 게임플레이 영향 경미)
- ogg 단독 드롭 시 일부 브라우저 무음 (mp3 권장, 문서화됨)

## 보스 리스폰 타이머

스토리 진행("한 번이라도 처치했나", 영구)과 생존 상태("지금 맵에 있나", 타이머)를
분리. 생존 판정은 `isBossAlive(bossDef, bossSave, now)` (`src/data/bossRespawn.js`),
벽시계 `Date.now()` 기준이라 게임을 꺼 둬도 타이머가 흐른다.
`respawnSec`: hugGuardian 300 / vacuumKing 600 / drEmbrace 300 / biggie 300 (조정 가능).

### 수동 검증 시나리오
1. Hug Guardian 처치 → 맵을 나갔다 바로 복귀 → 보스 없음 (숨은 포탈은 그대로 열려 있음)
2. 그 맵에 머문 채 `respawnSec` 경과(또는 개발 모드 F9 / 콘솔
   `window.bosoDev.resetBossTimers()`) → 최대 3초 내 카메라 흔들림 + 경고 문구 →
   약 2초 뒤 보스 등장 (HP 가득)
3. 탭을 닫고 `respawnSec` 이후에 다시 열기 → 이어하기 → 보스 복귀.
   타이머 전에 열면 보스 없음
4. 첫 처치에서만: 스토리 플래그, 숨은 포탈 개방 + 안내 문구, Vacuum King 엔딩,
   Biggie 친구 배너. 이후 처치는 EXP/트릿/아이템만 지급 (엔딩/포탈/배너 재생 없음)
5. 보스 스폰 지점 200px 이내에 서 있으면 경고 후 최대 5초 대기, 비켜서면 즉시 등장,
   계속 있으면 5초 뒤 그대로 등장
6. 전투 중 맵 이동/새로고침 → 보스는 항상 가득 찬 HP로 재시작 (HP 미저장)

### 자동 검증
- `node scripts/validate.mjs`: 보스별 `respawnSec` 숫자 > 0, `STORY.bossRespawn` 문구,
  `isBossAlive` 4케이스 (미처치 / 방금 처치 / 정확히 타이머 / 타이머 이후) + 시계 되감김
- `tests/boss-respawn.test.mjs`: 첫 처치 판정(`first`), 타이머 재시작, 저장→재실행
  후 Continue, 개발용 리셋이 스토리 진행을 건드리지 않음, 슬롯별 독립
- 브라우저 실행 확인 (Playwright, 개발 서버): 경고→등장 2.09s, 스폰 지점 점유 시
  7.03s (2s 경고 + 5s 상한), 비켜서면 즉시 등장, 후속 처치에서 포탈/힌트/엔딩/배너 없음

