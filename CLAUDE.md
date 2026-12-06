<!-- studio:project:start -->
# CLAUDE.md - Boso RPG Project Guide

## Project Overview
Boso is a 2D pixel RPG built with Phaser 3 + Vite. "Look at me!" — start as a
shelter cat (Seoli or Bomi), ride the travel airship between worlds, and
come home to the Owner locked away in the attic laboratory.
MapleStory-inspired gameplay (platforms, ropes, portals, combat, ship-style
cage voyages) with a Magatia-homage story: two rival toy-alchemist guilds
(Gearists vs Plushists) whose runaway experiments roam the house.

## Tech Stack
- **Engine**: Phaser 3 (via npm)
- **Build**: Vite
- **Language**: Vanilla JavaScript (ES modules)
- **Localization**: English + Korean through `src/i18n` (`t(key)`), Galmuri pixel
  fonts (SIL OFL, `public/assets/fonts/`)
- **Deploy target**: Vercel (free)

## Commands
```bash
npm run dev       # Start dev server
npm run build     # Production build to /dist
npm run preview   # Preview production build
npm run validate  # Node data validator (maps/portals/ropes/monsters/travel/bgm)
npm test          # Combat, animation, boss patterns, save migration and asset regression checks
npm run test:browser # Boss fights in headless Chromium (dodge bots, phases, cleanup); needs `npx playwright-core install chromium`
npm run art:build # Repack the retained generated sources (requires dev dependencies)
```

## Project Structure
```
boso-rpg/
├── public/assets/
│   ├── images/               # cats/ animation sheets + tex/ sprites + world/ scenery
│   ├── fonts/                # Galmuri9/11/14 .woff2 + Galmuri-OFL.txt (unmodified upstream files)
│   └── bgm/                  # optional BGM files (see docs/ASSETS.md)
├── docs/
│   ├── STORY.md              # Story bible (Korean, design doc)
│   ├── ASSETS.md             # Texture/BGM key registry for drop-in assets
│   └── VERIFICATION.md       # Scenario checklist + adversarial review log
├── scripts/
│   ├── validate.mjs          # Pure-Node world data + i18n validator
│   └── fontCoverage.mjs      # Node-only .woff2 cmap reader (no-tofu check)
├── src/
│   ├── main.js               # Entry point, registers scenes
│   ├── config.js             # Phaser config (RESIZE mode, pixelArt: true)
│   ├── i18n/                 # Localization (the ONLY place user-facing text lives)
│   │   ├── index.js          # t(key, params), getLang/setLang, `language-changed` event
│   │   ├── en.js / ko.js     # Flat dotted-key locale files (ko.* is the only file with Hangul)
│   │   ├── fonts.js          # pixelFont(px) size snapping + loadFonts() before the first scene
│   │   └── text.js           # addLocalizedText(): Text that rewrites itself on language change
│   ├── data/                 # PURE DATA (no Phaser imports, Node-validatable); text = locale keys
│   │   ├── maps.js           # MAPS_DATA registry + START_MAP + REGION_HOME/respawnMapFor
│   │   ├── map_*.js          # 20 maps across 3 regions (shelter/buddy/house)
│   │   ├── spawns.js         # Named entry spawns ('default', 'from:<map>') for save slots
│   │   ├── travel.js         # TRAVEL_ROUTES (cage rides) + AMBUSH_TYPES
│   │   ├── monsters.js       # MONSTER_TYPES (14) + BOSS_TYPES (4, with respawnSec) + drop tables
│   │   ├── bossRespawn.js    # isBossAlive(bossDef, bossSave, now) + BOSS_RESPAWN timing constants
│   │   ├── bossPatterns.js   # Boss attack data: PATTERN_TYPES, FAIRNESS, STATUS_RULES + the phase tables
│   │   ├── bossBalance.js    # Fight-length model (comboDps / estimateFightSeconds) for tuning boss hp
│   │   ├── quests.js         # QUESTS (kill objectives, NPC givers, rewards)
│   │   ├── items.js          # ITEMS (consumables: cookie/milk)
│   │   ├── worldmap.js       # Region-scoped world map layout + REGION_TITLES
│   │   ├── audio.js          # BGM registry (8 keys, url:null placeholders, graceful fallback)
│   │   ├── story.js          # STORY_TRACKS (per-cat intro/ending keys) + shared warning/befriend text KEYS ({player} placeholder in the text)
│   │   └── assets.js         # Optional texture override registry
│   ├── entities/
│   │   ├── Player.js         # Player (movement, ropes, combat, knockback; animated Seoli + Bomi)
│   │   ├── PatternBoss.js    # Base of the data-driven bosses: phases, pattern loop, roar, guard, minions
│   │   ├── HugBossBase.js    # PatternBoss + ground patrol (shared by Hug Guardian / Dr. Embrace)
│   │   ├── HugGuardian.js    # Field boss (Zakum homage) - HugBossBase subclass (3 phases)
│   │   ├── DrEmbrace.js      # Tutorial boss - HugBossBase subclass (2 gentle phases)
│   │   ├── Biggie.js         # Buddy House boss (own pattern code: bark wave / pounce / zoomies, befriend)
│   │   └── VacuumKing.js     # Hidden boss - floating PatternBoss (3 phases)
│   ├── scenes/
│   │   ├── PreloadScene.js   # Optional-asset loader (texture/bgm overrides)
│   │   ├── TitleScene.js     # Title (key: MenuScene): Start | Continue / New Game
│   │   ├── SaveSlotScene.js  # 3-slot list for Continue / New Game (+ overwrite confirm)
│   │   ├── CharacterSelectScene.js  # Choose Seoli (speed) or Bomi (power)
│   │   ├── StoryScene.js     # Intro text sequence ({player} substitution)
│   │   ├── GameScene.js      # Main game (multi-map, monster AI, bosses, travel boarding)
│   │   └── TravelScene.js    # Cage rides (scrolling world, countdown, ambushes)
│   ├── systems/
│   │   ├── AudioManager.js   # Key-based BGM, silent when files missing
│   │   ├── BossBrain.js      # PURE: selectPhase / pickPattern / planBurstSpots (seeded-rng testable)
│   │   ├── PatternExecutor.js # Phaser: one run class per pattern type (telegraph, hit, effects)
│   │   ├── StatusEffects.js  # PURE: player slow / stun rules (StatusTracker)
│   │   └── SaveManager.js    # localStorage save slots (boso.save.slot1-3), autosave, legacy migration
│   ├── ui/HUD.js             # HP/MP bars + map name
│   ├── ui/Menu.js            # MenuButton + MenuNav (keyboard/pointer menus)
│   └── utils/
│       ├── constants.js      # Global constants (PLAYER, SCENES, DEPTH...)
│       └── format.js         # Play-time / saved-at formatters (worded by the active locale)
├── tests/
│   ├── *.test.mjs            # `npm test`: pure Node (combat, boss brain, save, i18n, assets...)
│   └── browser/              # `npm run test:browser`: the real game in headless Chromium
│       ├── harness.mjs       #   Vite dev server + Playwright page, time stepped by hand
│       ├── bot.mjs           #   in-page reaction-delay dodge bot (window.BOT)
│       ├── scenarios.mjs     #   dodge scenarios per boss (+ negative controls)
│       └── *.browser-test.mjs  # avoidance, lifecycle (phases/roar/guard/minions/endings), DPS model
├── index.html
└── package.json
```

