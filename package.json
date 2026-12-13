# Handoff notes for continuing development in a new Claude conversation

**How to resume:** upload this ZIP (or `index.html` + this file) and say:
"Continue developing this Three.js zombie game. Read CLAUDE_HANDOFF.md first. Keep all existing features; make edits, don't rewrite."

## Tech
Single file `index.html`; Three.js **r128** global (`THREE`), IIFE with `'use strict'`. No modules, no external assets.
NOTE for r128: no CapsuleGeometry, no THREE.OrbitControls, CanvasTexture used for all textures.

## Code map (section comments in index.html, search for `/* ------`)
| Section | Contents |
|---|---|
| Config & state | `CFG` (speeds, ammo, regen, bounds), `S` (hp, ammo, points, kills, mode: menu/playing/paused/dead), `keys` |
| Renderer / scene | fog, moon light + shadows, flashlight SpotLight on camera |
| Textures, World helpers | `makeTex`, `mat`, `box()` (mesh + collider), `wall()` with door/window openings, `building()` |
| The map | perimeter walls (4 gaps = `GATE`), buildings, props, targets, ammo crate, stars |
| Weapon viewmodel | `gun` group, `mag` part, muzzle flash |
| Player | `P`, `resolve()` circle-vs-AABB collision + step/stand heights, `updatePlayer()` |
| Audio | `sfx()` generated gun/click noise |
| Shooting | `shoot()` raycast vs `solids` and live zombies, `burst()` particles, `reload()` |
| Health / HUD | `damage()`, `die()`, `hud()`, `msg()` |
| Zombie audio | `zsfx(type,pos)` types: hit, die, groan, hurt, wood (add new ones in table `T`) |
| Navigation | grid 108x108, 1 m cells (`blocked`, `dist`), `buildFlow()` BFS from player every 0.3 s, `steer()`, `los()`, `pushOut()` |
| Zombies | `mkZombie()`, `spawnZ()`, `updateZ()` (move, attack, tear boards, anti-stuck, animation), `hitZombie()`, wave logic `updateWaves()`, `W` wave state |
| HUD feedback | `award()` point popups, `dmgNum()`, `dirHit()` |
| Barricades | `Bars` (one per gate in `GATES`), `setBoards()`, `breakBoard()`, `updateBars()` (repair with E) |
| Game loop / menus / input | `update(dt)`, `frame()`, pointer-lock pause menu, key and mouse handlers |

## Tuning constants
- Zombie HP `100 + (round-1)*30`; speed `min(3.2, 1.1 + round*0.13)`; count `6 + (round-1)*4`; max alive `min(24, 6+3*round)` (in `updateWaves`)
- `DMG = 34` per bullet (headshot x2), `ATK = 1.4` melee range, zombie damage 20 per 1.2 s
- Points: +10 hit, +60 kill, +100 headshot kill, +10 repair, +100 round bonus (see `award()` calls)

## Design decisions worth keeping
- Zombies use a flow field + line-of-sight shortcut; barricade colliders are added to `colliders` AFTER the nav grid is built, so zombies path to gates and then tear boards.
- Anti-stuck: nudge, then respawn at a gate if >10 m from player or unreachable; zombies outside the wall are exempt.
- Raycaster ignores `visible`, so boards/zombies are kept out of `solids`.

## v0.4 additions
`WPN` weapon table (+ `cur`, 2 slots `S.slots`, Q swaps, `loadSlot/saveSlot`), multi-pellet `pellet()`, wall-buys (`wallBuy`), perk machines (`perkMachine`: Juggernog, Speed Cola, Double Tap), generic interact list `Use` + `updateUse()` (E is edge-triggered in keydown). Shop block sits BEFORE the nav grid so machine colliders are blocked in it.

