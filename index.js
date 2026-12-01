const { Telegraf, Markup } = require('telegraf');
const http = require('http');
const bot = new Telegraf(process.env.BOT_TOKEN);

const PORT = process.env.PORT || 3000;
http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Bot is alive!');
}).listen(PORT, () => console.log('Server on ' + PORT));

const mainKeyboard = Markup.keyboard([
  ['💵 Наличка', '💳 Безнал', '➖ Долг'],
  ['🧾 Сверка', '🍓 Ягоды', '📋 Товары'],
  ['🏪 Клиенты', '💸 Долги', '🗑 Сброс'],
  ['🍓 Сброс ягод', '🗑 Сброс долгов'],
]).resize();

bot.telegram.setMyCommands([
  { command: 'start', description: 'Показать кнопки' },
  { command: 'sverka', description: 'Сверка за день' },
  { command: 'yagody', description: 'Сколько каждой ягоды продано' },
  { command: 'tovary', description: 'Все товары и цены' },
  { command: 'clients', description: 'Все заведения с особым прайсом' },
  { command: 'dolgi', description: 'Список должников' },
  { command: 'oplata', description: 'Оплата долга: /oplata Мубарак 440' },
  { command: 'del_dolg', description: 'Убрать должника: /del_dolg Мубарак' },
  { command: 'ne_dolg', description: 'Не записывать в должники: /ne_dolg Васаби' },
  { command: 'add', description: 'Добавить товар: /add Киви 450' },
  { command: 'add_zavedenie', description: 'Новое заведение: /add_zavedenie Васаби' },
  { command: 'add_client', description: 'Цена для заведения: /add_client Васаби клубника 250' },
  { command: 'copy_client', description: 'Скопировать прайс: /copy_client Мубарак Тидей' },
  { command: 'add_ice25', description: 'Лёд по 25: /add_ice25 Васаби' },
  { command: 'del', description: 'Удалить товар: /del Киви' },
  { command: 'del_client', description: 'Удалить заведение: /del_client Васаби' },
  { command: 'sbros', description: 'Сбросить только деньги' },
  { command: 'sbros_yagody', description: 'Сбросить только ягоды' },
  { command: 'sbros_all', description: 'Сбросить всё' },
]).catch(()=>{});

const PRICES = {
  'клубника': 270, 'клубники': 270, 'клубнику': 270,
  'малина': 380, 'малины': 380, 'малину': 380,
  'смородина черная': 660, 'черная смородина': 660, 'смородина': 660, 'смородины': 660, 'смородину': 660, 'черной смородины': 660,
  'смородина красная': 310, 'красная смородина': 310, 'красной смородины': 310,
  'облепиха': 360, 'облепихи': 360, 'облепиху': 360,
  'ежевика': 340, 'ежевики': 340, 'вишня': 550, 'вишни': 550,
  'голубика': 590, 'голубики': 590, 'клюква': 620, 'клюквы': 620,
  'черника': 600, 'черники': 600, 'брусника': 580, 'брусники': 580,
  'манго': 600, 'ананас': 500, 'ананаса': 500,
  'маракуйя': 790, 'маракуя': 780, 'маракуйи': 780, 'маракуй': 780, 'маракуйю': 780,
  'мед': 350, 'меда': 350, 'мёд': 350, 'шин лайн': 300, 'шинлайн': 300, 'умут': 280,
  'пюре манго': 580, 'пюре маракуя': 780, 'пюре маракуйи': 780, 'пюре маракуй': 780, 'пюре ананас': 630, 'пюре ананаса': 630,
  'пюре малина': 640, 'пюре малины': 640, 'пюре вишня': 540, 'пюре вишни': 540, 'пюре банан': 570, 'пюре банана': 570,
  'пюре клубника': 480, 'пюре клубники': 480, 'пюре облепиха': 510, 'пюре облепихи': 510, 'пюре черника': 830, 'пюре черники': 830,
  'пюре смородина': 730, 'пюре смородины': 730, 'пюре яблоко': 480, 'пюре яблока': 480,
  'кубик': 30, 'лед': 30, 'лёд': 30, 'льда': 30,
  'краш': 40, 'краша': 40,
};