## Architecture

### Scene Flow
PreloadScene → TitleScene (MENU) → [SaveSlotScene] → CharacterSelectScene → StoryScene → GameScene
- Title: no save in any slot → START (slot 1). Otherwise CONTINUE / NEW GAME,
  both open SaveSlotScene. CONTINUE loads a slot straight into GameScene at
  its saved map + entry spawn. NEW GAME on an empty slot starts at once; a
  filled/corrupted slot asks "Overwrite this save?" (default focus: No).
  The slot is only written when StoryScene finishes, so backing out of
  character select never touches an existing save.
- GameScene ⇄ TravelScene: talk to Owen near a cage → boarding page → ride →
  arrival map (HP/MP carried over both ways)
- One save slot = one cat's story: the cat picked at NEW GAME owns the slot
  for the whole run (there is no in-run companion swap). Each cat has its own
  story track, `STORY_TRACKS[catId]` in `src/data/story.js` (`storyTrackFor(id)`):
  StoryScene plays that cat's intro, the ending plays that cat's ending. The
  other cat may later appear in a story as an NPC or a boss (BACKLOG S-010).
- ESC in GameScene opens pause menu (Continue / Main Menu + the language pair)
- Death → SPACE to respawn at the current region's home map; dying mid-ride
  returns to the departure map
- Vacuum King defeated → ending sequence → title (demoCleared flag)

### World (20 maps, 3 regions, cage routes as inter-region edges)
```
[Shelter Isle]  shelter_ward ── shelter_hall ── shelter_yard ═(cage 15s)═╗
[Buddy House]   sofa_ridge ── high_table(town) ── kitchen_floor          ║
                    └──── hallway_run ────┘   ⇄ (cage 60s, ambushes) ⇄ [Home]
                          │
                    bookshelf_cliffs ── backyard_gate ──(hidden)── high_table
[Home]          garden ─┬─ yard ── livingroom ── kitchen ─┬─ hallway ─┬─ playroom ── attic ─┬─ closet
                        └───────(back door)───────────────┘     │      ├─ bedroom ── rooftop ┘
                                                  basement ─────┴──────┘
```
- `START_MAP = 'shelter_ward'` (every new game runs the tutorial, Maple
  Island style; Shelter Isle is one-way — no route back)
