---
title: "Wilds patch notes and motion values"
description: "Monster Hunter Wilds • Wilds patch notes and motion values"
publication:
  status: available
---

Browse all 31 versions in [Capcom’s English (US) archive](https://info.monsterhunter.com/wilds/update/en-us/). Each entry lists the platforms Capcom identifies for that release. Steam announcements provide additional detail. Driver recommendations apply to Steam only.

## Update history

| Update | Capcom notes | Motion values |
| --- | --- | --- |
| 1.043 series | [Ver. 1.043 (2 versions)](/wilds/patches/1-043/) | [Unchanged in exports](#mv-verification) · Switch 2 unverified |
| 1.042 series | [Ver. 1.042 (4 versions)](/wilds/patches/1-042/) | [Unchanged in exports](#mv-verification) |
| February update | [Ver. 1.041 (4 versions)](/wilds/patches/1-041/) | [Compare MVs](/wilds/patches/mv-041/) |
| Title Update 4 | [Ver. 1.040 (6 versions)](/wilds/patches/1-040/) | [Compare MVs](/wilds/patches/mv-040/) |
| Title Update 3 | [Ver. 1.030 (5 versions)](/wilds/patches/1-030/) | [Compare MVs](/wilds/patches/mv-030/) |
| August update | [Ver. 1.021 (4 versions)](/wilds/patches/1-021/) | [Compare MVs](/wilds/patches/mv-021/) |
| Title Update 2 | [Ver. 1.020 (3 versions)](/wilds/patches/1-020/) | [Compare MVs](/wilds/patches/mv-020/) |
| Street Fighter 6 collaboration | [Ver. 1.011 (1 version)](/wilds/patches/1-011/) | [Compare MVs](/wilds/patches/mv-011/) |
| Title Update 1 | [Ver. 1.010 (2 versions)](/wilds/patches/1-010/) | [Compare MVs](/wilds/patches/mv-010/) |

## MV verification

**1.042 and 1.043.00.00** — All 30 fields checked across 1,431 attack records in the community exports match [dtlnor’s 1.041 player data](https://github.com/dtlnor/mhws-rcol-record/tree/90ed7dd76b11a165f1d8ed5685e4dd82999d4f13/Player). This includes 1,314 weapon and ammo records across all 14 weapons and 117 shared player records. No IDs were added or removed.

**1.043.00.02 · Nintendo Switch 2 only** — No matching Switch 2 export was available. [Capcom’s notice](https://info.monsterhunter.com/wilds/update/en-us/Ver.1.043.00.02.html) lists a Chapter 3-1 progression fix. It gives no MV data.

### How the values were checked

The later snapshots come from [dzxrly’s MHWS-in-json](https://github.com/dzxrly/MHWS-in-json), using the base game branch. Dates identify the exports. They do not establish a separate dump for every hotfix or console.

- **1.042** — The [July 12](https://github.com/dzxrly/MHWS-in-json/commit/982e45f), [August 4](https://github.com/dzxrly/MHWS-in-json/commit/f27a0aa), [August 7](https://github.com/dzxrly/MHWS-in-json/commit/83d4cf2) and [August 25](https://github.com/dzxrly/MHWS-in-json/commit/7155a53) snapshots have identical contents across 133 player collision files. By [October 27](https://github.com/dzxrly/MHWS-in-json/commit/1eef3ea), 17 files differed. All 984 distinct attack records in those files still matched.
- **1.043** — All 133 files matched October in the [December 3 base game export](https://github.com/dzxrly/MHWS-in-json/commit/be1c8b5). The [December 14 refresh](https://github.com/dzxrly/MHWS-in-json/commit/466ace4) added two empty collision files with no attack records.

Each comparison matches the collision filename and request set ID to dtlnor’s group and RSID. Repeated IDs with identical values count once. For example, the JSON field `_Attack` corresponds to the CSV column `Attack`. Where the exports format enumerations differently, the comparison uses their numeric IDs.

### Fields that matched

All 30 fields were present for every matched record. The names below use dtlnor’s CSV headers.

- **Damage and attack type** — `Attack`, `FixAttack`, `DamageTypeFixed`, `ActionTypeFixed`, `GuardType`, `IsNoCritical`
- **Element and status** — `AttackAttrFixed`, `AttrLevel`, `AttrValue`, `AttackCond`, `CondValue`, `UseStatusAttackPower`, `UseStatusAttrPower`, `StatusAttrRate`, `StatusConditionRate`
- **Stun, parts and wounds** — `StunDamage`, `PartsBreakRate`, `ParryDamage`, `RideDamage`, `TearScarDamageRate`, `RawScarDamageRate`, `OldScarDamageRate`
- **Sharpness** — `CustomKireajiReduce`, `IsNoUseKireaji`, `IsCustomKireajiReduce`, `IsForceUseKireajiAttackRate`
- **Multi-hit timer and skill flags** — `MultiHitTimer`, `IsSkillHien`, `UseSkillAdditionalDamage`, `UseSkillContinuousAttack`

The timer alone cannot establish how many hits connect. Animation timing, collision shapes, external damage curves and final in-game damage remain unverified.

## Motion value sources

A motion value (MV) scales the raw damage of a hit. Comparisons through 1.041 use dtlnor’s player attack exports and show the exact versions compared. [Launch comparison from 1.000 to 1.001](/wilds/patches/mv-001/) precedes Title Update 1.

[Named attack comparisons](/wilds/patches/moves/) include the Great Sword, Long Sword and Hunting Horn histories and the multi-weapon workbooks. The tables distinguish source versions from the patches where individual changes may have shipped.

### Reading the comparisons

Snapshot gaps follow version numbers, which can differ from release order across platforms. For this check, a label such as 1.021 represents the start of that series (1.021.00.00). It does not establish the build used for the export. “Release” retains the workbook’s label.

Capcom’s wording establishes which moves the announcement names. The numbers come from the linked sheets and exports. A shared label, internal attack ID or matching direction alone cannot confirm every variant, condition or patch date. The source checks cover the cited editions at review time. Later edits to live pages or workbooks require a fresh comparison.