const CLIENT_PRICES = {
  'вкус востока': { 'клубника': 250, 'клубники': 250, 'малина': 350, 'малины': 350, 'черная смородина': 650, 'смородина': 650, 'смородины': 650, 'красная смородина': 300, 'смородина красная': 300, 'облепиха': 350, 'облепихи': 350, 'ежевика': 330, 'ежевики': 330, 'вишня': 520, 'вишни': 520, 'голубика': 590, 'голубики': 590, 'клюква': 620, 'клюквы': 620, 'маракуйя': 780, 'маракуя': 780, 'маракуйи': 780, 'маракуй': 780, 'манго': 600 },
  'иксиан': { 'клубника': 250, 'клубники': 250, 'малина': 350, 'малины': 350, 'черная смородина': 650, 'смородина': 650, 'смородины': 650, 'красная смородина': 300, 'смородина красная': 300, 'облепиха': 350, 'облепихи': 350, 'ежевика': 330, 'ежевики': 330, 'вишня': 520, 'вишни': 520, 'голубика': 590, 'голубики': 590, 'клюква': 620, 'клюквы': 620, 'маракуйя': 780, 'маракуя': 780, 'маракуйи': 780, 'маракуй': 780, 'манго': 600 },
  'макаронная': { 'клубника': 250, 'клубники': 250, 'малина': 350, 'малины': 350, 'черная смородина': 640, 'смородина': 640, 'смородины': 640, 'ананас': 500, 'ананаса': 500, 'облепиха': 340, 'облепихи': 340, 'клюква': 580, 'клюквы': 580 },
  'ван бакс': { 'клубника': 250, 'клубники': 250, 'малина': 350, 'малины': 350, 'облепиха': 350, 'облепихи': 350, 'мед': 320, 'меда': 320, 'мёд': 320 },
  'ванбакс': { 'клубника': 250, 'клубники': 250, 'малина': 350, 'малины': 350, 'облепиха': 350, 'облепихи': 350, 'мед': 320, 'меда': 320, 'мёд': 320 },
  'мубарак': { 'клубника': 220, 'клубники': 220, 'малина': 340, 'малины': 340, 'черная смородина': 640, 'смородина': 640, 'смородины': 640, 'облепиха': 340, 'облепихи': 340, 'манго': 600, 'маракуйя': 780, 'маракуя': 780, 'маракуйи': 780, 'маракуй': 780 },
};

let ICE_25_KEYWORDS = [
  'мубарак', 'маарек', 'марек',
  'васаби',
  'макарон', 'макароная',
  'куликов',
  'борис',
  'миксология',
  'ванила', 'ваниль',
  'искендер',
  'американо',
  'чокос',
  'старый баку',
  'шашлычная',
  'коко', 'коко джин',
  'тидей',
];

// ===== ДОЛЖНИКИ =====
// debtors = { 'мубарак': { total: 440, items: ['Клубника - 2кг = 440'] } }
// excludeDebtors = клиенты, которых НЕ записываем в должники
let debtors = {};
let excludeDebtors = []; // сюда добавляется через /ne_dolg Васаби

// Если хочешь сразу чтобы кто-то НЕ попадал в должники - впиши его сюда, например:
// let excludeDebtors = ['васаби', 'тидей'];

const CRASH_PRICE = 40;

function cleanWord(s) {
  return (s || '').toLowerCase().replace(/[^а-яa-zё]/g, '').replace(/ё/g, 'е');
}
function levenshtein(a, b) {
  a = cleanWord(a); b = cleanWord(b);
  const m = a.length, n = b.length;
  if (!m) return n; if (!n) return m;
  const dp = Array.from({length: m+1}, (_, i) => [i, ...Array(n).fill(0)]);
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) {
    const cost = a[i-1] === b[j-1] ? 0 : 1;
    let transp = 99;
    if (i > 1 && j > 1 && a[i-1] === b[j-2] && a[i-2] === b[j-1]) transp = dp[i-2][j-2] + 1;
    dp[i][j] = Math.min(dp[i-1][j]+1, dp[i][j-1]+1, dp[i-1][j-1]+cost, transp);
  }
  return dp[m][n];
}
function allowedErrors(len) {
  if (len <= 3) return 0;
  if (len <= 5) return 1;
  if (len <= 8) return 2;
  return 3;
}
function isFuzzyMatch(word, candidate) {
  const w = cleanWord(word), c = cleanWord(candidate);
  if (!w || !c) return false;
  if (w === c) return true;
  if (Math.abs(w.length - c.length) > 2) return false;
  if (c.length <= 5 && w[0] !== c[0]) return false;
  const d = levenshtein(w, c);
  const allow = allowedErrors(Math.max(w.length, c.length));
  if (d <= allow) return true;
  if (w[0] === c[0] && w[w.length-1] === c[c.length-1] && Math.abs(w.length - c.length) <= 1 && d <= allow + 1) return true;
  return false;
}
function fuzzyFind(word, candidates) {
  const w = cleanWord(word);
  if (!w || w.length < 3) return null;
  let best = null, bestDist = 99;
  for (const c of candidates) {
    if (!isFuzzyMatch(w, c)) continue;
    const d = levenshtein(w, cleanWord(c));
    if (d < bestDist) { best = c; bestDist = d; }
  }
  return best;
}
function fuzzyContains(text, keyword) {
  const low = (text || '').toLowerCase();
  if (low.includes(keyword.toLowerCase())) return true;
  const kwWords = keyword.toLowerCase().split(/\s+/);
  const txtWords = low.split(/[\s,\-:\/]+/).filter(Boolean);
  if (kwWords.length === 1) {
    for (const tw of txtWords) if (isFuzzyMatch(tw, kwWords[0])) return true;
    return false;
  }
  let matched = 0;
  for (const kw of kwWords) {
    for (const tw of txtWords) if (isFuzzyMatch(tw, kw)) { matched++; break; }
  }
  return matched === kwWords.length;
}
function isIceWord(text) {
  const low = (text || '').toLowerCase();
  return low.includes('лёд') || low.includes('лед') || low.includes('льда') || low.includes('кубик') || low.includes('гурме') || low.includes('гурмэ');
}
function isCrashWord(text) {
  const low = (text || '').toLowerCase();
  return low.includes('краш') || low.includes('crash');
}