- Regions: `shelter` / `buddy` / `house` (`map.region`); death respawn goes to
  `REGION_HOME` via `respawnMapFor()` (shelter_ward / high_table / yard)
- hallway (house) and bookshelf_cliffs (buddy) are VERTICAL climbing maps
- attic boss sets `hugGuardianDefeated` → opens hidden golden portal to closet
  (Vacuum King); backyard_gate boss sets `biggieDefeated` → opens hidden
  shortcut portal to high_table AND unlocks Owen's route home
- World map UI: M key overlays the CURRENT REGION's node/edge graph
  (src/data/worldmap.js + REGION_TITLE_KEYS; closet node hidden until its flag)
- Map data includes: `nameKey`, region, platforms, ropes, portals ({x, y,
  `labelKey`, targetMap, spawnX/Y, optional hidden/requiresFlag}), npcs ({x, y,
  `id`, `nameKey` = `npc.<id>.name`, `dialogueKeys[]`, optional texture,
  travelRoute, travelRequiresFlag, `travelLockedKeys[]`}), monsters
  ({x, y, type}), optional boss ({id, x, y}), optional guides
  ({x, y, `textKey`} tutorial signs), optional cage ({x, y} travel prop),
  bgm key, bgColors. Data holds locale KEYS only, never display text.

### Cage Travel (src/data/travel.js + TravelScene)
- TRAVEL_ROUTES: `{ nameKey, from, to, durationSec, bgm, ambush }`
  - `shelter_to_buddy` (15s, no ambush) — tutorial voyage
  - `buddy_to_home` / `home_to_buddy` (60s, ambush windows)
- Boarding: Owen NPCs carry `travelRoute`; dialogue ends on a boarding page
  (SPACE = board, walk away = stay, 600ms anti-mash lockout).
  `travelRequiresFlag` + `travelLockedLines` gate a route behind a save flag.
- TravelScene: cage interior with free movement/combos/potions/wind gust, scenery
  scroll, countdown text; timer accumulates frame delta (no wall clock).
- AMBUSH_TYPES: `vroom` (dasher: edge telegraph → streak across the player's
  lane, invulnerable) and `rumble` (tanker: slow advance + expanding
  shockwave rings, killable, direct treat/EXP reward).
- Death mid-ride → departure map, full-heal respawn.

### Monster System (type-driven AI)
Types defined in `src/data/monsters.js`; AI in GameScene.updateMonsterAI
(receives frame delta for the integrating movements):
| Type | Movement | Reference |
|---|---|---|
| bangul | `snail` — slow patrol, random pauses, turns at walls/ledges | MapleStory snail |
| gong | `bouncer` — hops ignoring terrain, 40% toward player, squash/stretch | slime/mushroom |
| laser | `flyerDash` — gravity-free waypoint wander, dashes at player <280px | Stitch |
| nabi | `sineGlider` — horizontal patrol + sine-wave altitude | butterfly |
| pari | `jitter` — fast erratic retargeting, 50% player bias, leashed | fly |
| robo | `charger` — patrol → windup rattle 0.5s → straight charge (off ledges) | wild boar |
| dustmote | `floater` — vertical rise/sink bobbing + leashed drift | dust in sunlight |
| lonesome | `shyGhost` — follows slowly, flinches + retreats when close | loneliness itself |
| straykitten | `pouncer` — fast chained hops + occasional pounce at player | kitten |
| sockslinker | `inchworm` — contract (squash) → extend (burst forward) → rest | inchworm sock |
| yarnroller | `roller` — constant roll, accelerates, wall-bounce speed boost | yarn ball |
| crumbhopper | `multiHop` — 2-3 quick low hops in a row, then rest | skittering crumb |
| mothcircler | `lampOrbit` — circles spawn point; break-off dash; returns | moth at a lamp |
| rcracer | `racer` — full-speed runs; drift-skid tilt telegraph before turns | RC car |
HP/touch damage/EXP come from MONSTER_TYPES (map data holds only x, y, type).
Optional `alpha` renders a type translucent (lonesome, dustmote).

### Bosses
Hug Guardian, Dr. Embrace and Vacuum King are **data-driven PatternBosses**
(MapleStory-style: HP phases, telegraphed attacks, enrage). Biggie still runs
his own pattern code. Details and tuning notes: `docs/BOSS_PATTERNS.md`.
- **Split**: data `BOSS_TYPES[id].phases` (src/data/bossPatterns.js, Phaser-free)
  → brain `systems/BossBrain.js` (`selectPhase`, `pickPattern`; pure, tested with
  a seeded rng) → executor `systems/PatternExecutor.js` (one run class per
  pattern `type`; draws the telegraph, applies hitboxes/effects) → entity
  `entities/PatternBoss.js` (the loop). A phase is
  `{ hpBelow, gapMs, roarKey?, enrage?: { cooldownMult, speedMult }, patterns }`,
  a pattern `{ id, type, nameKey, weight, cooldownMs, telegraphMs, overlap?, params }`.
