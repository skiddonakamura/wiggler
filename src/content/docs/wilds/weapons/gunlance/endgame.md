---
title: "Gunlance - Endgame"
description: "Gunlance endgame builds for Monster Hunter Wilds"
publication:
  status: migration
  sourceUrl: "https://docs.google.com/document/d/1vAn8fTDPXB4OZg6GEKXOuDjB22NCiCMhx70OMauzX70/edit?tab=t.2nwzosd6gweo"
---
## 1. Build Guide Assumptions

### 1.1 Shelling Formula

$$
\begin{aligned}
\text{Shelling Damage} ={}&
\left(
  \left(\text{Base Raw} \times \text{Raw Multiplier}\right)
  + \text{Flat Raw Bonus}
\right)
\times \frac{\text{MV}}{100} \\
&+ \text{Fixed Fire Damage} \times \frac{\text{Fire HZV}}{100}
\end{aligned}
$$

Shelling damage cannot crit, so affinity is absent from the formula. Its raw damage ignores hitzone values, so a raw HZV is also absent.

- **MV (Motion Value):** The damage coefficient of an attack. Higher is better.
- **Fire HZV (Fire Hitzone Value):** How much fire damage a monster part takes. Higher is better.

Artillery counts as a raw multiplier, like Offensive Guard and Ambush:

- Artillery 1 = 1.05×
- Artillery 2 = 1.10×
- Artillery 3 = 1.15×

Artillery also adds three fixed fire damage per level. For a Wide 3 Shell with 11 base fixed fire damage:

- Wide 3 + Artillery 1 = 14 fixed fire
- Wide 3 + Artillery 2 = 17 fixed fire
- Wide 3 + Artillery 3 = 20 fixed fire

Wide 3 corresponds to Slightly Strong Shelling Power and has a Shelling MV of 21. Skills such as Agitator and Counterstrike are flat raw bonuses.

#### 1.1.1 Formula Example

- **Weapon:** G. Lawful Bors (240 raw, Wide 3 Shelling)
- **Active skills:** Artillery 3, Offensive Guard 1, Agitator 5, Counterstrike 3
- **Attack:** Wide 3 Shelling (21 MV, 11 base fixed fire, 20 after Artillery 3)
- **Target:** Training Dummy (30 Fire HZV)

$$
\begin{aligned}
\text{Shelling Damage}
&= \left((240 \times 1.15 \times 1.05) + (20 + 25)\right) \times \frac{21}{100} \\
&\quad + 20 \times \frac{30}{100} \\
&= 76.308
\end{aligned}
$$

Wilds rounds the damage down, so the attack displays 76 damage in game.

### 1.2 Skill Priority

#### 1.2.1 Armor Skill Priority

- Raw is the primary stat to build.
- Crit is useful and is slightly better on Long because of its increased Wyrmstake tick damage.
- Earplugs is practically essential because it creates many free openings and increases real-world damage.
- Element is currently an added bonus rather than something worth building around.

