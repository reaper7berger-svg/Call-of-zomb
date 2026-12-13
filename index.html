<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Call of Zomb</title>
<style>
:root{--bg:#07090b;--fg:#e8e6df;--dim:#8b8f8a;--red:#c8321e;--panel:rgba(10,12,14,.9);color-scheme:dark;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}
*{box-sizing:border-box}
html,body{margin:0;height:100%;background:var(--bg);color:var(--fg);font-family:"Impact","Arial Narrow",system-ui,sans-serif;overflow:hidden;user-select:none}
canvas{display:block;width:100%;height:100%}
#hud{position:fixed;inset:0;pointer-events:none;display:none}
#hud.on{display:block}
.pts{position:absolute;top:18px;left:20px;font-size:30px;letter-spacing:2px;text-shadow:0 2px 6px #000}
.pts small{display:block;font-size:12px;color:var(--dim);letter-spacing:3px}
.hp{position:absolute;left:20px;bottom:22px;width:260px}
.hp .bar{height:14px;background:rgba(0,0,0,.6);border:1px solid #555}
.hp .fill{height:100%;width:100%;background:#b5281a;transition:width .1s}
.hp span{font-size:13px;letter-spacing:3px;color:var(--dim)}
.ammo{position:absolute;right:24px;bottom:18px;text-align:right;text-shadow:0 2px 6px #000}
.ammo b{font-size:54px;font-weight:400}.ammo i{font-style:normal;font-size:26px;color:var(--dim)}
.ammo small{display:block;font-size:12px;letter-spacing:3px;color:var(--dim)}
#cross{position:absolute;left:50%;top:50%;--g:6px}
#cross div{position:absolute;background:#fff;opacity:.85;box-shadow:0 0 2px #000}
#cross .h{width:9px;height:2px;top:-1px}#cross .v{width:2px;height:9px;left:-1px}
#hit{position:absolute;left:50%;top:50%;width:22px;height:22px;margin:-11px;opacity:0;transition:opacity .15s;font-size:22px;text-align:center;line-height:22px;color:#fff}
#hurt{position:absolute;inset:0;background:radial-gradient(ellipse at center,transparent 45%,rgba(160,0,0,.85));opacity:0;transition:opacity .35s}
#rel{position:absolute;left:50%;top:58%;width:140px;margin-left:-70px;height:5px;background:rgba(0,0,0,.6);display:none}
#rel div{height:100%;background:#ddd;width:0}
#msg{position:absolute;left:50%;bottom:90px;transform:translateX(-50%);font-size:18px;letter-spacing:3px;color:#d9d2a0;text-shadow:0 2px 4px #000}
#overlay{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.6);z-index:5}
#overlay[hidden]{display:none}
.panel{width:min(440px,92vw);background:var(--panel);border:1px solid #333;padding:28px;text-align:center}
.panel h1{margin:0;font-size:44px;letter-spacing:6px;font-weight:400;color:var(--red)}
.panel p{margin:6px 0 18px;color:var(--dim);font-family:system-ui,sans-serif;font-size:14px}
button{display:block;width:100%;margin:8px 0;padding:12px;background:#1b1e21;color:var(--fg);border:1px solid #555;font:inherit;font-size:20px;letter-spacing:4px;cursor:pointer}
button:hover{background:var(--red);border-color:var(--red)}
.keys{font-family:system-ui,sans-serif;font-size:12.5px;color:var(--dim);text-align:left;margin:14px 0;line-height:1.7;columns:2}
.keys b{color:var(--fg)}
.sens{font-family:system-ui,sans-serif;font-size:13px;color:var(--dim);display:flex;gap:10px;align-items:center;justify-content:center}
#note{color:#d9a060;font-size:12px;min-height:16px;font-family:system-ui,sans-serif}
.wave{position:absolute;top:16px;right:22px;text-align:right;text-shadow:0 2px 6px #000}
.wave small{display:block;font-size:12px;color:var(--dim);letter-spacing:3px}
.wave span{font-size:46px;color:var(--red);line-height:1}
.wave em{display:block;font-style:normal;font-size:15px;letter-spacing:3px;color:var(--fg);margin-top:4px}
#banner{position:absolute;top:20%;left:0;width:100%;text-align:center;font-size:clamp(34px,8vw,68px);letter-spacing:10px;color:var(--red);text-shadow:0 3px 14px #000;opacity:0;transition:opacity .6s}
#feed{position:absolute;left:calc(50% + 70px);top:calc(50% - 30px);display:flex;flex-direction:column;gap:2px;font-size:22px;color:#e8d36a;text-shadow:0 2px 4px #000;letter-spacing:2px}
.pop{animation:popf 1.2s forwards}@keyframes popf{to{opacity:0;transform:translateY(-28px)}}
.dmg{position:absolute;font-size:20px;color:#fff;text-shadow:0 1px 3px #000;transform:translate(-50%,-50%);animation:rise .7s forwards}.dmg.h{color:#ffd54a;font-size:27px}
@keyframes rise{to{transform:translate(-50%,-170%);opacity:0}}
#dir{position:absolute;left:50%;top:50%;width:0;height:0}.dirw{position:absolute;width:0;height:0;animation:dfade .9s forwards}
.dirm{position:absolute;left:-80px;top:-190px;width:160px;height:20px;border-radius:50%;background:radial-gradient(ellipse,rgba(230,20,10,.9),transparent 70%)}@keyframes dfade{to{opacity:0}}
#perks{position:absolute;left:20px;bottom:62px;display:flex;gap:6px}
.pk{width:34px;height:34px;border:2px solid;display:flex;align-items:center;justify-content:center;font-size:19px;background:rgba(0,0,0,.65);box-shadow:0 0 8px currentColor;text-shadow:0 0 4px currentColor}
#pfx{position:absolute;inset:0;opacity:0}
#bears{position:absolute;right:20px;top:90px;font-size:12px;letter-spacing:1px;text-align:right;text-shadow:0 1px 3px #000;line-height:1.5}
#pups{position:absolute;left:20px;bottom:108px;display:flex;gap:6px}
.pu{padding:3px 8px;border:2px solid;background:rgba(0,0,0,.65);font-size:13px;letter-spacing:1px;text-shadow:0 0 6px currentColor}
.ammo #eq{margin-top:3px;color:var(--dim)}
#mm{position:absolute;top:92px;left:20px;width:140px;height:140px;background:rgba(0,0,0,.5);border:1px solid #444}
#bears{display:none!important}

/* ===== Menus (v0.32) ===== */
.scr[hidden],.panel[hidden]{display:none}
.opt{display:grid;grid-template-columns:1fr 150px 42px;gap:10px;align-items:center;font-family:"Oswald",sans-serif;letter-spacing:2px;color:#b8b4a6;margin:10px 0;font-size:15px}
.opt input{accent-color:#9e1208}.opt output{color:#e6e1d3;text-align:right}
.opt:focus-within{color:#e6e1d3}
#mapGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px;margin:10px 0 16px}
.mapc{border:2px solid #333;background:#111;padding:0;text-align:left;cursor:pointer;font-family:"Oswald",sans-serif}
.mapc .th{height:84px;background:linear-gradient(180deg,#2a2a26,#0d0d0c);display:flex;align-items:center;justify-content:center;font-family:"Black Ops One",Impact;font-size:34px;color:#555}
.mapc div.i{padding:8px;font-size:12px;color:#8d8a7e;letter-spacing:1px;line-height:1.5}.mapc b{font-family:"Black Ops One",Impact;font-size:16px;color:#e6e1d3;font-weight:400}
.mapc.act,.mapc:focus{border-color:#c4160a;outline:none}.mapc.lock{opacity:.55;cursor:default}
.cred{font-family:"Oswald",sans-serif;color:#8d8a7e;letter-spacing:3px;line-height:1.5;margin:10px 0 18px}.cred b{color:#e6e1d3;font-family:"Black Ops One",Impact;font-weight:400;font-size:20px}
#hud{zoom:var(--uis,1)}
#scope{position:absolute;inset:0;opacity:0;pointer-events:none;background:radial-gradient(circle at center,transparent 0 30vmin,#000 30.4vmin);transition:opacity .1s}
#scope::before,#scope::after{content:"";position:absolute;background:#000;left:50%;top:50%}
#scope::before{width:60vmin;height:1px;transform:translate(-50%,0)}#scope::after{height:60vmin;width:1px;transform:translate(0,-50%)}
.kbrow{display:grid;grid-template-columns:1fr 110px;gap:8px;align-items:center;font-family:"Oswald",sans-serif;letter-spacing:2px;color:#b8b4a6;font-size:14px;margin:3px 0}
.kbrow button{margin:0;padding:3px 8px;font-size:15px;text-align:center;border:1px solid #444}.kbrow button.wait{color:#e0b040;border-color:#e0b040}
#kbList{max-height:46vh;overflow:auto;padding-right:6px;margin:8px 0}
/* ===== Simple ammo HUD (v0.37) ===== */
#slots{display:none!important}
.ammo{display:flex;flex-direction:column;align-items:flex-end;gap:0}
.ammo #wn{order:-1;margin-bottom:-2px}
.ammo b{font-size:clamp(26px,2.2vw,42px)!important}.ammo i{font-size:clamp(16px,1.3vw,24px)!important}
#eq{font-size:12px!important;letter-spacing:2px;color:#8d8a7e!important}#eq b{display:none}
/* ===== Classic Zombies HUD reskin (v0.31) ===== */
@import url('https://fonts.googleapis.com/css2?family=Black+Ops+One&family=Oswald:wght@400;600&display=swap');
:root{--cz-white:#e6e1d3;--cz-dim:#8d8a7e;--cz-blood:#9e1208;--cz-red:#c4160a;--cz-olive:#59603f}
#hud{font-family:"Oswald","Arial Narrow",Impact,sans-serif}
#hud .hp,#mm,#zl{display:none!important}
.pts{top:auto;left:clamp(14px,2.2vw,40px);bottom:clamp(14px,2.4vh,34px);font-family:"Black Ops One",Impact,sans-serif;font-size:clamp(24px,2.3vw,44px);color:var(--cz-white);letter-spacing:1px;text-shadow:0 0 6px rgba(0,0,0,.9),0 2px 0 #000}
.pts small{display:none}
.pts .gain{position:absolute;left:100%;margin-left:12px;bottom:4px;font-size:.6em;color:#f2d65a;white-space:nowrap;animation:czgain .9s forwards}
@keyframes czgain{0%{opacity:1;transform:translate(0,0)}100%{opacity:0;transform:translate(26px,-22px)}}
.wave{top:auto;right:auto;left:50%;bottom:clamp(12px,2vh,30px);transform:translateX(-50%);text-align:center}
.wave small{display:none}
.wave span{font-family:"Black Ops One",Impact,sans-serif;font-size:clamp(44px,4.6vw,92px);color:var(--cz-blood);text-shadow:0 0 10px rgba(120,0,0,.8),0 3px 0 #000;transition:color .6s}
.wave span.tally{letter-spacing:-2px;font-family:Impact,sans-serif;font-weight:700}
.wave span.flash{animation:czround 2.4s}
@keyframes czround{0%,15%{color:#fff;text-shadow:0 0 22px #fff}50%{color:var(--cz-white)}100%{color:var(--cz-blood)}}
.ammo{right:clamp(14px,2.2vw,40px);bottom:clamp(14px,2.4vh,34px);font-family:"Oswald",sans-serif;color:var(--cz-white)}
.ammo b{font-family:"Black Ops One",Impact,sans-serif;font-size:clamp(30px,2.6vw,50px)}
.ammo i{font-size:clamp(18px,1.5vw,28px);color:var(--cz-dim)}
#wn{font-family:"Black Ops One",Impact,sans-serif;font-size:clamp(14px,1.1vw,20px)!important;color:var(--cz-white)!important;letter-spacing:2px!important;text-transform:uppercase}
#wn.sw{animation:czsw .35s}@keyframes czsw{from{opacity:0;transform:translateX(18px)}}
#slots{font-size:11px!important;opacity:.7}
#czwarn{font-family:"Black Ops One",Impact,sans-serif;position:absolute;left:50%;top:60%;transform:translateX(-50%);font-size:clamp(14px,1.2vw,22px);letter-spacing:3px;color:var(--cz-white);text-shadow:0 0 6px #000;opacity:0;transition:opacity .2s}
#czwarn.on{opacity:1}#czwarn.low{color:#e0b040}#czwarn.empty{color:#e0452d}
#perks{left:clamp(14px,2.2vw,40px);bottom:calc(clamp(14px,2.4vh,34px) + clamp(36px,3.4vw,62px));gap:8px}
.pk{width:clamp(30px,2.3vw,44px);height:clamp(30px,2.3vw,44px);border-radius:50%;border-width:2px;background:radial-gradient(circle at 35% 30%,rgba(255,255,255,.18),rgba(0,0,0,.85) 70%);font-family:"Black Ops One",Impact,sans-serif;font-size:clamp(14px,1.1vw,20px);box-shadow:0 0 10px currentColor,inset 0 0 8px rgba(0,0,0,.9)}
.pk.new{animation:czperk .5s cubic-bezier(.2,1.6,.4,1)}@keyframes czperk{from{transform:scale(2.4);opacity:0}}
#pups{left:50%;transform:translateX(-50%);bottom:auto;top:clamp(60px,9vh,110px)}
#msg{font-family:"Oswald",sans-serif;font-size:clamp(15px,1.2vw,22px);color:var(--cz-white);letter-spacing:1px;bottom:auto;top:62%;text-transform:none}
#banner{font-family:"Black Ops One",Impact,sans-serif;color:var(--cz-red);letter-spacing:6px}
#hurt{background:radial-gradient(ellipse at center,transparent 38%,rgba(110,0,0,.55) 70%,rgba(60,0,0,.95))}
#czlow{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at center,transparent 30%,rgba(90,0,0,.7) 80%);opacity:0;transition:opacity .4s}
#feed{font-family:"Black Ops One",Impact,sans-serif;color:#f2d65a}
#hit{color:#ddd;font-size:16px}
#overlay{background:radial-gradient(ellipse at 50% 40%,rgba(0,0,0,.45),rgba(0,0,0,.92));justify-content:flex-start;padding-left:clamp(24px,8vw,140px)}
.panel{background:transparent;border:none;text-align:left;width:min(460px,90vw)}
.panel h1{font-family:"Black Ops One",Impact,sans-serif;font-size:clamp(40px,5vw,72px);color:var(--cz-blood);text-shadow:0 0 18px rgba(140,0,0,.7),0 4px 0 #000;letter-spacing:4px}
.panel p{color:var(--cz-dim);font-family:"Oswald",sans-serif;letter-spacing:2px;text-transform:uppercase}
button{background:transparent;border:none;border-left:3px solid transparent;text-align:left;font-family:"Black Ops One",Impact,sans-serif;font-size:clamp(20px,1.8vw,30px);color:var(--cz-dim);padding:6px 14px;letter-spacing:3px;transition:color .12s,padding .12s,border-color .12s}
button:hover,button:focus-visible{background:linear-gradient(90deg,rgba(158,18,8,.35),transparent);border-color:var(--cz-red);color:var(--cz-white);padding-left:22px;outline:none}
.keys,.sens{text-align:left;justify-content:flex-start;font-family:"Oswald",sans-serif}
</style>
</head>
<body>
<div id="hud">
  <div class="pts"><small>POINTS</small><span id="pts">500</span></div>
  <div id="cross"><div class="h" style="left:calc(var(--g)*-1 - 9px)"></div><div class="h" style="left:var(--g)"></div><div class="v" style="top:calc(var(--g)*-1 - 9px)"></div><div class="v" style="top:var(--g)"></div></div>
  <div class="wave"><small>ROUND</small><span id="wv">1</span><em id="zl">ZOMBIES 0</em></div><div id="feed"></div><div id="dir"></div><div id="banner"></div><div id="hit">✕</div><div id="rel"><div></div></div><div id="msg"></div>
  <div class="hp"><span>HEALTH <b id="hpn">100</b></span><div class="bar"><div class="fill" id="hpf"></div></div></div>
  <div class="ammo"><b id="am">30</b> <i>/ <span id="rs">120</span></i><small id="wn">PISTOL</small><small id="slots"></small><small id="eq"></small></div>
  <div id="scope"></div><div id="hurt"></div><div id="czlow"></div><div id="czwarn"></div><div id="perks"></div><div id="pfx"></div><div id="pups"></div><div id="bears"></div><canvas id="mm" width="140" height="140"></canvas>
</div>
<div id="overlay">
  <div class="panel">
    <h1 id="ptitle">CALL OF ZOMB</h1><p id="psub">Round-based zombie survival.</p>
    <button id="bmain">START</button><button id="brest" style="display:none">RESTART</button><button id="bmaps">MAP SELECT</button><button id="bopts">OPTIONS</button><button id="bcred">CREDITS</button>
    <div class="keys"><b>WASD</b> move<br><b>Shift</b> sprint<br><b>Space</b> jump<br><b>Mouse</b> look<br><b>Click</b> shoot (hold)<br><b>R</b> reload<br><b>E</b> buy / use<br><b>1-2</b> switch gun<br><b>Q</b> next gun<br><b>V</b> knife<br><b>G</b> frag grenade<br><b>F</b> flashlight<br><b>H</b> test damage<br><b>Esc</b> pause</div>
    <div id="note"></div>
  </div>
  <div class="panel scr" id="scrMaps" hidden><h1>MAP SELECT</h1><p>Choose a map. More maps unlock by completing main quests.</p><div id="mapGrid"></div><button class="back">BACK</button></div>
  <div class="panel scr" id="scrOpts" hidden><h1>OPTIONS</h1>
    <label class="opt">MOUSE SENSITIVITY <input id="sens" type="range" min="0.3" max="2.5" step="0.1" value="1"><output></output></label>
    <label class="opt">MASTER VOLUME <input id="ovol" type="range" min="0" max="1" step="0.05" value="1"><output></output></label>
    <label class="opt">FIELD OF VIEW <input id="ofov" type="range" min="60" max="100" step="1" value="75"><output></output></label>
    <label class="opt">OPTIMIZED MODE <input id="operf" type="checkbox"><output></output></label>
    <label class="opt">UI SCALE <input id="oui" type="range" min="0.7" max="1.4" step="0.05" value="1"><output></output></label>
    <button id="bkb">KEY BINDINGS</button><button class="back">BACK</button></div>
  <div class="panel scr" id="scrKb" hidden><h1>KEY BINDINGS</h1><p>Click an action, then press a key or mouse button. Esc cancels.</p><div id="kbList"></div><button id="kbReset">RESET TO DEFAULTS</button><button class="back">BACK</button></div>
  <div class="panel scr" id="scrCred" hidden><h1>CREDITS</h1><p>CALL OF ZOMB · LOAD 47</p><div class="cred">GAME DESIGN<br><b>YOU</b><br><br>CODE &amp; ART<br><b>BUILT WITH CLAUDE</b><br><br>ENGINE<br><b>THREE.JS</b><br><br>INSPIRED BY<br><b>CLASSIC ROUND-BASED ZOMBIES</b></div><button class="back">BACK</button></div>
</div>
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<script>window.THREE||document.write('<script src="vendor/three.min.js"><\/script>')</script> <!-- offline fallback: run "npm run vendor" once -->
<script>
(() => {
'use strict';
/* ---------- Master volume: every AudioContext's destination is a shared-volume gain node ---------- */
const VOLS = []; { const Base = window.AudioContext || window.webkitAudioContext; if (Base) { const dGet = Object.getOwnPropertyDescriptor(Base.prototype, 'destination') || Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Base.prototype), 'destination');
  class VolAC extends Base { constructor(...a) { super(...a); const g = this.createGain(); g.gain.value = OPT.vol; g.connect(dGet.get.call(this)); Object.defineProperty(this, 'destination', {get: () => g}); VOLS.push(g); } }
  window.AudioContext = VolAC; window.webkitAudioContext = VolAC; } }
const OPT = Object.assign({sens:1, csens:2, vol:1, fov:75, ui:1, map:'load47'}, (() => { try { return JSON.parse(localStorage.getItem('deadyard.opts')) || {}; } catch (e) { return {}; } })());
const BUNKER = OPT.map === 'bunker', NACHT = OPT.map === 'nacht' || BUNKER /* NACHT also means: no Load 47 content */, LOADED_MAP = OPT.map, START = BUNKER ? {x:-12, z:2} : NACHT ? {x:-21, z:3} : {x:0, z:30}; // which map this page load builds (map select reloads the page)
if (OPT.perf === undefined) OPT.perf = /CrOS/.test(navigator.userAgent); // Chromebooks start in optimized mode
const KB_DEF = {fwd:'KeyW', back:'KeyS', left:'KeyA', right:'KeyD', sprint:'ShiftLeft', jump:'Space', fire:'Mouse0', aim:'Mouse2', reload:'KeyR', use:'KeyE', swap:'KeyQ', melee:'KeyV', nade:'KeyG', light:'KeyF', pause:'KeyP'};
const KB_NAMES = {fwd:'FORWARD', back:'BACK', left:'LEFT', right:'RIGHT', sprint:'SPRINT', jump:'JUMP', fire:'FIRE', aim:'AIM', reload:'RELOAD', use:'USE / BUY', swap:'SWITCH WEAPON', melee:'KNIFE', nade:'GRENADE', light:'FLASHLIGHT', pause:'PAUSE'};
const KB = Object.assign({}, KB_DEF, OPT.kb || {});
const keyName = c => ({Mouse0:'LMB', Mouse1:'MMB', Mouse2:'RMB', Space:'SPACE', ShiftLeft:'SHIFT', ShiftRight:'R-SHIFT', ControlLeft:'CTRL', AltLeft:'ALT', Tab:'TAB'})[c] || c.replace(/^Key|^Digit/, '').toUpperCase();
const held = a => !!keys[KB[a]] || (a === 'sprint' && KB.sprint === 'ShiftLeft' && keys.ShiftRight);
const saveOpts = () => { try { localStorage.setItem('deadyard.opts', JSON.stringify(OPT)); } catch (e) {} };
/* ---------- Config & state ---------- */
const CFG = {walk:4.8, sprint:7.4, jump:6.6, grav:22, stam:4, stamRegen:2, eye:1.7, R:.4, mag:30, reserve:120, fireDelay:.1, reloadTime:1.7, maxHp:100, regenDelay:5, regenRate:12, bound:43};
const S = {mode:'menu', hp:100, ammo:30, reserve:120, points:500, reload:0, cd:0, lastHit:-99, sens:1, time:0, firing:false, recoil:0, rldT:1.7, slot:0, slots:[], perks:{}, down:0, dip:0, insta:0, dpts:0, mcd:0, shake:0, bshake:0, nades:2, ncd:0};
const $ = id => document.getElementById(id);
const keys = {};
const WPN = { // dmg per bullet/pellet, dly = seconds between shots, rec = recoil, cost = wall-buy price (box-only guns have 0), vm = viewmodel scale
  pistol:{n:'PISTOL',mag:8,res:64,dly:.2,rld:1.4,dmg:40,pel:1,spr:.8,rec:1.2,cost:0,semi:1,vm:[.7,.9,.55]},
  m4:{n:'ASSAULT RIFLE',mag:30,res:120,dly:.1,rld:1.8,dmg:34,pel:1,spr:1,rec:1,cost:1200,vm:[1,1,1]},
  smg:{n:'SMG-9',mag:32,res:160,dly:.065,rld:1.5,dmg:24,pel:1,spr:1.7,rec:.7,cost:1000,vm:[.9,.95,.7]},
  shotgun:{n:'PUMP SHOTGUN',mag:6,res:48,dly:.8,rld:2.4,dmg:24,pel:8,spr:9,rec:3.5,cost:1500,semi:1,vm:[1.1,1.1,1.25]},
  rifle:{n:'BATTLE RIFLE',mag:20,res:100,dly:.14,rld:1.9,dmg:60,pel:1,spr:.6,rec:1.8,cost:1800,vm:[1,1,1.15]},
  ray:{n:'RAY GUN',mag:20,res:160,dly:.22,rld:2.6,dmg:110,pel:1,spr:.3,rec:1.4,cost:0,splash:2.5,col:0x66ffcc,glow:0x118855,vm:[1.1,1.2,.8]}, // wonder weapon: mystery box only
  lmg:{n:'HEAVY LMG',mag:75,res:225,dly:.085,rld:4.2,dmg:42,pel:1,spr:1.3,rec:1.3,cost:0,vm:[1,1,1]},
  sniper:{n:'LONGSHOT .50',mag:5,res:30,dly:1.1,rld:3,dmg:450,pel:1,spr:.05,rec:6,cost:0,semi:1,vm:[1,1,1]},
  revolver:{n:'IRON SIX',mag:6,res:48,dly:.32,rld:2.6,dmg:150,pel:1,spr:.4,rec:4,cost:0,semi:1,vm:[1,1,1]},
  flame:{n:'FIRESTARTER',mag:100,res:0,dly:.06,rld:0,dmg:30,pel:1,spr:0,rec:0,cost:0,flame:1,vm:[1,1,1]}, // infinite fuel, overheats
  thunder:{n:'THUNDER GUN',mag:2,res:12,dly:1,rld:3.2,dmg:5000,pel:1,spr:0,rec:5,cost:0,semi:1,thunder:1,col:0x66b8ff,glow:0x0c2a66,vm:[1.2,1.2,1.2]}, // wonder weapon (box only): sonic cone, 2 shots per mag
  t47:{n:'THE 47',mag:12,res:24,dly:.6,rld:3,dmg:500,pel:1,spr:0,rec:3,cost:0,semi:1,vm:[1.5,1.5,1.1]} // built at the workbench only; keep last (box preview uses the first 6)
};
let cur = WPN.pistol; const rayMat = new THREE.MeshBasicMaterial({color:0x66ffcc});
const PAP_NAMES = {pistol:'SIDEWINDER', m4:'THE RAZOR', smg:'HORNET SWARM', shotgun:'THUNDERCLAP', rifle:'HAMMERFALL', ray:'DOOMSDAY RAY', lmg:'DEATH MACHINE',sniper:'HEADHUNTER',revolver:'SIX SHOOTER',flame:'HELLFIRE',thunder:'ZEUS CANNON',t47:'OVERTIME'}, PAPW = {}, PAP_COL = {pistol:0x33ddff, m4:0xff3344, smg:0xff9a22, shotgun:0x55ff55, rifle:0xffdd33, ray:0xff44ff, lmg:0xff5522,sniper:0x33aaff,revolver:0xffcc44,flame:0xff4400,thunder:0x55aaff,t47:0xffaa00}; let FLASH0, FLASH_L0;
for (const k in WPN) { const w = WPN[k]; // upgraded copy: 1.8x damage, 1.5x magazine and reserve, purple glow / tracers, new name
  PAPW[k] = Object.assign({}, w, {n:PAP_NAMES[k], dmg:Math.round(w.dmg*1.8), mag:Math.ceil(w.mag*1.5), res:Math.round(w.res*1.5), glow:(PAP_COL[k] >> 1) & 0x7f7f7f, col:PAP_COL[k], splash:w.splash && w.splash*1.4, vm:w.vm.map(v => v*1.06)}); }
const def = s => s.pap ? PAPW[s.w] : WPN[s.w];
function loadSlot() { const s = S.slots[S.slot]; cur = def(s); S.ammo = s.ammo; S.reserve = s.res; $('wn').textContent = cur.n; $('wn').style.color = s.pap ? '#c79bff' : ''; papStrip.visible = !!s.pap; if (s.pap) papStrip.material.color.setHex(cur.col);
  if (FLASH0 === undefined) { FLASH0 = flashMesh.material && flashMesh.material.color ? flashMesh.material.color.getHex() : 0; FLASH_L0 = flashLight.color.getHex(); }
  if (flashMesh.material && flashMesh.material.color) flashMesh.material.color.setHex(s.pap ? cur.col : FLASH0); flashLight.color.setHex(s.pap ? cur.col : FLASH_L0);
  $('slots').innerHTML = S.slots.map((q,i) => q ? '<span style="' + (i===S.slot ? 'color:#fff' : '') + '">' + (i+1) + ' ' + def(q).n + '</span>' : '').filter(Boolean).join(' · ');
  applySkin(s.w); Skins[s.w].traverse(o => { if (o.isMesh && o.material.emissive && !o.material.userData.lit) o.material.emissive.setHex(cur.glow || 0); }); }
function saveSlot() { const s = S.slots[S.slot]; s.ammo = S.ammo; s.res = S.reserve; }
function selectSlot(n) { if (!S.slots[n] || n === S.slot || PAP.busy) return; saveSlot(); S.slot = n; S.reload = 0; $('rel').style.display = 'none'; loadSlot(); S.cd = .3; }
function swapGun() { for (let k=1;k<S.slots.length;k++) { const i = (S.slot+k) % S.slots.length; if (S.slots[i]) return selectSlot(i); } }
const hasGun = k => S.slots.some(s => s && s.w===k), repl = k => (!hasGun(k) && S.slots.every(Boolean)) ? ' - REPLACES ' + cur.n : ''; // both slots full -> the held gun gets replaced
function giveGun(key) { S.slots.length = 2; saveSlot(); const own = S.slots.findIndex(s => s && s.w===key);
  if (own >= 0) { S.slots[own].ammo = def(S.slots[own]).mag; S.slots[own].res = def(S.slots[own]).res; S.slot = own; }
  else { const f = S.slots.findIndex(s => !s), i = f >= 0 ? f : S.slot; S.slots[i] = {w:key, ammo:WPN[key].mag, res:WPN[key].res}; S.slot = i; }
  S.reload = 0; $('rel').style.display = 'none'; loadSlot(); }

/* ---------- Renderer / scene ---------- */
const renderer = new THREE.WebGLRenderer({antialias:!OPT.perf, powerPreference:'high-performance'});
renderer.setPixelRatio(OPT.perf ? Math.min(devicePixelRatio, 1)*.75 : Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.prepend(renderer.domElement);
const canvas = renderer.domElement;
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x05080d);
scene.fog = new THREE.FogExp2(0x0a0f14, 0.028);
const camera = new THREE.PerspectiveCamera(75, innerWidth/innerHeight, .05, 200);
camera.rotation.order = 'YXZ'; scene.add(camera);

const hemi = new THREE.HemisphereLight(0x4a5f80, 0x1a1510, .55); scene.add(hemi);
const moon = new THREE.DirectionalLight(0x9db4e0, .7);
moon.position.set(-30, 45, 20); moon.castShadow = true; moon.shadow.mapSize.set(2048, 2048);
Object.assign(moon.shadow.camera, {left:-50, right:50, top:50, bottom:-50, far:130}); scene.add(moon);
const flash = new THREE.SpotLight(0xfff0c8, 1.4, 38, .5, .6, 1.4);
flash.target.position.set(0, 0, -1); camera.add(flash, flash.target);

/* ---------- Procedural textures ---------- */
function makeTex(base, brick) {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d'); g.fillStyle = base; g.fillRect(0,0,256,256);
  for (let i=0;i<1800;i++){ g.fillStyle = Math.random()<.6 ? `rgba(0,0,0,${Math.random()*.18})` : `rgba(255,255,255,${Math.random()*.06})`;
    g.fillRect(Math.random()*256, Math.random()*256, 1+Math.random()*7, 1+Math.random()*4); }
  if (brick) { g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 2;
    for (let y=0;y<256;y+=32){ g.beginPath(); g.moveTo(0,y); g.lineTo(256,y); g.stroke();
      for (let x=(y/32%2)*32;x<256;x+=64){ g.beginPath(); g.moveTo(x,y); g.lineTo(x,y+32); g.stroke(); } } }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
const TEX = {ground:makeTex('#3a3830'), brick:makeTex('#6a4a3e', true), conc:makeTex('#6d6d68'), metal:makeTex('#4b514c'), wood:makeTex('#5a4630')};
const MCACHE = {};
function mat(name, w, h) { const k = name + Math.round(w) + 'x' + Math.round(h); if (MCACHE[k]) return MCACHE[k];
  const t = TEX[name].clone(); t.needsUpdate = true; t.repeat.set(Math.max(w,.5)/4, Math.max(h,.5)/4);
  return MCACHE[k] = new THREE.MeshStandardMaterial({map:t, roughness:.95});
}

/* ---------- World building helpers ---------- */
const solids = [], colliders = [], lamps = [], targets = [];
function box(x, y, z, w, h, d, m, o = {}) { // x,z = centre, y = base
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w,h,d), m);
  mesh.position.set(x, y+h/2, z); if (o.ry) mesh.rotation.y = o.ry;
  mesh.castShadow = mesh.receiveShadow = true; scene.add(mesh); solids.push(mesh);
  if (o.col !== false) colliders.push({x0:x-w/2, x1:x+w/2, z0:z-d/2, z1:z+d/2, h:y+h, y0:y, stand:!!o.stand});
  return mesh;
}
// Wall run along X (horiz) or Z, with optional door / window opening
function wall(cx, cz, len, horiz, h, name, op) {
  const t = .4, W = (l,hh) => horiz ? [l,hh,t] : [t,hh,l], m = (l,hh) => mat(name, l, hh);
  const put = (off, l, y, hh, col=true, stand=false) => { if (l<=0||hh<=0) return;
    const [w,hh2,d] = W(l,hh); box(horiz?cx+off:cx, y, horiz?cz:cz+off, w, hh2, d, m(l,hh), {col, stand}); };
  if (!op) return put(0, len, 0, h);
  const side = (len-op.w)/2, o = side/2 + op.w/2;
  put(-o, side, 0, h); put(o, side, 0, h);
  put(0, op.w, 0, op.y0, true, true);                  // sill (vaultable)
  put(0, op.w, op.y1, h-op.y1, false);                 // lintel
}
function building(x, z, w, d, h, o) {
  const door = {w:2.4, y0:0, y1:2.5}, win = {w:1.6, y0:1, y1:2.3}, mn = o.mat || 'brick';
  wall(x, z-d/2, w, true, h, mn, o.door==='n'?door:win);
  wall(x, z+d/2, w, true, h, mn, o.door==='s'?door:win);
  wall(x-w/2, z, d, false, h, mn, o.door==='w'?door:null);
  wall(x+w/2, z, d, false, h, mn, o.door==='e'?door:null);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(w,d), mat('conc', w, d));
  floor.rotation.x = -Math.PI/2; floor.position.set(x, .03, z); floor.receiveShadow = true; scene.add(floor); solids.push(floor);
  if (o.roof !== false) box(x, h, z, w+.4, .3, d+.4, mat('conc', w, d), {col:false});
  if (o.light) { const l = new THREE.PointLight(0xff9a50, 1.1, 14, 1.6); l.position.set(x, Math.min(h-1, 3), z); scene.add(l); lamps.push({l, base:1.1}); }
}

/* ---------- The map: abandoned facility built from a 14x14 room grid (6 m cells) ---------- */
// ---- NACHT DER TOTEN: a bunker built as a loop of rooms. S start room (spawn), H hallway, B bar, J hall, T storage, V stair hall, K kitchen, N link hall.
// Loop: S -> H -> B -> J -> T -> V -> K -> N -> S. Paid doors: S-H 750, S-N 1250, B-J 1000. Everything else is an open archway.
const NACHT_MAP = ['..............','..............','..BBBJJTTT....','..BBBJJTTT....','...H....V.....','...H....V.....','..SSS..KKK....','..SSS..KKK....','..SSSNNKKK....','..............','..............','..............','..............','..............'];
const NACHT_ROOM = {S:'conc', H:'brick', B:'brick', J:'conc', T:'brick', V:'brick', K:'conc', N:'conc'};
const NACHT_LINKS = [[-21,-6,1,750],[-21,-18,1,0],[-12,-21,0,1000],[0,-21,0,0],[9,-18,1,0],[9,-6,1,0],[-12,9,0,1250],[0,9,0,0]];
const NACHT_GATES = [[-30,-3,-1,0],[-30,9,-1,0],[-21,12,0,1],[-27,-30,0,-1],[-15,-30,0,-1],[-30,-27,-1,0],[-3,-30,0,-1],[3,-30,0,-1],[15,-30,0,-1],[18,-21,1,0],[18,-3,1,0],[18,9,1,0],[3,12,0,1]];
/*DATA*/
const BK_MAP = ['..............', '..............', '..............', '..............', '....PPRRCC....', '....PPRRCC....', '....SSMM......', '....SSMM......', '..............', '..............', '..............', '..............', '..............', '..............'];
const BK_LINKS = [[-6,-3,0,750],[-15,-6,1,1000],[-3,-6,1,0],[-6,-15,0,0],[6,-15,0,1250]];
const BK_GATES = [[-18,-3,-1,0],[-15,6,0,1],[3,6,0,1],[6,3,1,0],[-18,-15,-1,0],[-9,-18,0,-1],[-3,-18,0,-1],[15,-18,0,-1],[18,-9,1,0]];
const CS = 6, GW = 14, OX = -42, WH = 4;
// S start room, N north hall, C courtyard, W west hall, P power room, Q link hall, E east hall, A armory, F armory-courtyard hall
const MAP = BUNKER ? BK_MAP : NACHT ? NACHT_MAP : ['......XX......','..CCCCCCCCCC..','..CCCCCCCCCC..','..CCCCCCCCCC..','.QCCCCCCCCCC..','.QYYYYYN..F...','PPYYYYYN..F...','PPYYYYYN..AAA.','PPYYYYYN..AAA.','.WYYYYYN..AAA.','.W...SSSSS.E..','.W...SSSSSEE..','.WWWWSSSSS....','.....SSSSS....'];
const ROOM = BUNKER ? {S:'conc', M:'brick', P:'metal', R:'conc', C:'brick'} : NACHT ? NACHT_ROOM : {S:'conc', N:'conc', C:'brick', W:'metal', P:'metal', Q:'brick', E:'conc', A:'brick', F:'conc', X:'metal', Y:'brick'};
// doorways: [edge centre x, z, horizontal wall?, price]  (price 0 = open archway)
const LINKS = BUNKER ? BK_LINKS : NACHT ? NACHT_LINKS : [[3,18,1,500],[3,-12,1,750],[-12,33,0,750],[-33,12,1,1000],[-33,-6,1,0],[-30,-15,0,0],[18,27,0,1250],[27,18,1,0],[21,0,1,1500],[21,-12,1,0],[3,-36,1,-1],[0,9,0,750],[-15,-12,1,1000]]; // + hall -> centre yard, courtyard -> centre yard // last one = sealed vault door (opened by the teddy bears)
// boarded windows in exterior walls: [x, z, outward x, outward z]
const GATE_AT = BUNKER ? BK_GATES : NACHT ? NACHT_GATES : [[-21,18,0,1],[-15,18,0,1],[-3,42,0,1],[18,33,1,0],[-15,-36,0,-1],[15,-36,0,-1],[30,-27,1,0],[-42,9,-1,0],[36,9,1,0]];
const cellId = (i, j) => (MAP[j] && MAP[j][i]) || '.';
const zoneAt = (x, z) => cellId(Math.floor((x-OX)/CS), Math.floor((z-OX)/CS));
const ekey = (x, z, h) => x + ',' + z + ',' + h;
/*END*/
const ground = new THREE.Mesh(new THREE.PlaneGeometry(100,100), mat('ground', 100, 100));
ground.rotation.x = -Math.PI/2; ground.receiveShadow = true; scene.add(ground); solids.push(ground);
const wood = mat('wood',2,2), metal = mat('metal',3,2);
const OP = {}, Doors = [], activeZones = new Set(['S']), explored = new Set(['S']); let powerLamp = {base:0}, upOpen = false;
LINKS.forEach(([x,z,h]) => OP[ekey(x,z,h)] = {w:3, y0:0, y1:3});
GATE_AT.forEach(([x,z,ox,oz]) => OP[ekey(x,z,oz!==0?1:0)] = {w:5, y0:0, y1:3.2});
const GATES = GATE_AT.map(([x,z,ox,oz]) => ({x, z, ox, oz, zone:zoneAt(x-ox, z-oz)}));
if (!NACHT || BUNKER) { // outside scenery: visual only (no colliders), so zombie paths are unchanged
  const put = (x, y, z, w, h, d, m, ry = 0, rz = 0) => { const q = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); q.position.set(x, y, z); q.rotation.set(0, ry, rz); q.castShadow = q.receiveShadow = true; scene.add(q); };
  const bark = new THREE.MeshStandardMaterial({color:0x2a221c}), rubble = mat('conc', 1, 1), ruin = mat('brick', 4, 3);
  for (let t = -48; t <= 48; t += 4) for (const [x, z] of [[t,-48],[t,48],[-48,t],[48,t]]) { put(x, 1.1, z, .18, 2.2, .18, wood); for (const y of [.8, 1.6]) put(x, y, z, z*z === 2304 ? 4 : .06, .08, z*z === 2304 ? .06 : 4, metal); } // perimeter fence
  const free = (x, z) => [-2,0,2].every(i => [-2,0,2].every(j => zoneAt(x+i, z+j) === '.')) && GATES.every(g => Math.hypot(x-g.x, z-g.z) > 9);
  let seed = 7; const r = () => (seed = (seed*16807) % 2147483647) / 2147483647;
  for (let i = 0, n = 0; i < 600 && n < 90; i++) { const x = r()*92-46, z = r()*92-46; if (!free(x, z)) continue; n++;
    if (n % 3 === 0) { const h = 3 + r()*2; put(x, h/2, z, .3, h, .3, bark); put(x+.5, h*.75, z, 1.3, .12, .12, bark, 0, .6); put(x-.4, h*.6, z, 1, .1, .1, bark, 0, -.7); }  // dead tree
    else if (n % 11 === 0) { const h = 1.5 + r()*2.5; put(x, h/2, z, 3, h, .4, ruin, r()*3); }  // broken wall
    else put(x, .2, z, .4 + r(), .25 + r()*.4, .4 + r(), rubble, r()*3, r()*.3); }
}
for (let j=0;j<GW;j++) for (let i=0;i<GW;i++) { const r = cellId(i,j); if (r==='.') continue;
  const cx = OX+i*CS+CS/2, cz = OX+j*CS+CS/2, c = r==='C' || r==='Y';
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(CS,CS), mat(c?'ground':'conc', CS, CS)); fl.rotation.x = -Math.PI/2; fl.position.set(cx,.03,cz); fl.receiveShadow = true; scene.add(fl); solids.push(fl);
  if (!c && !BUNKER && (r!=='S' || NACHT)) box(cx, WH, cz, CS+.1, .3, CS+.1, mat('conc', CS, CS), {col:false});
  [[1,0],[0,1],[-1,0],[0,-1]].forEach(([dx,dz]) => { const n = cellId(i+dx,j+dz); if (n===r || (n!=='.' && (dx<0 || dz<0))) return;
    const ex = cx+dx*CS/2, ez = cz+dz*CS/2, h = dz!==0 ? 1 : 0; wall(ex, ez, CS+.4, !!h, WH, ROOM[r], OP[ekey(ex,ez,h)]); }); }
(BUNKER ? [[-12,0,0xffa060],[0,0,0xff9a50],[-12,-12,0x9ab8ff],[0,-9,0xffb070]] : NACHT ? [[-21,3,0xffb070],[-21,-12,0xff9a50],[-21,-24,0xffa860],[-6,-24,0xff9a50],[9,-24,0xffb070],[9,-12,0xff9a50],[9,3,0xffb070],[-6,9,0xff9a50]] : [[3,30,0xff9a50],[3,3,0xffb070],[-22,33,0xffb070],[-36,3,0x7aff9a],[27,9,0xff9a50],[0,-39,0xaa66ff]]).forEach(([x,z,c],k) => {
  const l = new THREE.PointLight(c, 1.1, 16, 1.6); l.position.set(x,3,z); scene.add(l); const o = {l, base:1.1}; lamps.push(o); if (k===3) powerLamp = o; });
(BUNKER ? [[-28,-12],[28,-12],[-12,18],[8,-28]] : NACHT ? [[-38,-14],[26,-14],[-36,20],[24,22],[-6,-38],[8,22]] : [[-20,-30],[-8,-18],[26,-18],[10,-31],[-24,-22]]).forEach(([x,z]) => { // dead trees in the courtyard
  box(x,0,z,.5,4.2,.5,wood); for (let i=0;i<3;i++){ const b = box(x,2.2+i*.6,z,1.6,.12,.12,wood,{col:false,ry:i*2.1}); b.rotation.z = .4; } });
if (!NACHT) [[-26,-8],[-4,-8],[-27,14],[-5,15],[-9,9]].forEach(([x,z]) => { box(x,0,z,.5,4.2,.5,wood); for (let i=0;i<3;i++){ const b = box(x,2.2+i*.6,z,1.6,.12,.12,wood,{col:false,ry:i*2.1}); b.rotation.z = .4; } });   // dead trees in the yard
(BUNKER ? [[-16.5,4.5,1.2],[4.5,-4.5,1.8],[-16.5,-16.5,1.2],[16.5,-16.5,1.2]] : NACHT ? [[-24,6,1.2],[-17,-1.5,1.2],[-17,-.3,1.8],[3,-21,1.2],[15,-22.5,1.8],[-3,-26,1.2]] : [[-24,-6,1.2],[-22.7,-5.8,1.8],[-6,12,1.2],[-27,3,1.2],[8,-24,1.2],[-16,-20,1.2],[-17,-19.6,1.8],[-9,38,1.2],[-9,41,1.2],[30,3,1.2]]).forEach(([x,z,h]) => box(x,0,z,1.2,h,1.2,wood,{stand:true})); // crates
(NACHT ? [] : [[-12,-30,true],[14,-16,false]]).forEach(([x,z,ax]) => { // wrecked cars
  const w = ax?4.2:1.9, d = ax?1.9:4.2; box(x,.3,z,w,.8,d,mat('metal',4,1),{stand:true});
  box(x,1.1,z,ax?2.2:1.7,.7,ax?1.7:2.2,mat('metal',2,1),{col:false}); });
if (!NACHT) { box(0,0,-24,.2,5,.2,metal); const lampL = new THREE.PointLight(0xffe0a0, 1.2, 20, 1.5); lampL.position.set(0,4.8,-24); scene.add(lampL); lamps.push({l:lampL, base:1.2}); }
if (NACHT && !BUNKER) { // furniture: bar counter, hall table, kitchen table + counter
  box(-21,0,-25,6,1.1,1,wood,{stand:true}); box(-6,0,-24,2,.9,1.2,wood,{stand:true}); box(9,0,3,4,.9,1.4,wood,{stand:true}); box(9,0,-9,.9,.9,1.8,metal,{stand:true}); }
{ const p = new Float32Array(900); for (let i=0;i<300;i++){ const a=Math.random()*6.28, e=.15+Math.random()*1.2, r=150; p.set([Math.cos(a)*Math.cos(e)*r, Math.sin(e)*r, Math.sin(a)*Math.cos(e)*r], i*3); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p,3));
  scene.add(new THREE.Points(g, new THREE.PointsMaterial({size:1.2, color:0xffffff, fog:false}))); }
function recalcZones() { activeZones.clear(); activeZones.add('S'); if (upOpen) activeZones.add('C'); let ch = true; // zones reachable from the start through open doorways
  while (ch) { ch = false; for (const d of Doors) if (d.open) { const a = activeZones.has(d.za), b = activeZones.has(d.zb);
    if (a !== b) { activeZones.add(d.za); activeZones.add(d.zb); ch = true; } } } }
const MM = $('mm').getContext('2d'), cellAt = zoneAt;
function drawMap() { const g = MM, k = 140/(GW*CS); g.clearRect(0,0,140,140);
  for (let j=0;j<GW;j++) for (let i=0;i<GW;i++) { const r = cellId(i,j); if (r==='.' || !explored.has(r)) continue;
    g.fillStyle = r==='C' || r==='Y' ? '#2f4a2c' : r==='P' ? '#2c4a4a' : '#4a463a'; g.fillRect(i*CS*k, j*CS*k, CS*k+.6, CS*k+.6); }
  for (const d of Doors) { if (!explored.has(d.za) && !explored.has(d.zb)) continue; g.fillStyle = d.open ? '#4c4' : '#e33';
    const x = (d.x-OX)*k, z = (d.z-OX)*k; d.h ? g.fillRect(x-4, z-1.2, 8, 2.4) : g.fillRect(x-1.2, z-4, 2.4, 8); }
  g.save(); g.translate((P.pos.x-OX)*k, (P.pos.z-OX)*k); g.rotate(-P.yaw); g.fillStyle = '#fff';
  g.beginPath(); g.moveTo(0,-5); g.lineTo(3.5,4); g.lineTo(-3.5,4); g.fill(); g.restore(); }

/* ---------- Weapon viewmodel ---------- */
const gun = new THREE.Group(), gm = c => new THREE.MeshStandardMaterial({color:c, roughness:.6, metalness:.5});
const part = (w,h,d,x,y,z,c) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w,h,d), gm(c)); m.position.set(x,y,z); gun.add(m); return m; };
part(.07,.1,.5,0,0,0,0x222426); part(.04,.04,.3,0,.01,-.38,0x15161a); part(.06,.12,.2,0,-.02,.3,0x2a2d30);
const mag = part(.05,.14,.07,0,-.12,.08,0x1a1a1c); mag.rotation.x = .2; part(.04,.1,.05,0,-.1,.2,0x1a1a1c); part(.03,.04,.1,0,.075,-.1,0x111);
const muzzle = new THREE.Object3D(); muzzle.position.set(0,.01,-.55); gun.add(muzzle);
const flashMesh = new THREE.Mesh(new THREE.PlaneGeometry(.22,.22), new THREE.MeshBasicMaterial({color:0xffd070, transparent:true, opacity:.9, depthWrite:false}));
flashMesh.position.copy(muzzle.position); flashMesh.visible = false; gun.add(flashMesh);
const flashLight = new THREE.PointLight(0xffb050, 0, 9); flashLight.position.set(0,0,-.7); gun.add(flashLight);
const GUN_POS = new THREE.Vector3(.26,-.24,-.5); gun.position.copy(GUN_POS); camera.add(gun);
/* ---------- Gun models: one detailed model per weapon, used for the viewmodel and the Mystery Box preview ---------- */
const GC = {steel:0x3a3e44, dark:0x17181b, poly:0x26292d, wood:0x6a4424, brass:0xb08a3a, red:0x8a1c14, olive:0x3c4430, yellow:0xd89a10};
function mkSkin(k) { const g = new THREE.Group(), M = {}, mt = c => M[c] || (M[c] = new THREE.MeshStandardMaterial({color:c, roughness:c===GC.wood ? .8 : .45, metalness:c===GC.wood ? .05 : .7}));
  const B = (w,h,d,x,y,z,c,rx) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w,h,d), mt(c)); o.position.set(x,y,z); if (rx) o.rotation.x = rx; g.add(o); return o; };
  const Z = (r,l,x,y,z,c,r2) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(r2 ?? r,r,l,14), mt(c)); o.rotation.x = Math.PI/2; o.position.set(x,y,z); g.add(o); return o; };
  const E = (c, o) => { o.material = new THREE.MeshStandardMaterial({color:c, emissive:c, emissiveIntensity:1}); o.material.userData.lit = 1; return o; };
  let mag = [0,-.12,.08,1,1,1];
  if (k==='pistol') { B(.05,.055,.26,0,.03,-.05,GC.steel); B(.045,.04,.22,0,-.01,-.03,GC.dark); B(.046,.13,.06,0,-.09,.07,GC.dark,.25); Z(.012,.03,0,.035,-.19,GC.dark); B(.01,.015,.01,0,.065,-.16,GC.dark); B(.03,.015,.01,0,.065,.06,GC.dark); B(.01,.03,.04,0,-.04,.0,GC.dark); mag = [0,-.12,.08,.85,.9,.8]; }
  if (k==='m4') { B(.06,.09,.32,0,0,0,GC.poly); B(.065,.07,.26,0,.005,-.29,GC.dark); Z(.013,.2,0,.01,-.51,GC.dark); Z(.02,.05,0,.01,-.62,GC.dark); B(.03,.015,.46,0,.053,-.12,GC.dark); B(.035,.05,.06,0,.085,-.02,GC.dark); B(.02,.05,.02,0,.06,-.38,GC.dark); B(.05,.08,.22,0,-.02,.27,GC.poly); B(.04,.1,.05,0,-.09,.11,GC.poly,.3); mag = [0,-.12,-.04,1,1.1,1]; }
  if (k==='smg') { B(.06,.08,.3,0,0,0,GC.dark); B(.05,.05,.1,0,-.005,-.18,GC.poly); Z(.026,.18,0,.01,-.33,GC.dark); B(.015,.015,.22,.02,0,.25,GC.steel); B(.015,.015,.22,-.02,0,.25,GC.steel); B(.05,.06,.02,0,0,.36,GC.steel); B(.04,.1,.05,0,-.09,.08,GC.poly,.3); B(.02,.03,.08,0,.055,-.02,GC.dark); mag = [0,-.15,-.06,.8,1.6,.8]; }
  if (k==='shotgun') { B(.06,.08,.22,0,0,0,GC.steel); Z(.018,.56,0,.03,-.39,GC.dark); Z(.015,.44,0,-.01,-.33,GC.dark); B(.07,.055,.17,0,-.01,-.3,GC.wood); B(.055,.09,.3,0,-.035,.25,GC.wood); B(.04,.1,.05,0,-.08,.1,GC.wood,.3); B(.01,.015,.01,0,.05,-.66,GC.brass); mag = [0,-.05,.0,.6,.3,.6]; }
  if (k==='rifle') { B(.06,.08,.36,0,0,0,GC.dark); B(.065,.06,.3,0,0,-.31,GC.wood); Z(.014,.22,0,.01,-.56,GC.dark); Z(.024,.24,0,.085,-.05,GC.dark); Z(.032,.05,0,.085,-.19,GC.dark); Z(.03,.05,0,.085,.09,GC.dark); B(.02,.04,.03,0,.05,-.05,GC.dark); B(.055,.1,.3,0,-.025,.3,GC.wood); B(.04,.1,.05,0,-.09,.1,GC.wood,.3); mag = [0,-.11,-.05,1,.8,1]; }
  if (k==='ray') { const b = new THREE.Mesh(new THREE.SphereGeometry(.1,16,12), mt(0x3a2f2a)); b.scale.set(.7,.8,1.6); g.add(b); Z(.03,.2,0,.02,-.2,GC.steel,.05); for (let i=0;i<3;i++) E(0x66ffcc, Z(.055,.012,0,.02,-.12-i*.06,GC.steel)); E(0xff3a2a, B(.06,.03,.08,0,.08,.02,GC.dark)); B(.04,.11,.05,0,-.1,.08,0x5a4a3a,.25); mag = [0,-.06,.1,.6,.4,.6]; }
  if (k==='lmg') { B(.09,.11,.42,0,0,0,GC.olive); Z(.032,.3,0,.01,-.36,GC.dark); Z(.016,.18,0,.01,-.58,GC.dark); B(.02,.04,.16,0,.08,-.05,GC.dark); B(.008,.15,.008,.04,-.08,-.42,GC.steel,-.4); B(.008,.15,.008,-.04,-.08,-.42,GC.steel,-.4); B(.06,.1,.28,0,-.02,.3,GC.olive); B(.045,.11,.05,0,-.1,.12,GC.dark,.3); B(.02,.03,.12,.06,.03,-.02,GC.brass); mag = [.03,-.12,-.02,2,.9,1.6]; }
  if (k==='sniper') { B(.06,.08,.34,0,0,0,GC.olive); Z(.014,.52,0,.02,-.43,GC.dark); Z(.024,.07,0,.02,-.72,GC.dark); Z(.028,.3,0,.095,-.03,GC.dark); Z(.04,.06,0,.095,-.2,GC.dark); E(0x2a6aff, Z(.03,.01,0,.095,-.23,GC.dark)); B(.02,.05,.03,0,.055,-.03,GC.dark); Z(.008,.07,.045,.035,.06,GC.steel); B(.055,.1,.32,0,-.02,.32,GC.olive); B(.04,.1,.05,0,-.09,.1,GC.olive,.3); mag = [0,-.1,-.03,.9,.6,1]; }
  if (k==='revolver') { B(.045,.07,.13,0,.0,0,GC.steel); const c = Z(.036,.075,0,.005,-.02,GC.steel); c.rotation.z = .3; Z(.016,.2,0,.025,-.17,GC.steel); B(.012,.03,.18,0,.052,-.17,GC.steel); B(.045,.13,.06,0,-.09,.08,GC.wood,.35); B(.01,.03,.02,0,.05,.07,GC.dark); mag = null; }
  if (k==='flame') { Z(.03,.42,0,0,-.12,GC.steel); Z(.05,.1,0,0,-.37,GC.dark,.035); for (let i=0;i<4;i++) E(0xff6a10, Z(.034,.01,0,0,-.05-i*.05,GC.steel)); E(0x3a8aff, B(.015,.015,.015,0,-.035,-.43,GC.dark));
    const t = new THREE.Mesh(new THREE.CylinderGeometry(.055,.055,.22,14), mt(GC.red)); t.rotation.z = Math.PI/2; t.position.set(0,-.08,.02); g.add(t); B(.04,.1,.05,0,-.09,.16,GC.dark,.3); B(.05,.08,.2,0,-.02,.28,GC.dark); B(.07,.012,.05,0,.04,-.05,GC.brass); mag = null; }
  if (k==='thunder') { B(.09,.11,.34,0,0,0,GC.steel); B(.075,.07,.2,0,.005,-.26,GC.dark); Z(.115,.24,0,.01,-.46,GC.steel,.055); Z(.12,.02,0,.01,-.58,GC.dark); E(0x55aaff, Z(.105,.012,0,.01,-.585,GC.steel));
    for (let i=0;i<3;i++) E(0x55aaff, Z(.078,.012,0,.01,-.14-i*.08,GC.steel)); B(.025,.04,.2,0,.08,-.03,GC.dark); const t = new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,.22,12), mt(GC.red)); t.rotation.x = Math.PI/2; t.position.set(.075,-.01,-.02); g.add(t);
    E(0xaaddff, B(.02,.02,.02,0,.105,-.1,GC.dark)); B(.045,.1,.05,0,-.09,.11,GC.dark,.3); B(.06,.09,.2,0,-.02,.28,GC.wood); mag = null; }
  if (k==='t47') { B(.1,.12,.36,0,0,0,GC.yellow); Z(.04,.26,0,.02,-.31,GC.dark); Z(.05,.04,0,.02,-.45,GC.steel); B(.11,.02,.3,0,.07,-.02,GC.dark); B(.05,.12,.06,0,-.1,.12,GC.dark,.3); B(.06,.1,.18,0,-.01,.27,GC.dark); for (const s of [-1,1]) B(.01,.06,.3,s*.055,0,-.02,0x111111); mag = [0,-.13,-.02,1.6,1,1.4]; }
  g.userData.mag = mag; return g; }
/* ---------- First-person arms: gloved hands on the grip and the foregrip of each gun ---------- */
const HANDS = {pistol:[0,-.08,.07,-.015,-.1,.05], m4:[0,-.08,.11,0,-.04,-.3], smg:[0,-.08,.08,0,-.03,-.18], shotgun:[0,-.07,.1,0,-.04,-.3], rifle:[0,-.08,.1,0,-.03,-.31],
  ray:[0,-.09,.08,-.02,-.06,-.05], lmg:[0,-.09,.12,0,-.05,-.3], sniper:[0,-.08,.1,0,-.03,-.25], revolver:[0,-.08,.08,-.015,-.1,.06], flame:[0,-.08,.16,0,-.05,-.12], thunder:[0,-.1,.12,0,-.05,-.3], t47:[0,-.1,.12,0,-.06,-.22]};
const armSleeveM = new THREE.MeshStandardMaterial({color:0x2e3328, roughness:.95}), armGloveM = new THREE.MeshStandardMaterial({color:0x1a1a18, roughness:.8}), armSkinM = new THREE.MeshStandardMaterial({color:0xb08060, roughness:.9});
function mkArm(dir, side) { const g = new THREE.Group(), add = (w,h,d,x,y,z,m) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w,h,d), m); o.position.set(x,y,z); g.add(o); return o; };
  const h = new THREE.Group(); g.add(h); const fa = new THREE.Group(); fa.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1), dir.clone().normalize()); g.add(fa);
  const F = (w,hh,d,x,y,z,m) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w,hh,d), m); o.position.set(x,y,z); fa.add(o); return o; };
  F(.065,.06,.07,0,0,.02,armGloveM); F(.07,.065,.04,0,0,.07,armSkinM); F(.085,.08,.42,0,0,.3,armSleeveM); F(.09,.085,.04,0,0,.1,armSleeveM);   // glove, wrist, sleeve, cuff
  add(.07,.02,.06,0,.035,-.01,armGloveM); add(.02,.05,.03,side*.04,.01,-.02,armGloveM); add(.07,.05,.02,0,.0,-.04,armGloveM);             // fingers wrapped over, thumb, knuckles
  return g; }
const armR = mkArm(new THREE.Vector3(.2,-.45,1), 1), armL = mkArm(new THREE.Vector3(-.75,-.4,1), -1); gun.add(armR, armL);
function placeArms(k) { const p = HANDS[k] || HANDS.pistol; armR.position.set(p[0], p[1], p[2]); armL.position.set(p[3], p[4], p[5]); }
const baseParts = gun.children.filter(o => o.isMesh && o !== mag && o !== flashMesh && o !== armR && o !== armL), Skins = {};
function applySkin(k) { if (!Skins[k]) { Skins[k] = mkSkin(k); gun.add(Skins[k]); }
  for (const q in Skins) Skins[q].visible = q === k; baseParts.forEach(o => o.visible = false); gun.scale.set(1,1,1); placeArms(k);
  const m = Skins[k].userData.mag; mag.visible = !!m; if (m) { mag.position.set(m[0], m[1], m[2]); mag.scale.set(m[3], m[4], m[5]); } mag.userData.y = m ? m[1] : -.12; }

/* ---------- Wall-buys & perk machines (points spending) ---------- */
function sign(txt, sub, w, h, col) { const c = document.createElement('canvas'); c.width = 256; c.height = Math.round(256*h/w); const g = c.getContext('2d');
  g.fillStyle = col; g.fillRect(0,0,c.width,c.height); g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 4; g.strokeRect(6,6,c.width-12,c.height-12);
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = 'bold 30px Impact,sans-serif'; g.fillText(txt, 128, c.height*.45); g.font = '24px Impact,sans-serif'; g.fillText(sub, 128, c.height*.75);
  return new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)}); }
const Use = []; let useT = null;
const markW = () => ({c:scene.children.length, k:colliders.length, s:solids.length, l:lamps.length, u:Use.length});
function cutW(m) { if (!NACHT) return; scene.children.slice(m.c).forEach(o => scene.remove(o)); colliders.length = m.k; solids.length = m.s; lamps.length = m.l; Use.length = m.u; } // Load 47-only content (deck, upstairs, Pack-a-Punch, workbench...) is built, then removed again
function deny() { tone(180, 120, .18, 'square', .12); msg('NOT ENOUGH POINTS'); }
function wallBuy(key, price, x, z, ry, ix, iz, y = 0) { const m = new THREE.Mesh(new THREE.BoxGeometry(1.8,1,.06), sign(WPN[key].n, price+' PTS', 1.8, 1, '#3b3a2a'));
  m.position.set(x,1.5+y,z); m.rotation.y = ry; scene.add(m);
  Use.push({x:ix, z:iz, y, r:2.3, label:() => S.slots.some(s => s && s.w===key) ? '[E] BUY AMMO - ' + (price>>1) + ' PTS' : '[E] BUY ' + WPN[key].n + ' - ' + price + ' PTS' + repl(key),
    act() { const own = S.slots.findIndex(s => s && s.w===key);
      if (own >= 0) { if (S.points < (price>>1)) return deny(); S.points -= price>>1; S.slots[own].res = def(S.slots[own]).res; if (own === S.slot) S.reserve = cur.res; zsfx('wood'); return msg('AMMO PURCHASED'); }
      if (S.points < price) return deny(); S.points -= price; giveGun(key); msg('PURCHASED'); } }); }
const perkMats = [];
const PERKS = {jug:['JUGGERNOG',2500,'#b5281a','J'], speed:['SPEED COLA',3000,'#2a8a3a','S'], dt:['DOUBLE TAP',2000,'#c8a020','D'], rush:['RUSH HOUR',2000,'#18b8a8','R'], revive:['QUICK REVIVE',500,'#3a8aff','✚'], freight:['FREIGHT FIZZ',2500,'#e06a10','F'], stamin:['STAMIN-UP',2000,'#9a6ad8','U']};
const darkM = new THREE.MeshStandardMaterial({color:0x151515, roughness:.6, metalness:.4}), perkAnim = [];
let perkHudLast = []; function updatePerkHud() { const ks = Object.keys(S.perks); $('perks').innerHTML = ks.map(k => '<div class="pk' + (perkHudLast.includes(k) ? '' : ' new') + '" style="border-color:' + PERKS[k][2] + ';color:' + PERKS[k][2] + '" title="' + PERKS[k][0] + '">' + PERKS[k][3] + '</div>').join(''); perkHudLast = ks; }
function pfx(col) { const e = $('pfx'); e.style.transition = 'none'; e.style.background = 'radial-gradient(ellipse at center, transparent 35%, ' + col + ')'; e.style.opacity = .8; void e.offsetWidth; e.style.transition = 'opacity .9s'; e.style.opacity = 0; }
// Perks are wall-mounted bottle displays: backboard + shelf + a unique bottle + price sign. buyPerk() is the single purchase path (4-perk limit).
function buyPerk(key, note) { const [n, price, col] = PERKS[key]; if (S.perks[key]) return; if (!S.power) return msg('TURN ON THE POWER'); if (S.points < price) return deny();
  S.points -= price; S.perks[key] = 1; (S.order = S.order || []).push(key);
  if (S.order.length > 4) { const o = S.order.shift(); delete S.perks[o]; if (o==='jug') { CFG.maxHp = 100; S.hp = Math.min(S.hp, 100); } msg(PERKS[o][0] + ' DROPPED (4 PERK LIMIT)', 2.5); }
  if (key==='jug') { CFG.maxHp = 250; S.hp = 250; }
  tone(500,250,.15,'sine',.15); noise(.5,'bandpass',2000,600,.12,.15); msg(note || n + ' ACQUIRED', 2); updatePerkHud(); pfx(col); }
function perkBottle(key, g) { const em = (c, i) => new THREE.MeshStandardMaterial({color:c, emissive:c, emissiveIntensity:i, roughness:.25, metalness:.2}), dark = darkM;
  const add = (geo, m, x, y, z, rz) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); if (rz) o.rotation.z = rz; g.add(o); return o; }, C = (a,b,h,n) => new THREE.CylinderGeometry(a,b,h,n||14);
  if (key==='jug') { const m = em(0xd02818,.45); add(C(.2,.2,.42), m, 0,.21,0); add(C(.21,.21,.08), em(0xf0e8d8,.3), 0,.22,0); add(C(.08,.18,.1), m, 0,.47,0); add(C(.06,.06,.1), m, 0,.56,0); add(C(.075,.075,.04), dark, 0,.63,0);
    perkAnim.push(tm => g.position.y = g.userData.y + Math.sin(tm*2)*.03); }                                   // stout barrel, cream band, bobbing
  if (key==='speed') { const m = em(0x22b040,.5); add(C(.1,.11,.5), m, 0,.25,0); add(C(.035,.1,.18), m, 0,.59,0); add(C(.04,.04,.06), em(0xffffff,.4), 0,.7,0);
    add(new THREE.BoxGeometry(.05,.22,.02), em(0xffe030,.9), 0,.27,.11, .5); const r = add(new THREE.TorusGeometry(.17,.02,6,20), em(0x8aff9a,.9), 0,.3,0); r.rotation.x = Math.PI/2;
    perkAnim.push(tm => r.rotation.z = S.power ? tm*6 : 0); }                                                        // tall slim soda, lightning bolt, spinning ring
  if (key==='dt') { add(C(.15,.15,.08), em(0xb07a28,.3), 0,.04,0); add(C(.14,.14,.4), em(0xd8a820,.5), 0,.28,0);
    for (const sx of [-.06,.06]) { add(C(.035,.035,.14), em(0xd8a820,.5), sx,.55,0); add(C(.04,.04,.03), dark, sx,.63,0); } }   // shotgun-shell bottle, twin necks
  if (key==='revive') { add(new THREE.SphereGeometry(.2,16,12), em(0x3a8aff,.45), 0,.22,0); add(C(.05,.05,.18), em(0x3a8aff,.45), 0,.48,0); add(C(.06,.06,.04), em(0xffffff,.6), 0,.58,0);
    const m = em(0xffffff,1); add(new THREE.BoxGeometry(.18,.05,.02), m, 0,.24,.2); add(new THREE.BoxGeometry(.05,.18,.02), m, 0,.24,.2);
    perkAnim.push(tm => m.emissiveIntensity = S.power ? .5 + .5*Math.sin(tm*4) : .1); }                             // round flask, pulsing cross
  if (key==='rush') { const m = em(0x18c8b8,.5); add(C(.03,.16,.24), m, 0,.12,0); add(C(.16,.03,.24), m, 0,.36,0); add(C(.17,.17,.03), dark, 0,.5,0); add(C(.17,.17,.03), dark, 0,0,0);
    add(new THREE.SphereGeometry(.04,8,6), em(0xfff0a0,1), 0,.24,0); perkAnim.push(tm => g.rotation.y = S.power ? tm*1.5 : 0); }   // turning hourglass
  if (key==='stamin') { const m = em(0x9a6ad8,.5); add(C(.12,.14,.46), m, 0,.23,0); add(C(.05,.12,.12), m, 0,.52,0); add(C(.05,.05,.07), em(0xffffff,.5), 0,.62,0);
    const a1 = add(new THREE.BoxGeometry(.04,.2,.02), em(0xffffff,.9), 0,.26,.13, .7), a2 = add(new THREE.BoxGeometry(.04,.2,.02), em(0xffffff,.9), 0,.26,.13, -.7); perkAnim.push(tm => g.position.y = g.userData.y + (S.power ? Math.abs(Math.sin(tm*4))*.03 : 0)); }   // running-man chevron, bounces
  if (key==='freight') { add(new THREE.BoxGeometry(.3,.38,.16), em(0xe06a10,.45), 0,.19,0); add(new THREE.BoxGeometry(.22,.05,.04), dark, 0,.42,0);
    for (let k=0;k<3;k++) add(new THREE.BoxGeometry(.05,.3,.01), em(0x111111,.1), -.09+k*.09,.19,.085, .6); add(C(.04,.04,.08), em(0xffcc33,.6), .1,.44,0); } }  // hazard-striped jerrycan