- **Phases**: a phase starts once HP drops STRICTLY below its `hpBelow` (exactly
  60% is still phase 1). Changing phase cancels the running patterns and plays a
  ~1s invulnerable roar (shake, flash, `roarKey` banner). The last phase of the
  two big fights is an enrage: shorter cooldowns, faster movement (never shorter
  telegraphs). The HP bar shows a tick at every phase boundary.
- **Pattern types**: `meleeSwipe` (hitbox in front, step back/jump), `areaSlam`
  (red ground zone(s) on the player or N random spots, move out), `projectile`
  (aimed spread or an edge-to-edge floor sweep), `dashSweep` (the boss flattens
  and charges along the floor, jump over), `fieldWide` (hits everyone on the
  ground; be airborne or stand in the green safe zone), `pull` (sustained pull
  toward the boss, walk against it), `summon` (existing monster types, capped),
  `guard` (no damage for a while). `onHit: { status, ms }` adds slow/stun.
- **Timing**: everything runs on `PatternBoss.clock`, a frame-delta clock, so a
  paused game or hidden tab never skips a telegraph or cooldown (no Date.now()
  in boss patterns). `overlap: true` patterns may run together (Vacuum King's
  suction + dust balls from phase 2); otherwise one pattern at a time with
  `gapMs` between them. Cooldowns start when a pattern starts.
- **Fairness (validated + tested)**: damaging attacks `telegraphMs >= 600`,
  `fieldWide >= 1000`; never the same fieldWide twice in a row; at most 4
  minions alive per boss; every phase has a pattern that is ready again by the
  next pick (the boss can never stall); every `pull` is weaker than the slowest
  cat's move speed (walking against it always works); a stun lasts at most
  1.5s and leaves 2s of immunity. Telegraph visuals are Phaser Graphics: a red
  area that fades in and blinks in its last quarter, a name callout above the
  boss (a banner for fieldWide / full power suction), tint + scale wind-up.
- **Hug Guardian** (attic, 3 phases at 60% / 30%): Paw Swipe (`meleeSwipe`, gains
  slow from phase 2), Hug Grab (`areaSlam` on the player, stun), Call Friends
  (`summon` bangul x2); Group Hug (`fieldWide`, the old field hug with its green
  safe zone) from 60%; Cuddle Shield (`guard` 3s) + enrage (cooldowns x0.7,
  speed x1.3) from 30%. **Dr. Embrace** (shelter_yard, 2 phases at 50%): Arm
  Reach (`projectile` along the floor), Check-up Slam, then Check-up Hug
  (`fieldWide`); beating him sets `tutorialCompleted` + `drEmbraceDefeated`.
- **Biggie** (backyard_gate): territorial ground boss — barkWave (expanding
  knockback ring), pounce (telegraphed parabolic leap onto the player),
  zoomies (multi-pass field sprints, extra contact damage). At 0 HP he is
  BEFRIENDED (hearts + banner + trots off), not killed; flag `biggieDefeated`.
- **VacuumKing** (closet, floating, 3 phases at 50% / 25%): Suction (`pull`),
  Dust Balls (`projectile` spread x3), Floor Sweep (`dashSweep`); suction and
  dust balls may overlap and Call Flies (`summon` pari x2) joins from 50%;
  Bag Burst (`areaSlam` x3 random spots) and Full Power Suction (stronger `pull`;
  the boss drops to the floor and touching it deals heavy damage) + enrage from
  25%. `pull` adds velocity to the player AFTER Player.update (see
  GameScene.update order). Boss updates MUST stay after player update.
- **Minions**: `GameScene.spawnMinion(type, x, {groundY, airY}, owner)` makes an
  ordinary monster flagged `summoned`: no respawn, no EXP/drops/quest progress,
  not part of the saved map state; `removeMinions(owner)` fades them out when the
  boss dies. They are appended after the map's own monsters.
- **Player status effects** (`systems/StatusEffects.js`, applied by
  `Player.applyStatus`, timed on `scene.time.now`): `slow` = move speed x0.6;
  `stun` = no input at all (movement, attacks, rope, potions, gust), max 1.5s,
  then 2s of immunity. Icons (orbiting stars / chevrons + blue tint) show above
  the player; death clears them.
- **Fight length**: boss `hp` is tuned with `data/bossBalance.js`
  (`BOSS_TYPES[id].balance = { intendedLevel, uptime }`); `npm test` fails when a
  full fight at the intended level leaves 2-4 minutes for either cat.
- All: die() → scene.onBossDefeated(id) → SaveManager.recordBossDefeat (sets
  flag `<id>Defeated`, writes `bosses[id]` first/last defeat times, autosaves,
  returns `{ first }`); hidden portals gated on that flag are revealed
  generically. A fresh New Game starts with every boss alive.
