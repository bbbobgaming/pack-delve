# Pack Delve — Asset Credits

Keep this list up to date whenever new art, sound or fonts are added.
Also update the in-game Credits screen (`index.html`, `id="credits"`).

| Asset | Author | License | Source | Files | Support / paid? |
|---|---|---|---|---|---|
| Shikashi's Fantasy Icons Pack v2 (245 icons, 32×32) | Matt Firth (shikashipx); many icons based on game-icons.net designs | CC BY 4.0 — commercial use and edits allowed; **credit required**: "Matt Firth (shikashipx)" and "game-icons.net" | https://shikashipx.itch.io/shikashis-fantasy-icons-pack | `assets/sprites/shikashi/` (40 icons cut from `#1 - Transparent Icons.png`, one file per item id) | Downloaded free (name-your-own-price) on 2026-12-08. Original zips in `asset/` (not in git). The author has a newer 600-icon pack: https://shikashipx.itch.io/shikashis-600-icon-pack |
| Dark Fantasy Pixel Pack — 54 Characters, 25 Monsters, 455 Weapons ("LootStrike Assets") | willYEE | CC0 1.0 (public domain); no credit required (license copy in `assets/sprites/lootstrike/LICENSE.txt`) | https://willyee.itch.io/dark-fantasy-pixel-pack-54-characters-25-monsters-455-weapons | `assets/sprites/lootstrike/` (16 weapon icons, all 54 characters, 17 enemies, 8 bosses (idle/attack/hurt/death strips), 5 sigils) | Downloaded free (name-your-own-price) on 2026-11-26. **Not paid yet.** Note: the author states all images were generated with Google Gemini. Characters = random hero and merchant each run. |
| Daily Doodles – Pixel Art Asset Pack #1 (37 sprites, 32×32) | RavenTale (Liz Molnar) | CC0 1.0 (public domain) | https://raventale.itch.io/daily-doodles-pixelart-asset-pack | `assets/sprites/raventale/` | **No longer used** since 2026-12-08 (replaced by Shikashi). Files kept in the repo for now. |

## Placeholders still using emoji (need pixel art)
Cursed Crown, Clockwork Core, Warlord's Banner (the Shikashi pack has no crown, gear or banner),
path / status icons, blessing and curse choice icons. Campfire = simple pixel art drawn in code (index.html, CAMPFIRE).

## Sprite → item mapping
Shikashi icons: `assets/sprites/shikashi/<item id>.png`, cut from the v2 sheet at (row, column), 32 px cells, counting from 0.

| Item | Picture | Sheet (row, col) |
|---|---|---|
| Healing Potion | red round flask | 9, 0 |
| Antidote | green round flask | 9, 2 |
| Fire Ward Tonic | orange round flask | 9, 3 |
| Clotting Draught | tilted orange bottle | 9, 13 |
| Clear-Eye Drops | blue round flask | 9, 1 |
| Swift Tonic | tilted pink bottle | 9, 14 |
| Buckler | round iron-boss shield | 6, 0 |
| Kite Shield | red/white crest shield | 6, 2 |
| Tower Shield | wooden striped shield | 6, 1 |
| Helmet | barbute helm | 7, 1 |
| Boots | steel-toe boots | 8, 3 |
| Leather Vest | leather armour | 7, 6 |
| Chainmail | iron armour | 7, 4 |
| Plate Mail | steel armour | 7, 5 |
| Cloak | purple cloak | 7, 14 |
| Magician's Robe | blue tunic | 7, 8 |
| Monk's Robe | green tunic | 7, 9 |
| Ring | diamond ring | 8, 5 |
| Amulet | gold necklace | 8, 6 |
| Hourglass | hourglass | 10, 15 |
| Coin Pouch | money bag | 12, 6 |
| Smoke Bomb | bomb | 10, 12 |
| Herb Bundle | herb | 11, 15 |
| Whetstone | stone block | 17, 1 |
| Scroll of Mending | scroll with sparkles (green ribbon) | 21, 1 |
| Mana Orb | blue orb | 18, 1 |
| Heart Charm | pink heart | 0, 6 |
| Ember / Toxin / Barbed / Snare Charm ("+1 stack") | orange / green / red / blue powder | 20, 8 · 20, 7 · 20, 5 · 20, 6 |
| Cinder / Venom / Razor Charm ("+damage %") | orange / green / red orb | 18, 3 · 18, 2 · 18, 0 |
| Dazzle Charm | yellow sparkles | 0, 5 |
| Demon Heart (relic) | red heart | 1, 0 |
| GreedIsGood (relic) | gold coin pile | 12, 10 |
| Short Sword | longsword | 5, 1 |
| Rapier | thin sword | 5, 3 |
| Flail (mace) | ball-and-chain flail | 5, 12 |

LootStrike weapons: Dagger dagger_2 · Venom Dagger dagger_16 · Serrated Blade sword_20 · Halberd (war_axe) spear_13 ·
Greatsword greatsword_2 · Golden Bow bow_19 · Spear spear_1 · Ember Wand wand_21 · Staff wand_19 ·
Throwing Knives dagger_19 · Scythe legend_spear_6 · Warhammer mace_8 · Gauntlets knuckle_7 · Long Bow (crossbow) bow_6.