function getIcePrice(line, forcedClient) {
  const combined = ((line || '') + ' ' + (forcedClient || ''));
  for (const k of ICE_25_KEYWORDS) if (fuzzyContains(combined, k)) return 25;
  return 30;
}

function extractClientFuzzy(text) {
  if (!text) return null;
  for (const c of Object.keys(CLIENT_PRICES)) if (fuzzyContains(text, c)) return c;
  return null;
}

// Проверка: надо ли клиента записывать в должники?
function isExcludedFromDebtors(clientName) {
  if (!clientName) return false;
  const low = clientName.toLowerCase();
  for (const ex of excludeDebtors) if (fuzzyContains(low, ex) || fuzzyContains(ex, low)) return true;
  return false;
}

function isIgnoreLine(line) {
  const t = line.trim();
  const low = t.toLowerCase();
  if (/^\+?[\d\s\-()]{9,}$/.test(t)) return true;
  if (/^\+?996/.test(t.replace(/[\s\-()]/g,''))) return true;
  if (/тел|телефон|номер/.test(low)) return true;
  if (/^\s*(к|до|в|на)\s*\d{1,2}[:.]\d{2}/.test(low)) return true;
  if (/^\s*к\s*\d{1,2}\s*$/.test(low)) return true;
  if (/^[^а-яa-z0-9]+$/i.test(t)) return true;
  if (/срочно|пожалуйста|доставка|курьер|позвонить|позвоните/.test(low) && !low.includes('кг') && !low.includes('kg')) return true;
  return false;
}

let day = { nalichka: [], beznal: [], dolg: [] };
let berries = [];
let userMode = {};
let userClient = {};

function extractClient(text) { return extractClientFuzzy(text); }

function tovaryText() {
  const seen = new Set();
  let lines = [];
  for (const [k, v] of Object.entries(PRICES)) {
    const base = k.toLowerCase();
    if (seen.has(base)) continue;
    seen.add(base);
    if (['кубик','лед','лёд','льда','краш','краша'].includes(base)) continue;
    lines.push(`${k} - ${v} сом`);
  }
  lines.push(`Лёд (кубик / гурме) - 30 сом, для списка 25 - 25 сом`);
  lines.push(`Краш - 40 сом для всех`);
  return `📋 ТОВАРЫ И ЦЕНЫ\n\n${lines.join('\n')}\n\nДобавить: /add Киви 450\nДля клиента: /add_client Мубарак киви 400\nУдалить: /del Киви`;
}

function clientsText() {
  let out = `🏪 КЛИЕНТЫ С ОСОБЫМ ПРАЙСОМ\n\n`;
  for (const [client, prices] of Object.entries(CLIENT_PRICES)) {
    const ice = getIcePrice('', client) === 25 ? 'лёд 25' : 'лёд 30';
    const items = Object.entries(prices).map(([k,v]) => `${k} ${v}`).join(', ');
    const excl = isExcludedFromDebtors(client) ? ' (НЕ в должники)' : '';
    out += `${client} (${ice})${excl}\n${items}\n\n`;
  }
  out += `Лёд по 25 также у: ${ICE_25_KEYWORDS.join(', ')}\n`;
  out += `Не записываются в должники: ${excludeDebtors.length ? excludeDebtors.join(', ') : 'никого'}\n\nДобавить заведение: /add_zavedenie Васаби\nДобавить цену: /add_client Васаби клубника 250\nЛёд 25: /add_ice25 Васаби`;
  return out;
}

// ===== ТЕКСТ СПИСКА ДОЛЖНИКОВ =====
function dolgiText() {
  const keys = Object.keys(debtors);
  if (!keys.length) return `💸 ДОЛЖНИКИ\n\nДолжников нет ✅\n\nЧтобы добавить: нажми ➖ Долг и кинь заявку с именем клиента.\nЧтобы убрать: /del_dolg Мубарак\nЧастичная оплата: /oplata Мубарак 500`;
  let total = 0;
  let lines = [];
  for (const k of keys) {
    const d = debtors[k];
    total += d.total;
    lines.push(`${k} - ${d.total} сом\n  ${d.items.join(', ')}`);
  }
  return `💸 ДОЛЖНИКИ\n\n${lines.join('\n\n')}\n\n—————————\nИТОГО ДОЛГ: ${total} сом\n\nОплата: /oplata Мубарак 500\nУбрать: /del_dolg Мубарак\nУбрать всех: нажми 🗑 Сброс долгов`;
}

