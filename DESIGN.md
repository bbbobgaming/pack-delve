# Pack Delve — Design Decisions

Agreed with the player on 2026-11-26. Discuss changes before implementing them.

## Core
- Original backpack auto-battler / dungeon crawler for phone (portrait, touch).
- All base numbers live in `game-data.js` (plain text between the backticks): settings, status effects, items (with ASCII shapes), monsters, permanent upgrades.

## Items & bag
- Items have shapes (polyominoes drawn with `X`). More cells = more power.
- All items rotate (tap item → Rotate, or tap a second finger / press R while dragging).
- Bag starts 6×6, can grow up to 10×15. Early floors give easy growth.
  Later: chance to take a defeated crawler's bag if bigger.
- **Merge is the core system:** two identical items of the same tier → one item, tier +1 (max 5). Shape stays the same.
- Adjacency = any edge touching. Whetstone (+damage) and Hourglass (+speed) buff touching items.
- Stash: a list limited by **total cell count** (default 60). Stashed items do nothing in battle.

## Run rules
- 10 lives. Each defeat costs lives: 1 early, more deeper, max 3 (`life_loss` setting).
- After a win: heal 30% max HP; the rest of HP carries over.
- After a defeat: return to before the latest path choice, that path is blocked, heal to full.
  (Stage 1: you retreat to a new enemy on the same floor and heal to full.)
- No shop between fights. After a win: 1 random item drop, tier rises with depth.
  Drop popup: **Keep** or **Sell now**. Kept items can only be sold later at a merchant.
- Crawlers drop 2 items from their bag, bosses 4 (better quality).
- Embers + permanent upgrades stay for now (list to be revised later).

## Play-test changes (agreed 2026-11-26)
- No boss before floor 10 (`first_boss_floor`). Boss multipliers unchanged for now.
- Drops stay random; 20% chance of a second drop after a win.
- Guaranteed merchant at floor 5 (no fight).
- HP carry-over stays. Fixes: **Campfire** encounter heals 50% max HP.
- **Healing Potion** item: 2 charges, each heals 30% max HP (auto in battle when low, or drink between fights).
  Refill charges at merchants. Beating a boss adds 1 charge (no full heal after boss).
- Lifesteal: not for now (too easy to make OP).

## Play-test round 2 (agreed 2026-11-26)
- **1 floor = 1 path** (3–5 rooms). Monsters grow per room; loot tiers, bosses, life loss scale per floor.
  Boss = last room of floor 3, then every 3 floors. Guaranteed merchant = first room of floor 2 (10 items).
- Merchants: 5–15 items (10 at the guaranteed one).
- Fork cards show only the colored odds bar; tapping a card zooms in with the color names (no numbers).
- Paths: Dark Tunnel, **Big Path** (merchants + campfires), **Shimmering Path** (blessing 10%, curse 10%,
  campfire 10%, Sacred Shrine 1%, Cursed Shrine 1%). Other paths: blessing + curse about 5% total.
- **Curses are temporary**: hindered next fight, lose 10% HP, lose fixed gold by floor,
  a random item can't merge for 5 rooms, next enemy +20%.
- **Sacred Shrine**: choose 1 of 3 strong permanent (run) blessings.
- **Cursed Shrine**: a pact — choose 1 of 2 **relics**: an item with a strong blessing AND a curse,
  active only while the relic is in the bag (stash it to turn both off). Max HP curses at most −10%.
- No back-to-back repeats of the same special room (merchant→merchant, campfire→campfire, …);
  different specials may follow each other.
- ~2 s walk animation between rooms with an encounter reveal (tap to skip).

## Round 4 (agreed 2026-11-27)
- Every path can roll every room type (low % outside its specialty). No random campfires:
  Dark Tunnel always ends with a campfire; the floor-2 merchant is an extra room. Extra rooms don't count in path length.
- First merchant shows a "First Delve Gift" popup for the free bag upgrade.
- Crawlers from floor 3: 20% of enemy rooms, growing to 95% on floor 10. Random bag of real items (no placement
  bonuses), random character art, inspectable. Win: 2 items from its bag + 30% chance to take a bigger bag.