function perkWall(key, x, z, f, y = 0) { const [n, price, col] = PERKS[key], ry = f>0 ? 0 : Math.PI, c = new THREE.Color(col);
  const pm = new THREE.MeshStandardMaterial({color:col, roughness:.45, metalness:.4, emissive:col, emissiveIntensity:.05}); perkMats.push(pm);
  const trim = new THREE.MeshStandardMaterial({color:c.clone().multiplyScalar(.45), roughness:.4, metalness:.7});
  box(x, y, z, 1.3, 2.1, .9, pm);                                                                                         // cabinet (solid)
  box(x, y+2.1, z, 1.4, .12, 1, darkM, {col:false}); box(x, y, z, 1.4, .12, 1, darkM, {col:false});                      // top + base plinth
  for (const sx of [-1,1]) box(x+sx*.66, y+.12, z, .06, 1.98, .92, trim, {col:false});                                     // side trims
  box(x, y+.55, z+f*.43, .5, .32, .06, darkM, {col:false});                                                                // dispenser slot
  box(x+.42, y+1.0, z+f*.44, .12, .3, .04, trim, {col:false});                                                             // coin slot panel
  const s = new THREE.Mesh(new THREE.PlaneGeometry(1.1,.6), sign(n, price+' PTS', 1.1, .6, col)); s.position.set(x, y+1.55, z+f*.46); s.rotation.y = ry; scene.add(s);
  const glass = new THREE.Mesh(new THREE.BoxGeometry(.7,.85,.6), new THREE.MeshStandardMaterial({color:0xaad8ff, transparent:true, opacity:.18, roughness:.05, metalness:.2, depthWrite:false}));
  glass.position.set(x, y+2.66, z); scene.add(glass);                                                                     // glass display case on top
  const g = new THREE.Group(); g.position.set(x, y+2.24, z); g.userData.y = y+2.24; g.rotation.y = ry; g.scale.setScalar(1.2); scene.add(g); perkBottle(key, g); }