function findPrice(line, forcedClient) {
  let low = line.toLowerCase();
  let icePrice = getIcePrice(line, forcedClient);
  if (isCrashWord(low)) {
    return { name: 'краш', price: CRASH_PRICE };
  }
  let isBakh = low.includes('бах');
  if (isBakh) {
    let clean = low.replace(/бах/g, '').trim();
    const keysPure = Object.keys(PRICES).filter(k => k.startsWith('пюре')).sort((a,b) => b.length - a.length);
    for (const k of keysPure) {
      let prod = k.replace('пюре ', '');
      if (fuzzyContains(clean, prod)) return { name: `${k} (бах)`, price: PRICES[k] };
    }
    const words = clean.split(/[\s-]+/);
    for (const w of words) {
      const f = fuzzyFind(w, keysPure.map(k => k.replace('пюре ','')));
      if (f) { const full = 'пюре ' + f; return { name: `${full} (бах, исправлено)`, price: PRICES[full] || 580 }; }
    }
  }
  let clientName = extractClient(line) || extractClient(forcedClient);
  if (clientName) {
    const cp = CLIENT_PRICES[clientName];
    const keys = Object.keys(cp).sort((a,b) => b.length - a.length);
    for (const k of keys) if (fuzzyContains(low, k)) return { name: `${clientName} - ${k}`, price: cp[k] };
    const words = low.split(/[\s-]+/);
    for (const w of words) {
      const f = fuzzyFind(w, Object.keys(cp));
      if (f) return { name: `${clientName} - ${f} (исправлено)`, price: cp[f] };
    }
    return { name: `${clientName} - лёд (кубик)`, price: icePrice };
  }
  const keys = Object.keys(PRICES).sort((a,b) => b.length - a.length);
  for (const k of keys) {
    if (k === 'кубик' || k === 'лед' || k === 'лёд' || k === 'льда' || k === 'краш' || k === 'краша') continue;
    if (fuzzyContains(low, k)) return { name: k, price: PRICES[k] };
  }
  const words = low.split(/[\s-]+/);
  for (const w of words) {
    const f = fuzzyFind(w, Object.keys(PRICES));
    if (f && f !== 'кубик' && f !== 'лед' && f !== 'лёд' && f !== 'льда' && f !== 'краш') return { name: `${f} (исправлено)`, price: PRICES[f] };
  }
  if (isIceWord(low)) {
    return { name: 'лёд (кубик)', price: icePrice };
  }
  return { name: 'лёд (кубик)', price: icePrice };
}

function totalOf(arr) { return arr.reduce((s, x) => s + x.total, 0); }

function sverkaText() {
  const n = totalOf(day.nalichka), b = totalOf(day.beznal), d = totalOf(day.dolg);
  const dolgTotal = Object.values(debtors).reduce((s,x) => s + x.total, 0);
  return `🧾 СВЕРКА ЗА ДЕНЬ\n\n💵 Наличка: ${n} сом (${day.nalichka.length} поз.)\n💳 Безнал: ${b} сом (${day.beznal.length} поз.)\n➖ Долг за день: ${d} сом (${day.dolg.length} поз.)\n—————————\n📦 ИТОГО ЗА ДЕНЬ: ${n+b+d} сом\n💸 ВСЕГО ДОЛГОВ: ${dolgTotal} сом\n\nДолжники: /dolgi\nЯгоды: /yagody`;
}

function normalizeName(name) {
  let n = name.toLowerCase();
  for (const c of Object.keys(CLIENT_PRICES)) {
    if (n.startsWith(c + ' - ')) n = n.slice(c.length + 3);
  }
  n = n.replace(' (исправлено)', '').replace(' (бах, исправлено)', '').replace(' (бах)', '').replace('лёд (кубик)', 'лёд').trim();
  const map = {
    'клубники': 'клубника', 'клубнику': 'клубника',
    'малины': 'малина', 'малину': 'малина',
    'смородины': 'смородина', 'смородину': 'смородина',
    'черная смородина': 'смородина черная', 'черной смородины': 'смородина черная',
    'красная смородина': 'смородина красная', 'красной смородины': 'смородина красная',
    'облепихи': 'облепиха', 'облепиху': 'облепиха',
    'ежевики': 'ежевика', 'вишни': 'вишня', 'голубики': 'голубика', 'клюквы': 'клюква',
    'черники': 'черника', 'брусники': 'брусника', 'ананаса': 'ананас',
    'маракуйи': 'маракуйя', 'маракуя': 'маракуйя', 'маракуй': 'маракуйя', 'маракуйю': 'маракуйя',
    'меда': 'мед', 'мёд': 'мед', 'льда': 'лёд', 'лед': 'лёд',
    'краша': 'краш',
    'пюре малины': 'пюре малина', 'пюре вишни': 'пюре вишня', 'пюре банана': 'пюре банан',
    'пюре клубники': 'пюре клубника', 'пюре облепихи': 'пюре облепиха', 'пюре черники': 'пюре черника',
    'пюре смородины': 'пюре смородина', 'пюре яблока': 'пюре яблоко', 'пюре ананаса': 'пюре ананас', 'пюре маракуйи': 'пюре маракуя', 'пюре маракуй': 'пюре маракуя',
  };
  if (map[n]) n = map[n];
  return n;
}

function yagodyText() {
  if (!berries.length) return 'По ягодам еще ничего не продано.\n\nЧтобы обнулить ягоды: /sbros_yagody';
  const groups = {};
  for (const item of berries) {
    const key = normalizeName(item.name);
    if (!groups[key]) groups[key] = { qty: 0, total: 0 };
    groups[key].qty += item.qty;
    groups[key].total += item.total;
  }
  const sorted = Object.entries(groups).sort((a,b) => b[1].qty - a[1].qty);
  let lines = sorted.map(([name, v]) => {
    const pretty = name.charAt(0).toUpperCase() + name.slice(1);
    return `${pretty}: ${v.qty}кг - ${v.total} сом`;
  });
  const totalQty = berries.reduce((s,x) => s + x.qty, 0);
  const totalSum = berries.reduce((s,x) => s + x.total, 0);
  return `🍓 ПРОДАЖИ - ПО ЯГОДАМ\n\n${lines.join('\n')}\n—————————\n📦 Всего: ${totalQty}кг - ${totalSum} сом\n\nЧтобы обнулить только ягоды: /sbros_yagody`;
}

