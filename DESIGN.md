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

## Dungeon Bound Rip Off Mode (sandbox, agreed 2026-12-02 — not built yet)
A separate mode with its own save, combat and item stats. It reuses the dungeon map, rooms, bag grid, merchant, campfire, potions and status effects (poison / burn / bleed work exactly as in the main game). **Landscape only** (portrait shows a "rotate your phone" screen). Tier 0 only, with Endless mode. Embers and permanent upgrades from the main game apply.

**Hero stats**
- HP, Atk, Shield, Speed, Crit rate (base 5%), Crit damage (base +50%), Dodge (base 0%). Starting values differ per hero.
- **Shield** = the main game's armor idea: a temporary pool that soaks damage before HP. Resets every fight, or when an item's effect says so.
- **Caps:** Crit rate counts fully to 50%, each point past that counts half, hard cap 70%. Dodge counts fully to 35%, half past that, hard cap 50%.
- **Levels:** XP per kill (bosses give more), tuned to reach level ~20 by floor 10. A level-up restores HP to full and gives a small separate +1–2% boost to one random stat (about +25% over a whole run). The bag stays the main source of power.
- **Trait growth:** the hero's trait number goes up one step every 5 levels (e.g. Assassin poison +1, +2 at lv 5, +3 at lv 10 ...).

**Items**
- Same shapes and tier system as the main game. Each item rolls random stats, most likely ones that match its kind (weapon → Atk, armor → Shield, boots → Speed ...). Only items roll crit rate.
- Items can also have timed effects: "every X s: gain shield / apply poison / apply burn ...".
- **Weapons:** each weapon attacks on its own timer; damage = hero Atk + weapon damage. Bigger weapons swing slower. Speed shortens every timer. With no weapon the hero punches once per second.
- **Hands:** at most 2 weapons, or 1 weapon + 1 shield item (buckler-type). Body armor and other items that give shield don't take a hand. Boon "Extra Arm" raises the weapon limit by 1 per step (2 steps).
- **Bag:** starts 7 wide x 4 tall (drawn 4 wide x 7 tall in landscape; was 8 x 4 until 2026-12-03) and grows with the same rules as the main game.

**Hellsmith (NPC)**
- Appears 1.5x as often as the merchant, with the same 10-room pity. Each visit is one of three types:
  1. **Merge:** two temporary 5x5 bags (left = base, right = material). The result is "Forge <base name>": the base's shape with both items' stats added together, minus 5–15% if the left item is smaller (more for a bigger size gap). Its tier becomes the average of the two. Two identical forged items can be merged again.
  2. **Upgrade:** 3–5 upgrades per visit; the first is free, later ones cost gold based on the item's tier. Each upgrade raises every stat on the item by one stage (linear: T1 5 Atk → T2 10 → T3 15).
  3. **Triple merge:** three items, the largest is the base, no size penalty.
- Merging isn't made harder on purpose: compact bags and costly tier upgrades already make strong forged items rare.

**Boons for this mode** (proposed, on top of the main-game boons that still make sense here):
Extra Arm (+1 weapon, 2 steps) · Brutal Crits (+25% crit damage, 2 steps) · Keen Eye (+5% crit rate, 2 steps) · Fleet Foot (+5% dodge, 2 steps) · Riposte (after a dodge your next hit is a crit) · Fast Learner (+25% XP, 2 steps) · Shield Wall (+25% shield gained, 2 steps) · Overflow (shield left after a fight heals half of it) · Clockwork (timed item effects trigger 15% faster, 2 steps) · Twin Fangs (holding 2 weapons: both attack 10% faster) · Sword and Board (weapon + shield item: shield gained +30%) · Hellsmith's Favor (+1 free upgrade per Hellsmith visit) · Forgemaster (merging loses no stats; forged items upgrade 25% cheaper)

**Build phases:** 1) landscape layout, hero stats, levels, new combat · 2) random item stats and timed effects · 3) Hellsmith · 4) boons.