- **Respawn (story progress vs alive state)**: two separate questions.
  *Story progress* ("ever defeated") is permanent: the `<id>Defeated` flag +
  `bosses[id].firstDefeatedAt`; read it with `SaveManager.hasDefeatedBoss(id)`.
  *Alive state* ("in the map now") is derived: `isBossAlive(def, save, now)`
  in `data/bossRespawn.js` — alive if never defeated OR
  `now - lastDefeatedAt >= respawnSec * 1000` (wall-clock `Date.now()`, so it
  keeps running while the game is closed; a defeat stamped in the future,
  i.e. clock set back, counts as alive). `respawnSec` lives on each
  BOSS_TYPES entry (hugGuardian 300, vacuumKing 600, drEmbrace 300,
  biggie 300 — tunable). `SaveManager.isBossAlive(id)` wraps it for the slot.
  - GameScene.initBoss checks alive state on map enter: alive → spawnBoss(),
    away → `this.bossRespawn = { phase: 'waiting' }`. updateBossRespawn(delta)
    (frame-delta driven, so pause/hidden tab never skip a phase) polls every
    `BOSS_RESPAWN.checkIntervalMs`; when due: warning (camera shake +
    `STORY.bossRespawn[id]`) → 2s → wait while the player is within
    `clearRadiusPx` of the boss spawn point (max 5s, then spawn anyway) →
    spawnBoss(). The same watcher is re-armed after every kill.
  - Only the FIRST defeat (`first === true`) runs story: unlock flags
    (`tutorialCompleted`, `demoCleared`), hidden-portal reveal + hint text,
    the Vacuum King ending, Biggie's befriend banner (Biggie.die asks
    `scene.isFirstBossDefeat(id)` before `onBossDefeated` records it). Later
    kills only pay EXP/treats/items and count toward kill quests.
  - Boss HP is never persisted: leaving the map or reloading respawns at full HP.
  - Dev only (`import.meta.env.DEV`, stripped from production): **F9** in a map
    or `window.bosoDev.resetBossTimers()` backdates every `lastDefeatedAt` by
    `respawnSec` (story flags and `firstDefeatedAt` are untouched).
    `window.bosoDev.game` (a promise of the Phaser.Game) and
    `window.bosoDev.SaveManager` let browser scripts start a map and drive a
    boss: `game.scene.getScene('GameScene').boss.startPatternById('hugGrab')`.

### Systems
- **EXP/Leveling**: MONSTER_TYPES/BOSS_TYPES carry `exp`; Player.gainExp →
  levelUp (+12 HP, +6 MP, +2 ATK, full heal); expToNext = 30 + level*25.
  Progress persists per character id INSIDE each save slot (a New Game resets
  it; slots never share levels, treats, items or quests).
  HUD shows Lv + EXP bar + Treats; CharacterSelect is only reached for a New
  Game, so both cards always show Lv.1.
- **Characters**: only `seoli` (fast, wind claws + X gust) and `bomi`
  (high HP/ATK, short-range paws). Canonical definitions and animation frames
  live in `src/data/characters.js`. Boso is the game name, never a playable dog.
  Both use 96px frames at 1.125 scale, preserving the original physics footprint
  and foot anchor through a custom origin. Portals are 72x96 and stand on their
  supporting platform; label and interaction positions follow their art.
  Bosses and NPCs use their configured visible heights times the same 1.5
  enlargement, compensating for PNG padding with `EntityArt.js`. Physics and
  boss combat bounds retain their original sizes; use `bossCombatBounds()`
  instead of sprite image bounds. Boss tweens/reset scales must include
  `this.art.scale`. NPC labels and hints follow the visible top edge.
  Regular monsters and ship ambushers use that same visible-height ratio via
  `applyEntityArt()`; use `entityCombatBounds()` for damage, and multiply all
  AI squash/stretch/respawn scales by the entity's `art.scale`.
  Holding CTRL cycles three strikes (1x / 1.15x / 1.5x ATK); each swing hits a
  target once. DOWN crouches and reduces hurt height from 56px to 28px.
  Wind claws travel outward; Bomi's melee stays close. Damage/rope grabs cancel swings.
- **Drops**: MONSTER_TYPES.drops = { treatsMin/Max, items: [{key, chance}] };
  killMonster spawns physical pickups (bounce, auto-collect on touch,
  15s despawn with blink). Bosses and travel ambushes award drops directly.
- **Items**: src/data/items.js; hotkeys 1 (Cookie +40 HP), 2 (Milk +30 MP);
  bag overlay on I. MP regenerates +2/2s naturally. Both work mid-ride.
- **Wind Gust (Seoli)**: X key fires 'proj_bark' (retained internal key; 4 MP, 350ms cd, 280px range,
  0.8x ATK); hits monsters, bosses, and Rumble ambushers.
- **Quests**: src/data/quests.js kill-count quests (`giver` is an NPC `id`;
  text via `titleKey`/`offerKeys`/`reminderKey`/`completeKeys`); NPC markers (! available,
  ? ready); accept/turn-in on dialogue open; per-NPC quests chain in order.
  Boss quests auto-complete if the boss flag is already set.
