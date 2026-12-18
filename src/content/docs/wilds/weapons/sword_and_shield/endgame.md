---
title: "Sword and Shield Endgame Sets - Wilds Edition"
description: "Sword and Shield endgame builds, skill priorities, matchups, and resources for Monster Hunter Wilds"
publication:
  status: available
  sourceUrl: "https://docs.google.com/document/d/1AUrozQQ77v71PAN-HkXdCjHSzC4QM0zFlDmT6RhEZSM/edit?tab=t.v9khlcyeftgz"
  version: "1.4.3"
---
![Monster Hunter Wilds Sword and Shield endgame header](/wilds/sword_and_shield/images/endgame-header.webp)

> Version 1.4.3, updated for TU4.51, by BK, MOPOP, HungryDave, and PokerDew. Migrated from [A Comprehensive Guide to Wilds Sword and Shield](https://docs.google.com/document/d/1AUrozQQ77v71PAN-HkXdCjHSzC4QM0zFlDmT6RhEZSM/edit?tab=t.v9khlcyeftgz).

## 1. A Preface by the Author

This document contains meta recommendations based on mathematical calculations and in-game testing, all recommendations align with what works and it’s possible in game.

Author: BK (theorycrafting + math + doc editor)

Contributors:

- Mopop (theorycrafting + math)
- PokerDew (theorycrafting + progression sets + doc editor)
- HungryDave (theorycrafting + doc editor)

Collaborators:

- dtlnor (datamining)
- T3h Phish (banner image)
- AnneBotan (theorycrafting and general help)
- Fox (theorycrafting and general help)
- Wiggler Project
- Mathalos

If you have any comments, suggestions or questions, feel free to message us on Reddit or Discord:

- BK (Reddit: /u/dragonbronze, Discord: \_\_BK\_\_)
- Mopop (Reddit: /u/MOPOP99, Discord: mopop)
- HungryDave (Reddit: /u/DaveTheHungry, Discord: HungryDave)
- PokerDew (Reddit: /u/PokerFace-XI, Discord: pokerdew)

Check out the #sword-and-shield channel in the Monster Hunter Gathering Hall Discord server too!

We all are busy with our own schedules in real life, but we will do our best to respond to queries.

Please remember to be kind, respectful, and patient with your fellow community members! This work is done with none of the authors/contributors receiving financial compensation.

---

## 2. Build Guide Assumptions

Math was done by BK and Mopop independently and then cross-checked, sets were optimized using Armor Set Search ([https://mhwilds.wiki-db.com/sim/](https://mhwilds.wiki-db.com/sim/))

Please find attached BK’s [math sheet](https://docs.google.com/spreadsheets/d/1oGko0sy5IIDyLJvCcIo3diQbv4AKZ5LSvOfsG21dKsM/edit?gid=0#gid=0). It contains frame data for most of the relevant SnS DPS rotations, DPS analysis, build recommendations, matchup calculations, etc. The math sheet has been tested in the field to ensure that the damage formulae used results in the actual damage numbers seen in-game. For more details on how this is done, please refer to the sheet.

Set recommendations are based on Lateral Combo &gt; Spinning Reaper &gt; Amped Charged Chop DPS, as well as sustained loop (e.g. Lateral Loop, Chop Combo) DPS.

### 2.1 Skill Priority

#### Armor Skill Priority

| Priority | Skill | Notes |
| --- | --- | --- |
| 1 | Weakness Exploit 5 | Even when Crit has been nerfed from World and Rise, it is still our strongest damage amplification option when compared to boosting attack or element. Critical Boost is still a really strong skill even when divided into 5 parts. WEX 5 outperforms Burst 5 when we take into account Critical Boost and Master’s Touch. |
| 1 | Maximum Might 3 | Maximum Might gives similar values to WEX but is more conditional. Changes to Maximum Might in Wilds let the skill stay active more often, as it now activates after 3s of full stamina and stays active through one dodge move (roll/backhop). Maximum Might is still worth using even when Perfect Guards cause it to deactivate. |
| 1 | Burst 1 | Burst 1 is a very efficient skill. SnS hits fast and often, and will have high Burst uptime. |
| 1 | Agitator 1 - 5 | Agitator is comparable to Weakness Exploit, but Weakness Exploit activation is controlled by player skill, and the extra affinity from Weakness Exploit compared to Agitator helps with sharpness management from Master’s Touch, so we prefer Weakness Exploit &gt; Agitator. However, for speedruns or certain monsters, where the Agitator uptime is very high, it is reasonable to swap out Weakness Exploit for Agitator. Many of our current sets can field maximum levels of Weakness Exploit and Agitator, so we don’t really have to choose between them. |
| 2 | Latent Power 1 - 5 | Latent Power represents another source of affinity, but it isn’t easy to control when it is active. However, the amount of affinity that Latent Power provides, even taking into account the downtime, is enough to justify splashing it into builds when possible. |
| 3 | Burst 2 - 5 | Similarly to Sunbreak, Burst is a frontloaded skill. Most of the skill’s value comes from the first level (8raw/6ele), and subsequent levels only add about 2 - 3 raw and ele each, and that’s before uptime calculation. |
| 3 | Flayer 1 | Flayer 1 does add essentially a mini Blast status effect to your weapon, which deals 140 damage every proc (and becomes increasingly difficult to proc each time). The damage from Flayer is basically a 1% boost (as per BK’s math). Flayer 1 is not as valuable per-point compared to the above options (e.g. Agitator, Latent Power), but if you have a spare level 3 slot, Flayer 1 can still be a decent pick up. |
| 3 | Adrenaline Rush 1 | Take this over Agitator or Burst 2-5 if you find that you need to use backhops semi-often instead of Perfect Guards. Adrenaline Rush 1 has more value than the other levels. |
| 4 | Coalescence 1 | This skill has poor uptime. It’s basically a third of a level of Critical Element, which already does close to nothing. You will generally only see this in sets because the armor has it. If you are using Gore set bonus, curing frenzy procs coalescence and allows it to be a useful elemental buff. |
| 5 | Counterstrike | This skill can be really good if you get hit once every minute. Otherwise, we would not recommend using this. It does NOT trigger off Perfect Guards or Guards. |
| 5 | Convert Element | Even post-TU4 buff, Convert Element isn’t a great skill. It does too little to justify building for a raw-focused weapon. |
| 5 | Elemental Absorption | Elemental Absorption is the little brother of Convert Element. If the big brother sucks, the little brother probably also sucks. |

Fig. 2.1A - Armor Skill “Priority”

#### Armor/Group Set Skill Priority

| Priority | Skill | Notes |
| --- | --- | --- |
| 1 | Lord’s Soul / Guts (Tenacity) | The only good group set skill. Even if you compare it to other armor set skills, Lord’s Soul brings both damage and comfort. Lord’s Soul pieces are generally good as well. This should go into almost every build if possible. |
| 2 | Gore Magala’s Tyranny / Black Eclipse | Gore Magala’s set bonus returns from Sunbreak. A 25% affinity bonus (wtih Antivirus 3) with a good uptime is extremely strong, and only held back by the fact that Gore Magala armor pieces are generally poor. Level 1 is generally the go-to. Level 2 gives a raw bonus that is overshadowed by how many other skills you have to lose due to the poor efficiency of the Gore Magala armor pieces. |
| 2 | Ebony Odogaron’s Power / Burst Boost | Burst Boost grants an unconditional 8 raw at level 1. The Ebony Odogaron pieces can be transcended and are pretty good pieces at that stage. |
| 2 | Gogmapocalypse / Mutual Hostility | Gogmazios’ set bonus works like an elemental version of Agitator. The level 2 version grants enough element to compete with Gore Magala and Ebony Odogaron’s set bonuses. The level 4 version is also competitive, and grants a HP shield that can make runs more comfy. |
| 2 | Rathalos’ Flare / Scorcher | Scorcher adds a true damage explosion every few seconds. Although it performs slightly better on fire-weak targets, most of the damage is fixed damage and hence it also performs well against fire-resistant enemies.Due to the nature of the skill, it scales inversely with player skill, but even really good players can get value out of Scorcher. |
| 3 | Fulgur Anjanath’s Will / Second Wind | SnS doesn’t really have issues keeping up Maximum Might, as our attacks don’t consume stamina and we have movement options that don’t consume stamina either. Our Perfect Guards do consume stamina, but they don’t significantly decrease our Maximum Might uptime. Hence, Second Wind is generally not a great set bonus for us (We know it’s shown on a Team Darkside video, but it’s really the player being good rather than the skill being good). |
| 3 | Jin Dahaad’s Revolt / Binding Counter | Binding Counter has been recently buffed in TU4, but only works in matchups where Power Clashes and Ice/Web bindings occur (many matchups do not give you Power Clash opportunities). It does give a fairly sizable raw bonus, but you only realistically get 2 procs a hunt, which means the uptime isn’t that great.However, it does come free or nearly free with Lord’s Soul because AT Jin Dahaad pieces are good and contribute to Lord’s Soul as well. |
| 3 | Rey Dau’s Voltage / Thunderous Roar | This skill isn’t essential for Latent Power. It only converts Latent Power’s uptime from 40-44% to 50%, which isn’t a big bonus. We take it if it’s free, which happens a fair bit because AT Rey Dau pieces also give Lord’s Soul. Otherwise, we’re not going to lose sleep using Latent Power without Thunderous Roar. |
| 4 | Doshaguma’s Might | Unlike Binding Counter, Doshaguma pieces do not contribute to Lord’s Soul. We only take this if it’s given for free. |
| 4 | Leviathan’s Fury / Azure Bolt | Lagiacrus pieces were only meta because they were efficient pieces. Azure Bolt is a bad set effect due to its poor uptime and negligible damage, resulting in a measly +5% average affinity. With better skills and sets now, Lagiacrus has mostly exited the meta. |
| 4 | Omega Resonance / Resonance | A conditional skill that does not activate in solo play (without Support Hunters). Even when it can activate, the uptime is not amazing. A forgettable set effect. |
| 5 | Everything Else | We’re not going to write another 10 rows on why Blangonga’s Spirit or Arkveld’s Hunger is NOT “underrated”. Protein Fiend viable btw. |

Fig. 2.1B - Armor/Group Set Skill “Priority”

#### Weapon Skill Priority

| Priority | Skill | Notes |
| --- | --- | --- |
| 1 | Crit Boost 3 | Critical Boost is still really strong even when divided into 5 parts now. It handily outperforms everything else point-by-point, even at lower affinities (50% for example). Our builds average around 70 - 90% affinity. For example, Critical Boost 3 outperforms Offensive Guard 3 + Element Attack 1. |
| 1 | Sharpness Management | Capcom forgot about SnS when handing out innate sharpness reduction. Unlike IG and DB, we have no innate sharpness mitigation, but we still hit very often. Hence, we need some sort of plan for sharpness management. Sharpness management is important, because sharpening during combat is basically a direct drop in your damage output (even if done opportunistically), and not sharpening is also a direct drop in your damage output.A detailed sharpness management discussion can be found [here](#232-sharpness-management).We will typically recommend Master’s Touch as it has better yield than Razor Sharp with good affinity, but Razor Sharp is also acceptable. The bonus skill that comes with Razor Sharp decorations grants negligible (+ &lt;1%) damage so you don’t have to sweat it. |
| 1 ? | Mind’s Eye | Good into any monster who has poor hitzones (raw hitzone below 45). Gogmazios Phase 1 and 2 head and wingarms have 40 HZV as an example. +30% bonus damage is very strong when it is applicable. |
| 2 | Offensive Guard 3 | 15% raw for Perfect Guarding is very strong. It’s still “weaker” than CB and sharpness management, but should be the next skill in line |
| 2 | Critical Boost 4 - 5 | Critical Boost is so strong for us that even the last 2 points of Critical Boost will still be better than the alternatives below at 3 points or 4 points (combined). |
| 3 | Attack Boost 1 - 3 | Got nerfed from World and Rise. We don’t really have the space to use AB 4 - 5 yet. |
| 3 | Critical Eye | Got nerfed from World and Rise. Sets generally have enough affinity between all the other crit boosting skills, such that Crit Eye point-by-point doesn’t help too much over the above skills. |
| 3 | Elemental Attack 1 - 3 | Elemental Attack is pretty good in Wilds. We’re not exactly an elemental weapon (we’re heavily raw-skewed despite being fast-hitting), but the values on Elemental Attack are good enough for it to be ranked here. |
| 4 | Critical Element 1 - 3 | People originally thought that Critical Element was glitched and did nothing. The reality is that Critical Element hasn’t changed since Sunbreak, and has always been that bad. We only started to slot it in in Sunbreak because we had the slots to use it.Do not use this in Wilds either over the other skills above, Critical Element does close to nothing for you. |
| 5 | Poison Duration Up, Foray, Crit Status, Poison Attack | While status damage is non-negligible, it is also a very small fraction of your damage (typically around 5% on average).Status thresholds increase exponentially with every proc you do. Crit Status at level 3 for SnS is a 20% increase to status contingent on your affinity. Everyone already thinks Slugger is a horrible skill, you can think of Poison Attack and Critical Status similarly. Poison Duration Up is not Chameleos Blessing from Sunbreak. It now only extends the duration by 20% rather than 100%. We have many other skills that do more.Foray was bad in Sunbreak when we had Chameleos Blessing as the uptime was poor. This skill’s uptime can be better if you bring two Status weapons (e.g. Paralysis & Poison) and swap them around, but it’s still not great. |
| 6 | Charge Master, Airborne | No. |

Fig. 2.1C - Weapon Skill Priority

### 2.2 Gear Requirements

Endgame sets can be built at HR100.

### 2.3 Other Considerations

#### 2.3.1 Uptime Assumptions

A very important caveat about uptime assumptions is that different people have different uptimes for different skills. This depends on the player’s skill level and the monster matchup. The best way to get uptimes that are relevant to you, would be to measure the uptime yourself. This can be done via video analysis (which is tedious), or via mods.

The uptimes we cite here are based on generally good gameplay (e.g. huge focus on hitting weakspots, not getting hit too often, and using good combos). Speedrunners may have better uptimes, and new players may have worse. Because as set builders, we have to make assumptions and generalisations about skill level and monster matchups, these numbers are really just averages, and you may find that your own uptime for a particular monster differs significantly. Hence, if you want the actual uptime, measure it yourself.

Uptime assumptions:

- Black Eclipse: 67 - 70%

- Assumed 70% uptime for good play.
- Original value is derived from Sunbreak, but in Wilds, Antivirus reduces the threshold to overcome the Frenzy Virus by 30%, and weapon motion values have been increased across the board when compared to Sunbreak.
- Please see [here](#241-frenzy-black-eclipse) for more detailed discussion on how this skill now works.

- Coalescence: 37.5%

- Because we assume you get one cure on average every 80s, and Coalescence lasts for 30s, the uptime is 37.5%.

- Maximum Might: 80 - 90% on normal sets, practically 100% on Second Wind sets.

- Accounts for PG stamina depletion as well as rolls, backsteps, etc.
- Note that Maximum Might now has a “grace period” where you have to spend 2s below maximum stamina before it deactivates.

- Burst:

- First hit bonus: 100% (practically always on)
- 5th hit bonus: 70% (analysed from the uptime mod back in Sunbreak)
- Because the way this skill activates and upgrades mid combat has not changed from Sunbreak, we don’t expect this value to change for Wilds.

- Agitator and Mutual Hostility: 70%

- Unlike Sunbreak, monsters don’t have a forced cooldown period making this skill viable once again.

- Latent Power: 50%

- This is based on uptime analysis using mods.

- Offensive Guard: 30 - 40%

- Based on video analysis of speedruns and casual runs in Wilds.
- In particularly good matchups, the uptime may increase to 50%. This however does not make the skill better than Critical Boost or Master’s Touch.

- Binding Counter: 25%

- Assuming 2 procs (Power Clash works like a status; it gets exponentially harder to trigger every time you proc it) of 90s in a 10 - 15 minute run.

- Powerhouse: 50%

- Assuming 2 procs (Power Clash works like a status; it gets exponentially harder to trigger every time you proc it) of 180s in a 10 - 15 minute run.

- Guts (Tenacity): 100%

- We assume that the attack bonus from Guts (Tenacity) is always on. If it ever goes off because you take enough damage to cart, the skill would save you more than enough time to be worth the 5% attack loss (since it takes time to get back to the monster from camp).

- Azure Bolt: 30%

- Because of how the skill works, there is a very limited range of uptime values that Azure Bolt can have.

- Resonance: 25% for either Attack or Affinity buff

- Since only one of the two buffs can be active at once, and it’s not guaranteed that the buff will be active since you have to fulfil the conditions. The uptime can vary significantly based on how other players behave, and this is not something that we’re itching to get more data on.

#### 2.3.2 Sharpness Management

SnS has no innate sharpness mitigation beyond using Shield attacks, and spends around 120 - 150 sharpness in 3 - 4 minutes, which is around the time a monster will change area.

Hence, we need some sort of plan for sharpness management. Sharpness management is important, because sharpening during combat is basically a direct drop in your damage output (even if done opportunistically), and not sharpening is also a direct drop in your damage output.

We will typically recommend Master’s Touch as it has better yield than Razor Sharp with good affinity, but Razor Sharp is also acceptable. The bonus skill that comes with Razor Sharp decorations grants negligible (+ &lt;1%) damage so you don’t have to sweat it.

For more details on sharpness management options, see [here](#81-detailed-sharpness-management-discussion).

#### 2.3.3 Food Skills

First Slot: Meat as a base for food grants +2 Raw.
Second Slot:

- Caprice Meal (Hi) (Airy Egg) gives +15 Raw in random intervals during its Duration, which last for 10 seconds each.

- Tumbler Meal (Mud and Turbid Shrimp) grant additional Iframes on dodges
- Moxie Meal (Specialty/Slid Garlic) can save you from a one shot attack when above the hp threshold.

Third Slot depends on Set and Location.

There is no stand-out meat, so eating whatever is available or cooked by villagers, or even just Meat, is good enough.

#### 2.3.4 Cats

The current consensus is to give it a Paralysis Weapon. Para is the preferred status over Sleep, as it doesn’t interfere with Agitator and we don’t have any big wake-up hits.

### 2.4 Skill Discussion

#### 2.4.1 Frenzy (Black Eclipse)

Frenzy cures itself after you deal enough MV-equivalent damage, but this threshold increases over the course of the hunt based on how many times you’ve already cured Frenzy.

My rough estimates are 450/550/650/750/850 (cap) MV.

This mechanic also existed in Monster Hunter Rise, but a couple of things to note:

- Our MVs in Wilds are slightly higher than in Sunbreak (15 - 20% higher)
- Antivirus 3 reduces the MV threshold to cure by 30%

The uptime from Sunbreak was 30s pre-cure, 60s post-cure on average across a hunt.

Because in Wilds we now have Antivirus and increased MVs, we can calculate a new theoretical uptime:

- $30\,\mathrm{s} \times 0.7 \times 0.85 = 17\,\mathrm{s}$
- 17s down and 60s up is about 78% uptime.

For the uptime, we will use a slightly more conservative (and nicer to work with) estimate of 70%.

#### 2.4.2 Whiteflame Torrent and Scorcher

Read this first: [This is how Flayer doesn't work : MonsterHunterMeta](https://www.reddit.com/r/MonsterHunterMeta/comments/1jc0098/this_is_how_flayer_doesnt_work/)

Whiteflame Torrent, Scorcher and Flayer both work very similarly in terms of what attacks they can proc on.

Flayer/Whiteflame Torrent/Scorcher does not currently work with:

- Leaping Slash
- Perfect Rush hits
- Focus Strike extra hits and the main stab itself, as well as all followups
- Power Clash stabs
- Charged Chop hits (except the first upward hit)
- Spinning Reaper
- Jumping and Scaling Slash
- Mounting attacks
- Counter Slash
- Corrupted Mantle extra hits
- Shield Bash combo
- Falling Bash (Plunging Thrust still works)

Whiteflame Torrent/Scorcher works as follows:

- The game assigns a random number of “checks” at the start, between 1 and 3.
- Attacking a monster removes a check and starts an internal cooldown of ~2.5s (used to be 3s pre-TU4) on removing further checks.
- Once all checks are removed, Whiteflame Torrent or Scorcher activates.
- The game generates a new “random number” for checks

This check system simulates a 33% chance to activate.

Scorcher alters the damage of Whiteflame Torrent.

At base, Scorcher activates similarly to Whiteflame Torrent.

- Scorcher 1 w/ no Whiteflame Torrent

- 20 flat + 60% of fire HZV

- Scorcher 2 w/ no Whiteflame Torrent

- 40 flat + 120% of fire HZV

- Scorcher 0 + Whiteflame:

- 50 flat

- Scorcher 1 + Whiteflame:

- 60 flat + 70% of fire HZV

- Scorcher 2 + Whiteflame:

- 80 flat + 140% of fire HZV

Because SnS can hit fast, we can typically remove checks every 3 - 4s when we’re doing our sustained damage rotations.

We can assume the average time to remove a check is 3.5s for good play, taking into account monster movement and natural downtimes.

Hence:

- Time taken to clear 1 check: 3.5s
- Time taken to clear 2 checks: 7s
- Time taken to clear 3 checks: 10.5s

For Whiteflame:

- We deal about 50 more damage every 7 seconds. This increases DPS by 7.14

For Scorcher:

- Level 1:

  - Average ele value is 14 (round to 15). We deal $20\,\text{fixed} + 0.6(15) = 29$ on average every 7 seconds.
  - This increases DPS by 4.14

- Level 2:

  - Average ele value is 14 (round to 15). We deal $40\,\text{fixed} + 1.2(15) = 58$ on average every 7 seconds. This increases DPS by 8.29.

For Whiteflame + Scorcher

- Level 1:

  - $60\,\text{fixed} + 0.7(15) = 70.5$ on average every 7 seconds.
  - This increases DPS by 10.1

- Level 2:

  - $80\,\text{fixed} + 1.4(15) = 101$ on average every 7 seconds. This increases DPS by 14.4.

The nice thing about the internal cooldown of Whiteflame/Scorcher is that it doesn’t matter what you do in those 2.5 seconds or so. You could be not attacking and Whiteflame will still operate as per usual. Hence, the actual DPS contribution of Whiteflame is going to be similar regardless of your actual damage output, unless you’re doing something wrong (aka not hitting the monster once every 3 seconds for the majority of the fight).

Let’s take an endgame hunt like Arch Tempered Rey Dau, Arch Tempered Nu Udra, etc. The typical HP of these bad boys is around 45k (it varies quite a bit). Let’s say you can clear one of these in 10 minutes (which is a pretty good result).

The DPS to clear around 45k HP in 10 minutes is about $45000 / 600 = 75\,\mathrm{DPS}$.

If we assume that Whiteflame/Scorcher remains similar regardless of your actual damage output (barring extreme cases), then:

- Whiteflame: +9.52% DPS
- Scorcher 1: +5.52% DPS
- Scorcher 2: +11.1% DPS
- Whiteflame + Scorcher 1: +13.5% DPS
- Whiteflame + Scorcher 2: +19.2% DPS

As shown, even for players doing well, Whiteflame Torrent and Scorcher are pretty powerful.

However, the exciting part is that Whiteflame Torrent/Scorcher becomes more powerful the less damage you deal, because across a range of DPS, it will contribute similarly.

Of course, the caveats of these calculations would be:

- You hit the monster once every 3 seconds. If you play well, this is quite doable. If you get hit infrequently, it doesn’t affect the math too much. If you get hit a lot and need to heal a lot, it does start to affect Whiteflame/Scorcher uptime, but generally you’ll still benefit from this skill.
- You use certain types of rotations. Generally, because SnS uses a lot of attacks that proc Whiteflame/Scorcher and does many of those attacks across a span of time, it does not have a lot of issues getting 1 check done every 3 - 4 seconds generally. However, if you’re a Perfect Rush enjoyer, you may find that your Whiteflame Torrent/Scorcher damage is lacking.

#### 2.4.3 Flayer

Read this first: [This is how Flayer doesn't work : MonsterHunterMeta](https://www.reddit.com/r/MonsterHunterMeta/comments/1jc0098/this_is_how_flayer_doesnt_work/)

Whiteflame Torrent, Scorcher and Flayer both work very similarly in terms of what attacks they can proc on.

Flayer/Whiteflame Torrent/Scorcher does not currently work with:

- Leaping Slash
- Perfect Rush hits
- Focus Strike extra hits and the main stab itself, as well as all followups
- Power Clash stabs
- Charged Chop hits (except the first upward hit)
- Spinning Reaper
- Jumping and Scaling Slash
- Mounting attacks
- Counter Slash
- Corrupted Mantle extra hits
- Shield Bash combo
- Falling Bash (Plunging Thrust still works)

Flayer has two effects:

- Makes wounds easier to generate (the higher the level, the stronger this effect)
- Adds a small mini-Blast status to the weapon. After inflicting enough Flayer status, a true-damage explosion occurs (best value at level 1).

We’re not particularly interested in making wounds easier to generate. We are however interested in how much damage the Flayer status contributes to the average hunt.

Now, status math is rather complicated, involving recursive calculation to be able to properly estimate the contribution of status to an average hunt. Please see [this excellent paper](https://drive.google.com/file/d/1LpVq7bl4yk6l7YnoSRu790MOPBmD2Lha/edit) that describes how to calculate status contribution given weapon EFR.

Flayer status math is a bit different from conventional status math.

Flayer status buildup is calculated as $\text{raw} \ast 1.25 \ast \mathrm{MV}/100 \ast \text{raw HZV} / 100 \ast \text{critical strike multiplier}\allowbreak\ \text{(if critical hit)}$.

Notably, this ignores:

- Sharpness bonus
- Element damage

Flayer status can only be inflicted to parts that can be broken. This behaviour can be tested against the metal back of the training dummy.

To save you guys the trouble and brain power, BK has created a Flayer status calculator in his math sheet, taking into account the various Flayer buildups and tolerances across monsters.

The conclusions for Flayer 1:

- Flayer 1 represents an approximate 1% post-calculation damage multiplier.
- Flayer 1 is lower value than any point of Agitator/Latent Power or the first point of Burst.

#### 2.4.4 Convert Element

Convert Element triggers when you get hit by enough elemental attacks (varies from matchup to matchup). Notably, Guard and Perfect Guard still count as getting hit for Convert Element to proc.

Once it procs, for 2 minutes, you gain the following effects:

- If your weapon is Dragon element, gain +8/12/18 Dragon element (post-bloat removal)
- If your weapon is elemental (i.e. not raw/status), deal 150/200/280 flat damage + 60%/80%/100% of Dragon eHZV every so often.

After the 2 minute effect, it goes on cooldown for 1.5 minutes.

The first part of the effect is not very significant, especially considering that the SnS is a raw-centred weapon (most of our damage comes from raw damage [85 - 90%], even for pre-nerf Corrupted Mantle loops where the elemental damage only topped out at 15 - 20% of our damage).

The second part of the effect is the notable part of the skill.

It is a status, meaning that it gets exponentially harder to proc the explosion the more times you have already triggered the explosion.

The average proc damage done to the average dragon hitzone is 156 damage (I combed through every dragon eHZV on kiranico/robomeche so that you don’t have to).

The status buildup per hit is calculated in a similar manner to Flayer: $\text{raw} \ast \mathrm{MV}/100 \ast \text{raw HZV} / 100 \ast \text{critical strike multiplier}\allowbreak\ \text{(if critical hit)} \ast \text{level multiplier}\allowbreak\ \text{(1.1 / 1.15 / 1.2)}$

Notably, this ignores:

- Sharpness bonus
- Element damage

Generally, through in-game testing, Convert Element isn’t very strong. It takes many procs (often unrealistic amounts) of Convert Element to beat out conventional sets. Based on paper calculations, the average number of Convert Element procs you can expect on a monster, taking into account the uptime (2 minutes up, 1.5 minutes down and some time required to activate it) is about 1 - 2. The skill overall has lower value than Flayer, and Flayer isn’t exactly a great skill.

#### 2.4.5 Elemental Absorption

Elemental Absorption triggers when you get hit by enough elemental attacks (varies from matchup to matchup?). Notably, Guard and Perfect Guard still count as getting hit for Convert Element to proc.

Once it procs, for 2 minutes, you gain the following effects:

- Level 1: +4 element and +4 resistance to element taken for activation
- Level 2: +5 element and +6 resistance to element taken for activation
- Level 3: +6 element and +8 resistance to element taken for activation

After the 2 minute effect, it goes on cooldown for 1 minute (TU4).

The effect is not very significant, especially considering that the SnS is a raw-centred weapon (most of our damage comes from raw damage [85 - 90%], even for pre-nerf Corrupted Mantle loops where the elemental damage only topped out at 15 - 20% of our damage).

#### 2.4.6 Bladescale Honing, Adrenaline Rush and Razor’s Edge

Bladescale Honing is a new skill introduced in TU2. It is present on Seregios weapons.

It shares the same activation requirement as Adrenaline Rush (it activates on a successful roll/backhop through an attack, but not on Sliding Swipe).

Once activated, it provides 6 units of what we call “Seregios sharpness”.

- This sharpness is a slightly better version of purple sharpness, with 1.4x raw multiplier (as opposed to 1.39x for purple) and 1.25x elemental multiplier (although for Seregios weapons, they don’t have element).

- This multiplier applies regardless of the weapon’s underlying current sharpness (e.g. if you’re at green and gain Seregios sharpness, you still get the same 1.4x raw multiplier).

- These 6 units of sharpness cannot be extended via Razor Sharp or Master’s Touch.
- Attacks which burn less or 0 sharpness (e.g. shield attacks, Plunging Thrust, Charged Chop follow-up hits) will continue to burn the same amount of sharpness, so you could theoretically extend these 6 units of sharpness across more than 6 hits.

Unfortunately, for SnS, 6 units of sharpness is too little for practical use, considering how fast we burn through sharpness in general. The gain from 1.32x (white) to 1.4x is about 6% increase in damage, meaning that when you have Seregios sharpness, the Seregios weapon goes from 220 base raw to effectively 233 base raw.

That’s not competitive, especially when we take into account the weapon’s poor white sharpness count and lack of base element.

Razor’s Edge is the Seregios set skill.

- Level 1: extends Adrenaline Rush duration from 30s to 45s, and extends Adrenaline Rush by another 15s if triggered while active (normally, unlike other skills, Adrenaline Rush does not refresh itself if procced while it is active)
- Level 2: adds a 5% display raw buff while Adrenaline Rush is active

This skill is not strong enough to justify using Seregios armor, which has poor slots and skills.

The predominant SnS playstyle currently also does not have many chances to activate Adrenaline Rush, because Perfect Guards and Sliding Swipes are preferred over Rolls and Backhops to maintain Maximum Might.

#### 2.4.7 Latent Power and Thunderous Roar

Latent Power activates after one of the following conditions is fulfilled:

- Taking 130 HP damage (can be across multiple instances)
- Being in combat for 120 seconds

Progress towards one condition does not affect progress towards the other (i.e. taking damage does not reduce the time you need to be in combat to activate the skill).

Generally, the minimum uptime is 50%:

- 120 seconds of being in combat without taking 130 HP damage, then 120 seconds of uptime.

Thunderous Roar extends the duration of the skill:

- Level 1: Extends the duration to 150 seconds (uptime is hence improved to 55%)
- Level 2: Extends the duration to 210 seconds (uptime is hence improved to 63%)

Generally, Thunderous Roar’s impact on Latent Power uptime is low.

The effect of Latent Power is to grant a +10/20/30/40/50% affinity buff and decrease stamina usage by 30/30/50/50/50%.

Because SnS doesn’t have hyperarmor on its moves, it does not have a natural way to proc Latent Power quickly via damage unlike other weapons (e.g. Switchaxe can use its Full Release Slash to hyperarmor through damage, which allows it to proc Latent Power much faster).

However, Latent Power still represents a decent way to gain affinity after the main armor skills (e.g. WEX, Agitator) have been added to a set.

Naturally, if you do get hit often, Latent Power’s uptime will be much better.

#### 2.4.8 Convert Thunder Resistance and Azure Bolt

Convert Thunder Resistance is the Lagiacrus SnS weapon skill. It grants bonus display thunder element to the weapon equal to 40% of your armor’s Thunder Resistance.

Azure Bolt is a skill that works very similarly to Flayer/Whiteflame Torrent/Scorcher. It has an internal cooldown (likely 2.5s, similar to Flayer/Whiteflame Torrent/Scorcher), and only applies on certain attacks.

You need to accumulate about 100MV damage and the hit after the 100MV triggers the explosive damage (ignore hitzones and your raw).

Once you accumulate enough MV damage, the skill procs:

- Level 1:

- Explodes for 30 flat + 70% of Thunder eHZV
- Starts an affinity bonus of 15% affinity for 20 seconds
- After the affinity bonus ends, goes on cooldown for 30 seconds.

- Level 2:

- Explodes for 60 flat + 200% of Thunder EHZV
- Starts an affinity bonus of 15% affinity for 30 seconds
- After the affinity bonus ends, goes on cooldown for 30 seconds

If we want to calculate a theoretical uptime for Azure Bolt, it’s not too difficult.

This is as the uptime of Azure Bolt is mostly fixed within a certain range and the time taken to activate it doesn’t change the uptime of Azure Bolt too much.

We assume from Frenzy activation (600MV in 30 seconds, can be done faster) that you clock about 120MV in 6 seconds, or 20MV/s.

We know that there is an internal cooldown so if you take 6 procs to activate Azure Bolt that pulls up activation uptime to 20s. Based on some testing, Azure Bolt typically activates much faster, so let’s say 20s is an edge case.

If you’re fast and lucky (maybe you land some hard hitting attacks and proc it within say 2 procs), then you could potentially proc it in 6s or so.

So, to calculate uptime for the two edge case above:

- For the unlucky edge case: $20\,\text{s up}\,/\,(30\,\text{down} + 20\,\text{up} + 20\,\text{activate}) = 28\%\,\text{uptime}$
- For the lucky edge case: $20\,\text{s up}\,/\,(30\,\text{down} + 20\,\text{up} + 6\,\text{activate}) = 35\%\,\text{uptime}$

Generally if we say it takes about 10s to activate, then it’s about 30 - 33%.

Hence, you can see that the uptime generally ranges from 28 - 35%, even taking into account large differences in activation time.

This range is negligible in practice.

For calculations, I think it’s quite safe to assume 30% uptime.

That’s about 4.5% effective affinity for the 2pc set. In contrast, Gore 2pc gives $25\% \ast 0.7 = 17.5\%$ effective affinity for the 2pc. We can see that the effective affinity bonus for Azure Bolt is actually quite small.

As for the damage contribution of the explosion, it’s about 45 flat damage per 60s or so. That’s $45/60 = 0.75\,\mathrm{DPS}$ bonus.

Compared to Whiteflame, which can contribute upwards of 10+ bonus DPS, Azure Bolt’s DPS bonus is mostly negligible.

In calculations, we add about a 1% bonus damage multiplier to account for Azure Bolt’s impact on DPS, because the typical good player will hit around 60 DPS (based on experience with DPS tracker mods in game).

## 3. Meta Build Guide

### 3.1 Weapons

The current meta revolves around the Gogmazios Artian Sword and Shield - Kyrie Verd.

All other SnS weapons are straight out worse than the Kyrie Verd, with a few exceptions.

SnS goes element. Status/Raw SnS is dead.

#### 3.1.1 How to Train Your Dragon Gogmazios Weapon

![Sword and Shield How to Train Your Dragon Gogmazios Weapon](/wilds/sword_and_shield/images/endgame-how-to-train-your-dragon-gogmazios-weapon-1.webp)

Fig 3.1.1a Just like artian, This thing gogs everyone else

1. Craft an Artian SnS (Verdoloto) using a Blade, Tube and Disc.

1. All 3 must be of the **same element** and have **Attack Infusion**

1. Upgrade the Artian SnS (Verdoloto) into a Gogma Artian SnS (Kyrie Verd)

1. Choose the **Element Focus**
2. Note that Attack Focus is very close to Element Focus (&lt;0.05% damage loss) but has 10% lower affinity, which affects Master’s Touch and damage consistency. However, Attack Focus does have a higher ceiling and could potentially perform better than Element Focus if armor sets get enough Affinity in the future. But for now, Element Focus is slightly better.

1. Reinforce the Gogma Artian SnS (Kyrie Verd). You’re looking for one of the following:

1. **4 Attack 1 Sharp** (optimal)
2. **3 Attack 1 Affinity 1 Sharp** (alternative optimal - generally can be &lt;0.5% weaker or &lt;0.5% stronger than the above option depending on the affinity of the set)
3. **3 Attack 2 Sharp** (loses 2.5% damage compared to above but has more sharpness)

1. Reinforce the Gogma Artian SnS (Kyrie Verd)’s lines until you hit maximum reinforcement for as many lines as possible

1. The rule is that you can only have 2 EX reinforcements of the same type. E.g. for a 4 Raw 1 Sharp reinforcement, the best upgrade result you can get is **2 Attack EX // 2 Attack III // 1 Sharpness EX**. However, for a 3 Attack 1 Affinity 1 Sharp reinforcement, the best upgrade result you can get is 2 Attack EX // 1 Attack III // 1 Affinity EX // 1 Sharpness EX.

1. Reset the Armor Set Skill and the Group Set Skill

1. The best Group Set Skill is **Lord’s Soul**
2. The best Armor Set Skill is **Gore Magala’s Tyranny** (for both non-Scorcher and Scorcher builds) or **Rathalos’ Flare** (only for Scorcher builds)
3. **Ebony Odogaron’s Power** is also acceptable, but the build will be slightly weaker (&lt;1%) than if you had Gore Magala’s Tyranny.

![Sword and Shield How to Train Your Dragon Gogmazios Weapon 2](/wilds/sword_and_shield/images/endgame-how-to-train-your-dragon-gogmazios-weapon-2.webp)

Fig 3.1.1A - The suns of Wyveria have shone upon perfection only once (definitely not modded)

#### 3.1.2 Weapon Decorations

The current recommendation for weapon decorations is:

- Critical Boost 3
- Offensive Guard 3 + Element Attack (for element) // Handicraft 1 (for raw/status)
- Master’s Touch OR Razor Sharp + Element Attack (for element) // Handicraft 1 (for raw/status)

#### 3.1.3 Non-Artian Craftable Weapons

I would highly encourage you to just craft an Artian weapon and reinforce it, because an almost no-reinforcement Artian weapon (with 1 sharpness reinforcement) will still beat out all the options listed here.

The purpose of this section is to provide recommendations in case you are still grinding out the Artian parts and you want to know what’s the next best alternative.

The current recommendation for craftable weapon decorations is:

- Master’s Touch OR Razor Sharp + Handicraft 1
- Critical Boost 3
- (if slots available) Offensive Guard 3 + Element Attack // Handicraft 1

The current recommendation for each element is:

- Fire: Melting Point (Guardian Rathalos)
- Water: Sandsea Katduva (Balahara)

- Kurenawi Ougi (Mizutsune) if you don’t guard often enough to use OFG3 well

- Thunder: High Lagia Sword (Lagicrus)

- Ice: Precipice Mateptro (Jin Dahaad)
- Dragon: Blazing Mikal (Zoh Shia)

For Zoh Shia, the two decorations recommended are:

- Master’s Touch
- Critical Boost 3 (you get slightly more damage with Critical Boost 3 than Offensive Guard 3)

For Lagiacrus, the two decorations recommended are:

- Master’s Touch
- Critical Boost 3

The current raw recommendations are: NONE

- Blast: Ajara-Subinda
- Poison: Queen Rapier
- Paralysis: Lala Acanthopelm

Between the two, Ajara-Subinda slightly edges out Queen Rapier on Tempered Arkveld. You should consider if the monster is poison-weak or blast-weak if you’re bringing it to other matchups.

We don’t recommend crafting these anymore as 9-star monsters have increasingly high status tolerance and you lose significant damage from using status over elemental weapons. (like 5-10%)

### 3.2 Armor Sets

![Sword and Shield Armor Sets](/wilds/sword_and_shield/images/endgame-armor-sets-1.webp)

Fig 3.2A - Nadia (Sororal) armor is basically Gore magala but the slots shuffled around a bit
ok maybe the helm is better but like ONLY the helm in actual set use.

The TU4 meta is reminiscent of a simplified version of the Sunbreak meta, with many combinations of weapon skills and armor skills that had to be evaluated.

And The TU4.5 AT Arkveld Although his set bonus didn’t ever going to shine anyways his armor is good and efficient for budget builds so we had to re-evaluate these sets anyways.

Close to 40 different armor set combinations had to be evaluated:

- Gore 4pc + Lord’s Soul/Burst Boost/Mutual Hostility/Scorcher/Protein Fiend
- Gogmazios 4pc + Lord’s Soul/Burst Boost/Black Eclipse/Scorcher/Protein Fiend
- Odogaron 4pc + Lord’s Soul/Mutual Hostility/Black Eclipse/Scorcher/Protein Fiend
- Rathalos 4pc + Lord’s Soul
- Xu Wu 4pc + Lord’s Soul
- Gore 2pc + Combinations of Lord’s Soul/Burst Boost/Mutual Hostility/Scorcher/Protein Fiend
- Gogmazios 2pc + Combinations of Lord’s Soul/Burst Boost/Black Eclipse/Scorcher/Protein Fiend
- Odogaron 2pc + Combinations of Lord’s Soul/Mutual Hostility/Black Eclipse/Scorcher/Protein Fiend
- Lagiacrus 2pc
- Whiteflame Torrent + Scorcher

The following sets are ordered from strongest to weakest or conditional.

The Effective Raw and DPS isn’t 100% accurate due to differences in real hunt and player skill may vary this value.

We do NOT assume Might Seed, Demon Powder, Mega/Demon Drug or specific food skills due to how annoying they are to farm.

We DO however assume the Power Charm, obtained by doing the Double Ajarakan Arena quest (“As Gatekeeper”) from Rex’s Questline in Suja.

#### 3.2.1 Kyrie Verd - Scorcher 2 Jin 2 Gore 2 Lord Soul Build

![Sword and Shield Kyrie Verd - Scorcher 2 Jin 2 Gore 2 Lord Soul Build](/wilds/sword_and_shield/images/endgame-kyrie-verd-scorcher-2-jin-2-gore-2-lord-soul-build-1.webp)

<div class="source-indent">

**Armor: Sororal α / Dahaad γ / G. Rathalos β+ / Dahaad γ / Rathalos β+**

</div>

**Charm: Weakness exploit 3 or** **[God Charm](#33-charms)** **(God Charm is better). IF you use God Charm, replace 2 Latent Power with 2 Wex. If you still don’t have lvl5 Wex, replace Flayer with Wex.**

<div class="source-indent">

**Weapon: Kyrie Verd (Gogmazios Artian)**

</div>

- **Elemental**
- **3x Attack Infusion**
- **Element Focus**
- **2x Attack Boost EX // 2x Attack Boost III // Sharpness Boost EX**
- **Gore Magala’s Tyranny // Lord’s Soul**

**Decorations:**

- **Critical Boost 3**
- **Offensive Guard 3 // Element Attack 1**
- **Master’s Touch**

<div class="source-indent">

**If you happen to have a godcharm here is the skill list instead**

</div>

- **Crit Boost 4, Master’s Touch, Offensive guard //** **element atk** **1, Critical eye 3**
- **Crit Boost 3, Master’s Touch, Offensive guard //** **element atk** **1, Attack Boost 4**

<div class="source-indent">

**These two mathematically have the same DPS but the critical eye one is slightly better due to more affinity to upkeep Master’s touch**

</div>

**[Build Link](https://mhwilds.wiki-db.com/sim/#skills=Maximum%20Might%20Lv3%2CWeakness%20Exploit%20Lv5%2CAgitator%20Lv5%2CBurst%20Lv1%2CScorcher%20I%2CBlack%20Eclipse%20I%2CGuts%20(Tenacity)%2CAntivirus%20Lv3%2CBinding%20Counter%20I%2CFlayer%20Lv1%2COffensive%20Guard%20Lv3%2CWater%20Attack%20Lv1%2CMaster's%20Touch%20Lv1%2CLatent%20Power%20Lv2%2CCritical%20Boost%20Lv3&s=1&e=1&v=10&g=13&w=LV3-3-3%20Slot%20Weapon&ws=&d=0&rf=-100&rw=-100&rt=-100&ri=-100&rd=-100&l=200&wgs=Lord's%20Soul&wss=Gore%20Magala's%20Tyranny)** **Effective Raw: 538.37 DPS: 225.15**

**[Build Link 2.0](https://mhwilds.wiki-db.com/sim/#skills=Maximum%20Might%20Lv3%2CWeakness%20Exploit%20Lv5%2CAgitator%20Lv5%2CBurst%20Lv1%2CScorcher%20I%2CBlack%20Eclipse%20I%2CGuts%20(Tenacity)%2CAntivirus%20Lv3%2CBinding%20Counter%20I%2COffensive%20Guard%20Lv3%2CWater%20Attack%20Lv1%2CMaster's%20Touch%20Lv1%2CEarplugs%20Lv2%2CCritical%20Eye%20Lv3%2CCritical%20Boost%20Lv4&s=1&e=1&v=10&g=13&w=LV3-3-3%20Slot%20Weapon&ws=&d=0&rf=-100&rw=-100&rt=-100&ri=-100&rd=-100&l=200&wgs=Lord's%20Soul&wss=Gore%20Magala's%20Tyranny)** **&lt;- Same build but with Earplugs 2 instead (Require you to plug in Godcharm first)**

**IF you use God Charm replace all Latent power with Wex, if you still don’t have lvl5 Wex remove Flayer.**

Using Soraral Earrings over the previous Gore B legs lets us effectively trade 1 Flinch Free for 2 Evade Window. The Gore set bonus along with Antivirus provides a great source of affinity. Get Soraral armor by doing Nadia's side quest chain. Lord’s Soul on the weapon helps complete the group bonus with 2 AT armor pieces, which opens up the space to fit another 2p set bonus (Scorcher). Jin Dahadd Revolt I gives a huge 90s +25 raw buff after a Power Clash or Webbed/Frostblight status. Treat this as a nice to have set bonus because it procs in a limited number of fights.

Scorcher has become a strong set bonus after its buffs in TU4 (increased damage and higher proc frequency). The ability to Transcend Rathalos/G. Rathalos armor allows us to fit the Scorcher set bonus using efficient pieces. Scorcher deals damage every few seconds as you continue to damage the monsters. For more information on how the skill works, read [here](#242-whiteflame-torrent-and-scorcher).

Scorcher’s damage output scales inversely with player skill. The build math was calculated using the performance of a hunter who can kill AT Nu Udra or Uth Duna in &lt;10 minutes (75 DPS or higher on a DPS meter), so:

- Scorcher will perform about the same as a non-Scorcher build if you’re clocking 100+ DPS (e.g. killing AT Nu Udra in 8 minutes or less)
- To work off the above example, if you’re not killing AT Nu Udra that fast, Scorcher builds start to pull ahead slowly.

Scorcher works regardless of elemental matchup. Most of the damage is fixed damage with a small portion of fire damage. The performance is still strong against monsters resistant to fire.

#### 3.2.2 Kyrie Verd - Odo 2 Jin 2 Gore 2 Lord Soul Build

![Sword and Shield Kyrie Verd - Odo 2 Jin 2 Gore 2 Lord Soul Build](/wilds/sword_and_shield/images/endgame-kyrie-verd-odo-2-jin-2-gore-2-lord-soul-build-1.webp)

<div class="source-indent">

**Armor: G. Ebony β+ / Dahaad γ / G. Ebony β+ / Dahaad γ / Gore β**

**Charm: Weakness Exploit 3 (This set can’t run god charm)**

**Weapon: Kyrie Verd (Gogmazios Artian)**

</div>

- **Elemental**
- **3x Attack Infusion**
- **Element Focus**
- **2x Attack Boost EX // 2x Attack Boost III // Sharpness Boost EX**
- **Gore Magala’s Tyranny // Lord’s Soul**

**Decorations:**

- **Critical Boost 3**
- **Offensive Guard 3 // Element Attack 1**
- **Master’s Touch**

**[Build Link](https://mhwilds.wiki-db.com/sim/#skills=Maximum%20Might%20Lv3%2CWeakness%20Exploit%20Lv5%2CBlack%20Eclipse%20I%2CAntivirus%20Lv3%2CBurst%20Boost%20I%2CGuts%20(Tenacity)%2CAgitator%20Lv5%2CBurst%20Lv1%2CBinding%20Counter%20I&s=1&e=1&v=10&g=13&w=&ws=&d=0&rf=-100&rw=-100&rt=-100&ri=-100&rd=-100&l=200&wgs=Lord's%20Soul&wss=Gore%20Magala's%20Tyranny)** **Effective Raw: 540.08 DPS: 219.79**

This build replaces the Scorcher set bonus with Burst Boost. Burst Boost I is a straightforward set bonus providing +8 raw when Burst is active. SnS can basically keep Burst active all the time due to high hit uptime.

Generally, for a player dealing 75 DPS (able to kill ATs in &lt;10 minutes), this build will perform 3.6% worse than the Scorcher build above. Hence:

- For players who are able to exceed this DPS threshold (i.e. can kill AT Nu Udra or Uth Duna much faster than in 10 minutes), the difference between this build and the Scorcher build shrinks to nearly nothing, at which point whichever build wins out from run-to-run is more dependent on run RNG and player skill/execution variance between runs.
- For players who are not able to exceed this DPS threshold (i.e. takes longer than 10 minutes to kill AT Nu Udra or Uth Duna), the difference between this build and the Scorcher build widens, such that the Scorcher build will start to noticeably perform better.

#### 3.2.3 Kyrie Verd - The Off-Roll but 1% Better than Poverty Transition Builds

These are a collection of builds where you roll an (alternate skill)/Lord’s Soul weapon.

There is technically a better (&lt;1% improvement) combination of armor but we prefer to keep it simple to upgrade with demi-god charm or you getting lucky with your weapon rolls.

And thanks to AnneBotan for helping out with this iteration of the many more links down below.

##### 3.2.3A All the worth-it Notable rolls

**ANY SET THAT DOESN’T HAVE GORE BONUS IN THEM SHOULD REPLACE 1 Atk III with 1 Affinity EX IN Reinforcement.**

- Rathalos/Lord Soul: The best of the Non-Gore bunch, on par with the Gore/Lord Soul meta one at low player skill. falling off when you are better, [Link to betterhelp sponso](https://mhwilds.wiki-db.com/sim/#skills=Maximum%20Might%20Lv3%2CWeakness%20Exploit%20Lv5%2CAgitator%20Lv5%2CScorcher%20II%2CBurst%20Lv1%2CLatent%20Power%20Lv4%2CGuts%20%28Tenacity%29%2CBinding%20Counter%20I&s=1&e=1&v=10&g=13&w=&ws=&d=0&rf=-100&rw=-100&rt=-100&ri=-100&rd=-100&l=200&wgs=Lord%27s%20Soul&wss=Rathalos%27s%20Flare)r of this guide (Joke)
- Ebony/Lord Soul: Not the best but it come with Gore tho… if you have them [you can use them](https://mhwilds.wiki-db.com/sim/#skills=Weakness%20Exploit%20Lv5%2CBurst%20Lv1%2CAgitator%20Lv5%2CBlack%20Eclipse%20I%2CBurst%20Boost%20I%2CMaximum%20Might%20Lv3%2CAntivirus%20Lv3%2CGuts%20(Tenacity)%2COffensive%20Guard%20Lv3%2CFire%20Attack%20Lv1%2CMaster's%20Touch%20Lv1%2CCritical%20Boost%20Lv3&s=1&e=1&v=10&g=13&w=LV3-3-3%20Slot%20Weapon&ws=&d=0&rf=-100&rw=-100&rt=-100&ri=-100&rd=-100&l=200&wgs=Lord's%20Soul&wss=Ebony%20Odogaron's%20Power)
- Gogmazios/Any: One of the easiest to build too [here’s how](https://mhwilds.wiki-db.com/sim/#skills=Weakness%20Exploit%20Lv5%2CMaximum%20Might%20Lv3%2CGuts%20(Tenacity)%2COffensive%20Guard%20Lv3%2CMaster's%20Touch%20Lv1%2CAgitator%20Lv5%2CMutual%20Hostility%20I%2CBurst%20Lv1%2CScorcher%20I%2CAdrenaline%20Rush%20Lv2%2CLatent%20Power%20Lv1%2CFlayer%20Lv2%2CCritical%20Boost%20Lv3%2CThunder%20Attack%20Lv1&s=1&e=1&v=10&g=13&w=LV3-3-3%20Slot%20Weapon&ws=&d=0&rf=-100&rw=-100&rt=-100&ri=-100&rd=-100&l=200&wss=Gogmapocalypse)
- Any/Lord Soul: It’s updated, just that we have way too many options now [so to avoid the picture bloat.](https://mhwilds.wiki-db.com/sim/#skills=Weakness%20Exploit%20Lv5%2CMaximum%20Might%20Lv3%2CGuts%20(Tenacity)%2COffensive%20Guard%20Lv3%2CMaster's%20Touch%20Lv1%2CAgitator%20Lv5%2CBurst%20Lv1%2CScorcher%20I%2CMutual%20Hostility%20I%2CCritical%20Boost%20Lv3%2CIce%20Attack%20Lv1%2CLatent%20Power%20Lv1&s=1&e=1&v=10&g=13&w=LV3-3-3%20Slot%20Weapon&ws=&d=0&rf=-100&rw=-100&rt=-100&ri=-100&rd=-100&l=200&wgs=Lord's%20Soul)
- Xu Wu/Lord Soul: One of the builds in the alternative, but effective to rival the meta if played correctly: [5.4 Protein fiend](#59-protein-fiend-godcharm)

##### 3.2.3B With Gore/Any

![Sword and Shield B With Gore/Any](/wilds/sword_and_shield/images/endgame-with-gore-any-1.webp)

<div class="source-indent">

**Armor: Sororal α / Dahaad γ / Arkveld γ / Dahaad γ / Dahaad γ**

**Charm: Latent Power 3 or** **[God Charm (God Charm is better)](#33-charms)**

**Weapon: Kyrie Verd (Gogmazios Artian)**

</div>

- **Elemental**
- **3x Attack Infusion**
- **Element Focus**
- **2x Attack Boost EX // 2x Attack Boost III // Sharpness Boost EX**
- **Gore Magala Tyranny // Any**

**Decorations:**

- **Critical Boost 3**
- **Offensive Guard 3 // Element Attack 1**
- **Master’s Touch**

<div class="source-indent">

**If you happen to have a godcharm here is the skill list instead**

</div>

- **Crit Boost 4, Master’s Touch, Offensive guard //** **element atk** **1, Critical eye 3**
- **Crit Boost 3, Master’s Touch, Offensive guard //** **element atk** **1, Attack Boost 4**

<div class="source-indent">

**These two mathematically have the same DPS but the critical eye one is slightly better due to more affinity to upkeep Master’s touch**

</div>

**[Build Link](https://mhwilds.wiki-db.com/sim/#skills=Weakness%20Exploit%20Lv5%2CMaximum%20Might%20Lv3%2CGuts%20(Tenacity)%2COffensive%20Guard%20Lv3%2CMaster's%20Touch%20Lv1%2CAgitator%20Lv5%2CBurst%20Lv1%2CBlack%20Eclipse%20I%2CAntivirus%20Lv3%2CFlayer%20Lv2%2CBinding%20Counter%20I%2CCritical%20Boost%20Lv3%2CIce%20Attack%20Lv1%2CLatent%20Power%20Lv3&s=1&e=1&v=10&g=13&w=LV3-3-3%20Slot%20Weapon&ws=&d=0&rf=-100&rw=-100&rt=-100&ri=-100&rd=-100&l=200&wss=Gore%20Magala's%20Tyranny)**

This is the cheapest 1% way to get gore magala in your set now. Before in TU4 it wasn’t possible without many compromises. We have come quite a long way from absolutely no Gore in 1% to some gore now.

<div class="source-indent">

Sororal armor is unlocked from doing Nadia’s sidequest chain where you have to kill 5 frenzied monsters. Then you do a Solo (No multiplayer) 9⭐-5 Tempered Gore Magala that is 2-Player scaled (100k hp) because Nadia is with you. Have fun with getting the armor. It is very fashionable and a very solid alternative sidegrade to Gore in many situations. (Also for future reference your support hunter will always scale up the monster HP as if you are doing multiplayer regardless and they do around 30-50 DPS, Nadia is around 60DPS)

</div>

This build works best with a godcharm with Wex. If you have a godcharm with Burst use Ark Y helm and Sororal Legs.

#### 3.2.4 Kyrie Verd - Poverty Build (no Weapon Skill)

![Sword and Shield Kyrie Verd - Poverty Build (no Weapon Skill)](/wilds/sword_and_shield/images/endgame-kyrie-verd-poverty-build-no-weapon-skill-1.webp)

<div class="source-indent">

**Armor: G. Rathalos β+ / Dahaad γ / G. Rathalos β+ / Dahaad γ / Arkveld γ**

**Charm: Weakness exploit 3 or** **[God Charm](#33-charms)**

**Weapon: Kyrie Verd (Gogmazios Artian)**

</div>

- **Elemental**
- **3x Attack Infusion**
- **Element Focus**
- **2x Attack Boost EX // 2x Attack Boost III // Sharpness Boost EX**
- **No Armor Set Skill // Group Set Skill**

**Decorations:**

- **Critical Boost 3**
- **Offensive Guard 3 // Element Attack 1**
- **Master’s Touch**

<div class="source-indent">

**If you happen to have a godcharm here is the skill list instead**

</div>

- **Crit Boost 4, Master’s Touch, Offensive guard //** **element atk** **1, Critical eye 3**
- **Crit Boost 3, Master’s Touch, Offensive guard //** **element atk** **1, Attack Boost 4**

<div class="source-indent">

**These two mathematically have the same DPS but the critical eye one is slightly better due to more affinity to upkeep Master’s touch**

</div>

**[Build Link](https://mhwilds.wiki-db.com/sim/#skills=Weakness%20Exploit%20Lv5%2CMaximum%20Might%20Lv3%2CAgitator%20Lv5%2CBurst%20Lv1%2CGuts%20(Tenacity)%2COffensive%20Guard%20Lv3%2CWater%20Attack%20Lv1%2CCritical%20Boost%20Lv3%2CMaster's%20Touch%20Lv1%2CScorcher%20I%2CBinding%20Counter%20I%2CLatent%20Power%20Lv3%2CFlayer%20Lv2&s=1&e=1&v=10&g=13&w=LV3-3-3%20Slot%20Weapon&ws=&d=0&rf=-100&rw=-100&rt=-100&ri=-100&rd=-100&l=200)** **Effective Raw: 521.97 DPS: 223.36**

This is an interim build if you’re not lucky enough to roll Gore Magala’s Tyranny // Lord’s Soul. Compared to the above Scorcher build, this build is missing 2% damage.

<div class="source-indent">

This build demonstrates that you can still achieve competitive damage even without rolling Gore Magala’s Tyranny and Lord’s Soul together. And somehow even better with AT Ark armor!

The god rolls possible for Gogmazios Artian weapons are nice to think about, but for the most part, one good roll on either the Armor Set Skill or Group Set Skill will suffice, and you should only try to roll for both if you really want an endgame grind goal.

</div>

#### 3.2.5 Kyrie Verd - Poverty Build PRO MAX (no comfy allowed)

![Kyrie Verd Poverty Build PRO MAX with Weakness Exploit 3](/wilds/sword_and_shield/images/endgame-kyrie-verd-poverty-pro-max.png)

<div class="source-indent">

**Armor: Sororal / Dahaad γ / Sororal / Dahaad γ / Dahaad γ**

**Charm: Weakness exploit 3 (You can’t have godcharm with this)**

**Weapon: Kyrie Verd (Gogmazios Artian)**

</div>

- **Elemental**
- **3x Attack Infusion**
- **Element Focus**
- **2x Attack Boost EX // 2x Attack Boost III // Sharpness Boost EX**
- **No Armor Set Skill // Group Set Skill**

**Decorations:**

- **Critical Boost 3**
- **Offensive Guard 3 // Element Attack 1**
- **Master’s Touch**

[Build Link](<https://mhwilds.wiki-db.com/sim/#skills=Antivirus%20Lv3%2CWeakness%20Exploit%20Lv5%2CMaximum%20Might%20Lv3%2CBurst%20Lv1%2CCritical%20Boost%20Lv3%2CThunder%20Attack%20Lv1%2CMaster's%20Touch%20Lv1%2COffensive%20Guard%20Lv3%2CBlack%20Eclipse%20II&s=1&e=1&v=10&g=13&w=LV3-3-3%20Slot%20Weapon&ws=&d=0&rf=-100&rw=-100&rt=-100&ri=-100&rd=-100&l=200>) · [Original set](https://docs.google.com/document/d/1AUrozQQ77v71PAN-HkXdCjHSzC4QM0zFlDmT6RhEZSM/edit?tab=t.v9khlcyeftgz#heading=h.thvfhuzbizth)

Sorry for not working on this build for so long. It has been withheld from publishing it for a long while now due to me just forgetting about it ever…since TU4.5 launched….. - PokerDew

<div class="source-indent">

This build is great for having gore magala 2P in the build at any means possible, objectively the best poverty version, but least comfortable, the DPS difference of this build and the Poverty above is negligible, they are practically the same DPS, just the usual argument of less overall affinity to feed Master’s Touch tradeoff for some 1 slots or none at all for better sharpness economy.

</div>

### 3.3 Charms

Charm info sheets via Wiggler group

[[MHWilds] Amulet Tables](https://docs.google.com/spreadsheets/d/1fpkamu1VzEpX8dZqecygW1GflKyvdY2975Y0d9SUt04/htmlview?usp=sharing#gid=0) [is this charm Possible Whylds edition](https://docs.google.com/spreadsheets/d/1QboeJMr66QGL9EZZ5fAmtP8boLVdBzXHk5JbjTJGghE/edit?usp=sharing) &lt;- Make a copy

The important thing to know about gacha charms is that the vast majority of them are not worth running over even your basic Wex3 or Agi3 charms at this point:

- Current skill budget on HR armor is low, meaning that taking away armor skill points and exchanging them for weapon skill points turns out to be a bad trade.
- You’ll need a god charm (literally perfect) to beat out current WEX3/Agi3 charms. Even then, the overall gain is minimal, about 1% over the existing standard. If you don’t roll a god charm, you’re losing damage over the existing in-game craftable charms.
- The odds of rolling perfect are absolutely abysmal (1/192,000).

The god charms are the below or equivalent:

- [Master’s Touch / Weakness Exploit 1 OR Burst 1 OR Agitator 1] with at least 1 weapon deco slot
- [Attack Boost 3 / Weakness Exploit 1 OR Burst 1 OR Agitator 1] with at least 1 weapon deco slot
- [Critical Eye 3 / Weakness Exploit 1 OR Burst 1 OR Agitator 1] with at least 1 weapon deco slot
- [Offensive Guard 3 / Weakness Exploit 1 OR Burst 1 OR Agitator 1] with at least 1 weapon deco slot

The Offensive Guard charm is slightly worse than the other three.

Our conclusion: Don’t sweat over the charm grind, the improvements are noticeable at this moment but only mostly for comfort or minor DPS boost. It's easier to get now than before thanks to the 10⭐quest, but you still don’t have to over-sweat on it.

## 4. Meta Matchup Chart

Simply match the element of your weapon with the monster.

![Sword and Shield Meta Matchup Chart](/wilds/sword_and_shield/images/endgame-meta-matchup-chart-1.webp)

Fig 4.0.A - Elemental Matchup Chart

Note: AT Arkveld Hitzones are bonkers especially when he's in guardian mode, status is throwing, use dragon.

## 5. Alternative Builds

Mfw most of these is now made by Fox our newest collaborator, per usual these builds are specialized in its own way - PokerDew

### 5.1 The After Gog, Gog (Anti Gog Phase 3)

![Sword and Shield The After Gog, Gog (Anti Gog Phase 3)](/wilds/sword_and_shield/images/endgame-the-after-gog-gog-anti-gog-phase-3-1.webp)

<div class="source-indent">

**Armor: Sororal A / Gogmazios A / Dahaad Y / Gogmazios A / Arkvulcan Y**

**Charm: Weakness exploit 3 (Preferably, Critical Element 3 - Burst 1/Weakness Exploit 1 godcharm)**

**Weapon: Kyrie Verd (Gogmazios Artian)**

</div>

- **Dragon**
- **3x Attack Infusion**
- **Element Focus**
- **2x Element Boost EX // 2x Element Boost II // Sharpness Boost EX**
- **Gore Magala’s Tyranny // Lord’s Soul**

**Decorations:**

- **Critical Boost 3**
- **Dragon Attack 3 // Handicraft 1**
- **Charge Master 3 // Handicraft 1**

**[Build Link](https://mhwilds.wiki-db.com/sim/?hl=en#skills=Weakness%20Exploit%20Lv5%2CBurst%20Lv4%2CAntivirus%20Lv3%2CCharge%20Master%20Lv3%2CCoalescence%20Lv3%2CCritical%20Boost%20Lv3%2CCritical%20Element%20Lv3%2CDragon%20Attack%20Lv3%2CHandicraft%20Lv3%2CMaximum%20Might%20Lv3%2CGuts%20(Tenacity)%2CAdrenaline%20Rush%20Lv2%2CFlayer%20Lv2%2CBlight%20Resistance%20Lv2%2CSpeed%20Eating%20Lv2%2CAquatic%2FOilsilt%20Mobility%20Lv1%2CBlack%20Eclipse%20I%2CMutual%20Hostility%20I&s=1&e=1&v=10&g=13&w=LV3-3-3%20Slot%20Weapon&ws=&d=0&rf=-100&rw=-100&rt=-100&ri=-100&rd=-100&l=200&wgs=Lord's%20Soul&wss=Gore%20Magala's%20Tyranny)** **Effective Raw:** **423.8** **DPS:262.42 (Gaseous wingarm) // 378.85 (Red Nova Wingarm)**

Welcome to the start of Fox’s anti monster emporium. This is the single moment where Charge Master gets a moment to shine, the entire focus behind this build is taking advantage of Phase 3 Gog’s ridiculous elemental hitzone values. 55 Dragon when in gaseous form, 65 when in red nova. Build plays just like usual, use lateral and chop positioning to spam ECC as much as possible for big dps spikes. Gog is predictable enough and has so many openings that this is an easy thing to accomplish.

<div class="source-indent">

Your Nova opening will look like the following in order to squeeze out as much dps as possible in the small opening

**Lateral Combo &gt; ECC &gt; Rising Slash &gt; Lateral Combo &gt; ECC &gt; Rising Slash &gt; Lateral Combo &gt; Reaper &gt; ECC**

For Phase 1, you can either use the Gorecher meta set with a fire sns, which will be slightly better. Or this same build but with the following Gogma Artian and weapon decos.

**Weapon: Kyrie Verd (Gogmazios Artian)**

</div>

- **Fire**
- **3x Attack Infusion**
- **Element Focus**
- **2x AttackBoost EX // 2x Element Boost II // Sharpness Boost EX**
- **Gore Magala’s Tyranny // Lord’s Soul**

**Decorations:**

- **Critical Boost 3**
- **Critical Eye 3**
- **Razer Sharp 3 // Handicraft 1**

<div class="source-indent">

Isn’t it funny how you need to kill lots of Gog to grind Gog faster lmao. and not like any interim build will give you any better performance than your meta or poverty build by the way ONLY THIS BUILD is better than the rest for Gogma and only on 3rd phase hitzones -PokerDew

</div>

### 5.2 We got Bad Blood (Anti AT Nu Udra)

![Sword and Shield We got Bad Blood (Anti AT Nu Udra)](/wilds/sword_and_shield/images/endgame-we-got-bad-blood-anti-at-nu-udra-1.webp)

<div class="source-indent">

**Armor: Udra B / Udra Y / Udra Y / Udra Y / Sororal A**

**Charm: Weakness Exploit 3 or God Charm (Highly Preferred)**

**Weapon: Kyrie Verd (Gogmazios Artian)**

</div>

- **Water**
- **3x Attack Infusion**
- **Element Focus**
- **2x Attack Boost EX // 2x Attack Boost III // Sharpness Boost EX**
- **Gore Magala’s Tyranny**

**Decorations:**

- **Offensive Guard 3 // Water Attack 1**
- **Critical Boost 3**
- **Critical Eye 3 (Master’s Touch if not using God Charm)**

**[Build Link](https://mhwilds.wiki-db.com/sim/?hl=en#skills=Resentment%20Lv5%2CWeakness%20Exploit%20Lv5%2CCritical%20Boost%20Lv4%2CCounterstrike%20Lv3%2CCritical%20Eye%20Lv3%2COffensive%20Guard%20Lv3%2CMaximum%20Might%20Lv3%2CAntivirus%20Lv3%2CBurst%20Lv2%2CAmbush%20Lv1%2CStamina%20Surge%20Lv1%2CPartbreaker%20Lv1%2CMaster's%20Touch%20Lv1%2CWater%20Attack%20Lv1%2CBad%20Blood%20II%2CGuts%20(Tenacity)%2CBlack%20Eclipse%20I&s=1&e=1&v=10&g=13&w=LV3-3-3%20Slot%20Weapon&ws=&d=0&rf=-100&rw=-100&rt=-100&ri=-100&rd=-100&l=200&wss=Gore%20Magala's%20Tyranny)** **Effective Raw:** **565.78** **DPS: 249.93**

<div class="source-indent">

This is probably simultaneously the situationally strongest SNS build in the game, while being the most annoying to use in any capacity. For this build there are two lines of thought, you can either use a cold drink and not take the oilwell heat DOT, this gives you ~80% Resentment and Bad blood uptime using his fire aura DOT to proc it. Or you can run without one to bump that uptime to ~95-100%, note that either way you will be constantly taking damage throughout the fight so I wouldn't use this build unless you're very confident in your ability to both not get hit, and weave max pots into your attacks.

Bad Blood is where quite a bit of a dps increase is, doing 85% of a hitzones value as damage every 2 seconds while resentment is active. - Fox

</div>

### 5.3 Phat Fish Near You (Anti Uth Duna)

![Sword and Shield Phat Fish Near You (Anti Uth Duna)](/wilds/sword_and_shield/images/endgame-phat-fish-near-you-anti-uth-duna-1.webp)

<div class="source-indent">

**Armor: Arkvulcan Y / Sororal A / Gogmazios A / Dahaad Y / Gogmazios A**

**Charm: Weakness Exploit 3 or** **[God Charm](#33-charms)** **(Highly Preferred)**

**Weapon: Kyrie Verd (Gogmazios Artian)**

</div>

- **Thunder**
- **3x Attack Infusion**
- **Element Focus**
- **2x Attack Boost EX // 2x Elemental Boost EX // Sharpness Boost EX**
- **Gore Magala’s Tyranny // Lord’s Soul**

**Decorations:**

- **Offensive Guard 3 // Handicraft 1**
- **Thunder Attack 3 // Handicraft 1**
- **Critical Eye 3 (Master’s Touch if not using God Charm)**

**[Build Link](https://mhwilds.wiki-db.com/sim/?hl=en#skills=Weakness%20Exploit%20Lv5%2CAgitator%20Lv5%2CCritical%20Boost%20Lv4%2CMaximum%20Might%20Lv3%2CThunder%20Attack%20Lv3%2COffensive%20Guard%20Lv3%2CAntivirus%20Lv3%2CCoalescence%20Lv2%2CBurst%20Lv1%2CMaster's%20Touch%20Lv1%2CGuts%20(Tenacity)%2CBlack%20Eclipse%20I%2CMutual%20Hostility%20I&s=1&e=1&v=10&g=13&w=LV3-3-3%20Slot%20Weapon&ws=&d=0&rf=-100&rw=-100&rt=-100&ri=-100&rd=-100&l=200&wgs=Lord's%20Soul&wss=Gore%20Magala's%20Tyranny)** **Effective Raw:** **487.37** **DPS: 228.41 (Forelegs) 162.12 (Forelegs veiled)**

Simple in practice, chop dodge the flops when Duna is veiled into ECC using the thunder element to make him lose the veil. Then use PG to proc OFG from there on while focusing on those juicy front legs. Build exists due to Uth Duna having a 0.4x (60% negation) of all raw damage when active. So drop that veil quickly so you can hit those better targets. -Fox

![Sword and Shield Phat Fish Near You (Anti Uth Duna) 2](/wilds/sword_and_shield/images/endgame-phat-fish-near-you-anti-uth-duna-2.webp)

<div class="source-indent">

I will never forget this peak ever again 🥀🥀🥀. 2nd aerial slam hitboxes, which you can’t offset btw lmao. hyperarmor it while eating a lot of HP is the only way to do so (or idk be smart and use flash pods) [(Video Link)](https://streamable.com/d5qrso) or even smarter and just backhop it 4head. -PokerDew

</div>

### 5.4 PLAYING PLD IN MHWILDS???? - Anti Omega Planetes (Enmity Grabber)

![Sword and Shield PLAYING PLD IN MHWILDS???? - Anti Omega Planetes (Enmity Grabber)](/wilds/sword_and_shield/images/endgame-playing-pld-in-mhwilds-anti-omega-planetes-enmity-grabber-1.webp)

<div class="source-indent">

**Armor: Dahaad Y / Dahaad Y / Gogmazios A / Sororal A / Gogmazios A**

**Charm: Burst 3 or Razer Sharp/Agi** **[God Charm](#33-charms)** **(Highly Preferred)**

**Weapon: Kyrie Verd (Gogmazios Artian)**

</div>

- **Thunder**
- **3x Attack Infusion**
- **Element Focus**
- **2x Attack Boost EX // 2x Elemental Boost EX // Sharpness Boost EX**
- **Gore Magala’s Tyranny // Lord’s Soul**

**Decorations:**

- **Offensive Guard 3 // Handicraft 1**
- **Thunder Attack 3 // Guard Up 1**
- **Critical Boost 3 (Razer Sharp // Handicraft if not using God Charm)**

**[Build Link](https://mhwilds.wiki-db.com/sim/?hl=en#skills=Agitator%20Lv5%2CBurst%20Lv5%2CCritical%20Boost%20Lv4%2CMaximum%20Might%20Lv3%2CThunder%20Attack%20Lv3%2COffensive%20Guard%20Lv3%2CGuard%20Up%20Lv1%2CCoalescence%20Lv3%2CAntivirus%20Lv3%2CGuts%20(Tenacity)%2CMutual%20Hostility%20I%2CBlack%20Eclipse%20I%2CRazor%20Sharp%20Lv3%2CPeak%20Performance%20Lv2&s=1&e=1&v=10&g=13&w=LV3-3-3%20Slot%20Weapon&ws=&d=0&rf=-100&rw=-100&rt=-100&ri=-100&rd=-100&l=200&wgs=Lord's%20Soul&wss=Gore%20Magala's%20Tyranny)** **Effective Raw: 484.81 DPS: 178.41 (Head)**

Omega has a really weird head hitzone being a 45 Sharp/ 25 Thunder split. This results in perhaps the weirdest dps skew in the game in terms of point efficiency. Attack plan is simple, hit head, PG the lasers using that Guard Up 1 to proc OFG. If you’re going to be attacking back legs instead of enmity grabbing, then use Gorecher with a Thunder Gog weapon instead.

<div class="source-indent">

Don’t worry about the Razor Sharp, as long as you sharpen in between each area transition and in the bubble right after the Nercylla clone you shouldn’t drop out of white. - Fox

</div>

![Sword and Shield PLAYING PLD IN MHWILDS???? - Anti Omega Planetes (Enmity Grabber) 2](/wilds/sword_and_shield/images/endgame-playing-pld-in-mhwilds-anti-omega-planetes-enmity-grabber-2.webp)

Wait, I don't recall fighting Omega like this. Who's doing this?????

### 5.5 Eclipse Passed (Anti Gore Magala)

![Sword and Shield Eclipse Passed (Anti Gore Magala)](/wilds/sword_and_shield/images/endgame-eclipse-passed-anti-gore-magala-1.webp)

<div class="source-indent">

**Armor: G. Rathalos B+ / Dahaad Y / G. Rathalos B+ / Dahaad Y / Rathalos B+**

**Charm: Weakness Exploit 3 or** **[God Charm](#33-charms)** **(Highly Preferred)**

**Weapon: Kyrie Verd (Gogmazios Artian)**

</div>

- **Fire**
- **3x Attack Infusion**
- **Element Focus**
- **2x Attack Boost EX // 2x Attack Boost III // Sharpness Boost EX**
- **Rathalos’s Flare // Lord’s Soul**

**Decorations:**

- **Offensive Guard 3 // Fire Attack 1**
- **Critical Boost 3**
- **Critical Eye 3 (Master’s Touch if not using God Charm)**

**[Build Link](https://mhwilds.wiki-db.com/sim/?hl=en#skills=Agitator%20Lv5%2CBurst%20Lv5%2CCritical%20Boost%20Lv4%2CMaximum%20Might%20Lv3%2CThunder%20Attack%20Lv3%2COffensive%20Guard%20Lv3%2CGuard%20Up%20Lv1%2CCoalescence%20Lv3%2CAntivirus%20Lv3%2CGuts%20(Tenacity)%2CMutual%20Hostility%20I%2CBlack%20Eclipse%20I%2CRazor%20Sharp%20Lv3%2CPeak%20Performance%20Lv2&s=1&e=1&v=10&g=13&w=LV3-3-3%20Slot%20Weapon&ws=&d=0&rf=-100&rw=-100&rt=-100&ri=-100&rd=-100&l=200&wgs=Lord's%20Soul&wss=Gore%20Magala's%20Tyranny)** **Effective Raw:** **533.27** **DPS: 227.23**

The principle behind this is it’s just Gorecher, but you’re dropping the Gore set bonus because you will already proc frenzy while fighting Gore himself. The dps boost isn't insignificant, if you struggle to stay on his head feel free to drop Critical eye (or Critical Boost if not using God Charm) for Mind’s Eye, though I’d say say skill issue there personally as staying on Gore’s head is both better, and more satisfying. -Fox

### 5.6 The Ever-Rejuvenating, Zoh Shia

![Sword and Shield The Ever-Rejuvenating, Zoh Shia](/wilds/sword_and_shield/images/endgame-the-ever-rejuvenating-zoh-shia-1.webp)

<div class="source-indent">

**Armor: Zoh Shia β / Zoh Shia β / Dahaad γ / Gore β / Dahaad γ**

**Charm: Weakness exploit 3 (Can’t use godcharm)**

**Weapon: Kyrie Verd (Gogmazios Artian)**

</div>

- **Elemental**
- **3x Attack Infusion**
- **Element Focus**
- **2x Attack Boost EX // 2x Attack Boost III // Sharpness Boost EX**
- **Gore Magala’s Tyranny // Lord’s Soul**

**Decorations:**

- **Critical Boost 3**
- **Offensive Guard 3 // Element Attack 1**
- **Master’s Touch**

**[Build Link](https://mhwilds.wiki-db.com/sim/showpb/ChFOdW1pbm91cyBDcm93biDOshISTnVtaW5vdXMgU2hyb3VkIM6yGhVEYWhhYWQgU2hhcmRicmFjZXMgzrMiDEdvcmUgQ29pbCDOsSoWRGFoYWFkIFNoYXJkZ3JlYXZlcyDOszIUQ2hhbGxlbmdlciBDaGFybSBJSUlCE0xWMy0zLTMgU2xvdCBXZWFwb26CARkKFUdvcmUgTWFnYWxhJ3MgVHlyYW5ueRABggEPCgtMb3JkJ3MgU291bBABShMKD0NoYWluIEpld2VsIFszXRABShoKFkNyaXRpY2FsIEpld2VsIElJSSBbM10QAUoaChZHdWFyZGlhbiBKZXdlbCBJSUkgWzNdEAFKFQoRTWFzdGVyeSBKZXdlbCBbM10QAUoUChBNaWdodHkgSmV3ZWwgWzJdEANKEgoOU2FuZSBKZXdlbCBbMV0QAkoYChRUZW5kZXJpemVyIEpld2VsIFszXRAC?hl=en)** **Effective Raw: 507.95 DPS: 201.2**

<div class="source-indent">

At this point PokerDew made up new names for a cooler looking Zoh Shia 2 set. It’s the same set with like, Tiny touch of 1 slot improvement towards recovery speed so the effects of Zoh Shia will activate sooner.

You may think the DPS is tad bit low but rest assured these numbers as per above in the meta set stated it can fluctuate a lot in a real game, In real hunts most casual can get around 50-70 DPS and for more skilled player 100+ DPS so don’t sweat over it too much.

The cooler name is actually a reference to a certain mermaid in the Cray universe lol - PokerDew

</div>

### 5.7 The Pinnacle of Wide-Range Build feat.DPS [God Charm]

DO NOT STAND AND HEAL, ONLY DO SO WHEN IN THREAT. THIS BUILD CAN DISH OUT SERIOUS DAMAGE.

ALSO THERE'S A NORMAL NO GODCHARM NO GORE/SOUL VERSION IN THE FOOTNOTES REEEEEEEEE

![Sword and Shield The Pinnacle of Wide-Range Build feat.DPS [God Charm]](/wilds/sword_and_shield/images/endgame-the-pinnacle-of-wide-range-build-feat-dps-god-charm-1.webp)

<div class="source-indent">

**Armor: Arkveld γ / Dahaad γ / G. Arkveld β / Dahaad γ / Gore magala β**

**Charm: Master’s Touch 1 Wide Range 4 or Wide Range 2-4 with relevant 1 slots and skills (Or Friendship V charm by dropping Shockproof or 1 Antivirus)**

</div>

**Decos: Burst x1, Maximum Might x3, Weakness Exploit x3, Wide-Range x1, Free Meal x3, Antivirus x2, Speed eating x2**

<div class="source-indent">

**Weapons: Kyrie Verd (Gogmazios Artian)**

</div>

- **Elemental**
- **3x Attack Infusion**
- **Element Focus**
- **2x Attack Boost EX // 2x Attack Boost III // Sharpness Boost EX**
- **Gore Magala’s Tyranny // Lord’s Soul**

**Decorations:**

- **Offensive Guard 3 // Element Attack 1**
- **Critical Boost 4**
- **Critical Eye 3**

**[Build Link](https://mhwilds.wiki-db.com/sim/#skills=Maximum%20Might%20Lv3%2CWeakness%20Exploit%20Lv5%2CAgitator%20Lv5%2CBurst%20Lv1%2CGuts%20%28Tenacity%29%2CCritical%20Boost%20Lv3%2COffensive%20Guard%20Lv3%2CMaster%27s%20Touch%20Lv1%2CWide-Range%20Lv5%2CFree%20Meal%20Lv3%2CBlack%20Eclipse%20I%2CSpeed%20Eating%20Lv2%2CShock%20Absorber%20Lv1%2CAntivirus%20Lv3%2CBinding%20Counter%20I&s=1&e=1&v=10&g=13&w=LV3-3-3%20Slot%20Weapon&ws=&d=0&rf=-100&rw=-100&rt=-100&ri=-100&rd=-100&l=200&wgs=Lord%27s%20Soul&wss=Gore%20Magala%27s%20Tyranny)** **Effective Raw: 522.72 DPS: 206.88**

<div class="source-indent">

If you don’t have a good charm. Use Friendship V Charm and drop Shockproof or 1 level of Antivirus. Don’t go lower than 2 Antivirus.

</div>

Also courtesy of Dave, [Here](https://mhwilds.wiki-db.com/sim/?hl=en#skills=Weakness%20Exploit%20Lv5%2CMaximum%20Might%20Lv3%2CBurst%20Lv1%2CShock%20Absorber%20Lv1%2CWide-Range%20Lv5%2CFree%20Meal%20Lv3%2CGuts%20(Tenacity)%2CScorcher%20I%2CSpeed%20Eating%20Lv2%2CBinding%20Counter%20I%2CCritical%20Boost%20Lv3%2COffensive%20Guard%20Lv3%2CWater%20Attack%20Lv1%2CMaster's%20Touch%20Lv1%2CAgitator%20Lv5&s=1&e=1&v=10&g=13&w=LV3-3-3%20Slot%20Weapon&ws=&d=0&rf=-100&rw=-100&rt=-100&ri=-100&rd=-100&l=200) is another Wide range build without Gog weapon rng and doesn’t require a godcharm. You do lose some speed eating. (27/06/2025 Amendment, I make it even better now -PokerDew)

Also Since Scorcher is only like around 5% of our DPS and it ruin the 1 slot Economy vibe i just dropped it completely this build will still have the same DPS as before without any changes

### 5.8 [Whiteflame + Scorcher 4] DOINB DAMAGE HACK? 怪物猎人 400 DPS 24 MIN

![Sword and Shield [Whiteflame + Scorcher 4] DOINB DAMAGE HACK? 怪物猎人 400 DPS 24 MIN](/wilds/sword_and_shield/images/endgame-whiteflame-scorcher-4-doinb-damage-hack-400-dps-24-min-1.webp)

![Sword and Shield [Whiteflame + Scorcher 4] DOINB DAMAGE HACK? 怪物猎人 400 DPS 24 MIN 2](/wilds/sword_and_shield/images/endgame-whiteflame-scorcher-4-doinb-damage-hack-400-dps-24-min-2.webp)

(Dont ask what the weird deco setup is its weird trying to force armor set searcher to get the exact decos alright)

<div class="source-indent">

**Armor: G. Rathalos β+ / Gogmazios β / G. Rathalos β+ / G. Rathalos β+ / Gogmazios α**

**Charm:** **[God Charm](#33-charms)** **with Master’s Touch or Offensive Guard**

</div>

**Weapon: Blazing Mikal**

**Decorations:**

- **Critical Boost 3**
- **Offensive Guard or Master’s Touch (depending on which one your god charm is missing out on)**

**[Build Link](https://mhwilds.wiki-db.com/sim/?hl=en#skills=Weakness%20Exploit%20Lv5%2CBurst%20Lv1%2CMaximum%20Might%20Lv3%2CAntivirus%20Lv3%2COffensive%20Guard%20Lv3%2CShock%20Absorber%20Lv1%2CMaster's%20Touch%20Lv1%2CScorcher%20II%2CMutual%20Hostility%20I%2CAgitator%20Lv5%2CCritical%20Boost%20Lv3&s=1&e=1&v=10&g=13&w=LV3-2-1%20Slot%20Weapon&ws=&d=0&rf=-100&rw=-100&rt=-100&ri=-100&rd=-100&l=200)** **Effective Raw and DPS: Depending on your skill level.**

<div class="source-indent">

Ever found that you were stuck in Iron ELO in Monster Hunter and you need that OP build that can carry you straight to Challenger Speedrunner rank?

Have you ever needed to play Monster Hunter with only one hand for some reason?

Do you feel like the new Arch Tempered monsters, Savage Omega and other endgame challenges are leaving you behind?

</div>

Fear no more, because Whiteflame Scorcher will raise your hunting performance level to that of the pros. Results guaranteed within 30 days or… well you don’t get any money back, but it’s a build that scales extremely hard with your skill, or rather, your lack of it.

The average proc damage of Whiteflame + Scorcher 4 is about 100 damage give and take. This occurs every 6 - 8 seconds. As long as you’re putting in the bare minimum of effort and hitting the monster every 3 - 4 seconds, you will at least have a guaranteed DPS of 14 on top of your own DPS.

<div class="source-indent">

If you’ve been using a DPS meter:

</div>

- If your DPS is around 35 or below with TU3 meta builds (aka killing AT Nu Udra in &gt; 22 minutes): this build will outperform whatever is in the main section. This build is hence good for players who are new to SnS and don’t want to or can’t craft Gogma Artian weapons, or casual players.
- If your DPS is 40 or higher, this build won’t outperform the typical Scorcher 2 or Scorcher 4 build. The better you are, the more damage you’ll be missing out when using Whiteflame Scorcher vs the conventional meta sets, but it’s not a massive amount (5 - 10%).

<div class="source-indent">

A god charm with either Master’s Touch or Offensive Guard is highly recommended for Blazing Mikal, since it doesn’t have as many weapon decoration slots compared to Artian weapons.

If you don’t have a God charm, don’t fret though, because you can still use the build with a craftable charm. Use the Latent Power charm instead. The weapon decorations to use would be Master’s Touch and Critical Boost, forgoing Offensive Guard.

</div>

![Sword and Shield [Whiteflame + Scorcher 4] DOINB DAMAGE HACK? 怪物猎人 400 DPS 24 MIN 3](/wilds/sword_and_shield/images/endgame-whiteflame-scorcher-4-doinb-damage-hack-400-dps-24-min-3.webp)

Fig 5.3.A - BK’s VERY assuring words endorsing this set.

\*28/12/25 amendment: I made an error (sorry!) in calculation of Whiteflame Scorcher and have amended the above section which talks about the DPS cutoffs for which this build will be effective.

### 5.9 Protein Fiend [Godcharm]

![Sword and Shield Protein Fiend [Godcharm]](/wilds/sword_and_shield/images/endgame-protein-fiend-godcharm-1.webp)

**Protein Feind I/II grants +15/+30 Attack for 3 minutes after consuming well-done steak or rare-steak.**

**[Build Link No.1](https://mhwilds.wiki-db.com/sim/#skills=Maximum%20Might%20Lv3%2CWeakness%20Exploit%20Lv5%2CAgitator%20Lv5%2CBurst%20Lv1%2CGuts%20(Tenacity)%2CProtein%20Fiend%20II%2CBinding%20Counter%20I%2CLatent%20Power%20Lv1%2CAdrenaline%20Rush%20Lv3&s=1&e=1&v=10&g=13&w=&ws=&d=0&rf=-100&rw=-100&rt=-100&ri=-100&rd=-100&l=200&wgs=Lord's%20Soul&wss=Xu%20Wu's%20Vigor)** **XuWu 4 &lt;- If you have Xu Wu Vigor as your Weapon active skills**

**[Build Link No.2](https://mhwilds.wiki-db.com/sim/#skills=Maximum%20Might%20Lv3%2CWeakness%20Exploit%20Lv5%2CAgitator%20Lv5%2CBurst%20Lv1%2CGuts%20(Tenacity)%2CBinding%20Counter%20I%2CProtein%20Fiend%20I%2CBlack%20Eclipse%20I%2CAntivirus%20Lv3%2CSpeed%20Eating%20Lv2&s=1&e=1&v=10&g=13&w=&ws=&d=0&rf=-100&rw=-100&rt=-100&ri=-100&rd=-100&l=200&wgs=Lord's%20Soul&wss=Gore%20Magala's%20Tyranny)** **XuWu 2 Gore 2 &lt;- If you have Gore magala Tyranny as your Weapon active skills**

**[Build Link No.3](https://mhwilds.wiki-db.com/sim/#skills=Maximum%20Might%20Lv3%2CWeakness%20Exploit%20Lv5%2CAgitator%20Lv5%2CBurst%20Lv1%2CGuts%20(Tenacity)%2CBinding%20Counter%20I%2CProtein%20Fiend%20I%2CBlack%20Eclipse%20I%2CAntivirus%20Lv3%2CSpeed%20Eating%20Lv2&s=1&e=1&v=10&g=13&w=&ws=&d=0&rf=-100&rw=-100&rt=-100&ri=-100&rd=-100&l=200&wgs=Lord's%20Soul&wss=Gore%20Magala's%20Tyranny)** **XuWu 2 Odo 2 Gog 2 &lt;- If you have Odogaron as your Weapon active skills**

<div class="source-indent">

**Charms: Please go look at the build link but some sets need and don't need it. [the god charm]**

**Weapons: Kyrie Veld (Gogmazios Artian)**

</div>

- **Elemental**
- **3x Attack Infusion**
- **Element Focus**
- **2x Attack Boost EX // 2x Attack Boost III // Sharpness Boost EX**
- **It depends™️ Set Skill // Lord Soul Group Set Skill**

**Will have at least**

- **Critical Boost 3+**
- **Offensive Guard 3 // Element attack 1**
- **Master’s Touch**

<div class="source-indent">

**If you happen to have a godcharm here is the skill list instead**

</div>

- **Crit Boost 4, Master’s Touch, Offensive guard //** **element atk** **1, Critical eye 3**
- **Crit Boost 3, Master’s Touch, Offensive guard //** **element atk** **1, Attack Boost 4**

<div class="source-indent">

**These two mathematically have the same DPS but the critical eye one is slightly better due to more affinity to upkeep Master’s touch**

**Effective Raw: 535.96-550.64 DPS: 217.08-219.88**

This set is the reason why the TU4 guide was delayed. Thank you TDS\_Judaulul for making us spend more time working on the guides. His YT apology video will be linked [here](https://youtu.be/sb_9ku4X_E4).

</div>

By the way, this set performs very similarly to the current non-Scorcher meta set, in case you have doubts on Xu Wu Vigor.

<div class="source-indent">

For how to use this build first off, Xu Wu set bonus or Protein fiend has a duration of 3 minutes. Assuming you carry around 5 well-done steak that is 15 mins worth of Protein fiend uptime.

</div>

Only start eating Steak as soon as you are in a fight and try to keep track of 3 mins in your head. You can use the meal countdown timer to help track the time.

<div class="source-indent">

Consuming rare steak also works for the set bonus. You can carry up to 10 rare steaks, so in total that means 15 steaks and 45 whole minutes of uptime!

This set is in no way a really that comfortable way to play this game, however for speedrunner it may open you up with some of the weirder ways to optimize fights. I don’t know??? go yell at TDS\_judaulul for this.

</div>

![Sword and Shield Protein Fiend [Godcharm] 2](/wilds/sword_and_shield/images/endgame-protein-fiend-godcharm-2.webp)

<div class="source-indent">

Fig 5.4A After you finish the hunt with this set, you Oguri fat.

</div>

### 5.10 The REturn of Convert Element [Godcharm]

![Sword and Shield The REturn of Convert Element [Godcharm]](/wilds/sword_and_shield/images/endgame-the-return-of-convert-element-godcharm-1.webp)

<div class="source-indent">

**Armor: G. Rathalos β+ / Arkveld γ / G. Rathalos β+ / Dahaad γ / Sororal α**

</div>

**Charm:** **[God Charm](#33-charms)**

<div class="source-indent">

**Weapons: Kyrie Verd (Gogmazios Artian)**

</div>

- **Elemental**
- **3x Attack Infusion**
- **Element Focus**
- **2x Attack Boost EX // 2x Attack Boost III // Sharpness Boost EX**
- **Gore Magala’s Tyranny // Lord’s Soul**

**Decorations:**

- **Offensive Guard 3 // Element Attack 1**
- **Critical Boost 4**
- **Critical Eye 3**

**[Build Link](https://mhwilds.wiki-db.com/sim/#skills=Guts%20%28Tenacity%29%2CWeakness%20Exploit%20Lv5%2CMaximum%20Might%20Lv3%2CBurst%20Lv1%2CAgitator%20Lv5%2CBlack%20Eclipse%20I%2CScorcher%20I%2CConvert%20Element%20Lv3%2CMaster%27s%20Touch%20Lv1%2COffensive%20Guard%20Lv3%2CAntivirus%20Lv3%2CCritical%20Boost%20Lv4%2CCritical%20Eye%20Lv3%2CFire%20Attack%20Lv1&s=1&e=1&v=10&g=13&w=LV3-3-3%20Slot%20Weapon&ws=&d=0&rf=-100&rw=-100&rt=-100&ri=-100&rd=-100&l=200&wgs=Lord%27s%20Soul&wss=Gore%20Magala%27s%20Tyranny)** **Effective Raw: 533.54, DPS: 230.227\***

<div class="source-indent">

The vision of the grassland didn’t lie, here lieth the Build This build will have the DPS in asterisk due to BK calculation of Convert Element at BEST CASE SCENARIO and the effectiveness of this skill directly relate to the player skill and monster moveset as well, as some monster may have better moveset suited to exploit this niche more than others.

</div>

For details of the Convert element skill you can go [here](#244-convert-element).

## 6. Meme Builds

**This section is mainly written by PokerDew. Please address any feedback or suggestions to PokerDew.**

### 6.1 OmegaBlagonga EXTREME Budget

###

<div class="source-indent">

**Armor: Omega α / AT Nu Udra / Gogmazios β / AT Jin Dahaad / Blagonga β+**

**Charm: Master’s Touch 1 Wex/Agi/ 1 or Weakness exploit 3**

</div>

**Weapons: Kyrie Verd (Gogmazios Artian) with Omega resonance and Lord soul as active skills**

**[Build Link](https://mhwilds.wiki-db.com/sim/#skills=Weakness%20Exploit%20Lv5%2CBurst%20Lv1%2CAgitator%20Lv5%2CMaximum%20Might%20Lv3%2CResonance%20I%2CWar%20Cry%20I%2CGuts%20(Tenacity)%2CBinding%20Counter%20I%2CWide-Range%20Lv5%2CSpeed%20Eating%20Lv3%2CShock%20Absorber%20Lv1%2COffensive%20Guard%20Lv3%2CFire%20Attack%20Lv1%2CCritical%20Boost%20Lv3%2CMaster's%20Touch%20Lv1&s=1&e=1&v=10&g=13&w=LV3-3-3%20Slot%20Weapon&ws=&d=0&rf=-100&rw=-100&rt=-100&ri=-100&rd=-100&l=200&wgs=Lord's%20Soul&wss=Omega%20Resonance)** **Effective Raw: 442.21, DPS: 180 &lt;- In multiplayer btw, Single player this is a bit lower**

Omega and Blagonga have returned and combined into one, at first I was just going to make a lame set without Omega into it and then I realized, Might as well so yes enjoy this build and its full glory of omegaing while blagongaing it.

Now with the newest update being cheaper and doesn't require a godcharm to make it work at all! Although, the Omega part of the active skill is unfortunately unfeasible such is life for the Omegablagonga.

### 6.2 La Zorra y el Sergio

![Sword and Shield La Zorra y el Sergio](/wilds/sword_and_shield/images/endgame-la-zorra-y-el-sergio-1.webp)

<div class="source-indent">

**Armor: Mizutsune β+ / Dahaad γ / Seregios β / Dahaad γ / Mizutsune β+**

**Charm: Weakness exploit 3 charm (Can’t God Charm this one)**

</div>

**Weapons: Kyrie Verd (Gogmazios Artian) With Seregios’s Tenacity and Lord soul as active skills**

**[Build Link](https://mhwilds.wiki-db.com/sim/showpb/ChJNaXp1dHN1bmUgSGVsbSDOsisSEk1penV0c3VuZSBNYWlsIM6yKxoTUmVnaW9zIFZhbWJyYWNlcyDOsiIPUmV5IFNhbmRjb2lsIM6zKhZEYWhhYWQgU2hhcmRncmVhdmVzIM6zMhRDaGFsbGVuZ2VyIENoYXJtIElJSUIQTm9uZSBTbG90IFdlYXBvboIBFwoTU2VyZWdpb3MncyBUZW5hY2l0eRABggEPCgtMb3JkJ3MgU291bBABShgKFENoYWxsZW5nZXIgSmV3ZWwgWzNdEAJKFAoQTWlnaHR5IEpld2VsIFsyXRABShgKFFRlbmRlcml6ZXIgSmV3ZWwgWzNdEAM?hl=en)** **Effective Raw: 445.26, DPS: 180.21**

What happened is I don’t know, the Fox and the sergio are now together and now you have to basically juggle max might, Jin buff, Adren rush, Mizu bubbly dance for more Evade win to dodge.

<div class="source-indent">

The improvement I made is now you get to juggle more skills like Jin Dahaad into the mix as well if you feel like uptime maxxing isn’t enough for you here is the build.

</div>

### 6.3 Digging yourself even Deeper than before [God Charm]

![Sword and Shield Digging yourself even Deeper than before [God Charm]](/wilds/sword_and_shield/images/endgame-digging-yourself-even-deeper-than-before-god-charm-1.webp)

<div class="source-indent">

**Armor: AT Rey / Zoh Shia (Numinous) B / G.Arkveld B / AT Rey** **/ AT** **Uth Duna**

**Charm: Master’s Touch 1 Weakness exploit 1 Charm or anything with WEX 1 and some 1 slots.**

</div>

**Weapons: Isn’t the whole point of using this build is the pickaxe?**

**[Build Link](https://mhwilds.wiki-db.com/sim/showpb/Cg9SZXkgU2FuZGhlbG0gzrMSE0RhaGFhZCBTaGFyZG1haWwgzrMaE0xhZ2lhY3J1cyBCcmFjZXMgzrIiE0RhaGFhZCBTaGFyZGNvaWwgzrMqFExhZ2lhY3J1cyBHcmVhdmVzIM6yOioKEwoPT2ZmZW5zaXZlIEd1YXJkEAMKCQoFQnVyc3QQARoECAEQASICCAFCE0xWMy0yLTEgU2xvdCBXZWFwb25KFAoQRmxheWVyIEpld2VsIFszXRABShUKEUdlb2xvZ3kgSmV3ZWwgWzFdEANKFAoQTWlnaHR5IEpld2VsIFsyXRACShgKFFRlbmRlcml6ZXIgSmV3ZWwgWzNdEAE?hl=en)** **Effective Raw (Buffed/Not Buffed): 570.25/400.47 DPS (Buffed/Not buffed): 170.82/119.81**

(its only better cuz i changed this DPS hitzone from arkveld head to chainblades lmao)

For every ore you mined depends on rarity you’ll get 10/20/30 raw for 1min 30 sec after you picked up the ore. It is refreshable by every ore you picked up. maximum up to 180 -&gt; 270 raw (Will reset when swap weapon or duration ran out) I didnt say this build will be that good alright.

## 7. Changes throughout Title Updates

### 7.1. TU1 - Mizutsune & Zoh Shia Update

TU1 changed/added a couple of things:

- **Whiteflame Torrent:** see [here](#242-whiteflame-torrent-and-scorcher).
- **Maximum Might** is now more lenient. Instead of losing it every 2nd roll, if you allow your stamina to reset back to full, then you can perform another roll without losing the Max Might bonus. As a result, Fulgur 2pc sets are worse off when compared to Gore 4pc sets.
- **Corrupted Mantle** nerfs. However, the optimal loops to use while wearing Corrupted Mantle do not change (Y&gt;Y&gt;B&gt;B)
- **Slicked Blade and Bubbly Dance:** these two are dead in the water. They are not good.

#### 7.1.2 TU1.5 - AT Rey Dau

#### 7.1.3 TU1.75 - (SF6 Collab) Akuma

- Max Might change was a bug so we are reverting our uptimes to 80%

### 7.2 TU2 - Lagiacrus & Seregios Update

- In terms of moveset changes:

- Counter Slash nerf (60 -&gt; 50MV) is a blow to Counter Slash, but it still remains a strong response.
- Chop (19 -&gt; 18 MV) and Side Slash (18 -&gt; 17 MV) nerfs are barely noticeable. In the first place, we do not recommend spamming Chop combo other than to reposition, because Lateral combo attacks are quite a bit stronger. These nerfs do not change much.
- Perfect Rush 2 (55 -&gt; 60MV) and Perfect Rush-enhanced Scaling Slash follow-up hits (3 hits of 20 -&gt; 34MV) buffs are huge and push PR into being our best combo. Before you doompost about how we’re going back to Iceborne PR spam, Iceborne’s PR damage is frontloaded, while Rise and Wilds’ PR damage is backloaded. This means that you should not spam PR and only use it when you can definitely hit the entire combo without being interrupted or without missing, because most of the damage is at the back of the PR now.
- Shield combo attacks have each been buffed by 3MV and the first and third attack’s stun value have been increased by 5. These are not big changes, and do not change the use of Shield combo attacks in practice (basically you almost never want to use them outside of scripting stuns or saving sharpness).
- Sliding Swipe’s iframes have been nerfed from 42 to 31 (this is at 60 FPS). For reference, a roll has 13 iframes and a backhop has 40 iframes. This is definitely not a negligible nerf, but Sliding Swipe still remains a useful defensive and positioning tool.

#### 7.2.1 TU2.5 - AT Uth Duna

- AT Uth Duna armors are very good at helping alternative builds to have a better framework to work with and help us putting Lord’s Soul armor bonus into many more sets that needed some updates.
- Apart from that, unlike the last time in TU1.5 the event quests isn’t limited anymore but you should still grab the fullset of armors for any additional uses in the future as per usual.

#### 7.2.2 TU2.75 - Charm Update

- Burst Boost got a buff from +3/+10 to +8/+18 with the 2pc/4pc set bonus respectively. Unfortunately, after running calculations, it’s now competitive but isn’t the best set still for us (3pc Rey/2pc Odo or 4pc Odo).
- Counter Slash’s nerf was partially reverted. It was originally 60MV, was nerfed to 50MV, and now has been buffed to 55MV.
- New charms! See [here](#33-charms).

### 7.3 TU3 - Omega Planetes Update

- Omega Planetes brings nothing new for SnS that is worth using.
- However, the Power Stone meme build is born in this update.

#### 7.3.1 TU3.5 - AT Nu Udra

<div class="source-indent">

Nothing happened :) it was a bad dream

</div>

### 7.4 TU4 - Gogmazios & AT Jin Dahaad Update

- Advancing Slash released an MV buff (22MV -&gt; 28 MV)
- Gogma Artian weapons
- Transcend mechanic for armor: a mechanic that grants older rarity 5-6 armor sets more decoration slots.
- AT Jin Dahaad Armor
- Gogmazios Armor
- Guard Up: now reduces damage regardless of attack type.
- Elemental Absorption

- Level 1: +40 element and +4 resistance to element taken for activation
- Level 2: +50 element and +6 resistance
- Level 3: +60 element and +8 resistance
- Activates when taking or blocking enough element damage
- Duration: 2 minutes
- CD: used to be 90s, now reduced to 60s

- Flayer:

- Damage per proc increased from 140/160/190/230/280 to 140/160/220/300/400
- Internal cooldown to apply status decreased from 5s to 2s - 2.5s
- Can activate even on broken parts

- Binding Counter

- Duration increased from 60s to 90s
- Assumed uptime increased from 20% to 25 - 30% (fights go on for longer nowadays as well)

- Protein Fiend

- Duration of skill increased from 120s to 180s
- Level 1 attack bonus remains unchanged at +15
- Level 2 attack bonus increased from +25 to +30

- Bad Blood

- Internal cooldown to apply damage decreased from 5s to 2s - 2.5s
- Now does 45% (level 1) or 85% (level 2) of raw HZV as damage.

- Scorcher

- damage increased from 40/100% of the fire HZV to 20 fix + 60% of the fire HZV / 40 fix + 120% of the fire HZV
- Cooldown between procs reduced from 3s to 2.5s

- Whiteflame

- Cooldown between procs reduced from 3s to 2.5s

- Scorcher and Whiteflame

- damage increased from 60 fix + 30% of the fire HZV / 80 fix + 80% of the fire HZV to 60 fix + 70% of the fire HZV / 80 fix + 140% of the fire HZV

#### 7.4.1 TU4.5 AT Arkveld Update

- AT Arkveld armor and Sororal armor with gore set bonus
- 10⭐Quest with way too much HP and unique x3 HP 4 player scaling

## 8. FAQs

Q: Akuma?
A: No I am not making akuma builds go make your own for it. - PokerDew

Q: What move does evade window works with
A: Roll, Backhop. Sliding swipe doesn’t work This is also the same case as adrenaline rush activation as well. -PokerDew

Q: In the previous title update there was a Anti Uth Duna build. Where is it now?

A: With how much more easier uth duna is thanks to perfect guard buffs and, he's generally a really easy monster I elected to put down and it's also due to anti lagi agenda (no like for real lagi set bonus is weak, only his armor skills saved him) - PokerDew It seems i have been outdone by Fox on this stuff, there is a Anti Uth duna build now.

### 8.1. Detailed Sharpness Management Discussion

In this game, sharpening with a whetstone got buffed to occur stage-wise or in “cycles”.

Each sharpening cycle restores 20 sharpness (if you’re not missing a lot of sharpness).

Time taken to:

- Take out the whetstone/whetfin from guard, and sharpen 1 cycle: ~1.4s
- Take out the whetstone/whetfin from guard, sharpen 1 cycle and then roll to cancel the end animation: ~2s
- Take out the whetstone/whetfin from guard, and sharpen 2 cycles: ~2.3s
- Take out the whetstone/whetfin from guard, sharpen 2 cycles and then roll to cancel the end animation: ~2.9s

Monsters typically run away after 3 - 4 minutes barring some unique circumstances such as Turf Wars or dying state.

We will typically need about 120 - 150 sharpness per 3 minutes. This depends on the combos you do, how much sharpness they consume and your uptime on the monster.

MT at 70% affinity grants basically 2.26x your original sharpness. At 80% affinity, it grants 2.76x your original sharpness. On a base of 50 sharpness, and considering the average affinity of an Artian set, that’s about 130 units total.

Razor Sharp + Handicraft on a 50 sharpness weapon gives about 70 sharpness units, so 120 units total.

Hence, MT slightly edges out Razor Sharp + Handicraft.

Every time you sharpen mid-combat, you incur a direct loss of damage. Using what we know above, this multiplier can very roughly be calculated as: time spent sharpening / 180s:

- If you sharpen once in 3 minutes, it’s a 1.1% loss
- If you sharpen twice in 3 minutes, it’s a 2.2% loss
- If you sharpen thrice in 3 minutes, it’s a 3.3% loss
- If you don’t sharpen and fall down to blue, you’re losing 1.32/1.2 = 10% damage.

You can decrease the impact of this loss by sharpening during specific times (e.g. when the monster is not easily hittable or the monster’s best hitzone is facing away from you).

Most of the time, if you use a whetfin (Whetfish Fin) and have base 50 sharpness (i.e. Artian with one sharpness augment), you will need to sharpen twice every 3 minutes. If you have base 80 sharpness (i.e. Artian with two sharpness augments), you will need to sharpen once every 3 minutes.

When we weigh sharpness management, we’re considering:

- Master’s Touch
- Grinder 2 + Attack Boost/Critical Eye (these are the main useful decorations with Grinder 2)

- This adds around 0.9% damage.
- Each sharpen restores 60 units

- Grinder 1 + a 2-slot deco (typically adding Critical Boost 2)

- If adding Crit Boost 2 (baseline Crit Boost 3, so effectively Crit Boost 5): this adds around 3.5% damage at 77% average affinity (for Artian weapons)
- Each sharpen restores 30 units.

- No sharpness management, whetfin only + a 3-slot deco:

- If adding OFG3/ele attack 1: this adds around 5.5% damage
- If adding OFG3 alone: this adds around 5.1% damage.
- If adding Crit Boost 2 (baseline Crit Boost 3, so effectively Crit Boost 5): this adds around 3.5% damage at 77% average affinity (for Artian weapons)
- If adding Crit Boost 3 (baseline Crit Boost 0): this adds around 5.5% damage at 77% average affinity (for Artian weapons)
- If adding Ele Attack 3/Crit Ele 1: this adds around 1.2% damage
- If adding Attack Boost 3: this adds around 3.5% damage

Hence, my rough conclusions are as follows: (**all sharpens are assuming you use whetfin and perform only 1 cycle sharpens**)

- If your weapon needs to choose between OFG3, Crit Boost 3 and MT, and you can only fit two:

- Use OFG3/ele attack + Crit Boost 3, if you only need to sharpen 4 times per 3 minutes.
- Use MT + either OFG3/ele attack or CB3 for comfort if you don’t want to sharpen so much.

- If your weapon already has OFG3 or Crit Boost 3 (e.g. as part of weapon skill):

- Always slot in the other skill (whichever one you’re missing between OFG3 and CB3)
- Add on either AB3, Crit Boost 2 if you only need to sharpen 3 times per 3 minutes.
- Use MT instead of AB3/CB2 for comfort if you don’t want to sharpen so much.

- If you’re using an Artian weapon with baseline 50 sharpness after Sharpness Aug x1

- Add on either AB3, Crit Boost 2, if you only need to sharpen 3 times per 3 minutes.
- Use MT instead of AB3/CB2 for comfort if you don’t want to sharpen so much.

If you don’t have whetfins:

- If you want to use Speed Sharpening over MT.

- Grinder 2 doesn’t seem to be worth it, the moment you sharpen once during combat, you’re already losing out to MT.
- Grinder 1 only replenishes 30 sharpness per cycle. If let’s say you use a 2 cycle-sharpen every time (so 60 sharpness gain, taking 2.9s), you would lose 1.6% with every sharpen across 180s. Since using Grinder 1 lets you slot in AB3 or CB2, both of which give around 3.5%, you would be okay to use Grinder 1 over MT if you only needed to sharpen twice every 180s, which I think is reasonable. This requires a weapon with base 60 sharpness.

- If you don’t want to use Speed Sharpening

- Always use MT over other skills, unless you only need to sharpen once every 180s (e.g. base sharpness of 80 or higher).

Not everyone is a speedrunner. For the sets, we will put MT as the default sharpness management option. If you want to use the other sharpness management options, take note that the gain you get is really going to be &lt;=5%, and that described gain is the theoretical max and assumes you don’t sharpen at all. Every time you sharpen, you lose out some of the advantage from not having MT:

- For example, if you use Grinder 1 and add in AB3 and you do sharpen twice every 180s as per the threshold listed above, the advantage you would have gained is 0.1%. If you only sharpen once with Grinder 1, the advantage you gain is 1.8%.

You basically **need** to **beat, not just match** the thresholds described above to gain any worthwhile advantage. That requires you to pay a lot of attention to how you use your sharpness over time, or that requires you to sharpen during times when you wouldn’t be able to deal effective damage anyway.

**tl;dr:** Use MT unless you’re really min-maxing, you’re a speedrunner, you know how to prolong your sharpness by switching up your attacks, you know how to sharpen at the correct times to minimise the impact of downtime on the hunt, and you don’t mind interrupting combat every so often to sharpen. It’s viable and practical to not use MT, but **you need to know what you’re doing**.

## 9. Resources

1. Math sheet for comparison on the maths of each weapon, deco choices, [here](https://docs.google.com/spreadsheets/d/1oGko0sy5IIDyLJvCcIo3diQbv4AKZ5LSvOfsG21dKsM/edit?gid=1514638052#gid=1514638052)
2. Wilds Armor Set Searcher, found [here](https://mhwilds.wiki-db.com/sim/?hl=en)
3. Collection of datamines, found [here](https://docs.google.com/document/d/e/2PACX-1vRse5ibKqZTknKomOKtJhAPlX1sRT-UsrMY-OlUwXvzcbq3vIWe1lGOOpZXOw7lTrLNVar6h-jPUr16/pub)
4. Wilds Set Builder, found [here](https://www.mhwildshub.com/builder)
5. Wilds database through Kiranico, found [here](https://mhwilds.kiranico.com/)
6. Charms Droptable, found [here](https://docs.google.com/spreadsheets/u/0/d/1fpkamu1VzEpX8dZqecygW1GflKyvdY2975Y0d9SUt04/htmlview#gid=1054141820)

## 10. Acknowledgements

Thank you to everyone who contributed to this guide in some way or another

- T3h Phish for the sick SnS banner
- CookBook for discussions on Flayer
- Upgreid for the guide template
- MHGH’s SnS channel for general discussion and suggestions
- dtlnor for datamines
- Anyone else who might have contributed in some way, even if not mentioned.