function perkMachine(key, x, z, face) { const [n, price] = PERKS[key], f = face || (z>0 ? -1 : 1); perkWall(key, x, z, f);
  Use.push({x, z, r:2.4, label:() => S.perks[key] ? n + ' (OWNED)' : !S.power ? n + ' (NEEDS POWER)' : '[E] BUY ' + n + ' - ' + price + ' PTS', act() { buyPerk(key); } }); }
const _mUp = markW();
/* ---------- Upper level: courtyard loading deck (solid underneath) + stairs; Freight Fizz machine on top ---------- */
const isUp = (x, z) => BUNKER ? (x >= -18 && x < 6 && z >= -18 && z < 6 && !(x >= -6 && x < 4.5 && z >= -10.5 && z < -7.5)) || (x >= 6 && x < 10 && z >= -18 && z < -6) : !NACHT && ((x >= -12 && x < 18 && z >= 18 && z < 42 && !(x >= -8 && x < 6 && z >= 35 && z < 38)) || (x >= 1.5 && x < 4.5 && z >= -12 && z < 18) || (x >= 0 && x < 1.5 && z >= 4 && z < 7) || (x >= -1 && x < 4.5 && z >= -15 && z < -12));
function floorH(x, z, y = 0) { // highest walkable surface reachable from height y
  if (BUNKER) { if (isUp(x, z)) return y >= 3.65 ? 4.3 : 0;
    return x >= -6 && x < 4.5 && z >= -10.5 && z < -7.5 ? 4.3/14*(Math.floor((x+6)/.75)+1) : 0; }
  if (NACHT) return 0;
  if (isUp(x, z)) return y >= 3.65 ? 4.3 : 0;
  if (x >= -8 && x < 6 && z >= 35 && z < 38) return 4.3/14*(Math.floor(x+8)+1);           // spawn room stairs
  if (x >= -15 && x < -1 && z >= -15 && z < -12) return 4.3/14*(14-Math.floor(-1-x));   // stairs down outside
  if (x >= -14 && x < 0 && z >= 4 && z < 7) return 4.3/14*(14-Math.floor(-x));          // stairs from the catwalk down into the yard
  if (z < -30 || z >= -22 || x < 10 || x >= 28) return 0; if (x >= 18) return 2.4; return (z >= -27 && z < -24) ? .3*(Math.floor(x-10)+1) : 0; }
function deckBox(x, z, w, d, h) { box(x,0,z,w,h,d,mat('metal',3,2),{stand:true}); Object.assign(colliders[colliders.length-1], {deck:true, nav:false}); }
for (let i=0;i<8;i++) deckBox(10.5+i, -25.5, 1, 3, .3*(i+1));
deckBox(23, -26, 10, 8, 2.4);
{ const pm = new THREE.MeshStandardMaterial({color:0xe06a10, emissive:0xe06a10, emissiveIntensity:.05}); perkMats.push(pm); perkWall('freight', 26, -28.5, 1, 2.4);
  Use.push({x:26, y:2.4, z:-28.5, r:2.2, label:() => P.pos.y < 2 ? '' : S.perks.freight ? 'FREIGHT FIZZ (OWNED)' : !S.power ? 'FREIGHT FIZZ (NEEDS POWER)' : '[E] BUY FREIGHT FIZZ - 2500 PTS',
    act() { if (P.pos.y < 2) return; buyPerk('freight', 'SPRINT INTO ZOMBIES TO RAM THEM'); } }); }
for (let i=0;i<14;i++) deckBox(-7.5+i, 36.5, 1, 3, 4.3/14*(i+1));
const slab = (x0,x1,z0,z1) => { box((x0+x1)/2, 4, (z0+z1)/2, x1-x0, .3, z1-z0, mat('conc',6,6), {stand:true}); Object.assign(colliders[colliders.length-1], {deck:true, nav:false}); };
slab(-12,18,18,35); slab(-12,18,38,42); slab(-12,-8,35,38); slab(6,18,35,38); slab(1.5,4.5,-12,18); slab(0,1.5,4,7);   // full upstairs + catwalk over the north hall
const shut = (x0,x1,z0,z1,y) => box((x0+x1)/2, y, (z0+z1)/2, x1-x0, 7.3-y, z1-z0, mat('brick',6,3));
shut(-12,18,42,42.3,4); shut(-12.3,-12,18,42,4); shut(18,18.3,18,42,4); shut(-12,1.5,17.7,18,4); shut(4.5,18,17.7,18,4);
const rail = (x0,x1,z0,z1,y0,base) => { colliders.push({x0,x1,z0,z1,h:7.3,y0,stand:false});      // invisible tall barrier, visible low railing
  const w = x1-x0, d = z1-z0, along = w > d, L = along ? w : d;
  for (let t=0;t<=L+.01;t+=L/Math.ceil(L/2)) { const x = along ? x0+t : (x0+x1)/2, z = along ? (z0+z1)/2 : z0+t, y = base ? base(x) : 4.3; box(x,y,z,.1,1.1,.1,metal,{col:false}); if (!base) box(x,y+1.05,z,along?2:.1,.08,along?.1:2,metal,{col:false}); else box(x,y+1.05,z,1,.08,.1,metal,{col:false}); } };
const outH = x => 4.3/14*Math.max(1, Math.min(14, 14-Math.floor(-1-x)));
rail(1.2,1.5,-12,4,4); rail(1.2,1.5,7,18,4); { const inH = x => 4.3/14*Math.max(1, Math.min(14, 14-Math.floor(-x))); rail(-14,0,3.7,4,0,inH); rail(-14,0,7,7.3,0,inH); rail(0,1.2,3.7,4,4); rail(0,1.2,7,7.3,4); } rail(4.5,4.8,-15,18,4); rail(-1,4.5,-15.3,-15,4); rail(-1,1.5,-12,-11.7,4); rail(-15,-1,-15.3,-15,0,outH); rail(-15,-1,-12,-11.7,0,outH);
slab(-1,4.5,-15,-12);
[[-8,-15.6],[3,-15.6]].forEach(([x,z]) => { const l = new THREE.PointLight(0xffc080, 1.3, 16, 1.5); l.position.set(x,5.5,z); scene.add(l); lamps.push({l, base:1.3}); });
box(3, 7.3, 30, 30.6, .3, 24.6, mat('conc',6,6), {col:false});
for (let i=0;i<14;i++) deckBox(-1.5-i, -13.5, 1, 3, 4.3/14*(14-i));                                  // stairs down into the courtyard
for (let i=0;i<14;i++) deckBox(-.5-i, 5.5, 1, 3, 4.3/14*(14-i));                                     // stairs down into the yard
[[-4,26],[3,3]].forEach(([x,z]) => { const l = new THREE.PointLight(0xffb070, 1, 14, 1.6); l.position.set(x,6.6,z); scene.add(l); lamps.push({l, base:1}); });
const UPD = {open:false, mesh:box(3, 4.3, 17.85, 3, 3, .3, metal, {col:false})};
UPD.col = {x0:1.5, x1:4.5, z0:17.7, z1:18, h:7.3, y0:4.3, stand:false}; colliders.push(UPD.col);
Use.push(UPD.use = {x:3, y:4.3, z:18.5, r:2.6, label:() => '[E] OPEN WAY OUTSIDE - 1000 PTS', act() { if (UPD.open) return; if (S.points < 1000) return deny(); S.points -= 1000; setUpDoor(true); msg('WAY OUTSIDE OPENED'); zsfx('wood'); }});
function setUpDoor(open) { UPD.open = upOpen = open; UPD.mesh.visible = !open; UPD.use.dead = open;
  for (const [arr, o] of [[colliders, UPD.col], [solids, UPD.mesh]]) { const k = arr.indexOf(o); if (open && k >= 0) arr.splice(k, 1); else if (!open && k < 0) arr.push(o); }
  if (open) { buildNav(); recalcZones(); } }
// upstairs rooms (3 m doorways)
[[7.85,8.15,18,22],[7.85,8.15,25,35],[7.85,8.15,38,42],[-12,-4,29.85,30.15],[-1,8,29.85,30.15],[8,12,29.85,30.15],[15,18,29.85,30.15]].forEach(q => shut(...q, 4.3));
// Rush Hour perk, upstairs north-east room
{ const pm = new THREE.MeshStandardMaterial({color:0x18b8a8, emissive:0x18b8a8, emissiveIntensity:.05}); perkMats.push(pm); perkWall('rush', 13, 18.5, 1, 4.3);
  Use.push({x:13, y:4.3, z:18.5, r:2.4, label:() => S.perks.rush ? 'RUSH HOUR (OWNED)' : !S.power ? 'RUSH HOUR (NEEDS POWER)' : '[E] BUY RUSH HOUR - 2000 PTS',
    act() { buyPerk('rush', 'MOVE 25% FASTER'); } }); }
// decor: barrels [x, z, floor height], then upstairs shelves and crates
{ const geo = new THREE.CylinderGeometry(.42,.42,1.15,14), mats = [0x7a2a1e,0x2f4a63,0x56602c].map(c => new THREE.MeshStandardMaterial({color:c, roughness:.7, metalness:.4}));
  [[-26,-16,0],[-25,-16.8,0],[20,-14,0],[-5,-33,0],[8,-14,0],[16,40.5,0],[15,41,0],[34.5,16.5,0],[19.5,1.5,0],[-40.5,10.5,0],[-10.8,19.2,4.3],[-9.8,19.2,4.3],[16.8,40.8,4.3],[16.8,31.2,4.3]].forEach(([x,z,y],i) => {
    const m = new THREE.Mesh(geo, mats[i%3]); m.position.set(x, y+.575, z); m.castShadow = true; scene.add(m); solids.push(m); colliders.push({x0:x-.42, x1:x+.42, z0:z-.42, z1:z+.42, h:y+1.15, y0:y, stand:false}); });
  box(-11.6,4.3,25,.6,1.8,3,wood); box(17.6,4.3,36,.6,1.8,3,metal); box(-10.8,4.3,41,1.2,1.2,1.2,wood); box(-1,4.3,19,1.2,1.2,1.2,wood); }
function updateUse() { useT = null; let bd = 1e9;
  for (const u of Use) { if (u.dead || Math.abs(P.pos.y - (u.y || 0)) > 2) continue; const d = Math.hypot(P.pos.x-u.x, P.pos.z-u.z); if (d < u.r && d < bd) { bd = d; useT = u; } }
  if (useT && msgT <= 0) msg(useT.label(), .1); }
cutW(_mUp);
if (BUNKER) {
  wallBuy('smg', WPN.smg.cost, -9, 5.74, Math.PI, -9, 3.6);
  wallBuy('shotgun', WPN.shotgun.cost, 5.74, -3, -Math.PI/2, 3.6, -3);
  wallBuy('m4', WPN.m4.cost, -15, -17.74, 0, -15, -15.6); }
else if (!NACHT) {
wallBuy('smg', WPN.smg.cost, .26, 0, Math.PI/2, 1.8, 0);                       // north hall
wallBuy('m4', WPN.m4.cost, -11.74, 25, Math.PI/2, -9.6, 25);                  // start room
wallBuy('shotgun', WPN.shotgun.cost, -21, -12.26, Math.PI, -21, -14.6);       // courtyard
wallBuy('rifle', WPN.rifle.cost, 35.74, 3, -Math.PI/2, 33.5, 3);              // armory
perkMachine('speed', -34, -3); perkMachine('jug', 31, 15); perkMachine('dt', 24, -33); perkMachine('revive', 12, 19.1, 1); // power room / armory / courtyard / start room
}
else { // Nacht der Untoten: no perks, no power. Wall guns only (box guns: see the Mystery Box)
  wallBuy('smg', WPN.smg.cost, -29.74, 3, Math.PI/2, -27.6, 3);        // start room
  wallBuy('shotgun', WPN.shotgun.cost, -29.74, -21, Math.PI/2, -27.6, -21); // bar
  wallBuy('m4', WPN.m4.cost, 17.74, -27, -Math.PI/2, 15.6, -27);       // storage
  wallBuy('rifle', WPN.rifle.cost, 17.74, 3, -Math.PI/2, 15.6, 3); }   // kitchen
function setPower(on) { S.power = on; perkMats.forEach(m => m.emissiveIntensity = on ? .9 : .05); powerLamp.base = on ? 1.2 : .15; }
if (!NACHT) box(-41.6,0,-2,.4,1.3,.3,new THREE.MeshStandardMaterial({color:0xaa2222, emissive:0x550000}));
if (!NACHT) Use.push({x:-38.8, z:-2, r:2.4, label:() => S.power ? 'POWER IS ON' : '[E] ACTIVATE POWER', act() { if (S.power) return; setPower(true); banner('POWER ON'); zsfx('wood'); }});
// locked doors: priced, signed, permanent once bought; archways (price 0) only link zones
function openDoor(d) { d.open = true; d.mesh.visible = false; solids.splice(solids.indexOf(d.mesh), 1); colliders.splice(colliders.indexOf(d.col), 1);
  d.signs.forEach(s => s.visible = false); if (d.use) d.use.dead = true; buildNav(); recalcZones(); }
function lockDoor(d) { if (d.cost === 0) return; d.open = false; d.mesh.visible = true; d.mesh.position.copy(d.base); if (!solids.includes(d.mesh)) solids.push(d.mesh);
  if (!colliders.includes(d.col)) colliders.push(d.col); d.signs.forEach(s => s.visible = true); if (d.use) d.use.dead = false; }
LINKS.forEach(([x,z,hh,cost]) => { const h = !!hh, d = {x, z, h, cost, open:cost===0, za:zoneAt(h?x:x-1, h?z-1:z), zb:zoneAt(h?x:x+1, h?z+1:z)}; Doors.push(d); if (cost === 0) return;
  const w = h ? 3 : .3, dd = h ? .3 : 3; d.mesh = box(x, 0, z, w, 3, dd, metal, {col:false}); d.base = d.mesh.position.clone(); d.col = {x0:x-w/2, x1:x+w/2, z0:z-dd/2, z1:z+dd/2, h:3, stand:false}; colliders.push(d.col);
  d.signs = [1,-1].map(s => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.4,.7), sign(cost < 0 ? 'SEALED' : 'LOCKED DOOR', cost < 0 ? '? ? ?' : cost + ' PTS', 1.4, .7, cost < 0 ? '#2a1a4a' : '#5a1a14'));
    m.position.set(x + (h?0:s*.2), 1.6, z + (h?s*.2:0)); m.rotation.y = h ? (s>0 ? 0 : Math.PI) : (s>0 ? Math.PI/2 : -Math.PI/2); scene.add(m); return m; });
  if (cost > 0) Use.push(d.use = {x, z, r:3.2, label:() => '[E] OPEN DOOR - ' + cost + ' PTS', act() { if (d.open) return; if (S.points >= cost) { noise(.9, 'lowpass', 600, 80, .5); tone(90, 40, .8, 'sawtooth', .2); } if (S.points < cost) return deny(); S.points -= cost; openDoor(d); msg('DOOR OPENED'); zsfx('wood'); }}); });
/* ---------- Quick Revive: self-revive instead of dying (the perk is consumed) ---------- */
function startDown() { S.down = 3; delete S.perks.revive; updatePerkHud(); S.firing = false; S.reload = 0; $('rel').style.display = 'none'; msg('DOWN! SELF-REVIVING...', 3); zsfx('die'); }
function revive() { S.down = 0; S.hp = CFG.maxHp; S.lastHit = S.time; $('hurt').style.opacity = 0; pfx('#3a8aff'); banner('REVIVED');
  for (const z of Z) { if (z.dead) continue; const dx = z.g.position.x-P.pos.x, dz = z.g.position.z-P.pos.z, d = Math.hypot(dx,dz) || 1; if (d < 6) { z.g.position.x += dx/d*4; z.g.position.z += dz/d*4; z.stagger = 2; } } }
if (BUNKER) { // full second floor
  for (let i=0;i<14;i++) deckBox(-5.625+i*.75, -9, .75, 3, 4.3/14*(i+1));
  slab(-18,6,-18,-10.5); slab(-18,6,-7.5,6); slab(-18,-6,-10.5,-7.5); slab(4.5,6,-10.5,-7.5); slab(6,10,-18,-6); // last = balcony
  shut(-18.3,-18,-18,6,4); shut(-18,6,6,6.3,4); shut(-18,6,-18.3,-18,4); shut(6,6.3,-6,6,4); shut(6,6.3,-18,-14,4);   // gap = way out to the balcony
  shut(-6.15,-5.85,-18,-12,4.3); shut(-6.15,-5.85,-6,-1.5,4.3); shut(-6.15,-5.85,1.5,6,4.3);                       // upstairs dividing wall
  rail(-6,4.5,-10.8,-10.5,4); rail(-6,4.5,-7.5,-7.2,4); rail(-6.15,-5.85,-10.5,-7.5,4);                              // around the stairwell
  rail(10,10.3,-18,-6,4); rail(6,10,-18.3,-18,4); rail(6,10,-6,-5.7,4);                                             // balcony edge
  box(-6, 7.3, -6, 24.6, .3, 24.6, mat('conc',6,6), {col:false});
  [[-12,-6],[0,0]].forEach(([x,z]) => { const l = new THREE.PointLight(0xffb070, 1.2, 16, 1.5); l.position.set(x,6.6,z); scene.add(l); lamps.push({l, base:1.2}); }); }
const _mPap = markW();
/* ---------- Pack-a-Punch (armory): pay, wait, take the upgraded weapon ---------- */
const PAP_COST = 5000, PAP = {x:-2, z:-40.8, state:'idle', t:0, busy:false, slot:0, key:null, model:null};
const papMat = new THREE.MeshStandardMaterial({color:0x2a1840, roughness:.4, metalness:.5, emissive:0x7a2aff, emissiveIntensity:.05}); perkMats.push(papMat);
const papBody = box(PAP.x,0,PAP.z,1.7,2.4,1.1,papMat); box(PAP.x,2.4,PAP.z,1.8,.15,1.2,darkM,{col:false});
const papGear = new THREE.Mesh(new THREE.TorusGeometry(.45,.09,8,24), new THREE.MeshStandardMaterial({color:0x9a5aff, emissive:0x9a5aff, emissiveIntensity:.8})); papGear.position.set(PAP.x, 1.35, PAP.z+.6); scene.add(papGear);
{ const s = new THREE.Mesh(new THREE.PlaneGeometry(1.5,.5), sign('PACK-A-PUNCH', PAP_COST + ' PTS', 1.5, .5, '#4a1a7a')); s.position.set(PAP.x, 2.0, PAP.z+.56); s.rotation.y = 0; scene.add(s); }
const papBeam = new THREE.Mesh(new THREE.CylinderGeometry(.3,.5,9,14,1,true), new THREE.MeshBasicMaterial({color:0x9a5aff, transparent:true, opacity:.12, blending:THREE.AdditiveBlending, depthWrite:false, side:THREE.DoubleSide, fog:false})); papBeam.position.set(PAP.x, 4.5, PAP.z); scene.add(papBeam);
const papStrip = new THREE.Mesh(new THREE.BoxGeometry(.015,.015,.45), new THREE.MeshBasicMaterial({color:0xb070ff})); papStrip.position.set(0,.065,-.1); papStrip.visible = false; gun.add(papStrip); // viewmodel marker for upgraded guns
function setPapModel(up) { if (PAP.model) scene.remove(PAP.model); const m = pvModels[PAP.key].clone(true); m.visible = true;
  m.traverse(o => { if (o.material) { o.material = o.material.clone(); if (up) { o.material.emissive.setHex(0xaa55ff); o.material.emissiveIntensity = .9; } } }); scene.add(m); PAP.model = m; }
function clearPap() { PAP.state = 'idle'; PAP.busy = false; PAP.t = 0; gun.visible = true; if (PAP.model) { scene.remove(PAP.model); PAP.model = null; } }
function takePap() { const k = PAP.key; S.slots[PAP.slot] = {w:k, pap:1, ammo:PAPW[k].mag, res:PAPW[k].res}; S.slot = PAP.slot; clearPap(); loadSlot(); banner(PAPW[k].n); msg('PACK-A-PUNCHED', 1.5); pfx('#9a5aff'); zsfx('wood'); }
function updatePap(dt) { const q = PAP; papGear.rotation.z += dt*(S.power ? (q.state==='working' ? 9 : 1.5) : 0); papBeam.visible = S.power;
  papBeam.material.opacity = .1 + .05*Math.sin(S.time*3) + (q.state==='working' ? .15 : 0); papBody.position.x = q.x + (q.state==='working' ? Math.sin(S.time*70)*.015 : 0);
  if (q.state === 'idle') return; q.t += dt;
  if (q.model) { q.model.rotation.y += dt*3; q.model.position.set(q.x, 1.5 + (q.state==='ready' ? .15 + Math.sin(q.t*3)*.04 : 0), q.z+1.2); }
  if (q.state==='working' && q.t > 3) { q.state = 'ready'; q.t = 0; zsfx('wood'); msg('UPGRADE READY', 1.5); setPapModel(true); }
  else if (q.state==='ready' && q.t > 10) takePap(); }
Use.push({pap:true, x:PAP.x, z:PAP.z+2, r:2.6, label:() => PAP.state==='working' ? 'UPGRADING...' : PAP.state==='ready' ? '[E] TAKE ' + PAPW[PAP.key].n : !S.power ? 'PACK-A-PUNCH (NEEDS POWER)' : S.slots[S.slot].pap ? 'ALREADY UPGRADED' : '[E] PACK-A-PUNCH ' + cur.n + ' - ' + PAP_COST + ' PTS',
  act() { const q = PAP; if (q.state==='ready') return takePap(); if (q.state!=='idle') return; if (!S.power) return msg('TURN ON THE POWER');
    const s = S.slots[S.slot]; if (s.pap) return msg('ALREADY UPGRADED'); if (S.points < PAP_COST) return deny();
    S.points -= PAP_COST; saveSlot(); Object.assign(q, {state:'working', t:0, busy:true, slot:S.slot, key:s.w}); S.firing = false; S.reload = 0; $('rel').style.display = 'none'; gun.visible = false; setPapModel(false); zsfx('hit'); pfx('#7a2aff'); }});
cutW(_mPap);
/* ---------- Mystery Box (courtyard): spend points, watch the preview spin, take the weapon ---------- */
const BOX = {x:28.5, z:-18, ry:0, loc:0, uses:0, limit:5, cost:950, state:'idle', t:0, tick:0, pick:null, shown:'pistol', lid:0}, BOX_KEYS = ['pistol','m4','smg','shotgun','rifle','lmg','sniper','revolver','flame'], WONDERS = ['ray','thunder'], WONDER_CHANCE = NACHT ? .14 : .1; // wonder weapons: Ray Gun, Thunder Gun
const boxMat = new THREE.MeshStandardMaterial({color:0x2a2218, roughness:.7, emissive:0x0a2a55, emissiveIntensity:.7});
// Box locations: wall on the box's local +x side, player stands on local -x. ry rotates that frame.
const BOX_LOCS = BUNKER ? [{x:16.5, z:-15.5, ry:0}, {x:-7.5, z:3, ry:0}] : NACHT ? [{x:-13.5, z:0, ry:0}, {x:-13.5, z:-27, ry:0}, {x:9, z:-28.5, ry:Math.PI/2}, {x:9, z:10.5, ry:-Math.PI/2}] // Nacht: start room, bar, storage, kitchen
  : [{x:28.5, z:-18, ry:0}, {x:34.5, z:3, ry:0}, {x:-40.5, z:0, ry:Math.PI}, {x:-28.5, z:-24, ry:Math.PI}]; // courtyard E, armory E, power room W, courtyard W