- **NPC dialogue**: SPACE near an NPC opens a dialogue box; SPACE advances,
  auto-closes when walking away. `{player}` in lines is replaced with the
  character name. Owen NPCs append a travel boarding page. Lines are kept as
  thunks so a language switch re-renders the open page.
- **Localization (English / Korean)**: `src/i18n` (see Code Conventions).
  `t(key, params)` falls back current language → English → the key itself (a
  dev-only `console.warn` names the miss). The language lives in
  `boso.settings.lang` (global, shared by every save slot); with nothing stored
  a browser whose `navigator.language` starts with `ko` gets Korean, anything
  else English. The title screen has one button per language (each written in
  its own language); the pause menu has the same pair. `setLang()` persists and
  emits `language-changed` — no reload: Title restarts itself, GameScene redraws
  (HUD, labels made with `addLocalizedText`, open dialogue/bag/map, pause menu),
  TouchControls relabels. Text created once and kept (`add.text`) must either go
  through `addLocalizedText` or be rebuilt in a `language-changed` handler.
  All text uses Galmuri (Hangul + Latin): `pixelFont(px)` snaps to a size on the
  font's own grid (9/11/14 px × integer) so pixels stay crisp; never set
  `fontFamily`/`fontSize`/bold by hand. `loadFonts()` runs before `new Phaser.Game`.
  Seoli, Bomi and Owen have Korean names in `ko.js` (`character.*.name`,
  `npc.owen.name`); Biggie, Dr. Embrace and the NPC given names stay romanized
  until their spelling is decided (the cast may change). Korean text that
  follows `{player}` / the character names may only use particles that fit
  vowel-final names (all three Korean names are).
- **SaveManager (save slots)**: up to 3 slots, one JSON object each in
  localStorage `boso.save.slot1` … `boso.save.slot3` (schema v1):
  `{ version: 1, slot, createdAt, updatedAt, playTimeSec, mapId, spawnId, hp,
  storyFlags, bosses: { <id>: { firstDefeatedAt, lastDefeatedAt } },
  characterId, characters: { <charId>: { level, exp, treats, items, quests } } }`.
  `characterId` is fixed for the slot's life (one cat per run). Slots saved
  before the story split may also hold a dormant `characters` record of the
  other cat (from the old pause-menu swap): it is kept, never deleted, and the
  slot resumes as its `characterId`.
  Global settings (not per slot) live in `boso.settings` (currently `lang`;
  `getSettings()/updateSettings()`). `getFlag/setFlag/getCharacter/
  setCharacter` read and write the ACTIVE slot (set by `startNewGame(slot, cat)`
  or `continueSlot(slot)`). Node-safe; every storage access is try/catch with
  an in-memory fallback, and the title shows a notice when storage is blocked.
  - Autosave only (no manual save): after every map entry (GameScene.create,
    which also covers portals, death respawn and cage arrival), on boss
    defeat, and on `visibilitychange` → hidden. Position is the entry spawn
    (`spawnId`), never raw x/y: `'default'` (map spawnX/Y) or `'from:<map>'`
    (the landing point of the portal in <map>); both come from
    `src/data/spawns.js`, derived from map data. Unknown spawnId → default.
  - `playTimeSec` accrues only between `beginPlay()/endPlay()` (GameScene and
    TravelScene) while the tab is visible. hp <= 0 is never saved; a loaded hp
    is clamped to 1..maxHp.
  - parseSlot() rejects invalid JSON, unknown version, unknown mapId, wrong
    slot number or malformed fields → the slot lists as "Corrupted" and is
    never auto-deleted. New Game into a slot resets ALL state.
  - Legacy: `boso_save_v1` (version 3 single blob) is converted once, on boot
    (`migrateLegacy()` in main.js), into slot 1 if all slots are empty, then
    removed. Position = `high_table` if `tutorialCompleted` else START_MAP;
    flags and every character record are kept (old swift/brave → Seoli/Bomi
    mapping still applies); bosses already flagged defeated get a record
    stamped at migration time. The legacy key is kept if slot 1 cannot be
    written.
  Flags: tutorialCompleted, drEmbraceDefeated, biggieDefeated,
  hugGuardianDefeated, vacuumKingDefeated, demoCleared. (`<id>Defeated` is
  story progress and never clears; `bosses[id].lastDefeatedAt` drives the
  respawn timer — see Bosses › Respawn.)
- **AudioManager**: `play(scene, key)` / `stop()`. Missing audio file = silent
  no-op. Same key keeps playing across map changes. BGM registry entries may
  carry `url: null` (default path lookup) or a custom path string.
- **Asset overrides**: PreloadScene tries `assets/images/tex/<key>.png` for all
  keys in `src/data/assets.js`; loaded keys skip procedural generation
  (every generator is guarded by `textures.exists`). See docs/ASSETS.md.