function parseClientAddressLine(line) {
  if (!line.includes(',')) return null;
  const parts = line.split(',');
  const clientPart = parts[0].trim();
  const rest = parts.slice(1).join(',').trim();
  const hasProduct = Object.keys(PRICES).some(k => fuzzyContains(rest, k)) || isCrashWord(rest) || isIceWord(rest);
  return { clientPart, rest, hasProduct, isIceOnly: !hasProduct };
}

// Добавление в должники
function addToDebtors(clientName, lineText, total) {
  if (!clientName) clientName = 'Без имени';
  if (isExcludedFromDebtors(clientName)) return false; // не записываем
  const key = clientName.toLowerCase();
  if (!debtors[key]) debtors[key] = { total: 0, items: [] };
  debtors[key].total += total;
  debtors[key].items.push(`${lineText} = ${total} сом`);
  return true;
}

function addOne(line, type, client) {
  const all = [...line.matchAll(/-?\s*(\d+[.,]?\d*)\s*(кг|kg)?/gi)];
  if (!all.length) return { error: 'нет количества' };
  let withKg = all.filter(x => x[2]);
  let m = withKg.length ? withKg[withKg.length-1] : all[all.length-1];
  const qty = Math.abs(parseFloat(m[1].replace(',', '.')));
  const parsed = parseClientAddressLine(line);
  let effectiveClient = client;
  let effectiveLine = line;
  if (parsed) {
    const foundClient = extractClient(parsed.clientPart) || parsed.clientPart;
    effectiveClient = foundClient;
    if (parsed.isIceOnly) {
      effectiveLine = 'лёд';
    } else {
      effectiveLine = parsed.rest;
    }
  }
  const found = findPrice(effectiveLine, effectiveClient);
  const total = Math.round(qty * found.price);
  const fullLine = effectiveClient ? `${effectiveClient}: ${line}` : line;
  day[type].push({ line: fullLine, qty, name: found.name, price: found.price, total });
  berries.push({ qty, name: found.name, price: found.price, total });
  // Если режим Долг - в должники
  let inDebtors = false;
  if (type === 'dolg') {
    inDebtors = addToDebtors(effectiveClient, line, total);
  }
  return { ok: true, qty, name: found.name, price: found.price, total, typeTotal: totalOf(day[type]), inDebtors, debtorName: effectiveClient };
}

function isClientHeader(line) {
  const t = line.trim();
  if (/кг|kg/i.test(t) && /\d/.test(t)) return false;
  if (t.endsWith(':') && !t.toLowerCase().includes('кг') && !t.toLowerCase().includes('kg')) return true;
  if (/\d/.test(t)) return false;
  if (extractClient(t)) return true;
  if (t.includes(',')) return true;
  return false;
}

bot.start((ctx) => ctx.reply('Привет! Бот сверки.\n\nЖми кнопки внизу 👇\n\n💵 Наличка - потом кидай заявки.\n🧾 Сверка - итог по деньгам\n💸 Долги - кто должен\n🍓 Ягоды - сколько каждой ягоды', mainKeyboard));
bot.command('sverka', (ctx) => ctx.reply(sverkaText(), mainKeyboard));
bot.command('yagody', (ctx) => ctx.reply(yagodyText(), mainKeyboard));
bot.command('prodazhi', (ctx) => ctx.reply(yagodyText(), mainKeyboard));
bot.command('tovary', (ctx) => ctx.reply(tovaryText(), mainKeyboard));
bot.command('clients', (ctx) => ctx.reply(clientsText(), mainKeyboard));
bot.command('dolgi', (ctx) => ctx.reply(dolgiText(), mainKeyboard));
bot.command('sbros', (ctx) => { day = { nalichka: [], beznal: [], dolg: [] }; ctx.reply('Деньги обнулены ✅\nРежим остался - кидай дальше.\nЯгоды и Долги НЕ тронуты.\nДолги сбрасываются только кнопкой 🗑 Сброс долгов', mainKeyboard); });
bot.command('sbros_yagody', (ctx) => { berries = []; ctx.reply('Ягоды обнулены ✅\nДеньги НЕ тронуты.', mainKeyboard); });
bot.command('sbros_dolgi', (ctx) => { debtors = {}; ctx.reply('Все долги обнулены ✅', mainKeyboard); });
bot.command('sbros_all', (ctx) => { day = { nalichka: [], beznal: [], dolg: [] }; berries = []; debtors = {}; ctx.reply('Всё обнулено ✅ Деньги + ягоды + долги.', mainKeyboard); });