## Not built yet / good next steps
Mystery box, more perks (Quick Revive needs a downed state), power-ups (Max Ammo, Insta-Kill),
zombie variants (runners, crawlers), zombie spawn rise animation, minimap, settings menu (FOV), mobile controls,
real audio assets, split code into ES modules/Vite when the file gets too large.

## Known caveats
Pointer lock can be blocked inside sandboxed iframes; open the file directly or via `npm start`.
Code was written iteratively and has not had a full automated test pass.

## v0.5 facility map
The yard map was replaced by a room grid (`MAP`, 14x14 cells of 6 m; letters = rooms, '.' = void). Walls are generated per cell edge; `LINKS` = doorways (price 0 = open archway), `GATE_AT` = boarded spawn windows (zone = room they belong to). Locked doors are collider boxes in `colliders`; `openDoor()` removes the collider, calls `buildNav()` (nav grid is rebuildable; colliders with `nav:false`, i.e. barricades, are ignored) and `recalcZones()`. Zombies only spawn at gates of `activeZones` (rooms reachable from start through open doorways). Perks need `S.power` (lever in the power room). Minimap = `drawMap()`, shows rooms in `explored`. The old yard (buildings, targets, 4 gates) is gone from the code; v0.4 zip has it.

## v0.6 weapons + mystery box
`WPN` now has pistol (start), m4 (assault rifle), smg, shotgun, rifle, ray (wonder, box-only; splash damage). Fields: mag, res, dly, rld, dmg, pel, spr, rec (recoil), cost, semi, vm (viewmodel scale), splash/col/glow. 3 slots (`S.slots`), keys 1-3 `selectSlot`, Q `swapGun`; `giveGun(key)` is the single entry point for buying/receiving a gun. Mystery Box (`BOX`, courtyard east side, 950 pts): states idle -> rolling (4 s, cycling 3D preview `pvModels`) -> ready (take within 10 s) -> idle; `WONDER_CHANCE` = .06. Blue light = `boxLight` + `beam`.

## v0.7 perks + Pack-a-Punch
`PERKS` = [name, price, colour, HUD icon]: jug (250 max HP), speed (reload x0.5), dt (fire delay x0.67, damage x1.5), revive (500; at 0 HP `startDown()` -> 3 s invulnerable downed state -> `revive()` full HP + zombies pushed back; the perk is consumed; also regen delay 2 s while owned). All need `S.power`. Each machine has its own decor in `perkDecor()` (animated via `perkAnim`), HUD badges via `updatePerkHud()`, screen flash `pfx(colour)`. Pack-a-Punch (`PAP`, armory, 5000): state idle -> working (3 s, gun hidden, `PAP.busy` blocks shooting/reload/switching/other buys) -> ready (take within 10 s, else auto-taken). Upgraded slots carry `pap:1`; `PAPW[key]` is generated from `WPN[key]` (1.8x dmg, 1.5x mag/reserve, new name, purple glow/tracers, `papStrip` on the viewmodel). Use `def(slot)` to get a slot's weapon definition. Everything is cleared by `reset()` (i.e. on death/restart).

## v0.8 power-ups
`PUP` table (insta, max, dp, carp). `maybeDrop(pos)` is called from `hitZombie` on every kill: chance .015 + .005 per kill since last drop (`dropPity`), max 2 on the map, 15 s apart, never outside the walls, Carpenter only when a barricade is damaged. Pickups live 30 s (`PU_LIFE`, blink in the last 8 s). Insta-Kill = `S.insta` timer (hitZombie does 1e9), Double Points = `S.dpts` timer (`award()` doubles), Max Ammo = `maxAmmo()` refills every owned slot via `def()`, Carpenter = `setBoards(b, BOARDS)` on all `Bars` + 200 pts. Sounds are synthesized in `puSound()`. Knife = V (see v0.11).

