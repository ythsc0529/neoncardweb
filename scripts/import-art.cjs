'use strict';
// One-time, explicit import of owned artwork. Normal site builds need no game checkout.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const sourceIndex = process.argv.indexOf('--source');
const studioIndex = process.argv.indexOf('--studio');
if (sourceIndex < 0 || !process.argv[sourceIndex + 1] || studioIndex < 0 || !process.argv[studioIndex + 1]) throw new Error('Use --source <game checkout> --studio <launcher checkout>');
const source = path.resolve(process.argv[sourceIndex + 1]);
const studio = path.resolve(process.argv[studioIndex + 1]);
const destination = path.resolve(__dirname, '../assets');
fs.mkdirSync(destination, { recursive: true });
let code = fs.readFileSync(path.join(source, 'js/ui/chronicleArt.js'), 'utf8');
if (!code.includes('root.ChronicleArt = { render, portrait };')) throw new Error('Artwork source has changed; inspect before importing.');
code = code.replace('root.ChronicleArt = { render, portrait };', 'root.ChronicleArt = { render, portrait, person };');
const context = vm.createContext({});
vm.runInContext(code, context, { timeout: 1000 });
const { person } = context.ChronicleArt;
const ink = '#171717', paper = '#fffdf7', yellow = '#f5c842', red = '#ee533c';
const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><defs><pattern id="dots" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="${ink}" opacity=".2"/></pattern></defs>${body}</svg>`;
const save = (name, contents) => fs.writeFileSync(path.join(destination, name), contents);
function heroCard(kind, x, y, rotation, fill, label) {
  return `<g transform="translate(${x} ${y}) rotate(${rotation})"><rect x="7" y="8" width="220" height="336" rx="4" fill="${ink}"/><rect width="220" height="336" rx="4" fill="${paper}" stroke="${ink}" stroke-width="5"/><path d="M0 48h220v225H0Z" fill="${fill}"/><path d="M0 48h220v225H0Z" fill="url(#dots)"/><path d="M0 48h220M0 273h220" stroke="${ink}" stroke-width="4"/><text x="16" y="31" fill="${ink}" font-family="Arial,sans-serif" font-size="16" font-weight="900" letter-spacing="3">${label}</text>${person(kind, 111, 214, 1.07)}<path d="M18 293h184M18 309h123M18 322h75" stroke="${ink}" stroke-width="4"/></g>`;
}
const hero = `<path d="m60 131 99 18M18 281l94-8m-63 149 70-26m469-278-72 44m147 63-72 19m58 302-75-40M191 37l27 44M630 60l-27 42" stroke="${ink}" stroke-width="5" stroke-linecap="round"/>${heroCard('oppenheimer', 79, 171, -20, '#a8b6e9', 'THE PLAN')}${heroCard('einstein', 439, 107, 18, yellow, 'CHAOS!')}${heroCard('dealer', 267, 218, -4, red, 'YOUR TURN')}<path d="m576 473 12 24 27 4-20 19 5 27-24-13-24 13 5-27-20-19 27-4Z" fill="${yellow}" stroke="${ink}" stroke-width="4"/><path d="m169 105 4 17 17 4-17 5-4 17-5-17-17-5 17-4Z" fill="${yellow}" stroke="${ink}" stroke-width="3"/>`;
save('hero.svg', svg(760, 650, hero));
save('lineup.svg', svg(800, 340, `<path d="M0 274 800 210v130H0Z" fill="${yellow}"/><path d="M0 312 800 250M40 16l131 122m509-112-109 101" fill="none" stroke="${paper}" stroke-width="3"/>${person('libai', 180, 210, 1.25)}${person('vendor', 400, 232, 1.45)}${person('jobs', 622, 220, 1.25)}<path d="M0 334h800" stroke="${ink}" stroke-width="8"/>`));
for (const [kind, fill] of [['oppenheimer', '#a8b6e9'], ['einstein', '#f0bc92'], ['libai', '#9eb9a5'], ['jobs', '#b4acc8']]) save(`${kind}.svg`, svg(300, 330, `<path d="M0 0h300v330H0Z" fill="${fill}"/><path d="M0 0h300v330H0Z" fill="url(#dots)"/><circle cx="150" cy="158" r="110" fill="${paper}" stroke="${ink}" stroke-width="3"/><path d="m0 300 300-65v95H0Z" fill="${ink}"/>${person(kind, kind === 'libai' ? 128 : 150, 260, kind === 'libai' ? 1.23 : 1.32)}`));
save('chronicle.svg', svg(800, 480, `<path fill="#d8d5c9" d="M0 0h800v480H0Z"/><path fill="url(#dots)" d="M0 0h800v480H0Z"/><circle cx="590" cy="113" r="72" fill="${yellow}" stroke="${ink}" stroke-width="4"/><path d="M0 280 105 203l79 45 140-145 131 134 100-49 82 56 163-87v323H0Z" fill="#a4aaa2" stroke="${ink}" stroke-width="5"/><path d="M0 368 180 299l197 36 148-74 275 102v117H0Z" fill="${paper}" stroke="${ink}" stroke-width="5"/><path d="m26 101 42 9-13 30m82-77 27 16m549 193 30-13M52 410l56-17m533 37 57-9M439 367l40-10" stroke="${ink}" stroke-width="4" fill="none"/>${person('oppenheimer', 284, 369, 1.05)}${person('einstein', 496, 378, 1.12)}`));
save('favicon.svg', svg(48, 48, `<rect x="2" y="2" width="44" height="44" rx="5" fill="${yellow}" stroke="${ink}" stroke-width="4"/><path d="m11 26 12-18 13 18-13 15Z" fill="${ink}"/><path d="m23 15 5 11h-10Z" fill="${red}"/>`));
save('cover.svg', svg(1200, 630, `<rect width="1200" height="630" fill="${paper}"/><rect x="9" y="9" width="1182" height="612" fill="none" stroke="${ink}" stroke-width="6"/><circle cx="920" cy="307" r="235" fill="${red}"/><g transform="translate(520 12) scale(.91)">${hero}</g><text x="65" y="92" font-family="Arial,sans-serif" font-size="23" font-weight="900" letter-spacing="7" fill="${ink}">NEONCARD / SUIBIAN STUDIO</text><g fill="${ink}" font-family="Microsoft JhengHei,Noto Sans TC,sans-serif" font-weight="900"><text x="55" y="270" font-size="114">霓虹牌</text><text x="60" y="373" font-size="62">這一手，</text><text x="60" y="460" font-size="75" fill="${red}">有夠離譜。</text><text x="65" y="553" font-size="25">怪咖集結，出牌開戰！</text></g>`));
fs.copyFileSync(path.join(studio, 'ui/studio.png'), path.join(destination, 'studio.png'));
console.log('Exported original NeonCard character silhouettes and composed official website artwork.');
