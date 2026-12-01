# Plant TD — Tower Defense Game

A browser-based tower defense game built with vanilla JavaScript, HTML5, and CSS3. No installation required — just open `index.html` (or serve the folder locally) and play.

## Gameplay

Strategically place turrets on the map to stop waves of incoming enemies from reaching the exit. Earn cash by defeating enemies and spend it on new towers, upgrades, and missile ammo. Survive all **30 waves** — including boss waves every 10th round — to complete the map.

**Core loop:**
- Pick a map from the **map selection screen**
- Press **START**, then buy a turret from the shop and drag it onto any non-road tile
- Click a placed turret to upgrade it, sell it, choose its target priority, or manage its special features
- Clear wave 30 to complete the map, earn Golden Seeds, review your stats on the **Victory** screen and return to map selection

You start every map with **$100** and **15 lives**.

## Runs & Map Flow

A **run** is a sequence of maps played in the same browser session:

- When a map is completed (wave 30 cleared), the [Victory screen](#victory-screen) shows the map's stats. Pressing **CONTINUE** returns to `index.html` and opens the map selection screen automatically — no need to log in again.
- The **run score carries over** from map to map and is shown on the map selection screen.
- **Each map can only be played once per run.** Completed maps are marked **✔ Completed** and can't be selected again.
- Click **↻ NEW RUN** on the map selection screen to reset the run score and played maps (your profile, record and seeds are kept).
- The run lives in `sessionStorage`: closing the tab starts a fresh run.
- A **game over never completes a map** — not even on wave 30. You can press START to retry the same map.
- **↩ MAP SELECTION** on the [CONFIG screen](#settings-config) abandons the current map: its score is discarded, but the map stays playable and the run keeps its score and played maps.

### Victory Screen

Completing a map opens a **VICTORY** screen with the map name and difficulty and, animated with a count-up:

- **Score** — the run score after this map
- **Kills** — enemies killed on this map
- **Total damage** — damage dealt by every tower placed on the map, sold ones included
- **Best turret** — the tower with the most damage, its level and its share of the total damage

## Maps

Seven themed maps (one of them secret), each with its own road layout, soundtrack, procedural artwork and special enemy.

| # | Map | Theme | Road | Special enemy |
|---|---|---|---|---|
| 1 | Night Forest | Moonlit forest, pines and fireflies | Cobblestone | Special Tank |
| 2 | Wasteland | Dry desert, cacti and cracked earth | Dirt with tyre tracks | Mecha |
| 3 | Swamp | Murky water, reeds and glowing mushrooms | Wooden boardwalk | Forest Tank |
| 4 | Inferno | Molten rock and glowing lava cracks | Basalt with embers | Fire Tank |
| 5 | Void | Dark space, nebulae and purple crystals | Void stone with energy line | Dark Tank |
| 6 | Iceland | Snowfields, ice cracks and snowy pines | Frozen ice | Ice Mecha |
| 7 | Tropical Rainforest *(secret)* | Dense jungle of palms, ferns, flowers and leaf litter | Mossy dirt with roots | — (uses the Special Tank until the Juggernaut, #57) |

Map 1 is unlocked from the start; maps 2–6 are unlocked with Golden Seeds (see [Progression](#progression--unlocks)).

**Tropical Rainforest** is a secret map: it is not sold with seeds and stays hidden (map selection and Progression) until you own both **Endless Mode** and the **Archery Turret**. Then it appears on map selection, free to play, and only **Endless** can be chosen on it. Its road enters and leaves through the left edge and crosses itself at one tile, so enemies pass it twice (east, then north) and towers covering the crossing hit them on both passes. Spawn points other than the top-left are set in `MAP_STARTS` in `js/map.js`.

### Map Graphics

The map is rendered once onto a `<canvas>` placed behind the (transparent) tile grid, so the visuals never affect game logic:

- Organic ground with soft colour patches, fine texture and a subtle placement grid
- A continuous road with borders, shadows, rounded corners and a per-theme texture
- Decorations placed at least 2 tiles away from the road, plus ambient particles, lighting and a vignette
- Pulsing markers on the enemy **spawn** and **exit** points

All details are procedural but seeded by map id, so each map always looks the same. Themes are configured in `THEMES` inside `js/map-renderer.js`.

## Tutorial

New players get a short **interactive tutorial** on their first map. It highlights each element of the screen and waits for real actions:

1. Welcome
2. Status bar (Cash, Lives, Wave)
3. Press **START** *(waits for you)*
4. Buy and place a tower *(waits for you)*
5. Shop info button ⓘ
6. Click your tower *(waits for you)*
7. Upgrade / Sell panel
8. Final tips (enemy info, DMG STATS, Golden Seeds, Progression)

The wave is paused automatically on reading-only steps. The tutorial can be skipped at any time, and once finished or skipped it never shows again for that profile (profiles created before the tutorial existed skip it).

## Towers

All towers can be upgraded up to **level 8**. Damage and range are always whole numbers. A range circle is shown while placing a tower and when its panel is open.

| Tower | Cost | Crit chance | Description |
|---|---|---|---|
| Machine Gun | $20 | — | Very fast fire rate — 2× damage vs airplanes |
| Laser | $100 | 30% | Mid-range precision — 2× damage vs airplanes |
| Flamethrower | $400 | — | Short-range damage — no effect on airplanes |
| Blizzard | $600 | — | Area attack that freezes every enemy in range |
| Toxic | $800 | 20% | Long range, applies damage-over-time poison |
| Storm Cannon | $1000 | — | Long-range electric bursts — see [Overheat](#storm-cannon-overheat) |
| Rail Cannon | $1500 | 30% | Extreme single-target damage, stuns enemies — 2× damage vs airplanes |
| Missile Turret | $2000 | 20% | Prioritizes airplanes; homing missiles with an ammo queue — see [Missile Ammo Queue](#missile-ammo-queue). **5× damage vs airplanes** |
| Archery Turret | $250 | **35%** | Homing arrows with unlimited ammo — see [Archery Multi-Shot](#archery-multi-shot) |
| Pulse Scanner | $500 | — | Support tower, **no damage**: a spinning antenna whose radar pulse reveals camouflaged enemies — see [Pulse Scanner](#pulse-scanner) |
| Root Tower 🔒 | $5000 | — | Support tower, **no damage**, takes **2×2 tiles**: at the start of every wave it doubles a nearby tower's damage or traps enemies with a root barrier — see [Root Tower](#root-tower) |

Missile and Archery are **locked** at first and must be unlocked in Progression. The Pulse Scanner is available from the start (it is the only answer to the [Stealth Tank](#stealth-tank)). The Root Tower is a secret: it unlocks after eating 6 seeds with the **Eat seeds!** button on the Progression screen.

### Target Priority

Every tower except Blizzard (which hits every enemy in range) and the Pulse Scanner (which deals no damage) has a **Target** selector in its upgrade panel. Each tower keeps its own setting; new towers start on **First**.

| Mode | Shoots at |
|---|---|
| First | The enemy closest to the end of the path |
| Last | The enemy farthest from the end of the path |
| Max HP | The enemy with the highest HP |
| Min HP | The enemy with the lowest HP |

- Path position is the **distance actually walked along the road** (not the straight-line distance to the exit), so slowed or stunned enemies are ranked correctly.
- HP is the enemy's current HP; shields are not counted.
- Only enemies the tower can hurt are considered: immune enemies are skipped, the Flamethrower ignores airplanes, and the Missile Turret still prioritises airplanes, applying the mode among them.
- The Archery Turret sorts all its targets (1–3 arrows) by the selected mode.
- The mode can be changed at any time, also while paused.

### Critical Hits

When a hit is critical, a floating **"<damage> Critical!"** label pops above the enemy and fades out (can be turned off on the [CONFIG screen](#settings-config)). The number is the **final** damage dealt (after airplane and special-enemy multipliers), rounded. For Missile and Archery the label appears when the projectile **lands**. To avoid clutter, each enemy shows at most one label every 300 ms (the damage itself is always applied).

### Storm Cannon Overheat

The Storm Cannon generates heat with every shot and cools down between shots (faster when idle and at higher levels).

- When overheat reaches **100%**, the tower **shuts down** (it is no longer destroyed): it stops shooting, turns grey with a red glow and its heat bar blinks.
- While shut down it cools **2× slower** than normal idle cooling (`STORM_OVERHEATED_COOL_MULT`) and only comes back online at **0%**.
- The upgrade panel shows `100% (Overheated)` while it is shut down.
- From **level 5** onward, an **On/Off** toggle lets you stop shooting manually to cool the tower safely.

### Missile Ammo Queue

The Missile Turret uses a limited ammo pool. Instead of buying one reload at a time, you can **queue up to 5 missiles** for production — similar to training units in strategy games. Each missile costs **$50** and takes time to load. The upgrade panel shows 5 slots:

- **Active slot** (bright gold, fill bar rising): missile currently being loaded
- **Queued slots** (dim gold 🚀): missiles waiting in line
- **Empty slots** (dark): available queue space

The buy button is disabled when the queue is full or when ammo + queue would exceed the tower's maximum capacity (5 at level 1, up to 18 at level 8).

### Archery Multi-Shot

The Archery Turret fires homing **arrow projectiles** (`arrowShot.png`) that fly to the target and deal damage on impact, with an impact burst effect. It has no ammo limit; its strength lies in critical hits and multi-targeting:

- **Level 1–4:** fires at a single target
- **Level 5–7:** fires at **2 targets** simultaneously
- **Level 8:** fires at **3 targets** simultaneously

### Pulse Scanner

A support tower that **deals no damage**. It is drawn with two sprites: a fixed base (`img/tw/pulse.png`) and an antenna (`img/tw/antenna.png`) centered on it. Only the antenna spins, constantly from the moment the scanner is placed (it stops while the game is paused). It pulses every 1.1 s at every level — upgrading it only grows its range. While a **camouflaged enemy** is in range (ordinary enemies don't trigger it) it sends out a radar pulse (a green ring, like the Blizzard frost wave) that **reveals camouflaged enemies**. A revealed enemy stays visible for 1.5 s (`PULSE_REVEAL_TICKS`), longer than the time between pulses, so everything inside the range stays detected.

- **Camouflaged enemies** (an enemy profile with `stealth: true`, like the [Stealth Tank](#stealth-tank)) **cannot be targeted or hit by any tower** — including the Blizzard frost wave — until a scanner reveals them.
- **Range:** base 4 tiles (Blizzard Tower − 1 tile). It grows with every level exactly like the Blizzard's, so it is always 1 tile shorter.
- **Pulse interval:** `120 - level × 10` ticks (1.10 s at level 1, 0.40 s at level 8).
- At **level 5** it picks a path. The bonus goes to every other tower inside the scanner's range (they get a green glow, and the bonus shows in their upgrade panel):

| Level | Pulse Amplifier — range | Pulse Overdrive — crit chance |
|---|---|---|
| 5 | +10% | +5% |
| 6 | +13% | +7% |
| 7 | +16% | +9% |
| 8 | +20% | +12% |

- Overdrive adds **percentage points** to the tower's own crit chance (towers with no crit chance get that chance outright; a critical adds the base damage once more). The Blizzard Tower has no crit mechanic, so it gains nothing from Overdrive.
- Bonuses of several scanners **don't stack**: each tower keeps the strongest one covering it. Scanners are never boosted themselves.

### Root Tower

A secret support tower (`img/tw/root-tower.png`) that **deals no damage** and takes **2×2 tiles**. All four tiles must be off the road and free. Range is 4 tiles from the middle of the tree, growing by `0.02` per upgrade like other towers. It never shoots: at the **start of every wave** it always uses one of its skills (picked at random among those possible right now; the chance is `ROOT_SKILL_CHANCE`, set to 100%). It skips a wave only when no skill is possible, for example no tower in range and no road in range. **Every effect lasts until that wave ends.** A green popup above the tree says what it did.

- **Buff:** doubles the damage of a tower in range (it glows green). Upgrades bought during the wave still add to the tower's normal damage.
- **Root barrier:** plants a root on a road tile in range. **Every** enemy that walks onto it is trapped (speed 0) until the wave ends, including bosses, airplanes and stun-immune enemies. A Medic Truck can't cleanse it. Safety net: if every enemy left in the wave is trapped and their total HP (shield included) hasn't gone down for 5 s, because no tower reaches or hurts them, the roots let go so the wave can still end (`ROOT_STALL_RELEASE_TICKS`).

| Path (level 5) | Skill chance | Skills |
|---|---|---|
| Base (levels 1–4) | 100% | Buff 1 tower **or** root barrier |
| Ancient Grove | 100% | Buffs **2** towers every wave (no barriers) |
| Root Devourer | 100% | Root barrier **or** devour a tower |

**Devour (Root Devourer):** a tower in range is **sacrificed for good** (it never comes back) and the Root Tower fights as that tower until the wave ends. The devoured tower is drawn in the middle of the tree.

- It keeps the devoured tower's attack pattern, branch, level and target mode (e.g. Blizzard freezes everything, Toxic poisons, Chaotic Tempest hits every enemy).
- Its damage is **×3** the devoured tower's normal (unbuffed) damage. It always uses the **Root Tower's range**, and Pulse Scanner bonuses don't change it.
- Every hit has a **5% chance to stun for 1 s**, rolled per enemy hit (each target of a multi-target shot, each enemy in a Blizzard wave, on impact for missiles and arrows). Stun immunity is respected (airplanes, bosses, `immuneStun` enemies), and a longer stun already running is never shortened.
- A devoured **Missile Turret** needs no ammo, and a devoured **Storm Cannon** never overheats. A devoured **Chaotic Tempest** therefore waits at least **3 s** between discharges (`ROOT_DEVOURER_TEMPEST_MIN_COOLDOWN`); otherwise it would hit every enemy in range every 0.1 s.
- Its damage counts for the Root Tower in DMG STATS and on the results screen. Selling the Root Tower mid-wave ends the effect early.

Tuning lives in `js/constants.js` (`ROOT_*`).

## Enemies

| Enemy | Appears | Speed | Notes |
|---|---|---|---|
| Minion | Wave 1+ | 1.0 | Standard enemy |
| Stealth Tank | Wave 11+ (20% of non-airplane spawns) | 1.10 | Camouflaged — see [Stealth Tank](#stealth-tank) |
| Airplane | Waves 11–29 (50% of spawns) | 3.0 | Immune to stun; freeze slows to 1.0; immune to Flamethrower; 2× damage from Machine Gun, Laser and Rail Cannon; **5× damage** from Missile Turret |
| Special enemy | Waves 21–29 (30% of non-airplane spawns) | varies | Depends on the map — see below |
| Boss | Waves 10 and 20 | 1.0 | Single enemy, high reward |
| Map Boss | Wave 30 | varies | Boss version of the map's special enemy — see below |

Enemies leave the spawn at **random intervals** (0.4 s – 1.6 s, configured by `MIN_SPAWN_INTERVAL` / `MAX_SPAWN_INTERVAL`), so waves arrive in irregular groups instead of a fixed rhythm.

Click any enemy (also while paused) to open the **Enemy Info** panel with its name, HP (and shield) and speed.

### Stealth Tank

Appears from **wave 11** (every map): **20% of the non-airplane enemies** (same share as the Medic Truck). Same HP as a regular tank, speed **1.10**, costs 1 life if it escapes (`STEALTH_ENEMY` in `js/minion.js`).

- **Camouflaged:** no tower can target or hit it until a [Pulse Scanner](#pulse-scanner) reveals it, so a defense without a scanner lets every Stealth Tank walk through.
- It plays `sound/hide.wav` when it leaves the gate.
- Its sprite is `stealth-tank-onstealth.png` while hidden and slowly crossfades (0.9 s) to `stealth-tank.png` when a scanner detects it, and back when the detection runs out.
- **Wave 10 notice:** when the wave 10 boss is over, a dialog pauses the game and introduces the enemies of wave 11 (Stealth Tank, Medic Truck, Jet) with tips on where to place the Pulse Scanner. Close it with **GOT IT**, **Enter** or **Esc** to resume.
- The Wave Preview panel lists the Stealth Tank from wave 11.

### Map Special Enemies

Each map has its own special enemy, defined in `SPECIAL_ENEMIES` (`js/minion.js`).

| Map | Enemy | Speed | HP | Immune to | Damage taken | Lives lost on escape |
|---|---|---|---|---|---|---|
| Night Forest | Special Tank | 1.5 | 1× | Freeze, Stun | **2×** from all towers | 1 |
| Wasteland | Mecha | 0.5 (0.25 frozen) | **2×** | Stun | 1× | 1 |
| Swamp | Forest Tank | 1.0 | 1× | — | **½** from all towers, **4×** from Flamethrower | 1 |
| Inferno | Fire Tank | 1.0 | 1× | Flamethrower | **200×** from Blizzard | **2** |
| Void | Dark Tank | 1.0 | 1× + shield | Freeze, Stun | 2× on the shield | 1 |
| Iceland | Ice Mecha | 0.5 | **2×** | Freeze, Stun | 1× | 1 |
| Tropical Rainforest | Juggernaut | 1.0 | 1× | — | **Critical hits only** | **3** |

- **Dark Tank shield:** spawns with a shield equal to its HP. Damage hits the shield first at 2×; any excess carries over to HP at 1×. If the tank survives **10 seconds** after losing its shield, the shield is fully restored. A purple glow shows when the shield is up.
- Towers a special enemy is immune to (e.g. Flamethrower vs Fire Tank) ignore it and pick another target.
- **Juggernaut** (Tropical Rainforest): boss-sized and only hurt by critical hits. Non-critical shots, poison, burning and Blizzard deal nothing, so Archery (Hawkeye always crits) and the Pulse Overdrive crit bonus are the counters. It is immune to every status effect (freeze, stun, poison, burning). It first spawns on **wave 21** and exists on Tropical Rainforest only: the other maps' Endless mixes never include it. Its wave 30 boss, the **Advanced Juggernaut**, costs **12** lives if it escapes and is guaranteed at wave 30. From wave 40 on, every boss wave (40, 50, 60…) of this map is a special boss picked at random among all of them (the Advanced Juggernaut included).
- Mecha and Ice Mecha use their own sprites (`mechaw-up.png`, `mecha-up.png`); the other special enemies use the special sprite with a per-map colour tint.

### Bosses

- **Every boss is immune to stun.**
- **Every boss costs 5 lives** if it escapes, multiplied by its own life cost — the **Fire Tank Boss** (Inferno) costs **10 lives**.
- The **wave 30 boss** is the boss version of the map's special enemy (e.g. *Mecha Boss*, *Dark Tank Boss*) and inherits all of its traits, including the HP multiplier, immunities, damage multipliers and shield.

## Status Effects

| Effect | Minion | Airplane | Special enemies |
|---|---|---|---|
| Freeze | Slows to 0.5 | Slows to 1.0 | Per enemy (Mecha slows to 0.25; immune: Special Tank, Dark Tank, Ice Mecha) |
| Stun | Fully stops | Immune | Per enemy (immune: Special Tank, Mecha, Dark Tank, Ice Mecha) — bosses are always immune |
| Toxic | 40 dmg/tick | 40 dmg/tick | 40 dmg/tick × the enemy's damage multiplier |

## Enemy HP Scaling

| Waves | HP |
|---|---|
| 1–5 | `64 + 2^(wave + 4)` |
| 6–10 | `2^(wave + 2) × 1.3` |
| 11–15 | `2^wave` |
| 16–17 | `2^wave × 0.6` |
| 18–20 | `2^wave × 0.4` |
| 21–29 | `200000 × 1.09^(wave − 21)` |
| Boss wave 10 | `2^wave × 15` |
| Boss wave 20 | `2^wave` |
| Boss wave 30 | 2,500,000 × the map enemy's HP multiplier |

Airplanes share the regular minion HP for their wave. Special enemies multiply it by their own HP multiplier.

## Wave Structure

| Wave | Enemies | Count |
|---|---|---|
| 1–9 | Minions | random, by difficulty |
| 10 | Boss | 1 |
| 11–19 | Minions + Airplanes | random, by difficulty |
| 20 | Boss | 1 |
| 21–29 | Minions + Airplanes + map special enemy | random, by difficulty |
| 30 | **Map Boss** | 1 |

## Difficulty

After clicking **PLAY** on a map you choose its difficulty. It stays fixed for the whole map and is shown (read-only) on the **CONFIG** screen.

| Difficulty | Enemy HP | Enemy speed | Enemies per wave | Score |
|---|---|---|---|---|
| Easy | −25% | −25% | 8–12 | 1 point per 2 kills, half boss and map-completion score |
| Normal | — | — | 12–16 | as in the Rewards table |
| Hard | +25% | +25% | 15–20 | 2 points per kill, double boss and map-completion score |
| Very Hard 🔒 | +50% | +35% | 20–25 | 2.5 points per kill (5 per 2 kills), 2.5× boss and map-completion score, **+2 Golden Seeds** on completion |

Very Hard is locked at first and must be unlocked in [Progression](#progression--unlocks).

The HP and speed changes apply to every enemy, including airplanes, special enemies and bosses.

### Endless Mode 🔒

A challenge mode listed on the difficulty screen, unlocked in [Progression](#progression--unlocks) for **1 Golden Seed**. The map never ends: you play until you run out of lives.

- Starts with **Normal** stats (12–16 enemies per wave, normal score).
- Every 10 waves enemies get **+10% HP** and **+5% speed**, stacking (waves 11–20: +10% / +5%, waves 21–30: +20% / +10%, ...).
- Every 10th wave is still a boss wave. After wave 20, special enemies from **any** map can show up.
- Every 30 waves (30, 60, 90, ...) a **random map boss** spawns.
- Starting with wave 30, every boss wave (30, 40, 50, ...) defeated has a **50% chance** of granting **+1 Golden Seed** right away, with an on-screen notification.
- On defeat a **GAME OVER** results screen shows the score, kills, total damage, best turret, **wave reached** and **Golden Seeds earned**.
- The Endless score counts toward your record but not toward the run score, and the map is not marked as completed.

## Rewards

| Event | Cash | Score |
|---|---|---|
| Minion / airplane / special enemy killed | `(wave + 1)²` | +1 |
| Boss killed | `(wave + 1)³` | +8 |
| Map completed | — | +100 and **+1 Golden Seed** |

Scores shown are for Normal difficulty (see [Difficulty](#difficulty)).

## Progression & Unlocks

Golden Seeds are spent on the **PROGRESSION** screen (from map selection) to permanently unlock content for your profile:

| Item | Cost |
|---|---|
| Wasteland, Swamp, Inferno, Void, Iceland (each) | 1 seed |
| Archery Turret | 1 seed |
| Missile Turret | 3 seeds |
| Very Hard difficulty | 2 seeds |

Only unlocked towers appear in the in-game shop. Costs are configured in `js/unlock-catalog.js`.

The Progression screen also has an **Eat seeds!** button. Each click eats one Golden Seed and shows a message balloon. After the 6th seed the button disappears for good and the secret [Root Tower](#root-tower) is unlocked.

Owning the Root Tower also changes the menus:

- **Menu music:** `sound/MainMenuTheme.mp3` starts the moment the tower is unlocked. It loops on the menu screens (map selection, Progression, difficulty) until a level is selected, then the level's own soundtrack takes over. It follows the **Music** volume setting. If the browser blocks autoplay (for example right after a page reload), it starts on the first click or key press.
- **Green theme:** the screens switch from bluish to greenish tones (the `body.root-theme` class in `board.css`), in the menus and in game.

## Pausing

Pausing stops the enemies and turrets, but you can still:

- Buy and place new towers
- Upgrade and sell towers
- Queue missile ammo
- Change a tower's target priority or toggle the Storm Cannon
- Inspect enemies (Enemy Info panel)

The status bar (cash) updates immediately while paused.

Once a wave is started, the **START** button becomes **PAUSE**: click it to pause or resume.

## Damage Stats

**DMG STATS** opens a live panel with the total damage dealt by each tower type on the current map, shown as bars sorted from highest to lowest.

## Wave Preview

**WAVE PREVIEW** (hotkey **G**) opens a panel, in the same place as DMG STATS, with what the next wave brings (wave 1 before the game starts): enemy count, and for each enemy type its HP, speed, special traits and the chance of showing up. The exact mix of Jets and special enemies is only rolled when the wave starts, so they are listed with their chance. Boss waves show the boss, its HP and the lives it costs if it escapes.

DMG STATS, WAVE PREVIEW and the enemy info share the same space: opening one closes the others.

## Settings (CONFIG)

The **⚙️ CONFIG** button opens the settings screen:

| Setting | Description |
|---|---|
| Music volume | 0–100%, applied to the per-map soundtrack |
| Effects volume | 0–100%, applied to tower shots and missile impacts |
| Critical popups | Show/hide the floating "Critical!" labels |
| Difficulty | Read-only — the difficulty chosen for this map |
| ↩ MAP SELECTION | Leave the map (its score is discarded) |

Settings are saved in LocalStorage (`plantTD_settings`) and shared by every profile on the browser.

## Audio

Each map has its own looping soundtrack, plus sound effects for every tower. Volumes are set on the [CONFIG screen](#settings-config).

## Player Profile

On first launch a **nickname screen** appears. Enter any name (up to 20 characters) to create your profile, or reuse an existing nickname to continue where you left off.

Your profile is saved automatically in the browser's LocalStorage (`plantTD_player_<nickname>`): record, golden seeds, unlocked maps and towers, and whether the tutorial was seen. Storage goes through a `StorageAdapter`, so it can be swapped for another backend (e.g. Firebase) without touching the rest of the game.

### Player HUD

After logging in, a **Player HUD** panel appears to the right of the status bar, showing:

| Field | Description |
|---|---|
| Player | Your nickname |
| Record | Highest score ever reached across all sessions |
| Seeds | Golden seeds available to spend |

The record is updated automatically whenever your current score exceeds it.

## Mobile Support

The game scales automatically to fit any screen size. On screens smaller than the native 2196×1005 resolution, the entire game view is scaled down proportionally so it always fits without scrolling.

Touch drag-and-drop is fully supported for placing turrets:
- **Touch** a turret card to pick it up — a ghost preview follows your finger
- **Drag** to any non-road tile and **release** to place it
- A range indicator appears while dragging so you can see coverage before placing

All other interactions (upgrade, sell, start wave, pause) work with a standard tap.

## Running the Game

No build step or dependencies required.

**Option 1 — Local server (recommended):**
```bash
# Python
python -m http.server 8000

# Node.js
npx http-server
```
Then open `http://localhost:8000/index.html`. Serving the files avoids browser restrictions on `file://` pages (audio and drag-and-drop behave more reliably).

**Option 2 — Open directly:**
Double-click `index.html` in your file browser.

**Browser requirements:** Any modern browser with JavaScript and audio enabled (Chrome, Firefox, Edge, Safari).

## Project Structure

| File | Responsibility |
|---|---|
| `index.html` | Screens (nickname, map selection, difficulty, progression, settings, victory), HUD and panels |
| `board.css` | All styling and animations |
| `js/constants.js` | Global tunables (map size, spawn interval, crit chances, boss lives cost…) |
| `js/difficulty.js` | Difficulty levels (enemy HP/speed, enemies per wave, score rules) |
| `js/map.js` | Road layout of each map (`isRoad`) |
| `js/map-renderer.js` | Canvas map artwork and per-map themes |
| `js/turret.js` | Tower stats, costs, upgrades, cooldowns, target priority and critical hits |
| `js/minion.js` | Enemy stats, status effects, map special enemies and bosses |
| `js/tower-defense.js` | Game loop, waves, targeting, damage, UI screens and map flow |
| `js/settings.js` | CONFIG screen and persisted settings (volumes, critical popups) |
| `js/player-data.js` | Player profile persistence and the per-session run (`RunSession`) |
| `js/unlock-catalog.js` / `js/unlock-manager.js` | Unlockable items and purchase rules |
| `js/tutorial.js` | First-time interactive tutorial |
| `js/mobile.js` | Screen scaling and touch drag-and-drop |

## Tech Stack

- **Vanilla JavaScript (ES6+)** — no frameworks or build tools
- **HTML5** — Canvas, Drag and Drop API, Audio API, Web Storage
- **CSS3** — Variables, glassmorphism, keyframe animations

## Controls

| Action | How |
|---|---|
| Login / create profile | Enter nickname on startup screen, press **PLAY** or Enter |
| Choose map | Click **PLAY** on an unlocked, not-yet-completed map, then pick a difficulty |
| Unlock maps / towers | **PROGRESSION** button on the map selection screen |
| Start a new run | **↻ NEW RUN** on the map selection screen |
| Place tower (desktop) | Click a turret card, then drag it onto the map |
| Place tower (mobile) | Touch a card, drag, release on a tile |
| Tower info (shop) | Click the **ⓘ** button under a shop card |
| Upgrade / Sell / Ammo / Target priority | Click a placed tower |
| Enemy info | Click an enemy |
| Damage statistics | Click **DMG STATS** |
| Start wave | Click **START** |
| Pause / resume | Click **PAUSE** (the START button once a wave is running) |
| Reset | Click **↻ RESET** |
| Volume / critical popups / leave map | Click **⚙️ CONFIG** |
| Next wave preview | Click **WAVE PREVIEW** |

### Keyboard shortcuts

| Key | Action |
|---|---|
| **Space** | Start the game, then pause / resume |
| **Q** | Toggle game speed (1x / 2x) |
| **1** – **9** | Buy the matching shop tower (in shop order), then drag it onto the map |
| **W** | DMG STATS |
| **G** | WAVE PREVIEW |
| **L** | Reset (asks for confirmation) |
| **Esc** | CONFIG |