const boxG = new THREE.Group(); scene.add(boxG);
{ const b = new THREE.Mesh(new THREE.BoxGeometry(.9,.9,1.9), boxMat); b.position.y = .45; b.castShadow = b.receiveShadow = true; boxG.add(b); solids.push(b); }
const lidPivot = new THREE.Group(); lidPivot.position.set(.45, .9, 0); boxG.add(lidPivot);   // hinge on the wall side so the lid opens away from the player
{ const lid = new THREE.Mesh(new THREE.BoxGeometry(.9,.12,1.9), boxMat); lid.position.set(-.45,.06,0); lid.castShadow = true; lidPivot.add(lid); }
const boxCol = {x0:0, x1:0, z0:0, z1:0, h:.9, y0:0, stand:false, nav:false}; colliders.push(boxCol);

const boxLight = new THREE.PointLight(0x3aa0ff, 1.6, 10, 1.5); boxLight.position.set(BOX.x, 1.5, BOX.z); scene.add(boxLight);
const beam = new THREE.Mesh(new THREE.CylinderGeometry(.35,.55,14,16,1,true), new THREE.MeshBasicMaterial({color:0x3aa0ff, transparent:true, opacity:.22, blending:THREE.AdditiveBlending, depthWrite:false, side:THREE.DoubleSide, fog:false}));
beam.position.set(BOX.x, 7, BOX.z); scene.add(beam);
const PV = {pistol:[.22,.14,.1,0,0x3a3a3a], m4:[.5,.1,.3,1,0x2a2d30], smg:[.38,.12,.15,1,0x33363a], shotgun:[.55,.09,.4,1,0x5a4630], rifle:[.6,.1,.35,1,0x3a4034], ray:[.35,.2,.25,0,0x33ffaa]};
const pvRoot = new THREE.Group(), pvModels = {}; pvRoot.visible = false; scene.add(pvRoot);
BOX_KEYS.concat(WONDERS).forEach(k => { const g = mkSkin(k); g.scale.setScalar(1.8); g.visible = false; pvRoot.add(g); pvModels[k] = g; });
{ const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({color:0x8a5a2e, roughness:1}), sp = (r,x,y,z) => { const o = new THREE.Mesh(new THREE.SphereGeometry(r,10,8), m); o.position.set(x,y,z); g.add(o); };
  sp(.16,0,0,0); sp(.12,0,.24,0); sp(.05,-.09,.34,0); sp(.05,.09,.34,0); sp(.05,-.15,.03,.05); sp(.05,.15,.03,.05); sp(.06,-.08,-.14,.05); sp(.06,.08,-.14,.05); g.visible = false; pvRoot.add(g); pvModels.bear = g; }
function placeBox(i) { const L = BOX_LOCS[i], c = Math.abs(Math.cos(L.ry)) > .5; Object.assign(BOX, {loc:i, x:L.x, z:L.z, ry:L.ry});
  boxG.position.set(L.x, 0, L.z); boxG.rotation.y = L.ry; boxG.visible = true; Object.assign(boxCol, c ? {x0:L.x-.45, x1:L.x+.45, z0:L.z-.95, z1:L.z+.95} : {x0:L.x-.95, x1:L.x+.95, z0:L.z-.45, z1:L.z+.45});
  boxLight.position.set(L.x, 1.5, L.z); beam.position.set(L.x, 7, L.z); boxUse.x = L.x - 2.2*Math.cos(L.ry); boxUse.z = L.z + 2.2*Math.sin(L.ry); }
const lblC = document.createElement('canvas'); lblC.width = 256; lblC.height = 64; const lblT = new THREE.CanvasTexture(lblC);
const pvLabel = new THREE.Mesh(new THREE.PlaneGeometry(1.3,.32), new THREE.MeshBasicMaterial({map:lblT, transparent:true, depthWrite:false})); pvLabel.position.y = .55; pvRoot.add(pvLabel);
function showPv(k) { for (const q in pvModels) pvModels[q].visible = q === k; BOX.shown = k;
  const g = lblC.getContext('2d'); g.clearRect(0,0,256,64); g.font = 'bold 34px Impact,sans-serif'; g.textAlign = 'center'; g.fillStyle = k==='ray' ? '#6dffc0' : k==='thunder' ? '#7fc4ff' : k==='bear' ? '#ffb070' : '#fff'; g.fillText(k==='bear' ? 'BYE BYE!' : WPN[k].n, 128, 44); lblT.needsUpdate = true; }
function updateBox(dt) { const B = BOX; B.t += dt;
  B.lid += ((B.state==='idle' ? 0 : 1) - B.lid)*Math.min(1, 6*dt); lidPivot.rotation.z = -B.lid*1.15;
  boxLight.intensity = (B.state==='rolling' ? 3.2 : 1.6)*(.85+.15*Math.sin(S.time*9)); beam.material.opacity = .16 + .07*Math.sin(S.time*3) + (B.state==='rolling' ? .12 : 0);
  if (B.state==='idle') { pvRoot.visible = false; return; }
  if (B.state==='leaving') { pvRoot.visible = B.t < 2; boxG.position.y = Math.max(0, B.t-1.5)*B.t*2; boxG.rotation.y = B.ry + Math.max(0, B.t-1.5)*4; beam.material.opacity *= Math.max(0, 1-B.t/4);
    if (B.t < 2) { pvRoot.position.set(B.x, 1.9+B.t*.2, B.z); pvModels.bear.rotation.y += dt*3; pvLabel.lookAt(camera.position); }
    if (B.t > 4) { let i; do i = (Math.random()*BOX_LOCS.length)|0; while (i === B.loc); placeBox(i); B.state = 'idle'; B.lid = 0; B.uses = 0; B.limit = 4 + ((Math.random()*5)|0); msg('THE BOX HAS MOVED', 3); } return; }
  pvRoot.visible = true; pvRoot.position.set(B.x, 0, B.z); pvRoot.position.set(BOX.x, B.state==='rolling' ? 1.3+Math.min(B.t,4)*.15 : 1.9+Math.sin(B.t*3)*.05, BOX.z);
  if (B.state==='rolling') { B.tick -= dt; if (B.tick <= 0) { B.tick = .08 + B.t/4*.35; showPv(BOX_KEYS.concat(WONDERS)[(Math.random()*(BOX_KEYS.length+WONDERS.length))|0]); sfx('click'); }
    if (B.t >= 4) { B.t = 0; showPv(B.pick); if (B.pick==='bear') { B.state = 'leaving'; S.points += B.cost; msg('BYE BYE! (' + B.cost + ' PTS REFUNDED)', 3); tone(400,120,1.2,'triangle',.2); noise(2,'lowpass',500,60,.4,1.5); return; } B.state = 'ready'; if (WONDERS.includes(B.pick)) banner('WONDER WEAPON!'); } }
  else if (B.t > 10) { B.state = 'idle'; msg('THE BOX CLOSED'); }
  pvModels[B.shown].rotation.y += dt*2.5; pvLabel.lookAt(camera.position); }
const boxUse = {x:BOX.x-2.2, z:BOX.z, r:2.8, label:() => BOX.state==='leaving' ? '' : BOX.state==='idle' ? '[E] MYSTERY BOX - ' + BOX.cost + ' PTS' : BOX.state==='ready' ? '[E] TAKE ' + WPN[BOX.pick].n + repl(BOX.pick) : 'OPENING...',
  act() { const B = BOX;
    if (B.state==='idle') { if (S.points < B.cost) return deny(); S.points -= B.cost; B.state = 'rolling'; B.t = 0; B.tick = 0; zsfx('wood');
      B.pick = ++B.uses > B.limit && Math.random() < .35 ? 'bear' : Math.random() < WONDER_CHANCE ? WONDERS[(Math.random()*WONDERS.length)|0] : BOX_KEYS[(Math.random()*BOX_KEYS.length)|0]; }
    else if (B.state==='ready') { giveGun(B.pick); msg(WPN[B.pick].n, 1.2); B.state = 'idle'; } }}; Use.push(boxUse); placeBox(0);
function resetBox() { placeBox(0); boxG.position.y = 0; BOX.uses = 0; BOX.limit = 5; BOX.state = 'idle'; BOX.t = 0; BOX.lid = 0; lidPivot.rotation.z = 0; pvRoot.visible = false; }
/* ---------- Power-ups: dropped by killed zombies; Insta-Kill, Max Ammo, Double Points, Carpenter ---------- */
const PUP = {insta:{n:'INSTA-KILL', hex:0xff3030, css:'#ff3030', geo:() => new THREE.IcosahedronGeometry(.3)},
  max:{n:'MAX AMMO', hex:0x4cff6a, css:'#4cff6a', geo:() => new THREE.BoxGeometry(.5,.32,.32)},
  dp:{n:'DOUBLE POINTS', hex:0xffd23a, css:'#ffd23a', geo:() => new THREE.CylinderGeometry(.3,.3,.07,20)},
  carp:{n:'CARPENTER', hex:0xff9a2a, css:'#ff9a2a', geo:() => new THREE.OctahedronGeometry(.32)}};
const PU_LIFE = 30, PU_TIMED = 30, Pu = [], puRings = []; let dropPity = 0, lastDrop = -99, puHudLast = '', puAC;
const haloTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), r = g.createRadialGradient(32,32,2,32,32,32);
  r.addColorStop(0,'rgba(255,255,255,1)'); r.addColorStop(.35,'rgba(255,255,255,.4)'); r.addColorStop(1,'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0,0,64,64); return new THREE.CanvasTexture(c); })();
for (const k in PUP) { const c = document.createElement('canvas'); c.width = 256; c.height = 64; const g = c.getContext('2d'); g.font = 'bold 36px Impact,sans-serif'; g.textAlign = 'center'; g.lineWidth = 5; g.strokeStyle = '#000'; g.strokeText(PUP[k].n, 128, 46); g.fillStyle = PUP[k].css; g.fillText(PUP[k].n, 128, 46);
  PUP[k].tex = new THREE.CanvasTexture(c); PUP[k].mat = new THREE.MeshBasicMaterial({color:PUP[k].hex}); }
function tone(f0, f1, dur, wave, vol, delay) { try { puAC = puAC || new (window.AudioContext || window.webkitAudioContext)(); if (puAC.state === 'suspended') puAC.resume();
  const t0 = puAC.currentTime + (delay||0), o = puAC.createOscillator(), g = puAC.createGain(); o.type = wave; o.frequency.setValueAtTime(f0, t0); o.frequency.exponentialRampToValueAtTime(f1, t0+dur);
  g.gain.setValueAtTime(vol, t0); g.gain.exponentialRampToValueAtTime(.001, t0+dur); o.connect(g); g.connect(puAC.destination); o.start(t0); o.stop(t0+dur+.02); } catch (e) {} }
function puSound(type) { // every power-up has its own pickup sound
  if (type==='insta') { tone(110,880,.55,'sawtooth',.18); tone(55,440,.55,'square',.1); }                  // rising growl
  else if (type==='max') [440,554,659,880].forEach((f,i) => tone(f,f,.1,'square',.1,i*.07));                 // ammo arpeggio
  else if (type==='dp') { tone(988,988,.12,'sine',.2); tone(1318,1318,.4,'sine',.2,.1); }                    // coin chime
  else if (type==='carp') [0,.13,.26].forEach(d => tone(180,40,.12,'square',.25,d));                         // three hammer knocks
  else tone(1500,2200,.25,'sine',.08); }                                                                      // spawn shimmer
function spawnPowerup(pos) { const keys = ['insta','max','dp'].concat(Bars.some(b => b.n < BOARDS) ? ['carp'] : []), type = keys[(Math.random()*keys.length)|0], d = PUP[type]; // Carpenter only if something is broken
  const g = new THREE.Group(), spin = new THREE.Group(), core = new THREE.Mesh(d.geo(), new THREE.MeshStandardMaterial({color:d.hex, emissive:d.hex, emissiveIntensity:1.2, roughness:.3}));
  if (type==='dp') core.rotation.x = Math.PI/2; spin.add(core); g.add(spin);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({map:haloTex, color:d.hex, blending:THREE.AdditiveBlending, transparent:true, depthWrite:false, fog:false})); halo.scale.setScalar(2); g.add(halo);
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(.1,.14,6,10,1,true), new THREE.MeshBasicMaterial({color:d.hex, transparent:true, opacity:.28, blending:THREE.AdditiveBlending, depthWrite:false, side:THREE.DoubleSide, fog:false})); beam.position.y = 3; g.add(beam);
  const label = new THREE.Mesh(new THREE.PlaneGeometry(1.4,.35), new THREE.MeshBasicMaterial({map:d.tex, transparent:true, depthWrite:false, fog:false})); label.position.y = 1.6; g.add(label);
  g.position.set(pos.x, floorH(pos.x, pos.z, pos.y), pos.z); scene.add(g); Pu.push({type, g, spin, halo, label, t:0}); puSound('spawn'); lastDrop = S.time; }
function maybeDrop(pos) { dropPity++; if (Pu.length >= 2 || S.time - lastDrop < 15 || zoneAt(pos.x, pos.z) === '.') return;      // max 2 on the map, 15 s apart, only inside the facility
  if (Math.random() > .015 + dropPity*.005) return; dropPity = 0; spawnPowerup(pos); }                                                  // ~1.5% base, +0.5% per kill without a drop
function maxAmmo() { S.nades = GR.max; saveSlot(); S.slots.forEach(s => { if (s) { const d = def(s); s.ammo = d.mag; s.res = d.res; } }); S.reload = 0; $('rel').style.display = 'none'; loadSlot(); }
function ring(pos, hex) { const m = new THREE.Mesh(new THREE.RingGeometry(.3,.45,32), new THREE.MeshBasicMaterial({color:hex, transparent:true, opacity:.9, blending:THREE.AdditiveBlending, side:THREE.DoubleSide, depthWrite:false}));
  m.position.set(pos.x, .15, pos.z); m.rotation.x = -Math.PI/2; scene.add(m); puRings.push({m, t:0}); }
function collectPu(u) { const d = PUP[u.type], pos = u.g.position;
  if (u.type==='insta') S.insta = PU_TIMED; else if (u.type==='dp') S.dpts = PU_TIMED; else if (u.type==='max') maxAmmo();
  else { Bars.forEach(b => setBoards(b, BOARDS)); award(200, 'CARPENTER'); }                                                           // repair every barricade, +200
  puSound(u.type); ring(pos, d.hex); burst(new THREE.Vector3(pos.x, .9, pos.z), new THREE.Vector3(0,1,0), d.mat); pfx(d.css); banner(d.n + '!'); scene.remove(u.g); }
function updatePowerups(dt) { S.mcd = Math.max(0, S.mcd-dt); S.insta = Math.max(0, S.insta-dt); S.dpts = Math.max(0, S.dpts-dt);
  for (let i = Pu.length-1; i >= 0; i--) { const u = Pu[i], left = PU_LIFE-(u.t += dt), y = .9 + Math.sin(S.time*3+i)*.12;
    u.spin.rotation.y += dt*2.2; u.spin.position.y = u.halo.position.y = y; u.label.lookAt(camera.position); u.halo.material.opacity = .75 + .25*Math.sin(S.time*5);
    u.g.visible = !(left < 8 && Math.sin(S.time*(left < 3 ? 30 : 14)) < 0);                                                            // blinks, then vanishes
    if (Math.hypot(P.pos.x-u.g.position.x, P.pos.z-u.g.position.z) < 1.5 && Math.abs(P.pos.y-u.g.position.y) < 2 && S.down <= 0) { collectPu(u); Pu.splice(i,1); }
    else if (left <= 0) { ring(u.g.position, PUP[u.type].hex); scene.remove(u.g); Pu.splice(i,1); } }
  for (let i = puRings.length-1; i >= 0; i--) { const r = puRings[i]; r.t += dt; r.m.scale.setScalar(1 + r.t*9); r.m.material.opacity = Math.max(0, .9 - r.t*1.8); if (r.t > .5) { scene.remove(r.m); puRings.splice(i,1); } }
  const hh = [['INSTA-KILL', PUP.insta.css, S.insta], ['DOUBLE POINTS', PUP.dp.css, S.dpts]].filter(q => q[2] > 0).map(q => '<div class="pu" style="border-color:' + q[1] + ';color:' + q[1] + (q[2] < 5 && Math.sin(S.time*14) < 0 ? ';opacity:.35' : '') + '">' + q[0] + ' ' + Math.ceil(q[2]) + '</div>').join('');
  if (hh !== puHudLast) { $('pups').innerHTML = hh; puHudLast = hh; } }
function resetPowerups() { Pu.forEach(u => scene.remove(u.g)); Pu.length = 0; puRings.forEach(r => scene.remove(r.m)); puRings.length = 0; S.insta = S.dpts = 0; dropPity = 0; lastDrop = -99; puHudLast = ''; $('pups').innerHTML = ''; }
/* ---------- Secret vault: find 4 teddy bears, kill 30 zombies near each, the sealed door opens ---------- */
const BEAR_KILLS = 30, BEAR_R = 14, BEAR_POS = NACHT ? [] : [[11,40,4.3],[-40.6,-4.8],[19.2,16.8],[-28.5,-33.8]]; // start room / power room / armory / courtyard corners
const VAULT = {state:'sealed', t:0}, secretDoor = Doors.find(d => d.cost < 0); let bearHudLast = '';
const Bears = BEAR_POS.map(([x,z,y = 0]) => { const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({color:0x8a5a2e, roughness:1, emissive:0x000000});
  const add = (r, px, py, pz) => { const o = new THREE.Mesh(new THREE.SphereGeometry(r,12,10), m); o.position.set(px,py,pz); o.castShadow = true; g.add(o); };
  add(.2,0,.22,0); add(.14,0,.52,0); add(.06,0,.5,.12);                                              // body, head, snout
  [-1,1].forEach(s => { add(.055,s*.1,.64,0); add(.07,s*.2,.3,.05); add(.08,s*.1,.06,.08); });       // ears, arms, legs
  g.position.set(x, y, z); g.rotation.y = Math.random()*6; scene.add(g);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({map:haloTex, color:0xff3030, blending:THREE.AdditiveBlending, transparent:true, depthWrite:false, fog:false})); halo.scale.setScalar(1.6); halo.position.y = .4; halo.visible = false; g.add(halo);
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(.08,.12,5,8,1,true), new THREE.MeshBasicMaterial({color:0xffd23a, transparent:true, opacity:.3, blending:THREE.AdditiveBlending, depthWrite:false, side:THREE.DoubleSide, fog:false})); beam.position.y = 2.5; beam.visible = false; g.add(beam);
  const ring = new THREE.Mesh(new THREE.RingGeometry(BEAR_R-.15, BEAR_R, 72), new THREE.MeshBasicMaterial({color:0xff3030, transparent:true, opacity:.5, side:THREE.DoubleSide, depthWrite:false, fog:false})); ring.rotation.x = -Math.PI/2; ring.position.y = .08; ring.visible = false; g.add(ring); // kill-radius ring, shown once the bear is found
  const c = document.createElement('canvas'); c.width = 128; c.height = 40; const tex = new THREE.CanvasTexture(c), label = new THREE.Mesh(new THREE.PlaneGeometry(.8,.25), new THREE.MeshBasicMaterial({map:tex, transparent:true, depthWrite:false, fog:false})); label.position.y = 1; label.visible = false; g.add(label);
  return {x, y, z, g, m, halo, beam, ring, label, c, tex, found:false, kills:0, done:false}; });
function drawBear(b) { const g = b.c.getContext('2d'), s = b.done ? 'DONE' : b.kills + '/' + BEAR_KILLS; g.clearRect(0,0,128,40); g.font = 'bold 30px Impact,sans-serif'; g.textAlign = 'center'; g.lineWidth = 4; g.strokeStyle = '#000'; g.strokeText(s, 64, 31); g.fillStyle = b.done ? '#ffd23a' : '#ff6a6a'; g.fillText(s, 64, 31); b.tex.needsUpdate = true; }
function vaultSound() { tone(45,30,3.2,'sawtooth',.35); tone(60,40,3.2,'square',.12); [262,330,392,524].forEach((f,i) => tone(f,f*1.01,1.6,'sine',.16,.4+i*.35)); tone(120,30,.8,'square',.3,3); }
const Souls = [];
const bearIcons = document.createElement('div'); bearIcons.style.cssText = 'position:absolute;top:240px;left:20px;font-size:34px;letter-spacing:6px;filter:drop-shadow(0 0 6px #ffc83a)'; $('hud').appendChild(bearIcons);
function spawnSoul(pos, bear) { const sp = addSprite(new THREE.Vector3(pos.x, pos.y+1.1, pos.z), 0x8fd8ff, true, .95); sp.scale.setScalar(.7);
  Souls.push({sp, from:sp.position.clone(), to:new THREE.Vector3(bear.x, bear.y+.45, bear.z), t:0}); tone(380,1100,.7,'sine',.12); tone(570,1500,.6,'triangle',.06,.08); }
function updateSouls(dt) { for (let i = Souls.length-1; i >= 0; i--) { const q = Souls[i], k = Math.min(1, (q.t += dt)/1.3);
  q.sp.position.lerpVectors(q.from, q.to, k*k); q.sp.position.y += Math.sin(k*Math.PI)*1.4; q.sp.scale.setScalar(.7 - .4*k + Math.sin(q.t*18)*.06);
  if (k >= 1) { scene.remove(q.sp); Souls.splice(i,1); tone(1200,1600,.12,'sine',.08); } } }
function bearKill(pos) { let best = null, bd = BEAR_R; // each kill counts for the nearest discovered, unfinished bear within range
  for (const b of Bears) { if (!b.found || b.done) continue; const d = Math.hypot(pos.x-b.x, pos.z-b.z); if (d < bd) { bd = d; best = b; } }
  if (!best) return; best.kills++; spawnSoul(pos, best);
  if (best.kills >= BEAR_KILLS) { best.done = true; best.m.emissive.setHex(0xffb020); best.halo.material.color.setHex(0xffd23a); best.halo.scale.setScalar(2.4); best.beam.visible = true; pfx('#ffd23a'); tone(523,1046,.6,'sine',.2); tone(659,1318,.6,'sine',.2,.15);
    const n = Bears.filter(b => b.done).length; bearIcons.textContent = '🧸'.repeat(n);
    if (n === 4) { VAULT.state = 'opening'; VAULT.t = 0; vaultSound(); banner('SOMETHING AWAKENS...'); } }
  drawBear(best); }
function updateBears(dt) { const q = VAULT; updateSouls(dt);
  for (const b of Bears) { if (!b.found && S.down <= 0 && Math.hypot(P.pos.x-b.x, P.pos.z-b.z) < 6 && Math.abs(P.pos.y-b.y) < 2) { b.found = true; b.halo.visible = true; tone(1046,988,.7,'sine',.14); tone(784,740,.9,'sine',.12,.25);
      }
    if (b.found) { b.ring.visible = true; b.ring.material.color.setHex(b.done ? 0xffd23a : 0xff3030); b.ring.material.opacity = .35 + .15*Math.sin(S.time*3); b.label.lookAt(camera.position); b.halo.material.opacity = .6 + .4*Math.sin(S.time*(b.done ? 6 : 3)); if (!b.done) b.m.emissive.setRGB(.2+.12*Math.sin(S.time*3), .02, .02); else b.g.position.y = b.y + Math.sin(S.time*2)*.04; } }
  if (q.state === 'opening') { q.t += dt; S.shake = q.t < 3 ? 1 : Math.max(0, 1 - (q.t-3)*2); const d = secretDoor, k = q.t < 3 ? 1 : 0;
    d.mesh.position.x = d.base.x + Math.sin(S.time*90)*.04*k; Bears.forEach(b => b.halo.scale.setScalar(2.4 + Math.sin(S.time*20)*.6*k));
    if (q.t >= 3) d.mesh.position.y = d.base.y + (q.t-3)*3;
    if (q.t >= 4) { openDoor(d); q.state = 'open'; S.shake = 0; pfx('#c79bff'); banner('PACK-A-PUNCH VAULT UNLOCKED'); tone(200,800,1,'sawtooth',.15); } } }
function resetBears() { Souls.forEach(q => scene.remove(q.sp)); Souls.length = 0; bearIcons.textContent = ''; Bears.forEach(b => { b.found = b.done = false; b.kills = 0; b.m.emissive.setHex(0); b.halo.visible = b.beam.visible = b.label.visible = b.ring.visible = false; b.halo.material.color.setHex(0xff3030); b.halo.scale.setScalar(1.6); b.g.position.y = b.y; });
  VAULT.state = 'sealed'; VAULT.t = 0; S.shake = 0; bearHudLast = ''; }
function resetFacility() { if (!NACHT) setUpDoor(false); resetBears(); resetBox(); resetPowerups(); clearPap(); Doors.forEach(lockDoor); setPower(false); recalcZones(); buildNav(); explored.clear(); explored.add('S'); }

/* ---------- Player ---------- */
const P = {pos:new THREE.Vector3(START.x,0,START.z), vel:new THREE.Vector3(), vy:0, yaw:0, pitch:0, ground:true, bob:0};
function resolve(p) { // circle-vs-AABB push-out; returns ground height under player
  let g = 0; const R = CFG.R;
  for (const c of colliders.concat(Bars.map(b => b.col))) /* windows always block the PLAYER, even with every board gone; zombies use pushOut() and pass */ {
    const cx = Math.max(c.x0, Math.min(p.x, c.x1)), cz = Math.max(c.z0, Math.min(p.z, c.z1));
    const dx = p.x-cx, dz = p.z-cz, d2 = dx*dx+dz*dz; if (d2 >= R*R || c.y0 > p.y+1.75) continue;
    if (p.y >= c.h-.35 && (c.deck || p.y > 3.5)) { if (c.deck) g = Math.max(g, c.h); continue; } // only floors and stairs can be stood on
    if (d2 > 1e-8) { const d = Math.sqrt(d2), k = (R-d)/d; p.x += dx*k; p.z += dz*k; }
    else { const l=p.x-c.x0, r=c.x1-p.x, t=p.z-c.z0, b=c.z1-p.z, m=Math.min(l,r,t,b);
      if (m===l) p.x=c.x0-R; else if (m===r) p.x=c.x1+R; else if (m===t) p.z=c.z0-R; else p.z=c.z1+R; }
  }
  p.x = Math.max(-CFG.bound, Math.min(CFG.bound, p.x)); p.z = Math.max(-CFG.bound, Math.min(CFG.bound, p.z));
  return g;
}
function updatePlayer(dt) {
  const f = (held('fwd')?1:0)-(held('back')?1:0), s = (held('right')?1:0)-(held('left')?1:0);
  // BO1-style movement: 4.8 m/s walk, slower strafe/backpedal, forward-only sprint with ~4 s stamina (unlimited with Rush Hour), no shooting or reloading while sprinting
  const want = held('sprint') && !(P.ads > .1) && f>0 && P.ground !== false && S.reload <= 0 && ACT.t <= 0 && S.down <= 0 && (S.noSprint||0) <= 0 && (S.stam ?? CFG.stam) > 0;
  if (want && !P.sprinting && (S.stam ?? CFG.stam) < 1 && !S.perks.rush) {} else P.sprinting = want;
  S.noSprint = Math.max(0, (S.noSprint||0) - dt); S.stam = S.stam ?? CFG.stam;
  if (P.sprinting && !S.perks.rush) { S.stam -= dt; if (S.stam <= 0) { S.stam = 0; P.sprinting = false; S.noSprint = .6; } } else if (!P.sprinting) S.stam = Math.min(CFG.stam*(S.perks.stamin ? 2.5 : 1), S.stam + dt*CFG.stam*(S.perks.stamin ? 1.5 : 1)/CFG.stamRegen/2);
  const aimOk = held('aim') && S.mode === 'playing' && S.reload <= 0 && ACT.t <= 0 && S.down <= 0 && !PAP.busy; if (aimOk) P.sprinting = false;
  P.ads = (P.ads||0) + ((aimOk ? 1 : 0) - (P.ads||0))*Math.min(1, dt*12);
  { const zoom = cur === WPN.sniper || cur.n === 'HEADHUNTER' ? .62 : .22, fv = OPT.fov*(1 - zoom*P.ads); if (Math.abs(camera.fov - fv) > .01) { camera.fov = fv; camera.updateProjectionMatrix(); } }
  $('scope').style.opacity = (cur === WPN.sniper || cur.n === 'HEADHUNTER') && P.ads > .85 ? 1 : 0;
  P.sb = (P.sb||0) + ((P.sprinting ? 1 : 0) - (P.sb||0))*Math.min(1, dt*9);   // sprint blend for the run pose
  const mul = (f < 0 ? .7 : f === 0 ? .85 : 1)*(S.perks.rush ? 1.25 : 1)*(S.perks.stamin ? 1.12 : 1)*(1 - .4*(P.ads||0)), sp = (P.sprinting ? CFG.sprint : CFG.walk)*mul;
  const sin = Math.sin(P.yaw), cos = Math.cos(P.yaw);
  let tx = (-sin*f + cos*s), tz = (-cos*f - sin*s); const l = Math.hypot(tx,tz) || 1;
  tx = tx/l*sp*(f||s?1:0); tz = tz/l*sp*(f||s?1:0);
  const k = 1 - Math.exp(-(P.ground?14:3)*dt);
  P.vel.x += (tx-P.vel.x)*k; P.vel.z += (tz-P.vel.z)*k;
  P.pos.x += P.vel.x*dt; P.pos.z += P.vel.z*dt;
  if (held('jump') && P.ground) { P.vy = CFG.jump; P.ground = false; }
  P.vy -= CFG.grav*dt; P.pos.y += P.vy*dt;
  const g = resolve(P.pos); if (P.ground) stepSound(Math.hypot(P.vel.x, P.vel.z)*dt);
  if (P.pos.y <= g) { P.pos.y = g; P.vy = 0; P.ground = true; } else P.ground = P.pos.y - g < .02 && P.vy <= 0;
  const speed = Math.hypot(P.vel.x, P.vel.z); P.speed = speed;
  if (P.ground) P.bob += speed*dt*(1.25 + .25*P.sb); P.bobAmt = (P.bobAmt||0) + ((P.ground ? Math.min(speed/CFG.walk, 1.6) : 0) - (P.bobAmt||0))*Math.min(1, dt*8);
  const bobY = Math.abs(Math.sin(P.bob*2))*-.028*P.bobAmt*(1 + .5*P.sb), bobR = Math.sin(P.bob*2)*.0035*P.bobAmt*(1 + P.sb);   // gentle: dips on each step, tiny roll
  camera.position.set(P.pos.x, P.pos.y+CFG.eye+bobY+.014*P.bobAmt - S.dip*1.1, P.pos.z);
  camera.rotation.set(P.pitch + (S.shake+S.bshake*3)*Math.sin(S.time*60)*.01, P.yaw, bobR + S.dip*.45 + (S.shake+S.bshake*3)*Math.sin(S.time*47)*.01);
}

/* ---------- Audio ---------- */
let AC; function sfx(type) {
  try { AC = AC || new (window.AudioContext||window.webkitAudioContext)();
    const n = type==='shot' ? .12 : .04, len = AC.sampleRate*n, buf = AC.createBuffer(1,len,AC.sampleRate), d = buf.getChannelData(0);
    for (let i=0;i<len;i++) d[i] = (Math.random()*2-1)*Math.pow(1-i/len, type==='shot'?3:6);
    const src = AC.createBufferSource(), f = AC.createBiquadFilter(), gn = AC.createGain();
    f.type = 'lowpass'; f.frequency.value = type==='shot'?1400:3000; gn.gain.value = type==='shot'?.35:.15;
    src.buffer = buf; src.connect(f); f.connect(gn); gn.connect(AC.destination); src.start();
  } catch(e){}
}

/* ---------- Shooting ---------- */
const ray = new THREE.Raycaster(), fx = [], decals = [];
const pGeo = new THREE.BoxGeometry(.05,.05,.05), pMat = new THREE.MeshBasicMaterial({color:0xffc060});
const dGeo = new THREE.CircleGeometry(.06,10), dMat = new THREE.MeshBasicMaterial({color:0x050505, polygonOffset:true, polygonOffsetFactor:-2});
function burst(pt, n, mt = pMat) { for (let i=0;i<6;i++){ const m = new THREE.Mesh(pGeo, mt); m.position.copy(pt);
  fx.push({m, v:n.clone().multiplyScalar(2+Math.random()*2).add(new THREE.Vector3(Math.random()-.5,Math.random()-.2,Math.random()-.5).multiplyScalar(2)), life:.35}); scene.add(m); } }