**New base items (proposed 2026-12-02).** Each item always rolls its main stat; higher tiers add 0–2 random extra stats. Odd shapes (L, T, plus, Z) are welcome where they suit the item. Emoji pictures until art is found. Shapes use the game-data `X` / `.` grid:
| Item | Shape | Main stat | Notes |
|---|---|---|---|
| Throwing Knives | `X` | Atk | very fast, low damage |
| Short Sword | `X / X` | Atk | medium speed |
| Rapier | `X / X / X` | Atk | fast, leans Crit |
| Mace | `.X / XX / .X` (T) | Atk | slow, heavy |
| Crossbow | `XXX / .X.` (T) | Atk | slow, leans Crit |
| Staff | `X / X / X / X` | Atk | timed burn / poison |
| Scythe | `XX / .X / .X` (L) | Atk | leans bleed |
| Warhammer | `XXX / .X. / .X.` (big T) | Atk | very slow, huge hits |
| Kite Shield | `XX / XX / .X` | Shield | takes a hand |
| Tower Shield | `XX / XX / XX` | Shield | takes a hand, more Shield |
| Leather Vest | `X.X / XXX` | Shield | leans Dodge |
| Chainmail | `XXX / XXX / .X.` | Shield | leans HP |
| Helmet | `XX` | HP | leans Shield |
| Gauntlets | `XX` | Atk | leans Speed |
| Boots | `X. / XX` (L) | Speed | leans Dodge |
| Cloak | `.X. / XXX / X.X` | Dodge | |
| Ring | `X` | Crit rate | |
| Amulet | `.X. / XXX / .X.` (plus) | random stat | rolls 1 extra stat |
| Hourglass | `X / X` | timed effects faster | |

**Item stat rolls (agreed):** main stat always; an uncommon 2nd stat that suits the base (bleed / burn / poison on hit, or "enemy takes more damage from ..."). **Potions:** only the Healing Potion exists in this mode.

**Merchant (both modes, agreed):** the stock is packed with real shapes into one big shop bag (~12 x 6, fits the landscape screen). Each roll tries for 15 items; if they don't fit, drop items one at a time down to a minimum of 10. Potion slot and frozen items are placed first.

**Phase 1 built (2026-12-02):**
- Home screen button **⚔️ Dungeon Bound Rip Off Mode** → Continue / New run / Back. Own save `pdr_run` (main game keeps `pd4_run`); `run.mode = 'rip'`, `RIP()`, `useMode(m)` switches saves (Home always returns to the main save). In portrait the game is covered by a "Turn your phone sideways" screen.
- Hero stats per hero in game-data (`rip_atk`, `rip_speed`, `rip_crit`, `rip_dodge`): Rogue 1 / 110% / +3% / 5% · Assassin 1 / 105% / +5% / 5% · Reaver 1 / 100% · Pyromancer 1 / 100% · Lancer 2 / 95% · Ranger 1 / 105% / +3% · Sentinel 3 / 90% · Champion 3 / 90%. Crit base 5% (+50% damage), soft caps as agreed (`crit_*`, `dodge_*` settings). Shield = armor in code.
- Speed divides every item's cooldown; Atk adds to every weapon hit (and fists); crits only on weapon hits (💥 yellow number). Dodge uses the hero's dodge instead of the 25%-capped Nimble dodge.
- **XP:** `rip_xp_kill` 10 × (1 + 25% per floor), crawlers ×2, bosses ×3; level N needs 20 + 7 × (N−1). Estimated ~level 20 at floor 10 assuming ~4 kills per floor (check in play). Level-up: full HP and a random stat ×(1 + 1–2%) (Max HP, Atk, Speed, Crit rate, Crit damage, Dodge, Shield). Positive hero trait amounts × (1 + floor(level / 5)).
- **Hands:** weapons = items with a cooldown that deal damage / poison / burn / bleed; shield items have `hand = shield` (Buckler for now). Placing past the limit shows "Your hands are full". Bag starts 8 × 4. Loot / shop skip every consumable except the Healing Potion.
- Phase 1 still uses the main game's items and fixed stats; random item stats come in phase 2. Thai text for the new lines is not added yet.