- Floor 10 = final floor for now; its last room is a crawler final boss. Other bosses stay monsters.
- Dark fantasy interface theme.

## Art direction (agreed 2026-11-26)
- Final game: **all pixel art**. Free CC0 packs are used as placeholders; emoji fill the gaps.
- Sprites stretch over the whole item shape (rotate diagonal art upright, trim, cover + crop to cells),
  per-item `sprite`, `sprite_angle`, `sprite_fit` in game-data.js.
- Every asset goes into CREDITS.md and the in-game Credits screen. The player plans to support artists later.

## Status effects
| Effect | Kind | Rule |
|---|---|---|
| Poison | DoT | weak, long-lasting, stacks, ignores armor |
| Burn | DoT | strong, decays fast, ignores armor |
| Bleed | DoT | damage each time the bleeding unit acts |
| Blind | debuff | chance to miss (stacks = seconds) |
| Hinder | debuff | slower recharge (stacks = seconds) |
| Regen | buff | heal over time |
Cleanse item removes debuffs.

## Dungeon (stage 2)
- Paths of 3–5 encounters, then a fork of 2–3 paths.
- Encounters: enemy, merchant, blessing, curse.
- At a fork you see only the path theme plus a color bar of encounter odds.
- Odds depend on the previous choice. Risky paths pay better.

## Enemies (stage 3)
- Monster: simple stats + status traits.
- Crawler: rival with a random bag (random quality, rough placement), same item system.
- Boss: stronger crawler at the end of each floor.

## Build stages
1. Data file, shapes + rotation, bag + stash, merge, statuses, drop keep/sell. ← done
2. Dungeon map, encounters, merchants, blessings/curses. ← done (play-test pending)
3. Crawler and boss enemies, bag snatching.

## Round 5 (agreed 2026-11-27)
- Merchant: tap an item to freeze it; 🎲 Reroll replaces unfrozen items (2 gold × floor, ×1.5 each further reroll
  at the same merchant). Frozen items carry over to the next merchant.
- Merchant weights: Tunnel 7, Big 30, Shimmer 8. Pity: after 10 fights without a merchant, the next non-boss room is one.
- Bag max 10×10. Ember upgrade **Frame Extension** (+1 max row, 2 levels, 30/60) → up to 10×12. Bigger Bag unchanged.
- Difficulty tiers 0–4 (home screen). Each tier: monster/crawler HP & damage ×1.1 (compounding), better loot
  (tier k weight × 1.1^(tier × (k-1)/2)), embers +20%. Beating floor 10 unlocks the next tier.
- T5 tuning: tier_odds_growth = 1, 1.65, 2.3, 2.55, 3.1 → sim of 10-floor runs: ~3.6 T5 (found + merged), ≥2 in ~89%.
- Healing Salve removed (old saves: turned into Scroll of Mending). Start items: Dagger + Healing Potion.
- Item look: no cell background; outline in tier color around the shape, thicker by tier; T4/T5/relics glow.
- Item balance: postponed.
- (Round 5b) Item outline traces the pixel art itself (no boxes). Cooldown shows as a thin bar under the item.
- Dropping an item onto other bag items forces it in; pushed items move to the first free bag spot (any rotation),
  otherwise to the inventory; refused if the inventory can't hold them. Merge still wins. "Stash" is now called "Inventory".