function tracer(a, b, c = 0xffe9a0) { const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints([a,b]), new THREE.LineBasicMaterial({color:c, transparent:true, opacity:.6}));
  scene.add(l); fx.push({line:l, life:c===0xffe9a0 ? .05 : .15}); }
// v0.47 synthesized SFX: noise(dur, filter, f0, f1, vol, delay) + tone(f0, f1, dur, wave, vol, delay)
const GUNS = {pistol:[.16,2600,170,.5], smg:[.1,3600,220,.35], m4:[.14,3000,130,.45], rifle:[.24,2200,100,.6], shotgun:[.34,1500,70,.75], lmg:[.18,2000,90,.5], sniper:[.5,2600,60,.8], revolver:[.3,2000,90,.65]};
// v0.48: each shot is rendered sample by sample (crack + saturated body + sub thump + room echoes) and cached, 3 variations per gun
const GunBuf = {}; let gunBus, gunCtx;
function renderGun(a, k) { const [d,f,low,v] = GUNS[k] || GUNS.pistol, sr = a.sampleRate, n = Math.floor(sr*(d*3 + .25)), buf = a.createBuffer(1, n, sr), o = buf.getChannelData(0), dry = new Float32Array(n);
  const coef = 1 - Math.exp(-6.283*f/sr); let lp = 0, lp2 = 0, ph = 0;
  for (let i=0;i<n;i++) { const t = i/sr, w = Math.random()*2-1; lp += coef*(w-lp); lp2 += coef*(lp-lp2);
    ph += 6.283*(low*(.5 + 1.8*Math.exp(-t*30)))/sr;
    const crack = w*Math.exp(-t*420), body = Math.tanh(lp2*5*Math.exp(-t*4.5/d)), thump = Math.sin(ph)*Math.exp(-t*5/d);
    dry[i] = (crack*.9 + body*.8 + thump*.7)*Math.min(1, t*3000); }
  const echo = [[0,1],[.037,.28],[.071,.2],[.113,.14],[.179,.09]];
  for (const [dl,g] of echo) { const off = Math.floor(dl*sr*(.9 + Math.random()*.2)); let e = 0; for (let i=off;i<n;i++) { e += (dl ? .22 : 1)*(dry[i-off]-e); o[i] += e*g; } }
  for (let i=0;i<n;i++) o[i] = Math.tanh(o[i]*1.3)*v*Math.min(1, (n-i)/(sr*.05));
  return buf; }
function gunSound() { const k = S.slots[S.slot].w;
  if (k === 'ray') { tone(1600, 140, .28, 'sawtooth', .2); tone(800, 70, .3, 'square', .1); return noise(.15, 'bandpass', 3000, 500, .2); }
  try { const a = actx();
    if (gunCtx !== a) { gunCtx = a; gunBus = a.createDynamicsCompressor(); gunBus.threshold.value = -14; gunBus.ratio.value = 5; gunBus.release.value = .12; gunBus.connect(a.destination); for (const key in GunBuf) delete GunBuf[key]; }
    const set = GunBuf[k] || (GunBuf[k] = [0,1,2].map(() => renderGun(a, k))), src = a.createBufferSource();
    src.buffer = set[(Math.random()*3)|0]; src.playbackRate.value = .96 + Math.random()*.08; src.connect(gunBus); src.start(); } catch (e) {}
  if (k === 'shotgun' || k === 'sniper') { noise(.05, 'bandpass', 1800, 1500, .25, .38); noise(.06, 'bandpass', 1100, 900, .25, .5); }
  else noise(.025, 'bandpass', 3200, 2600, .1, .045); }  // action cycling
let streak = 0, lastKill = -9;
function killSound(head) { streak = S.time - lastKill < 2.5 && S.time >= lastKill ? streak+1 : 0; lastKill = S.time; const up = 1 + Math.min(streak, 6)*.09;
  noise(.12, 'lowpass', 900, 90, .6); tone(150, 45, .16, 'sine', .45);                      // meaty thud
  tone(660*up, 640*up, .07, 'square', .07, .03); tone(990*up, 960*up, .1, 'square', .06, .09); // confirm, rises with a streak
  if (head) { tone(2400, 2300, .22, 'triangle', .2); noise(.08, 'highpass', 5000, 2000, .3); }
  const h = $('hit'); h.style.transform = 'scale(1.8)'; h.style.filter = 'drop-shadow(0 0 3px red) sepia(1) saturate(8) hue-rotate(-40deg)';
  setTimeout(() => { h.style.transform = ''; h.style.filter = ''; }, 150); S.bshake = Math.max(S.bshake || 0, .06); }
function reloadSound(t) { noise(.05, 'bandpass', 2200, 1500, .3, .08); noise(.08, 'lowpass', 800, 300, .35, t*.55); noise(.04, 'highpass', 3000, 2500, .3, t*.82); noise(.05, 'bandpass', 1500, 1200, .35, t*.9); }
let stepD = 0;
function stepSound(dist) { if ((stepD += dist) < 1.9) return; stepD = 0; noise(.07, 'lowpass', 500 + Math.random()*250, 120, P.sprinting ? .2 : .12); }
function shoot() { if (P.sprinting || (P.sb||0) > .35) { P.sprinting = false; S.noSprint = .35; return; }
  if (S.slots[S.slot].w === 't47') return; // The 47 uses charge47()
  if (cur.flame) return flameTick();
  if (cur.thunder) return thunderShot();
  if (S.reload>0 || S.cd>0 || S.down>0 || PAP.busy || ACT.t>0) return;
  if (S.ammo<=0) { S.reserve>0 ? reload() : (S.cd=.3, sfx('click'), msg('NO AMMO')); return; }
  S.ammo--; S.cd = cur.dly*(S.perks.dt ? .67 : 1); S.recoil = Math.min(S.recoil+cur.rec, 6); gunSound(); if (cur.splash) zsfx('hurt');
  P.pitch = Math.min(1.5, P.pitch + .006*cur.rec + Math.random()*.004); P.yaw += (Math.random()-.5)*.006;
  const sp = (P.speed > 1 ? .02 : .006 + S.recoil*.0015)*cur.spr*(1 - .7*(P.ads||0)), from = new THREE.Vector3(); muzzle.getWorldPosition(from);
  flashMesh.visible = true; flashMesh.rotation.z = Math.random()*6; flashLight.intensity = 3; S.flashT = .04;
  for (let k=0;k<cur.pel;k++) pellet(sp, from);
}

/* ---------- Thunder Gun: one sonic blast through a wide cone, kills everything in front of you, hurls the bodies away ---------- */
const TG = {range:17, cos:.72, panzer:1400};
function thunderShot() { if (S.reload>0 || S.cd>0 || S.down>0 || PAP.busy || ACT.t>0) return;
  if (S.ammo<=0) { S.reserve>0 ? reload() : (S.cd=.3, sfx('click'), msg('NO AMMO')); return; }
  S.ammo--; S.cd = cur.dly; S.recoil = Math.min(S.recoil+cur.rec, 6); S.bshake = Math.max(S.bshake, .3); P.pitch = Math.min(1.5, P.pitch + .03);
  noise(.6,'lowpass',500,40,.55); tone(110,28,.6,'sawtooth',.4); tone(1500,180,.3,'square',.16); noise(.2,'highpass',2500,7000,.3);
  flashMesh.visible = true; flashMesh.rotation.z = Math.random()*6; flashLight.intensity = 5; S.flashT = .08;
  const pap = !!S.slots[S.slot].pap, rg = TG.range*(pap ? 1.35 : 1), f = new THREE.Vector3(); camera.getWorldDirection(f); const hl = Math.hypot(f.x, f.z) || 1, fx = f.x/hl, fz = f.z/hl, o = muzzle.getWorldPosition(new THREE.Vector3());
  for (const z of Z) { if (z.dead) continue; const q = z.g.position, dx = q.x-P.pos.x, dz = q.z-P.pos.z, d = Math.hypot(dx,dz);
    if (d > rg || Math.abs(q.y - P.pos.y) > 3) continue; const dot = (dx*fx + dz*fz)/(d || 1); if (d > 1.2 ? dot < TG.cos : dot < 0) continue; if (!blastLos(P.pos.x, P.pos.z, q.x, q.z, .6)) continue;
    const pt = q.clone().setY(q.y+1.1), nn = new THREE.Vector3(-fx, .3, -fz);
    if (z.panzer) { hitZombie(z, false, pt, nn, TG.panzer*(pap ? 1.8 : 1), 'nade'); z.stagger = 1.2; continue; }   // the Panzer shrugs it off: heavy damage, staggers
    z.fling = {x:fx*(11 - d*.35), z:fz*(11 - d*.35), t:.55}; hitZombie(z, false, pt, nn, cur.dmg, 'thunder'); if (!z.dead) z.fling = null; }
  for (let i=0;i<14;i++) { const k0 = i/13, sp = addSprite(o.clone(), i%2 ? 0xaadfff : 0x6fa8ff, true, .8), side = (Math.random()-.5)*2.4*k0;      // expanding shockwave puffs
    boomFx(.35 + k0*.25, k => { sp.position.set(o.x + fx*(k*rg*(.25 + k0*.75)) - fz*side*k*4, o.y + (Math.random()-.5)*.05 + k*.2, o.z + fz*(k*rg*(.25 + k0*.75)) + fx*side*k*4); sp.scale.setScalar(.6 + k*(1.6 + k0*3.5)); sp.material.opacity = .75*(1-k); }, () => scene.remove(sp)); }
}
function pellet(sp, from) {
  ray.setFromCamera({x:(Math.random()-.5)*sp, y:(Math.random()-.5)*sp}, camera);
  let hit = ray.intersectObjects(solids, false)[0];
  const zh = ray.intersectObjects(Z.filter(z => !z.dead).map(z => z.g), true)[0];
  const zHit = !!zh && (!hit || zh.distance < hit.distance); if (zHit) hit = zh;
  if (!hit) { tracer(from, ray.ray.at(80, new THREE.Vector3()), cur.col); return; }
  tracer(from, hit.point, cur.col);
  const n = hit.face.normal.clone().transformDirection(hit.object.matrixWorld);
  if (zHit) { const z0 = hit.object.userData.z; hitZombie(z0, !!hit.object.userData.head, hit.point, n);
    if (cur.splash) { burst(hit.point, n, rayMat); for (const o of Z) if (o !== z0 && !o.dead && Math.hypot(o.g.position.x-hit.point.x, o.g.position.z-hit.point.z) < cur.splash) hitZombie(o, false, o.g.position.clone().setY(1.2), n); }
    return; }
  burst(hit.point, n);
  if (hit.object.userData.target) { S.points += 10; hit.object.material.emissive.setHex(0xaa2200); hit.object.userData.flash = .15; $('hit').style.opacity = 1; setTimeout(()=>$('hit').style.opacity = 0, 120); }
  else { const d = new THREE.Mesh(dGeo, dMat); d.position.copy(hit.point).addScaledVector(n, .012); d.lookAt(hit.point.clone().add(n)); scene.add(d); decals.push(d);
    if (decals.length > 60) scene.remove(decals.shift()); }
}
function reload() {
  if (S.reload>0 || S.ammo>=cur.mag || S.reserve<=0 || S.down>0 || PAP.busy || ACT.t>0) return;
  S.rldT = cur.rld*(S.perks.speed ? .5 : 1); S.reload = S.rldT; $('rel').style.display = 'block'; reloadSound(S.rldT); msg('RELOADING', S.rldT);
}
function finishReload() { const take = Math.min(cur.mag-S.ammo, S.reserve); S.ammo += take; S.reserve -= take; sfx('click'); $('rel').style.display = 'none'; }

/* ---------- Equipment: knife (V) and frag grenades (G) ---------- */
const KN = {dmg:150, range:2.2, arc:.35, cd:.55, dur:.45, hitAt:.19};                       // knife: 150 dmg (Insta-Kill goes through hitZombie), 0.55 s cooldown
const GR = {start:2, max:4, cd:1.6, dur:.66, rel:.40, fuse:2.4, R:5, core:1.2, dmgMax:650, dmgMin:120, selfR:3.8, selfMax:60, speed:15, grav:18};
const ACT = {k:'', t:0, d:0, done:false, stab:false};                                         // the viewmodel action in progress: 'knife' | 'nade' (blocks shooting / reloading)
const Nades = [], Booms = []; let eqHudLast = '';

/* generated sounds (WebAudio, no files) */
function actx() { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); return AC; }
let noiseBuf;
function noise(dur, type, f0, f1, vol, delay, q) { try { const a = actx();
  if (!noiseBuf) { noiseBuf = a.createBuffer(1, a.sampleRate*2, a.sampleRate); const d = noiseBuf.getChannelData(0); for (let i=0;i<d.length;i++) d[i] = Math.random()*2-1; }
  const t0 = a.currentTime + (delay||0), s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
  s.buffer = noiseBuf; f.type = type; f.Q.value = q || 1; f.frequency.setValueAtTime(f0, t0); f.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t0+dur);
  g.gain.setValueAtTime(.0001, t0); g.gain.linearRampToValueAtTime(vol, t0+Math.min(.03, dur*.3)); g.gain.exponentialRampToValueAtTime(.001, t0+dur);
  s.connect(f); f.connect(g); g.connect(a.destination); s.start(t0, Math.random()*.3); s.stop(t0+dur+.05); } catch (e) {} }
const loud = p => clamp01(1.15 - Math.hypot(p.x-P.pos.x, p.z-P.pos.z)/45);                       // distance falloff for world sounds
function knifeSfx(kind) {
  if (kind === 'swing') { noise(.22, 'bandpass', 700, 3200, .22, 0, 1.2); tone(900, 400, .12, 'sine', .03); }                              // air whoosh
  else { noise(.12, 'highpass', 2500, 5000, .25, 0, .7); tone(220, 60, .12, 'square', .16); tone(2400, 1500, .1, 'triangle', .06); } }   // slice + thud
function nadeSfx(kind, p) {
  if (kind === 'pin') { tone(2600, 3400, .05, 'square', .05); tone(1800, 1200, .08, 'triangle', .06, .06); noise(.05, 'highpass', 3000, 6000, .08, .2); } // pin ping, spoon click
  else if (kind === 'throw') noise(.28, 'bandpass', 300, 1400, .18, 0, .8);
  else if (kind === 'clink') { const v = loud(p); tone(2300, 1700, .07, 'triangle', .06*v); tone(900, 600, .05, 'square', .03*v); }
  else { const v = loud(p);                                                                                                            // boom
    noise(1.4, 'lowpass', 2600, 90, .55*v, 0, .7); tone(150, 28, 1.1, 'sine', .4*v); tone(80, 25, 1.5, 'triangle', .28*v);               // blast body + sub thump
    noise(.9, 'bandpass', 5000, 900, .22*v, .04, .6); noise(1.2, 'lowpass', 500, 60, .22*v, .25, .8);                                    // crack, rumbling tail
    if (Math.hypot(p.x-P.pos.x, p.z-P.pos.z) < 7) tone(5200, 5200, .9, 'sine', .02); } }                                                 // ringing ears when close

/* viewmodels: gloved hand + knife, gloved hand + grenade (camera children, only visible during their action) */
const gloveM = new THREE.MeshStandardMaterial({color:0x1d1f1c, roughness:.9}), sleeveM = new THREE.MeshStandardMaterial({color:0x3a4228, roughness:.95});
function mkHand() { const h = new THREE.Group(), a = new THREE.Mesh(new THREE.BoxGeometry(.085,.085,.1), gloveM), f = new THREE.Mesh(new THREE.BoxGeometry(.095,.1,.55), sleeveM);
  f.position.set(0,-.02,.33); f.rotation.x = -.15; h.add(a, f); return h; }
const knifeVM = new THREE.Group(), steelM = new THREE.MeshStandardMaterial({color:0xc9ced4, roughness:.25, metalness:.9, emissive:0x15171a});
{ const bl = new THREE.Mesh(new THREE.BoxGeometry(.012,.055,.26), steelM); bl.position.set(0,.01,-.18); knifeVM.add(bl);
  const tip = new THREE.Mesh(new THREE.ConeGeometry(.0275,.08,4), steelM); tip.rotation.x = -Math.PI/2; tip.scale.set(.25,1,1); tip.position.set(0,.01,-.35); knifeVM.add(tip);
  const gd = new THREE.Mesh(new THREE.BoxGeometry(.02,.08,.02), gm(0x222)); gd.position.set(0,0,-.045); knifeVM.add(gd);
  const hd = new THREE.Mesh(new THREE.BoxGeometry(.03,.04,.14), gm(0x2a1d14)); hd.position.set(0,0,.03); knifeVM.add(hd);
  const hn = mkHand(); hn.position.set(0,-.005,.04); knifeVM.add(hn); }
knifeVM.visible = false; camera.add(knifeVM);
const nadeVM = new THREE.Group(), nadeM = new THREE.MeshStandardMaterial({color:0x3f5a2c, roughness:.5, metalness:.4, emissive:0x0a1406});
const nadeBody = new THREE.Mesh(new THREE.SphereGeometry(.05,14,10), nadeM), nadeCap = new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,.04,10), steelM),
  nadeLever = new THREE.Mesh(new THREE.BoxGeometry(.012,.075,.022), steelM), nadePin = new THREE.Mesh(new THREE.TorusGeometry(.02,.004,6,12), steelM);
nadeBody.scale.y = 1.2; nadeCap.position.y = .07; nadeLever.position.set(.034,.04,0); nadePin.position.set(.026,.085,0); nadePin.rotation.y = Math.PI/2;
{ const hn = mkHand(); hn.position.set(0,-.07,.05); nadeVM.add(nadeBody, nadeCap, nadeLever, nadePin, hn); }
nadeVM.visible = false; camera.add(nadeVM);
// keyframes [time 0..1, x, y, z, rotX, rotY, rotZ] in camera space
const KF_SLASH = [[0,.32,-.62,-.35,.5,-.2,-.3],[.28,.38,-.02,-.30,.3,-.6,-.9],[.52,-.05,-.22,-.62,.1,.5,.6],[.66,-.2,-.3,-.55,.1,.7,.9],[1,.32,-.62,-.35,.5,-.2,-.3]];
const KF_STAB = [[0,.32,-.62,-.35,.5,-.2,-.3],[.28,.22,-.18,-.12,0,0,-.1],[.52,.04,-.1,-.85,0,0,0],[.66,.04,-.12,-.8,0,0,0],[1,.32,-.62,-.35,.5,-.2,-.3]];
const KF_NADE = [[0,.34,-.7,-.35,.6,0,-.3],[.22,.18,-.22,-.45,.2,0,0],[.5,.28,-.02,-.12,-.6,0,.2],[.606,.12,-.12,-.75,.5,0,0],[.8,.05,-.35,-.8,.3,0,0],[1,.34,-.7,-.5,.6,0,-.3]];
function kf(k, u) { for (let i=1;i<k.length;i++) if (u <= k[i][0]) { const a = k[i-1], b = k[i], t = (u-a[0])/(b[0]-a[0]), s = t*t*(3-2*t); return a.slice(1).map((v,j) => v + (b[j+1]-v)*s); } return k[k.length-1].slice(1); }

/* KNIFE: V. Swing animation, hit lands mid-swing on the nearest zombie in front. Knife kills give 130 pts. */
function melee() { if (S.mode !== 'playing' || S.down > 0 || PAP.busy || ACT.t > 0 || S.mcd > 0) return;
  if (L47.mk2 && S.slots[S.slot].w === 't47') return mkSwing();
  S.mcd = KN.cd; Object.assign(ACT, {k:'knife', t:KN.dur, d:KN.dur, done:false, stab:!ACT.stab}); knifeSfx('swing'); }
function blastLos(ax, az, bx, bz, skip) { const L = Math.hypot(bx-ax, bz-az), n = Math.ceil(L/.4); // wall check on the nav grid; ignores the first/last bit so a blast next to a crate or wall still works
  for (let i=1;i<n;i++) { const t = i/n, d = L*t; if (d < skip || L-d < .4) continue; if (blocked[cell(ax+(bx-ax)*t, az+(bz-az)*t)]) return false; } return true; }
function knifeStrike() { const dir = new THREE.Vector3(); camera.getWorldDirection(dir); const hl = Math.hypot(dir.x, dir.z) || 1; let best = null, bd = KN.range;
  for (const z of Z) { if (z.dead) continue; const zp = z.g.position, dx = zp.x-P.pos.x, dz = zp.z-P.pos.z, d = Math.hypot(dx,dz);
    if (d > bd || Math.abs(zp.y-P.pos.y) > 2.2) continue; if (d > .6 && (dx*dir.x + dz*dir.z)/(d*hl) < KN.arc) continue; if (!blastLos(P.pos.x, P.pos.z, zp.x, zp.z, .6)) continue; bd = d; best = z; }
  if (!best) return; const zp = best.g.position, dx = zp.x-P.pos.x, dz = zp.z-P.pos.z, d = Math.hypot(dx,dz) || 1;
  hitZombie(best, false, zp.clone().setY(zp.y+1.1), dir.clone().negate(), KN.dmg, 'knife');     // Insta-Kill: hitZombie does 1e9
  if (!best.dead) { zp.x += dx/d*.45; zp.z += dz/d*.45; pushOut(zp, .4); best.stagger = Math.max(best.stagger, .45); }
  knifeSfx('hit'); }

/* GRENADES: G. Limited stock (start 2, max 4), restocked to 2 each round and to 4 by Max Ammo; 1.6 s cooldown between throws. */
function throwNade() { if (S.mode !== 'playing' || S.down > 0 || PAP.busy || ACT.t > 0 || S.ncd > 0) return;
  if (S.nades <= 0) { sfx('click'); msg('NO GRENADES', 1); return; }
  S.ncd = GR.cd; Object.assign(ACT, {k:'nade', t:GR.dur, d:GR.dur, done:false}); nadeSfx('pin'); }
function mkNade() { const g = new THREE.Group(), b = new THREE.Mesh(new THREE.SphereGeometry(.1,12,9), nadeM), c = new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,.07,8), steelM);
  b.scale.y = 1.2; c.position.y = .13; g.add(b, c);
  const led = new THREE.Sprite(new THREE.SpriteMaterial({map:haloTex, color:0xff2010, blending:THREE.AdditiveBlending, transparent:true, depthWrite:false, fog:false})); led.scale.setScalar(.45); led.position.y = .08; g.add(led);
  scene.add(g); return {g, led, mats:[led.material]}; }
function releaseNade() { ACT.done = true; S.nades = Math.max(0, S.nades-1);
  const dir = new THREE.Vector3(); camera.getWorldDirection(dir); const right = new THREE.Vector3(Math.cos(P.yaw), 0, -Math.sin(P.yaw));
  const n = mkNade(), p = camera.position.clone().addScaledVector(dir, .25).addScaledVector(right, .1); p.y -= .1;                  // starts inside the player's wall clearance, so it can't spawn behind a wall
  const v = dir.clone().multiplyScalar(GR.speed); v.y += 3.2; v.x += P.vel.x*.5; v.z += P.vel.z*.5;
  Nades.push(Object.assign(n, {p, v, t:0})); n.g.position.copy(p); nadeSfx('throw'); }
function stepNade(g, h) { const p = g.p, v = g.v, r = .1, B = 52; let hit = 0;
  v.y -= GR.grav*h; p.addScaledVector(v, h);
  if (p.y < r) { p.y = r; if (v.y < 0) { if (v.y < -2.5) hit = 1; v.y *= -.38; v.x *= .72; v.z *= .72; if (Math.abs(v.y) < 1) v.y = 0; } }
  if (p.y > 0 && p.y + r > WH && p.y - v.y*h < WH) { const zn = zoneAt(p.x, p.z); if (zn !== '.' && zn !== 'C' && zn !== 'Y') { p.y = WH - r; if (v.y > 0) { if (v.y > 2.5) hit = 1; v.y *= -.3; } } }   // ceilings over every room except the courtyard
  if (Math.abs(p.x) > B) { p.x = Math.sign(p.x)*B; v.x *= -.4; } if (Math.abs(p.z) > B) { p.z = Math.sign(p.z)*B; v.z *= -.4; }
  for (const c of colliders) { if (p.x < c.x0-r || p.x > c.x1+r || p.z < c.z0-r || p.z > c.z1+r || p.y > c.h+r || p.y < c.y0-r) continue;
    const cx = Math.max(c.x0, Math.min(p.x, c.x1)), cy = Math.max(0, Math.min(p.y, c.h)), cz = Math.max(c.z0, Math.min(p.z, c.z1)), dx = p.x-cx, dy = p.y-cy, dz = p.z-cz, d2 = dx*dx+dy*dy+dz*dz; if (d2 >= r*r) continue;
    let nx = 0, ny = 0, nz = 0, pen;
    if (d2 > 1e-8) { const d = Math.sqrt(d2); nx = dx/d; ny = dy/d; nz = dz/d; pen = r-d; }
    else { const l = p.x-c.x0, rr = c.x1-p.x, t = p.z-c.z0, b = c.z1-p.z, u = c.h-p.y, m = Math.min(l,rr,t,b,u); if (m===u) ny = 1; else if (m===l) nx = -1; else if (m===rr) nx = 1; else if (m===t) nz = -1; else nz = 1; pen = m+r; }
    p.x += nx*pen; p.y += ny*pen; p.z += nz*pen;
    const vn = v.x*nx + v.y*ny + v.z*nz; if (vn < 0) { if (vn < -2.5) hit = 1; v.x -= 1.4*vn*nx; v.y -= 1.4*vn*ny; v.z -= 1.4*vn*nz; v.multiplyScalar(ny > .7 ? .8 : .88); } }
  if (p.y <= r + .002) { const k = Math.exp(-3*h); v.x *= k; v.z *= k; }                                                                                // rolling friction
  return hit; }
function updateNades(dt) { for (let i = Nades.length-1; i >= 0; i--) { const g = Nades[i]; g.t += dt; let clink = 0; const n = Math.ceil(dt/.012);
    for (let s=0;s<n;s++) clink |= stepNade(g, dt/n);
    g.g.position.copy(g.p); g.g.rotation.x += g.v.length()*dt*.9; g.g.rotation.z += g.v.x*dt*.4;
    const left = GR.fuse - g.t; g.led.visible = Math.sin(g.t*(10 + (1-left/GR.fuse)*34)) > -.2;                                                          // blink gets faster as the fuse burns down
    if (clink && g.t > .05) nadeSfx('clink', g.p);
    if (left <= 0) { explode(g.p); scene.remove(g.g); g.mats.forEach(m => m.dispose()); Nades.splice(i, 1); } } }

/* EXPLOSION: flash light, fireball, shockwave, sparks, fire + smoke, scorch mark, sound, screen shake, then area damage */
const boomLight = new THREE.PointLight(0xffa040, 0, 26, 1.6); scene.add(boomLight); let boomLightT = 0;
const fbGeo = new THREE.IcosahedronGeometry(1, 2), ringGeo = new THREE.RingGeometry(.85, 1, 40), spGeo = new THREE.BoxGeometry(.07,.07,.07);
const spMat = new THREE.MeshBasicMaterial({color:0xffc060, blending:THREE.AdditiveBlending, transparent:true, depthWrite:false, fog:false});
const scorchMat = new THREE.MeshBasicMaterial({color:0x000000, transparent:true, opacity:.6, depthWrite:false, polygonOffset:true, polygonOffsetFactor:-3});
function boomFx(life, tick, end) { Booms.push({t:0, life, tick, end}); }
function addSprite(p, hex, add, op) { const s = new THREE.Sprite(new THREE.SpriteMaterial({map:haloTex, color:hex, transparent:true, opacity:op, depthWrite:false, blending:add ? THREE.AdditiveBlending : THREE.NormalBlending, fog:!add})); s.position.copy(p); scene.add(s); return s; }
function explode(pos) { const p = pos.clone(); p.y = Math.max(.25, p.y); const R = GR.R, dPl = Math.hypot(P.pos.x-p.x, P.pos.z-p.z);
  nadeSfx('boom', p); boomLight.position.set(p.x, p.y+.6, p.z); boomLight.intensity = 8; boomLightT = .45;
  S.bshake = Math.max(S.bshake, clamp01(1.1 - dPl/24)); if (dPl < 14) pfx('#ffb04a');
  { const fb = new THREE.Mesh(fbGeo, new THREE.MeshBasicMaterial({color:0xfff0b0, transparent:true, opacity:1, blending:THREE.AdditiveBlending, depthWrite:false, fog:false})); fb.position.copy(p); scene.add(fb);      // fireball
    boomFx(.5, k => { const e = 1-(1-k)*(1-k); fb.scale.setScalar(.4 + e*R*.5); fb.material.opacity = Math.pow(1-k, 1.3); fb.material.color.setRGB(1, 1-.6*k, .7-.7*k); }, () => { scene.remove(fb); fb.material.dispose(); }); }
  { const fl = addSprite(p, 0xffffff, true, 1);                                                                                                                                                    // white flash
    boomFx(.22, k => { fl.scale.setScalar(2 + k*R*2.2); fl.material.opacity = 1-k; }, () => { scene.remove(fl); fl.material.dispose(); }); }
  if (p.y < 2) { const rg = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({color:0xffd9a0, transparent:true, opacity:.8, blending:THREE.AdditiveBlending, depthWrite:false, side:THREE.DoubleSide, fog:false}));   // ground shockwave
    rg.rotation.x = -Math.PI/2; rg.position.set(p.x, .08, p.z); scene.add(rg);
    boomFx(.45, k => { rg.scale.setScalar(.5 + k*R*1.15); rg.material.opacity = .8*(1-k); }, () => { scene.remove(rg); rg.material.dispose(); }); }
  for (let i=0;i<26;i++) { const m = new THREE.Mesh(spGeo, spMat), a = Math.random()*6.283, e = Math.random()*1.2-.1, sp = 6+Math.random()*9, v = new THREE.Vector3(Math.cos(a)*Math.cos(e)*sp, Math.sin(e)*sp+3, Math.sin(a)*Math.cos(e)*sp), life = .5+Math.random()*.6;   // sparks
    m.position.copy(p); scene.add(m); boomFx(life, (k, dt) => { v.y -= 14*dt; m.position.addScaledVector(v, dt); if (m.position.y < .05) { m.position.y = .05; v.y *= -.3; v.x *= .6; v.z *= .6; } m.scale.setScalar(Math.max(.05, 1-k)); }, () => scene.remove(m)); }
  for (let i=0;i<9;i++) { const o = new THREE.Vector3((Math.random()-.5)*2.4, .2+Math.random()*1.2, (Math.random()-.5)*2.4), s = addSprite(p.clone().add(o), 0xff7a1a, true, .9), life = .45+Math.random()*.4, sz = 1.8+Math.random()*1.6;   // fire billows
    boomFx(life, (k, dt) => { s.scale.setScalar(sz*(.5+k*1.3)); s.position.y += dt*1.4; s.material.opacity = .9*(1-k); s.material.color.setRGB(1, .5-.3*k, .1); }, () => { scene.remove(s); s.material.dispose(); }); }
  for (let i=0;i<9;i++) { const o = new THREE.Vector3((Math.random()-.5)*2.6, .3+Math.random()*1.4, (Math.random()-.5)*2.6), s = addSprite(p.clone().add(o), 0x4a4a4a, false, 0), delay = .12+Math.random()*.25, life = 1.8+Math.random()*1, sz = 2.2+Math.random()*2.2;   // rising smoke
    boomFx(life + delay, (k, dt, t) => { const q = Math.max(0, (t-delay)/life); s.scale.setScalar(sz*(.4+q*1.2)); s.position.y += dt*(1.3-q*.8); s.position.x += dt*.25; s.material.opacity = t < delay ? 0 : .55*Math.pow(1-q, 1.4); }, () => { scene.remove(s); s.material.dispose(); }); }
  if (p.y < 1.2) { const sc = new THREE.Mesh(new THREE.CircleGeometry(R*.38, 20), scorchMat); sc.rotation.x = -Math.PI/2; sc.rotation.z = Math.random()*6; sc.position.set(p.x, .05, p.z); scene.add(sc); decals.push(sc); if (decals.length > 60) scene.remove(decals.shift()); }   // scorch mark
  // damage: full inside the core, linear falloff to the edge of the blast radius, blocked by walls
  const k0 = S.kills|0;
  for (const z of Z) { if (z.dead) continue; const zp = z.g.position, dx = zp.x-p.x, dz = zp.z-p.z, dy = zp.y+1-p.y, d = Math.hypot(dx, dy, dz); if (d > R) continue; if (d > 1 && !blastLos(p.x, p.z, zp.x, zp.z, 1)) continue;
    const f = d <= GR.core ? 1 : 1-(d-GR.core)/(R-GR.core), dmg = Math.round(GR.dmgMin + (GR.dmgMax-GR.dmgMin)*f), hd = Math.hypot(dx, dz) || 1;
    hitZombie(z, false, zp.clone().setY(zp.y+1.1), new THREE.Vector3(dx/hd, .5, dz/hd), dmg, 'nade');
    const k = (.5 + 1.8*f)/hd; zp.x += dx*k; zp.z += dz*k; pushOut(zp, .4);                                                                                    // blast knockback
    if (!z.dead) { z.stagger = .9 + f*.8; z.swing = 0; z.atkT = Math.max(z.atkT, .8); } }                                                                       // survivors are stunned
  const killed = (S.kills|0) - k0; if (killed >= 3) msg(killed + ' ZOMBIES DOWN', 1.6);
  const pd = Math.hypot(P.pos.x-p.x, P.pos.y+1-p.y, P.pos.z-p.z);                                                                                               // the blast hurts the thrower too
  if (pd < GR.selfR && S.mode === 'playing' && S.down <= 0 && (pd < 1 || blastLos(p.x, p.z, P.pos.x, P.pos.z, 1))) { damage(Math.max(8, Math.round(GR.selfMax*(1-pd/GR.selfR)))); dirHit(p); } }
