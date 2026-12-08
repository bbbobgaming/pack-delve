# Pack Delve — Asset Credits

Keep this list up to date whenever new art, sound or fonts are added.
Also update the in-game Credits screen (`index.html`, `id="credits"`).

| Asset | Author | License | Source | Files | Support / paid? |
|---|---|---|---|---|---|
| Daily Doodles – Pixel Art Asset Pack #1 (37 sprites, 32×32) | RavenTale (Liz Molnar) | CC0 1.0 (public domain); credit optional but appreciated | https://raventale.itch.io/daily-doodles-pixelart-asset-pack | `assets/sprites/raventale/` | Downloaded free (name-your-own-price) on 2026-11-26. **Not paid yet** — consider a donation later. |
| Dark Fantasy Pixel Pack — 54 Characters, 25 Monsters, 455 Weapons ("LootStrike Assets") | willYEE | CC0 1.0 (public domain); no credit required (license copy in `assets/sprites/lootstrike/LICENSE.txt`) | https://willyee.itch.io/dark-fantasy-pixel-pack-54-characters-25-monsters-455-weapons | `assets/sprites/lootstrike/` (16 weapon icons, all 54 characters, 17 enemies, 8 bosses (idle/attack/hurt/death strips), 5 sigils) | Downloaded free (name-your-own-price) on 2026-11-26. **Not paid yet.** Note: the author states all images were generated with Google Gemini. Characters = random hero and merchant each run. 
| Shikashi's Fantasy Icons Pack v2 (245 icons, 32×32) | Matt Firth (shikashipx); many icons based on game-icons.net designs | CC BY 4.0: commercial use and edits allowed; **credit required**: "Matt Firth (shikashipx)" and "game-icons.net" | https://shikashipx.itch.io/shikashis-fantasy-icons-pack | `assets/sprites/shikashi/` (11 icons, one file per item id, cut from `#1 - Transparent Icons.png`) | Downloaded free (name-your-own-price) on 2026-12-08. Original zips in `asset/` (not in git). Used only for items that had emoji before (Boots uses the single speed boot, sheet 3,13; Whetstone is our own drawing in `assets/sprites/custom/`). |

## Placeholders still using emoji (need pixel art)
(Shown as enlarged emoji art for now.) Cursed Crown, Clockwork Core, Warlord's Banner,
path / status icons, blessing and curse choice icons. Campfire = simple pixel art drawn in code (index.html, CAMPFIRE).

## Sprite → item mapping (RavenTale unless marked lootstrike)
| Item | Sprite |
|---|---|
| Healing Potion | glass05red |
| Antidote | glass06green |
| Fire Ward Tonic | glass01orange |
| Clotting Draught | glass03yellow |
| Clear-Eye Drops | glass02blue |
| Swift Tonic | glass04purple |
| Venom Dagger | lootstrike dagger_16 |
| Herb Bundle | shikashi herb_bundle |
| Dagger | lootstrike dagger_2 |
| Serrated Blade | lootstrike sword_20 |
| Halberd (war_axe) | lootstrike spear_13 |
| Greatsword | lootstrike greatsword_2 |
| Golden Bow | lootstrike bow_19 |
| Throwing Knives (Rip Off) | lootstrike dagger_19 |
| Scythe (Rip Off) | lootstrike spear_24 (T3 legend_spear_6) |
| Warhammer (Rip Off) | lootstrike mace_8 |
| Gauntlets (Rip Off) | lootstrike knuckle_7 |
| Long Bow (Rip Off, was Crossbow) | lootstrike bow_6 |
| Spear | lootstrike spear_1 |
| Ember Wand | lootstrike wand_21 |
| Scroll of Mending | magic07scroll |
| Mana Orb | magic03orb |
| Heart Charm | magic06necklace |
| Cursed Crown (relic) | emoji 👑 |
| Demon Heart (relic) | shikashi demon_heart (red heart) |
| GreedIsGood (midas_idol, relic) | shikashi midas_idol (gold coin pile) |
| Plate Mail | armour05platemail |
| Magician's Robe | armour01magiciansrobe |
| Monk's Robe | armour05monksrobe |

Unused RavenTale: weapons (replaced by dark fantasy art), berry01/02/03, gem01/02/06, magic02spellbook, magic04ring, armour02/03/04/07 (items removed in round 9).

Shikashi (`assets/sprites/shikashi/<item id>.png`, v2 sheet row, col from 0): Buckler 6,0 · Kite Shield 6,2 · Tower Shield 6,1 ·
Helmet 7,1 · Boots 3,13 · Hourglass 10,15 · Coin Pouch 12,6 · Smoke Bomb 10,12 · Herb Bundle 11,15 ·
Demon Heart 1,0 · GreedIsGood 12,10. (A full swap of the RavenTale items was tried on 2026-12-08 and reverted: it looked off in the bag.)

Weapon pictures by tier (LootStrike, `sprite` / `sprite_t3` / `sprite_t5`): Dagger dagger_2 / dagger_9 / legend_dagger_9 ·
Venom Dagger dagger_16 / dagger_20 / legend_dagger_1 · Throwing Knives dagger_19 / dagger_23 / legend_dagger_2 ·
Serrated Blade sword_20 / greatsword_14 / legend_sword_2 · Greatsword greatsword_2 / sword_12 / legend_greatsword_3 ·
Halberd spear_13 / spear_15 / legend_spear_23 · Spear spear_1 / spear_9 / legend_spear_20 · Scythe spear_24 / legend_spear_6 / legend_spear_24 ·
Ember Wand wand_21 / legend_wand_1 / legend_wand_20 · Staff wand_19 / legend_wand_6 / legend_wand_18 · Long Bow bow_6 / bow_13 / legend_bow_2 ·
Golden Bow bow_19 / legend_bow_6 / legend_bow_7 · Warhammer mace_8 / mace_16 / legend_mace_1 · Gauntlets knuckle_7 / knuckle_11 / legend_knuckle_7.
Whetstone: drawn for Pack Delve (`assets/sprites/custom/whetstone.png`).
