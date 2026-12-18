---
title: "Hunting Horn - Data and References"
description: "Hunting Horn inputs, mechanics, combo references, and data tools for Monster Hunter Wilds."
publication:
  status: available
  version: "1.7.0"
---
This page collects the quick-reference material used throughout the [Hunting Horn guide](/wilds/weapons/hunting_horn/guide/). The full guide is updated for AT Arkveld, version 1.7.0.

## Note Inputs

| Input | PlayStation | Xbox | Keyboard and mouse |
| --- | --- | --- | --- |
| Note 1 | Triangle | Y | Left click |
| Note 2 | Circle | B | Right click |
| Note 3 | Triangle + Circle | Y + B | Both attack buttons |
| Perform | R2 | RT | R |

“Neutral” means no direction is being pressed. A flourish can queue one additional note during the attack, while note-storage moves accept several inputs during one animation.

## Core Mechanics

- The note queue retains the four most recent note inputs in first-in, first-out order.
- Completing a valid sequence adds a song to the song queue; up to three songs can be stored.
- Encore either strengthens and extends a buff or repeats a song's one-time effect.
- An Echo Bubble lasts 120 seconds. Its buff expires 5 seconds after a hunter leaves it.
- Hunting Horn has three Echo Bubble charges. They recharge sequentially, one every 30 seconds.
- A Focus Strike can place an Echo Bubble without consuming a charge, but the bubble still counts toward the three-bubble limit.

## Core Damage Loops

| Combo | Sequence | Use |
| --- | --- | --- |
| Resounding Encore Combo | Echo Wave → Perform → Power Encore → Resounding Melody → Hilt Stab → Echo Bubble → Hilt Stab or any swing → repeat | Highest sustained damage when the horn can queue Resounding Melody and Echo Wave back to back. |
| Single Encore Combo | Echo Wave → Perform → Power Encore → Echo Bubble → repeat | Highest burst damage and available on every horn, but consumes Echo Bubble charges quickly. |
| Focus Strike route | Focus Strike → Perform → any performance combo | Queues notes quickly, places a free Echo Bubble, and extends the time available for performance loops. |

