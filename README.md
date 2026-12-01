# Daily Drop

A mini-game library that grows by one game every day. Each game is skinned on something trending, or on a great public-domain character or story, and has a real score chase with a shared leaderboard.

Live: https://jplays2207.github.io/daily-drop/ (every push to `main` deploys).

## Layout

- `index.html`: the library. Reads `games.json`, newest first. The newest game is the big "today" card; older ones are a grid of thumbnails, each showing its current #1.
- `games.json`: one entry per game: `date`, `slug`, `title`, `title_ar`, `emoji`, `trend`, `trend_ar`, `pitch`, `pitch_ar`, `source`, `colors`, `thumb`, `lb`.
- `lb.js`: the shared leaderboard. A game includes `<script src="../lb.js"></script>`, puts `<div id="lb"></div>` on its game-over screen and calls `DD.show(el, '<lb key>', score)`. Keys are 2-17 chars of a-z and `_`. Scores live on the Ala Janb game server (`/api/scores`, field `b_dd_<key>`); only the score data is shared, nothing in Ala Janb changes.
- `YYYY-MM-DD-slug/index.html`: the game, one self-contained file.
- `YYYY-MM-DD-slug/thumb.svg`: the game's square thumbnail (400×400), a real illustration of the game, never blank or just an emoji.

## Daily recipe

Runs every day at 06:47 Riyadh time as a scheduled task. If `games.json` already has an entry for today's date, stop.

### 1. Pick the theme
- **Mix it up.** International by default. Rotate across cultures and regions: global internet trends, sport, film/music moments, space, science, food, holidays and festivals around the world. Gulf/Arab themes are welcome some days, not every day. Check the last 7 entries in `games.json` and pick a different region/vibe.
- **Calendar events come first.** Every run, search what's on the calendar today and in the next 7 days worldwide. If a big cultural, religious-festive or sporting moment is today or within a few days, make it the theme (a lead-up game is fine, e.g. a countdown game the day before). Look out for:
  - Holidays and festivals: New Year, Christmas, Hanukkah, Diwali, Lunar New Year, Ramadan (start, nights, Eid al-Fitr), Eid al-Adha, Saudi National Day and Founding Day, UAE National Day, Halloween, Valentine's Day, Holi, Nowruz, Songkran, Day of the Dead, Thanksgiving, Carnival, Oktoberfest.
  - Sport: Premier League, La Liga, Saudi Pro League, Champions League and NBA season starts and finals, Super Bowl, World Cup and Olympics, F1 races (especially Saudi, Bahrain, Abu Dhabi, Qatar), Wimbledon, the Tour de France, big boxing nights.
  - Seasons and culture: Riyadh Season, Ramadan nights, back-to-school, Black Friday, summer holidays, award shows, big game or film launches (skin the vibe, never the IP).
  - Always check real dates with a search (Islamic dates shift each year). Never guess a date.
  - Religious occasions get a warm, festive, respectful skin (lanterns, family, food, fireworks), never jokes about the faith itself.
- **Trending** (other days): something heavily trending today. Keep a source URL.
- **Public-domain IP** (some days, or combined with a trend): characters and stories that are free to use. Good sources:
  - US public domain as of 2026: works published 1930 or earlier, e.g. Betty Boop's first 1930 version, Pluto's first appearance (as Rover), early Popeye (1929 comic), Steamboat Willie-era Mickey (1928 film version only), Tintin's first book (US only), Nancy Drew's first books, Sam Spade, Winnie-the-Pooh and Piglet (book versions, not Disney's look), Peter Pan, The Wizard of Oz books, Alice in Wonderland, Sherlock Holmes, Dracula, Frankenstein, Robin Hood, King Arthur, Sinbad and the Thousand and One Nights, Journey to the West's Monkey King, Greek/Norse/Egyptian myths, Aesop, Grimm, Andersen, world folklore.
  - Only use the version that is actually public domain (the original book/film look, never a later redesign). Never use trademarks as the game's name or logo (e.g. don't call a game "Mickey Mouse ..."). Note US vs. rest-of-world differences in the source line.
- **Never:** Pac-Man, Tetris, Mario, Sonic, Pokémon or any other owned game, character, name or look, even "inspired by". Game *genres and mechanics* are free: a maze chase, a falling-block puzzle, a runner, a shooter are all fine as original games with original art and names.
- **Skip:** deaths, disasters, wars, crimes, illness, divisive politics, religion, real people's faces/likeness, brand logos.

### 2. Design a real game, not a toy
Every game must have:
- **Points** that reward skill, not just survival time.
- **A core loop with depth**: at least three of combos/multipliers, power-ups, enemy or pattern variety, levels/waves/phases that change the play, risk-vs-reward choices, a boss or rush moment, near-miss bonuses.
- **Difficulty that ramps** so a good run feels earned (target: first run 30-60s, a great run 3+ min).
- **The leaderboard** (`lb.js`) on game over, plus local best score.
- **One-thumb controls** on mobile (tap, hold, drag or swipe), keyboard on desktop.
- Start screen that shows the theme in one line and how to play in one line; instant restart; share button (`navigator.share`, clipboard fallback); link back to `../`.
- EN default with an عربي toggle (`localStorage` key `daily_lang`). Witty copy that fits the theme's culture.
- Art drawn with canvas/SVG/CSS plus emoji where useful. Juice: particles, screen shake, pop text for points.
- Vary the genre from the last 7 days (catcher, runner, maze chase, shooter, rhythm/timing, puzzle, physics/aim, snake-like, stacker, brawler...).

### 3. Thumbnail
Draw `thumb.svg` (400×400): the game's key scene or hero, bold and readable at 96px.

### 4. Add it
Add the entry to the top of `games.json` with `thumb` and `lb` set.

### 5. Test
Serve the repo root locally and load the library and the new game in headless Chromium at iPhone 13 size: no console errors (the leaderboard server can't be reached from the cloud sandbox, so its "offline" message is expected there), a run starts, scores points and can end.

### 6. Send it for testing
Commit `Daily drop YYYY-MM-DD: <title>` on a branch and open a pull request into `main`, assigned to jplays2207. Publish the game as a private Claude Artifact (inline `lb.js` into that copy and point "More games" at the live site) so J can play it on their phone.

### 7. Go live
J plays it and merges the pull request. The merge deploys to the live library.