## v0.8.1 two-weapon limit
`S.slots` is exactly 2 long (keys 1-2, Q toggles). `giveGun(key)` is the only way a gun enters the inventory (wall-buy, Mystery Box, anything new): owned -> refill that slot (upgrade state kept); free slot -> fill it; both full -> replace the HELD gun. `repl(key)` adds "REPLACES <gun>" to prompts. Pack-a-Punch upgrades the held slot in place (`PAP.slot`), so it never changes the count. Ammo is stored per slot (`saveSlot`/`loadSlot`).

## v0.9 secret Pack-a-Punch vault
Room `X` (MAP row 0, above the courtyard) is behind a sealed door (LINKS price -1 = secret, no purchase prompt). `BEAR_POS` = 4 teddy bears (start room, power room, armory, courtyard corners). A bear is "found" within 3.2 m; after that every zombie kill within `BEAR_R` (14 m; found within 6 m; a floor ring `b.ring` shows it once found) of the nearest unfinished bear counts for it (`bearKill`, called from `hitZombie`), 30 each (`BEAR_KILLS`). When all 4 are done: `VAULT` opening sequence (rumble sound, camera shake, door shake then slide, `openDoor`). Progress HUD = `#bears`. The Pack-a-Punch machine now lives in the vault (needs power). Upgraded guns get per-weapon colours (`PAP_COL`): tracer, muzzle flash, viewmodel glow + strip.

## v0.10 difficulty progression
`applyDifficulty(z)` (called in `spawnZ`) sets every per-zombie stat from the round: gait (walk/run/sprint mix via `pRun`/`pSprint`), speed, hp (`zHealth`), and an aggression value `a` (0..1 by round 25) driving damage, attack cooldown, wind-up, sight range, turn rate, barricade tear speed, stagger resistance and far-away catch-up speed. Animation reads `z.run`. Round size/spawn delay formulas are in `updateWaves`. Tune everything from `applyDifficulty`/`zHealth`.

## v0.11 knife + frag grenades
Section `Equipment: knife (V) and frag grenades (G)` (before `Health`). Tuning tables: `KN` (knife: dmg 150, range 2.2, cd .55, swing .45 s, hit lands at .19 s) and `GR` (start 2, max 4, cd 1.6 s, fuse 2.4 s, blast R 5 m, full dmg 650 inside 1.2 m falling linearly to 120, self damage max 60 within 3.8 m, throw speed 15).
- `ACT` = the viewmodel action in progress (`knife`|`nade`); while `ACT.t > 0` shooting and reloading are blocked and the reload timer pauses. `updateEquip(dt)` (called from `update`) advances it, poses `knifeVM`/`nadeVM` via keyframes (`KF_SLASH`, `KF_STAB` alternate, `KF_NADE`), lowers the gun, runs `updateNades`/`updateBooms`, and redraws the `#eq` HUD line.
- Knife: `melee()` starts the swing, `knifeStrike()` hits the nearest zombie in front (wall-checked with `blastLos`) through `hitZombie(..., KN.dmg, 'knife')`, so Insta-Kill works; knife kills pay 130 (`src` param of `hitZombie`; also `'nade'`).
- Grenades: `throwNade()` -> pin sound, `releaseNade()` (stock is only spent at release; getting downed mid-throw cancels for free) -> `stepNade()` (sub-stepped sphere vs `colliders`, ground, room ceilings, bounce + friction) -> `explode(pos)`: area damage through `hitZombie`, knockback + stun for survivors, self damage, `S.bshake` camera shake, one persistent `boomLight` (never add/remove lights at runtime, it recompiles shaders), sprite/mesh effects driven by `Booms` closures. Sounds are WebAudio (`noise()`, `tone()`).
- Stock: `resupplyNades()` at each round start (tops up to `GR.start`), `maxAmmo()` sets `GR.max`, `resetEquip()` in `reset()`.
- Fixed: `reset()` had `S.slot = 0; updatePerkHud();` swallowed by a `//` comment (restarting after dying with slot 2 selected crashed `loadSlot`). `dmgNum` now skips points behind the camera.