See [Optimal Damage Combos and Damage Loops](/wilds/weapons/hunting_horn/guide/#6-optimal-damage-combos-and-damage-loops) for the complete explanations and limitations.

## Calculators and Source Data

- [MH Wilds Horn Calculator](https://docs.google.com/spreadsheets/d/1XTUP7D-4l9T0pyBvGm4Bq8g9NQK3M3FZFI7t50nqdTI/edit?usp=sharing) — melodies, weapon comparisons, and build calculations.
- [Wilds Hunting Horn song durations](https://docs.google.com/spreadsheets/d/1FbszPB7OzODQqUgCCxpeEySVm4CB4Kd2G8anTXrZ6ko/edit?usp=drivesdk) — song effects, durations, and Echo Bubble information.
- [MHWilds Kiranico](https://mhwilds.kiranico.com/) — game data reference.
- [Monster Hunter Wilds armor set search](https://mhwilds.wiki-db.com/sim/?hl=en) and [MH Wilds Hub builder](https://www.mhwildshub.com/builder) — set-building tools.
- [Original comprehensive Hunting Horn guide](https://docs.google.com/document/d/1MK8dawS-pH-6lvlHYFYV5QmEXtohyEiJPlJM9L2Gy5A/edit?tab=t.0) — source document by Upgreid, Zezzame, and contributors.

## Song durations

[Zezzame and Torpedosoup’s song tables](https://docs.google.com/spreadsheets/d/1FbszPB7OzODQqUgCCxpeEySVm4CB4Kd2G8anTXrZ6ko/edit#gid=2101177461). Times use minutes and seconds. HM means Horn Maestro.

| Category | Song | Effect | Encore | HM0 initial | HM0 extension | HM0 max | HM1 initial | HM1 extension | HM1 max | HM2 initial | HM2 extension | HM2 max | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Self-Improvement | Self-Improvement | Movement Speed | No Bounces + 20% Attack | 03:00 | 01:30 | 04:30 | 04:00 | 02:00 | 06:00 | 05:00 | 02:30 | 07:30 | Attack buff only impacts base raw of the weapon, stacks multiplicatively with other raw % increases |
| Offensive Buffs | Attack Up (S) | 3% Attack | 5% Attack | 02:00 | 01:00 | 03:00 | 02:30 | 01:30 | 04:00 | 03:00 | 02:00 | 05:00 | Attack buff only impacts base raw of the weapon, stacks multiplicatively with other raw % increases. Will be overwritten by Attack up L. |
| Attack and Defense Up (S) | 3% Attack + 10% Defense | 5% Attack + 15% Defense | 02:00 | 01:00 | 03:00 | 02:30 | 01:30 | 04:00 | 03:00 | 02:00 | 05:00 | Attack buff only impacts base raw of the weapon, stacks multiplicatively with other raw % increases. Attack will be overwritten by Attack up L, defence will be overwritten by Defence up L. |  |
| Attack Up (L) | 5% Attack | 10% Attack | 01:30 | 00:30 | 02:00 | 02:00 | 01:00 | 03:00 | 02:30 | 01:30 | 04:00 | Attack buff only impacts base raw of the weapon, stacks multiplicatively with other raw % increases. Overwrites Attack up S, will not stack with it. |  |
| Affinity Up/Health Recovery | 15% Affinity + 10hp heal (15hp crit heal) | Duration Extended + Heal | 02:00 | 01:00 | 03:00 | 02:30 | 01:30 | 04:00 | 03:00 | 02:00 | 05:00 | HM1 increases crit heal chance, HM2 guarantees crit heal |  |
| Elem Attack Boost | 8% Elemental Attack | 10% Elemental Attack | 02:30 | 01:00 | 03:30 | 03:00 | 01:30 | 04:30 | 03:00 | 02:30 | 05:30 | Element buff will only effect the base element of the weapon. Will buff the elemental portion of elemental echo waves. Stacks multiplicatively with other elemental % increases |  |
| Status Attack Up | 10% Status Build Up | 15% Status Build Up | 01:30 | 01:00 | 02:30 | 02:00 | 01:30 | 03:30 | 02:30 | 02:00 | 04:30 | Status buff will only effect the base status of the weapon. Will buff the status portion of status echo waves. Stacks multiplicatively with other status % increases |  |
| Utility Buffs | Stamina Use Reduced (L) | Reduces Stamina usage by 50% | Duration extended | 02:00 | 01:00 | 03:00 | 02:30 | 01:30 | 04:00 | 03:00 | 02:00 | 05:00 | Stacks multiplicitively with other stamina use reductions. |
| Earplugs (S) | Grants Earplugs lvl 2 | Duration extended | 03:00 | 02:00 | 05:00 | 04:00 | 02:00 | 06:00 | 04:00 | 03:00 | 07:00 | Does not stack with the skill. Whichever is higher will take priority |  |
| Earplugs (L) | Grants Earplugs lvl 3 | Duration extended | 03:00 | 02:00 | 05:00 | 03:30 | 02:30 | 06:00 | 04:00 | 03:00 | 07:00 | Does not stack with the skill. Whichever is higher will take priority |  |
| Aquatic/Oilsilt Mobility | Grants Aquatic/Oilsilt Mobility lvl 1 | Duration extended | 02:00 | 02:00 | 04:00 | 03:00 | 03:00 | 06:00 | 04:00 | 04:00 | 08:00 | Does not stack with the skill. Whichever is higher will take priority |  |
| Tremors Negated | Grants Tremor Resistance lvl 3 | Duration extended | 03:00 | 03:00 | 06:00 | 03:30 | 03:30 | 07:00 | 04:00 | 04:00 | 08:00 |  |  |
| Wind Pressure Negated | Grants Windproof lvl 2 | Duration extended | 03:00 | 01:00 | 04:00 | 04:00 | 02:00 | 06:00 | 05:00 | 02:30 | 07:30 | Does not stack with the skill. Whichever is higher will take priority |  |
| All Wind Pressure Negated | Grants Windproof lvl 3 | Duration extended | 03:00 | 01:00 | 04:00 | 04:00 | 02:00 | 06:00 | 05:00 | 02:30 | 07:30 |  |  |
| Defensive Buffs | Sonic Barrier | 50% Damage Reduction or See notes | Duration extended | 00:50 | 00:40 | 01:30 | 01:00 | 01:00 | 02:00 | 01:15 | 01:15 | 02:30 | Reduces knockback level and reduces damage for 1 hit, negates 1 instance of Roar, Wind pressure or Tremor. Effect ends if any 1 of these is triggered. |
| Defense Up (L) | 15% Defense | 20% Defense | 02:00 | 00:30 | 02:30 | 02:00 | 01:30 | 03:30 | 02:30 | 02:20 | 04:50 | Will overwrite Defence up S, will not stack with it. |  |
| Divine Protection | X% chance to reduce incoming damage | Duration extended | 02:00 | 01:30 | 03:30 | 03:00 | 01:30 | 04:30 | 03:00 | 02:30 | 05:30 | Reduces incoming damage by 50% if effect triggered. |  |
| Fire Res (L) | +7 Fire Resistance &amp; Fireblight Immunity | Duration extended | 02:00 | 02:00 | 04:00 | 03:00 | 03:00 | 06:00 | 04:00 | 04:00 | 08:00 | Grants blight immunity regardless of resistance number (does not need to boost you above 20), also removes existing blight |  |
| Water Res (L) | +7 Water Resistance &amp; Waterblight Immunity | Duration extended | 02:00 | 02:00 | 04:00 | 03:00 | 03:00 | 06:00 | 04:00 | 04:00 | 08:00 | Grants blight immunity regardless of resistance number (does not need to boost you above 20), also removes existing blight |  |
| Thunder Res (L) | +7 Thunder Resistance &amp; Thunderblight Immunity | Duration extended | 02:00 | 02:00 | 04:00 | 03:00 | 03:00 | 06:00 | 04:00 | 04:00 | 08:00 | Grants blight immunity regardless of resistance number (does not need to boost you above 20), also removes existing blight |  |
| Ice Res (L) | +7 Ice Resistance &amp; Iceblight Immunity | Duration extended | 02:00 | 02:00 | 04:00 | 03:00 | 03:00 | 06:00 | 04:00 | 04:00 | 08:00 | Grants blight immunity regardless of resistance number (does not need to boost you above 20), also removes existing blight |  |
| Dragon Res (L) | +7 Dragon Resistance &amp; Dragonblight Immunity | Duration extended | 02:00 | 02:00 | 04:00 | 03:00 | 03:00 | 06:00 | 04:00 | 04:00 | 08:00 | Grants blight immunity regardless of resistance number (does not need to boost you above 20), also removes existing blight |  |
| Negative Effect Negation | Paralysis Negated | Prevents Paralysis | Duration extended | 03:00 | 02:00 | 05:00 | 03:00 | 03:30 | 06:30 | 04:00 | 04:00 | 08:00 |  |
| Stun Resistance | Prevents Stun | Duration extended | 03:00 | 02:00 | 05:00 | 03:00 | 03:30 | 06:30 | 04:00 | 04:00 | 08:00 |  |  |
| All Ailments Negated | Prevents All Negative Statuses | Duration extended | 02:00 | 01:00 | 03:00 | 02:30 | 01:30 | 04:00 | 03:00 | 02:00 | 05:00 | Prevents build up of Para, Poison, Sleep, Stun, Blast, Bleed, Stench, Webbed, Frostblight bind (does not remove exisiting build up, or cure para/sleep state, but does cure poisoned state) |  |
| Blight Negated | Prevents All Blights | Duration extended | 02:00 | 02:00 | 04:00 | 02:30 | 02:30 | 05:00 | 03:00 | 04:00 | 07:00 | Prevents &amp; removes existing elemental blights (Water, Fire, Ice, Thunder and Dragon blights) |  |
| Knockback Negated | Flinch Free lvl 3 + Windproof lvl 1 | Duration extended | 00:50 | 00:24 | 01:14 | 01:00 | 00:49 | 01:49 | 01:14 | 01:00 | 02:14 | Prevents friendly fire &amp; monster attacks that trip, also blocks minor wind pressure. |  |
| Envir. Damage Negated | Prevents Damage From Enviroment | Duration extended | 02:30 | 02:00 | 04:30 | 03:00 | 03:00 | 06:00 | 04:00 | 04:00 | 08:00 | Prevents lava and heat damage, cold stamina reduction, and thorn bush damage. |  |
| Regen Buffs | Recovery Speed (S) | Increases natural health recovery by +2 HP per tick | Duration extended | 02:00 | 02:00 | 04:00 | 03:00 | 02:30 | 05:30 | 04:00 | 03:00 | 07:00 | Only speeds up recovery of red health. Is not proper HP regen |
| Recovery Speed (L) | Increases natural health recovery by +3 HP per tick | Duration extended | 02:00 | 02:00 | 04:00 | 03:00 | 02:30 | 05:30 | 04:00 | 02:00 | 06:00 | Only speeds up recovery of red health. Is not proper HP regen |  |
| Melody Extension | All Melodies Extended | Extends All Active Melodies | - | 00:10 | 00:15 | 00:20 | Extends melodies from all horns, including pocket horn and other players. |  |  |  |  |  |  |
| Echo Bubbles | Effect Varies on an individual horn basis. For list of effects, see the "Echo bubble effects" table below | 01:00 | 01:30 | 02:00 | Cap of 3 active bubbles per player. Cap of 5 active bubbles across all players. When new bubble is placed while already at maximum bubble count, oldest bubble will be removed. |  |  |  |  |  |  |  |  |
| Category | Song | Effect | Side Effect | Notes |  |  |  |  |  |  |  |  |  |
| Misc Songs | Restore Sharpness | Restores 10 units of sharpness |  |  |  |  |  |  |  |  |  |  |  |
| Sonic Waves | Sonic Bomb at the end of the horn |  | You can use screamer pods with your weapon drawn now |  |  |  |  |  |  |  |  |  |  |
| Health Recovery (S) | 10 HP heal | 15 HP Crit heal (%chance) | Crit heal can happen by default, HM1 improves crit heal chance, HM2 guarantees crit heal |  |  |  |  |  |  |  |  |  |  |
| Health Recovery (M) + Antidode | 15 HP heal + Cures Poison | 20 HP Crit heal (%chance) | Cures Poison, but does not remove existing poison build up |  |  |  |  |  |  |  |  |  |  |
| Health Recovery (L) | 20 HP heal | 25 HP Crit heal (%chance) | Crit heal can happen by default, HM1 improves crit heal chance, HM2 guarantees crit heal |  |  |  |  |  |  |  |  |  |  |
| Melody Of Life | 75 HP Heal | Does not have a crit heal | Dust of Life heals for 66 HP |  |  |  |  |  |  |  |  |  |  |
| Echo Bubble Information | Echo Bubble Size | Echo Bubble Charges | Universal Echo Bubble Effects |  |  |  |  |  |  |  |  |  |  |
| Increases with levels of Horn Maestro | 3 Maximum Charges | Gives Flinch Free 3 to any Horn user standing in an Echo Bubble. It does not have to be the user's bubble, but they do need to be within the bubble's radius, the FF3 is not tied to the bubble's buff. |  |  |  |  |  |  |  |  |  |  |  |
| 30 second recharge time to gain +1 bubble |  |  |  |  |  |  |  |  |  |  |  |  |  |
| Increases by 10% per level | Unaffected by Horn Maestro |  |  |  |  |  |  |  |  |  |  |  |  |
| Category | Echo Bubble Name | Effect | Notes |  |  |  |  |  |  |  |  |  |  |
| Echo Bubble Effects | Health Regeneration | Restores 1 HP every 0.5 seconds (2hp/s) |  |  |  |  |  |  |  |  |  |  |  |
| Stamina Regeneration | ??? | Stamina regen is greater than DB Demon mode drain |  |  |  |  |  |  |  |  |  |  |  |
| Ailments/Blights Negated | Negate all Blights and Negative statuses |  |  |  |  |  |  |  |  |  |  |  |  |
| Defense &amp; Elemental Res Up | 10% Defence and +5 to All Resistances |  |  |  |  |  |  |  |  |  |  |  |  |
| Evasion &amp; Movement Speed | Increased Movement Speed + Lvl 3 Evade window | Can stack with evade window, but will not exceed lvl 5 |  |  |  |  |  |  |  |  |  |  |  |
| Fart Bubble (Attack &amp; Affinity Up) | 10% Attack and 25% Affinity | Attack buff only scales base raw of the weapon. Does stack with Attack up S or Attack up L. |  |  |  |  |  |  |  |  |  |  |  |
| Category | Song | Damage types | 1 Wave Mvs | 2 Waves MVs | 3 Waves MVs | Notes |  |  |  |  |  |  |  |
| Echo Waves | Echo Wave (Blunt) | Blunt and Stun Damage | 50 Blunt + 30 KO | 70 Blunt + 60 KO | 100 Blunt + 90 KO |  |  |  |  |  |  |  |  |
| Echo Wave (Slicing) | Cutting damage | 50 Sever | 70 Sever | 100 Sever | Only shockwave that can crit |  |  |  |  |  |  |  |  |
| Echo Wave (Poison) | Blunt and Flat Poison Status Buildup | 45 Blunt + 50 Poison | 65 Blunt + 100 Poison | 85 Blunt + 150 Poison | Poison buildup portion is unaffected by the poison value on the horn. Status skills and songs do increase the buildup portion |  |  |  |  |  |  |  |  |
| Echo Wave (Blast) | Blunt and Flat Blast Status Buildup | 45 Blunt + 50 Blast | 65 Blunt + 100 Blast | 85 Blunt + 150 Blast | Blast buildup portion is unaffected by the blast value on the horn. Status skills and songs do increase the buildup portion |  |  |  |  |  |  |  |  |
| Echo Wave (Paralysis) | Blunt and Flat Paralysis Status Buildup | 45 Blunt + 50 Para | 65 Blunt + 100 Para | 85 Blunt + 150 Para | Paralysis buildup portion is unaffected by the paralysis value on the horn. Status skills and songs do increase the buildup portion |  |  |  |  |  |  |  |  |
| Echo Wave (Sleep) | Blunt and Flat Sleep Status Buildup | 45 Blunt + 50 Sleep | 65 Blunt + 100 Sleep | 85 Blunt + 150 Sleep | Sleep buildup portion is unaffected by the sleep value on the horn. Status skills and songs do increase the buildup portion |  |  |  |  |  |  |  |  |
| Echo Wave (Fire) | Blunt and Flat Fire Elemental Damage | 45 Blunt + 60 Fire | 65 Blunt + 100 Fire | 85 Blunt + 140 Fire | Fire elemental damage portion is unaffected by the fire value on the horn. Elemental skills and songs do increase the elemental damage portion |  |  |  |  |  |  |  |  |
| Echo Wave (Water) | Blunt and Flat Water Elemental Damage | 45 Blunt + 60 Water | 65 Blunt + 100 Water | 85 Blunt + 140 Water | Water elemental damage portion is unaffected by the water value on the horn. Elemental skills and songs do increase the elemental damage portion |  |  |  |  |  |  |  |  |
| Echo Wave (Thunder) | Blunt and Flat Thunder Elemental Damage | 45 Blunt + 60 Thunder | 65 Blunt + 100 Thunder | 85 Blunt + 140 Thunder | Thunder elemental damage portion is unaffected by the thunder value on the horn. Elemental skills and songs do increase the elemental damage portion |  |  |  |  |  |  |  |  |
| Echo Wave (Ice) | Blunt and Flat Ice Elemental Damage | 45 Blunt + 60 Ice | 65 Blunt + 100 Ice | 85 Blunt + 140 Ice | Ice elemental damage portion is unaffected by the ice value on the horn. Elemental skills and songs do increase the elemental damage portion |  |  |  |  |  |  |  |  |
| Echo Wave (Dragon) | Blunt and Flat Dragon Elemental Damage | 45 Blunt + 60 Dragon | 65 Blunt + 100 Dragon | 85 Blunt + 140 Dragon | Dragon elemental damage portion is unaffected by the dragon value on the horn. Elemental skills and songs do increase the elemental damage portion |  |  |  |  |  |  |  |  |
| Category | Performance | Effect | Notes |  |  |  |  |  |  |  |  |  |  |
| Special Performances | Resounding Melody | 3 blunt hits + Piercing projectile shockwave if at least one of the 3 hits connect | Hits can connect with anything to create the projectile. Friends, palico, dead monsters. Projectile has a 0.5 element and status mod (status is still subject to 1/3 proc chance).  Can be used mid performance, cannot resume performance afterwards. |  |  |  |  |  |  |  |  |  |  |
| Offset Melody | Hunting Horn's only method of offset | Does 100 Offset status. Intial wind up has iframes, these are extended by evade window and trigger adrenaline rush. Can be used mid performance, you can resume performance afterwards by pressing the perform button, songs used prior to offset do not get encored |  |  |  |  |  |  |  |  |  |  |  |
| Melody of Life | A large heal that does nothing else | Can be used mid performance, you can resume performance afterwards by pressing the perform button, songs used prior to MoL do not get encored. Has no hyper armour. |  |  |  |  |  |  |  |  |  |  |  |

## Song lists

| Melody or song | Note 1 | Note 2 | Note 3 | Note 4 |
| --- | --- | --- | --- | --- |
| Attack Melody 1 | Purple | Red | Sky |  |
| Self Improvement | Purple | Purple |  |  |
| Attack Up (L) | Purple | Red | Sky | Purple |
| Earplugs (S) | Sky | Sky | Red | Purple |
| Muck Resistance | Sky | Red | Sky |  |
| Environmental Damage Negated | Red | Red | Sky |  |
| Echo Wave | Purple | Sky | Red |  |
| Offset Melody | Purple | Red | Sky | Sky |
| Attack Melody 2 | Purple | Red | Green |  |
| Self Improvement | Purple | Purple |  |  |
| Attack Up (L) | Purple | Red | Green | Purple |
| Health Recovery (S) | Purple | Green | Purple |  |
| Recovery Speed (L) | Green | Green | Red | Purple |
| Echo Wave | Purple | Green | Red |  |
| Melody of Life | Red | Green | Red | Purple |
| Attack Melody 3 | Purple | Red | Blue |  |
| Self Improvement | Purple | Purple |  |  |
| Attack Up (L) | Purple | Red | Blue | Purple |
| Defense Up (L) | Purple | Blue | Blue | Purple |
| Wind Pressure Negated | Blue | Blue | Red |  |
| Sonic Barrier | Blue | Purple | Red |  |
| Echo Wave | Purple | Blue | Red |  |
| Resounding Melody | Purple | Red | Blue | Blue |
| Attack Melody 4 | Purple | Red | Orange |  |
| Self Improvement | Purple | Purple |  |  |
| Attack Up (L) | Purple | Orange | Orange | Red |
| Knockback Negated | Red | Orange | Red | Purple |
| Melody Effects Extended | Orange | Red | Orange |  |
| Sharpness Regeneration | Red | Orange | Purple |  |
| Echo Wave | Purple | Orange | Red |  |
| Resounding Melody | Purple | Red | Orange | Orange |
|  | Note 1 | Note 2 | Note 3 |  |
| Elemental Melody 1 | Purple | Red | Yellow |  |
| Self Improvement | Purple | Purple |  |  |
| Attack Up (S) | Red | Yellow | Purple |  |
| Fire Res (L) | Purple | Red | Yellow |  |
| Sonic Waves | Yellow | Yellow | Yellow |  |
| Echo Wave | Purple | Yellow | Red |  |
| Offset Melody | Yellow | Red | Yellow | Purple |
| Elemental Melody 2 | Purple | Sky | Yellow |  |
| Self Improvement | Purple | Purple |  |  |
| Elem Attack Boost | Yellow | Sky | Yellow | Sky |
| Water Res (L) | Yellow | Sky | Purple |  |
| Dragon Res (L) | Purple | Yellow | Sky |  |
| Tremors Negated | Sky | Sky | Yellow |  |
| Paralysis Negated | Sky | Yellow | Purple |  |
| Sonic Waves | Yellow | Yellow | Yellow |  |
| Echo Wave (If it HAD one) | Sky | Yellow | Yellow |  |
| Melody Of Life | Yellow | Sky | Sky | Purple |
| Elemental Melody 3 | Purple | Green | Yellow |  |
| Self Improvement | Purple | Purple |  |  |
| Elem Attack Boost | Purple | Green | Yellow | Green |
| Recovery Speed (S) | Green | Green | Yellow |  |
| Health Recovery (S) | Purple | Green | Purple |  |
| Divine Protection | Green | Yellow | Yellow | Purple |
| Thunder Res (L) | Yellow | Purple | Green |  |
| Sonic Waves | Yellow | Yellow | Yellow |  |
| Echo Wave | Purple | Yellow | Green |  |
| Offset Melody | Yellow | Green | Yellow | Purple |
| Elemental Melody 4 | Purple | Yellow | Orange |  |
| Self Improvement | Purple | Purple |  |  |
| Elem Attack Boost | Purple | Orange | Yellow | Orange |
| Blight Negated | Orange | Yellow | Yellow | Orange |
| Sonic Waves | Yellow | Yellow | Yellow |  |
| Sharpness Regeneration | Purple | Yellow | Orange | Yellow |
| Echo Wave | Orange | Yellow | Purple |  |
| Resounding Melody | Yellow | Purple | Orange | Orange |
|  | Note 1 | Note 2 | Note 3 |  |
| Stamina Melody 1 | Purple | Blue | Green |  |
| Self Improvement | Purple | Purple |  |  |
| Health Recovery (S) | Purple | Green | Purple |  |
| Health Recovery (M) + Antidote | Green | Blue | Purple | Blue |
| Stamina Use Reduced (L) | Purple | Green | Blue | Green |
| Defense Up (L) | Purple | Blue | Blue | Purple |
| Wind Pressure Negated | Blue | Blue | Green |  |
| Echo Wave | Purple | Blue | Green |  |
| Melody Of Life | Green | Blue | Green | Purple |
| Stamina Melody 2 | Purple | Blue | Sky |  |
| Self Improvement | Purple | Purple |  |  |
| Stamina Use Reduced (L) | Purple | Sky | Blue | Sky |
| Defense Up (L) | Purple | Blue | Blue | Purple |
| Stun Resistance | Sky | Blue | Purple |  |
| Wind Pressure Negated | Blue | Blue | Sky |  |
| Sonic Barrier | Blue | Purple | Sky |  |
| Echo Wave | Purple | Blue | Sky |  |
| Offset Melody | Blue | Sky | Purple | Sky |
| Stamina Melody 3 | Purple | Blue | Yellow |  |
| Self Improvement | Purple | Purple |  |  |
| Stamina Use Reduced (L) | Purple | Yellow | Blue |  |
| Defense Up (L) | Purple | Blue | Blue | Purple |
| Ice Res (L) | Yellow | Blue | Purple |  |
| All Wind Pressure Negated | Blue | Blue | Yellow | Purple |
| Sonic Waves | Yellow | Yellow | Yellow |  |
| Echo Wave | Purple | Blue | Yellow |  |
| Resounding Melody | Yellow | Blue | Yellow | Purple |
| Stamina Melody 4 | Purple | Blue | Orange |  |
| Self Improvement | Purple | Purple |  |  |
| Attack and Defense Up (S) | Purple | Blue | Orange | Orange |
| Defense Up (L) | Purple | Blue | Blue | Purple |
| All Wind Pressure Negated | Blue | Blue | Orange |  |
| Stamina Use Reduced (L) | Purple | Orange | Purple | Blue |
| Echo Wave | Orange | Blue | Orange |  |
| Offset Melody | Orange | Blue | Purple | Orange |
|  | Note 1 | Note 2 | Note 3 |  |
| Base Melody | Purple | Green | Sky |  |
| Self Improvement | Purple | Purple |  |  |
| Health Recovery (S) | Purple | Green | Purple |  |
| Health Recovery (L) | Green | Green | Purple | Sky |
| Earplugs (L) | Sky | Sky | Green | Purple |
| Echo Wave | Green | Sky | Purple |  |
| Melody Of Life | Sky | Green | Green | Purple |
| Abnormal Status Melody | Purple | Sky | Orange |  |
| Self Improvement | Purple | Purple |  |  |
| Status Attack Up | Sky | Orange | Orange | Purple |
| Divine Protection | Purple | Orange | Purple | Sky |
| All Ailments Negated | Sky | Purple | Orange | Orange |
| Echo Wave | Orange | Sky | Orange |  |
| Offset Melody | Purple | Sky | Sky | Orange |
| Earplugs Melody | Purple | Green | Orange |  |
| Self Improvement | Purple | Purple |  |  |
| Affinity Up (S) + Health Recovery (S) | Green | Orange | Purple | Orange |
| Earplugs (L) | Orange | Orange | Green | Purple |
| Health Recovery (S) | Purple | Green | Purple |  |
| Echo Wave | Purple | Orange | Green |  |
| Melody Of Life | Purple | Green | Green | Orange |

## Motion value history

[Trasiva’s history](https://docs.google.com/spreadsheets/d/1lWV6K-ijZCRXdPs_foG4F2ne2ivhU6eJb8aWeyGbFfo/edit#gid=0) covers 1.000 through 1.011. These differences describe earlier patches.

| Move | 1.000 | 1.001 | Change | 1.001 | 1.010 | Change | 1.010 | 1.011 | Change |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Backwards Strike | 46 | 46 | 0 | 46 | 46 | 0 | 46 | 46 | 0 |
| Corrupted Mantle Backwards Strike Extra Hit | 0 | 0 | 0 | 0 | 10 | +10 (100%) | 10 | 10 | 0 |
| Corrupted Mantle Flourish (2nd Hit) Extra Hit | 0 | 0 | 0 | 0 | 7 | +7 (100%) | 7 | 7 | 0 |
| Corrupted Mantle Forward Slam Extra Hit | 0 | 0 | 0 | 0 | 9 | +9 (100%) | 9 | 9 | 0 |
| Corrupted Mantle Left Swing Extra Hit | 0 | 0 | 0 | 0 | 8 | +8 (100%) | 8 | 8 | 0 |
| Corrupted Mantle Overhead Smash (2nd HIt) Extra Hit | 0 | 0 | 0 | 0 | 11 | +11 (100%) | 11 | 11 | 0 |
| Corrupted Mantle Overhead Smash Followup Extra Hit | 0 | 0 | 0 | 0 | 8 | +8 (100%) | 8 | 8 | 0 |
| Corrupted Mantle Right Swing Extra Hit | 0 | 0 | 0 | 0 | 9 | +9 (100%) | 9 | 9 | 0 |
| Dismount Attack | 45 | 45 | 0 | 45 | 45 | 0 | 45 | 45 | 0 |
| Echjo Wave (Poison) | 0 | 45 | +45 (100%) | 45 | 0 | -45 (-100%) | 0 | 0 | 0 |
| Echo Bubble (on Attacks) | 5 | 5 | 0 | 5 | 5 | 0 | 5 | 5 | 0 |
| Echo Bubble (on Melodys) | 12 | 12 | 0 | 12 | 12 | 0 | 12 | 12 | 0 |
| Echo Bubble (Placement) | 30 | 30 | 0 | 30 | 30 | 0 | 30 | 45 | +15 (50%) |
| Echo Wave (Blast) | 45 | 45 | 0 | 45 | 45 | 0 | 45 | 45 | 0 |
| Echo Wave (Blast) (Encored x2) | 65 | 65 | 0 | 65 | 65 | 0 | 65 | 65 | 0 |
| Echo Wave (Blast) (Encored x3) | 85 | 85 | 0 | 85 | 85 | 0 | 85 | 85 | 0 |
| Echo Wave (Blunt) | 50 | 50 | 0 | 50 | 50 | 0 | 50 | 50 | 0 |
| Echo Wave (Blunt) (Encored x2) | 70 | 70 | 0 | 70 | 70 | 0 | 70 | 70 | 0 |
| Echo Wave (Blunt) (Encored x3) | 100 | 100 | 0 | 100 | 100 | 0 | 100 | 100 | 0 |
| Echo Wave (Dragon) | 45 | 45 | 0 | 45 | 45 | 0 | 45 | 45 | 0 |
| Echo Wave (Dragon) (Encored x2) | 65 | 65 | 0 | 65 | 65 | 0 | 65 | 65 | 0 |
| Echo Wave (Dragon) (Encored x3) | 85 | 85 | 0 | 85 | 85 | 0 | 85 | 85 | 0 |
| Echo Wave (Fire) | 45 | 45 | 0 | 45 | 45 | 0 | 45 | 45 | 0 |
| Echo Wave (Fire) (Encored x2) | 65 | 65 | 0 | 65 | 65 | 0 | 65 | 65 | 0 |
| Echo Wave (Fire) (Encored x3) | 85 | 85 | 0 | 85 | 85 | 0 | 85 | 85 | 0 |
| Echo Wave (Ice) | 45 | 45 | 0 | 45 | 45 | 0 | 45 | 45 | 0 |
| Echo Wave (Ice) (Encored x2) | 65 | 65 | 0 | 65 | 65 | 0 | 65 | 65 | 0 |
| Echo Wave (Ice) (Encored x3) | 85 | 85 | 0 | 85 | 85 | 0 | 85 | 85 | 0 |
| Echo Wave (Paralysis) | 45 | 45 | 0 | 45 | 45 | 0 | 45 | 45 | 0 |
| Echo Wave (Paralysis) (Encored x2) | 65 | 65 | 0 | 65 | 65 | 0 | 65 | 65 | 0 |
| Echo Wave (Paralysis) (Encored x3) | 85 | 85 | 0 | 85 | 85 | 0 | 85 | 85 | 0 |
| Echo Wave (Poison) | 45 | 0 | -45 (-100%) | 0 | 45 | +45 (100%) | 45 | 45 | 0 |
| Echo Wave (Poison) (Encored x2) | 65 | 65 | 0 | 65 | 65 | 0 | 65 | 65 | 0 |
| Echo Wave (Poison) (Encored x3) | 85 | 85 | 0 | 85 | 85 | 0 | 85 | 85 | 0 |
| Echo Wave (Sleep) | 45 | 45 | 0 | 45 | 45 | 0 | 45 | 45 | 0 |
| Echo Wave (Sleep) (Encored x2) | 65 | 65 | 0 | 65 | 65 | 0 | 65 | 65 | 0 |
| Echo Wave (Sleep) (Encored x3) | 85 | 85 | 0 | 85 | 85 | 0 | 85 | 85 | 0 |
| Echo Wave (Slicing) | 50 | 50 | 0 | 50 | 50 | 0 | 50 | 50 | 0 |
| Echo Wave (Slicing) (Encored x2) | 70 | 70 | 0 | 70 | 70 | 0 | 70 | 70 | 0 |
| Echo Wave (Slicing) (Encored x3) | 100 | 100 | 0 | 100 | 100 | 0 | 100 | 100 | 0 |
| Echo Wave (Thunder) | 45 | 45 | 0 | 45 | 45 | 0 | 45 | 45 | 0 |
| Echo Wave (Thunder) (Encored x2) | 65 | 65 | 0 | 65 | 65 | 0 | 65 | 65 | 0 |
| Echo Wave (Thunder) (Encored x3) | 85 | 85 | 0 | 85 | 85 | 0 | 85 | 85 | 0 |
| Echo Wave (Water) | 45 | 45 | 0 | 45 | 45 | 0 | 45 | 45 | 0 |
| Echo Wave (Water) (Encored x2) | 65 | 65 | 0 | 65 | 65 | 0 | 65 | 65 | 0 |
| Echo Wave (Water) (Encored x3) | 85 | 85 | 0 | 85 | 85 | 0 | 85 | 85 | 0 |
| Encore (hit 1) | 20 | 20 | 0 | 20 | 20 | 0 | 20 | 20 | 0 |
| Encore (hit 2, Failed Timing) | 35 | 35 | 0 | 35 | 35 | 0 | 35 | 60 | +25 (71%) |
| Encore (hit 2, Success Timing) | 50 | 50 | 0 | 50 | 50 | 0 | 50 | 75 | +25 (50%) |
| Flourish (hit 1) | 15 | 15 | 0 | 15 | 15 | 0 | 15 | 15 | 0 |
| Flourish (hit 2) | 25 | 25 | 0 | 25 | 25 | 0 | 25 | 25 | 0 |
| Focus Strike: Reverb (Extra Hit) | 0 | 0 | 0 | 0 | 20 | +20 (100%) | 20 | 20 | 0 |
| Focus Strike: Reverb (initial hit) | 20 | 20 | 0 | 20 | 20 | 0 | 20 | 20 | 0 |
| Focus Strike: Reverb (note inputs) | 10 | 10 | 0 | 10 | 10 | 0 | 10 | 25 | +15 (150%) |
| Focus Strike: Reverb (Success Finisher) | 50 | 50 | 0 | 50 | 50 | 0 | 50 | 70 | +20 (40%) |
| Forward Smash | 32 | 32 | 0 | 32 | 32 | 0 | 32 | 32 | 0 |
| Hilt Stab | 10 | 10 | 0 | 10 | 10 | 0 | 10 | 10 | 0 |
| Jumping Overhead Smash | 35 | 35 | 0 | 35 | 35 | 0 | 35 | 35 | 0 |
| Jumping Perform | 35 | 35 | 0 | 35 | 35 | 0 | 35 | 35 | 0 |
| Jumping Strong Overhead Smash | 55 | 55 | 0 | 55 | 55 | 0 | 55 | 55 | 0 |
| Left Swing | 33 | 33 | 0 | 33 | 33 | 0 | 33 | 33 | 0 |
| Melody of Life | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Mount Finisher (hit 1) | 140 | 140 | 0 | 140 | 140 | 0 | 140 | 140 | 0 |
| Mount Finisher (hit 2) | 100 | 100 | 0 | 100 | 100 | 0 | 100 | 100 | 0 |
| Mounted Weapon Attack | 37 | 37 | 0 | 37 | 37 | 0 | 37 | 37 | 0 |
| Offset Melody (actual hit) | 75 | 75 | 0 | 75 | 75 | 0 | 75 | 75 | 0 |
| Offset Melody (parry) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Overhead Smash (hit 1) | 14 | 14 | 0 | 14 | 14 | 0 | 14 | 14 | 0 |
| Overhead Smash (hit 2) | 42 | 42 | 0 | 42 | 42 | 0 | 42 | 42 | 0 |
| Overhead Smash Follow-up Attack | 65 | 65 | 0 | 65 | 65 | 0 | 65 | 65 | 0 |
| Perform | 29 | 29 | 0 | 29 | 0 | -29 (-100%) | 0 | 0 | 0 |
| Perform (Back) | 0 | 0 | 0 | 0 | 29 | +29 (100%) | 29 | 60 | +31 (107%) |
| Perform (Forward) | 0 | 0 | 0 | 0 | 29 | +29 (100%) | 29 | 35 | +6 (21%) |
| Perform (Idle) | 0 | 0 | 0 | 0 | 29 | +29 (100%) | 29 | 35 | +6 (21%) |
| Perform (Melody) | 10 | 10 | 0 | 10 | 10 | 0 | 10 | 10 | 0 |
| Perform (shockwave damage) | 27 | 27 | 0 | 27 | 27 | 0 | 27 | 27 | 0 |
| Perform (Side) | 0 | 0 | 0 | 0 | 29 | +29 (100%) | 29 | 45 | +16 (55%) |
| Performance Beat (1st Beat, Failed Timing) | 29 | 29 | 0 | 29 | 29 | 0 | 29 | 29 | 0 |
| Performance Beat (1st Beat, Success Timing) | 35 | 35 | 0 | 35 | 35 | 0 | 35 | 35 | 0 |
| Performance Beat (2nd Beat Success Timing) | 45 | 45 | 0 | 45 | 45 | 0 | 45 | 45 | 0 |
| Performance Beat (2nd Beat, Failed Timing) | 31 | 31 | 0 | 31 | 31 | 0 | 31 | 31 | 0 |
| Resounding Melody (hit 1) | 20 | 20 | 0 | 20 | 20 | 0 | 20 | 20 | 0 |
| Resounding Melody (hit 2) | 22 | 22 | 0 | 22 | 22 | 0 | 22 | 22 | 0 |
| Resounding Melody (hit 3) | 20 | 20 | 0 | 20 | 20 | 0 | 20 | 20 | 0 |
| Resounding Melody (piercing projectile) | 15 | 15 | 0 | 15 | 15 | 0 | 15 | 15 | 0 |
| Riding Attack (Encore) | 35 | 35 | 0 | 35 | 35 | 0 | 35 | 35 | 0 |
| Riding Attack (left) | 20 | 20 | 0 | 20 | 20 | 0 | 20 | 20 | 0 |
| Riding Attack (perform) | 29 | 29 | 0 | 29 | 29 | 0 | 29 | 29 | 0 |
| Riding Attack (right) | 30 | 30 | 0 | 30 | 30 | 0 | 30 | 30 | 0 |
| Right Swing | 33 | 33 | 0 | 33 | 33 | 0 | 33 | 33 | 0 |
| Sneak Attack | 106 | 106 | 0 | 106 | 106 | 0 | 106 | 106 | 0 |
| Sonic Waves | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Wallrun Attack | 0 | 0 | 0 | 0 | 30 | +30 (100%) | 30 | 30 | 0 |