Refer to [Meta Builds](#3-meta-builds) as a point of comparison, but apply your own judgment. A universal armor-skill priority chart would require matchup-specific detail that would make it less useful and much harder to read.

#### 1.2.2 Weapon Skill Priority

| Priority | Skill | Reasoning |
| --- | --- | --- |
| 1 | Artillery 3 | Increases Shelling-related damage and speeds up Wyvern’s Fire. Never go without it. |
| 1.5 | Load Shells 2 | Increases Shell capacity by one and speeds up Reloads. |
| 2 | Offensive Guard | Increases raw by 5% per level, up to 15% at level 3, for 12 seconds after a well-timed Guard or Guard Point. |
| 2.5 | Guard | Matters because Multi Wyrmstake Full Blast's Guard Points do not count as Perfect Guards. Insufficient Guard can cause stronger attacks to knock you out of the move. |
| 4 | Attack Boost | Good, but generally not worth taking over the other options with the slots currently available. |

Focus increases the charge rate of Wyvern’s Fire and Charged Shelling, but does not provide as much value as the skills above.

## 2. Meta Shelling Type and Gunlances

### 2.1 Best Shelling Types

**Normal > Wide ≫ Long**

Normal is the best general Shelling Type now that Gogma Artian Shelling Type is determined by focus. Attack Focus gives Normal Shelling, which outdamages the alternatives in most attack combos.

Wide does not benefit from Element Focus as much because it relies more on Charged Shelling and Wyvern’s Fire. It is still worth keeping one general-purpose Wide Gunlance for endgame matchups such as Omega Planetes, AT Jin Dahaad, and AT Arkveld, where smaller openings favor Shell hopping and Wyvern’s Fire.

Long is not competitive while tied to Affinity Focus.

### 2.2 Best Gunlances

The best Gunlances all have level 3 Shelling. Elemental Gunlances outperform status options, though raw remains the most important stat.

Even low-rolled Gogma Artians outperform all craftable options. Match their element to the monster's elemental weakness.

- **Normal:** Argenesis / Auguring Omen
- **Wide:** Argenesis / Auguring Omen
- **Long:** Argenesis / Auguring Omen

#### 2.2.1 Artian Rolls

The best base Artian configurations are three attack infusions with either five attack rolls or four attack rolls and one sharpness roll. Wyrmstake ticks are not affected by sharpness, but frequent Burst Fire consumes sharpness quickly and can reduce Wyrmstake Full Blast damage. One sharpness roll can be worthwhile when using more Burst Fire loops.

Settling for three or four attack rolls is recommended: five attack rolls are a 1-in-1,024 result, and four attack rolls plus any other roll are 2-in-204.

Gogma Artians provide a large power increase. Existing Artian rolls can be upgraded through II, III, and EX tiers, and the weapons can roll set and group skill bonuses. Gogma upgrades also allow reinforcement and bonus rerolls.

Reinforcements are limited to two of each level, not two of each category—for example, two Attack EX, two Sharpness EX, and one Attack III can coexist. The ideal categories remain the same as for base Artians.

| Reinforcement | II | III | EX |
| --- | --- | --- | --- |
| Attack | +6 | +9 | +12 |
| Affinity | +6% | +8% | +10% |
| Element | +60 | — | +90 |
| Sharpness | +30 | — | +50 |

#### 2.2.2 Artian Decorations

Ideal decorations are **Artillery 3**, **Load Shells/Attack**, and **Offensive Guard/Ironwall**.

> The source document includes a decoration-layout figure. It is still available in the [original endgame guide](https://docs.google.com/document/d/1vAn8fTDPXB4OZg6GEKXOuDjB22NCiCMhx70OMauzX70/edit?tab=t.2nwzosd6gweo).

- Attack 3 can be exchanged with Artillery or Offensive Guard if a strong RNG charm supplies those skills. Artillery 3 and Load Shells take priority.
- Guard Up can replace Offensive Guard depending on the matchup.
- Additional Guard levels are comfort.

### 2.3 Artian Shelling Types

For base Artians:

- **Wide:** Blast, Paralysis, Poison
- **Normal:** Sleep, Ice, Fire, Raw
- **Long:** Dragon, Thunder, Water

Raw Artian Gunlances only receive level 2 Shelling Power.

After a Gogma Artian upgrade, Shelling Type is determined by Focus Type regardless of the original element or status.

| Focus | Attack | Affinity | Element | Shelling |
| --- | --- | --- | --- | --- |
| Attack Focus | +10 | −15% | — | Normal |
| Affinity Focus | −10 | +10% | +30 | Long |
| Element Focus | — | −5% | +80 | Wide |

Attack Focus is best because it grants +10 raw. The affinity loss is not a major issue because almost half of Normal Shelling damage comes from Shells, which cannot crit.

The raw loss makes Affinity Focus uncompetitive. Element Focus's +80 element adds damage, but less than direct raw; Wide Shelling also gains little from element when using Charged Shelling and Wyvern’s Fire.

## 3. Meta Builds

Because Gogma Artian set and group bonus rolls create many variations, builds are organized first by the rolled bonus, then by ideal-charm and craftable-charm variants.

If an ideal-charm build does not show a craftable-charm alternative, the alternative uses the same armor pieces.

### 3.1 Ebony Odogaron’s Power / Lord’s Soul

> The source document includes the **Odogaron 4** build card. It is still available in the [original endgame guide](https://docs.google.com/document/d/1vAn8fTDPXB4OZg6GEKXOuDjB22NCiCMhx70OMauzX70/edit?tab=t.2nwzosd6gweo).

Odogaron 4 with Lord's Soul provides the most consistent damage through the full four-piece Odogaron bonus, two-piece Jin, and Lord’s Soul.

### 3.2 Gogmapocalypse / Lord’s Soul

> The source document includes the **Gog 4** build card. It is still available in the [original endgame guide](https://docs.google.com/document/d/1vAn8fTDPXB4OZg6GEKXOuDjB22NCiCMhx70OMauzX70/edit?tab=t.2nwzosd6gweo).

Gog 4 with Lord's Soul balances comfort and damage through the four-piece Gog shield, though it can be less consistent than Odogaron/Lord's Soul. Keeping Peak Performance 5 active behind the shield would theoretically make it stronger, but Gunlance frequently takes chip damage through Guards and has long recovery windows.

### 3.3 Jin Dahaad’s Revolt / Lord’s Soul

> The source document includes the ideal-charm **Jin 4** build card. It is still available in the [original endgame guide](https://docs.google.com/document/d/1vAn8fTDPXB4OZg6GEKXOuDjB22NCiCMhx70OMauzX70/edit?tab=t.2nwzosd6gweo).

Jin 4 with Lord's Soul grants +50 raw and can outperform Gog/Lord's Soul and Odogaron/Lord's Soul under niche conditions. It is best in shorter hunts, against monsters with both a Power Clash and a pin such as Arkveld and Seregios, and against monsters that frequently inflict Frostblight such as Blangonga.

> The source document also includes a craftable-charm Jin 4 variation. It does not require Lord’s Soul to be rolled on the Gogma Artian.

## 4. Meta Matchup Charts

> The source document includes both the **Gunlance Elemental Matchup Chart** and the **Binding Counter Matchup Chart**. They are still available in the [original endgame guide](https://docs.google.com/document/d/1vAn8fTDPXB4OZg6GEKXOuDjB22NCiCMhx70OMauzX70/edit?tab=t.2nwzosd6gweo).

## 5. Alternative Builds

### 5.1 Only Lord’s Soul

> The source document includes ideal- and craftable-charm **Jin–Gog–Odogaron** build cards. They are still available in the [original endgame guide](https://docs.google.com/document/d/1vAn8fTDPXB4OZg6GEKXOuDjB22NCiCMhx70OMauzX70/edit?tab=t.2nwzosd6gweo).

This build only requires Lord’s Soul to be rolled on the Gogma Artian.

### 5.2 Ebony Odogaron’s Power / No Lord’s Soul

> The source document includes the ideal-charm **Jin–Gog–Udra** and craftable-charm **Jin–Gog–Duna** build cards. They are still available in the [original endgame guide](https://docs.google.com/document/d/1vAn8fTDPXB4OZg6GEKXOuDjB22NCiCMhx70OMauzX70/edit?tab=t.2nwzosd6gweo).

This build only requires Ebony Odogaron’s Power to be rolled on the Gogma Artian.

### 5.3 Gogmapocalypse / No Lord’s Soul

> The source document includes the **Jin–Odogaron–Gog–Duna** build card. It is still available in the [original endgame guide](https://docs.google.com/document/d/1vAn8fTDPXB4OZg6GEKXOuDjB22NCiCMhx70OMauzX70/edit?tab=t.2nwzosd6gweo).

This build only requires Gogmapocalypse to be rolled on the Gogma Artian.

## 6. Meme Builds

### 6.1 Slaplance

> The source document includes the **Scorcher Gore** build card. It is still available in the [original endgame guide](https://docs.google.com/document/d/1vAn8fTDPXB4OZg6GEKXOuDjB22NCiCMhx70OMauzX70/edit?tab=t.2nwzosd6gweo).

For those who want to play Gunlance without the gun.

### 6.2 Super Recovery

> The source document includes the **Pulse and Hunger** build card. It is still available in the [original endgame guide](https://docs.google.com/document/d/1vAn8fTDPXB4OZg6GEKXOuDjB22NCiCMhx70OMauzX70/edit?tab=t.2nwzosd6gweo).

A potion-conserving recovery build.

## 7. Changes Throughout Updates

### 7.1 TU1 — Zoh Shia and Mizutsune

- Zoh Shia introduced strong Agitator armor pieces and changed build options.
- Mizutsune did not add anything notable for Gunlance.

#### 7.1.1 AT Rey Dau

- AT Rey Dau added more set variety without fundamentally changing the meta.
- Its group skill is strong and becomes more useful as additional Arch-Tempered monsters release.

#### 7.1.2 Patch 1.0.11

- Element and affinity became more valuable.
- Artians became best in slot.
- AT Rey sets took over because affinity became more valuable.

### 7.2 TU2 — Lagiacrus and Seregios

- Little changed; the Lagiacrus Gunlance is usable but unexceptional.

#### 7.2.1 Cornpopper and AT Uth Duna

- Cornpopper has poor base raw and is not recommended.
- AT Uth Duna's legs provided a small upgrade to the meta set.

### 7.3 TU3 — Omega Planetes

- Bale/Omega skills and set bonuses do not benefit Gunlance, so the update caused no major changes.

#### 7.3.1 AT Nu Udra

- AT Nu Udra gear provided a small general-set upgrade with decent Gunlance skill synergy.

### 7.4 TU4 — Gogmazios and AT Jin Dahaad

- The Gogma Artian upgrade system provided a major gear upgrade.
- Armor can now be transcended to improve defense and decoration slots, making many lower-tier pieces endgame-relevant.
- Gogmazios gear adds comfort through its four-piece shield.
- AT Jin gear is highly efficient for Agitator and has a useful set bonus.

#### 7.4.1 AT Arkveld

- AT Arkveld skills and its set bonus have poor Gunlance synergy, so it caused no major changes.

## 8. FAQs

### How important is element to Gunlance?

Not very. Shells do not scale from element, so raw stacking takes priority.

### How much difference is there between Normal and Wide Shelling?

Not much. It is matchup-dependent, but at worst Wide should generally finish within two or three minutes of Normal.

### Are bonus-damage skills such as Flayer, Scorcher, and Whiteflame good for Gunlance?

No. Shells—the center of Gunlance's damage—cannot perform skill criticals that trigger those bonus-damage skills.

### Does Gunlance still value affinity?

Raw remains the priority, but affinity still has value through Wyrmstake crits and the decoration flexibility available for crit skills.

### Does Wilds Gunlance feel too slow?

Yes and no. Focus Mode and Shell hopping give Gunlance more movement than in earlier games, and it has very high burst-damage potential. However, long animation commitments and recovery windows have remained largely unchanged since launch, making later endgame matchups more demanding. Gunlance is still capable of strong hunt times, though doing so may require more matchup knowledge and execution.

## 9. Resources

- Kiranico MH Wilds Database
- [Robomeche MH Wilds Monster Data](https://robomeche.github.io/MHWilds-Database/)
- MH Wilds ASS (armor set search)
- [MH Wilds Amulet Table](https://docs.google.com/spreadsheets/d/1fpkamu1VzEpX8dZqecygW1GflKyvdY2975Y0d9SUt04/htmlview?usp=sharing#gid=0)
- MathHunter calculator and set builder by Pilgrim2092
- [Monster Hunter Wilds Motion Values](https://docs.google.com/spreadsheets/u/0/d/1I8j9nM7xWXDd2n9WMZTitSGkFe8R89SqHr0sEjoR4Fs/htmlview#)
- Sasch’s “Intro to High Level Setbuilding” video
- [Monster Hunter Gathering Hall Discord](https://discord.gg/monsterhunter)

The remaining outbound URLs are available in the [source document's Resources section](https://docs.google.com/document/d/1vAn8fTDPXB4OZg6GEKXOuDjB22NCiCMhx70OMauzX70/edit?tab=t.2nwzosd6gweo).

## 10. Acknowledgements

- Thanks to the people in the Gunlance channel of the Monster Hunter Gathering Hall Discord, with special thanks to plunk6091, for feedback and information.
- Thanks to the Wiggler Project for providing data, tools, and this guide format.