function updateBooms(dt) { for (let i = Booms.length-1; i >= 0; i--) { const b = Booms[i]; b.t += dt; const k = Math.min(1, b.t/b.life); b.tick(k, dt, b.t); if (k >= 1) { if (b.end) b.end(); Booms.splice(i, 1); } }
  if (boomLightT > 0) { boomLightT -= dt; boomLight.intensity = Math.max(0, boomLightT/.45)*8*(.8+.2*Math.random()); } else boomLight.intensity = 0; }

/* per-frame: action timers, viewmodel poses, effects, equipment HUD */
function updateEquip(dt) { S.ncd = Math.max(0, S.ncd-dt); S.bshake = Math.max(0, S.bshake-dt*1.8);
  if (ACT.t > 0 && S.down > 0) { if (!ACT.done && ACT.k === 'nade') S.ncd = 0; ACT.t = 0; }                         // knocked down mid-action: cancel (nothing is spent before the release)
  if (ACT.t > 0) { ACT.t = Math.max(0, ACT.t-dt); const el = ACT.d-ACT.t, end = ACT.t <= 0;
    if (!ACT.done && ACT.k === 'nade' && (el >= GR.rel || end)) releaseNade();
    if (!ACT.done && ACT.k === 'knife' && (el >= KN.hitAt || end)) { ACT.done = true; knifeStrike(); } }
  const act = ACT.t > 0, u = act ? 1-ACT.t/ACT.d : 0; knifeVM.visible = act && ACT.k === 'knife'; nadeVM.visible = act && ACT.k === 'nade';
  if (act) { const env = u < .15 ? u/.15 : u > .8 ? (1-u)/.2 : 1, e = env*env*(3-2*env); gun.position.y -= .45*e; gun.position.x += .15*e; gun.rotation.x -= .6*e; gun.visible = e < .3 && !PAP.busy;  // gun drops out of view, hidden while the knife/grenade is out
    if (ACT.k === 'knife') { const k = kf(ACT.stab ? KF_STAB : KF_SLASH, u); knifeVM.position.set(k[0], k[1], k[2]); knifeVM.rotation.set(k[3], k[4], k[5]); }
    else { const k = kf(KF_NADE, u); nadeVM.position.set(k[0], k[1], k[2]); nadeVM.rotation.set(k[3], k[4], k[5]);
      nadeBody.visible = nadeCap.visible = nadeLever.visible = !ACT.done; nadePin.visible = u < .22; } }
  else if (!PAP.busy) gun.visible = !((cur === WPN.sniper || cur.n === 'HEADHUNTER') && (P.ads||0) > .85);
  updateNades(dt); updateBooms(dt);
  const h = '<span style="opacity:' + (S.nades <= 0 ? .4 : 1) + '">' + '●'.repeat(S.nades) + '○'.repeat(GR.max-S.nades) + '</span>'; // grenade pips only
  if (h !== eqHudLast) { $('eq').innerHTML = h; eqHudLast = h; } }
function resupplyNades() { if (S.nades < GR.start) { S.nades = GR.start; msg('GRENADES RESTOCKED', 2); } }          // every new round tops you up to 2
function resetEquip() { S.nades = GR.start; S.ncd = 0; S.mcd = 0; S.bshake = 0; Object.assign(ACT, {k:'', t:0, d:0, done:false}); knifeVM.visible = nadeVM.visible = false;
  Nades.forEach(g => { scene.remove(g.g); g.mats.forEach(m => m.dispose()); }); Nades.length = 0; Booms.forEach(b => b.end && b.end()); Booms.length = 0; boomLight.intensity = 0; boomLightT = 0; eqHudLast = ''; }

const _m47 = markW();
/* ---------- The 47: manifest -> 4 misrouted parts -> workbench build; tap = slug, hold 1 s = sticky ---------- */
const L47 = {found:false, built:false, got:0, build:0, hold:-1, test:false, passed:false, cal:0, filled:false, red:null, redN:-1, mkReady:false, mk2:false, pz:0, lastN:0, cue:0, tick:0}, Shots47 = [];
const m47 = c => new THREE.MeshStandardMaterial({color:c, emissive:c, emissiveIntensity:.35, roughness:.6});
const mesh47 = (w,h,d,c,x,y,z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w,h,d), m47(c)); m.position.set(x,y,z); scene.add(m); return m; };
pvModels.t47 = mkSkin('t47'); pvModels.t47.scale.setScalar(1.8); pvModels.t47.visible = false; pvRoot.add(pvModels.t47);
const tank47 = new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.24,10), m47(0xd89a10)); tank47.rotation.x = Math.PI/2; tank47.position.set(0,.09,-.12); tank47.visible = false; gun.add(tank47);
const paper47 = mesh47(.5,.04,.65,0xd8d0b0, 3,.9,34); mesh47(.8,.88,.8,0x4a3520, 3,.44,34);
// name, part position, use position, clue
const PARTS47 = [
  ['PNEUMATIC HOUSING', [13.3,.5,19.1], [13.5,20], 'Start room: "In the machine that gets you back up."'],
  ['CHARGE MAGAZINE', [30,.15,5], [30,5], 'Armory: "Under the sheet, beside a lone crate."'],
  ['FIRING PIN ASSEMBLY', [-41.7,1,3], [-40.8,3], 'Power room: "Behind the panel, along the lever wall."'],
  ['STICKY CHARGE MODULE', [-12,1.25,-29.4], [-12,-28.2], 'Courtyard: "Inside the vehicle that never left."']
].map(([n,p,u,clue]) => { const q = {n, clue, got:false, mesh:mesh47(.3,.2,.2,0xd89a10,...p)}; q.home = q.mesh.position.clone();
  Use.push(q.use = {x:u[0], z:u[1], r:1.8, dead:true, label:() => '[E] TAKE ' + n, act() { q.got = true; q.use.dead = true; q.mesh.visible = false; L47.got++; tone(2200,1800,.05,'square',.15); msg(n + ' (' + L47.got + '/4)', 2.5); }}); return q; });
mesh47(.9,.5,.06,0x6a2a20, 30,.1,5.35).rotation.x = -1.2;   // sheet
mesh47(.05,.6,.6,0x55606a, -41.75,1,3.5);                    // loose panel

const list47 = document.createElement('div'); list47.style.cssText = 'position:absolute;left:50%;top:18%;transform:translateX(-50%);width:min(460px,90vw);padding:16px;background:#d8d0b0;color:#222;display:none;font-size:15px;line-height:1.5'; $('hud').appendChild(list47);
list47.innerHTML = '<b>SHIPPING MANIFEST - LOAD 47</b><br>Misrouted with shipment. Return to the workbench in the power room.<br>' + PARTS47.map(q => '• ' + q.n + ' - ' + q.clue).join('<br>');
box(-34,.8,8, 1.9,.1,1, wood, {col:false}); [[-.85,-.4],[.85,-.4],[-.85,.4],[.85,.4]].forEach(([x,z]) => box(-34+x,0,8+z,.12,.8,.12,metal,{col:false}));
colliders.push({x0:-34.95, x1:-33.05, z0:7.5, z1:8.5, h:.9, y0:0, stand:false}); // table
const bearsDone = () => !NACHT && Bears.every(b => b.done), R47 = () => S.slots.some(x => x && x.w === 't47' && x.pap);
Use.push({x:-34, z:8, r:2.2, label:() => !bearsDone() ? 'WORKBENCH' : L47.build > 0 || L47.cal > 0 ? '' : !L47.found ? '[E] INSPECT WORKBENCH' : L47.got < 4 ? 'LOAD 47 - INCOMPLETE. ' + (4-L47.got) + ' COMPONENTS MISSING.'
    : L47.test ? 'OPERATOR TEST IN PROGRESS' : !L47.passed ? '[E] OPERATOR TEST REQUIRED' : !L47.built ? '[E] TEST PASSED. ASSEMBLY READY.' : !hasGun('t47') ? '[E] TAKE ' + (R47() ? PAPW.t47.n : WPN.t47.n) + repl('t47')
    : !L47.filled ? 'PNEUMATIC PRESSURE INSUFFICIENT. FILL CHAMBERS.' : L47.mk2 ? '' : L47.mkReady ? '[E] INSTALL MELEE HEAD - 47 MK-II' : fountainStage() === 3 ? 'TAKE THE MELEE HEAD FROM THE FOUNTAIN' : 'PRESSURE LOW. SEE THE FOUNTAIN UPSTAIRS',
  act() { if (PAP.busy || !bearsDone() || L47.build > 0 || L47.cal > 0) return;
    if (!L47.found) { L47.found = true; PARTS47.forEach(q => { q.use.dead = false; q.mesh.visible = true; }); msg('LOAD 47 - INCOMPLETE. 4 COMPONENTS MISSING.', 4); return; }
    if (L47.got < 4 || L47.test) return;
    if (!L47.passed) { L47.test = true; msg('OPERATOR TEST REQUIRED.', 3); spawnPanzer(); return; }
    if (!L47.built) { L47.cal = 20; PARTS47.forEach((q,i) => { q.mesh.visible = true; q.mesh.position.set(-34.6+i*.4, 1.1, 8); }); W.spawnCd = 0; msg('CALIBRATING - STAY AT THE WORKBENCH', 3); noise(2,'highpass',2500,5000,.15); return; }
    if (!hasGun('t47')) { giveGun('t47'); return; }
    if (L47.mkReady && !L47.mk2) { L47.mk2 = true; WPN.t47.n = PAPW.t47.n = 'THE 47 MK-II'; noise(1.2,'lowpass',800,100,.4); tone(200,90,.3,'square',.2,.9); banner('THE 47 MK-II'); pfx('#ff3020'); msg('HOLD 47 + V: EXPLOSIVE MELEE', 4); } }});
function start47() { if (S.reload > 0 || S.cd > 0 || S.down > 0 || PAP.busy || ACT.t > 0) return; if (S.ammo <= 0) { S.reserve > 0 ? reload() : msg('NO AMMO'); return; } L47.hold = 0; noise(1,'bandpass',500,1400,.12); }
function release47() { if (L47.hold >= 0) fire47(false); }
function fire47(sticky) { L47.hold = -1; if (S.mode !== 'playing' || S.ammo <= 0) return; S.ammo--; S.cd = cur.dly*(S.perks.dt ? .67 : 1); S.recoil = 4; sfx('shot');
  ray.setFromCamera({x:0, y:0}, camera); let hit = ray.intersectObjects(solids, false)[0];
  if (!sticky) { const zh = ray.intersectObjects(Z.filter(z => !z.dead).map(z => z.g), true)[0]; if (zh && (!hit || zh.distance < hit.distance)) hit = zh; }
  if (!hit) return;
  const n = hit.face.normal.clone().transformDirection(hit.object.matrixWorld), from = muzzle.getWorldPosition(new THREE.Vector3()), to = hit.point.clone().addScaledVector(n, .12);
  const m = new THREE.Mesh(new THREE.SphereGeometry(.09,8,6), m47(sticky ? 0xff3020 : 0xffaa00)); m.position.copy(from); scene.add(m);
  Shots47.push({m, from, to, sticky, t:0, fly:Math.max(.05, from.distanceTo(to)/45), dmg:cur.dmg}); }
function boom47(s) { const p = s.to, R = s.sticky ? 4 : 2.5, dmg = s.sticky ? s.dmg*1.8 : s.dmg; valveHit(p);
  for (const z of Z) { const q = z.g.position; if (!z.dead && Math.hypot(q.x-p.x, q.z-p.z) < R && Math.abs(p.y-q.y-1) < R && blastLos(p.x,p.z,q.x,q.z)) hitZombie(z, false, q.clone().setY(1.2), new THREE.Vector3(0,1,0), dmg, 'nade'); }
  if (P.pos.distanceTo(p) < R*.7) damage(30);
  for (let i=0;i<3;i++) burst(p, new THREE.Vector3(0,1,0), m47(0xff7a10)); noise(.5,'lowpass',900,80,.5); S.bshake = Math.max(S.bshake, .4);
  const f = addSprite(p, 0xff8a20, true, 1); boomFx(.3, k => { f.scale.setScalar(.5+k*R*1.6); f.material.opacity = 1-k; }, () => scene.remove(f)); }
function update47(dt) {
  quest47(dt); updateFlame(dt); updateBody(dt); updateFountain(dt);
  if (list47.t > 0 && (list47.t -= dt) <= 0) list47.style.display = 'none';
  const held = S.slots[S.slot].w === 't47'; tank47.visible = held;
  if (L47.hold >= 0) { if (!held || S.down > 0 || PAP.busy || ACT.t > 0 || S.reload > 0) L47.hold = -1; else if ((L47.hold += dt) >= 1) fire47(true); }
  if (L47.build > 0) { L47.build -= dt; PARTS47.forEach(q => { q.mesh.position.x += (-34 - q.mesh.position.x)*Math.min(1, 1.5*dt); });
    if (L47.build <= 0) { L47.built = true; PARTS47.forEach(q => q.mesh.visible = false); giveGun('t47'); banner('THE 47'); pfx('#ffaa00'); tone(120,600,.6,'sawtooth',.2); msg('PNEUMATIC PRESSURE INSUFFICIENT. FILL CHAMBERS.', 4); } }
  for (let i = Shots47.length-1; i >= 0; i--) { const s = Shots47[i]; s.t += dt; s.m.position.lerpVectors(s.from, s.to, Math.min(1, s.t/s.fly));
    if (s.t >= s.fly + (s.sticky ? 2 : 0)) { scene.remove(s.m); Shots47.splice(i,1); boom47(s); } } }
const shelf47 = [0,1,2,3].map(i => mesh47(.22,.3,.18,0x8a5a2e, PAP.x+1.6+i*.3, 1.3, PAP.z+.2)); shelf47.forEach(m => m.material.emissive.setHex(0)); mesh47(1.4,.05,.3,0x3a3a3a, PAP.x+2.05, 1.13, PAP.z+.2);
const G47 = {z:null, t:0, held:0}, cable47 = new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,1,6), new THREE.MeshStandardMaterial({color:0x222222, metalness:.8, roughness:.4}));
cable47.visible = false; scene.add(cable47);
const FL = {heat:0, over:0, range:7, cone:.38, build:.011, cool:.3, lock:3};
function reset47() { try { resetFountain(); } catch (e) { /* first call happens before the fountain block is defined */ } FL.heat = 0; FL.over = 0; releaseGrab(false); Object.assign(L47, {found:false, built:false, got:0, build:0, hold:-1, test:false, passed:false, cal:0, filled:false, red:null, redN:-1, mkReady:false, mk2:false, pz:0, lastN:0, cue:0, tick:0}); WPN.t47.n = 'THE 47'; if (PAPW.t47) PAPW.t47.n = 'OVERTIME'; shelf47.forEach(m => m.material.emissive.setHex(0)); paper47.visible = false; list47.style.display = 'none'; list47.t = 0;
  PARTS47.forEach(q => { q.got = false; q.use.dead = true; q.mesh.visible = false; q.mesh.position.copy(q.home); }); Shots47.forEach(s => scene.remove(s.m)); Shots47.length = 0; }
reset47();


/* ---------- Lost Shipment quest: parts (sound cue) -> Panzer operator test -> calibration -> 47 MK-II ---------- */
function spawnPanzer() { spawnZ(); const z = Z[Z.length-1], hp = Math.min(16000, 4000 + 800*L47.pz++);
  Object.assign(z, {panzer:true, hp, max:hp, plate:hp*.1, speed:3.1, dmg:150, flameCd:4, clawCd:5, burn:0, berserk:0, stagStr:1}); z.g.scale.setScalar(1.7);
  robotize(z);
  banner('PANZER SOLDAT'); noise(1.5,'lowpass',300,60,.6); S.bshake = Math.max(S.bshake, .8); }
function robotize(z) { // Panzer look: gunmetal armour, helmet + glass faceplate, chest power core, jetpack, claw arm with red light
  const steel = new THREE.MeshStandardMaterial({color:0x4a4f55, roughness:.35, metalness:.85}), dark = new THREE.MeshStandardMaterial({color:0x1c1e21, roughness:.5, metalness:.7}),
    glow = c => new THREE.MeshStandardMaterial({color:c, emissive:c, emissiveIntensity:1.2}), glass = new THREE.MeshStandardMaterial({color:0x88c8ff, transparent:true, opacity:.45, roughness:.05, metalness:.3});
  z.g.traverse(o => { if (o.isMesh) o.material = o.userData.head ? dark : steel; });
  const add = (par, w, h, d, m, x, y, zz, head) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w,h,d), m); o.position.set(x,y,zz); o.castShadow = true; o.userData.z = z; if (head) o.userData.head = true; par.add(o); return o; };
  add(z.head, .34,.3,.32, steel, 0,.14,0, 1); z.plateM = add(z.head, .26,.16,.03, glass, 0,.15,.17, 1); add(z.head, .2,.04,.035, glow(0xff2a10), 0,.15,.165, 1); // helmet, faceplate, visor
  add(z.head, .04,.18,.04, dark, .19,.2,-.05);                                                                                                     // antenna stub
  add(z.body, .62,.5,.36, steel, 0,.4,0); add(z.body, .14,.04,.02, glow(0xff8a10), 0,.48,.19);                                                     // chest plate + power core slit
  for (const sx of [-1,1]) add(z.body, .22,.12,.3, dark, sx*.38,.68,0);                                                                            // shoulder pads
  add(z.body, .4,.46,.2, dark, 0,.42,-.28); for (const sx of [-1,1]) { add(z.body, .1,.18,.1, steel, sx*.13,.14,-.3); add(z.body, .07,.05,.07, glow(0x30a0ff), sx*.13,.03,-.3); } // jetpack + thrusters
  const arm = z.arms[1]; add(arm, .16,.2,.16, dark, 0,-.55,0); for (const sx of [-1,1]) add(arm, .04,.16,.05, steel, sx*.06,-.72,.03); add(arm, .06,.06,.06, glow(0xff0000), 0,-.45,.09); // claw + red light
  z.plateLost = false; }
// Claw grab: 7 s cooldown, pulls the player in, holds 1.5 s then punches. Shoot his head (or hit him with explosives) while grabbed to break free.
function startGrab(z) { Object.assign(G47, {z, t:0, held:0}); z.clawCd = 7; msg('GRABBED! SHOOT HIS HEAD TO BREAK FREE', 2.5); noise(.4,'highpass',1500,4000,.35); tone(180,90,.3,'square',.2); S.bshake = Math.max(S.bshake, .5); }
function releaseGrab(broke) { const z = G47.z; G47.z = null; cable47.visible = false;
  if (broke && z) { z.clawCd = 12; z.stagger = .6; msg('BROKE FREE - CLAW DISABLED', 2); noise(.3,'highpass',3000,6000,.35); } }
function updateGrab(dt) { const z = G47.z; if (!z) return; if (z.dead || S.down > 0 || S.mode !== 'playing') return releaseGrab(false);
  const c = z.g.position, dx = c.x-P.pos.x, dz = c.z-P.pos.z, d = Math.hypot(dx,dz) || 1; G47.t += dt;
  if (d > 1.7) { const step = Math.min(d-1.6, 7*dt); P.pos.x += dx/d*step; P.pos.z += dz/d*step; } else if ((G47.held += dt) > 1.5) { damage(z.dmg); zsfx('hurt'); dirHit(c); releaseGrab(false); return; }
  if (G47.t > 5) return releaseGrab(false);
  const a = z.arms[1].localToWorld(new THREE.Vector3(0,-.7,0)), b = P.pos.clone(); b.y = a.y - .1; cable47.visible = true;
  cable47.position.copy(a).lerp(b, .5); cable47.scale.set(1, a.distanceTo(b), 1); cable47.lookAt(b); cable47.rotateX(Math.PI/2); }
function hitPanzer(z, head, pt, n, base, src) { const w = S.slots[S.slot].w, mul = src==='nade' ? .5 : w==='shotgun' ? .15 : .1, D = Math.max(1, Math.round((base || cur.dmg)*mul));
  if (G47.z === z && (head || src==='nade')) releaseGrab(true);
  if (head && z.plate > 0) { z.plate -= D; if (z.plate <= 0) { z.berserk = 10; if (z.plateM) z.plateM.visible = false; msg('FACEPLATE BROKEN - BERSERK!', 2); noise(.4,'highpass',3000,6000,.4); } }
  else z.hp -= head ? D*2 : D;
  z.flash = .1; dmgNum(pt, head ? D*2 : D, head); burst(pt, n, m47(0xffaa33)); award(10);
  if (z.hp <= 0) { if (G47.z === z) releaseGrab(false); z.dead = true; z.deadT = 0; spawnPowerup(z.g.position); award(500, 'PANZER KILLED'); zsfx('die', z.g.position);
    if (L47.test && !L47.passed) { L47.passed = true; L47.test = false; msg('TEST PASSED. ASSEMBLY READY.', 4); } } }
function mkSwing() { S.mcd = 1.5; knifeSfx('swing'); const f = new THREE.Vector3(); camera.getWorldDirection(f); const c = P.pos.clone().addScaledVector(f, 1.8);
  let hit = false; for (const z of Z) { const q = z.g.position; if (z.dead || Math.hypot(q.x-c.x, q.z-c.z) > 1.6) continue; hit = true;
    hitZombie(z, false, q.clone().setY(1.2), new THREE.Vector3(0,1,0), 150, 'knife'); if (!z.dead && !z.panzer) { z.stagger = 1.5; q.x += f.x*1.5; q.z += f.z*1.5; } }
  if (hit) { noise(.35,'lowpass',900,80,.45); S.bshake = Math.max(S.bshake, .3); const s = addSprite(c, 0xff8a20, true, 1); boomFx(.25, k => { s.scale.setScalar(.4+k*2.5); s.material.opacity = 1-k; }, () => scene.remove(s)); } }
function redCount() { return Math.round(8 + Math.max(0, Math.min(W.n, 20) - 10)*.8); }
function markRed(z) { const R = L47.red; if (!R || R.bad || R.toMark <= 0 || R.n !== W.n) return; if (Math.random() > .45 && W.toSpawn > R.toMark) return;
  R.toMark--; z.red = true; z.g.traverse(o => { if (o.isMesh && o.material && o.material.color) { o.material = o.material.clone(); o.material.color.lerp(new THREE.Color(0xaa1010), .6); if (o.material.emissive) o.material.emissive.setHex(0x550000); } }); }
function redKill(z) { const R = L47.red; if (!R || R.n !== W.n || R.bad || L47.mkReady) return;
  if (!z.red) { R.bad = true; msg('RED SHIFT INVALIDATED - SURVIVE THE ROUND', 3); noise(.6,'lowpass',400,60,.4); return; }
  if (--R.left <= 0) { L47.mkReady = true; L47.red = null; msg('THE WORKBENCH GLOWS', 4); pfx('#ff3020'); tone(300,900,.6,'sawtooth',.15); } }
function quest47(dt) {
  if (bearsDone() && !L47.found && (L47.cue -= dt) <= 0) { L47.cue = 2.5; const d = Math.hypot(P.pos.x+34, P.pos.z-8); if (d < 12) { const v = .3*(1-d/12)+.05; noise(.6,'bandpass',600,1800,v); setTimeout(() => tone(900,700,.12,'square',v), 650); } }
  if (L47.found && (L47.tick -= dt) <= 0) { L47.tick = 1.5; const here = zoneAt(P.pos.x, P.pos.z), q = PARTS47.find(q => !q.got && zoneAt(q.mesh.position.x, q.mesh.position.z) === here);
    if (q) tone(3200,3000,.03,'square',.25*(1 - Math.min(1, P.pos.distanceTo(q.mesh.position)/25)) + .03); }
  if (PAP.state === 'working' && PAP.key === 't47') shelf47.forEach((m,i) => { if (PAP.t > .6+i*.6 && !m.material.emissive.getHex()) { m.material.emissive.setHex(0xffaa33); noise(.2,'lowpass',300,60,.4); } });
  if (L47.built && !L47.filled && R47()) { L47.filled = true; msg('CHAMBERS FILLED. THE FOUNTAIN UPSTAIRS IS CALLING. OPEN THE 4 VALVES WITH THE 47.', 6); }

  // panzer behaviour
  for (const z of Z) { if (!z.panzer || z.dead) continue; const d = Math.hypot(P.pos.x-z.g.position.x, P.pos.z-z.g.position.z);
    if (z.berserk > 0) { z.berserk -= dt; z.speed = 5.4; } else { z.speed = 3.1;
      z.clawCd -= dt; if (!G47.z && z.clawCd <= 0 && d > 3 && d < 12 && blastLos(z.g.position.x, z.g.position.z, P.pos.x, P.pos.z)) startGrab(z);
      if (!G47.z && (z.flameCd -= dt) <= 0 && d < 6 && blastLos(z.g.position.x, z.g.position.z, P.pos.x, P.pos.z)) { z.flameCd = 7.5; z.burn = 2.5; noise(2.5,'bandpass',300,900,.3); msg('FLAMETHROWER', 1); } }
    if (z.burn > 0) { z.burn -= dt; if (d < 6.5) { S.fl = (S.fl || 0) + 12*dt; if (S.fl >= 6) { damage(6); S.fl = 0; } } } }
  updateGrab(dt);
  // recurring boss after the test
  if (L47.passed && W.n !== L47.lastN) { L47.lastN = W.n; if (W.n % 4 === 0 && !Z.some(z => z.panzer && !z.dead)) spawnPanzer(); }
  // calibration trial
  if (L47.cal > 0) { if (Math.hypot(P.pos.x+34, P.pos.z-8) > 3.05) { L47.cal = 20; msg('LEFT THE WORKBENCH - RECALIBRATING', 1.5); }
    else { const t = Math.ceil(L47.cal); L47.cal -= dt; if (Math.ceil(L47.cal) !== t) msg('CALIBRATING ' + Math.ceil(L47.cal), 1); W.spawnCd = Math.min(W.spawnCd, .3); }
    if (L47.cal <= 0) { L47.cal = 0; L47.build = 3; [1047,880,988,784,880,659].forEach((h,i) => setTimeout(() => tone(h,h,.35,'sine',.12), i*260)); } } }

cutW(_m47);
/* ---------- Flamethrower: infinite fuel, heat builds while firing; at 100% it overheats for 3 s ---------- */
function flameTick() { if (FL.over > 0 || S.cd > 0 || S.down > 0 || PAP.busy || ACT.t > 0) return; S.cd = cur.dly; FL.heat = Math.min(1, FL.heat + FL.build); FL.firing = .15;
  const f = new THREE.Vector3(); camera.getWorldDirection(f); const o = muzzle.getWorldPosition(new THREE.Vector3());
  for (const z of Z) { if (z.dead) continue; const q = z.g.position, dx = q.x-P.pos.x, dz = q.z-P.pos.z, d = Math.hypot(dx,dz);
    if (d > FL.range || Math.abs(q.y - P.pos.y) > 2.5 || (dx*f.x + dz*f.z)/(d||1) < Math.cos(FL.cone) || !blastLos(P.pos.x, P.pos.z, q.x, q.z)) continue;
    hitZombie(z, false, q.clone().setY(1.2), new THREE.Vector3(0,1,0), cur.dmg, 'flame'); if (!z.dead) z.stagger = .25; }
  if (Math.random() < (OPT.perf ? .25 : .6)) { const sp = addSprite(o, Math.random() < .5 ? 0xff7a10 : 0xffb030, true, .9), v = f.clone().multiplyScalar(11).add(new THREE.Vector3((Math.random()-.5)*1.5, Math.random()*.8, (Math.random()-.5)*1.5));
    boomFx(.5, k => { sp.position.copy(o).addScaledVector(v, k*.5); sp.scale.setScalar(.2 + k*1.4); sp.material.opacity = .9*(1-k); }, () => scene.remove(sp)); }
  if (Math.random() < .3) noise(.12,'bandpass',300,700,.1);
  if (FL.heat >= 1) { FL.over = FL.lock; msg('OVERHEATED', 1.5); noise(.8,'highpass',3000,800,.25); } }
function updateFlame(dt) { if (FL.over > 0) { FL.over -= dt; if (FL.over <= 0) FL.heat = 0; } else if ((FL.firing = (FL.firing || 0) - dt) <= 0) FL.heat = Math.max(0, FL.heat - FL.cool*dt);
  if (cur.flame) { S.ammo = FL.over > 0 ? 0 : Math.round((1-FL.heat)*100); S.reserve = 0; $('rs').textContent = FL.over > 0 ? 'COOLING' : 'HEAT ' + Math.round(FL.heat*100) + '%'; } }
const _mFt = markW();   // fountain, its wall buys and Stamin-Up are Load 47 only (removed on Nacht/Bunker)
/* ---------- Loft fountain, loft wall buys + STAMIN-UP, and the MK-II quest "Pressure": open 4 valves with 47 blasts, charge the fountain, take the melee head ---------- */
const LOFT = 0, FT = {x:-18, z:-1};   // centre yard, ground level
const stone = new THREE.MeshStandardMaterial({color:0x6a6a64, roughness:.9}), waterM = new THREE.MeshStandardMaterial({color:0x2a6a9a, emissive:0x103a6a, emissiveIntensity:.6, roughness:.1, metalness:.3, transparent:true, opacity:.85});
const fBase = new THREE.Mesh(new THREE.CylinderGeometry(2.3,2.5,.55,24), stone), fWater = new THREE.Mesh(new THREE.CylinderGeometry(2,2,.1,24), waterM), fPillar = new THREE.Mesh(new THREE.CylinderGeometry(.22,.3,1.5,10), stone), fBowl = new THREE.Mesh(new THREE.CylinderGeometry(.9,.45,.3,16), stone);
fBase.position.set(FT.x, LOFT+.27, FT.z); fWater.position.set(FT.x, LOFT+.56, FT.z); fPillar.position.set(FT.x, LOFT+1.1, FT.z); fBowl.position.set(FT.x, LOFT+1.9, FT.z);
[fBase, fWater, fPillar, fBowl].forEach(m => { m.castShadow = m.receiveShadow = true; scene.add(m); });
const jetM = new THREE.MeshBasicMaterial({color:0x9ad0ff, transparent:true, opacity:.55}), jet = new THREE.Mesh(new THREE.CylinderGeometry(.05,.16,1,8), jetM); jet.position.set(FT.x, LOFT+2.3, FT.z); scene.add(jet);
const fLight = new THREE.PointLight(0x4aa0ff, 1.2, 9, 1.5); fLight.position.set(FT.x, LOFT+1.5, FT.z); scene.add(fLight);
colliders.push({x0:FT.x-2.4, x1:FT.x+2.4, z0:FT.z-2.4, z1:FT.z+2.4, h:.6, y0:0, stand:false});
const VALVES = [{x:-38,z:-5,n:'POWER ROOM'}, {x:33,z:11,n:'ARMORY'}, {x:19,z:-30,n:'COURTYARD'}, {x:-6,z:22,n:'START ROOM'}].map(v => { const g = new THREE.Group(), red = new THREE.MeshStandardMaterial({color:0xaa1010, emissive:0xff2010, emissiveIntensity:1.2});
  const post = new THREE.Mesh(new THREE.CylinderGeometry(.14,.18,1.2,10), darkM); post.position.y = .6; g.add(post);
  const wheel = new THREE.Mesh(new THREE.TorusGeometry(.3,.05,8,16), red); wheel.position.y = 1.3; wheel.rotation.x = Math.PI/2; g.add(wheel); const bulb = new THREE.PointLight(0xff3010, .8, 4, 2); bulb.position.y = 1.5; g.add(bulb);
  g.position.set(v.x, 0, v.z); g.visible = false; scene.add(g); return Object.assign(v, {g, wheel, red, bulb, open:false}); });
