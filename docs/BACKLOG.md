# Backlog

<!-- Format: .claude/studio/workflow.md → "Backlog format". Skills parse this file.
     ID와 슬러그는 영어(브랜치 이름), 설명과 AC는 한국어. -->

## Now

## Next
- [ ] S-001 tutorial-skip — 튜토리얼(Shelter Isle)을 이미 끝낸 플레이어가 새 게임에서 건너뛸 수 있다 · spec: 필요 (/spec tutorial-skip)
  - Open: "이미 끝낸"의 기준 (다른 슬롯의 `tutorialCompleted`? 전역 설정?), 건너뛸 때 시작 맵과 지급할 레벨/아이템
- [ ] S-002 shop-npc — 트릿으로 아이템을 사는 상점 NPC · spec: 필요 (/spec shop-npc)
- [ ] S-007 cat-story-content — 설이·보미 각자의 실제 사연으로 인트로·엔딩을 다시 쓰고, 퀘스트를 고양이별로 나눈다 · spec: 필요 (/spec cat-story-content)
  - Open: 두 고양이의 사연(보호소에 온 이유, 성격, 목표), 퀘스트 데이터에 고양이를 지정하는 방식, 맵·지역까지 갈라지는지
- [ ] S-008 quest-memory-photos — 퀘스트를 끝내면 그 고양이와 함께 찍은 사진을 보며 추억하는 장면이 나오고, 사진이 앨범에 모인다 · spec: 필요
  - Open: 사진 소스(실제 사진 / 픽셀 아트), 앨범 위치(가방 등), 앨범을 세이브에 넣는다면 스키마 버전 올림
- [ ] S-009 repeatable-quests — 끝낸 퀘스트를 다시 받을 수 있다 · spec: 필요
  - Open: 반복 시 보상(그대로 / 감소), 추억 장면 재생 여부, 재수락 대기 시간
- [ ] S-010 cat-cameos — 상대 고양이가 서로의 이야기에 NPC나 보스로 등장한다 · spec: 필요
  - Open: 등장 장면·맵, 보스라면 패턴과 결말(처치 / Biggie식 친구 되기), 보스용 아트

## Later
- [ ] S-003 quest-types — 수집/호위 퀘스트와 지역 간 퀘스트 체인 · spec: 필요
- [ ] S-004 real-bgm — 준비된 BGM 키(docs/ASSETS.md)에 실제 음원 연결 · spec: 필요 (음원 출처·라이선스)
- [ ] S-005 animation-polish — 공격 등 중간 프레임 추가, NPC 개별 변형 · spec: 필요 (/asset-spec)

## Bugs
- [ ] B-001 bgm-missing-file-errors — BGM 파일이 없을 때 오디오 디코드 오류가 페이지 에러로 남음 (sev: minor)
  - Repro: `public/assets/bgm/` 없이 `npm run dev` → 타이틀 화면 로드
  - Expected: 파일이 없으면 조용히 건너뜀 (CLAUDE.md: "Missing audio file = silent no-op")
  - Actual: dev 서버가 없는 파일에 `200 text/html`(index.html)을 돌려주고, 8개 키 모두 "Unable to decode audio data" — uncaught page error 14건 (스튜디오 도입 때 capture-web.mjs로 발견)
  - Suspect: src/scenes/PreloadScene.js:63 (`bgmFilePaths`로 존재하지 않는 파일까지 요청)
  - AC: BGM 파일이 하나도 없을 때 타이틀 로드 시 오디오 관련 page error 0건 (capture-web.mjs의 errors 목록으로 확인)
  - AC: 파일을 넣은 키는 지금처럼 재생된다
  - AC: 테스트 또는 validate 규칙이 이 경우를 다룬다
  - Visible: no

## Done
- [x] S-006 character-story-split — 설이·보미가 각자의 스토리 트랙(인트로·엔딩)을 갖고, 슬롯 하나는 한 고양이의 이야기로 고정 (진행 중 교체 제거)
  - AC: 새 게임에서 고른 고양이의 인트로·엔딩이 `STORY_TRACKS[catId]`에서 나온다 (두 트랙은 키를 공유하지 않음)
  - AC: 일시정지 메뉴에 캐릭터 선택(교체)이 없다
  - AC: 기존 세이브는 `characterId` 고양이로 이어지고 다른 고양이 기록은 남는다
  - AC: validate가 모든 플레이어 캐릭터의 트랙(인트로·엔딩)을 검사한다
  - Visible: yes