### Controls
Touch-capable devices also get `ui/TouchControls.js`: a four-way pad, HIT,
JUMP, Seoli WIND, TALK/NEXT and CONTINUE. The extra-controls button exposes
HP/MP and (on maps) BAG/MAP/MENU. `systems/ControlState.js` merges keyboard
and independent pointer holds; do not synthesize browser key events. Every
scene must destroy its touch UI and clear held pointers on shutdown. Use
`touchControls.waitForContinue()` for death/ending so phones cannot get stuck
at a keyboard-only prompt. Mobile HUD sits at the top; camera padding keeps
the player above the pad, and MAP/BAG provide map/quest details.

| Action | Key |
|--------|-----|
| Move | ← → |
| Jump | ALT |
| Three-hit combo | CTRL (hold or repeat) |
| Crouch | ↓ on ground |
| Drop through platform | ↓ + ALT |
| Grab rope (up) | ↑ near rope |
| Grab rope (down) | ↓ near rope top |
| Climb rope | ↑ / ↓ while on rope |
| Jump off rope | ALT (+ optional ← →) |
| Enter portal | ↑ near portal |
| Talk to NPC / advance dialogue / board cage | SPACE |
| Wind Gust (Seoli only) | X |
| Use Cookie / Milk | 1 / 2 |
| Bag & quest log | I |
| World map (current region) | M |
| Pause menu | ESC |
| Respawn after death | SPACE |

### Platform Rules
- Ground (isGround: true): full collision, cannot drop through
- Floating platforms: ONE-WAY (solid from above only) — jump up through them,
  drop through with ↓ + ALT; hopping monsters pass through them freely
- Flying monsters have no platform colliders at all

### Knockback
- Player: takeDamage(amount, dir) → velocity push + 0.3s input lock (isKnockedBack)
- Monsters: velocity push; flyers re-steer via their AI instead of vy pop

## Code Conventions
- Code, identifiers, comments and commit messages are in English
- **User-facing text only through locale files and `t(key)`** — no hardcoded UI
  strings in scenes, entities, UI or data. Data stores keys (`nameKey`,
  `labelKey`, `textKey`, `dialogueKeys`...), scenes call `t()`. Symbols/glyphs
  with no words (arrows, the heart) may stay literal.
- **Hangul is allowed ONLY in `src/i18n/ko.*`** (docs/ may be Korean). Add every
  new key to BOTH `en.js` and `ko.js` with the same `{placeholders}`
- No console.log in src/ (validator enforces these rules)
- Constants in UPPER_CASE in constants.js; scene keys in SCENES; DEPTH ordering
- Map/monster/travel/audio/story data is PURE (no Phaser imports) so
  scripts/validate.mjs can import it under Node

## Validation & Verification
- `npm run validate` — check groups: map fields, support rule (spawns/portals/
  NPCs/ground monsters have platforms below), portal targets & bounds,
  reachability BFS from START_MAP (portals + travel routes as edges), town
  reachability for buddy maps, monster types, boss placement (4 required),
  rope anchoring, bgm keys, regions + world map layout coverage, travel route
  integrity (endpoints/duration/bgm/ambush windows), NPC travel references,
  guide/cage placement, texture key registry coverage, quest/drop integrity,
  save slots (default spawn per map, portal → 'from:<map>' spawn ids, slot
  schema create→serialize→parse round-trip, loader rejects wrong version /
  unknown mapId), boss respawn (numeric respawnSec > 0 per boss, STORY.bossRespawn
  text, isBossAlive: never defeated / just defeated / exactly at timer / after
  timer), story tracks (every playable cat has a `STORY_TRACKS` entry with a
  non-empty intro and ending, no track for an unknown cat), boss patterns (known types, weights > 0, cooldowns >= 0, phases sorted
  with the first at 1.0 and `roarKey` on the rest, telegraph minimums, summoned
  monsters exist and respect the cap, per-type params, always-ready filler, a
  1000-pick simulation with no stall and no consecutive fieldWide, pulls below
  the slowest cat's speed, exactly 3 phases ending in an enrage for the big
  fights), i18n (en/ko have the same keys and placeholders, every key referenced
  by data or by a static `t('key')` exists in en, `t()` passes the placeholders
  its string needs, every glyph of both locales exists in all three Galmuri
  fonts = no tofu, the font license ships), and a source scan (no Hangul outside
  `src/i18n/ko.*`, no console.log, no string literal handed to `add.text(` /
  `setText(`, no reads of the removed text fields)
