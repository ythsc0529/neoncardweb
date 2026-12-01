'use strict';
const EMAIL = 'hsc0529.myself.tw@gmail.com';
const applicationBody = '你好，我想申請霓虹牌 Android 封閉測試。\n\nGoogle Play 使用的 Google 帳號信箱：\n裝置型號（選填）：\n\n謝謝！';
const applicationUrl = `mailto:${EMAIL}?subject=${encodeURIComponent('霓虹牌 Android 測試申請')}&body=${encodeURIComponent(applicationBody)}`;
document.querySelectorAll('#apply-button, #application-email').forEach(link => { link.href = applicationUrl; });

const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');
function closeMenu() { navigation.classList.remove('open'); menuToggle.setAttribute('aria-expanded', 'false'); menuToggle.querySelector('.sr-only').textContent = '開啟導覽選單'; }
menuToggle.addEventListener('click', () => { const open = menuToggle.getAttribute('aria-expanded') !== 'true'; navigation.classList.toggle('open', open); menuToggle.setAttribute('aria-expanded', String(open)); menuToggle.querySelector('.sr-only').textContent = open ? '關閉導覽選單' : '開啟導覽選單'; });
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape' && navigation.classList.contains('open')) { closeMenu(); menuToggle.focus(); } });
document.addEventListener('click', event => { if (!event.target.closest('.site-header')) closeMenu(); });

document.querySelector('.copy-email').addEventListener('click', async () => {
  const status = document.querySelector('.copy-status');
  try { await navigator.clipboard.writeText(EMAIL); status.textContent = '信箱已複製，可以貼到你的郵件 App。'; }
  catch { status.textContent = `無法自動複製，請長按或選取信箱：${EMAIL}`; }
});

const characters = {
  oppenheimer: { name: '奧本海默', quote: '「這不是拖延，是計畫。」', description: '每回合累積計畫值，透過技能取得護盾；當曼哈頓計畫逐步成形，對手就得重新思考下一步。', skill: '曼哈頓計畫', skillDescription: '每回合增加計畫值，達到條件後取得原子彈。' },
  einstein: { name: '愛因斯坦', quote: '「先出招，結果再說。」', description: '用布朗運動帶來難以預料的傷害，還能與其他科學家角色產生連動。每次出手，都讓牌局多一點變數。', skill: '布朗運動', skillDescription: '以隨機傷害發動攻擊，讓每一回合充滿變數。' },
  libai: { name: '李白', quote: '「這杯下去，靈感就來了。」', description: '喝酒可能重創對手，也可能傷到自己。想走得更穩，就用吟詩累積成長；詩與酒，都是他的出牌方式。', skill: '靜夜思', skillDescription: '累積吟詩次數，提升生命上限與攻擊力。' },
  jobs: { name: '賈伯斯', quote: '「下一個大計畫？先存蘋果。」', description: '透過被動累積蘋果與護盾，再決定要消耗資源出擊、召喚夥伴，還是繼續存到進化。你的每顆蘋果，都有用途。', skill: '天才', skillDescription: '每回合取得蘋果，獲得蘋果時也能增加護盾。' }
};
document.querySelectorAll('[data-character]').forEach(button => {
  button.addEventListener('click', () => {
    const character = characters[button.dataset.character];
    document.querySelectorAll('[data-character]').forEach(card => { const selected = card === button; card.classList.toggle('selected', selected); card.setAttribute('aria-pressed', String(selected)); });
    for (const [id, value] of Object.entries({ 'character-name': character.name, 'character-quote': character.quote, 'character-description': character.description, 'character-skill': character.skill, 'character-skill-description': character.skillDescription })) document.getElementById(id).textContent = value;
  });
});

const articles = {
  windows: { title: '工作室啟動器登場，準備在電腦上出牌。', paragraphs: ['Windows 玩家可以透過「隨便你工作室」啟動器下載霓虹牌。安裝啟動器後，先使用 Google 帳號登入，再到遊戲庫選擇霓虹牌並下載。', '啟動器負責管理遊戲下載與內容更新。官網提供的是 Windows x64 啟動器安裝程式，遊戲內容會在啟動器內另外下載。', '目前提供 v0.1.1 測試版安裝檔。安裝前可在下載區查看檔案資訊、SHA-256 與安裝須知。'] },
  android: { title: 'Android 封閉測試，來當我們的出牌夥伴。', paragraphs: ['霓虹牌 Android 版目前採 Google 帳號名單制封閉測試。請先寄信至 hsc0529.myself.tw@gmail.com，提供你在 Google Play 使用的帳號信箱。', '開發者確認已加入名單後，請使用同一個帳號開啟測試頁、加入測試，再前往 Google Play 安裝。點擊測試連結本身不會自動取得資格。', '如果看不到測試頁或商店下載入口，請確認瀏覽器與 Play 商店目前使用的是獲准的同一帳號。測試時遇到問題，也歡迎寄信回報。'] },
  comic: { title: '把故事畫進牌局，走進霓虹牌編年史。', paragraphs: ['霓虹牌編年史以原創簡筆漫畫呈現角色旅程。熟悉的名字、意想不到的相遇，以及不按常識發展的事件，都藏在遊戲的故事裡。', '內頁可以自然往下閱讀，在角色對白、跨幅場景與戰鬥之間推進旅程。部分片段可選擇先看哪一個視角，最後再回到共同主線。', '官網先保留故事的懸念。下載遊戲後，從「踏入編年史」開始，把下一頁交給這群怪咖。'] }
};
const newsDialog = document.querySelector('#news-dialog');
let lastNewsButton;
document.querySelectorAll('[data-article]').forEach(button => button.addEventListener('click', () => {
  const article = articles[button.dataset.article]; lastNewsButton = button;
  document.querySelector('#news-dialog-title').textContent = article.title;
  document.querySelector('#news-dialog-date').textContent = '2026.12.01 / 隨便你工作室';
  document.querySelector('#news-dialog-body').replaceChildren(...article.paragraphs.map(text => { const p = document.createElement('p'); p.textContent = text; return p; }));
  newsDialog.showModal();
}));
document.querySelector('.dialog-close').addEventListener('click', () => newsDialog.close());
document.querySelector('#news-dialog-download').addEventListener('click', () => newsDialog.close());
newsDialog.addEventListener('click', event => { const bounds = newsDialog.getBoundingClientRect(); if (event.target === newsDialog && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) newsDialog.close(); });
newsDialog.addEventListener('close', () => { if (lastNewsButton) lastNewsButton.focus({ preventScroll: true }); });

fetch('/downloads/metadata.json').then(response => { if (!response.ok) throw new Error('metadata'); return response.json(); }).then(metadata => {
  if (!/^SuibianStudio-Setup-[\d.]+\.exe$/.test(metadata.filename) || !/^[\d.]+$/.test(metadata.version) || !Number.isSafeInteger(metadata.size) || metadata.size <= 0) return;
  document.querySelector('#windows-download').href = `/downloads/${metadata.filename}`;
  document.querySelector('[data-launcher-version]').textContent = metadata.version;
  document.querySelector('[data-launcher-size]').textContent = `${(metadata.size / 1024 / 1024).toFixed(2)} MiB`;
}).catch(() => { /* The verified release link and size remain available without JS metadata. */ });
