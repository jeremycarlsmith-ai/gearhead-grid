# GEARHEAD GRID
## GDD-001 | Master Game Design Document
Version 0.1 • December 31, 2026 • Working baseline

### 1. Vision and approved direction
Gearhead Grid is a puzzle-first automotive-themed logic game. The puzzle must be compelling independently of the automotive rewards. Increasing logical complexity earns increasingly valuable rewards. Players restore and customize vehicles, earn public bragging rights and voluntarily share achievements to attract new players. Optional real-money speed parts and upgrades support monetization, not competitive superiority.

### 2. Design decision register (GOV-001)
| ID | Direction | Status |
|---|---|---|
| D-001 | Puzzle gameplay is the central experience | User confirmed |
| D-002 | Graduated complexity and increasing rewards | User confirmed |
| D-003 | Garage building and restoration | User endorsed |
| D-004 | Optional real-money speed parts and upgrades | User endorsed |
| D-005 | Public leaderboards and bragging rights | User confirmed |
| D-006 | Social sharing of accomplishments to drive downloads | User confirmed |
| D-007 | Competitive rank cannot be purchased | Proposed safeguard |
| D-008 | Transparent purchases, no paid randomized loot boxes | Proposed safeguard |
| D-009 | Clean puzzle screen; garage and store secondary | Proposed implementation |

### 3. Puzzle mechanics (GAME-001)
Existing prototype: colored regions; exactly one part per row, column and region; preinstalled clues; mark X or place part; drag marking; three incorrect placements restart the job; hint, undo, auto-X and restart. Preserve original HTML as baseline. Validate actual code and gameplay before treating prototype behavior as verified.

Proposed improvements: unique solutions, logical solvability without guessing, difficulty graded by deduction techniques, clue density and region geometry as well as board size. Optional timed challenges, no mandatory timer. Accessible region boundaries and non-color cues. Mobile-first controls.

| Proposed tier | Grid | Base GP | Reward direction |
|---|---|---:|---|
| Sunday Driver | 5x5 | 100 | Standard parts |
| Apprentice | 6x6 | 250 | Factory performance |
| Mechanic | 8x8 | 500 | Aftermarket upgrades |
| Engine Builder | 10x10 | 1,000 | High-performance parts |
| Master Technician | 12x12 | 2,000 | Rare racing parts |
| Gearhead Legend | Up to 14x14 | 5,000 | Exclusive parts |

These sizes and values are hypotheses; larger grids must remain usable on phones. Proposed completion bonuses: 100% for completion, 125% for no mistakes, 150% for no mistakes or hints. Test before adoption.

### 4. Economy (ECON-001)
Proposed two-currency system: XP earned only, used for rank and difficulty progression; GP earned or purchased, used for eligible upgrades. Reward rarity: common, uncommon, rare, epic, legendary. Reserve prestige items for skill-based unlocks. Prevent repeat-puzzle farming from distorting rankings. Establish reward balance and purchase rules before launch.

### 5. Garage (GAR-001)
Start with a rough project vehicle and a basic garage. Puzzle completion unlocks parts and visibly advances restoration. Example jobs: engine block, pistons, crankshaft, heads, intake, exhaust, transmission, suspension, wheels and paint. Completed builds unlock new projects and potentially garage bays. Proposed garage tiers: Backyard Mechanic, Speed Shop, Custom Builder, Legend. Collections: hot rods, American muscle, off-road, import tuners, European performance and classic trucks. Optional barn finds, vehicle inspection, engine sounds, build reveals and showroom. Garage never blocks core puzzle play.

### 6. Speed Shop (SHOP-001)
Optional paid customization: turbo kits ($2.99), superchargers ($3.99), wheels ($1.99), paint ($2.99), interiors ($2.99), garage packages ($9.99). Illustrative prices only. Seasonal Gearhead Pass and specialty collections are future options. Free players must retain meaningful progression. Purchases cannot grant XP or competitive advantage. Consider parental protections, clear prices, platform billing, restoration of purchases and vehicle/brand licensing.

### 7. Competition (COMP-001)
Hall of Fame: public pseudonymous rankings and player profiles. Proposed boards: lifetime XP, weekly/seasonal XP, highest difficulty, precision, daily challenge, friends and separate community garage showcase. Profiles may display featured builds, puzzles solved, perfect solves, cars built, achievements and streaks. Skill rankings must remain independent of spending and popularity. Server-verified results, anti-cheat, privacy controls and moderation are prerequisites for public launch.

### 8. Social growth (SOC-001)
Voluntary branded share cards for puzzle achievements, rankings, rare earned unlocks, streaks and build reveals. Challenge a Friend links to the same puzzle, with download fallback and challenge recovery after onboarding where supported. Future: garage tour clips, season recaps and cosmetic referral rewards. Use usernames rather than personal information; do not auto-post. Measure share rate, link clicks, installs and first-puzzle completion. Slogan candidates: Solve it. Build it. Drive it. / Every puzzle builds something legendary. / Built. Not Bought. (earned achievements only).

### 9. UX (UX-001)
Vintage speed shop meets modern mobile gaming: charcoal, brushed steel, burnt orange, cream lettering, realistic automotive illustrations. Functional colored puzzle regions with accessible alternatives. Primary navigation: Play, Garage, Speed Shop, Profile; Hall of Fame accessible from Play or Profile. Home emphasizes Continue Playing; daily puzzle and challenges secondary. Avoid clutter and intrusive purchase prompts.

### 10. Development roadmap (DEV-001)
1. Prototype baseline: preserve original and redesign HTML; audit puzzle rules, generation, unique solutions and mobile controls.
2. Core game: reliable puzzle engine, difficulty grading, tutorials, progression and local persistence; playtest.
3. Reward loop: earned XP/GP, first vehicle, visible restoration, garage inventory.
4. Connected beta: accounts, cloud saves, server-verified scores, leaderboards, privacy and anti-cheat.
5. Sharing: achievement cards, challenge links, attribution and download flow.
6. Commercial readiness: speed shop, platform billing, licensing, moderation, accessibility, security and release testing.
7. Expansion: seasons, additional vehicle collections, community showcase and optional garage tours.

### 11. QA and open decisions (QA-001)
Test puzzle uniqueness, logical difficulty, touch controls, color accessibility, save recovery, rewards, duplicate submissions, leaderboard integrity, purchase restoration and share links. Open decisions: target age, platform/stack, exact puzzle rules and difficulty curve, first vehicle, licensed versus fictional vehicles, economy and pricing, public profile defaults, launch scope and budget. No live backend, store, leaderboard or social feature is confirmed implemented by this document.

### 12. Change control
Keep this document as the master baseline. Record new decisions with ID, date, status and rationale. Distinguish approved direction, proposed design, implemented features and verified features. Update roadmap and QA when scope changes. Preserve prior versions and source HTML. Do not silently convert brainstorming into approved requirements.

### 13. D-010: Mobile-first difficulty revision (2026-12-31)
Approved working direction: standard 8x8 board, smaller tutorials, larger boards optional. Proposed clue counts by tier: 6, 4, 3, 2, 1, 0. Grade by logical deductions as well as clue count; exact thresholds remain provisional. This supersedes the escalating grid-size proposal in section 3.