## v0.12 zombie body collision
`bodyBlock()` (called at the end of `updateWaves`) keeps the player and live zombies `BODY` (0.8 m) apart; keep it below `ATK`. Zombies are also pushed back out of walls after zombie-zombie separation.

## v0.13 The 47
Section `The 47` (before Health). Manifest appears when all 4 bears are done; parts in rooms S, A, P, C (`PARTS47`); workbench in power room (-34,8). State `L47`, reset by `reset47()`. Tap = slug, 1 s hold = sticky.

## v0.14 upper level + Freight Fizz
Courtyard deck and stairs (x 10..28, z -30..-22). Height comes from `floorH(x,z)`; keep it in sync with the `deckBox` calls. Zombies and nav use it (`stepOk`, `los`, `pushOut`). Not a stacked floor. Freight Fizz (`S.perks.freight`): sprint ram in `bodyBlock`.

## v0.15 spawn room second floor
Stacked floor at y 4.3 (x 6..18, z 30..42), stairs x -8..6, z 35..38. Nav has two layers (`node`, `link`). `floorH(x,z,y)` must match the geometry. TODO: explosions, `blastLos` and E-prompts do not account for floors.

## v0.16 blackout
`updateBlackout(dt)`: active during every 8th round; lamps use `o.dim`. Ends when the round ends.

## v0.17 full upstairs
Upper floor covers the spawn room (`isUp`), enclosed with `shut()` walls. Paid door `UPD` (1000) -> catwalk over north hall -> stairs into courtyard. `Use` entries have optional `y`.

## v0.18
Only `deck` colliders can be stood on. Workbench is a table. Upstairs has 4 rooms; Rush Hour perk (25% move speed); barrels and shelves.

## v0.19
Outside stairs now run west (x -15..-1, z -15..-12) from a landing, clear of the courtyard door at (3,-12). Catwalk uses `rail()`. Spawn bear is upstairs.

## v0.20
Kills near a found bear send a soul (`spawnSoul`). Bear HUD and count labels removed. A bear icon appears on the HUD per completed bear (`bearIcons`).

## v0.21
New zombies rise from the ground (`z.rise`, `RISE` s) with the user's MP3 embedded as `RISE_MP3` (`riseSound`).

## v0.22 Lost Shipment rework
Manifest removed. Order: 4 parts -> assemble base 47 at workbench (`L47.built`) -> operator test -> calibration -> MK-II. Parts are live from the start; `quest47()` plays a hiss+clank cue from the nearest part within 10 m. Workbench: 4 parts -> operator test -> `spawnPanzer()` (hp 4000 +800 per spawn, cap 16000, x1.7 scale, 150 melee, flamethrower cone DoT 7.5 s cd, faceplate = 10% hp on head hits -> 10 s berserk). `hitPanzer()`: bullets 10%, shotgun 15%, explosives 50%; ignores Insta-Kill. Kill -> `L47.passed`, then E = 20 s calibration within 3.05 m (leaving restarts). Success -> `L47.mk2`, music box, MK-II: V with the 47 = `mkSwing()` (150 dmg blast, 1.5 s stun + knockback, 1.5 s cd). Panzer recurs every 4th round after the test. Perk limit 4 (`S.order`, oldest dropped).
TODO: claw grab, power-core weak point, co-op scaling (no co-op), Gorg, Inventory Check event, Map Browser menu.

## v0.23 "Assemble Load 47" flow (replaces v0.22 order)
All 4 bears done (`bearsDone()`) -> workbench hiss+clank cue within 12 m -> inspect (`L47.found`, parts go live) -> parts, metallic tick every 1.5 s while in the same room (`zoneAt`) as an uncollected part, click on pickup -> operator test (Panzer) -> "TEST PASSED. ASSEMBLY READY." -> 20 s calibration -> 3 s assembly -> base 47 -> Pack-a-Punch it (`R47()`; `shelf47` bears next to PaP light one by one while it works) -> `L47.filled` -> each following round is a Red Shift (`markRed` in spawnZ, `redKill` in hitZombie; count `redCount()` 8/12/16 at rounds 10/15/20+; killing a non-red invalidates the round) -> `L47.mkReady` -> workbench installs melee head: `L47.mk2`, PAPW.t47 renamed THE 47 MK-II.