**Phase 2 built (2026-12-02):**
- Every item found in Rip Off Mode (not potions or relics) rolls a **quality** of 80–120% (`rip_q_min` / `rip_q_max`): all its numbers x quality. 25% of items (`rip_extra_chance`) also roll one **bonus stat** that suits the base:
  - weapons: crit rate, poison / burn / bleed on hit, or "enemy takes more poison / burn / bleed damage" (picks the status the weapon already applies)
  - armor / shields / max-HP items: max HP or dodge
  - hero-stat items: crit rate, crit damage, dodge, speed, Atk or max HP
  Tier-1 sizes: crit 4%, crit damage 10%, dodge 3%, speed 3%, Atk 1, HP 6, status 1 stack, vulnerability 10% (each ±20%). Flat numbers grow with `tier_mult`, percentages with `passive_tier_mult`.
- Saved on the item as `q`, `bs` / `bv` (bonus stat and its tier-1 size), `am` (Amulet's random stat). The item popup shows "Hero: +X ..." lines, the quality and "✨ bonus stat".
- **19 new base items** (`rip_only = yes`, emoji pictures, never appear in the main game): weapons Throwing Knives, Short Sword, Rapier, Mace, Crossbow, Staff (timed burn + poison), Scythe (bleed), Warhammer · shield items Kite Shield, Tower Shield · armor Leather Vest, Chainmail, Helmet · hero-stat items Gauntlets (Atk + speed), Boots (speed + dodge), Cloak (dodge), Ring (crit), Amulet (one random stat, x2.5 size), Hourglass (non-weapon items act 10% faster). Stats in game-data.js.
- New item fields: `rip_crit`, `rip_dodge`, `rip_speed`, `rip_atk`, `rip_hp`, `rip_critdmg`, `rip_timed`, `rip_only`, `rip_random`.
- Items without a cooldown that give armor (Leather Vest, Chainmail, Helmet) give it at battle start; the popup now says so.
- **No free twin-merge** in Rip Off Mode: tiers only go up at the Hellsmith (phase 3).

**In-bag merge (Rip Off Mode, agreed 2026-12-02):** two copies of the same base item, same tier and the same bonus stat (or both none; forged items need the same parts) still merge in the bag. The result is one tier higher, with the average quality, and the bonus stats add up (`mergeInto`).

**Phase 3 built (2026-12-02): Hellsmith**
- New room type `hellsmith` (Rip Off Mode only): its path rate = the merchant's x `hs_rate_mult` (1.5), from `merchant_from_floor`. Own pity: `hs_pity_fights` (10) fights without one -> the next room is a Hellsmith (`run.noSmith`). Sprite `characters/char_33`, standing where the merchant stands. Each visit is randomly one of:
  - **Forge:** tap the two 5x5 grids to choose a base (kept) and a material from the bag or inventory (no potions, relics or charms). The result is "Forge <base>": the base's shape, the material's stats added (all parts count at the new tier), x(1 − penalty) if the base has fewer cells: 5% for 1 cell, +2.5% per extra cell, at most 15% (`hs_pen_*`). Tier = rounded average. Forging onto a forged item keeps its earlier parts. One forge per visit. "🔍 Result" previews it first.
  - **Triple forge:** three items, the one with the most cells is the base, no penalty.
  - **Upgrade:** 3–5 upgrades this visit (`hs_upgrades_min/max`); the first is free, the rest cost item cost (forged items: all parts added) x `tier_price` of the new tier x `hs_upgrade_price` (0.6). Each raises one item by a tier.
- Forged items are saved as `forge: {mats: [...], pen}`; the popup shows "⚒️ Forged with ...". Sell value and upgrade price count all parts.
- **Forged swing time (agreed 2026-12-02):** parts add their full per-hit damage (intended: forged weapons hit very hard), but a forged weapon swings at the **average swing time of its weapon parts** (items with a cooldown that deal damage). Non-weapon parts (Ring, Buckler ...) don't change it. Tier 2 examples: Dagger 1.4 s / 6.8 dmg, Warhammer 4.8 s / 79 dmg, Forge Dagger + Warhammer 3.1 s / 77 dmg (25 damage per second vs the Warhammer's 16.5).

