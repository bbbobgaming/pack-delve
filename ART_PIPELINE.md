# Pack Delve — Item art plan (ControlNet)

Goal: every item picture in one consistent dark-fantasy pixel style that matches the
LootStrike characters, monsters and weapons. Weapons already use LootStrike art.
Since 2026-12-08 the items below use Shikashi 32×32 icons (see CREDITS.md; cuter than LootStrike) and a few relics still use emoji.
They can still be redrawn later. Original plan: they used RavenTale 32×32 icons or emoji,
and will be redrawn with Stable Diffusion + ControlNet on the PC with the better GPU.

## What ControlNet does (short)
ControlNet is an add-on for Stable Diffusion. It makes the AI follow the **shape** of an
input image (its outline, edges or depth) instead of inventing a new picture. Together
with a **style reference** (IP-Adapter), it redraws each item in the reference style while
keeping its silhouette, so a 2×2 shield stays square and a 1×3 dagger stays long.

## Tools (on the GPU PC)
- ComfyUI (recommended, node graphs are easy to repeat for many items) or Automatic1111.
- A Stable Diffusion checkpoint (SDXL or SD 1.5) — check its license allows game use.
- ControlNet models: **Canny / Lineart** (follows outlines) and **Depth** (keeps volume).
- **IP-Adapter** for the style reference.
- Optional: a pixel-art LoRA, and a background-remover node (e.g. rembg) for transparency.
- GPU: NVIDIA, about 8 GB VRAM or more.

## Style reference
Use 6–10 LootStrike images, all already in the repo and CC0:
`assets/sprites/lootstrike/greatsword_2.png`, `sword_20.png`, `dagger_16.png`, `mace_8.png`,
`wand_21.png`, `knuckle_7.png`, `bow_19.png`, plus 2–3 characters (e.g. `characters/char_41/idle.png`
first frame, `char_40`, `char_18`). Look: dark outline, chunky pixels, muted metal / leather,
strong highlights, gem glows for magic.

## Workflow per item
1. **Input (shape guide):** a simple drawing of the item that fills its bag shape (see table),
   or the current RavenTale icon / emoji, enlarged. Draw it at the item's aspect ratio
   (1 cell = 1 square, e.g. a 2×3 item → 2:3 canvas).
2. **Prompt:** `pixel art, dark fantasy game item icon, <description>, single object,
   centered, plain background, crisp pixels, dark outline, high contrast` —
   negative: `text, watermark, blurry, photo, multiple objects, background scenery`.
3. **ControlNet:** Canny or Lineart at ~0.6–0.8 strength; IP-Adapter style at ~0.6–0.8.
4. Make 4–8 versions, pick the best by eye.
5. **Clean-up (Claude can do this in the repo):** remove background → transparent PNG,
   snap to a pixel grid (downscale ×N with nearest-neighbour, then upscale), run the
   white-halo clean (same script used for the LootStrike sprites), trim empty borders.
6. Save to `assets/sprites/items/<item_id>.png`, point the item's `sprite =` at it in
   `game-data.js`, add a line to `CREDITS.md`.

Size: about 64 px per cell (e.g. 2×3 item → 128×192). The game scales, rotates and mirrors as needed
(`sprite_angle`, `sprite_flip = yes`, `sprite_fit = contain` for odd shapes).

## Size guide (cells should match how big the thing feels)
Pictures are stretched over the item's whole shape, so the cell count is how big it looks.
Keep this order when adding or redrawing items (stats scale with cells, so damage / price per cell stays fair):

| Class | Cells | Examples |
|---|---|---|
| Tiny | 1–2 | rings, charms, throwing knives, pouches, gems |
| Small | 2–3 | daggers, wands, potions, gauntlets, boots |
| Medium | 4 | swords, maces, bows, bucklers, kite shields |
| Large | 5–6 | warhammer, scythe, halberd, long bow, staffs, tower shield |
| Huge | 8–9 | greatsword, plate mail |

Avoid shapes whose bounding box is much bigger than the cell count (e.g. a 2-cell diagonal),
because the picture fills the whole box and looks bigger than it is.

## Items that need art
Shape: `X` = cell, rows separated by `/` (row 1 is the top). Prompt hints in the last column.

