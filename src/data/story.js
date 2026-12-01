// src/data/story.js
// Pure data — story text KEYS (no Phaser imports; the text lives in src/i18n).
// "Look at me!" — Seoli or Bomi, each in their own story, crosses the house to reach the Owner,
// who is locked away in the attic laboratory. Magatia homage:
// two rival toy-alchemist guilds, the Gearists and the Plushists.
// {player} placeholders are filled by the scene when it calls t().

import { getCharacter } from './characters.js';

// Each cat walks a story of their own. A save slot belongs to the cat chosen
// at New Game for its whole run (there is no in-run swap), so two tracks
// never mix. Every playable character needs a track (validated).
export const STORY_TRACKS = {
  seoli: {
    intro: [
      'story.seoli.intro1',
      'story.seoli.intro2',
      'story.seoli.intro3',
      'story.seoli.intro4',
      'story.seoli.intro5',
      'story.seoli.intro6',
      'story.seoli.intro7',
    ],
    ending: [
      'story.seoli.ending1',
      'story.seoli.ending2',
      'story.seoli.ending3',
      'story.seoli.ending4',
      'story.seoli.ending5',
    ],
  },
  bomi: {
    intro: [
      'story.bomi.intro1',
      'story.bomi.intro2',
      'story.bomi.intro3',
      'story.bomi.intro4',
      'story.bomi.intro5',
      'story.bomi.intro6',
      'story.bomi.intro7',
    ],
    ending: [
      'story.bomi.ending1',
      'story.bomi.ending2',
      'story.bomi.ending3',
      'story.bomi.ending4',
      'story.bomi.ending5',
    ],
  },
};

// The story track of a character id (legacy ids map like getCharacter;
// an unknown id falls back to the first character's track).
export function storyTrackFor(characterId) {
  return STORY_TRACKS[getCharacter(characterId).id];
}

// Story text shared by both tracks.
export const STORY = {
  hiddenPortalHint: 'story.hiddenPortalHint',
  portalOpenedHint: 'story.portalOpenedHint',
  bossWarning: {
    hugGuardian: 'story.bossWarning.hugGuardian',
    vacuumKing: 'story.bossWarning.vacuumKing',
    drEmbrace: 'story.bossWarning.drEmbrace',
    biggie: 'story.bossWarning.biggie',
  },
  // Shown (with a camera shake) when a defeated boss comes back while the
  // player is still in its map
  bossRespawn: {
    hugGuardian: 'story.bossRespawn.hugGuardian',
    vacuumKing: 'story.bossRespawn.vacuumKing',
    drEmbrace: 'story.bossRespawn.drEmbrace',
    biggie: 'story.bossRespawn.biggie',
  },
  biggieFriend: [
    'story.biggieFriend1',
    'story.biggieFriend2',
  ],
};