**Phase 4 built (2026-12-02): Rip Off boons**
- 13 boons with `rip_only = yes` (offered only in Rip Off Mode; every main-game boon is still offered there too): Extra Arm (+1 weapon hand, 2 steps) · Brutal Crits (+25% crit damage, 2) · Keen Eye (+5% crit rate, 2) · Fleet Foot (+5% dodge, 2) · Riposte (after a dodge the next weapon hit crits) · Fast Learner (+25% XP, 2) · Shield Wall (+25% shield from everything, 2) · Overflow (shield left after a won fight heals 50% of it) · Clockwork (non-weapon items 15% faster, 2) · Twin Fangs (2+ weapons: weapons 10% faster) · Sword and Board (weapon + shield item: +30% shield) · Hellsmith's Favor (+1 free upgrade per upgrade visit) · Forgemaster (no forge penalty, forged items upgrade 25% cheaper).
- New boon effects: `extra_arm`, `crit`, `crit_dmg`, `riposte`, `xp_pct`, `shield_pct`, `shield_heal`, `timed_pct`, `twin_speed`, `board_shield`, `smith_free`, `forgemaster`.
- Hero Speed (and Twin Fangs / Hourglass / Clockwork) is now part of an item's stats in the bag, so the item popup shows the real in-fight swing time (Rogue's Dagger: 1.2 s).
- **Rip Off landscape layout (2026-12-03, from a phone play-test):** the left column is a slim **HERO strip** (level number) + the bag at full column height + the inventory beside it (`body.rip.land`). Tapping the strip slides a drawer over the bag with the hero portrait, HP orb, statuses and the stat list (level / XP, max HP, Atk, speed, crit, crit damage, dodge, shield, hands used / max; same list in the ✨ Boons popup, `heroStatsHTML`). Tap the drawer or the strip to close. While it's closed, your hit / heal numbers float over the strip. Starting bag is now **7 wide x 4 tall** (drawn 4 x 7), `rip_bag_width` = 7; runs started before keep their 8-wide bag. The main game's layout is unchanged.
- **Phone sizes checked (2026-12-03):** 568x320, 667x375, 740x360, 909x415, desktop. Fixes: in Rip Off Mode any sideways screen counts as landscape (small phones under 600 px wide used to get the "turn your phone" screen while already sideways); the left column has no 300 px minimum; the inventory header wraps and hides the bag-size label; a grown bag may use the column width minus 140 px for the inventory. Cell sizes: 7x4 bag 29–42 px; fully grown 8 rows on 740x360: 24 px; on 568x320: about 16–17 px (smallest allowed, still fits).