## v0.24 wall perk bottles
Perk machines replaced by wall displays: `perkWall(key,x,z,face,y)` (backboard 0.38 m behind the old machine centre, shelf, sign) + `perkBottle(key,g)` unique models: Jug barrel (bobs), Speed Cola slim soda + spinning ring, Double Tap shell with twin necks, Quick Revive round flask + pulsing cross, Rush Hour turning hourglass, Freight Fizz jerrycan. All purchases go through `buyPerk(key, note)` (4-perk limit now covers Rush Hour and Freight Fizz too). Old machine colliders are gone. If a backboard floats off a wall, adjust the 0.38 offset in perkWall.

## v0.25 Mystery Box flip + teddy bear move
Box is now a group `boxG` (body + `lidPivot`, hinge on the wall side so the lid opens away from the player) with a movable collider `boxCol` (nav:false). `BOX_LOCS` = 4 spots (courtyard E, armory E, power room W, courtyard W); `placeBox(i)` moves body, light, beam and the `boxUse` prompt. After `BOX.limit` uses (4-8, random) each roll has a 35% teddy bear chance: "BYE BYE!", cost refunded, state 'leaving' (box lifts and spins away, 4 s), then it reappears at a different spot. `resetBox()` returns it to spot 0.

## v0.26 robot Panzer
`robotize(z)` in spawnPanzer: gunmetal armour, helmet + glass faceplate (`z.plateM`, hidden when the faceplate breaks), red visor, orange chest power-core slit, shoulder pads, jetpack with blue thrusters, claw + red light on the right arm. Speed 3.1 (was 1.9), berserk 5.4 (was 4.2).

## v0.27 Panzer claw grab
`G47` grab state, `startGrab/releaseGrab/updateGrab` (called from quest47). 7 s cooldown, 3-12 m range with line of sight, not while berserk or during a grab; pulls the player in at 7 m/s with a steel cable mesh `cable47`, holds 1.5 s then punches (z.dmg). A head hit or explosive damage on the grabbing Panzer (`hitPanzer`) breaks free: claw off for 12 s, Panzer staggers. Times out after 5 s.

## v0.28 gun models + new box guns + flamethrower
`mkSkin(key)` builds a detailed model per weapon (pistol, m4, smg, shotgun, rifle, ray, lmg, sniper, revolver, flame, t47); `applySkin()` in loadSlot shows it on the viewmodel (old generic parts hidden, `cur.vm` scaling no longer used) and positions the shared `mag` (reload anim uses `mag.userData.y`). Box previews use the same models. New box guns: HEAVY LMG, LONGSHOT .50, IRON SIX, FIRESTARTER (with PaP names/colours). Flamethrower `FL`: infinite fuel, cone 7 m / ~22°, heat +1.1% per tick, overheat at 100% = 3 s lockout, cools 30%/s when not firing; ammo HUD shows heat.

## v0.29 zombie hands + perk machines are back
Zombies have hands (palm, 4 randomly curled fingers, thumb; shared `zG.palm`/`zG.finger`, hand group at the end of each arm). `perkWall()` now builds a full machine again at the old centre (solid cabinet, plinth, side trims, dispenser slot, coin panel, sign) with that perk's unique bottle (`perkBottle`) inside a glass case on top.

## v0.30 first-person arms
`mkArm(dir, side)` gloved hand + bare wrist + jacket sleeve; `armR`/`armL` are children of `gun` (move with recoil, reload, knife/grenade dips). Per-weapon grip/foregrip positions in `HANDS`, applied by `placeArms(k)` from `applySkin`.