| Item (id) | Now | Shape | Prompt idea |
|---|---|---|---|
| Healing Potion (potion) | RavenTale | X/X | round glass flask, red glowing liquid, cork |
| Antidote (antidote) | RavenTale | X/X | slim vial, green liquid |
| Fire Ward Tonic (fire_ward) | RavenTale | X/X | vial, orange liquid, ember sparks |
| Clotting Draught (clotting_draught) | RavenTale | X/X | vial, thick yellow liquid |
| Clear-Eye Drops (eye_drops) | RavenTale | X/X | small dropper bottle, blue liquid |
| Swift Tonic (swift_tonic) | RavenTale | X/X | vial, purple liquid, swirl |
| Buckler (buckler) | emoji | XX/XX | small round iron buckler, rivets |
| Kite Shield (kite_shield) | emoji | XX/XX/.X | kite-shaped shield, steel rim, crest |
| Tower Shield (tower_shield) | emoji | XX/XX/XX | tall rectangular tower shield, studded |
| Helmet (helmet) | emoji | XX | iron helmet with nose guard |
| Boots (boots) | emoji | X./XX | leather boots with iron toe |
| Leather Vest (leather_vest) | RavenTale | X.X/XXX | brown leather vest |
| Chainmail (chainmail) | RavenTale | XXX/XXX/.X. | chainmail shirt |
| Cloak (cloak) | RavenTale | .X./XXX/X.X | dark hooded cloak |
| Plate Mail (plate_mail) | RavenTale | XXX/XXX/XXX | full steel breastplate |
| Magician's Robe (magician_robe) | RavenTale | XX/XX/XX | blue mage robe, gold trim |
| Monk's Robe (monk_robe) | RavenTale | XX/XX/XX | plain monk robe with rope belt |
| Short Sword (short_sword) | RavenTale | X/X | short broad sword |
| Rapier (rapier) | RavenTale | X/X/X | thin duelling rapier, basket guard (must NOT look like a greatsword) |
| Flail (mace) | RavenTale | .X/XX/.X | iron flail: wooden handle, chain, spiked ball |
| Herb Bundle (herb_bundle) | emoji | XX | tied bundle of green herbs |
| Whetstone (whetstone) | emoji | XX | grey sharpening stone, worn |
| Coin Pouch (coin_pouch) | emoji | X | leather pouch with gold coins |
| Smoke Bomb (smoke_bomb) | emoji | X | round black bomb, smoke wisps |
| Scroll of Mending (mending_scroll) | RavenTale | X/X | rolled parchment, green glow |
| Mana Orb (mana_orb) | RavenTale | X | glowing blue crystal orb |
| Heart Charm (heart_charm) | RavenTale | X | red heart-shaped gem charm |
| Ring (ring) | RavenTale | X | gold ring with a gem |
| Amulet (amulet) | RavenTale | X/X | pendant on a chain |
| Hourglass (hourglass) | emoji | X/X | brass hourglass, glowing sand |
| Ember Charm (ember_charm) | RavenTale | X | small charm, orange flame gem |
| Cinder Charm (cinder_charm) | RavenTale | XX | charm, burning coal in a cage |
| Toxin Charm (toxin_charm) | RavenTale | X | small charm, green poison drop |
| Venom Charm (venom_charm) | RavenTale | XX | charm, snake fang with green drip |
| Barbed Charm (barbed_charm) | RavenTale | X | small charm, barbed red thorn |
| Razor Charm (razor_charm) | RavenTale | XX | charm, blood-red razor shard |
| Snare Charm (snare_charm) | RavenTale | XX | charm, small iron chain snare, blue |
| Dazzle Charm (dazzle_charm) | RavenTale | XX | charm, bright mirror shard, yellow glow |
| Cursed Crown (crown_of_thorns) | emoji | X | dark crown with thorns, red gems |
| Demon Heart (demon_heart) | emoji | X | beating demonic heart, purple veins |
| Clockwork Core (clockwork_core) | emoji | X | brass gears core, glowing |
| GreedIsGood (midas_idol) | emoji | X | small golden idol |
| Warlord's Banner (warlord_banner) | emoji | X | war banner on a pole, red cloth |

Charms in one family (same status) should share a colour so they read as a set:
burn = orange, poison = green, bleed = red, hinder = blue, blind = yellow.

## Legal / store notes
- Only use input and reference images we have rights to (the CC0 packs in `assets/`, our own drawings).
- Check the SD checkpoint / LoRA licenses for commercial use.
- Pure AI output may not be protected by copyright (others could reuse it).
- Steam and some stores ask you to disclose AI-generated content.