// ===== ДОЛЖНИКИ: КОМАНДЫ =====
bot.command('oplata', (ctx) => {
  // /oplata Мубарак 500
  const rest = ctx.message.text.replace(/^\/oplata\s*/i, '').trim();
  const m = rest.match(/^(.+?)\s+(\d+)\s*$/);
  if (!m) return ctx.reply('Пиши так: /oplata Мубарак 500', mainKeyboard);
  const nameRaw = m[1].toLowerCase().trim();
  const sum = parseFloat(m[2]);
  const key = Object.keys(debtors).find(k => fuzzyContains(k, nameRaw) || fuzzyContains(nameRaw, k)) || nameRaw;
  if (!debtors[key]) return ctx.reply(`У ${nameRaw} долга нет.`, mainKeyboard);
  debtors[key].total -= sum;
  debtors[key].items.push(`Оплата -${sum} сом`);
  if (debtors[key].total <= 0) {
    delete debtors[key];
    return ctx.reply(`✅ ${key} - долг закрыт! Убран из списка должников.`, mainKeyboard);
  }
  ctx.reply(`✅ ${key} оплатил ${sum} сом\nОсталось должен: ${debtors[key].total} сом`, mainKeyboard);
});
bot.command('del_dolg', (ctx) => {
  const nameRaw = ctx.message.text.replace(/^\/del_dolg\s*/i, '').trim().toLowerCase();
  if (!nameRaw) return ctx.reply('Пиши так: /del_dolg Мубарак', mainKeyboard);
  const key = Object.keys(debtors).find(k => fuzzyContains(k, nameRaw) || fuzzyContains(nameRaw, k));
  if (!key) return ctx.reply(`Не нашел должника: ${nameRaw}`, mainKeyboard);
  delete debtors[key];
  ctx.reply(`✅ Убран из должников: ${key}`, mainKeyboard);
});
bot.command('ne_dolg', (ctx) => {
  const name = ctx.message.text.replace(/^\/ne_dolg\s*/i, '').trim().toLowerCase();
  if (!name) return ctx.reply('Пиши так: /ne_dolg Васаби', mainKeyboard);
  if (!excludeDebtors.includes(name)) excludeDebtors.push(name);
  // Если он уже в должниках - тоже убрать?
  const key = Object.keys(debtors).find(k => fuzzyContains(k, name));
  if (key) delete debtors[key];
  ctx.reply(`✅ ${name} больше НЕ будет записываться в должники.\nЕго заявки в режиме Долг будут считаться в деньгах, но не в списке должников.\nВернуть: /dolg_da ${name}`, mainKeyboard);
});
bot.command('dolg_da', (ctx) => {
  const name = ctx.message.text.replace(/^\/dolg_da\s*/i, '').trim().toLowerCase();
  excludeDebtors = excludeDebtors.filter(e => e !== name);
  ctx.reply(`✅ ${name} снова будет записываться в должники.`, mainKeyboard);
});
bot.command('spisok_ne_dolg', (ctx) => {
  ctx.reply(`Клиенты, которых НЕ записываем в должники:\n${excludeDebtors.length ? excludeDebtors.join(', ') : 'никого'}\n\nДобавить: /ne_dolg Васаби\nУбрать из этого списка: /dolg_da Васаби`, mainKeyboard);
});

