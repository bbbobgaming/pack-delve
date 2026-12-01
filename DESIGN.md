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

## Landscape layout (2026-11-30)
- When the screen is clearly wider than tall (`innerWidth >= 600` and `> 1.2 × innerHeight`) the body gets `.land` (`applyOrient()`, rechecked on resize). Portrait is unchanged.
- Layout (CSS grid on `#game`): left column `#side` = bag, Inventory header, Inventory (wraps into rows, scrolls vertically). Right column = top bar (floor, lives, HP, gold), `#scene` (arena in fights, the stage panel for paths / merchant / events), and the main buttons at the bottom. No enemy bag panel. `#side` and `#scene` are `display:contents` in portrait, so the old layout is untouched.
- Bag cells can grow to 76 px in landscape (58 in portrait). On tall landscape screens (≥ 600 px high) the scene panels zoom 1.3× and the bar/buttons 1.2×. Fighters are 1.5× bigger. Popups start below the top bar, use two columns of buttons and are at most 640 px wide; the item sheet sits on the right.
- Android app: `screenOrientation="fullUser"` (follows the phone's rotation lock), versionCode 2 / 0.9.1. This needs the new APK installed once by hand; the web auto-update can't change the manifest.

## Round 13
- **Rotation is manual again.** Dragging no longer auto-rotates. Every item popup has **⟳ Rotate** (bag, Inventory, shop, new loot); the item remembers its direction and the popup preview shows it. "Put in bag" / tap-to-buy still search free space, trying the saved direction first.
- **Defeat refills potions:** fleeing back to the fork refills every item with charges (bag and Inventory) along with HP.
- **Shop closes up:** bought slots are hidden instead of showing ✓; a reroll restores the full number of slots (the potion slot stays first, frozen items stay).
- **Bag rework:** always 6 wide (`max_bag_width = 6`), starts 6×4, grows only in rows up to 8 (+2 from Frame Extension). The Bigger Bag ember upgrade now adds starting rows. Bags only grow at merchants (+1 row, the first one free) and, later, from power-ups. Removed: growth after the first boss, taking a crawler's bag (`crawler_bag_snatch` unused), the Giant's Pack shrine. Crawler bags are 6 wide with more rows deeper down. Old saves keep their old bag size.

## Round 14: Boons
- **Bosses on floors 3, 5 and 8** (`boss_floors = 3, 5, 8`, replaces first_boss_floor / boss_every), final boss on floor 10.
- **Boons:** choose 1 of 3 at the start of every run and after each boss (not the final one). 50 boons in `[boon.*]` sections of game-data.js: `effect` (one or more, comma separated), `amount` (one per effect), `max` stacks (default 1), `weight` (default 10), `icon` = a UI pixel icon id. 47 effect keys are listed in the file header; trade-off boons (Glass Cannon, Brute, Miser) combine a bonus with a drawback.
- Saved in the run as `run.boons` {id: stacks}, `run.boonsDue` (picks owed) and `run.boonOffer` (the 3 shown, saved so a reload can't reroll them). Totals per effect are cached in `BN` (`calcBoons()`, read with `bn(key)`).
- The pick popup opens whenever a pick is owed and no loot is waiting (start of run, after the boss's loot). The ✨ counter in the top bar opens the list of your boons with their total effect.
- Effects hook into: item stats (damage / speed / armor / heal / adjacency), max HP, bag rows (also raises the max), inventory size, battle (first strike, boss damage, high-HP damage, quick start, extra status stacks, DoT damage and decay, damage taken, thorns, lifesteal, Second Wind, enrage delay, start armor / regen), potions (heal, charges, auto-drink threshold, boss refill, win charge), gold, shop price, free rerolls, shop size, sell price, loot luck, double drop, crawler drops and campfires.
- Old saves get no boons (they have no pick owed); start a new run to try them.

## Round 15: Blessings become minor power-ups
- The Blessing room now gives ONE random minor power-up for the rest of the run (`[minor.*]` in game-data.js, same format as boons, stacks with no limit). The old blessing effects (heal, max HP, upgrade item, potion charge, gold, remove curses) are gone.
- 12 minors: Vitality +5 max HP, Keen Edge +2 damage per hit, Nimble +2% dodge, Ward (resist the first debuff each fight), Swiftness 3% faster, Iron Skin +4 start armor, Mending 1 start regen, Brewer potions +3%, Greed +5% gold, Thick Hide −2% damage taken, Leech 1% lifesteal, Toxic +4% poison/burn damage.
- New effects (usable by boons too): `dmg_flat`, `dodge` (25% cap; a dodged hit deals no damage and no statuses), `ward` (blocks the first N debuffs each fight), `armor_flat`.
- Saved as `run.minors`; counted into the same `BN` totals; listed under "Blessings" in the ✨ list.
- Shop rolls are plain weighted random (24 items in the pool, no bias toward items you own). Merges are common because the pool is small: with 5 tier-1 items owned, a 10-item shop on floor 2 has a mergeable item ~91% of the time (about 2 on average).

## Round 16
- **Path choice is a popup** (`pathModal()`): it opens by itself at every fork (new floor, after a defeat, run start after the Boon) and lists all paths as rows with rooms, boss / campfire / better-loot notes, the bar and the room types. Tap a row to take that path. The top-panel cards and the bottom "↑ Choose a path" button reopen it. The first-run yellow arrow is gone. In landscape the paths sit side by side.
- **Bar:** the big bar prints the red / green percentages inside it; the "Danger:" / "Safe:" labels are gone (the room-type lists stay, with their colour square). The small cards keep a plain bar.
- **Curse Altar relics rebalanced** so every downside is a percentage:
  - Cursed Crown (was Crown of Thorns): +40% damage / you take +20% damage (`dmg_taken_pct`).
  - Demon Heart: +30% max HP (was +40) / enemies deal +10% damage (`enemy_dmg_pct`, HP unchanged).
  - Clockwork Core: +25% speed / −20% max HP (max_hp_pct may now go to −0.50).
  - Midas Idol: +100% gold / shop prices +40% (`shop_price_pct`).
  - Warlord's Armor (was Warlord's Banner): start armor = 25% max HP / all damage −15% (negative `all_damage`).

## Round 17
- **Crawler loot:** its best (highest tier) item is one of your drops `crawler_best_chance` (65%) of the time; otherwise a note says it broke in the fight. The other drop(s) are random from the rest. The inspect popup and how-to say so (no more "maybe the bag itself").
- **First merchant is its own stop:** finishing floor 1 leads to a Merchant's camp (floor 2, 10 items) before the floor-2 path popup (`run.path.camp`). `guaranteed_merchant_floors` now means "a merchant stop before this floor's path choice".
- **Boss is its own room:** on boss floors the boss (or final boss) is an extra room after the path's rooms, after the Dark Tunnel campfire. Path length counts normal rooms only. Boss strength uses a fixed room index (average path length) so it doesn't depend on the path. After losing to a boss, the next boss on that floor is a different one when the pool has another (`run.lastBoss`); the final crawler always brings a new random bag.
- Old saves on a boss floor get the boss appended to their current path.
- **Inventory scrolling:** the Inventory handles its own scrolling (touch-action none). Portrait: swipe sideways on it (a mostly sideways first move on an item scrolls instead of picking it up), the mouse wheel scrolls sideways, and ◀ ▶ arrows appear when items are off-screen. Landscape: swipe on empty space or use the ▲ ▼ arrows / wheel; items always drag.

## Round 18: Heroes
- "New run" opens **Choose your hero** (8 heroes, one per tier-1 weapon). Each starts with their own weapon (plus `start_items`) and has a passive for the whole run; heroes with a strong weapon carry a downside (shown in red):
  Rogue (char_06) Dagger, items 6% faster · Assassin (22) Venom Dagger, +1 poison / −10% max HP · Reaver (48) Serrated Blade, +1 bleed · Pyromancer (18) Ember Wand, +1 burn · Lancer (40) Spear, +5 start armor · Ranger (01) Golden Bow, +10% gold · Sentinel (16) Halberd, +10% max HP / items 10% slower · Champion (41) Greatsword, +20% boss damage / −20% max HP.
- `[hero.*]` in game-data.js: name, sprite, weapon, effect(s), amount(s) (boon effects; negative = downside). Saved as `run.heroId`; the passive is added into the `BN` totals and shown at the top of the ✨ list. `meta.lastHero` is highlighted in the picker and shown on the home screen. Crawlers and merchants still use all 54 sprites. `start_weapons` is only used if there are no heroes.

## Landscape layout v2 (2026-12-01)
- The top bar spans the full width. Left column (50%): hero portrait strip, bag, Inventory. Right: the scene and the main buttons.
- **Hero portrait strip:** in landscape `#heroF` moves into `#side` (`applyOrient`): the hero sprite zoomed 3×, cropped to head and chest, with name, HP / armor bars and statuses beside it; it always shows (HP from the run outside fights). Hit / heal numbers float over it. The arena shows only the monster (2× zoom, no "VS").
- **Turned bag:** landscape draws the bag a quarter turn counter-clockwise, so it is always 6 cells tall and grows to the right as rows are added. Only drawing and drag mapping turn (`toD` / `toL` / `dRot` / `bagDims`); positions, rotations and adjacency stay the same, so switching orientation never moves items. Bag cells may grow to 100 px.
- Choice popups (Boons, Shrine, Curse Altar) put their options in one row in landscape; a single popup button spans the full width.

## Round 19: Fists and outfit armor
- **Fists:** if the bag holds no damage-dealing item when a fight starts (e.g. a thief took your weapon), the hero punches: `fist_damage` 4 every `fist_cooldown` 1.0 s, × `monster_hp_growth` per floor. A "👊 Fists" note shows at the start. Vs the Sneak Thief on floor 1 a 0-armor hero wins losing ~10 HP (20/20 wins in a test); ~14 HP on floor 3, ~22 on floor 6.
- **Outfit armor:** each hero has `armor` (start-of-fight armor, same system as armor items): Rogue 1, Assassin 1, Reaver 2, Pyromancer 0, Lancer 3, Ranger 1, Sentinel 3, Champion 3. Shown on the hero card and in the ✨ list.
- The game has no flat damage-reduction stat; defence is armor (absorbs damage until used up) plus percentage "damage taken" effects.
- **HP orb (landscape):** the hero strip shows a glass orb instead of HP / armor bars: red liquid = HP (number inside), a blue ring around it = armor (`heroOrb()`, updated with the bars). Portrait keeps the bars.
- **Merchant:** always the backpack trader (`MERCHANT_SPRITE = characters/char_03`). In landscape it stands large (340 px sprite) behind the shop panel, facing your hero, the panel covering its feet (`#merchAnim` in `#scene`). The small merchant icon in the shop title is gone; portrait shows no merchant picture.
- **Sprite clean-up (2026-12-01):** the 301 LootStrike character / monster / boss strips had a white halo left from background removal. A one-off script removed see-through near-white pixels within 2 px of the edge and recoloured opaque near-white pixels there to the dark outline colour (silhouettes unchanged). Effects (`fx/`) were not touched. The 8 LootStrike weapon pictures had a see-through pure-white outline outside their dark outline; only those pixels were removed (solid metal untouched). The RavenTale item art was already clean. The light line still drawn around items is the game's tier outline (`outlineF`). Originals are in git history.
- **Still poses outside fights:** the hero (`#heroIcon`) and the enemy (`#eIcon`) show their first idle frame unless a fight is running; attack / hurt / death animations still play. The merchant always stands still; the home-screen hero keeps its idle animation.
- **Daggers are 2 cells** (were 3), power × 2/3: Dagger 3.1 damage, Venom Dagger 1.3 damage + 1.3 poison. Costs unchanged.
- **Crawler loot revised (too strong late):** `crawler_best_chance` = 0.10. 10% of the time its best item is one of your drops; otherwise both drops are plain random from its bag (the best item can still come up by chance). No more "broke in the fight" note. E.g. 4 tier-1 + 1 tier-3 item: the tier-3 drops ~46% of the time (was 65%).
- **Tier dots removed** from items in the bag, Inventory and shop (`.pips` hidden); the coloured tier outline / glow shows the tier.

## Round 20: harder enemies (2026-12-01)
- New setting `monster_strength` = 1.6 (HP and damage of every monster and crawler); `monster_hp_growth` 1.25 → 1.45 and `monster_dmg_growth` 1.18 → 1.32 per floor (steeper, ready for an endless mode).
- Tuned with a bot with poor bag management (random hero / boons / shop buys, items placed as they come, no rearranging), 600 runs on Tier 0 with no upgrades: 79% of runs end by floor 5 (deaths: F3 18%, F4 19%, F5 43%, F6 15%, F7+ 6%). Before: 13% ended by floor 5, most bots died on floors 6–8. Sim script lives outside the repo (scratchpad sim2.js).
- Fists scale with `monster_strength` too, so beating the Sneak Thief takes the same time as before; it hits 1.6x harder, so expect ~16 HP lost on floor 1 instead of ~10.
- **Defensive items buffed by size** (10% at 1 cell up to 15% at 9 cells): Heart Charm max HP 8 → 8.8 · Herb Bundle regen 1.5 → 1.7 · Scroll of Mending heal 5 → 5.5 · Buckler armor 6 → 6.7 · Magician's Robe max HP 12 → 13.6 · Monk's Robe regen 3 → 3.4, max HP 12 → 13.6 · Plate Mail armor 18 → 20.7, max HP 15 → 17.3.
- **Deep-floor crawlers (from floor 8):** monster growth stays 1.45 / 1.32 on every floor (`late_hp_growth` / `late_dmg_growth` exist but equal the normal rates). Crawler item power on floors 8 / 9 / 10 is x0.89 / x0.82 / x0.75 at Tier 0 (`late_crawler_power` list; deeper floors keep the last value), rising evenly to full power (x1) at Tier 4 (`lateCrawler()`). Replaying the user's real floor-9 losing build (Pyromancer, 319 max HP, tier-5 Ember Wand / Buckler, tier-4 Plate Mail, Warlord's Armor...) on Tier 0 floor-9 paths, HP and potions carrying over: clear rate 57% → 73% (800 attempts). Floor 9 is decided by crawlers (all-or-nothing fights); monster growth barely matters there.

## Round 21: Endless mode
- Beat the final boss (floor 10) on difficulty Tier `endless_min_tier` (2) or higher → the victory popup offers **∞ Go deeper (Endless)** or **🏆 Claim victory**. Win, Tier unlock and final embers count either way. Endless keeps hero, bag, inventory, boons, gold, lives and potions, grants a Boon, and continues to floor 11 (`run.endless`). The top bar shows "N ∞".
- Endless floors (`bossRooms(f)`): monster boss on even floors (12, 14, ...); from floor `endless_crawler_boss_from` (16) every floor also ends with a crawler boss (`makeCrawler(false, true)`: final-boss size, "(Boss)", does not end the run). Bosses still give Boons. Monster growth continues; deep crawlers keep the floor-10 item factor.
- Embers: clearing an Endless floor gives `endless_floor_embers` (3) × floor number × difficulty ember bonus (floor 11 at Tier 2: +46).
- **Tiers 6 and 7** (Endless only, `maxTier()` = 7 when `run.endless`, else 5): tier_mult 36 / 72, passive 6 / 7, price ×52 / ×115, red / white-hot outline (T7 extra glow). Merging goes up to T7. Drop odds (Tier 2): T6 ~1% on floor 11, T7 ~1% on floor 14, rising after. All 7-tier arrays in settings now need 7 values.
- Endless gets very hard fast on purpose (a floor-16 crawler boss had ~53k HP and 32 items up to T7 in a test) — tune later with `late_*` settings.

## Round 22: Charms
- New item type **charm** (`charm = yes`): never acts; while in the bag it boosts one status. Values × `passive_tier_mult` (T2 ×2 ... T5 ×5), summed into `GLOB` by `computeAdj`. Popup shows "Charm · Tier N".
  Ember (1 cell) +1 burn stack per application · Cinder (2) burn damage +12% · Toxin (1) +1 poison stack · Venom (2) poison damage +12% · Barbed (1) +1 bleed stack · Razor (2) bleed damage +12% · Snare (2) your hits +6% vs a hindered enemy · Dazzle (2) your hits +6% vs a blinded enemy.
- Fields: `charm_burn_plus/pct`, `charm_poison_plus/pct`, `charm_bleed_plus/pct`, `charm_hinder_vuln`, `charm_blind_vuln`. Cost 10–12, weight 5–6. Placeholder RavenTale art (Razor uses its emoji). Crawlers can carry charms (better loot) but don't use them.
- Warlord's Armor renamed back to **Warlord's Banner** (🚩); effect unchanged.
