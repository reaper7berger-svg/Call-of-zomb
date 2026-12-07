// Copies Three.js r128 from node_modules into ./vendor so the game runs fully offline.
const fs = require('fs'), path = require('path');
const src = path.join(__dirname, '..', 'node_modules', 'three', 'build', 'three.min.js');
const dst = path.join(__dirname, '..', 'vendor', 'three.min.js');
if (!fs.existsSync(src)) { console.error('Run "npm install" first.'); process.exit(1); }
fs.mkdirSync(path.dirname(dst), { recursive: true }); fs.copyFileSync(src, dst);
console.log('Copied three.min.js ->', dst);