## v0.31 classic Zombies HUD reskin (backup: index.backup-v0.30.html)
CSS block "Classic Zombies HUD reskin" (Black Ops One + Oswald, fallback Impact): points bottom-left with "+N" gain pops; round bottom-centre in blood red, tally marks for rounds 1-5, white flash on change (`czHud` in hud()); weapon/ammo bottom-right with switch slide-in; `#czwarn` LOW AMMO / PRESS R TO RELOAD / NO AMMO; round perk icons above points with pop-in (`perkHudLast`); health bar, zombie counter and minimap hidden; `#czlow` low-health/downed vignette; menus restyled (left-aligned, red selection bar); START renamed SOLO; restart from pause needs a second click.

## v0.32 main menu remake (phase 1 of co-op plan)
Title menu: SOLO, MAP SELECT, OPTIONS, CREDITS (pause: RESUME, RESTART, OPTIONS). Sub-screens `#scrMaps/#scrOpts/#scrCred` via `screen(id)`. `MAPS` array drives the map grid (add maps there; locked ones show "?" + "COMPLETE <prev> MAIN QUEST"); best round per map saved on death (`deadyard.best`). Options `OPT` saved to localStorage `deadyard.opts`: mouse sensitivity, master volume (every AudioContext routes through a gain in `VOLS`), FOV, HUD scale (`--uis`). Keyboard (arrows/Enter/Esc) + gamepad (D-pad/stick, A, B) menu navigation via `menuKey()`; UI click/thud sounds. Gameplay itself has no gamepad support, so no controller-look option. NEXT: phase 2 = Node relay server, lobby + room codes, host-authoritative zombies, teammate revive.

## v0.33 optimized mode
OPTIONS > OPTIMIZED MODE (`OPT.perf`, on by default on ChromeOS): 75% render scale at 1x DPR, shadows off, camera far 70 + denser fog, fewer flamethrower sprites, antialiasing off (on next page load). `applyPerf()`.

## v0.34 player body + better zombies
`PB` player body (jacket torso, belt, pouch, legs, boots; walk swing; drops when downed) updated by `updateBody(dt)`; seen when looking down and casts a shadow. `mkZombie()` now varies skin/shirt/pants per zombie and adds neck, belt, boots, torn sleeves, ragged shirt hem, blood stains, torn-open chest with ribs, hanging jaw (counts as head), ears, hair or bald. Shared geometries in `zG`.

## v0.35 renamed CALL OF ZOMB; gun hidden while knifing/throwing; zombie hair removed
Title, page title, credits and README renamed (folder and localStorage keys keep the old dead-yard names so saves survive). During a knife/grenade action the gun dips and is hidden once it is out of the way (`gun.visible = e < .3`), shown again afterwards unless Pack-a-Punch is working.

## v0.36 BO1-style movement + run animation
CFG walk 4.8 m/s (BO1 ~190 u/s), sprint 7.4 forward-only, backpedal x0.7, strafe x0.85, jump 6.6 (~1 m). Sprint stamina 4 s (`S.stam`, regen ~4 s, needs 1 s before re-sprint; unlimited with Rush Hour). No sprint while reloading/knifing/downed; firing breaks sprint with a short sprint-out (`S.noSprint`), `shoot()` waits until `P.sb` < .35. `P.sb` sprint blend drives the run pose (gun lowered, turned in and tilted, bouncing) and hides the crosshair. Gentle bob: camera dips per step (~2.8 cm walk) with tiny roll; viewmodel figure-8 sway.

## v0.37 cleaner feedback + simple ammo HUD
`dmgNum()` and the `award()` point pops are disabled (points still added; hit marker kept); the "+N" gain beside the points counter is off. Ammo HUD: weapon name above "mag / reserve", slot list hidden, equipment line reduced to grenade pips.