bot.command('add', (ctx) => {
  const args = ctx.message.text.replace(/^\/add\s*/i, '').trim().split(/\s+/);
  const price = parseFloat(args.pop());
  const name = args.join(' ').toLowerCase().trim();
  if (!name || isNaN(price)) return ctx.reply('Пиши так: /add Киви 450', mainKeyboard);
  PRICES[name] = price;
  ctx.reply(`✅ Добавлено: ${name} - ${price} сом\nТеперь можно кидать: ${name} - 2кг`, mainKeyboard);
});
bot.command('add_zavedenie', (ctx) => {
  const name = ctx.message.text.replace(/^\/add_zavedenie\s*/i, '').trim().toLowerCase();
  if (!name) return ctx.reply('Пиши так: /add_zavedenie Васаби', mainKeyboard);
  if (CLIENT_PRICES[name]) return ctx.reply(`Заведение ${name} уже есть. Добавь ему цены: /add_client ${name} клубника 250`, mainKeyboard);
  CLIENT_PRICES[name] = {};
  ctx.reply(`✅ Заведение создано: ${name}\nТеперь добавь ему цены:\n/add_client ${name} клубника 250\n/add_client ${name} малина 350\nЕсли лёд по 25: /add_ice25 ${name}`, mainKeyboard);
});
bot.command('copy_client', (ctx) => {
  const rest = ctx.message.text.replace(/^\/copy_client\s*/i, '').trim();
  const parts = rest.split(/\s+/);
  if (parts.length < 2) return ctx.reply('Пиши так: /copy_client Мубарак НовоеЗаведение', mainKeyboard);
  const from = parts[0].toLowerCase();
  const to = parts.slice(1).join(' ').toLowerCase();
  const fromKey = Object.keys(CLIENT_PRICES).find(c => c === from) || extractClientFuzzy(from);
  if (!fromKey) return ctx.reply(`Не нашел заведение: ${from}`, mainKeyboard);
  CLIENT_PRICES[to] = { ...CLIENT_PRICES[fromKey] };
  ctx.reply(`✅ Скопировано: прайс ${fromKey} -> ${to}\nТеперь можешь менять цены: /add_client ${to} клубника 240`, mainKeyboard);
});
bot.command('add_client', (ctx) => {
  const rest = ctx.message.text.replace(/^\/add_client\s*/i, '').trim();
  const m = rest.match(/^(.+?)\s+(.+?)\s+(\d+)\s*$/);
  if (!m) return ctx.reply('Пиши так: /add_client Мубарак киви 400', mainKeyboard);
  const clientRaw = m[1].toLowerCase().trim();
  const prodRaw = m[2].toLowerCase().trim();
  const price = parseFloat(m[3]);
  let clientKey = Object.keys(CLIENT_PRICES).find(c => c === clientRaw) || extractClientFuzzy(clientRaw) || clientRaw;
  if (!CLIENT_PRICES[clientKey]) {
    CLIENT_PRICES[clientKey] = {};
  }
  CLIENT_PRICES[clientKey][prodRaw] = price;
  ctx.reply(`✅ Для клиента ${clientKey}: ${prodRaw} - ${price} сом`, mainKeyboard);
});
bot.command('add_ice25', (ctx) => {
  const name = ctx.message.text.replace(/^\/add_ice25\s*/i, '').trim().toLowerCase();
  if (!name) return ctx.reply('Пиши так: /add_ice25 Васаби', mainKeyboard);
  if (!ICE_25_KEYWORDS.includes(name)) ICE_25_KEYWORDS.push(name);
  ctx.reply(`✅ ${name} - теперь лёд по 25 сом\nКраш всё равно по 40 для всех.`, mainKeyboard);
});
bot.command('del_ice25', (ctx) => {
  const name = ctx.message.text.replace(/^\/del_ice25\s*/i, '').trim().toLowerCase();
  ICE_25_KEYWORDS = ICE_25_KEYWORDS.filter(k => k !== name);
  ctx.reply(`✅ ${name} - теперь лёд по 30 сом`, mainKeyboard);
});
bot.command('del', (ctx) => {
  const name = ctx.message.text.replace(/^\/del\s*/i, '').trim().toLowerCase();
  if (!name) return ctx.reply('Пиши так: /del Киви', mainKeyboard);
  if (PRICES[name]) { delete PRICES[name]; return ctx.reply(`✅ Удалено: ${name}`, mainKeyboard); }
  return ctx.reply(`Не нашел товар: ${name}`, mainKeyboard);
});
bot.command('del_client', (ctx) => {
  const name = ctx.message.text.replace(/^\/del_client\s*/i, '').trim().toLowerCase();
  if (!name) return ctx.reply('Пиши так: /del_client Васаби', mainKeyboard);
  if (CLIENT_PRICES[name]) { delete CLIENT_PRICES[name]; return ctx.reply(`✅ Заведение удалено: ${name}`, mainKeyboard); }
  return ctx.reply(`Не нашел заведение: ${name}`, mainKeyboard);
});