## Round 23: shop grid, ENEMY drawer, Rip Off inventory (agreed 2026-12-03)
- **Shop as one big grid (both modes):** `shop_grid_w` x `shop_grid_h` (10 x 6) cells; items keep their real shapes (`packShop`: potion first, then frozen, then biggest first; each item may turn). Each visit / reroll tries for `merchant_items_max` (15) items, drops what doesn't fit, and adds other random items into free space if that leaves fewer than `merchant_items_min` (now 10). In 200 test rolls: 10–15 items, 14.9 on average. Prices show on each item; tap = details / buy / freeze, drag to buy as before. Turning the phone repacks the grid. The item's rotation in the shop is the rotation it drops into the bag with.
- **Merchant / Hellsmith:** no more big sprite above the panel; a small animated portrait sits next to the panel title, so the panel gets the whole right side.
- **ENEMY strip (Rip Off landscape):** slim strip on the right edge in enemy rooms, hidden during fights (and the drawer closes). Tap: a drawer over the scene. Crawlers: their bag in full layout (packed into their bag size), tap an item for its details (with a note of the crawler's power multiplier). Monsters: HP, damage / swing time / damage per second, armor, regen, statuses per hit, empowered %, enrage time, boss.
- **Rip Off inventory back under the bag:** the bag is 7 cells tall (fixed; it grows sideways as rows are added), inventory and Trash below it, HERO strip on the left. Older Rip Off runs with an 8-wide bag are cut to 7 when loaded (items that no longer fit go to the inventory).

## Round 24: Extra Arm shields, item pictures (agreed 2026-12-03)
- **Extra Arm** also counts for shields: the extra hand can hold a weapon or a shield item (shield items allowed = 1 + Extra Arm steps).
- **Item pictures (both modes):** charms pair a gem and a berry of the same colour: **berry = "+1 stack" charm, gem = "+damage %" charm**. Ember yellow berry / Cinder yellow gem · Toxin purple berry / Venom purple gem · Barbed red berry / Razor red gem · Snare blue gem · Dazzle orange gem · Heart Charm green gem. Herb Bundle 🌿 emoji. Relics use their emoji (👑 Cursed Crown, 🫀 Demon Heart, 🏺 GreedIsGood, ⚙️, 🚩) instead of gems. Monk's Robe = white shirt.
- Rip Off items: Ring = ring, Amulet = necklace (turned -45), Leather Vest = velvet outfit, Chainmail = chainmail, Cloak = monk's robe, Rapier = crystal sword, Short Sword = longsword, Throwing Knives = small dagger, Mace = RavenTale wand, Warhammer = LootStrike mace, Staff = LootStrike wand_19, Crossbow = bow (turned 45). Scythe, Kite / Tower Shield, Helmet, Gauntlets, Boots, Hourglass keep emoji.
- Spare art: blue berry, crystal wand, spellbook, leather jerkin, rusty flail, double axe, RavenTale spear.

## Round 25: whole pictures, Amulet, size bonus (agreed 2026-12-03)
- **Whole item pictures (both modes):** each picture is drawn once over the item's rectangle (`.ipic`) instead of being cut into cell tiles, so odd shapes (Leather Vest, plus / T shapes) show the full picture. The cells the item takes, drag / drop and taps are unchanged; the picture may spill over empty corners.
- **Amulet:** 2 cells (`X / X`), random stat x2.2 (`rip_random_mult`).
- **Crit damage only comes from boons:** removed from item bonus-stat rolls, the Amulet's random stat and level-up bonuses.
- **Size bonus (both modes):** new setting `size_mult` = 1.12. Every item's numbers x size_mult per cell beyond the first, compounding (2 cells x1.12, 4 x1.40, 6 x1.76, 8 x2.21, 9 x2.48), on top of each item's own values (the Round 20 defensive buffs stay). Applies to damage, statuses, armor / shield, heal, regen, max HP, gold, charm and Whetstone / Mana Orb boosts, Rip Off hero stats and bonus stats, and crawler items. Never swing time. Tier 1 examples: Dagger 2.5 damage per second, Spear 5.9, Halberd 16.2, Greatsword 28.2; Buckler armor 9.4; Plate Mail armor 51.3 / max HP 42.8. Monsters are unchanged, so this makes runs easier, big items most of all.

## Round 26: Rip Off selling, Hellsmith drag (agreed 2026-12-03)
- Design note from the user: from floor 3 on, an experienced player should never lose to a normal monster unless in a very bad spot (e.g. right after a hard crawler fight); bosses are a separate challenge.
- **Rip Off Mode has no Trash:** items can be sold anywhere (`canSell()`): the Trash spot reads "🪙 Sell", the item popup shows Sell instead of 🗑, and dragging an item over the top panel sells it (except in the Hellsmith room). The main game keeps Trash outside merchants.
- **Hellsmith:** dragging an item to the Hellsmith panel no longer sells or deletes it. Drop an item from the bag or inventory onto a forge grid to pick it (it stays where it is until you press Forge); dropping it on the other grid moves it there. Tapping a grid still opens the list.
- **Hellsmith fixes (2026-12-02):** the item pick popups (forge slots, upgrade list) have a Cancel button and close when you tap outside them (`choiceModal(..., cancelable)`, `MODAL_CANCEL`); other choice popups are unchanged. Tapping the Result grid opens the forged item's stats (same as the Result button). The upgrade list has a 👁 Preview on each item (stats one tier up, then Back). Pressing Leave before forging / upgrading asks "Leave the Hellsmith without using the forge?" (Stay / Leave anyway).
- **Hellsmith drag only (2026-12-03):** the item pick popups are gone in every Hellsmith type. Forge / triple forge: drag items onto the grids; tapping a filled grid empties it. Upgrade: one grid; drag an item onto it, the Result grid shows it one tier up (tap for stats), and the item stays on the grid so it can be upgraded again while upgrades are left. The **Forge / Upgrade button moved to the bottom bar, next to "Leave the forge"** (`#bSmAct`, `smithBar()`); in that room the Forge button is the orange one and Leave turns plain, so the two can't be mixed up.
- **Rip Off tier curve (2026-12-03):** Rip Off Mode uses its own `rip_tier_mult = 1, 2, 3.6, 6, 9.5, 18, 30` instead of `tier_mult` (1, 2.2, 4.5, 9, 18, 36, 72) for every flat number (damage, statuses, armor, heal, regen, max HP, Atk), for the hero's items and crawler items alike (`tmul()`). Reason: Hellsmith upgrades made T5 far too strong; the middle steps are flatter, and T6/T7 (Endless) still jump big because their upgrades cost a fortune. Percentage stats (`passive_tier_mult`) and prices are unchanged. Main game unchanged.
- **Forged crawler items (2026-12-03, Rip Off only):** each crawler item has `hs_crawler_forge_per_floor` (5%) x floor chance, capped at `hs_crawler_forge_max` (50%), to come forged with one random part of the same kind (weapon / armor / other), same tier, with the usual small-base penalty (`crawlerForge`). `crawlerStats` now counts forged parts like the hero's (parts added, penalty, weapon swing time averaged), and forged parts' max HP count toward crawler HP (`itemMaxHp`). This also fixes Shadows of Rip Off heroes, which used to lose their forged parts.
- **Hero rebalance (2026-12-02, both modes):** Assassin loses its −10% max HP (the Venom Dagger is now weak). Sentinel: +10% max HP, items 5% slower (was 10%). Lancer: free +5 armor replaced by **Charge** (first hit each fight +100% damage, `first_strike`). Champion: −10% max HP (was −20%), +20% boss damage kept. Outfit armor and Rip Off hero stats unchanged.

## Round 23: Shadows (local)
- When a run is lost (lives reach 0) the hero becomes a **Shadow**: saved on this device under `pd_shadows` with a generated name ("Fenna the Unlucky"), the floor, difficulty tier, mode (normal / rip), hero, sprite, bag items with positions, boons, time, and counters. Kept: newest `shadow_max` (60).
- In later runs a crawler room has `shadow_chance` (30%) to be a Shadow that fell on that floor, same mode, at most once per run (`run.shadowsMet`). It shows as **"Shadow of <name>"** and fights like a crawler of that floor (same HP / power formula, incl. difficulty and deep-floor factors) but with the fallen hero's real bag; beating it gives crawler loot.
- Each Shadow counts `fought`, `beaten` (by you) and `won` (it beat you) for tuning; a too-strong Shadow can be found and capped later. Every Shadow has `synced:false`, ready for a future online database to upload.
- **Weapon art pass (2026-12-02):** more LootStrike weapon pictures (cleaned of white halos): Throwing Knives `dagger_19` (2 cells, 2.0 damage, cost 6); Scythe `legend_spear_6`; Warhammer `mace_8`; Ember Wand `wand_21`; Gauntlets `knuckle_7`; Crossbow renamed **Long Bow** (`bow_6`, straight 4-cell shape, same stats). Rapier, Mace and Staff keep their old pictures. Remaining non-weapon art will be made with ControlNet — plan and item list in `ART_PIPELINE.md`.
- **Item sizes follow how big things look** (pictures fill the whole shape): Warhammer 6 cells (43 dmg, cost 24), Scythe 6 (13.5 + 4.5 bleed, cost 20), Long Bow 5 (20 dmg, cost 18), Throwing Knives 2 (2.0 dmg, cost 6); stats scale with cells. Size guide in `ART_PIPELINE.md`.
- **Mace renamed Flail** (Rip Off, id `mace`), picture RavenTale `weapon04rustyflail` (the old picture was a wand, not a mace).
- **sprite_flip = yes** (new item field) mirrors an item's picture. The Flail uses it with `sprite_angle = 45` so the handle lies along its 3-cell line and the steel ball sits on the single middle cell.

## Round 24: Sudden death and fight reports
- **Sudden death:** from `sudden_death_at` (40 s) both sides lose `sudden_death_step` (1%) × seconds since of their own max HP every second (1%, 2%, 3% ...); armor, dodge and blind don't stop it; healing still counts. The timer shows "☠️ Sudden death". When both would fall on the same tick, you win (equal % losses, so the side with more HP % left survives). Enrage at 25 s is unchanged.
- **Battle log:** every fight records events (hits with blocked amount, misses, dodges, statuses applied, heals, potions, grouped DoT ticks, enrage, sudden death; last 300) and totals of damage dealt / taken and healing by source (`B.log`).
- **Fight report** (`showFightReport`): result, time, killing blow, both sides' HP / armor / statuses at the end, damage tables, your items' stats, the enemy's bag, and the timeline. Opened with **👁 Inspect** on the "Defeated…" and "Run over" popups (Back returns to the popup) and the **Last fight** button between the Inventory label and Trash / Sell. Saved on the device as `pd_lastfight`.
- **Bleed buff + Open Wounds (2026-12-03):** bleed 0.6 → 0.8 damage per action, fading 15% → 12% per action (≈6.7 total per stack, was 4). New `hit_tick = 0.5`: a hit that gets through on a bleeding unit ruptures it for half a bleed tick (stacks fade by half a step). Works both ways (enemy hits rupture your bleed too). Test, Serrated Blade vs a slow monster (3 s attacks), 20 s: bleed damage 40 (old) → 62 (new numbers) → 93 (with Open Wounds).
- **Cleanse cap (2026-12-03):** item cleanse is soft-capped at `cleanse_soft` 50% (past it only half counts) and hard-capped at `cleanse_cap` 70% per activation (`cleanseCap`, also for crawler items); only matching cure potions clear a debuff fully. Scroll of Mending cleanse 0.2 → 0.089 (with tier and size bonus: T1 10% ... T5 50%, T7 60%; before it reached 100%), heal 5.5 → 6.5. Several cleansing items still each act on their own.
- **Magician's Robe reworked (2026-12-03):** no longer cleanses (it would be worse than the Scroll under the cap). Now a passive `dot_reduce`: poison, burn and bleed (ticks and ruptures) hurt the wearer less, 50% at T7 curving down by sqrt(tier/7): T1 19% · T2 27% · T3 33% · T4 38% · T5 42% · T6 46% · T7 50%. No size bonus; several robes add up, capped at 75% (`dotReduce`), stacks with the Antitoxin boon. Crawlers and Shadows wearing it take less from your DoTs too. Max HP 13.6 → 16.
- **Bag row price by size (2026-12-03):** a bag row no longer costs more on later floors (it was 3 fights of gold x bag cells, and fight gold grows every room). Now a fixed price per row in `bag_row_price`: 5th row 60 · 6th 120 · 7th 220 · 8th 360 · 9th 550 · 10th 800 (past the list x1.5 each). Same in Rip Off Mode. `bag_price_fights` removed. Free rows (first merchant, events, boons) unchanged.
- **Endless Pack (2026-12-03):** going into Endless gives a free boon `endless_pack` (`gift = yes`: never offered in boon picks) with effect `bag_width_to` 8: the bag widens to 8 cells right away (normal 6 → 8, Rip Off 7 → 8; new empty cells, items stay). Max width is 8 in every mode. In landscape the bag is drawn 8 tall, so cells get smaller (about 62 → 46 px at 1280×720). Endless crawlers' bags also use the wider max.
- **P2W Starter Deal joke (2026-12-03):** after a lost fight (not the last life) up to the floor 3 boss, or on any floor on Tier 0, once per run: a fake "$1" offer of a Tier 5 copy of the hero's starting weapon(s), named "P2W ..." (`it.p2w`, kept on merge), plus gold for the next bag row. Never real money: buying adds 1 to `meta.debt`, shown as "💸 Debt: $N" next to Embers on the home screen once above 0. Refuse → a floating coins icon stays top left (`run.p2w = 'later'`); tapping it shows the "Last offer" once, then it is gone. Works in Rip Off Mode too.
- **Shikashi icons (2026-12-08):** 40 items that used RavenTale art or emoji now use Shikashi's Fantasy Icons Pack v2 (CC BY 4.0, credit Matt Firth (shikashipx) + game-icons.net), cut to `assets/sprites/shikashi/<item id>.png`. Potions, shields, armour, trinkets, charms (powder = +1 stack, orb = +damage %, colour = status), Demon Heart, GreedIsGood, Short Sword, Rapier, Flail (its sprite_angle / sprite_flip removed). LootStrike weapons unchanged; Cursed Crown, Clockwork Core, Warlord's Banner keep emoji. RavenTale no longer used. Credits screen and CREDITS.md updated.
- **Art revert + Helmet / Greatsword (2026-12-08):** the full Shikashi swap looked off in the bag, so all items that had RavenTale art went back to it (Flail angle / flip too). Shikashi icons stay only on the 12 items that were emoji: Buckler, Kite / Tower Shield, Helmet, Boots, Hourglass, Coin Pouch, Smoke Bomb, Herb Bundle, Whetstone, Demon Heart, GreedIsGood; the other 28 cut icons deleted. **Helmet** 1×2 → 2×2: max HP 8 → 16, armor 3 → 6, cost 7 → 14 (T1 with size bonus about 22 HP / 8.4 armor). **Greatsword** 8 → 7 cells (one bottom handle cell removed, XX/XX/XX/X.): damage 46 → 40, cost 24 → 21; with the smaller size bonus about −22% (T1 about 102 → 79). Greatsword keeps its normal picture (the handle may overlap the freed cell).
- **Weapon pictures by tier (2026-12-08):** new item fields `sprite_t3` / `sprite_t5` (picture from tier 3 / tier 5 up, same angle / fit / flip; `sprKey` picks it, used by the bag, shop tiles, crawler bag and choice lists). All 14 LootStrike weapons got a T3 and a T5 picture from the same pack (plain → gold / coloured → legend). Scythe T1 is now the plain scythe spear_24 (legend_spear_6 moved to T3). New pictures halo-cleaned like the others. Boots back to the 🥾 emoji. Whetstone: own pixel drawing `assets/sprites/custom/whetstone.png` (no whetstone in the packs). Herb Bundle 2 → 1 cell, keeps regen 1.7 / cost 8.
- **Popups close on an outside tap (2026-12-08):** tapping the dark area acts like the popup's Cancel / Close / Back / Resume / Stay / "No thanks" button. Popups that need a decision (boon pick, drops, path, campfire, blessing, gift, end screens) hide like "👁 Look at bag" instead, so nothing is skipped by accident. Boots got the Shikashi speed boot picture.