## v0.38 crawler zombies
`makeCrawler(z, born)`: legs hidden (blown-off legs fly and tumble unless born that way), body lowered and laid forward, arms drag it along, speed x0.42, no catch-up. Triggers in `hitZombie`: surviving an explosion 50%; leg hits (below 0.55 m) totalling 50% of max hp, 35% chance; from round 6, 8% of spawns crawl (`wantCrawl`, applied after the rise). Panzer never crawls.

## v0.39 no born crawlers
Removed the round-6+ spawn-as-crawler chance; crawlers only come from explosions or leg damage.

## v0.40 aiming + key bindings
ADS: hold AIM (default RMB) -> `P.ads` blend: FOV zoom 22% (sniper 62% with black scope overlay `#scope`, viewmodel hidden), gun moves to centre, spread x0.3, move speed x0.6, no sprint, crosshair hidden. Key bindings: `KB` (defaults `KB_DEF`, saved in `OPT.kb`), `held(action)`, all input goes through `pressAct/releaseAct` (keyboard and mouse buttons as "Mouse0/1/2"). OPTIONS > KEY BINDINGS screen `#scrKb`: click action, press key/mouse button (Esc cancels, binding swaps with any action already on that key), reset to defaults. Main-menu control list is generated from the binds. 1-2 slot keys and H (debug damage) stay fixed.

