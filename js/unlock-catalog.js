var UnlockCatalog = (function () {
    var _maps = [
        { id: 1, name: "Night Forest", locked: false },
        { id: 2, name: "Wasteland",    locked: true, cost: 1 },
        { id: 3, name: "Swamp",        locked: true, cost: 1 },
        { id: 4, name: "Inferno",      locked: true, cost: 1 },
        { id: 5, name: "Void",         locked: true, cost: 1 },
        { id: 6, name: "Iceland",      locked: true, cost: 1 },
        // Secret map: not sold with seeds, so it never shows in Progression. It appears on the map
        // selection (free to play) once the player owns everything listed in `requires`.
        // `allowedDifficulties`: only these difficulties can be chosen on the map (omitted = all).
        { id: 7, name: "Tropical Rainforest", locked: false, secret: true,
          requires: { towers: ["archery"], difficulties: ["endless"] },
          allowedDifficulties: ["endless"] }
    ];

    var _towers = [
        { id: "machineGun",   name: "Machine Gun",    locked: false },
        { id: "laser",        name: "Laser",          locked: false },
        { id: "flamethrower", name: "Flamethrower",   locked: false },
        { id: "blizzard",     name: "Blizzard Tower", locked: false },
        { id: "toxic",        name: "Toxic Tower",    locked: false },
        { id: "stormCannon",  name: "Storm Cannon",   locked: false },
        { id: "railCannon",   name: "Rail Cannon",    locked: false },
        { id: "missile",      name: "Missile Turret", locked: true, cost: 3 },
        { id: "archery",      name: "Archery Turret", locked: true, cost: 1 },
        { id: "pulseScanner", name: "Pulse Scanner",  locked: false },
        // Secret tower: not sold with seeds (never shown in Progression). Unlocked by eating
        // EAT_SEEDS_MAX seeds with the "Eat seeds!" button (see PlayerData.eatSeed).
        { id: "rootTower",    name: "Root Tower",     locked: true, secret: true }
    ];

    // ids match DIFFICULTIES keys; difficulties not listed here are always available
    var _difficulties = [
        { id: "veryHard", name: "Very Hard Difficulty", locked: true, cost: 2 },
        { id: "endless",  name: "Endless Mode",         locked: true, cost: 1 }
    ];

    return {
        getMaps:         function () { return _maps; },
        getTowers:       function () { return _towers; },
        getDifficulties: function () { return _difficulties; }
    };
})();