bot.on('text', (ctx) => {
  const userId = ctx.from.id;
  const text = ctx.message.text.trim();
  const low = text.toLowerCase();

  if (['ayy','ау','ауу','привет','hello','hi','ку','эй','ты тут','ты здесь','ало','алло'].includes(low)) {
    return ctx.reply('Я тут ✅\nЖми кнопку внизу 👇\n💵 Наличка / 💳 Безнал / ➖ Долг', mainKeyboard);
  }

  if (low.includes('наличка')) { userMode[userId] = 'nalichka'; userClient[userId] = null; return ctx.reply('✅ Режим: НАЛИЧКА\nКидай заявки по одной.', mainKeyboard); }
  if (low.includes('безнал')) { userMode[userId] = 'beznal'; userClient[userId] = null; return ctx.reply('✅ Режим: БЕЗНАЛ\nКидай заявки по одной.', mainKeyboard); }
  if (low.includes('долг') && !low.includes('долги') && !low.includes('сброс долгов')) { userMode[userId] = 'dolg'; userClient[userId] = null; return ctx.reply('✅ Режим: ДОЛГ\nКидай заявки с именем клиента - он попадет в список должников.\nПосмотреть должников: нажми 💸 Долги', mainKeyboard); }

  if (low.includes('сброс долгов')) { debtors = {}; return ctx.reply('Все долги обнулены ✅', mainKeyboard); }
  if (low.includes('сброс ягод') || low.includes('сброс ягоды')) { berries = []; return ctx.reply('Ягоды обнулены ✅ Деньги не тронуты.', mainKeyboard); }
  if (low.includes('сброс')) { day = { nalichka: [], beznal: [], dolg: [] }; return ctx.reply('Деньги обнулены ✅ Режим остался - кидай дальше.\nЯгоды и Долги НЕ тронуты.', mainKeyboard); }
  if (low.includes('сверка')) return ctx.reply(sverkaText(), mainKeyboard);
  if (low.includes('долги') || low.includes('должники')) return ctx.reply(dolgiText(), mainKeyboard);
  if (low.includes('ягоды') || low.includes('по ягодам') || low.includes('продажи')) return ctx.reply(yagodyText(), mainKeyboard);
  if (low.includes('товары')) return ctx.reply(tovaryText(), mainKeyboard);
  if (low.includes('клиенты') || low.includes('заведения')) return ctx.reply(clientsText(), mainKeyboard);

  // Быстрая оплата текстом: "Мубарак оплатил 500" или "оплата Мубарак 500"
  if (low.includes('оплатил') || low.startsWith('оплата')) {
    const m = text.match(/(\d+)\s*$/);
    const namePart = text.replace(/оплатил|оплата/gi, '').replace(/\d+/g, '').trim();
    if (m && namePart) {
      const sum = parseFloat(m[1]);
      const key = Object.keys(debtors).find(k => fuzzyContains(k, namePart) || fuzzyContains(namePart, k));
      if (!key) return ctx.reply(`У ${namePart} долга нет.`, mainKeyboard);
      debtors[key].total -= sum;
      if (debtors[key].total <= 0) { delete debtors[key]; return ctx.reply(`✅ ${key} - долг закрыт! Убран из списка.`, mainKeyboard); }
      return ctx.reply(`✅ ${key} оплатил ${sum} сом\nОсталось: ${debtors[key].total} сом`, mainKeyboard);
    }
  }

  if (low.startsWith('добавить ') || low.startsWith('добавь ')) {
    const rest = text.replace(/^добавить\s+/i, '').replace(/^добавь\s+/i, '').trim();
    const parts = rest.split(/\s+/);
    const price = parseFloat(parts.pop());
    const name = parts.join(' ').toLowerCase().trim();
    if (!name || isNaN(price)) return ctx.reply('Пиши так: добавить Киви 450', mainKeyboard);
    PRICES[name] = price;
    return ctx.reply(`✅ Добавлено: ${name} - ${price} сом`, mainKeyboard);
  }
  if (low.startsWith('сдал')) {
    const m = text.match(/(\d+)/);
    if (!m) return ctx.reply('Напиши: Сдал 12000', mainKeyboard);
    const sdal = parseInt(m[1]);
    const nuzhno = totalOf(day.nalichka);
    const razn = sdal - nuzhno;
    if (razn === 0) return ctx.reply(`✅ Сошлось! Сдал ${sdal}, нужно ${nuzhno}.`, mainKeyboard);
    if (razn < 0) return ctx.reply(`❌ Не хватает: ${Math.abs(razn)} сом\nСдал: ${sdal}\nНужно: ${nuzhno}`, mainKeyboard);
    return ctx.reply(`⚠️ Лишнее: +${razn} сом\nСдал: ${sdal}\nНужно: ${nuzhno}`, mainKeyboard);
  }
  const mode = userMode[userId];
  if (!mode) return ctx.reply('Жми кнопку внизу 👇\n💵 Наличка / 💳 Безнал / ➖ Долг', mainKeyboard);
  if (text.includes('\n')) {
    const lines = text.split('\n').map(s => s.trim()).filter(Boolean);
    let startIdx = 0;
    if (/^(наличка|безнал|долг)/i.test(lines[0])) startIdx = 1;
    let currentClient = userClient[userId] || null;
    let msgs = [];
    let notes = [];
    let orderTotal = 0;
    for (let i = startIdx; i < lines.length; i++) {
      const line = lines[i];
      if (isClientHeader(line)) {
        currentClient = line.replace(':', '').trim();
        userClient[userId] = currentClient;
        msgs.push(`📍 ${currentClient}:`);
        continue;
      }
      if (isIgnoreLine(line)) { notes.push(line); continue; }
      const r = addOne(line, mode, currentClient);
      if (r.error) msgs.push(`⚠️ ${r.error}`);
      else {
        let extra = '';
        if (mode === 'dolg') {
          if (r.inDebtors) extra = ` 💸 в должники: ${r.debtorName} должен теперь ${debtors[r.debtorName.toLowerCase()]?.total || r.total} сом`;
          else extra = ` (не в должники)`;
        }
        msgs.push(`  ${line} = ${r.total} сом (${r.qty}кг x ${r.price} - ${r.name})${extra}`);
        orderTotal += r.total;
      }
    }
    let out = msgs.join('\n') + `\n\nСумма этой заявки: ${orderTotal} сом\nИтого ${mode}: ${totalOf(day[mode])} сом`;
    if (notes.length) out += `\n📝 Заметка (не считалось): ${notes.join(', ')}`;
    return ctx.reply(out, mainKeyboard);
  }
  if (isIgnoreLine(text)) return ctx.reply(`📝 Понял, заметка: ${text}\nНе считал как товар.`, mainKeyboard);
  if (isClientHeader(text)) {
    const c = text.replace(':', '').trim();
    userClient[userId] = c;
    return ctx.reply(`📍 Клиент: ${c}\nКидай теперь его товары по одному.`, mainKeyboard);
  }
  const r = addOne(text, mode, userClient[userId]);
  if (r.error) return ctx.reply(`⚠️ ${r.error}`, mainKeyboard);
  const names = { nalichka: 'Наличка', beznal: 'Безнал', dolg: 'Долг' };
  let extra = '';
  if (mode === 'dolg') {
    if (r.inDebtors) extra = `\n💸 В должники: ${r.debtorName} должен теперь ${debtors[r.debtorName.toLowerCase()]?.total} сом`;
    else extra = `\n(не в должники - этот клиент в списке исключений)`;
  }
  ctx.reply(`✅ ${text} = ${r.total} сом (${r.qty}кг x ${r.price} - ${r.name})\nИтого ${names[mode]}: ${r.typeTotal} сом${extra}`, mainKeyboard);
});

bot.catch((err) => console.log('Ошибка бота:', err.message));
bot.launch().then(() => console.log('Bot started!'));
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
