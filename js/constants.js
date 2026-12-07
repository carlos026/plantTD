// constants
// The game logic was designed for 15px tiles. MAP_SCALE enlarges the map on
// screen while keeping the grid (MAP_W x MAP_H) and paths identical: every
// pixel-based logic value (tile size, speeds, ranges) is multiplied by it.
const BASE_TILE = 15;
const TILE_H = 30;
const TILE_W = 30;
const MAP_SCALE = TILE_W / BASE_TILE;
const TILE_EPSILON = 1e-9;
const MINION_SIZE = 35; // sprite and HP bar width of regular enemies, in px
const BOSS_SIZE = 60;
const MAP_H = 23;
const MAP_W = 60;
// Scale of the buttons, shop, status bar and info panels
const HUD_SCALE = 1.5;
// Unscaled HUD size in px: strip below the map (gap + content + margin) and
// panel column right of the map (gap + .character-info box + margin)
const HUD_STRIP_HEIGHT = 210;
const HUD_PANEL_WIDTH = 264;
// Expose the sizes to board.css
document.documentElement.style.setProperty("--hud-scale", HUD_SCALE);
document.documentElement.style.setProperty("--map-width", MAP_W * TILE_W + "px");
document.documentElement.style.setProperty("--map-height", MAP_H * TILE_H + "px");
const MAX_TURRET_LEVEL = 8;
const HOTKEY_TURRET_COUNT = 10; // keys 1..9 buy the 1st..9th shop turret, 0 the 10th
const TURRET_OFFSET = 148;
const TURRET_GAP = 5;
const TURRET_D = 40;
// Offset from a placed turret's position (tile top-left) to its center
const TURRET_CENTER = TILE_W / 2;
const SHOOT_COOLDOWN = 30;
const STORM_OVERHEAT_MAX = 200;
const STORM_OVERHEAT_PER_SHOT = 1;
const STORM_OVERHEATED_COOL_MULT = 2; // overheated cooling is this many times slower than idle cooling
const ARCHERY_CRIT_CHANCE = 35;
const MISSILE_CRIT_CHANCE = 20;
const LASER_CRIT_CHANCE = 30;
// Blizzard - Snow King branch: freezes stack on the enemy; at BLIZZARD_STUN_STACKS it is stunned for BLIZZARD_STUN_DURATION ticks
const BLIZZARD_STUN_STACKS = 5;
const BLIZZARD_STUN_DURATION = 100;
// Flamethrower - Firestorm branch: Burning removes BURN_HP_PCT % of the enemy's max HP
// after BURN_DURATION ticks (100 ticks = 1 s); BURN_WEAK_HP_PCT % on enemies weak to the flamethrower
const BURN_DURATION = 500;
const BURN_HP_PCT = 5;
const BURN_WEAK_HP_PCT = 10;
// Toxic branches: Corrosive poison damage multiplier (base at level 5, plus per level above it); Contamination spread radius
const CORROSIVE_POISON_BASE_MULT = 2;
const CORROSIVE_POISON_PER_LEVEL = 0.75;
const TOXIC_SPREAD_RADIUS_TILES = 5;
// Storm Cannon - Chaotic Tempest branch: damage bonus (1 = +100%) applied when the branch is picked
const STORM_TEMPEST_DAMAGE_BONUS = 30;
// Missile Turret: ammo cost and reload time (ticks) of a bought missile
const MISSILE_AMMO_COST = 50;
const MISSILE_RELOAD_TICKS = 500;
// Missile - Auto Reload branch: faster reload and bigger magazine (multiplier over the level's max ammo)
const AUTO_RELOAD_TICKS = 250;
const AUTO_RELOAD_AMMO_MULT = 1.5;
// Missile - Heavy Payload branch: explosion radius (tiles, +10% per level above 5) and damage multiplier of the main target
const HEAVY_PAYLOAD_RADIUS_TILES = 2.5;
const HEAVY_PAYLOAD_MAIN_MULT = 2;
// Rail Cannon branches: share of the normal per-level cooldown improvement kept after level 5, and the fixed Annihilator stun (ticks)
const RAIL_PULVERIZER_COOLDOWN_IMPROVE = 0.8;
const RAIL_ANNIHILATOR_COOLDOWN_IMPROVE = 0.15;
const RAIL_ANNIHILATOR_STUN = 400;
// Archery - Hawkeye branch: every arrow crits; range is cut by this share once, when the branch is picked
const HAWKEYE_CRIT_CHANCE = 100;
const HAWKEYE_RANGE_PENALTY = 0.2;
// Archery - Advanced Crossbow branch: multiplier over the shot cooldown (below 1 = faster)
const CROSSBOW_COOLDOWN_MULT = 0.7;
// Pulse Scanner: detects camouflaged enemies (they stay revealed for PULSE_REVEAL_TICKS after a pulse, 100 ticks = 1 s).
// Level 5 branches give nearby towers a bonus (%), indexed by scanner level; levels below 5 have no branch and no bonus.
const PULSE_REVEAL_TICKS = 150;
const PULSE_AMPLIFIER_RANGE_BONUS = { 5: 10, 6: 13, 7: 16, 8: 20 }; // range (%)
const PULSE_OVERDRIVE_CRIT_BONUS = { 5: 5, 6: 7, 7: 9, 8: 12 };     // crit chance (percentage points)
const SNIPER_CRIT_CHANCE = 10; // Machine Gun - Sniper branch
// Root Tower (2x2 tiles, unlocked by eating 6 seeds on the Progression screen). At the start of every wave it
// either doubles a nearby tower's damage, plants a root barrier on the path or (Root Devourer) absorbs a nearby
// tower. Every effect lasts until that wave ends. ROOT_SKILL_CHANCE: % chance the skill triggers each wave (always).
const ROOT_SKILL_CHANCE = 100;
const ROOT_BUFF_DAMAGE_MULT = 2;
const ROOT_BARRIER_CHARGES = Infinity;    // enemies a barrier can trap before it is used up (every enemy, bosses included)
// If every enemy left in the wave is trapped and their total HP has not gone down for this many ticks
// (no tower can reach or hurt them), the roots let go so the wave can still end (500 = 5 s)
const ROOT_STALL_RELEASE_TICKS = 500;
const ROOT_DEVOURER_DAMAGE_MULT = 3;      // damage of the absorbed tower
const ROOT_DEVOURER_STUN_CHANCE = 5;      // % per hit, never on stun immune enemies
const ROOT_DEVOURER_STUN_TICKS = 100;     // 1 s
// A devoured Chaotic Tempest never overcharges, so it would fire its full-range discharge every 0.1 s:
// it waits at least this many ticks between discharges instead (300 = 3 s)
const ROOT_DEVOURER_TEMPEST_MIN_COOLDOWN = 300;
const MIN_SPAWN_INTERVAL = 40;
const MAX_SPAWN_INTERVAL = 160;
const BOSS_LIVES_COST = 5;
const CRIT_POPUP_THROTTLE_MS = 300;

// move direction
const MOVE_N = 1;
const MOVE_S = -1;
const MOVE_E = 2;
const MOVE_W = -2;
const MOVE_END = -99;