## Round 6 (agreed 2026-11-27)
- Merchant: shop items you already own (same type, any tier) get a gold outline. Potions/relics excluded (can't merge).
- Paths are 3–7 rooms. Monster growth per room 4% (was 5%). Tier 2–5 chances × 0.9 (`tier_rate_mult`). T5 retune later.
- Curse room renamed **Trap Room**. Hidden Spikes: −20% max HP for 5 rooms (max HP returns, lost HP doesn't).
- Cursed Shrine renamed **Curse Altar**.

## Round 7 (agreed 2026-11-27)
- Hunting Net removed (old saves: becomes Smoke Bomb).
- Emoji items are drawn as images, centered and enlarged to fit their shape (like sprites).
- Merchant: owned item types also show a small gold ▲ (bottom-left).
- War Axe: T shape (3-wide head + 4-long handle sharing the top cell, 6 cells), 32 damage / 4.5 s, cost 9.
- Golden Bow shape X. / XX / X. so the art's string sits on the full column and the grip fills the middle cell.

## Round 8 (agreed 2026-11-27)
- Start with ONE random tier-1 weapon from `start_weapons` (small, cheap weapons) + the Healing Potion.
- Inventory merge fix: drops on inventory tiles check the finger position (touch drag floats 60 px above it).
  Item sheet shows ⇪ Merge when a twin (same item + tier) is in the bag or inventory.
- Thai language: 🌐 toggle on the home screen (saved). Interface text in `lang-th.js` (English text = key).
  Item / monster / blessing / curse names stay English. Thai uses Thai-friendly fonts.
- (Round 8b) Campfire uses an original 16×16 pixel campfire drawn in code (4-frame flicker) instead of the magic circle.
  Room walk: hero stays centered, walking in place; torches moved aside.

## Round 9 (agreed 2026-11-27)
- Merchant buy price = cost × `tier_price` (1, 2.2, 4.7, 10.3, 24); sell price unchanged (cost × 2^(tier-1) × 0.5).
- Removed duplicate-ability items: Tower Shield, Leather Jerkin, Chain Mail, White Shirt, Velvet Outfit, Ring of Power,
  Hourglass, Rusty Flail, Spellbook, Crystal Wand. Kept all 4 damage-only weapons (Dagger, Golden Bow, War Axe, Greatsword).
- Bigger items a bit stronger per cell: War Axe 36 dmg, Greatsword 40 dmg, Monk's Robe regen 3 / +12 HP,
  Magician's Robe cleanse 0.5 / +12 HP; Heart Charm (1 cell) +8 HP.
- Old saves don't need to stay compatible until version 1.0.

## GitHub + Android app (2026-11-28)
- Repo: https://github.com/bbbobgaming/pack-delve (public). Every push to main republishes the game to
  https://bbbobgaming.github.io/pack-delve/ with `version.json` (sha256 fingerprint of each game file).
- Android app (`android/`): plain Java WebView shell, no libraries. Serves the game from a fixed origin
  (https://pack-delve.app) so saves never move. Files come from the downloaded update folder first, then the copy
  built into the APK. On launch it checks version.json, downloads only changed files, then offers "Restart".
- Build: `android\gradlew.bat assembleDebug` (JAVA_HOME = Android Studio's jbr). APK copied to `PackDelve.apk` (not in git).

## Round 10
- **No victory popup.** After a win the loot popup opens right away. Gold pops on the counter, healing floats over HP, and bag growth, potion charge and embers show as one short note.
- **Embers:** monsters 0, crawlers 2 (`embers_per_crawler`), bosses 2 × floor (`embers_boss_per_floor`), final boss 30 (`final_embers`). A full 10-floor run gives about 90.
- **Coin effect:** any gold gain plays an original two-note chime made with WebAudio, shows a spinning coin with "+N", and the counter counts up. Toggle it with 🔊 Sound in the ☰ menu (`meta.sound`).
- **Item art** now uses `contain` by default (fits inside its shape with a margin). Use `sprite_fit = cover` for the old look.
- **The Misfortune room replaces the Trap Room.** It rolls ONE `[curse.*]` event: Spike Pit, Spike Trap (−20% current HP), Pickpocket (chase the thief or let the item go), Lonely Chest (50% loot, 50% Mimic fight for 2 items), Cursed Fog (blind) or Toll Troll (pay or fight). The event monsters (`thief`, `mimic`, `troll`) have floors = 0 and weight = 0, so they only appear from events.
- **First merchant gift:** choose +1 column, +1 row or Later right in the popup.
- **Items keep their rotation** in the Inventory, shop and loot. Moving an item to the bag tries its own rotation first.
- **The Mishap room is renamed Misfortune** (Thai: เคราะห์ร้าย).
- **Path guide in two colours:** red = Monster, Misfortune, Curse Altar; green = everything else. The real odds per room type are unchanged. The path popup lists "Danger: …" and "Safe: …".
- **First-path hint:** on floor 1 of a new run, a bouncing yellow pixel arrow points at the path cards, the cards and the bottom button glow, and all of it goes away once you pick a path (`run.pathHint`).
- **UI pixel icons:** 47 original 16×16 icons are drawn in code (`PIX_DEF` / `PI(id,size)`, with an automatic outline and darker bottom/right edges). A MutationObserver swaps any UI emoji for its icon (`EMO_ICON`) or drops it when it has none. Item art is untouched (items draw into canvases; text fallbacks sit in `.noicon`). Blessing, Misfortune, Shrine and Upgrade icons come from their effect (`EFFECT_PIX`). Poison uses 🧪 and the Curse Altar uses 🛐 in text, so they get their own icons. The Mimic uses `sprite = pix:mimic`.

## Round 11
- **War Axe renamed Halberd** (id stays `war_axe`). Damage-only weapons +15% damage: Dagger 4.6, Halberd 41.4, Greatsword 46, Golden Bow 10.4. Whetstone cut to 30%: sharpen 0.075 per tier.
- **Gold ×2 everywhere** (win gold, item costs and so buy/sell prices, reroll, potion refill, bag price, Coin Pouch, Lost Purse, Toll Troll, the Purse upgrade, fallback gold rewards). The balance is the same, the numbers are bigger. Ember costs are unchanged.
- **Drag drop zones:** dragging your own item turns the top panel into a big zone: gold with the sell price at a merchant, red with a bin elsewhere (it still asks first). Dragging a shop item turns the Inventory into a gold zone with the buy price; dropping in the bag also buys. The zones show no text, only the coin and price or the bin.

## Round 12
- **Halberd** shape is now a cross (6 cells): `.X. / XXX / .X. / .X.`.
- **Holy Water removed** (and its how-to line). Old saves simply lose it. The `cleanse` field still works for future items.
- **Healing Potion:** 3 charges at tier 1, +1 charge per tier above 1 (`maxCharges`), heals 40% max HP. Potions now have tiers and show tier pips. Every merchant's first slot sells a potion of a random tier (normal floor tier odds, `n.potSlot`; a reroll keeps it a potion; a frozen potion counts as that slot). The old "Buy potion" button is gone. In battle the first bag potion with charges drinks itself; boss charges and refills go to any potion that is missing charges.
- **Post-fight heal removed** (`heal_after_fight = 0`; the bigger potions make up for it). The how-to now says HP does not refill after a win. A 300-run bot sim (2026-11-28) showed: removing it drops a new player's win rate from ~50% to ~30%, almost all of the extra deaths on floors 4–10; floors 1–3 are easy either way. 15% heal ≈ 46%. Sim script lives outside the repo.
- **Shop tap-to-buy places the item directly:** merge with a bag twin, else first free bag spot (any rotation), else the Inventory; the loot popup only appears if both are full.
- **Auto-rotate while dragging:** if the item doesn't fit over the bag as it faces, the other rotations are tried around the held cell and it turns to the first one that fits cleanly; otherwise the push-aside behaviour applies.
- **Fix:** grabbing items with sprite art (e.g. Buckler) could fail because the browser started its own image drag and cancelled ours. Images are no longer draggable (`-webkit-user-drag:none` + `dragstart` blocked).
- `findSpot` builds the occupancy map once per search (same result, much faster).
- **One of each consumable in the bag:** anything with charges (Healing Potion, Antidote and the other cures) can only have one copy of each kind in the bag, so two never drink at once. Extra copies can wait in the Inventory. Dragging a second copy over the bag shows red and says "Only one … fits in the bag"; "To bag", the loot popup and tap-to-buy respect it (tap-to-buy sends it to the Inventory). Old saves move extra copies to the Inventory.