const headM = new THREE.Group(); { const plate = new THREE.Mesh(new THREE.BoxGeometry(.5,.08,.4), new THREE.MeshStandardMaterial({color:0x9aa0a6, metalness:.9, roughness:.3, emissive:0xffaa30, emissiveIntensity:.5})), pis = new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,.4,10), new THREE.MeshStandardMaterial({color:0x444, metalness:.9}));
  pis.rotation.z = Math.PI/2; pis.position.y = .2; headM.add(plate, pis); } headM.position.set(FT.x, LOFT+3, FT.z); headM.visible = false; scene.add(headM);
Object.assign(L47, {vOpen:0, vT:0, chg:0, headUp:false, headTaken:false});
const fountainStage = () => !L47.filled || L47.mkReady ? 0 : L47.vOpen < 4 ? 1 : !L47.headUp ? 2 : 3;
function resetFountain() { Object.assign(L47, {vOpen:0, vT:0, chg:0, headUp:false, headTaken:false}); VALVES.forEach(v => { v.open = false; v.g.visible = false; }); headM.visible = false; FT.usedRound = -1; }
function valveHit(p) { if (fountainStage() !== 1) return;
  for (const v of VALVES) if (!v.open && Math.hypot(p.x-v.x, p.z-v.z) < 3.2 && p.y < 2.5) { v.open = true; v.red.emissive.setHex(0x20ff60); v.red.color.setHex(0x10aa40); v.bulb.color.setHex(0x30ff70); L47.vOpen++; if (L47.vOpen === 1) L47.vT = 90;
    noise(1.2,'bandpass',500,2200,.35); tone(200,500,.4,'sawtooth',.15); msg('VALVE OPENED (' + L47.vOpen + '/4) - ' + v.n + (L47.vOpen < 4 ? ' - ' + Math.ceil(L47.vT) + 's LEFT' : ''), 2.5);
    if (L47.vOpen === 4) { L47.vT = 0; msg('ALL VALVES OPEN. GO TO THE FOUNTAIN AND HOLD USE TO CHARGE IT', 5); } } }
function updateFountain(dt) { const st = fountainStage(), t = S.time;
  VALVES.forEach(v => { v.g.visible = st === 1 || (st === 2 && v.open); v.wheel.rotation.z = v.open ? t*3 : 0; v.bulb.intensity = v.open ? .8 : .5 + .4*Math.sin(t*5); });
  const lvl = st === 3 ? 1 : st === 2 ? .3 + .7*(L47.chg/10) : st === 1 ? .15 : .5; jet.scale.set(1, 1 + 2.5*lvl + Math.sin(t*9)*.2*lvl, 1); jet.position.y = LOFT + 2.1 + jet.scale.y*.5; jetM.opacity = .35 + .4*lvl;
  const col = st === 1 ? 0xff3a20 : st >= 2 ? 0xffc040 : 0x4aa0ff; fLight.color.setHex(col); fLight.intensity = .8 + 1.4*lvl + Math.sin(t*6)*.2*(st>0); waterM.emissive.setHex(st === 1 ? 0x6a1008 : st >= 2 ? 0x8a5a10 : 0x103a6a); jetM.color.setHex(st >= 2 ? 0xffd070 : 0x9ad0ff);
  if (st === 1 && L47.vOpen > 0) { L47.vT -= dt; if (L47.vT <= 0) { L47.vOpen = 0; VALVES.forEach(v => { v.open = false; v.red.emissive.setHex(0xff2010); v.red.color.setHex(0xaa1010); v.bulb.color.setHex(0xff3010); }); msg('PRESSURE LOST - THE VALVES CLOSED AGAIN', 4); noise(.8,'lowpass',600,80,.3); } }
  if (st === 2) { const near = Math.hypot(P.pos.x-FT.x, P.pos.z-FT.z) < 4 && Math.abs(P.pos.y-LOFT) < 2.5;
    if (near && held('use') && S.down <= 0) { L47.chg += dt; S.shake = Math.max(S.shake, .15); if ((L47.chg|0) !== (L47.lastC|0)) { L47.lastC = L47.chg; msg('CHARGING PRESSURE ' + Math.min(10, Math.floor(L47.chg)) + '/10', 1.2); noise(.3,'bandpass',300,900,.2); } }
    else L47.chg = Math.max(0, L47.chg - dt*.5);
    if (L47.chg >= 10) { L47.headUp = true; headM.visible = true; S.bshake = 1; noise(2,'lowpass',500,50,.6); tone(100,500,1.5,'sawtooth',.25); banner('PRESSURE CRITICAL'); msg('THE FOUNTAIN ERUPTED - TAKE THE MELEE HEAD', 5); } }
  if (st === 3) { headM.position.y = LOFT + 3 + Math.sin(t*2)*.15; headM.rotation.y = t*1.5; } }
// fountain use: normal drink (500 pts, once per round) and the quest pickup
Use.push({x:FT.x, y:LOFT, z:FT.z, r:3.4, label:() => { const st = fountainStage();
  return st === 3 ? '[E] TAKE THE MELEE HEAD' : st === 2 ? 'HOLD ' + keyName(KB.use) + ' TO CHARGE THE PRESSURE (' + Math.min(10, Math.floor(L47.chg)) + '/10)' : st === 1 ? 'THE FOUNTAIN IS DRY. THE VALVES ARE CLOSED (' + L47.vOpen + '/4)' : FT.usedRound === W.n ? 'FOUNTAIN OF LIFE (EMPTY - NEXT ROUND)' : '[E] DRINK FROM THE FOUNTAIN - 500 PTS'; },
  act() { const st = fountainStage(); if (st === 3) { L47.headUp = false; L47.mkReady = true; headM.visible = false; banner('MELEE HEAD ACQUIRED'); msg('TAKE IT TO THE WORKBENCH', 4); tone(400,900,.5,'triangle',.2); return; }
    if (st === 1 || st === 2 || FT.usedRound === W.n) return; if (S.points < 500) return deny();
    S.points -= 500; FT.usedRound = W.n; S.hp = CFG.maxHp; S.nades = GR.max; const sl = S.slots[S.slot]; if (sl && def(sl).res) { S.reserve = Math.min(def(sl).res, S.reserve + Math.ceil(def(sl).res*.5)); sl.res = S.reserve; }
    noise(1,'bandpass',800,3000,.2); tone(500,800,.4,'sine',.15); pfx('#4aa0ff'); msg('FOUNTAIN OF LIFE: HEALTH, GRENADES AND AMMO RESTORED', 3); } });
// loft wall buys + the new perk
wallBuy('lmg', 2250, -29.74, 4, Math.PI/2, -27.5, 4); wallBuy('sniper', 2750, -27, 17.74, Math.PI, -27, 15.5);
{ perkWall('stamin', -8, -11.5, 1, 0);
  Use.push({x:-8, z:-11.5, r:2.4, label:() => S.perks.stamin ? 'STAMIN-UP (OWNED)' : !S.power ? 'STAMIN-UP (NEEDS POWER)' : '[E] BUY STAMIN-UP - ' + PERKS.stamin[1] + ' PTS', act() { buyPerk('stamin', 'FASTER MOVEMENT, 2.5x SPRINT TIME'); } }); }
cutW(_mFt);
/* ---------- Health ---------- */
function damage(n) { if (S.mode!=='playing' || S.down>0) return; S.hp = Math.max(0, S.hp-n); S.lastHit = S.time;
  $('hurt').style.opacity = 1; setTimeout(()=>$('hurt').style.opacity = 0, 60);
  if (S.hp <= 0) { if (S.perks.revive) startDown(); else die(); } }
function die() { S.mode = 'dead'; document.exitPointerLock(); showPanel('dead'); }

/* ---------- HUD ---------- */
let msgT = 0; function msg(t, d=1.2) { $('msg').textContent = t; msgT = d; }
const czHud = {pts:-1, round:0, warn:null, wn:''};
function hud() {
  if (S.points !== czHud.pts) { const d = S.points - czHud.pts; czHud.pts = S.points; $('pts').textContent = S.points;
    if (false) { const g = document.createElement('span'); g.className = 'gain'; g.textContent = '+' + d; $('pts').parentNode.appendChild(g); setTimeout(() => g.remove(), 900); } }
  const rn = W.n || 1; if (rn !== czHud.round) { const w = $('wv'); w.textContent = rn <= 5 ? '|'.repeat(rn) : rn; w.classList.toggle('tally', rn <= 5);
    if (czHud.round) { w.classList.remove('flash'); void w.offsetWidth; w.classList.add('flash'); } czHud.round = rn; }
  const cw = $('czwarn'), low = S.ammo <= Math.max(1, Math.floor(cur.mag*.25)), st = cur.flame || S.reload > 0 || S.down > 0 ? '' : S.ammo === 0 ? (S.reserve > 0 ? 'PRESS R TO RELOAD' : 'NO AMMO') : low ? 'LOW AMMO' : '';
  if (st !== czHud.warn) { czHud.warn = st; cw.textContent = st; cw.className = st ? 'on ' + (S.ammo === 0 ? 'empty' : 'low') : ''; }
  $('czlow').style.opacity = S.down > 0 ? 1 : Math.max(0, 1 - S.hp/(CFG.maxHp*.5)).toFixed(2);
  if ($('wn').textContent !== czHud.wn) { czHud.wn = $('wn').textContent; const e = $('wn'); e.classList.remove('sw'); void e.offsetWidth; e.classList.add('sw'); }
  $('zl').textContent = W.state==='break' ? 'NEXT ROUND IN ' + Math.max(0,Math.ceil(W.timer)) : 'ZOMBIES ' + (W.toSpawn + Z.filter(z => !z.dead).length); $('am').textContent = S.ammo; $('rs').textContent = S.reserve;
  $('hpn').textContent = Math.ceil(S.hp); $('hpf').style.width = S.hp/CFG.maxHp*100 + '%';
  $('am').style.color = S.ammo<=Math.max(2,cur.mag*.25) ? '#e0452d' : '';
  $('cross').style.setProperty('--g', (5 + (P.speed>1?7:0) + S.recoil*2) + 'px'); $('cross').style.opacity = (P.sb||0) > .5 || (P.ads||0) > .5 ? 0 : 1;
  if (S.reload>0) $('rel').firstElementChild.style.width = (1-S.reload/S.rldT)*100 + '%';
}

/* ---------- Zombie audio (generated) ---------- */
function zsfx(type, p) {
  try { AC = AC || new (window.AudioContext||window.webkitAudioContext)();
    let vol = 1, pan = 0;
    if (p) { const dx = p.x-P.pos.x, dz = p.z-P.pos.z, d = Math.hypot(dx,dz); vol = Math.max(0, 1-d/35);
      pan = Math.max(-1, Math.min(1, (dx*Math.cos(P.yaw) - dz*Math.sin(P.yaw))/Math.max(d,1))); }
    if (vol < .03) return;
    const T = {hit:[170,60,.14,.3,'sawtooth',700], die:[150,30,1,.45,'sawtooth',450], groan:[95,55,.9,.16,'sawtooth',500], hurt:[110,40,.22,.5,'sine',400], wood:[95,45,.14,.4,'square',900]}[type];
    const t = AC.currentTime, o = AC.createOscillator(), f = AC.createBiquadFilter(), g = AC.createGain(), end = t+T[2];
    o.type = T[4]; o.frequency.setValueAtTime(T[0], t); o.frequency.exponentialRampToValueAtTime(T[1], end);
    f.type = 'lowpass'; f.frequency.value = T[5]; g.gain.setValueAtTime(T[3]*vol, t); g.gain.exponentialRampToValueAtTime(.001, end);
    if (type==='groan' || type==='die') { const l = AC.createOscillator(), lg = AC.createGain(); l.frequency.value = 7; lg.gain.value = 12; l.connect(lg); lg.connect(o.frequency); l.start(t); l.stop(end+.05); }
    o.connect(f); f.connect(g);
    if (AC.createStereoPanner) { const pn = AC.createStereoPanner(); pn.pan.value = pan; g.connect(pn); pn.connect(AC.destination); } else g.connect(AC.destination);
    o.start(t); o.stop(end+.05);
  } catch(e){}
}

/* ---------- Navigation grid + flow field (BFS from the player) ---------- */
const GN = 108, GO = 54, N = GN*GN, blocked = new Uint8Array(N*2), dist = new Int32Array(N*2), bq = new Int32Array(N*2);
const cell = (x, z) => Math.max(0,Math.min(GN-1,Math.floor(z+GO)))*GN + Math.max(0,Math.min(GN-1,Math.floor(x+GO)));
function buildNav() { blocked.fill(0); for (const c of colliders) { if (c.nav === false) continue; for (let iz = Math.max(0,Math.floor(c.z0-1+GO)); iz <= Math.min(GN-1,Math.floor(c.z1+1+GO)); iz++)
  for (let ix = Math.max(0,Math.floor(c.x0-1+GO)); ix <= Math.min(GN-1,Math.floor(c.x1+1+GO)); ix++) {
    const cx = ix-GO+.5, cz = iz-GO+.5, dx = Math.max(c.x0-cx, 0, cx-c.x1), dz = Math.max(c.z0-cz, 0, cz-c.z1);
    if (dx*dx + dz*dz >= .36) continue; if (!(c.y0 > 2)) blocked[iz*GN+ix] = 1; if (c.h > 4.95) blocked[N+iz*GN+ix] = 1; } } }
buildNav();
const upper = (x, z, y) => y > 3.65 && isUp(x, z);
const node = (x, z, y) => cell(x, z) + (upper(x, z, y) ? N : 0);
const nodeH = i => floorH(i%GN-GO+.5, Math.floor((i%N)/GN)-GO+.5, i >= N ? 4.3 : 0);
function link(a, cx, cz) { const h = nodeH(a), x = cx-GO+.5, z = cz-GO+.5, t = floorH(x, z, h); if (Math.abs(t-h) > .65) return -1; const n = node(x, z, t); return blocked[n] ? -1 : n; }
function buildFlow() {
  dist.fill(-1); let h = 0, t = 0; const s = node(P.pos.x, P.pos.z, P.pos.y); dist[s] = 0; bq[t++] = s;
  while (h < t) { const c = bq[h++], cx = c % GN, cz = Math.floor((c%N)/GN), d = dist[c]+1;
    for (let k=0;k<4;k++) { const nx = cx+DX[k], nz = cz+DZ[k]; if (nx<0||nz<0||nx>=GN||nz>=GN) continue; const n = link(c, nx, nz); if (n >= 0 && dist[n] < 0) { dist[n] = d; bq[t++] = n; } } }
}
const DX = [1,-1,0,0,1,1,-1,-1], DZ = [0,0,1,-1,1,-1,1,-1], tgt = [0,0];
function steer(p) { // next waypoint = centre of the neighbouring cell with the lowest distance to the player
  const cx = Math.max(0,Math.min(GN-1,Math.floor(p.x+GO))), cz = Math.max(0,Math.min(GN-1,Math.floor(p.z+GO))), i = node(p.x, p.z, p.y);
  let best = dist[i] < 0 ? 1e9 : dist[i], bx = -1, bz = -1;
  for (let k=0;k<8;k++) { const nx = cx+DX[k], nz = cz+DZ[k]; if (nx<0||nz<0||nx>=GN||nz>=GN) continue; const ni = link(i, nx, nz);
    if (ni < 0 || dist[ni]<0) continue; if (k>3 && (link(i, nx, cz) < 0 || link(i, cx, nz) < 0)) continue;
    if (dist[ni] < best) { best = dist[ni]; bx = nx; bz = nz; } }
  if (bx < 0) { if (dist[i] < 0) return null; tgt[0] = P.pos.x; tgt[1] = P.pos.z; return tgt; }
  tgt[0] = bx-GO+.5; tgt[1] = bz-GO+.5; return tgt;
}
function los(ax, az, bx, bz, ay = 0, by = 0) { const n = Math.ceil(Math.hypot(bx-ax, bz-az)/.4);
  let ph = floorH(ax, az, ay); for (let i=1;i<=n;i++) { const x = ax+(bx-ax)*i/n, z = az+(bz-az)*i/n, h = floorH(x, z, ph); if (Math.abs(h-ph) > .65 || (i<n && blocked[node(x, z, h)])) return false; ph = h; } return Math.abs(ph - by) < .8; }
function pushOut(p, R) { for (const c of colliders) {
  if (c.y0 > p.y+1.75 || ((c.deck || p.y > 2) && c.h - p.y <= .65)) continue;
  const cx = Math.max(c.x0, Math.min(p.x, c.x1)), cz = Math.max(c.z0, Math.min(p.z, c.z1)), dx = p.x-cx, dz = p.z-cz, d2 = dx*dx+dz*dz;
  if (d2 >= R*R) continue;
  if (d2 > 1e-8) { const d = Math.sqrt(d2), k = (R-d)/d; p.x += dx*k; p.z += dz*k; }
  else { const l = p.x-c.x0, r = c.x1-p.x, t = p.z-c.z0, b = c.z1-p.z, m = Math.min(l,r,t,b);
    if (m===l) p.x = c.x0-R; else if (m===r) p.x = c.x1+R; else if (m===t) p.z = c.z0-R; else p.z = c.z1+R; } } }

/* ---------- Zombies ---------- */
const Z = [], DMG = 34, ATK = 1.4, bloodMat = new THREE.MeshBasicMaterial({color:0x8a0f0f});
const W = {n:0, toSpawn:0, timer:3, spawnCd:0, state:'break'};
const zG = {torso:new THREE.BoxGeometry(.5,.7,.28), head:new THREE.BoxGeometry(.28,.3,.28), arm:new THREE.BoxGeometry(.14,.62,.14).translate(0,-.31,0), leg:new THREE.BoxGeometry(.19,.78,.19).translate(0,-.39,0), eye:new THREE.BoxGeometry(.05,.04,.02), jaw:new THREE.BoxGeometry(.2,.06,.14), neck:new THREE.CylinderGeometry(.07,.08,.14,8), tatter:new THREE.BoxGeometry(.1,.22,.02).translate(0,-.11,0), rib:new THREE.BoxGeometry(.2,.022,.03), stain:new THREE.BoxGeometry(.16,.18,.01), boot:new THREE.BoxGeometry(.2,.12,.3), belt:new THREE.BoxGeometry(.52,.06,.3), hair:new THREE.BoxGeometry(.3,.06,.3), ear:new THREE.BoxGeometry(.03,.08,.06), sleeve:new THREE.BoxGeometry(.17,.24,.17).translate(0,-.12,0), palm:new THREE.BoxGeometry(.12,.12,.06).translate(0,-.06,0), finger:new THREE.BoxGeometry(.024,.09,.026).translate(0,-.045,0)};
const ribM = new THREE.MeshStandardMaterial({color:0xcfc6a8, roughness:.9}), gore = new THREE.MeshStandardMaterial({color:0x4a0a06, roughness:.6}), mouthM = new THREE.MeshStandardMaterial({color:0x140505, roughness:1}), bootM = new THREE.MeshStandardMaterial({color:0x1d1712, roughness:.9});
const eyeM = new THREE.MeshBasicMaterial({color:0xff3a1a});
function mkZombie() { // varied rotting civilians/workers: skin tone, shirt, pants, torn sleeves, tatters, exposed ribs, open jaw, blood, boots
  const lit = (h,s,l) => new THREE.MeshStandardMaterial({color:new THREE.Color().setHSL(h,s,l), roughness:1}), R = Math.random;
  const sk = lit(.16+R()*.12, .18+R()*.15, .24+R()*.14), cl = lit(R(), .2+R()*.25, .08+R()*.14), pn = lit(.58+R()*.1, .15+R()*.2, .06+R()*.08);
  const root = new THREE.Group(), body = new THREE.Group(), head = new THREE.Group(); body.position.y = .78; root.add(body);
  const mk = (g, m, x, y, z, par) => { const o = new THREE.Mesh(g, m); o.position.set(x,y,z); par.add(o); return o; };
  mk(zG.torso, cl, 0,.35,0, body).castShadow = true; mk(zG.belt, bootM, 0,.03,0, body);
  for (let i=0;i<3;i++) if (R() < .7) mk(zG.tatter, cl, -.18+i*.18+(R()-.5)*.05, .02, .145, body).rotation.z = (R()-.5)*.5;                // ragged shirt hem
  if (R() < .5) { mk(zG.stain, gore, -.1+R()*.2, .25+R()*.25, .145, body); }                                                                 // blood stain
  if (R() < .45) { const sx = R() < .5 ? -.11 : .11; mk(zG.stain, mouthM, sx, .42, .143, body); for (let i=0;i<3;i++) mk(zG.rib, ribM, sx, .36+i*.05, .155, body); }   // torn open, ribs showing
  mk(zG.neck, sk, 0,.76,0, body);
  head.position.set(0,.82,0); body.add(head); head.rotation.z = (R()-.5)*.35; mk(zG.head, sk, 0,.12,0, head).userData.head = true;
  mk(zG.eye, eyeM, -.07,.15,.15, head); mk(zG.eye, eyeM, .07,.15,.15, head); mk(zG.stain, mouthM, 0,.04,.142, head).scale.set(.9,.35,1);
  const jaw = mk(zG.jaw, sk, 0,-.02,.04, head); jaw.rotation.x = .25 + R()*.35; jaw.userData.head = true;                                        // hanging jaw
  for (const s of [-1,1]) mk(zG.ear, sk, s*.15,.14,0, head);
  const arms = [-1,1].map(s => { const a = new THREE.Group(); a.position.set(s*.34,.65,0); body.add(a); mk(zG.arm, sk, 0,0,0, a); if (R() < .7) mk(zG.sleeve, cl, 0,0,0, a);   // torn sleeves
    const hand = new THREE.Group(); hand.position.set(0,-.62,0); a.add(hand); mk(zG.palm, sk, 0,0,0, hand);                                    // hand: palm, 4 curled fingers, thumb
    for (let i=0;i<4;i++) mk(zG.finger, sk, -.042+i*.028,-.115,.012, hand).rotation.x = -.35 - Math.random()*.4;
    const th = mk(zG.finger, sk, -s*.07,-.04,.02, hand); th.rotation.z = s*.6; th.rotation.x = -.3; return a; });
  const legs = [-1,1].map(s => { const l = new THREE.Group(); l.position.set(s*.12,.78,0); root.add(l); mk(zG.leg, pn, 0,0,0, l); mk(zG.boot, bootM, 0,-.74,.04, l); return l; });
  return {g:root, body, head, arms, legs, mats:[sk,cl,pn]};
}
/* ---------- Player body (seen when looking down, casts a shadow) ---------- */
const PB = (() => { const g = new THREE.Group(), jk = new THREE.MeshStandardMaterial({color:0x2e3328, roughness:.95}), pt = new THREE.MeshStandardMaterial({color:0x3b3a30, roughness:.95});
  const mk = (w,h,d,x,y,z,m,par) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w,h,d), m); o.position.set(x,y,z); o.castShadow = true; (par||g).add(o); return o; };
  mk(.48,.62,.26,0,1.12,.12,jk); mk(.5,.08,.28,0,.82,.12,bootM); mk(.18,.14,.1,.12,.95,-.04,pt);                                                   // torso, belt, pouch
  const legs = [-1,1].map(s => { const l = new THREE.Group(); l.position.set(s*.12,.8,.1); g.add(l); mk(.18,.7,.2,0,-.36,0,pt,l); mk(.2,.12,.32,0,-.75,-.04,bootM,l); return l; });
  scene.add(g); return {g, legs, ph:0}; })();
function updateBody(dt) { const g = PB.g, sp = Math.hypot(P.vel.x, P.vel.z); g.visible = S.mode !== 'menu';
  g.position.set(P.pos.x, P.pos.y - (S.down > 0 ? .7 : 0), P.pos.z); g.rotation.y = P.yaw; PB.ph += Math.min(sp, 9)*dt*1.6;
  const a = sp > .3 && P.ground ? Math.sin(PB.ph)*.6 : 0; PB.legs[0].rotation.x = a; PB.legs[1].rotation.x = -a; }
function spawnPoint(p) { const A = GATES.filter(q => activeZones.has(q.zone)), g = A[(Math.random()*A.length)|0], o = 3+Math.random()*4, s = (Math.random()-.5)*3; // outside the walls, near a gate
  p.y = 0; p.x = g.x + g.ox*o - g.oz*s; p.z = g.z + g.oz*o + g.ox*s; }
/* ---------- Difficulty progression: everything below scales smoothly with the round number ---------- */
const clamp01 = x => Math.max(0, Math.min(1, x));
function zHealth(n) { return Math.round(n <= 9 ? 100 + (n-1)*40 : 420*Math.pow(1.065, n-9)); }   // +40/round to round 9, then +6.5% per round
function applyDifficulty(z) { const n = W.n, pRun = clamp01((n-2)/6), pSprint = clamp01((n-7)/14)*.7;
  z.gait = Math.random() < pSprint ? 2 : Math.random() < pRun ? 1 : 0; z.run = z.gait/2;          // 0 walk, 1 run (jog), 2 sprint
  const base = [Math.min(1.9, 1+.07*n), Math.min(3.6, 2.4+.08*n), Math.min(5.4, 3.5+.1*n)][z.gait];   // all below the player's 8.5 sprint
  const a = clamp01((n-1)/24);                                                                   // aggression 0..1, reaches 1 around round 25
  Object.assign(z, {hp:Math.round(zHealth(n)*(.95+Math.random()*.1)), speed:base*(.92+Math.random()*.16), dmg:Math.round(20+14*a), atkCd:1.2-.45*a, windup:.5-.15*a,
    sight:18+22*a, turn:7+6*a, tearMul:1-.45*a, stagSlow:.25+.45*a, catchUp:.35*a}); }
const RISE = 1.2;
function spawnZ() {
  const z = mkZombie(); applyDifficulty(z);
  spawnPoint(z.g.position); z.g.scale.setScalar(.93+Math.random()*.12);
  Object.assign(z, {ph:Math.random()*6, limp:Math.min(1, .5+Math.random()*.5 + z.run*.35), dead:false, deadT:0, stagger:0, tear:.8, flash:0, swing:0, atkT:0, hitDone:true, stuck:0, lost:0, chk:0, lx:z.g.position.x, lz:z.g.position.z, groan:2+Math.random()*6});
  z.g.traverse(o => { if (o.isMesh) o.userData.z = z; }); scene.add(z.g); Z.push(z);
  z.rise = RISE; z.g.position.y = -1.9; markRed(z); z.max = z.hp;
}
const bloodDecalMat = new THREE.MeshBasicMaterial({color:0x6a0a0a, transparent:true, opacity:.8, depthWrite:false, polygonOffset:true, polygonOffsetFactor:-2}), bloodDecalGeo = new THREE.CircleGeometry(1, 12);
function splat(p, r) { const m = new THREE.Mesh(bloodDecalGeo, bloodDecalMat); m.scale.set(r*(.7+Math.random()*.6), r*(.7+Math.random()*.6), 1); m.rotation.x = -Math.PI/2; m.rotation.z = Math.random()*6; m.position.set(p.x + (Math.random()-.5)*.5, floorH(p.x, p.z, p.y) + .06, p.z + (Math.random()-.5)*.5); scene.add(m); decals.push(m); if (decals.length > 80) scene.remove(decals.shift()); }
// Crawler: legs blown off (explosives, heavy leg damage, or spawned that way from round 6). Slow, low to the ground, still deadly up close.
function makeCrawler(z, born) { if (z.crawl || z.panzer) return; z.crawl = true; z.speed *= .42; z.run = 0; z.catchUp = 0; z.body.position.y = .2;
  z.legs.forEach(l => { const wp = l.getWorldPosition(new THREE.Vector3()); l.visible = false; if (born) return;
    const g = l.clone(); g.visible = true; g.position.copy(wp); scene.add(g); const v = new THREE.Vector3((Math.random()-.5)*4, 3+Math.random()*2, (Math.random()-.5)*4), sp = (Math.random()-.5)*14;
    boomFx(1.6, k => { const t = k*1.6; g.position.set(wp.x + v.x*t, Math.max(.1, wp.y + v.y*t - 11*t*t), wp.z + v.z*t); if (g.position.y > .11) g.rotation.x += sp*.016; }, () => scene.remove(g)); });
  if (!born) splat(z.g.position, .5); }