- `npm run test:browser` — slower, optional, not part of `npm test`: boots the
  dev server and drives the real bosses in headless Chromium (`playwright-core`;
  install a browser once with `npx playwright-core install chromium`, or set
  `PLAYWRIGHT_BROWSERS_PATH`). The render loop is stopped and frames are stepped
  by hand, with `Date.now()` following the stepped clock, so runs are
  deterministic and about 17s long. It checks that every damaging boss attack
  can be dodged by a bot that reacts 250ms after the telegraph (both cats, real
  physics) while a player who stands still gets hurt (negative controls), that
  phase changes / roar / guard / slow / stun / minion cap / every way a fight can
  end behave and clean up, and that the fight-length model's combo DPS matches
  the game. New boss patterns should get a scenario in
  `tests/browser/scenarios.mjs`. Specs are serialized into the page, so they may
  not close over anything outside their arguments and `window.BOT`.
- `npm run build` — must pass with zero errors

### Adding New Maps
1. Create `src/data/map_newmap.js` (copy an existing map's shape, set region);
   add `map.<id>.name`, `portal.<id>.<target>` and any `npc.*` / `guide.*` keys
   to en.js AND ko.js
2. Register in `src/data/maps.js` MAPS_DATA
3. Add a portal in an existing map pointing to the new key (or a travel route)
4. Add a WORLD_MAP_LAYOUT entry for the region's overlay
5. Run `npm run validate`

### Adding New Monster Types
1. Add entry to MONSTER_TYPES in `src/data/monsters.js` (stats + movement key)
2. Add texture generation in GameScene.createMonsterTextures (guard exists)
3. Add a movement case in GameScene.updateMonsterAI (ground movements also go
   into GROUND_MOVEMENTS in validate.mjs; flyers into FLYING_MOVEMENTS in
   GameScene)
4. Add the texture key `monster_<type>` to `src/data/assets.js` (validator
   enforces this)
5. Add `monster.<type>.name` to en.js and ko.js and point `nameKey` at it

### Adding New Travel Routes
1. Add entry to TRAVEL_ROUTES in `src/data/travel.js` (from/to/duration/ambush)
   (`nameKey` → `travel.<route>.name` in both locales)
2. Give the departure map an Owen-style NPC with `travelRoute` + a `cage` prop
3. Run `npm run validate` (route integrity + NPC reference checks)

## Planned Features (next)
- Shop NPC (spend Treats)
- More quest types (fetch/escort), quest chains across regions
- Real BGM files (keys ready — see docs/ASSETS.md)
- More in-between animation frames and individual NPC variants
- Tutorial skip for players with `tutorialCompleted`

## Studio Notes (added at adoption, 2026-11)
- The Claude Code studio runs this repo: settings in `.claude/studio.yaml`, rules in
  `.claude/studio/STUDIO.md` (imported below). Commands: `/next`, `/spec`,
  `/plan-stories`, `/build`, `/qa`, `/playtest`, `/done` (guide: `.claude/studio/GUIDE.md`).
- Design docs: `docs/BRIEF.md` (one page), `docs/BACKLOG.md`, `docs/DECISIONS.md`;
  working specs in `docs/specs/` (gitignored). This file stays the source of truth
  for how systems work; update it in the same story that changes a system.
- `GAME_DESIGN.md` and `docs/STORY.md` (v0.4) predate the Seoli/Bomi rewrite and the
  Korean localization. They are historical: do not design or build from them.
- Player-facing text: every new key goes into BOTH `src/i18n/en.js` and `ko.js`
  (`studio.yaml` `language.ingame: en` only means "no Hangul outside ko.js").
- Checks: `npm run validate` (also runs before every commit), `npm test`,
  `npm run build`. `npm run test:browser` is slow and optional: run it for stories
  that touch bosses or combat feel (needs `npx playwright-core install chromium`).
- Playtest: `npm run dev`, then capture with `.claude/scripts/capture-web.mjs`
  (uses the existing `playwright-core`). Jump into maps and bosses through the dev-only
  `window.bosoDev` hooks (see Bosses › Respawn) instead of playing through menus.
- Release verification notes keep going into `docs/VERIFICATION.md` (Korean).
<!-- studio:project:end -->

## Stack

<!-- studio:stack:start -->
### Web game — Phaser + Vite (pack: web-phaser)
- Engine: Phaser (major version from `package.json`), bundled by Vite; JS or TS as the project uses.
- Run `npm run dev` · build `npm run build` → `dist/` · deploy as a static site (e.g. Vercel).
- Specialist: **phaser-specialist**. Path rules: `.claude/rules/web-phaser.*.md`.
- Data layer: plain JSON/JS modules under `paths.data` with **no Phaser imports**, so `checks.validate` can load them in Node.
- Assets under `paths.assets` are served as-is; sprites are texture atlases or fixed-grid spritesheets. Pixel art: `pixelArt: true`, integer zoom.
- Maps: Tiled JSON (embedded tilesets, object layers for spawns/portals) or plain data modules, whichever the project uses; validate portals and spawns either way.
- Playtest: dev server + `node .claude/scripts/capture-web.mjs` (Playwright). Jump to scenes with a dev-only URL param or `window` debug hook.

<!-- studio:stack:end -->

## Studio

@.claude/studio/STUDIO.md
