window.GAME_DATA = String.raw`
#####################################################################
#  PACK DELVE - GAME DATA
#  Edit the values below, save, and reload the game.
#  - Lines starting with # are comments (ignored).
#  - Do NOT type the backtick character anywhere in this file.
#  - If something is wrong, the game shows the line number on the
#    home screen.
#####################################################################


#====================================================================
#  SETTINGS
#====================================================================
[settings]
start_bag_width   = 6           # the bag is always this wide (= max_bag_width); it only grows in rows
start_bag_height  = 4
max_bag_width     = 6
max_bag_height    = 8           # Frame Extension upgrade (embers) adds up to +2 rows
stash_cells       = 60          # stash limit, counted in item cells
lives             = 10
life_loss         = 1:1, 3:2, 6:3    # floor:lives lost per defeat (from that floor on)
hero_hp           = 40
fist_damage       = 4           # bare-fist punch when your bag holds no damage item (x monster_strength, grows like monster HP per floor)
fist_cooldown     = 1.0         # seconds between punches
heal_after_fight  = 0           # heal this fraction of max HP after a win (0 = none; potions do the healing)
start_gold        = 0
start_items       = potion
start_weapons     = dagger, venom_dagger, serrated_blade, ember_wand, spear   # only used when there are no [hero.*] sections (then: one random weapon from this list)

enrage_after      = 25          # seconds before the enemy gets enraged
enrage_per_second = 0.15        # +15% enemy damage per second after that
sudden_death_at   = 40          # from this second BOTH sides lose max HP every second (armor cannot stop it)
sudden_death_step = 0.01        # 1% at the first second, 2% at the next, ... (grows by this each second)
cleanse_soft      = 0.50        # item cleanse: past 50% only half counts ...
cleanse_cap       = 0.70        # ... and never more than 70% (only matching cure potions clear a debuff fully)

# power multiplier for tier 1..5
# (damage, statuses, armor, heal, regen, max HP, gold)
tier_mult         = 1, 2.2, 4.5, 9, 18, 36, 72          # tiers 6-7 only exist in Endless
rip_tier_mult     = 1, 2, 3.6, 6, 9.5, 18, 30         # Rip Off Mode only: flatter middle (Hellsmith upgrades are cheap there), big jump at the top where upgrades cost a fortune
# multiplier for percentage passives (sharpen, haste, cleanse) by tier
passive_tier_mult = 1, 2, 3, 4, 5, 6, 7

monster_strength   = 1.6        # all monsters and crawlers: HP and damage x this (tuned 2026-12-01: a weak bot fails ~80% of runs by floor 5)
monster_hp_growth  = 1.45       # per FLOOR (all monsters on one floor are the same level)
monster_dmg_growth = 1.32       # per FLOOR (also monster status strength)
late_growth_from   = 8          # from this floor on, monsters grow by the late rates below instead (keeps deep floors / endless beatable)
late_hp_growth     = 1.45       # per floor from late_growth_from (same as normal for now)
late_dmg_growth    = 1.32       # per floor from late_growth_from (same as normal for now)
late_crawler_power = 0.89, 0.82, 0.75   # Tier 0 crawler item power on floors late_growth_from, +1, +2 (8, 9, 10; deeper floors keep the last value).
                                       # It moves evenly to full power (x1) by the top difficulty tier.
monster_room_growth = 0.04      # +4% HP and damage for each room deeper into a floor
boss_floors        = 3, 5, 8    # a boss monster waits in the last room of these floors (the final floor always has the final boss)
boss_hp_mult       = 2.6
boss_dmg_mult      = 1.3

win_gold_base      = 10
win_gold_per_room  = 2
boss_gold          = 20
embers_per_win     = 0          # normal monsters
embers_per_crawler = 2          # rival crawlers
embers_boss_per_floor = 2       # boss embers = this x floor (floor 5 = 10, floor 8 = 16)
sell_fraction      = 0.5        # sell price = cost x 2^(tier-1) x this

# loot / merchant tier odds (tier 1..5). Weights on floor 1, then each tier's
# weight is multiplied by its growth every floor (and turned into %).
#   floor 1 ~ 94% t1, 5.8% t2, 0.18% t3, 0.03% t4, 0.002% t5
#   floor 2  ~ 90% t1, 9.2% t2, 0.40% t3, 0.07% t4, 0.006% t5
#   floor 6  ~ 52% t1, 39% t2, 6.4% t3, 1.8% t4, 0.32% t5
#   floor 10 ~ 8% t1, 46% t2, 29% t3, 12% t4, 4.7% t5   (without Fortune upgrades)
#   Tuned 2026-11-27 by simulating 10-floor runs: about 2-4 T5 items per run
#   (found + merged, with Fortune level 3), at least 2 in ~89% of runs.
#   Difficulty tiers add more.
tier_odds_floor1  = 94, 5.8, 0.18, 0.03, 0.002, 0.000008, 0.00000004   # tiers 6-7: Endless only (~1% T6 on floor 11, ~1% T7 on floor 14)
tier_odds_growth  = 1, 1.65, 2.3, 2.55, 3.1, 4.2, 5.5
tier_rate_mult    = 0.9         # final chance of tier 2-5 x this (0.9 = 10% rarer, e.g. 10% becomes 9%)

double_drop_chance     = 0.20   # chance of a 2nd item after a win

# bag growth: first merchant gives 1 free row or column; later buy at merchants,
# Sacred Shrine (Giant's Pack), and +1 after the first boss.
bag_row_price       = 60, 120, 220, 360, 550, 800   # gold for the 5th, 6th, 7th, 8th, 9th, 10th row (depends only on bag size, not the floor)

# --- dungeon map ---
# 1 floor = 1 path of rooms. After a path ends you pick the next one.
path_min_length   = 3
path_max_length   = 7
fork_options      = 3           # paths offered at each fork
guaranteed_merchant_floors = 2  # a merchant stop of its own at the start of these floors, before the path choice
merchant_from_floor = 2         # no merchants before this floor
guaranteed_merchant_items  = 10
merchant_items_min = 10         # the shop is one big grid: it tries for merchant_items_max items, drops what doesn't fit, never below this
merchant_items_max = 15
shop_grid_w        = 10         # the shop grid, in cells
shop_grid_h        = 6
size_mult          = 1.12       # bigger items are a bit stronger: every item's numbers x size_mult per cell beyond the first (compounding; 2 cells x1.12, 3 x1.25, 9 x2.48). Swing time not affected.
campfire_heal     = 0.50        # fraction of max HP
merchant_price_mult = 1.0       # buy price = cost x tier_price x this
tier_price          = 1, 2.2, 4.7, 10.3, 24, 52, 115   # buy price multiplier per tier (sell price stays cost x 2^(tier-1) x sell_fraction)
reroll_cost_per_floor = 4       # merchant reroll price = this x floor (first reroll)
reroll_cost_growth  = 1.5       # each further reroll at the same merchant costs x this
merchant_pity_fights = 10       # after this many fights without a merchant, the next room is one
potion_refill_cost  = 12        # gold per potion charge at a merchant
boss_potion_charges = 1         # charges added to your potion after a boss
walk_seconds      = 2           # walking animation between rooms (0 = off)

# --- difficulty tiers (pick on the home screen; beat floor 10 to unlock the next) ---
difficulty_levels      = 4      # tiers above the normal game (Tier 0)
difficulty_monster_step = 0.10  # +10% monster / crawler HP and damage per tier (compounding)
difficulty_rarity_step = 0.10   # +10% chance of tier 2+ items per tier (compounding)
difficulty_embers_step = 0.20   # +20% embers per tier

# --- end of the dungeon (for now) ---
final_floor       = 10          # last room of this floor = final boss (a crawler). Win = run complete
final_embers      = 30          # embers for beating the final boss
shadow_chance     = 0.30        # a crawler room has this chance to be a Shadow (a fallen hero of yours) that fell on this floor
shadow_max        = 60          # Shadows kept on this device (oldest dropped first)
endless_min_tier  = 2           # beat the final boss on this difficulty tier or higher to be offered Endless mode
endless_floor_embers = 3        # Endless: embers for each floor cleared = this x floor number (x difficulty bonus)
endless_crawler_boss_from = 16  # Endless: from this floor every floor ends with a crawler boss (monster bosses on even floors 12, 14, ...)

# --- crawlers (rival adventurers with their own bag) ---
# share of enemy rooms that are crawlers instead of monsters
crawler_from_floor   = 3
crawler_share_start  = 0.20     # on crawler_from_floor
crawler_share_end    = 0.95     # on final_floor (grows evenly in between)
crawler_hp           = 40       # floor-1 HP, grows with monster_hp_growth
crawler_items_base   = 2        # items in its bag = base + per_floor x floor
crawler_items_per_floor = 1.2
crawler_power        = 0.85     # its items hit this hard compared to yours
crawler_drops        = 2        # items you get from its bag
crawler_best_chance  = 0.10     # chance its best (highest tier) item is one of the drops; otherwise all drops are plain random
crawler_bag_snatch   = 0.30     # (unused: bags now only grow at merchants and from power-ups)
final_boss_hp_mult   = 2.0
final_boss_items_mult = 1.5

# --- Dungeon Bound Rip Off Mode (sandbox, landscape only) ---
rip_bag_width     = 7          # starting bag: 7 wide x 4 tall (drawn 4 x 7 in landscape)
rip_bag_height    = 4
rip_hands         = 2          # weapons + shield items held (at most 1 shield item); Extra Arm boon adds more
rip_xp_kill       = 10         # XP for a normal kill on floor 1
rip_xp_floor      = 0.25       # +25% kill XP per floor deeper
rip_xp_crawler    = 2          # crawler kills give x2 XP
rip_xp_boss       = 3          # boss kills give x3 XP
rip_xp_base       = 20         # XP needed for level 2
rip_xp_step       = 7          # each level needs this much more XP than the last
rip_lv_min        = 0.01       # each level up: one random stat x(1 + 1-2%)
rip_lv_max        = 0.02
rip_trait_every   = 5          # the hero's trait gets one step stronger every 5 levels
crit_base         = 0.05       # crit chance of weapon hits
crit_dmg_base     = 0.50       # a crit deals +50% damage
crit_soft         = 0.50       # crit chance past this counts half...
crit_cap          = 0.70       # ...up to this cap
dodge_soft        = 0.35       # dodge past this counts half...
dodge_cap         = 0.50       # ...up to this cap
rip_q_min         = 0.80       # every item rolls a quality between these: all its numbers x quality
rip_q_max         = 1.20
rip_extra_chance  = 0.25       # chance an item also rolls one bonus stat that suits it
rip_random_mult   = 2.2        # Amulet: its random stat is this many times the normal bonus-stat size
# Hellsmith (Rip Off Mode only): each visit is one of Forge (2 items) / Upgrade / Triple forge (3 items)
hs_rate_mult      = 1.5        # appears this many times as often as the merchant on a path
hs_pity_fights    = 10         # this many fights without a Hellsmith -> the next room is one
hs_upgrades_min   = 3          # Upgrade visit: 3-5 upgrades, the first one free
hs_upgrades_max   = 5
hs_upgrade_price  = 0.6        # upgrade cost = item cost (forged: all parts) x tier_price of the new tier x this
hs_pen_min        = 0.05       # Forge: base smaller than the material -> stats -5% (1 cell smaller) ...
hs_pen_step       = 0.025      # ... -2.5% more per extra cell ...
hs_pen_max        = 0.15       # ... at most -15%
hs_crawler_forge_per_floor = 0.05   # Rip Off crawlers: chance per item to come forged (1 part of the same kind) = this x floor ...
hs_crawler_forge_max       = 0.5    # ... capped here


#====================================================================
#  STATUS EFFECTS
#====================================================================
[status.poison]
icon             = 🧪
damage_per_stack = 0.5     # damage per second per stack, ignores armor
decay            = 0.05    # fraction of stacks lost per second

[status.burn]
icon             = 🔥
damage_per_stack = 1
decay            = 0.30

[status.bleed]
icon             = 🩸
damage_per_stack = 0.8     # damage each time the bleeding unit acts
decay            = 0.12    # fraction of stacks lost per action
hit_tick         = 0.5     # Open Wounds: each hit on a bleeding unit also ruptures it for this x one bleed tick

[status.blind]
icon             = 🙈
miss_chance      = 0.35    # stacks = seconds of blindness
max              = 6

[status.hinder]
icon             = 🐌
slow             = 0.35    # recharge 35% slower; stacks = seconds
max              = 6

[status.regen]
icon             = 💚
heal_per_stack   = 1       # HP per second per stack
decay            = 0.10


#====================================================================
#  ITEMS
#  Fields (all optional except name, icon, shape):
#   cost      gold value (sell price uses this)
#   weight    how often it drops (higher = more common, 0 = never)
#   cooldown  seconds between activations (no cooldown = passive item)
#   damage    hit damage to the enemy
#   poison / burn / bleed   stacks put on the enemy
#   blind / hinder          seconds put on the enemy
#   armor     armor gained (also once at battle start)
#   heal      HP healed
#   regen     regen stacks put on yourself
#   cleanse   fraction of your debuffs removed (x passive_tier_mult, max 1)
#   max_hp    passive: bonus max HP
#   sharpen   passive: +damage % for touching items that deal damage
#   haste     passive: +speed % for touching items with a cooldown
#   gold      passive: extra gold after each win
#   charges   uses (potion style; refilled at merchants, can't merge)
#   heal_pct  fraction of max HP healed per charge
#   auto_below  auto-use in battle when HP drops below this fraction
#   cures     cure potion: poison / burn / bleed / blind / hinder.
#             Drinks itself (from the bag) the moment you get that status,
#             removes it and makes you immune for "immune" seconds
#             (x passive_tier_mult, so higher tiers last longer).
#   shape     X = filled, . = empty, one row per line
#   sprite        picture file (pixel art). Without it the icon emoji is used.
#   sprite_angle  rotate the picture first (degrees). Diagonal art -> -45
#                 makes it point straight up so it fits long shapes.
#   sprite_fit    contain = fit inside the shape with a margin (default)
#                 stretch = squash/stretch to the item shape exactly
#                 cover   = fill the item shape, crop the overflow
#====================================================================

[item.potion]
name       = Healing Potion
icon       = ⚗️
sprite   = assets/sprites/raventale/glass05red.png
cost       = 12
weight     = 0              # never drops; you start with one, and every merchant sells one (random tier)
charges    = 3              # tier 1; +1 charge per tier above 1
heal_pct   = 0.40
auto_below = 0.35
shape      =
  X
  X

[item.antidote]
name     = Antidote
icon     = 🟢
sprite   = assets/sprites/raventale/glass06green.png
cost     = 10
weight   = 5
charges  = 2
cures    = poison
immune   = 4
shape    =
  X
  X

[item.fire_ward]
name     = Fire Ward Tonic
icon     = 🟠
sprite   = assets/sprites/raventale/glass01orange.png
cost     = 10
weight   = 4
charges  = 2
cures    = burn
immune   = 4
shape    =
  X
  X

[item.clotting_draught]
name     = Clotting Draught
icon     = 🟡
sprite   = assets/sprites/raventale/glass03yellow.png
cost     = 10
weight   = 4
charges  = 2
cures    = bleed
immune   = 4
shape    =
  X
  X

[item.eye_drops]
name     = Clear-Eye Drops
icon     = 🔵
sprite   = assets/sprites/raventale/glass02blue.png
cost     = 10
weight   = 4
charges  = 2
cures    = blind
immune   = 4
shape    =
  X
  X

[item.swift_tonic]
name     = Swift Tonic
icon     = 🟣
sprite   = assets/sprites/raventale/glass04purple.png
cost     = 10
weight   = 4
charges  = 2
cures    = hinder
immune   = 4
shape    =
  X
  X

#--------------------------------------------------------------------
#  RELICS (from the Curse Altar). relic = yes. Never drop, can't merge.
#  Only ONE relic fits in the bag at a time (the others wait in the inventory).
#  Blessing AND curse only work while the relic is in your BAG.
#  Extra fields (any item may use them):
#   all_damage       +% damage for ALL your items that deal damage
#   all_speed        +% speed for ALL your items with a cooldown
#   start_armor_pct  start fights with armor = this x max HP
#   gold_pct         +% gold from wins
#   max_hp_pct       +/- % max HP (curse: at most -0.50)
#   self_bleed / self_poison / self_burn / self_blind / self_hinder
#                    you start every fight with this status (curse)
#   enemy_power      enemies are this much stronger (curse)
#   enemy_dmg_pct    enemies deal this much more damage (curse)
#   dmg_taken_pct    you take this much more damage (curse)
#   shop_price_pct   shop prices this much higher (curse)
#   all_damage can also be negative (curse)
#--------------------------------------------------------------------

[item.crown_of_thorns]
name        = Cursed Crown
icon        = 👑
relic       = yes
cost        = 40
weight      = 0
all_damage  = 0.40
dmg_taken_pct = 0.20
shape       =
  X

[item.demon_heart]
name        = Demon Heart
icon        = 🫀
sprite   = assets/sprites/shikashi/demon_heart.png
relic       = yes
cost        = 40
weight      = 0
max_hp_pct  = 0.30
enemy_dmg_pct = 0.10
shape       =
  X

[item.clockwork_core]
name        = Clockwork Core
icon        = ⚙️
relic       = yes
cost        = 40
weight      = 0
all_speed   = 0.25
max_hp_pct  = -0.20
shape       =
  X

[item.midas_idol]
name        = GreedIsGood
icon        = 🏺
sprite   = assets/sprites/shikashi/midas_idol.png
relic       = yes
cost        = 40
weight      = 0
gold_pct    = 1.00
shop_price_pct = 0.40
shape       =
  X

[item.warlord_banner]
name        = Warlord's Banner
icon        = 🚩
relic       = yes
cost        = 40
weight      = 0
start_armor_pct = 0.25
all_damage  = -0.15
shape       =
  X

[item.dagger]
name     = Dagger
icon     = 🗡️
sprite   = assets/sprites/lootstrike/dagger_2.png
sprite_t3 = assets/sprites/lootstrike/dagger_9.png   # tier 3-4 picture
sprite_t5 = assets/sprites/lootstrike/legend_dagger_9.png   # tier 5+ picture
sprite_angle = -90
cost     = 6
weight   = 14
cooldown = 1.4
damage   = 3.1          # 2 cells (was 3 cells / 4.6)
shape    =
  X
  X

[item.venom_dagger]
name     = Venom Dagger
icon     = 🦂
sprite   = assets/sprites/lootstrike/dagger_16.png
sprite_t3 = assets/sprites/lootstrike/dagger_20.png   # tier 3-4 picture
sprite_t5 = assets/sprites/lootstrike/legend_dagger_1.png   # tier 5+ picture
sprite_angle = -90
cost     = 8
weight   = 9
cooldown = 1.5
damage   = 1.3          # 2 cells (was 3 cells / 2 + 2 poison)
poison   = 1.3
shape    =
  X
  X

[item.serrated_blade]
name     = Serrated Blade
icon     = 🔪
sprite   = assets/sprites/lootstrike/sword_20.png
sprite_t3 = assets/sprites/lootstrike/greatsword_14.png   # tier 3-4 picture
sprite_t5 = assets/sprites/lootstrike/legend_sword_2.png   # tier 5+ picture
sprite_angle = -90
cost     = 10
weight   = 9
cooldown = 1.8
damage   = 4
bleed    = 2
shape    =
  X
  X
  X
  X

[item.war_axe]
name     = Halberd
icon     = 🪓
sprite   = assets/sprites/lootstrike/spear_13.png
sprite_t3 = assets/sprites/lootstrike/spear_15.png   # tier 3-4 picture
sprite_t5 = assets/sprites/lootstrike/legend_spear_23.png   # tier 5+ picture
sprite_angle = -90
cost     = 18
weight   = 9
cooldown = 4.5
damage   = 41.4
shape    =
  .X.
  XXX
  .X.
  .X.

[item.greatsword]
name     = Greatsword
icon     = ⚔️
sprite   = assets/sprites/lootstrike/greatsword_2.png
sprite_t3 = assets/sprites/lootstrike/sword_12.png   # tier 3-4 picture
sprite_t5 = assets/sprites/lootstrike/legend_greatsword_3.png   # tier 5+ picture
sprite_angle = -90
sprite_fit = stretch
cost     = 21      # was 24 (8 cells)
weight   = 5
cooldown = 3.6
damage   = 40      # was 46 with 8 cells; one handle cell removed (x7/8)
shape    =
  XX
  XX
  XX
  X.

[item.ember_wand]
name     = Ember Wand
icon     = 🪄
sprite   = assets/sprites/lootstrike/wand_21.png
sprite_t3 = assets/sprites/lootstrike/legend_wand_1.png   # tier 3-4 picture
sprite_t5 = assets/sprites/lootstrike/legend_wand_20.png   # tier 5+ picture
sprite_angle = -90
cost     = 10
weight   = 9
cooldown = 2.6
damage   = 2
burn     = 3
shape    =
  X
  X
  X

[item.buckler]
name     = Buckler
icon     = 🛡️
sprite   = assets/sprites/shikashi/buckler.png
cost     = 8
weight   = 11
cooldown = 3.5
armor    = 6.7
hand     = shield     # Rip Off Mode: takes a hand like a weapon (2 weapons, or 1 weapon + 1 shield)
shape    =
  XX
  XX

[item.herb_bundle]
name     = Herb Bundle
icon     = 🌿
sprite   = assets/sprites/shikashi/herb_bundle.png
cost     = 8
weight   = 10
cooldown = 4
regen    = 1.7
# was 2 cells; keeps the 2-cell numbers (a cheap, compact pick)
shape    =
  X

[item.heart_charm]
name     = Heart Charm
icon     = 💗
sprite   = assets/sprites/raventale/gem06green.png
cost     = 8
weight   = 9
max_hp   = 8.8
shape    =
  X

[item.whetstone]
name     = Whetstone
icon     = 🪨
sprite   = assets/sprites/custom/whetstone.png   # drawn for Pack Delve (no whetstone in the packs)
cost     = 10
weight   = 8
sharpen  = 0.075
shape    =
  XX


#--------------------------------------------------------------------
#  CHARMS (charm = yes): never attack; while in your bag they boost one
#  status. Every value x passive_tier_mult (tier 2 = x2 ... tier 5 = x5).
#   charm_burn_plus / charm_poison_plus / charm_bleed_plus
#                     +x stacks each time you apply that status
#   charm_burn_pct / charm_poison_pct / charm_bleed_pct
#                     your burn / poison / bleed deals +x damage
#   charm_hinder_vuln / charm_blind_vuln
#                     your hits deal +x damage to a hindered / blinded enemy
#  Art is placeholder (RavenTale gems / berries / ring).
#--------------------------------------------------------------------

[item.ember_charm]
name     = Ember Charm
icon     = 🔥
sprite   = assets/sprites/raventale/berry02yellow.png
charm    = yes
cost     = 10
weight   = 6
charm_burn_plus = 1
shape    =
  X

[item.cinder_charm]
name     = Cinder Charm
icon     = 🔥
sprite   = assets/sprites/raventale/gem03yellow.png
charm    = yes
cost     = 12
weight   = 6
charm_burn_pct = 0.12
shape    =
  XX

[item.toxin_charm]
name     = Toxin Charm
icon     = 🧪
sprite   = assets/sprites/raventale/berry03purple.png
charm    = yes
cost     = 10
weight   = 6
charm_poison_plus = 1
shape    =
  X

[item.venom_charm]
name     = Venom Charm
icon     = 🧪
sprite   = assets/sprites/raventale/gem04purple.png
charm    = yes
cost     = 12
weight   = 6
charm_poison_pct = 0.12
shape    =
  XX

[item.barbed_charm]
name     = Barbed Charm
icon     = 🩸
sprite   = assets/sprites/raventale/berry04red.png
charm    = yes
cost     = 10
weight   = 6
charm_bleed_plus = 1
shape    =
  X

[item.razor_charm]
name     = Razor Charm
icon     = 🩸
sprite   = assets/sprites/raventale/gem05red.png
charm    = yes
cost     = 12
weight   = 6
charm_bleed_pct = 0.12
shape    =
  XX

[item.snare_charm]
name     = Snare Charm
icon     = 🐌
sprite   = assets/sprites/raventale/gem02blue.png
charm    = yes
cost     = 12
weight   = 5
charm_hinder_vuln = 0.06
shape    =
  XX

[item.dazzle_charm]
name     = Dazzle Charm
icon     = 🙈
sprite   = assets/sprites/raventale/gem01orange.png
charm    = yes
cost     = 12
weight   = 5
charm_blind_vuln = 0.06
shape    =
  XX
#====================================================================
#  RIP OFF MODE ITEMS (rip_only = yes: only found in Dungeon Bound Rip Off Mode)
#  rip_crit / rip_dodge / rip_speed / rip_critdmg / rip_timed: hero stats while in the bag
#     (x the tier's passive multiplier: T2 x2 ... T5 x5).  rip_atk / rip_hp: flat, x tier_mult.
#  rip_timed: items that are not weapons act this much faster.
#  rip_random = yes: rolls one random hero stat (Amulet). Crit damage never comes from items (boons only).
#  Weapons are items with a cooldown that deal damage / poison / burn / bleed: they take a hand.
#  hand = shield: a shield item, also takes a hand (2 weapons, or 1 weapon + 1 shield).
#====================================================================

[item.throwing_knives]
name     = Throwing Knives
icon     = 🔪
sprite   = assets/sprites/lootstrike/dagger_19.png
sprite_t3 = assets/sprites/lootstrike/dagger_23.png   # tier 3-4 picture
sprite_t5 = assets/sprites/lootstrike/legend_dagger_2.png   # tier 5+ picture
sprite_angle = 0
rip_only = yes
cost     = 6             # 2 cells
weight   = 10
cooldown = 0.9
damage   = 2.0           # 2 cells (1.0 per cell, like before)
shape    =
  XX

[item.short_sword]
name     = Short Sword
icon     = 🗡️
sprite   = assets/sprites/raventale/weapon03longsword.png
sprite_angle = -45
rip_only = yes
cost     = 7
weight   = 12
cooldown = 1.6
damage   = 3.8
shape    =
  X
  X

[item.rapier]
name     = Rapier
icon     = 🤺
sprite   = assets/sprites/raventale/weapon01crystalsword.png
sprite_angle = -45
rip_only = yes
cost     = 10
weight   = 9
cooldown = 1.3
damage   = 4.4
rip_crit = 0.05
shape    =
  X
  X
  X

[item.mace]
name     = Flail
icon     = 🔨
sprite   = assets/sprites/raventale/weapon04rustyflail.png
sprite_angle = 45
sprite_flip = yes      # mirrored: handle on the 3-cell column, the ball on the single middle cell
rip_only = yes
cost     = 12
weight   = 9
cooldown = 2.8
damage   = 14
shape    =
  .X
  XX
  .X

[item.crossbow]
name     = Long Bow
icon     = 🏹
sprite   = assets/sprites/lootstrike/bow_6.png
sprite_t3 = assets/sprites/lootstrike/bow_13.png   # tier 3-4 picture
sprite_t5 = assets/sprites/lootstrike/legend_bow_2.png   # tier 5+ picture
sprite_angle = -90
sprite_fit = contain
rip_only = yes
cost     = 18            # 5 cells (was 4 / 14)
weight   = 8
cooldown = 3.0
damage   = 20            # was 16 at 4 cells
rip_crit = 0.05
shape    =
  X
  X
  X
  X
  X

[item.staff]
name     = Staff
icon     = 🦯
sprite   = assets/sprites/lootstrike/wand_19.png
sprite_t3 = assets/sprites/lootstrike/legend_wand_6.png   # tier 3-4 picture
sprite_t5 = assets/sprites/lootstrike/legend_wand_18.png   # tier 5+ picture
sprite_angle = -90
rip_only = yes
cost     = 12
weight   = 8
cooldown = 2.5
damage   = 1.5
burn     = 2
poison   = 2
shape    =
  X
  X
  X
  X

[item.scythe]
name     = Scythe
icon     = 🌾
sprite   = assets/sprites/lootstrike/spear_24.png
sprite_t3 = assets/sprites/lootstrike/legend_spear_6.png   # tier 3-4 picture
sprite_t5 = assets/sprites/lootstrike/legend_spear_24.png   # tier 5+ picture
sprite_angle = -90
sprite_fit = contain
rip_only = yes
cost     = 20            # 6 cells (was 4 / 13)
weight   = 7
cooldown = 2.6
damage   = 13.5          # was 9 at 4 cells
bleed    = 4.5
shape    =
  XX
  .X
  .X
  .X
  .X

[item.warhammer]
name     = Warhammer
icon     = ⚒️
sprite   = assets/sprites/lootstrike/mace_8.png
sprite_t3 = assets/sprites/lootstrike/mace_16.png   # tier 3-4 picture
sprite_t5 = assets/sprites/lootstrike/legend_mace_1.png   # tier 5+ picture
sprite_angle = -90
rip_only = yes
cost     = 24            # 6 cells (was 5 / 20)
weight   = 5
cooldown = 4.8
damage   = 43            # was 36 at 5 cells
shape    =
  XXX
  .X.
  .X.
  .X.

[item.kite_shield]
name     = Kite Shield
icon     = 🛡️
sprite   = assets/sprites/shikashi/kite_shield.png
rip_only = yes
hand     = shield
cost     = 11
weight   = 8
cooldown = 3.5
armor    = 8.5
shape    =
  XX
  XX
  .X

[item.tower_shield]
name     = Tower Shield
icon     = 🧱
sprite   = assets/sprites/shikashi/tower_shield.png
rip_only = yes
hand     = shield
cost     = 16
weight   = 5
cooldown = 4
armor    = 12
max_hp   = 6
shape    =
  XX
  XX
  XX

[item.leather_vest]
name      = Leather Vest
icon      = 🦺
sprite   = assets/sprites/raventale/armour03velvetoutfit.png
rip_only  = yes
cost      = 10
weight    = 9
armor     = 8
rip_dodge = 0.03
shape     =
  X.X
  XXX

[item.chainmail]
name     = Chainmail
icon     = 🥋
sprite   = assets/sprites/raventale/armour04chainmail.png
rip_only = yes
cost     = 18
weight   = 6
armor    = 16
max_hp   = 10
shape    =
  XXX
  XXX
  .X.

[item.helmet]
name     = Helmet
icon     = ⛑️
sprite   = assets/sprites/shikashi/helmet.png
rip_only = yes
cost     = 14      # was 7 (1x2); doubled with the cells
weight   = 11
max_hp   = 16      # was 8
armor    = 6       # was 3
shape    =
  XX
  XX

[item.gauntlets]
name      = Gauntlets
icon      = 🧤
sprite   = assets/sprites/lootstrike/knuckle_7.png
sprite_t3 = assets/sprites/lootstrike/knuckle_11.png   # tier 3-4 picture
sprite_t5 = assets/sprites/lootstrike/legend_knuckle_7.png   # tier 5+ picture
sprite_fit = contain
rip_only  = yes
cost      = 9
weight    = 9
rip_atk   = 1
rip_speed = 0.03
shape     =
  XX

[item.boots]
name      = Boots
icon      = 🥾
sprite    = assets/sprites/shikashi/boots.png
rip_only  = yes
cost      = 9
weight    = 9
rip_speed = 0.06
rip_dodge = 0.02
shape     =
  X.
  XX

[item.cloak]
name      = Cloak
icon      = 🧣
sprite   = assets/sprites/raventale/armour05monksrobe.png
rip_only  = yes
cost      = 12
weight    = 7
rip_dodge = 0.06
shape     =
  .X.
  XXX
  X.X

[item.ring]
name     = Ring
icon     = 💍
sprite   = assets/sprites/raventale/magic04ring.png
rip_only = yes
cost     = 9
weight   = 9
rip_crit = 0.04
shape    =
  X

[item.amulet]
name       = Amulet
icon       = 📿
sprite   = assets/sprites/raventale/magic06necklace.png
sprite_angle = -45
rip_only   = yes
rip_random = yes
cost       = 12
weight     = 6
shape      =
  X
  X

[item.hourglass]
name      = Hourglass
icon      = ⏳
sprite   = assets/sprites/shikashi/hourglass.png
rip_only  = yes
cost      = 10
weight    = 6
rip_timed = 0.10
shape     =
  X
  X

[item.coin_pouch]
name     = Coin Pouch
icon     = 💰
sprite   = assets/sprites/shikashi/coin_pouch.png
cost     = 10
weight   = 6
gold     = 4
shape    =
  X

[item.smoke_bomb]
name     = Smoke Bomb
icon     = 💣
sprite   = assets/sprites/shikashi/smoke_bomb.png
cost     = 8
weight   = 7
cooldown = 5
blind    = 2
shape    =
  X

#--------------------------------------------------------------------
#  New items from the RavenTale pack (placeholder numbers, balance later)
#--------------------------------------------------------------------

[item.golden_bow]
name     = Golden Bow
icon     = 🏹
sprite   = assets/sprites/lootstrike/bow_19.png
sprite_t3 = assets/sprites/lootstrike/legend_bow_6.png   # tier 3-4 picture
sprite_t5 = assets/sprites/lootstrike/legend_bow_7.png   # tier 5+ picture
sprite_angle = -90
sprite_fit = contain
cost     = 14
weight   = 7
cooldown = 2.0
damage   = 10.4
shape    =
  X.
  XX
  X.

[item.spear]
name     = Spear
icon     = 🔱
sprite   = assets/sprites/lootstrike/spear_1.png
sprite_t3 = assets/sprites/lootstrike/spear_9.png   # tier 3-4 picture
sprite_t5 = assets/sprites/lootstrike/legend_spear_20.png   # tier 5+ picture
sprite_angle = -90
cost     = 12
weight   = 8
cooldown = 2.4
damage   = 10
hinder   = 0.5
shape    =
  X
  X
  X
  X

[item.mending_scroll]
name     = Scroll of Mending
icon     = 📜
sprite   = assets/sprites/raventale/magic07scroll.png
cost     = 10
weight   = 7
cooldown = 5
heal     = 6.5           # was 5.5; up to make up for the smaller cleanse
cleanse  = 0.089         # x tier x size bonus: T1 10% ... T5 50% (cleanse is soft-capped at 50%, hard cap 70%)
shape    =
  X
  X

[item.mana_orb]
name     = Mana Orb
icon     = 🔮
sprite   = assets/sprites/raventale/magic03orb.png
cost     = 12
weight   = 6
haste    = 0.10
shape    =
  X

[item.plate_mail]
name     = Plate Mail
icon     = 🛡️
sprite   = assets/sprites/raventale/armour05platemail.png
cost     = 28
weight   = 4
cooldown = 4
armor    = 20.7
max_hp   = 17.3
shape    =
  XXX
  XXX
  XXX

[item.magician_robe]
name     = Magician's Robe
icon     = 🧥
sprite   = assets/sprites/raventale/armour01magiciansrobe.png
cost     = 16
weight   = 5
dot_reduce = 0.5         # passive: poison / burn / bleed hurt you less; 0.5 = 50% at tier 7, curving down (T1 19% ... T5 42%)
max_hp   = 16            # was 13.6
shape    =
  XX
  XX
  XX

[item.monk_robe]
name     = Monk's Robe
icon     = 🥻
sprite   = assets/sprites/raventale/armour02whiteshirt.png
cost     = 16
weight   = 5
cooldown = 4
regen    = 3.4
max_hp   = 13.6
shape    =
  XX
  XX
  XX


#====================================================================
#  MONSTERS
#  hp / damage are floor-1 values. They grow every floor
#  (monster_hp_growth / monster_dmg_growth) and a bit every room inside
#  a floor (monster_room_growth).
#  floors = which floors (paths) it can appear on.
#  Fields: name, icon, hp, damage, cooldown, armor (flat reduction per hit),
#          regen_pct (fraction of max HP healed per second),
#          poison / burn / bleed / blind / hinder (put on you each hit),
#          floors (e.g. 1-6  or  8+), weight, boss (yes/no)
#          sprite = animated art (enemies/NAME or bosses/NAME), flip = yes
#          mirrors it so it faces you (default yes)
#====================================================================

[monster.rat]
name = Cellar Rat
icon = 🐀
sprite = enemies/rat
hp = 24
damage = 3
cooldown = 1.5
floors = 1-2

[monster.bat]
name = Cave Bat
icon = 🦇
sprite = enemies/bat
hp = 18
damage = 2
cooldown = 1.0
blind = 0.6
floors = 1-2

[monster.slime]
name = Cave Slime
icon = 🟢
sprite = enemies/slime
hp = 30
damage = 3
cooldown = 1.8
regen_pct = 0.02
floors = 1-3

[monster.spider]
name = Crawler Spider
icon = 🕷️
sprite = enemies/spider
hp = 22
damage = 2.5
cooldown = 1.5
hinder = 1
poison = 1
floors = 1-4

[monster.spore]
name = Spore Cap
icon = 🍄
sprite = enemies/spore
hp = 22
damage = 2
cooldown = 1.6
poison = 2
blind = 0.5
floors = 2-5

[monster.zombie]
name = Rotting Zombie
icon = 🧟
sprite = enemies/zombie
hp = 38
damage = 3
cooldown = 2.0
poison = 2
regen_pct = 0.01
floors = 2-6

[monster.skeleton]
name = Bonewalker
icon = 💀
sprite = enemies/skeleton_warrior
hp = 28
damage = 3
cooldown = 1.6
armor = 2
floors = 2+

[monster.scorpion]
name = Pit Scorpion
icon = 🦂
sprite = enemies/scorpion
hp = 24
damage = 2
cooldown = 1.3
poison = 3
floors = 2+

[monster.goblin]
name = Goblin Cutter
icon = 👺
sprite = enemies/goblin
hp = 26
damage = 3
cooldown = 1.2
bleed = 2
floors = 3+

[monster.skel_archer]
name = Skeleton Archer
icon = 🏹
sprite = enemies/skel_archer
hp = 22
damage = 3
cooldown = 1.0
floors = 3+

[monster.lizardman]
name = Lizardman
icon = 🦎
sprite = enemies/lizardman
hp = 30
damage = 3.5
cooldown = 1.4
bleed = 1.5
floors = 3+

[monster.hellhound]
name = Hellhound
icon = 🐕
sprite = enemies/hellhound
hp = 24
damage = 2.5
cooldown = 1.5
burn = 3
floors = 3+

[monster.ghoul]
name = Ghoul
icon = 🧟
sprite = enemies/ghoul
hp = 34
damage = 3.5
cooldown = 1.8
regen_pct = 0.025
bleed = 1
floors = 4+

[monster.gargoyle]
name = Gargoyle
icon = 🗿
sprite = enemies/gargoyle
hp = 45
damage = 5
cooldown = 2.5
armor = 4
floors = 4+

[monster.treant]
name = Old Treant
icon = 🌳
sprite = enemies/treant
hp = 50
damage = 4
cooldown = 2.6
armor = 3
regen_pct = 0.015
floors = 4+

[monster.wraith]
name = Wraith
icon = 👻
sprite = enemies/wraith
hp = 20
damage = 3
cooldown = 1.2
blind = 1
floors = 5+

[monster.ogre]
name = Ogre Brute
icon = 👹
sprite = enemies/ogre
hp = 55
damage = 6
cooldown = 2.8
floors = 5+

# ---- bosses (last room of boss floors) ----
[monster.skeleton_lord]
name = Skeleton Lord
icon = 💀
sprite = bosses/skeleton_lord
hp = 30
damage = 4
cooldown = 1.6
bleed = 2
floors = 1-5
boss = yes

[monster.broodmother]
name = Plague Broodmother
icon = 🕷️
sprite = bosses/plague_broodmother
hp = 28
damage = 3.5
cooldown = 1.4
poison = 3
floors = 1-5
boss = yes

[monster.stone_colossus]
name = Stone Colossus
icon = 🗿
sprite = bosses/stone_golem
hp = 36
damage = 5
cooldown = 2.2
armor = 2
floors = 6-8
boss = yes

[monster.lava_colossus]
name = Lava Colossus
icon = 🌋
sprite = bosses/lava_colossus
hp = 34
damage = 4.5
cooldown = 1.8
burn = 4
floors = 6-11
boss = yes

[monster.frost_dragon]
name = Frost Dragon
icon = 🐉
sprite = bosses/frost_dragon
hp = 32
damage = 4
cooldown = 1.6
hinder = 1.5
armor = 3
floors = 9-13
boss = yes

[monster.thunder_titan]
name = Thunder Titan
icon = ⚡
sprite = bosses/thunder_titan
hp = 34
damage = 5
cooldown = 1.5
blind = 1
floors = 12+
boss = yes

[monster.seraph]
name = Fallen Seraph
icon = 👼
sprite = bosses/seraph
hp = 30
damage = 4
cooldown = 1.2
bleed = 2
floors = 12+
boss = yes

[monster.void_devourer]
name = Void Devourer
icon = 🌑
sprite = bosses/void_devourer
hp = 32
damage = 4
cooldown = 1.5
poison = 4
blind = 1
floors = 14+
boss = yes

# --- Misfortune monsters (floors = 0 and weight = 0: they only come from events) ---
[monster.thief]
name = Sneak Thief
icon = 🦝
sprite = enemies/goblin
hp = 14
damage = 1.5
cooldown = 0.6
floors = 0
weight = 0

[monster.mimic]
name = Mimic
icon = 📦
sprite = pix:mimic
hp = 34
damage = 4
cooldown = 1.6
bleed = 1
floors = 0
weight = 0

[monster.troll]
name = Bridge Troll
icon = 👹
sprite = enemies/ogre
hp = 42
damage = 4.5
cooldown = 1.8
regen_pct = 0.01
floors = 0
weight = 0


#====================================================================
#  PATHS (offered at each fork)
#  Encounter weights (every path can roll every type; the main ones are big):
#    enemy / merchant / blessing / curse / sacred / cursed
#    (sacred = Sacred Shrine, cursed = Curse Altar, curse = Misfortune room)
#    campfire = 0: campfires are no longer random, see end_campfire.
#  Enemy rooms turn into crawlers by floor (see crawler_* settings).
#  end_campfire = yes  adds a fixed campfire AFTER the path's rooms
#                      (an extra room, not counted in the path length)
#  loot_luck = extra chance of higher-tier drops while on this path
#  next      = changes to weights at the NEXT fork after taking this path
#              e.g.  next = merchant:-10, blessing:+5
#====================================================================

[path.tunnel]
name      = Dark Tunnel
icon      = 🕳️
enemy     = 86
merchant  = 7
blessing  = 4
curse     = 4
sacred    = 0.5
cursed    = 0.5
end_campfire = yes
loot_luck = 0.10
next      = blessing:+2

[path.big]
name      = Big Path
icon      = 🛤️
enemy     = 66
merchant  = 30
blessing  = 4
curse     = 4
sacred    = 0.5
cursed    = 0.5
loot_luck = 0
next      = merchant:-10

[path.shimmer]
name      = Shimmering Path
icon      = ✨
enemy     = 62
merchant  = 8
blessing  = 15
curse     = 15
sacred    = 1.5
cursed    = 1.5
loot_luck = 0.05
next      = curse:-5


#====================================================================
#  SACRED SHRINE (choose 1 of 3)  ·  CURSES = Misfortune room   (Blessings: see [minor.*])
#  SACRED SHRINE blessings (choose 1 of 3, permanent for the run)
#
#  effect:
#    heal             heal amount x max HP
#    max_hp           +amount max HP for this run
#    upgrade_item     a random bag item gets +1 tier
#    choose_upgrade   YOU pick an item to get +1 tier
#    bag_grow         bag grows by 1 (alternating width / height)
#    bag_grow_both    bag gets +1 width AND +1 height
#    potion_charge    +amount potion charges (up to the max)
#    potion_max       potion holds +amount more charges (run)
#    gold             +amount gold (+ per_floor x floor)
#    gold_pct         +amount gold from wins (0.5 = +50%) (run)
#    start_armor_pct  start every fight with armor = amount x max HP (run)
#    remove_curses    clears all temporary curses
#    damage           lose amount x max HP (can't kill you)
#    gold_loss        lose amount (+ per_floor x floor) gold
#    seal_item        a random bag item can't merge for "rooms" rooms
#    max_hp_temp      lose amount x max HP for "rooms" rooms (comes back after)
#    next_fight_status  start the next fight with "status" (amount)
#    enemy_buff       next "fights" enemies are +amount stronger
#    damage_current   lose amount x CURRENT HP (can't kill you)
#
#  [curse.*] = MISHAP room events. The room rolls ONE of them (by weight).
#  Extra fields: text = the story line ({0} = stolen item for steal_item)
#    steal_item  a thief takes a random item: chase it ("monster") or let it go
#    mimic       open the chest: "chance" of loot, else fight "monster"
#                (win = "rewards" items); or walk away
#    toll        pay amount (+ per_floor x floor) gold, or fight "monster"
#    hp_mult     makes the event's monster stronger (1.2 = +20%)
#====================================================================

#--------------------------------------------------------------------
#  BLESSING room = one random minor power-up for the rest of the run.
#  [minor.*] uses the same fields and effects as [boon.*] (see BOONS below),
#  plus: dmg_flat (+x damage on every hit), dodge (x chance to dodge enemy hits,
#  25% max in total), ward (resist the first x debuffs each fight),
#  armor_flat (+x armor at the start of each fight).
#  Minor blessings stack with no limit.
#--------------------------------------------------------------------

[minor.vitality]
name   = Vitality
icon   = heart
effect = max_hp_flat
amount = 5

[minor.keen_edge]
name   = Keen Edge
icon   = fight
effect = dmg_flat
amount = 2

[minor.nimble]
name   = Nimble
icon   = speed
effect = dodge
amount = 0.02

[minor.ward]
name   = Ward
icon   = shield
effect = ward
amount = 1
weight = 7

[minor.swiftness]
name   = Swiftness
icon   = speed
effect = haste_pct
amount = 0.03

[minor.iron_skin]
name   = Iron Skin
icon   = shield
effect = armor_flat
amount = 4

[minor.mending]
name   = Mending
icon   = regen
effect = regen_start
amount = 1

[minor.brewer]
name   = Brewer
icon   = potion
effect = potion_heal
amount = 0.03

[minor.greed]
name   = Greed
icon   = coin
effect = gold_pct
amount = 0.05

[minor.thick_hide]
name   = Thick Hide
icon   = shield
effect = dmg_taken
amount = 0.02

[minor.leech]
name   = Leech
icon   = drop
effect = lifesteal
amount = 0.01

[minor.toxic]
name   = Toxic
icon   = poison
effect = dot_pct
amount = 0.04

[curse.spike_pit]
name   = Spike Pit
icon   = 🕳️
effect = max_hp_temp
amount = 0.20
rooms  = 5

[curse.spike_trap]
name   = Spike Trap
icon   = 📌
effect = damage_current
amount = 0.20

[curse.pickpocket]
name    = Pickpocket
icon    = 🦝
effect  = steal_item
monster = thief

[curse.mimic]
name    = Lonely Chest
icon    = 📦
effect  = mimic
monster = mimic
chance  = 0.5
rewards = 2

[curse.fog]
name   = Cursed Fog
icon   = 🌫️
effect = next_fight_status
status = blind
amount = 3

[curse.toll]
name      = Toll Troll
icon      = 💸
effect    = toll
amount    = 16
per_floor = 6
monster   = troll

[sacred.forge]
name   = Blessed Forge
icon   = ⚒️
effect = choose_upgrade
amount = 1

[sacred.mountain]
name   = Heart of the Mountain
icon   = 🏔️
effect = max_hp
amount = 25

[sacred.flask]
name   = Bottomless Flask
icon   = 🍶
effect = potion_max
amount = 1

[sacred.midas]
name   = Midas Touch
icon   = 👑
effect = gold_pct
amount = 0.50

[sacred.guardian]
name   = Guardian Spirit
icon   = 👼
effect = start_armor_pct
amount = 0.15


#====================================================================
#  PERMANENT UPGRADES (bought with embers)
#  effect: max_hp, start_gold, bag_size, bag_max_height, drop_luck, lives, stash_cells
#  amount: added per level
#  cost:   ember cost of each level (number of costs = max level)
#====================================================================

[upgrade.vitality]
name   = Vitality
icon   = ❤️
effect = max_hp
amount = 10
cost   = 4, 8, 12, 16, 20, 24, 28, 32, 36, 40

[upgrade.purse]
name   = Purse
icon   = 🪙
effect = start_gold
amount = 10
cost   = 4, 8, 12, 16, 20

[upgrade.bigger_bag]
name   = Bigger Bag
icon   = 🎒
effect = bag_size
amount = 1
cost   = 15, 45

[upgrade.frame_extension]
name   = Frame Extension
icon   = 🧰
effect = bag_max_height
amount = 1
cost   = 30, 60

[upgrade.fortune]
name   = Fortune
icon   = 🍀
effect = drop_luck
amount = 0.03
cost   = 8, 16, 24, 32, 40

[upgrade.extra_life]
name   = Extra Life
icon   = 💖
effect = lives
amount = 1
cost   = 20, 40, 60

[upgrade.deep_pockets]
name   = Deep Pockets
icon   = 📦
effect = stash_cells
amount = 10
cost   = 10, 20, 30, 40

#====================================================================
#  BOONS - power-ups for this run. Pick 1 of 3 at the start of a run
#  and after every boss (not the final one).
#  effect: one or more of the effects below (comma separated)
#  amount: one number per effect (same order)
#  max:    how many times you can take it (default 1)
#  weight: how often it shows up (default 10)
#  icon:   a UI pixel icon id (coin heart hp tower bag chest loot lock
#          dice eye blind fight speed potion flame crown skull shield
#          clover map sparkle shrine drop altar warning trap poison
#          bleed regen slow rage hammer cross mask cloud coins tunnel)
#
#  effects:
#   dmg_pct        damage of all your damage items +x
#   big_dmg_pct    damage of weapons with 4+ cells +x
#   small_dmg_pct  damage of weapons with 1-2 cells +x
#   haste_pct      all items act x faster
#   adj_pct        Whetstone / Mana Orb style boosts +x
#   first_strike   your first hit each fight deals +x
#   boss_dmg_pct   +x damage against bosses
#   high_hp_dmg    +x damage while above 80% HP
#   quick_start    items start each fight x charged
#   poison_plus / burn_plus / bleed_plus   +x stacks each time you apply it
#   blind_plus / hinder_plus               +x seconds each time you apply it
#   dot_pct        your poison and burn deal +x damage
#   bleed_pct      your bleed deals +x damage
#   poison_decay / burn_decay   your poison / burn wears off x slower
#   regen_start    start every fight with x regen
#   heal_pct       heal and regen items +x
#   max_hp_flat    +x max HP          max_hp_pct   +x max HP (percent)
#   armor_pct      armor items +x     start_armor_pct  start fights with armor = x max HP
#   dot_resist     poison / burn / bleed hurt you x less
#   dmg_taken      enemy hits hurt you x less
#   thorns         enemy hits also deal x of that damage back
#   lifesteal      heal x of the damage your hits deal
#   second_wind    once per fight, at 0 HP come back with x max HP
#   debuff_decay   debuffs on you wear off x faster
#   enrage_delay   enemies enrage x seconds later
#   potion_heal    healing potions heal +x of max HP
#   potion_charge  healing potions hold +x charges
#   potion_threshold  potions drink themselves at +x higher HP
#   boss_refill    (1) refill all potions after each boss
#   win_charge     x chance to regain a potion charge after a win
#   gold_pct       +x gold from wins   shop_discount  shop prices -x
#   free_reroll    x free rerolls at every merchant
#   shop_slot      merchants sell x more items
#   sell_pct       items sell for +x
#   loot_luck      better loot tiers (+x luck)
#   double_drop    +x chance of a second drop
#   crawler_drop   take x more items from crawlers
#   bag_row        bag +x rows (also raises the max)
#   bag_width_to   bag widens to x cells (Endless Pack)
#  gift = yes: never offered in boon picks, only given by the game
#   stash_plus     +x inventory cells
#   campfire_plus  campfires heal +x of max HP
#====================================================================

[boon.sharp_edge]
name   = Sharp Edge
icon   = fight
effect = dmg_pct
amount = 0.10
max    = 3

[boon.heavy_arms]
name   = Heavy Arms
icon   = hammer
effect = big_dmg_pct
amount = 0.20
max    = 2

[boon.quick_blades]
name   = Quick Blades
icon   = fight
effect = small_dmg_pct
amount = 0.20
max    = 2

[boon.swift_hands]
name   = Swift Hands
icon   = speed
effect = haste_pct
amount = 0.08
max    = 3

[boon.craftsman]
name   = Craftsman
icon   = hammer
effect = adj_pct
amount = 0.50
max    = 2

[boon.ambush]
name   = Ambush
icon   = mask
effect = first_strike
amount = 1.0

[boon.giant_slayer]
name   = Giant Slayer
icon   = crown
effect = boss_dmg_pct
amount = 0.25
max    = 2

[boon.confidence]
name   = Confidence
icon   = rage
effect = high_hp_dmg
amount = 0.20

[boon.quick_draw]
name   = Quick Draw
icon   = speed
effect = quick_start
amount = 0.50

[boon.venom_gland]
name   = Venom Gland
icon   = poison
effect = poison_plus
amount = 1
max    = 3

[boon.kindling]
name   = Kindling
icon   = flame
effect = burn_plus
amount = 1
max    = 3

[boon.serrated]
name   = Serrated
icon   = bleed
effect = bleed_plus
amount = 1
max    = 3

[boon.dazzle]
name   = Dazzle
icon   = blind
effect = blind_plus
amount = 1

[boon.tar_pitch]
name   = Tar Pitch
icon   = slow
effect = hinder_plus
amount = 1

[boon.virulence]
name   = Virulence
icon   = poison
effect = dot_pct
amount = 0.25
max    = 2

[boon.hemorrhage]
name   = Hemorrhage
icon   = bleed
effect = bleed_pct
amount = 0.25
max    = 2

[boon.lingering]
name   = Lingering Venom
icon   = poison
effect = poison_decay
amount = 0.30

[boon.slow_burn]
name   = Slow Burn
icon   = flame
effect = burn_decay
amount = 0.30

[boon.troll_blood]
name   = Troll Blood
icon   = regen
effect = regen_start
amount = 3
max    = 2

[boon.herbalist]
name   = Herbalist
icon   = cross
effect = heal_pct
amount = 0.25
max    = 2

[boon.toughness]
name   = Toughness
icon   = heart
effect = max_hp_flat
amount = 15
max    = 3

[boon.vigor]
name   = Vigor
icon   = hp
effect = max_hp_pct
amount = 0.10
max    = 2

[boon.blacksmith]
name   = Blacksmith
icon   = shield
effect = armor_pct
amount = 0.20
max    = 2

[boon.bulwark]
name   = Bulwark
icon   = shield
effect = start_armor_pct
amount = 0.10
max    = 2

[boon.antitoxin]
name   = Antitoxin
icon   = cross
effect = dot_resist
amount = 0.20
max    = 2

[boon.iron_hide]
name   = Iron Hide
icon   = shield
effect = dmg_taken
amount = 0.08
max    = 2

[boon.thorns]
name   = Thorns
icon   = trap
effect = thorns
amount = 0.20
max    = 2

[boon.leech]
name   = Leech
icon   = drop
effect = lifesteal
amount = 0.05
max    = 2

[boon.second_wind]
name   = Second Wind
icon   = sparkle
effect = second_wind
amount = 0.30

[boon.clear_mind]
name   = Clear Mind
icon   = eye
effect = debuff_decay
amount = 0.30

[boon.calm_foes]
name   = Calm Foes
icon   = tower
effect = enrage_delay
amount = 8

[boon.strong_brew]
name   = Strong Brew
icon   = potion
effect = potion_heal
amount = 0.10
max    = 2

[boon.deep_flask]
name   = Deep Flask
icon   = potion
effect = potion_charge
amount = 1
max    = 2

[boon.watchful]
name   = Watchful
icon   = eye
effect = potion_threshold
amount = 0.15

[boon.trophy_flask]
name   = Trophy Flask
icon   = crown
effect = boss_refill
amount = 1

[boon.last_drops]
name   = Last Drops
icon   = potion
effect = win_charge
amount = 0.25
max    = 2

[boon.prospector]
name   = Prospector
icon   = coin
effect = gold_pct
amount = 0.20
max    = 2

[boon.haggler]
name   = Haggler
icon   = coins
effect = shop_discount
amount = 0.10
max    = 2

[boon.gambler]
name   = Gambler
icon   = dice
effect = free_reroll
amount = 1
max    = 2

[boon.wide_stock]
name   = Wide Stock
icon   = chest
effect = shop_slot
amount = 2
max    = 2

[boon.fence]
name   = Fence
icon   = coins
effect = sell_pct
amount = 0.30

[boon.lucky_find]
name   = Lucky Find
icon   = clover
effect = loot_luck
amount = 0.05
max    = 3

[boon.scavenger]
name   = Scavenger
icon   = loot
effect = double_drop
amount = 0.15
max    = 2

[boon.grave_robber]
name   = Grave Robber
icon   = skull
effect = crawler_drop
amount = 1

[boon.extra_pocket]
name   = Extra Pocket
icon   = bag
effect = bag_row
amount = 1
max    = 3
weight = 14

[boon.endless_pack]
name   = Endless Pack
icon   = bag
effect = bag_width_to       # the bag widens to this many cells (6 -> 8; Rip Off 7 -> 8)
amount = 8
gift   = yes                # never offered: given free when you go into Endless mode

[boon.storeroom]
name   = Storeroom
icon   = chest
effect = stash_plus
amount = 15
max    = 2

[boon.camper]
name   = Camper
icon   = flame
effect = campfire_plus
amount = 0.25

[boon.glass_cannon]
name   = Glass Cannon
icon   = skull
effect = dmg_pct, max_hp_pct
amount = 0.25, -0.15
weight = 6

[boon.brute]
name   = Brute
icon   = rage
effect = dmg_pct, haste_pct
amount = 0.20, -0.10
weight = 6

[boon.miser]
name   = Miser
icon   = coin
effect = gold_pct, shop_discount
amount = 0.40, -0.15
weight = 6

#--------------------------------------------------------------------
#  RIP OFF MODE BOONS (rip_only = yes: offered only in Dungeon Bound Rip Off Mode;
#  all the boons above are offered there too)
#   extra_arm     +x weapon hands          crit / crit_dmg  +x crit rate / crit damage
#   riposte       after a dodge your next weapon hit is a crit
#   xp_pct        +x XP from kills         shield_pct       +x shield from everything
#   shield_heal   shield left after a won fight heals x of it
#   timed_pct     non-weapon items act x faster
#   twin_speed    with 2+ weapons, weapons act x faster
#   board_shield  with a weapon and a shield item, +x shield
#   smith_free    +x free upgrades at each Hellsmith upgrade visit
#   forgemaster   forging never loses stats; forged items upgrade x cheaper
#--------------------------------------------------------------------

[boon.extra_arm]
name     = Extra Arm
icon     = fight
rip_only = yes
effect   = extra_arm
amount   = 1
max      = 2

[boon.brutal_crits]
name     = Brutal Crits
icon     = rage
rip_only = yes
effect   = crit_dmg
amount   = 0.25
max      = 2

[boon.keen_eye]
name     = Keen Eye
icon     = eye
rip_only = yes
effect   = crit
amount   = 0.05
max      = 2

[boon.fleet_foot]
name     = Fleet Foot
icon     = cloud
rip_only = yes
effect   = dodge
amount   = 0.05
max      = 2

[boon.riposte]
name     = Riposte
icon     = mask
rip_only = yes
effect   = riposte
amount   = 1

[boon.fast_learner]
name     = Fast Learner
icon     = crown
rip_only = yes
effect   = xp_pct
amount   = 0.25
max      = 2

[boon.shield_wall]
name     = Shield Wall
icon     = shield
rip_only = yes
effect   = shield_pct
amount   = 0.25
max      = 2

[boon.overflow]
name     = Overflow
icon     = regen
rip_only = yes
effect   = shield_heal
amount   = 0.5

[boon.clockwork]
name     = Clockwork
icon     = speed
rip_only = yes
effect   = timed_pct
amount   = 0.15
max      = 2

[boon.twin_fangs]
name     = Twin Fangs
icon     = fight
rip_only = yes
effect   = twin_speed
amount   = 0.10

[boon.sword_board]
name     = Sword and Board
icon     = shield
rip_only = yes
effect   = board_shield
amount   = 0.30

[boon.smith_favor]
name     = Hellsmith's Favor
icon     = hammer
rip_only = yes
effect   = smith_free
amount   = 1

[boon.forgemaster]
name     = Forgemaster
icon     = hammer
rip_only = yes
effect   = forgemaster
amount   = 0.25

#====================================================================
#  HEROES - picked when you start a new run.
#  sprite: a LootStrike character (characters/char_XX)
#  weapon: the item(s) you start with, comma-separated (plus start_items)
#  armor:  armor from the outfit at the start of every fight (like armor items)
#  rip_atk / rip_speed / rip_crit / rip_dodge: Rip Off Mode only. Atk is added to every weapon hit,
#          speed multiplies how fast every item acts (1 = normal), crit / dodge add to the base chances.
#  effect / amount: a passive for the whole run, same effects as boons.
#          Negative amounts are downsides (shown in red).
#====================================================================

[hero.rogue]
name   = Rogue
sprite = characters/char_06
weapon = dagger, dagger
armor  = 1
rip_atk   = 1
rip_speed = 1.1
rip_crit  = 0.08
rip_dodge = 0.05
effect = haste_pct
amount = 0.06

[hero.assassin]
name   = Assassin
sprite = characters/char_22
weapon = venom_dagger
armor  = 1
rip_atk   = 1
rip_speed = 1.05
rip_crit  = 0.1
rip_dodge = 0.05
effect = poison_plus
amount = 1

[hero.reaver]
name   = Reaver
sprite = characters/char_48
weapon = serrated_blade
armor  = 2
rip_atk   = 1
rip_speed = 1
rip_crit  = 0.05
rip_dodge = 0
effect = bleed_plus
amount = 1

[hero.pyromancer]
name   = Pyromancer
sprite = characters/char_18
weapon = ember_wand
armor  = 0
rip_atk   = 1
rip_speed = 1
rip_crit  = 0
rip_dodge = 0
effect = burn_plus
amount = 1

[hero.lancer]
name   = Lancer
sprite = characters/char_40
weapon = spear
armor  = 3
rip_atk   = 2
rip_speed = 0.95
rip_crit  = 0
rip_dodge = 0
effect = first_strike
amount = 1.0

[hero.ranger]
name   = Ranger
sprite = characters/char_01
weapon = golden_bow
armor  = 1
rip_atk   = 1
rip_speed = 1.05
rip_crit  = 0.08
rip_dodge = 0
effect = gold_pct
amount = 0.10

[hero.sentinel]
name   = Sentinel
sprite = characters/char_16
weapon = war_axe
armor  = 3
rip_atk   = 3
rip_speed = 0.9
rip_crit  = 0
rip_dodge = 0
effect = max_hp_pct, haste_pct
amount = 0.10, -0.05

[hero.champion]
name   = Champion
sprite = characters/char_41
weapon = greatsword
armor  = 3
rip_atk   = 3
rip_speed = 0.9
rip_crit  = 0.05
rip_dodge = 0
effect = boss_dmg_pct, max_hp_pct
amount = 0.20, -0.10
`;
