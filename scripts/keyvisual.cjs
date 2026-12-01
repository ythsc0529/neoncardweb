'use strict';

// Promotional compositions share the game's established actor silhouettes.
function createKeyVisual(person, save, svg) {
  const ink = '#171717';
  const paper = '#fffdf7';
  const yellow = '#f5c842';
  const red = '#ee533c';

  function skyline(width, horizon, mobile = false) {
    const heights = [90, 162, 111, 215, 132, 180, 96, 251, 150, 105, 192, 120];
    const unit = width / heights.length;
    return heights.map((height, i) => {
      const h = mobile ? height * .7 : height;
      const x = i * unit;
      return `<path d="M${x} ${horizon}v-${h}h${unit - 10}v${h}Z" fill="${i % 3 === 0 ? '#46565b' : '#303e46'}" stroke="${ink}" stroke-width="4"/>` +
        [0, 1, 2].map(j => `<path d="M${x + 14} ${horizon - h + 25 + j * 28}h${unit / 3}" stroke="${j === i % 3 ? '#c6aa58' : '#78817b'}" stroke-width="5"/>`).join('');
    }).join('');
  }

  function duelist(kind, x, y, scale, mirror = false) {
    const coat = kind === 'einstein' ? paper : '#303a43';
    const lining = kind === 'einstein' ? '#9eb9a5' : '#a8b6e9';
    const id = `head-${kind}-${x}`;
    return `<g transform="translate(${x} ${y}) scale(${mirror ? -scale : scale} ${scale})">
      <defs><clipPath id="${id}"><path d="M-105-176H105V-20H-105Z"/></clipPath></defs>
      <path d="M-28-23-92 9-138 211-85 254 89 239 111 93 47-17Z" fill="${coat}" stroke="${ink}" stroke-width="7" stroke-linejoin="round"/>
      <path d="m-28-23 26 62 49-56-13 87-36 30-32-39Z" fill="${lining}" stroke="${ink}" stroke-width="5"/>
      <path d="m-2 39 6 171M-88 112l-20 93m160-64 25 81" fill="none" stroke="${ink}" stroke-width="5"/>
      <g transform="rotate(9)"><g clip-path="url(#${id})">${person(kind, 0, 0, 1)}</g></g>
      <path d="M-66 32Q-9 39 57 112L168 52" fill="none" stroke="${ink}" stroke-width="42" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M-66 32Q-9 39 57 112L168 52" fill="none" stroke="${coat}" stroke-width="29" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="m148 38 14 30 25-10-7-29Z" fill="#ead0ac" stroke="${ink}" stroke-width="5"/>
      <g transform="translate(177 29) rotate(20)"><path d="m-22-62 38-5 9 72-38 5Z" fill="${paper}" stroke="${ink}" stroke-width="4"/><path d="m0-70 38 8-15 71-38-8Z" fill="${red}" stroke="${ink}" stroke-width="4"/><path d="m21-68 37 15-28 67-37-16Z" fill="${yellow}" stroke="${ink}" stroke-width="4"/><path d="m30-45 11 4-8 19-10-4Z" fill="${ink}"/></g>
      <path d="m-71 194 28-14m70 23 19-7" stroke="${ink}" stroke-width="4"/>
    </g>`;
  }

  function table(width, height, y) {
    const mid = width / 2;
    return `<path d="M${width * .27} ${y}H${width * .73}L${width * 1.1} ${height}H${-width * .1}Z" fill="#55655b" stroke="${ink}" stroke-width="8"/>
      <path d="M${width * .27} ${y}H${width * .73}L${width * 1.1} ${height}M${width * .27} ${y} ${-width * .1} ${height}" fill="none" stroke="${yellow}" stroke-width="7"/>
      <path d="M${mid} ${y}v${height - y}M${width * .1} ${y + 110}H${width * .9}" stroke="${paper}" stroke-width="3" opacity=".4"/>
      <g transform="translate(${mid} ${y + 71}) rotate(-12)"><path d="M-47-58h94v116h-94Z" fill="${red}" stroke="${ink}" stroke-width="6"/><path d="m0-34 23 33L0 34-23-1Z" fill="${yellow}" stroke="${ink}" stroke-width="4"/></g>
      <path d="m${mid - 110} ${y + 36}-41-20m${mid + 144} 25 43-17m${mid - 95} 95-39 30m${mid + 121} 0 44 35" fill="none" stroke="${paper}" stroke-width="6" stroke-linecap="round"/>`;
  }

  function stage(width, height, mobile = false) {
    const horizon = mobile ? 620 : 635;
    const planetX = width * .73;
    return `<defs><pattern id="arena-grain" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="${paper}" opacity=".1"/></pattern></defs>
      <path d="M0 0h${width}v${height}H0Z" fill="#202933"/>
      <path d="M0 0h${width}v${height}H0Z" fill="url(#arena-grain)" opacity=".5"/>
      <circle cx="${planetX}" cy="${mobile ? 190 : 180}" r="${mobile ? 113 : 145}" fill="${yellow}" stroke="${ink}" stroke-width="7"/>
      <path d="M${planetX - 160} ${mobile ? 135 : 135}h320M${planetX - 150} ${mobile ? 165 : 165}h300" stroke="#202933" stroke-width="13"/>
      <path d="M0 ${horizon - 170}  ${width * .31} ${horizon - 220} ${width * .63} ${horizon - 190} ${width} ${horizon - 260}V${height}H0Z" fill="#394b50"/>
      ${skyline(width, horizon, mobile)}
      <path d="M0 ${horizon}h${width}v${height - horizon}H0Z" fill="#777d6b" stroke="${ink}" stroke-width="5"/>
      <path d="M${width / 2} ${horizon} 0 ${height}m${width / 2} ${horizon - height} ${width / 2} ${height - horizon}M${width * .24} ${horizon} ${width * .12} ${height}m${width * .64} ${horizon - height} ${width * .12} ${height - horizon}" fill="none" stroke="#444f4a" stroke-width="4"/>
      <path d="M0 90 ${width * .17} 0H0Zm${width} ${height - 120}-${width * .15} 120H${width}Z" fill="${red}" stroke="${ink}" stroke-width="8"/>
      <path d="m0 170 ${width * .22} -75M${width} 150l-${width * .2} 90M0 ${height * .61}l${width * .15} 42m${width * .85} -21-${width * .13} 58" fill="none" stroke="${paper}" stroke-width="5" opacity=".6"/>
      ${person('dealer', width / 2, mobile ? 673 : 688, mobile ? .92 : 1.04)}
      ${table(width, height, mobile ? 735 : 734)}
      ${duelist('oppenheimer', mobile ? 103 : 218, mobile ? 485 : 579, mobile ? 1.62 : 2.15)}
      ${duelist('einstein', mobile ? 617 : 1382, mobile ? 485 : 579, mobile ? 1.62 : 2.15, true)}
      <path d="M0 ${height - 20}h${width}" stroke="${ink}" stroke-width="40"/>`;
  }

  save('battle-desktop.svg', svg(1600, 940, stage(1600, 940)));
  save('battle-mobile.svg', svg(720, 1050, stage(720, 1050, true)));
  save('cover.svg', svg(1200, 630, `<g transform="scale(.75 .67)">${stage(1600, 940)}</g>
    <g font-family="Microsoft JhengHei,Noto Sans TC,sans-serif" font-weight="900" text-anchor="middle" stroke="${ink}" stroke-linejoin="round" paint-order="stroke fill">
      <text x="600" y="240" font-size="166" stroke-width="14" fill="${red}" transform="translate(8 9)">霓虹牌</text>
      <text x="600" y="240" font-size="166" stroke-width="10" fill="${paper}">霓虹牌</text>
    </g><g text-anchor="middle" font-family="Arial,sans-serif" fill="${yellow}"><text x="600" y="288" font-size="25" font-weight="900" letter-spacing="10">NEONCARD</text><text x="600" y="43" font-size="15" letter-spacing="3">Up To you Studio PRESENTS</text></g>
    <text x="600" y="334" text-anchor="middle" font-family="Microsoft JhengHei,sans-serif" font-size="24" font-weight="700" fill="${paper}">怪咖集結，出牌開戰。</text>`));
}

module.exports = { createKeyVisual };