## v0.41 NACHT DER TOTEN map + Thunder Gun (backup: index.backup-v0.40.html)
- **Second map.** `NACHT = OPT.map === 'nacht'` is decided at page load; picking a different map in MAP SELECT saves `OPT.map` and reloads (`LOADED_MAP`). `START` = spawn position per map. Map data is `NACHT_MAP/NACHT_ROOM/NACHT_LINKS/NACHT_GATES` (right above the `/*DATA*/` block, which now picks between them). Rooms: S start (spawn, 3 windows), H hallway, B bar, J hall, T storage, V stair hall, K kitchen, N link hall, arranged as a loop S-H-B-J-T-V-K-N-S. Paid doors: S-H 750, B-J 1000, S-N 1250; the rest are open archways. 13 boarded windows. Every room has a ceiling (`r!=='S' || NACHT`). No perks, no power, no Pack-a-Punch, no bears, no 47 quest on this map.
- **How Load 47-only content is removed.** The Load 47 world (deck, upstairs, Rush Hour/Freight Fizz, barrels, Pack-a-Punch machine, workbench + parts) is still built by the same code, then `cutW(mark)` removes the scene objects, colliders, solids, lamps and `Use` entries created since `markW()` (marks `_mUp`, `_mPap`, `_m47`). Consts/functions stay defined, so other code never hits an undefined name. `isUp()` is false and `floorH()` returns 0 on Nacht; `BEAR_POS` is empty and `bearsDone()` is false; `resetFacility()` skips `setUpDoor`. If you add Load 47-only world objects, put them inside one of those marked ranges (or a new `markW()/cutW()` pair).
- **Mystery Box on Nacht.** `BOX_LOCS` has 4 spots (start room E wall, bar E wall, storage N wall, kitchen S wall; `ry` 0 / pi/2 / -pi/2 put the wall on the box's +x side, the player stands opposite). `WONDER_CHANCE` .14 on Nacht, .10 on Load 47. `WONDERS = ['ray','thunder']`; any code that treated 'ray' as the only wonder weapon now uses `WONDERS`.
- **Thunder Gun** (`WPN.thunder`, box only, both maps): 2 in the mag, 12 reserve, 1 s cooldown, semi. `thunderShot()` (in the Shooting section) hits every zombie in a 44-degree cone (`TG.cos` .72) up to `TG.range` 17 m (x1.35 when Pack-a-Punched = ZEUS CANNON, 1.8x damage), needs `blastLos`, dies instantly (5000 dmg), and the corpse is flung back (`z.fling`, handled at the top of the dead branch in `updateZ`). The Panzer takes `TG.panzer` (1400, treated like an explosive, so x.5) and staggers. Visual: 14 expanding blue puffs via `boomFx`. Model `mkSkin('thunder')` (flared muzzle, glowing coils, side tank), `HANDS.thunder`.
- **Flamethrower** (FIRESTARTER, `WPN.flame`) already existed since v0.28 and is in `BOX_KEYS`, so it rolls from the box on both maps.
- Wall guns on Nacht: SMG-9 (start room), Pump Shotgun (bar), Assault Rifle (storage), Battle Rifle (kitchen).
- Tested headless with a stubbed THREE (no WebGL): both maps build and run with no errors, every Nacht room/window/wall-buy/box spot is reachable, 400 box rolls give Thunder Gun and Firestarter and the box moves between all 4 spots, zombies spawn and swarm the player. NOT verified: how it looks in a real renderer (wall-buy sign alignment, prop placement, lighting).
- Ideas next: stacked upstairs for Nacht like the original, Nacht-specific quest, a Thunder Gun kill sound/ragdoll polish, per-map best-round display already works (`deadyard.best` keyed by map id).

## v0.42 windows block the player
`resolve()` (player only) also collides with every `Bars[i].col`, so the player can never leave through a window, even with 0 boards. Zombies use `pushOut()`/`colliders`, so they still pass once the boards are torn off.

## v0.43 window look
Each `Bars` gate now draws as a window (lower/upper wall, ledge, frame); planks span y .9-2.3. Zombies lift over the ledge in `updateZ` once boards are gone. Not visually verified.

## v0.44 outside scenery
Load 47 only: fence, dead trees, rubble and broken walls placed in void cells, visual only. Not visually verified.

## v0.45 The Abandoned Bunker
`BUNKER` (NACHT is also true for it, to strip Load 47 content). Original layout `BK_*`: rooms S, M, P, R in a loop plus yard C; raised half-level (1.2 m) from R into the yard via `floorH`. Syntax checked only.

## v0.46 bunker second floor
Replaces the half-level: stacked floor at y 4.3 over all four rooms, stairs in room R, balcony over the yard. No upstairs windows/spawns yet.

## v0.47 SFX + kill feel
`gunSound/killSound/reloadSound/stepSound` before `shoot()`; door rumble, deny buzz. Not auditioned.

## v0.48 gun sounds
`renderGun` pre-renders 3 buffers per gun, played through a compressor. Not auditioned.

## v0.49 FPS counter
`#fps` top right, own rAF loop at the end of index.html.

## v0.50 merge: dead-yard line (v0.42-0.45) into main, SFX kept
Three-way merge of the old dead-yard build into this one. Everything from main stays (Nacht, Bunker, v0.47 SFX, v0.48 rendered gun sounds, FPS counter, Red Shift code). Added for Load 47 only: loft fountain + "Pressure" MK-II quest (v0.42), balcony/catwalk with fountain removed in favour of the centre yard (v0.45): zone `Y` (MAP cols 2-6, rows 5-9), links hall->yard [0,9,0,750] and courtyard->yard [-15,-12,1,1000], 2 yard windows, dead trees + crates (skipped on Nacht/Bunker), `wallBuy(..., y)` height param, Stamin-Up at (-8,-11.5), `isUp` includes the stair landing (and is now parenthesised so it is false on Nacht/Bunker). The Red Shift trigger after filling the chambers is replaced by the fountain/valve message. `deny()` keeps main's synthesized buzz.
Fountain fix: `FT` moved from (-15,3) to (-18,-1) so its collider (+-2.4 m) and basin no longer overlap the yard stairs (x -14..0, z 4..7). Not visually verified; syntax checked only.

Follow-up: the fountain section is wrapped in `markW()/cutW(_mFt)`, so the fountain, loft LMG/Longshot wall buys and Stamin-Up exist on Load 47 only (not Nacht/Bunker).
