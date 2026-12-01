import test from 'node:test';
import assert from 'node:assert/strict';
import en from '../src/i18n/en.js';
import ko from '../src/i18n/ko.js';
import { CHARACTERS } from '../src/data/characters.js';
import { STORY_TRACKS, storyTrackFor } from '../src/data/story.js';

test('every playable cat has its own story track with an intro and an ending', () => {
  for (const character of CHARACTERS) {
    const track = STORY_TRACKS[character.id];
    assert.ok(track, `${character.id} has no story track`);
    assert.ok(track.intro.length > 0, `${character.id} intro is empty`);
    assert.ok(track.ending.length > 0, `${character.id} ending is empty`);
  }
});

test('every story track line exists in both locales', () => {
  for (const [id, track] of Object.entries(STORY_TRACKS)) {
    for (const key of [...track.intro, ...track.ending]) {
      assert.equal(typeof en[key], 'string', `${id}: en is missing '${key}'`);
      assert.equal(typeof ko[key], 'string', `${id}: ko is missing '${key}'`);
    }
  }
});

test('the two cats do not share story lines', () => {
  const [first, second] = CHARACTERS.map((character) => STORY_TRACKS[character.id]);
  const firstKeys = new Set([...first.intro, ...first.ending]);
  const shared = [...second.intro, ...second.ending].filter((key) => firstKeys.has(key));
  assert.deepEqual(shared, [], 'each cat needs keys of its own so its story can be rewritten alone');
  const introText = (track) => track.intro.map((key) => en[key]).join('\n');
  assert.notEqual(introText(first), introText(second), 'the two intros read the same');
});

test('storyTrackFor maps legacy ids and falls back to the first cat', () => {
  assert.equal(storyTrackFor('bomi'), STORY_TRACKS.bomi);
  assert.equal(storyTrackFor('boso_brave'), STORY_TRACKS.bomi);
  assert.equal(storyTrackFor('boso_swift'), STORY_TRACKS.seoli);
  assert.equal(storyTrackFor('not-a-cat'), STORY_TRACKS[CHARACTERS[0].id]);
  assert.equal(storyTrackFor(undefined), STORY_TRACKS[CHARACTERS[0].id]);
});