function hitZombie(z, head, pt, n, base, src) {
  if (z.dead) return; if (z.panzer) return hitPanzer(z, head, pt, n, base, src); const D = Math.round((base || cur.dmg)*(S.perks.dt && !base ? 1.5 : 1)); z.hp -= S.insta > 0 ? 1e9 : head ? D*2 : D; z.stagger = .2;
  if (z.hp > 0 && !z.crawl && (src === 'nade' ? Math.random() < .5 : pt && pt.y < z.g.position.y + .55 && (z.legDmg = (z.legDmg||0) + D) > z.max*.5 && Math.random() < .35)) makeCrawler(z); z.flash = .15; award(10); dmgNum(pt, head ? D*2 : D, head); burst(pt, n, bloodMat);
  $('hit').style.opacity = 1; setTimeout(() => $('hit').style.opacity = 0, 120);
  splat(z.g.position, z.hp <= 0 ? .55 : .22); if (z.hp <= 0) { z.dead = true; z.deadT = 0; maybeDrop(z.g.position); bearKill(z.g.position); redKill(z); award(src==='knife' ? 130 : head ? 100 : 60, src==='knife' ? 'KNIFE KILL' : src==='nade' ? 'GRENADE KILL' : head ? 'HEADSHOT KILL' : 'KILL'); S.kills = (S.kills|0) + 1; killSound(head); zsfx('die', z.g.position); burst(pt, n, bloodMat); if (head) msg('HEADSHOT', .6); }
  else zsfx('hit', z.g.position);
}
function updateZ(z, dt) {
  const p = z.g.position;
  if (z.dead && z.fling && z.fling.t > 0) { z.fling.t -= dt; const nx = p.x + z.fling.x*dt, nz = p.z + z.fling.z*dt; if (!blocked[cell(nx, nz)]) { p.x = nx; p.z = nz; } p.y = Math.sin(Math.min(1, (.55 - z.fling.t)/.55)*Math.PI)*1.1; z.g.rotation.z += 9*dt; }
  if (z.dead) { z.deadT += dt; const k = Math.min(1, z.deadT/.6);
    z.g.rotation.x = -1.5*k*k*(3-2*k); z.arms.forEach(a => a.rotation.x = -.4); z.legs.forEach(l => l.rotation.x = 0);
    if (z.deadT > 2) p.y = floorH(p.x, p.z, p.y) - (z.deadT-2)*.8; return z.deadT > 3; }
  if (z.rise > 0) { z.rise -= dt; p.y = -1.9*Math.max(0, z.rise)/RISE; z.arms.forEach(a => a.rotation.x = -2.6); z.flash = Math.max(0, z.flash-dt); return false; } // climbing out of the ground
  const dx = P.pos.x-p.x, dz = P.pos.z-p.z, d = Math.hypot(dx,dz), near = d < ATK && Math.abs(P.pos.y-p.y) < 2;
  let tx = P.pos.x, tz = P.pos.z;
  if (!(d < z.sight && los(p.x,p.z,tx,tz,p.y,P.pos.y))) { const t = steer(p); if (t) { tx = t[0]; tz = t[1]; z.lost = 0; } else z.lost += dt; }
  const ddx = tx-p.x, ddz = tz-p.z, dl = Math.hypot(ddx,ddz) || 1;
  const bar = near ? null : Bars.find(b => b.n > 0 && p.x > b.x0-1.1 && p.x < b.x1+1.1 && p.z > b.z0-1.1 && p.z < b.z1+1.1 && (p.x-b.g.x)*b.g.ox + (p.z-b.g.z)*b.g.oz > 0); // boarded gate in front of us
  const want = near ? Math.atan2(dx,dz) : bar ? Math.atan2(-bar.g.ox, -bar.g.oz) : Math.atan2(ddx,ddz);
  let da = ((want - z.g.rotation.y + Math.PI) % (2*Math.PI) + 2*Math.PI) % (2*Math.PI) - Math.PI; z.g.rotation.y += da*Math.min(1, z.turn*dt);
  const sp = (near || bar) ? 0 : z.speed*(1 + z.catchUp*clamp01((d-12)/20))*(z.stagger > 0 ? z.stagSlow : 1); // far zombies catch up, shots slow them less later
  p.x += ddx/dl*sp*dt; p.z += ddz/dl*sp*dt; pushOut(p, .4);
  // attack
  if (bar && (z.tear -= dt) <= 0) { z.tear = (1.3 + Math.random()*.7)*z.tearMul; z.swing = z.windup; z.hitDone = true; breakBoard(bar); }
  z.atkT -= dt; z.stagger -= dt; z.flash = Math.max(0, z.flash-dt);
  if (near && z.swing <= 0 && z.atkT <= 0) { z.swing = z.windup; z.atkT = z.atkCd; z.hitDone = false; }
  if (z.swing > 0) { z.swing -= dt; if (!z.hitDone && z.swing < z.windup*.5) { z.hitDone = true; if (d < ATK+.4 && Math.abs(P.pos.y-p.y) < 2) { damage(z.dmg); zsfx('hurt'); dirHit(p); } } }
  if ((z.groan -= dt) < 0) { z.groan = 4+Math.random()*7; zsfx('groan', p); }
  // anti-stuck: nudge, then re-spawn at a gate if far from the player
  if ((z.chk += dt) >= 1) { z.chk = 0; const mv = Math.hypot(p.x-z.lx, p.z-z.lz); z.lx = p.x; z.lz = p.z;
    z.stuck = (!near && !bar && Math.max(Math.abs(p.x), Math.abs(p.z)) < 44.3 && mv < z.speed*.3) ? z.stuck+1 : 0;
    if (z.stuck >= 5 || z.lost > 4 || Math.abs(p.x) > 58 || Math.abs(p.z) > 58) {
      if (d > 10 || z.lost > 4) { spawnPoint(p); z.lx = p.x; z.lz = p.z; z.lost = 0; } else { p.x += (Math.random()-.5)*2; p.z += (Math.random()-.5)*2; }
      z.stuck = 0; } }
  // procedural shamble
  z.ph += (sp > .01 ? sp : .3)*dt*3.5; const s = Math.sin(z.ph), sw = z.swing > 0 ? Math.sin((1-z.swing/z.windup)*Math.PI) : 0;
  z.legs[0].rotation.x = s*(.55+.5*z.run); z.legs[1].rotation.x = -s*(.55+.5*z.run)*z.limp;
  z.body.rotation.x = .16 + .3*z.run + Math.sin(z.ph*.5)*.04 + sw*.3 - (z.stagger > 0 ? .35 : 0); z.body.rotation.z = Math.sin(z.ph)*.07;
  z.arms[0].rotation.x = -1.35 + z.run*.8 + Math.sin(z.ph*.8)*.12 + z.run*Math.sin(z.ph)*.6 - sw*.55; z.arms[1].rotation.x = -1.15 + z.run*.8 + Math.sin(z.ph*.8+1.5)*.16 - z.run*Math.sin(z.ph)*.6 - sw*.55;
  z.head.rotation.z = Math.sin(z.ph*.6)*.18; z.head.rotation.x = .1 + Math.sin(z.ph*.9)*.08; p.y = floorH(p.x, p.z, p.y) + Math.abs(s)*(.04 + .05*z.run);
  if (z.crawl) { z.body.rotation.x = 1.38 + Math.sin(z.ph*2)*.05 + sw*.2; z.body.rotation.z = Math.sin(z.ph)*.14; z.head.rotation.x = -1.1;
    z.arms[0].rotation.x = -2.5 + Math.sin(z.ph)*.75 - sw*.4; z.arms[1].rotation.x = -2.5 - Math.sin(z.ph)*.75 - sw*.4; z.arms.forEach(a => a.rotation.z = 0); p.y = floorH(p.x, p.z, p.y); }
  for (const b of Bars) { const out = (p.x-b.g.x)*b.g.ox + (p.z-b.g.z)*b.g.oz, side = (p.x-b.g.x)*b.g.oz - (p.z-b.g.z)*b.g.ox; // hop over the window ledge
    if (b.n <= 0 && Math.abs(out) < .9 && Math.abs(side) < 2.5) p.y += .8*Math.min(1, (.9-Math.abs(out))/.5); }
  z.mats.forEach(m => m.emissive.setRGB(z.flash*4 + z.run*.12, 0, 0));
  return false;
}
let bannerT; function banner(t) { const b = $('banner'); b.textContent = t; b.style.opacity = 1; clearTimeout(bannerT); bannerT = setTimeout(() => b.style.opacity = 0, 2600); }
/* ---------- Blackout: every 8th round, lamps die and come back at random until the round ends ---------- */
const BLACK = {on:false};
function updateBlackout(dt) {
  const want = W.state === 'active' && W.n > 0 && W.n % 8 === 0;
  if (want !== BLACK.on) { BLACK.on = want; hemi.intensity = want ? .08 : .55; moon.intensity = want ? .1 : .7;
    lamps.forEach(o => { o.dim = want ? 0 : 1; o.wait = 2 + Math.random()*6; });
    if (want) { flash.visible = true; banner('BLACKOUT'); msg('[F] FLASHLIGHT', 3); tone(200,30,1.5,'sawtooth',.25); } }
  if (!BLACK.on) return;
  for (const o of lamps) if ((o.wait -= dt) <= 0) { o.dim = o.dim ? 0 : 1; o.wait = o.dim ? 2 + Math.random()*4 : 3 + Math.random()*9; } }
function resetWaves() { Z.forEach(z => { scene.remove(z.g); z.mats.forEach(m => m.dispose()); }); Z.length = 0;
  Object.assign(W, {n:0, toSpawn:0, timer:3, spawnCd:0, state:'break'}); $('banner').style.opacity = 0; S.kills = 0; Bars.forEach(b => setBoards(b, BOARDS)); $('feed').innerHTML = ''; }
let flowT = 0;
function updateWaves(dt) {
  const alive = Z.reduce((a, z) => a + (z.dead ? 0 : 1), 0);
  if (W.state === 'break') { W.timer -= dt; if (W.timer <= 0) { W.n++; resupplyNades(); W.state = 'active'; W.toSpawn = Math.round(6 + 2.5*(W.n-1) + .05*(W.n-1)*(W.n-1)); banner('ROUND ' + W.n);
    const tm = {3:'THEY ARE STARTING TO RUN', 8:'THEY ARE SPRINTING NOW', 15:'THE HORDE IS FRENZIED'}[W.n]; if (tm) setTimeout(() => msg(tm, 3), 1200); } }
  else { W.spawnCd -= dt;
    if (W.toSpawn > 0 && alive < Math.min(24, 6+W.n*3) && W.spawnCd <= 0) { spawnZ(); W.toSpawn--; W.spawnCd = Math.max(.45, 1.7*Math.pow(.93, W.n)); }
    else if (!W.toSpawn && !alive) { W.state = 'break'; W.timer = 7; award(100, 'ROUND BONUS'); banner('ROUND ' + W.n + ' SURVIVED'); } }
  if (!Z.length) return;
  if ((flowT -= dt) <= 0) { flowT = .3; buildFlow(); }
  for (let i = Z.length-1; i >= 0; i--) if (updateZ(Z[i], dt)) { scene.remove(Z[i].g); Z[i].mats.forEach(m => m.dispose()); Z.splice(i,1); }
  for (let i=0;i<Z.length;i++) { const a = Z[i]; if (a.dead) continue; for (let j=i+1;j<Z.length;j++) { const b = Z[j]; if (b.dead) continue; // soft separation
    const dx = b.g.position.x-a.g.position.x, dz = b.g.position.z-a.g.position.z, d = Math.hypot(dx,dz);
    if (d < .7 && d > 1e-4 && Math.abs(a.g.position.y-b.g.position.y) < 1.5) { const k = (.7-d)/2/d; a.g.position.x -= dx*k; a.g.position.z -= dz*k; b.g.position.x += dx*k; b.g.position.z += dz*k; } } }
  for (const z of Z) if (!z.dead) pushOut(z.g.position, .4); // separation must not shove anyone into a wall
  bodyBlock();
}

/* ---------- Player vs zombie body collision ---------- */
const BODY = .8; // minimum centre distance; must stay below ATK so zombies can still hit
function bodyBlock() { let moved = false;
  for (const z of Z) { if (z.dead) continue; const p = z.g.position; if (Math.abs(P.pos.y - p.y) > 1.5) continue; // different height
    let dx = P.pos.x-p.x, dz = P.pos.z-p.z, d = Math.hypot(dx,dz); if (d >= BODY) continue;
    if (d < 1e-4) { dx = Math.sin(P.yaw); dz = Math.cos(P.yaw); d = 1; }
    if (S.perks.freight && P.speed > 6.5 && !(z.ramAt > S.time)) { z.ramAt = S.time + 1; hitZombie(z, false, p.clone().setY(p.y+1.1), new THREE.Vector3(-dx/d, .5, -dz/d), 300, 'ram');
      p.x -= dx/d*1.5; p.z -= dz/d*1.5; pushOut(p, .4); z.stagger = .8; S.bshake = Math.max(S.bshake, .25); continue; }
    const nx = dx/d, nz = dz/d, over = BODY - Math.hypot(P.pos.x-p.x, P.pos.z-p.z);
    P.pos.x += nx*over*.8; P.pos.z += nz*over*.8; resolve(P.pos); moved = true; // player takes most of the push
    const rest = BODY - Math.hypot(P.pos.x-p.x, P.pos.z-p.z);                  // zombie takes the remainder (all of it if the player is against a wall)
    if (rest > 0) { p.x -= nx*rest; p.z -= nz*rest; pushOut(p, .4); } }
  if (moved) { camera.position.x = P.pos.x; camera.position.z = P.pos.z; } }

/* ---------- HUD feedback: point popups, damage numbers, hit direction ---------- */
function award(n, label) { if (S.dpts > 0) n *= 2; S.points += n; return; const f = $('feed'), d = document.createElement('div'); d.className = 'pop';
  d.textContent = '+' + n + (label ? ' ' + label : ''); f.appendChild(d); setTimeout(() => d.remove(), 1200); while (f.children.length > 6) f.firstChild.remove(); }
function dmgNum(pt, v, head) { return; const q = pt.clone().project(camera); if (q.z > 1) return; const d = document.createElement('div'); d.className = 'dmg' + (head ? ' h' : '');
  d.textContent = v; d.style.left = ((q.x*.5+.5)*innerWidth + (Math.random()-.5)*24) + 'px'; d.style.top = ((-q.y*.5+.5)*innerHeight) + 'px';
  $('hud').appendChild(d); setTimeout(() => d.remove(), 700); }
function dirHit(p) { const dx = p.x-P.pos.x, dz = p.z-P.pos.z, f = -dx*Math.sin(P.yaw) - dz*Math.cos(P.yaw), r = dx*Math.cos(P.yaw) - dz*Math.sin(P.yaw);
  const w = document.createElement('div'); w.className = 'dirw'; w.style.transform = 'rotate(' + Math.atan2(r,f)*180/Math.PI + 'deg)'; w.innerHTML = '<div class="dirm"></div>';
  $('dir').appendChild(w); setTimeout(() => w.remove(), 900); }

/* ---------- Barricades: boarded gateways zombies tear down and the player rebuilds ---------- */
const Bars = [], BOARDS = 6; let repCd = 0;
GATES.forEach(g => { const hz = g.oz !== 0, hx = hz ? 2.5 : .4, hd = hz ? .4 : 2.5;
  const b = {g, n:BOARDS, x0:g.x-hx, x1:g.x+hx, z0:g.z-hd, z1:g.z+hd, planks:[]};
  b.col = {x0:b.x0, x1:b.x1, z0:b.z0, z1:b.z1, h:2.4, stand:false, nav:false}; colliders.push(b.col);
  for (let i=0;i<BOARDS;i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(hz?4.8:.12, .24, hz?.12:4.8), wood);
    m.position.set(g.x + (hz?0:(Math.random()-.5)*.15), .9+i*.28, g.z + (hz?(Math.random()-.5)*.15:0)); m.rotation[hz?'z':'x'] = (Math.random()-.5)*.08;
    m.castShadow = true; scene.add(m); b.planks.push(m); }
  // window: wall below and above the opening, wooden ledge and frame
  const part = (off, y, len, h, t, m, solid) => { const q = new THREE.Mesh(new THREE.BoxGeometry(hz?len:t, h, hz?t:len), m); q.position.set(g.x + (hz?off:0), y, g.z + (hz?0:off)); q.castShadow = q.receiveShadow = true; scene.add(q); if (solid) solids.push(q); };
  const wm = mat(NACHT ? 'brick' : ROOM[g.zone] || 'conc', 5, 1);
  part(0, .35, 5, .7, .42, wm, true); part(0, 2.85, 5, .7, .42, wm, true);   // lower and upper wall
  part(0, .75, 5, .1, .65, wood); part(0, 2.45, 5, .1, .5, wood);            // ledge and top frame
  for (const s of [-1,1]) part(s*2.43, 1.6, .14, 1.7, .5, wood);             // side frame
  Bars.push(b); });
function setBoards(b, n) { b.n = n; b.planks.forEach((m, i) => m.visible = i < n);
  const k = colliders.indexOf(b.col); if (n > 0 && k < 0) colliders.push(b.col); else if (n <= 0 && k >= 0) colliders.splice(k, 1); }
function breakBoard(b) { setBoards(b, b.n-1); const m = b.planks[b.n]; burst(m.position, new THREE.Vector3(b.g.ox, .4, b.g.oz)); zsfx('wood', m.position); }
function updateBars(dt) {
  repCd -= dt; let near = null;
  for (const b of Bars) if (Math.hypot(P.pos.x-b.g.x, P.pos.z-b.g.z) < 3.4) near = b;
  if (near && near.n < BOARDS) { if (msgT <= 0) msg('[E] REPAIR BARRICADE (+10)', .1);
    if (held('use') && repCd <= 0) { repCd = .6; setBoards(near, near.n+1); award(10); zsfx('wood'); } }
}

/* ---------- Game loop ---------- */
const clock = new THREE.Clock();
function update(dt) {
  S.time += dt; S.dip += ((S.down > 0 ? 1 : 0) - S.dip)*Math.min(1, 6*dt);
  if (S.down > 0) { S.down -= dt; S.firing = false; for (const k in keys) keys[k] = false; $('hurt').style.opacity = 1; if (S.down <= 0) revive(); } S.cd = Math.max(0, S.cd-dt); S.recoil = Math.max(0, S.recoil - dt*8);
  updatePlayer(dt);
  if (S.firing && !cur.semi) shoot();
  updateWaves(dt); updateBlackout(dt); updateBars(dt); updateUse(); updateBox(dt); updatePap(dt); perkAnim.forEach(fn => fn(S.time)); updatePowerups(dt); updateBears(dt); update47(dt);
  if (S.reload>0 && ACT.t<=0) { S.reload -= dt; if (S.reload<=0) finishReload(); }   // reload pauses while the knife / grenade is out
  if (S.hp < CFG.maxHp && S.time-S.lastHit > (S.perks.revive ? 2 : CFG.regenDelay)) S.hp = Math.min(CFG.maxHp, S.hp + CFG.regenRate*dt);
  // viewmodel: kick, sway, reload dip
  const ba = P.bobAmt || 0, sb = P.sb || 0, sx = Math.sin(P.bob)*.012*ba*(1 + sb), sy = -Math.abs(Math.cos(P.bob))*.008*ba*(1 + 1.5*sb), rl = S.reload>0 ? Math.sin(Math.min(1,(1-S.reload/S.rldT))*Math.PI) : 0;
  const ad = P.ads || 0; gun.visible = gun.visible && !((cur === WPN.sniper || cur.n === 'HEADHUNTER') && ad > .85);
  gun.position.set(GUN_POS.x*(1-ad) + (sx - .07*sb)*(1-.8*ad), GUN_POS.y + (.1*ad) + sy*(1-.8*ad) - rl*.18 - .06*sb, GUN_POS.z + S.recoil*.012*(1-.5*ad) + .04*sb + .12*ad);
  gun.rotation.set(S.recoil*.02 - rl*.7 - .35*sb + Math.sin(P.bob*2)*.03*sb, .55*sb + Math.sin(P.bob)*.04*sb, rl*.4 + .35*sb);
  { const r = S.reload>0 ? 1-S.reload/S.rldT : 1; // magazine drops out, fresh one slides in
    const M0 = mag.userData.y ?? -.12; mag.position.y = M0 + (r<.3 ? -r : r<.55 ? -.3 : r<.8 ? -.3+1.2*(r-.55) : 0); mag.visible = !!(Skins[S.slots[S.slot].w] || {userData:{mag:1}}).userData.mag && !(r>.3 && r<.55); }
  updateEquip(dt);
  if (S.flashT>0 && (S.flashT -= dt) <= 0) { flashMesh.visible = false; flashLight.intensity = 0; }
  for (let i=fx.length-1;i>=0;i--) { const f = fx[i]; f.life -= dt;
    if (f.m) { f.v.y -= 9*dt; f.m.position.addScaledVector(f.v, dt); f.m.scale.setScalar(Math.max(f.life/.35,.01)); }
    if (f.life<=0) { scene.remove(f.m||f.line); if (f.line) { f.line.geometry.dispose(); f.line.material.dispose(); } fx.splice(i,1); } }
  for (const t of targets) if (t.userData.flash>0 && (t.userData.flash -= dt) <= 0) t.material.emissive.setHex(0);
  if (msgT>0 && (msgT -= dt) <= 0) $('msg').textContent = '';
  explored.add(zoneAt(P.pos.x, P.pos.z)); drawMap(); hud();
}
function frame() {
  requestAnimationFrame(frame);
  const dt = Math.min(clock.getDelta(), .05);
  if (S.mode === 'playing') update(dt);
  const t = performance.now()/1000; lamps.forEach((o,i) => o.l.intensity = (o.dim === undefined ? 1 : o.dim)*o.base*(.85+.15*Math.sin(t*(7+i*3))*Math.random()));
  renderer.render(scene, camera);
}

/* ---------- Menus & pointer lock ---------- */
function showPanel(kind) {
  const T = {start:['CALL OF ZOMB', BUNKER ? 'THE ABANDONED BUNKER - hold four linked rooms and the yard beyond the stairs.' : NACHT ? 'NACHT DER TOTEN - zombies break in through the barricaded windows. Open doors, find the Mystery Box, hunt the Thunder Gun.' : 'Zombies break in through the barricades. Spend points to open doors and find the power switch.','SOLO'], pause:['PAUSED','Game is paused.','RESUME'], dead:['YOU DIED','Reached round '+W.n+' · Points: '+S.points+' · Kills: '+(S.kills|0),'']};
  const [t,s,b] = T[kind]; $('ptitle').textContent = t; $('psub').textContent = s;
  $('bmain').style.display = b ? 'block' : 'none'; $('bmain').textContent = b;
  $('brest').style.display = kind==='start' ? 'none' : 'block'; $('note').textContent = '';
  $('bmaps').style.display = $('bcred').style.display = kind==='start' ? 'block' : 'none'; $('bopts').style.display = kind==='dead' ? 'none' : 'block';
  if (kind === 'dead') { const b = best(); if ((W.n|0) > (b[OPT.map]|0)) { b[OPT.map] = W.n|0; try { localStorage.setItem('deadyard.best', JSON.stringify(b)); } catch (e) {} } }
  document.querySelector('.keys').innerHTML = Object.keys(KB_DEF).map(k => '<b>' + keyName(KB[k]) + '</b> ' + KB_NAMES[k].toLowerCase()).join('<br>') + '<br><b>1-2</b> weapon slot<br><b>Mouse</b> look';
  screen(null); $('overlay').hidden = false; $('hud').classList.toggle('on', kind!=='start');
}
function lock() { canvas.requestPointerLock(); }
function reset() { CFG.maxHp = 100; S.stam = CFG.stam; S.noSprint = 0; P.sprinting = false; P.sb = 0; S.perks = {}; S.order = []; S.slots = [{w:'pistol', ammo:WPN.pistol.mag, res:WPN.pistol.res}, null]; S.slot = 0; updatePerkHud(); // two-weapon limit
  Object.assign(S, {hp:100, points:500, reload:0, cd:0, lastHit:-99, recoil:0, firing:false, down:0, dip:0, insta:0, dpts:0, mcd:0, shake:0}); loadSlot(); resetFacility(); resetEquip(); reset47();
  P.pos.set(START.x,0,START.z); P.vel.set(0,0,0); P.vy = 0; P.yaw = 0; P.pitch = 0; $('rel').style.display = 'none'; resetWaves(); }
$('bmain').onclick = lock;
$('brest').onclick = () => { const b = $('brest'); if (S.mode === 'paused' && !b.dataset.ok) { b.dataset.ok = 1; b.textContent = 'RESTART? CLICK AGAIN'; setTimeout(() => { delete b.dataset.ok; b.textContent = 'RESTART'; }, 3000); return; } delete b.dataset.ok; b.textContent = 'RESTART'; reset(); lock(); };
/* ---------- Menu screens, options, map select, keyboard/controller navigation ---------- */
const MAPS = [{id:'load47', name:'LOAD 47', desc:'A normal warehouse where something went wrong.', diff:'NORMAL', players:'1 PLAYER', unlocked:true},
  {id:'bunker', name:'THE ABANDONED BUNKER', desc:'Four linked rooms, raised stairs and an outdoor yard.', diff:'NORMAL', players:'1 PLAYER', unlocked:true},
  {id:'nacht', name:'NACHT DER TOTEN', desc:'A boarded-up bunker. Mystery Box, Thunder Gun and Firestarter. No perks, no power.', diff:'NORMAL', players:'1 PLAYER', unlocked:true}]; // add future maps here (locked by default)
const best = () => { try { return JSON.parse(localStorage.getItem('deadyard.best')) || {}; } catch (e) { return {}; } };
function applyOpts() { S.sens = OPT.sens; camera.fov = OPT.fov; camera.updateProjectionMatrix(); VOLS.forEach(g => g.gain.value = OPT.vol); document.documentElement.style.setProperty('--uis', OPT.ui); }
[['sens','sens'],['ovol','vol'],['ofov','fov'],['oui','ui']].forEach(([id,k]) => { const el = $(id), out = el.nextElementSibling; el.value = OPT[k];
  const show = () => out.textContent = k==='vol' ? Math.round(OPT[k]*100) + '%' : k==='ui' ? Math.round(OPT[k]*100) + '%' : OPT[k]; show();
  el.oninput = () => { OPT[k] = +el.value; show(); applyOpts(); saveOpts(); }; });
{ const el = $('operf'), out = el.nextElementSibling, show = () => out.textContent = OPT.perf ? 'ON' : 'OFF'; el.checked = !!OPT.perf; show();
  el.onchange = () => { OPT.perf = el.checked; show(); saveOpts(); applyPerf(); }; }
// Optimized mode (Chromebooks / low-end): 75% render scale, no shadows, shorter view distance, fewer effect sprites. Antialiasing changes on next page load.
function applyPerf() { const p = !!OPT.perf; renderer.setPixelRatio(p ? Math.min(devicePixelRatio, 1)*.75 : Math.min(devicePixelRatio, 2)); renderer.setSize(innerWidth, innerHeight);
  renderer.shadowMap.enabled = !p; scene.traverse(o => { if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => m.needsUpdate = true); });
  camera.far = p ? 70 : 200; camera.updateProjectionMatrix(); if (scene.fog) scene.fog.density = p ? .04 : .028; }
applyOpts(); applyPerf();
function screen(id) { document.querySelectorAll('#overlay .panel').forEach(p => p.hidden = p.id !== id && !(id === null && !p.id)); if (id === 'scrMaps') renderMaps(); menuFocus(0); uiClick(1); }
function renderMaps() { const b = best(); $('mapGrid').innerHTML = MAPS.map((m,i) => m.unlocked ? '<button class="mapc' + (OPT.map===m.id ? ' act' : '') + '" data-map="' + m.id + '"><div class="th">' + m.name.split(' ').map(w => w[0]).join('') + '</div><div class="i"><b>' + m.name + '</b><br>' + m.desc + '<br>' + m.diff + ' · ' + m.players + '<br>BEST ROUND ' + (b[m.id] || '—') + '</div></button>'
  : '<button class="mapc lock"><div class="th">?</div><div class="i"><b>???</b><br>COMPLETE ' + MAPS[i-1].name + ' MAIN QUEST</div></button>').join('');
  document.querySelectorAll('.mapc[data-map]').forEach(c => c.onclick = () => { OPT.map = c.dataset.map; saveOpts(); uiThud(); if (OPT.map !== LOADED_MAP) { location.reload(); return; } renderMaps(); }); }
document.querySelectorAll('.scr .back').forEach(b => b.onclick = () => screen(b.closest('#scrKb') ? 'scrOpts' : null));
let kbWait = null;
function renderKb() { $('kbList').innerHTML = Object.keys(KB_DEF).map(a => '<div class="kbrow">' + KB_NAMES[a] + '<button data-a="' + a + '"' + (kbWait === a ? ' class="wait">PRESS…' : '>' + keyName(KB[a])) + '</button></div>').join('');
  document.querySelectorAll('#kbList button').forEach(b => b.onclick = e => { e.stopPropagation(); kbWait = b.dataset.a; renderKb(); }); }
function setBind(code) { const a = kbWait; kbWait = null; if (code !== 'Escape') { for (const k in KB) if (KB[k] === code && k !== a) KB[k] = KB[a]; KB[a] = code; OPT.kb = Object.assign({}, KB); saveOpts(); uiThud(); } renderKb(); }
addEventListener('keydown', e => { if (!kbWait) return; e.preventDefault(); e.stopImmediatePropagation(); setBind(e.code); }, true);
addEventListener('mousedown', e => { if (!kbWait) return; e.preventDefault(); e.stopImmediatePropagation(); setBind('Mouse' + e.button); }, true);
$('bkb').onclick = () => { screen('scrKb'); renderKb(); }; $('kbReset').onclick = () => { Object.assign(KB, KB_DEF); OPT.kb = Object.assign({}, KB); saveOpts(); renderKb(); };
$('bmaps').onclick = () => screen('scrMaps'); $('bopts').onclick = () => screen('scrOpts'); $('bcred').onclick = () => screen('scrCred');
function uiClick(v) { tone(1400, 1100, .03, 'square', .05*v); } function uiThud() { noise(.35, 'lowpass', 300, 50, .3); }
function menuItems() { const p = [...document.querySelectorAll('#overlay .panel')].find(q => !q.hidden); return p ? [...p.querySelectorAll('button, input')].filter(e => e.offsetParent) : []; }
function menuFocus(d) { const it = menuItems(); if (!it.length) return; let i = it.indexOf(document.activeElement); i = i < 0 ? 0 : (i + d + it.length) % it.length; it[i].focus(); if (d) uiClick(.6); }
function menuKey(k) { if ($('overlay').hidden) return false; const a = document.activeElement;
  if (k === 'up') menuFocus(-1); else if (k === 'down') menuFocus(1);
  else if ((k === 'left' || k === 'right') && a && a.type === 'range') { a.value = +a.value + (k==='right' ? 1 : -1)*+a.step; a.oninput(); }
  else if (k === 'ok' && a && (a.tagName === 'BUTTON' || a.type === 'checkbox')) { uiClick(1); a.click(); } else if (k === 'back' && !$('scrMaps').hidden + !$('scrOpts').hidden + !$('scrCred').hidden) screen(null); else return false; return true; }
document.addEventListener('keydown', e => { const m = {ArrowUp:'up', ArrowDown:'down', ArrowLeft:'left', ArrowRight:'right', Enter:'ok', Escape:'back', Backspace:'back'}[e.key]; if (m && menuKey(m)) e.preventDefault(); }, true);
{ let last = {}; const poll = () => { const gp = navigator.getGamepads && [...navigator.getGamepads()].find(Boolean); if (gp) { const b = i => gp.buttons[i] && gp.buttons[i].pressed, ax = gp.axes[1] || 0, now = {up:b(12) || ax < -.6, down:b(13) || ax > .6, left:b(14), right:b(15), ok:b(0), back:b(1)};
    for (const k in now) if (now[k] && !last[k]) menuKey(k); last = now; } requestAnimationFrame(poll); }; poll(); }
document.addEventListener('pointerlockchange', () => {
  if (document.pointerLockElement === canvas) { S.mode = 'playing'; $('overlay').hidden = true; $('hud').classList.add('on'); clock.getDelta(); }
  else if (S.mode === 'playing') { S.mode = 'paused'; S.firing = false; Object.keys(keys).forEach(k => keys[k] = false); showPanel('pause'); }
});
document.addEventListener('pointerlockerror', () => $('note').textContent = 'Mouse capture was blocked – click again (or open this page in its own tab).');

/* ---------- Input ---------- */
document.addEventListener('mousemove', e => { if (S.mode !== 'playing') return;
  P.yaw -= e.movementX*.0022*S.sens; P.pitch = Math.max(-1.5, Math.min(1.5, P.pitch - e.movementY*.0022*S.sens)); });
function pressAct(code) { if (S.mode !== 'playing') return;
  if (code === KB.fire) { if (S.slots[S.slot].w === 't47') start47(); else if (cur.semi) shoot(); else S.firing = true; }
  if (code === KB.reload) reload();
  if (code === KB.use && useT && S.down<=0 && (!PAP.busy || useT.pap)) useT.act();
  if (code === KB.swap) swapGun(); if (code === KB.melee) melee(); if (code === KB.nade) throwNade();
  if (code === KB.light) flash.visible = !flash.visible; if (code === KB.pause) document.exitPointerLock(); }
function releaseAct(code) { if (code === KB.fire) { S.firing = false; release47(); } }
document.addEventListener('mousedown', e => { const c = 'Mouse' + e.button; keys[c] = true; pressAct(c); });
document.addEventListener('mouseup', e => { const c = 'Mouse' + e.button; keys[c] = false; releaseAct(c); });
document.addEventListener('contextmenu', e => e.preventDefault());
document.addEventListener('keydown', e => {
  if (['Space','ArrowUp','ArrowDown'].includes(e.code)) e.preventDefault();
  keys[e.code] = true; if (e.repeat || S.mode!=='playing') return;
  pressAct(e.code);
  if (/^Digit[1-2]$/.test(e.code)) selectSlot(+e.code.charAt(5) - 1);
  if (e.code==='KeyH') damage(15); // debug
});
document.addEventListener('keyup', e => { keys[e.code] = false; releaseAct(e.code); });
addEventListener('blur', () => { S.firing = false; Object.keys(keys).forEach(k => keys[k] = false); });
addEventListener('resize', () => { renderer.setSize(innerWidth, innerHeight); camera.aspect = innerWidth/innerHeight; camera.updateProjectionMatrix(); });

reset(); showPanel('start'); updatePlayer(0.016); frame();
})();
</script>
<div id="fps" style="position:fixed;top:8px;right:10px;z-index:9999;pointer-events:none;font:bold 14px monospace;color:#7f7;text-shadow:0 0 3px #000">FPS --</div>
<script>
{ let n = 0, t0 = performance.now(); const el = document.getElementById('fps');
  requestAnimationFrame(function tick(t) { n++; if (t - t0 >= 500) { el.textContent = 'FPS ' + Math.max(0, Math.round(n*1000/(t - t0))); n = 0; t0 = t; } requestAnimationFrame(tick); }); }
</script>
</body>
</html>
