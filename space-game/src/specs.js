// The numbers that set how the game feels. Metres, seconds.
export const TITLE = 'Marigold Wing';            // working title: change it here and nowhere else
// Everything recharges by itself. charge: what the guns run on, 0 to 1. A burst costs `cost`; it comes back at `rest` a second, or `busy` while you are still firing,
// so the worst that holding the trigger can do is make the bursts come slower. The lance is the big beam: lock on, it winds up for `spool` seconds, then burns for `burn`.
export const GUNS = { wide: 4.45, burst: 6, rate: 30, gap: 0.2, cost: 0.055, rest: 0.34, busy: 0.055 }, LANCE = { spool: 0.5, burn: 0.7, dmg: 190, fill: 5 }, FLARE = { cost: 1 / 3, fill: 18 };
export const LARK = { cruise: 150, boost: 310, brake: 65, pitch: 1.5, yaw: 1.25, roll: 2.4, hull: 100, shield: 60, bolt: 950, range: 1250, dmg: 6.2, lockTime: 1.1, lockCone: 0.24, lockRange: 2600, radius: 6 };
export const DART = { kind: 'dart', name: 'Dart', hp: 42, speed: 150, turn: 1.15, radius: 9.5, bolt: 430, dmg: 5, points: 100 };
export const RAKE = { kind: 'rake', name: 'Rake', hp: 520, speed: 62, turn: 0.35, radius: 27, points: 500 };
export const DRONE = { kind: 'drone', name: 'Target', hp: 26, speed: 0, turn: 0, radius: 9, points: 20 };
export const MARIGOLD = { hull: 1000, gnaw: 4.2, dart: 1.9 };   // gnaw: hull lost a second to each Rake that has hold
export const AIM_CONE = 0.085;                    // how near the gold ring the nose must be for bolts to bend on to it
export const FIELD = 5200;                        // metres from the ship before you are called back
export const RAIDER = { bolt: 470, dmg: 5 };             // the Toll's orange bolts
