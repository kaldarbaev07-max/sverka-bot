const http = require('http');
const PORT = process.env.PORT || 10000;
http.createServer((req,res)=>{res.writeHead(200);res.end('OK')}).listen(PORT, ()=>console.log('Server on '+PORT));
const { Telegraf } = require('telegraf');
const bot = new Telegraf(process.env.BOT_TOKEN);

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
  'мед': 350, 'меда': 350, 'мёд': 350,
  'шин лайн': 300, 'шинлайн': 300, 'шин': 300, 'шина': 300, 'шину': 300,
  'мороженое шин': 300, 'мороженое шинлайн': 300, 'мороженое шин лайн': 300,
  'шинлайн мороженое': 300, 'шин лайн мороженое': 300, 'мороженое': 300, 'мороженое шин лайн': 300,
  'умут': 280,
  'пюре манго': 580, 'пюре маракуя': 780, 'пюре маракуйи': 780, 'пюре маракуй': 780, 'пюре ананас': 630, 'пюре ананаса': 630,
  'пюре малина': 640, 'пюре малины': 640, 'пюре вишня': 540, 'пюре вишни': 540, 'пюре банан': 570, 'пюре банана': 570,
  'пюре клубника': 480, 'пюре клубники': 480, 'пюре облепиха': 510, 'пюре облепихи': 510, 'пюре черника': 830, 'пюре черники': 830,
  'пюре смородина': 730, 'пюре смородины': 730, 'пюре яблоко': 480, 'пюре яблока': 480,
  'кубик': 30, 'лед': 30, 'лёд': 30, 'льда': 30,
};

const CLIENT_ALIASES = {
  'вкус востока': ['вкус востока', 'вкусвостока', 'вкус восток', 'фкус востока', 'вкус востака', 'вкус востоко', 'вкус востокаа', 'фкус восток', 'вкус востокк'],
  'иксиан': ['иксиан', 'иксианн', 'ксиан', 'икссиан', 'иксиян'],
  'макаронная': ['макаронная', 'макароная', 'макаронна', 'макароннаяя', 'макароннная', 'мокаронная'],
  'ван бакс': ['ван бакс', 'ванбакс', 'ван баксс', 'ванбаксс'],
  'мубарак': ['мубарак', 'мубаракк', 'муборак', 'маарек', 'марек', 'мобарак'],
  'трюфель': ['трюфель', 'труфель', 'трюфел', 'трюфельь', 'труффель', 'трюфэль', 'труфел'],
  'парк паб': ['парк паб', 'паркпаб', 'парк пуб', 'парк пабб'],
  'васаби': ['васаби', 'всаби', 'васабби', 'восаби', 'васаби алам', 'васаби аламедин', 'всаби аламедин', 'васаби аламидин', 'всаби алам'],
  'тидей': ['тидей', 'тидэй', 'тидейй', 'тидэйй', 'тиди'],
  'куликов': ['куликов', 'куликовв', 'куликоф'],
  'борис': ['борис', 'барис', 'борисс', 'боррис'],
  'миксология': ['миксология', 'миксологияя', 'миксологиа'],
  'ваниль': ['ваниль', 'ванила', 'ванильь', 'ванил'],
  'искендер': ['искендер', 'искандер', 'искендерр'],
  'американо': ['американо', 'американоо'],
  'чокос': ['чокос', 'чокосс'],
  'старый баку': ['старый баку', 'старый бакуу'],
  'шашлычная': ['шашлычная', 'шашлычнаяя', 'шашлычна'],
  'коко': ['коко', 'кокоо', 'коко джин', 'кокоджин'],
};

const CLIENT_PRICES = {
  'вкус востока': { 'клубника': 250, 'малина': 350, 'смородина': 650, 'смородина красная': 300, 'облепиха': 350, 'ежевика': 330, 'вишня': 520, 'голубика': 590, 'клюква': 620, 'маракуйя': 780, 'манго': 600 },
  'иксиан': { 'клубника': 250, 'малина': 350, 'смородина': 650, 'смородина красная': 300, 'облепиха': 350, 'ежевика': 330, 'вишня': 520, 'голубика': 590, 'клюква': 620, 'маракуйя': 780, 'манго': 600 },
  'макаронная': { 'клубника': 250, 'малина': 350, 'смородина': 640, 'ананас': 500, 'облепиха': 340, 'клюква': 580 },
  'ван бакс': { 'клубника': 250, 'малина': 350, 'облепиха': 350, 'мед': 320, 'меда': 320, 'мёд': 320 },
  'мубарак': { 'клубника': 220, 'малина': 340, 'смородина': 640, 'облепиха': 340, 'манго': 600, 'маракуйя': 780 },
};

const ICE_25_CLIENTS = ['мубарак', 'васаби', 'макаронная', 'куликов', 'борис', 'миксология', 'ваниль', 'искендер', 'американо', 'чокос', 'старый баку', 'шашлычная', 'коко', 'тидей'];
// АДРЕСА - НЕ ЗАВЕДЕНИЯ И НЕ ТОВАР. Игнорируем после запятой.
const ADDRESS_WORDS = ['джал', 'азия молл', 'азия', 'молл', 'политех', 'сухэ батора', 'сухэ', 'батора', 'юнусалиева', 'томми молл', 'томми', 'панфилова', 'куржун', 'мадиева', 'магистраль', 'жукеева', 'пудовкина', 'ахунбаева', 'манаса', 'московская', 'эркиндик', 'алам', 'аламедин', 'аламидин', 'скай', '1эт', '1 эт', 'эт'];

function nowDate() {
  return new Date().toLocaleString('ru-RU', { timeZone: 'Asia/Bishkek', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
}
function clientPart(text) {
  if (!text) return '';
  return (text || '').split(',')[0].trim();
}
function parseClientProduct(line) {
  if (!line || !line.includes(',')) return null;
  const idx = line.indexOf(',');
  const left = line.slice(0, idx).trim();
  const right = line.slice(idx + 1).trim();
  if (!left || !right) return null;
  if (!/\d/.test(right)) return null;
  return { client: left, product: right };
}
function cleanWord(s) { return (s || '').toLowerCase().replace(/[^а-яa-zё]/g, '').replace(/ё/g, 'е'); }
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
function allowedErrors(len) { if (len <= 3) return 0; if (len <= 5) return 1; if (len <= 8) return 2; return 3; }
function isFuzzyMatch(word, candidate) {
  const w = cleanWord(word), c = cleanWord(candidate);
  if (!w || !c) return false;
  if (w === c) return true;
  if (Math.max(w.length, c.length) <= 3) return false;
  if ((w.includes(c) || c.includes(w)) && Math.abs(w.length - c.length) <= 1) return true;
  const d = levenshtein(w, c);
  const allow = allowedErrors(Math.max(w.length, c.length));
  if (d <= allow) return true;
  return false;
}
function fuzzyFind(word, candidates) {
  const w = cleanWord(word);
  if (!w || w.length <= 3) return null;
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
  for (const kw of kwWords) { for (const tw of txtWords) if (isFuzzyMatch(tw, kw)) { matched++; break; } }
  return matched === kwWords.length;
}
function getIcePrice(line, forcedClient) {
  const fc = (forcedClient || '').toLowerCase();
  for (const k of ICE_25_CLIENTS) {
    if (fc.includes(k)) return 25;
    const aliases = CLIENT_ALIASES[k] || [];
    for (const a of aliases) if (fc.includes(a)) return 25;
  }
  const lineClient = clientPart(line || '').toLowerCase();
  for (const k of ICE_25_CLIENTS) {
    if (lineClient.includes(k)) return 25;
    const aliases = CLIENT_ALIASES[k] || [];
    for (const a of aliases) if (lineClient.includes(a)) return 25;
  }
  return 30;
}
function extractClientFuzzy(text) {
  if (!text) return null;
  const searchText = clientPart(text);
  const low = searchText.toLowerCase();
  for (const [correct, aliases] of Object.entries(CLIENT_ALIASES)) {
    if (low.includes(correct)) return correct;
    for (const a of aliases) if (low.includes(a)) return correct;
  }
  for (const [correct, aliases] of Object.entries(CLIENT_ALIASES)) {
    for (const a of aliases) if (fuzzyContains(searchText, a)) return correct;
    if (fuzzyContains(searchText, correct)) return correct;
  }
  for (const c of Object.keys(CLIENT_PRICES)) if (fuzzyContains(searchText, c)) return c;
  return null;
}
function isIgnoreLine(line) {
  const t = line.trim(); const low = t.toLowerCase();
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
let userState = {};
function getState(userId) {
  if (!userState[userId]) userState[userId] = { mode: null, client: null };
  return userState[userId];
}
function totalOf(arr) { return arr.reduce((s, x) => s + x.total, 0); }
function sverkaText() {
  const n = totalOf(day.nalichka), b = totalOf(day.beznal), d = totalOf(day.dolg);
  let out = `🧾 *СВЕРКА ЗА ДЕНЬ*\n\n💵 Наличка: ${n} сом (${day.nalichka.length} поз.)\n💳 Безнал: ${b} сом (${day.beznal.length} поз.)\n➖ Долг: ${d} сом (${day.dolg.length} поз.)\n—————————\n📦 ИТОГО: *${n+b+d} сом*\n\n`;
  const all = [
    ...day.nalichka.map(x => ({...x, type: '💵'})),
    ...day.beznal.map(x => ({...x, type: '💳'})),
    ...day.dolg.map(x => ({...x, type: '➖'})),
  ];
  if (all.length) {
    out += `*Заявки:*\n`;
    out += all.map(x => `${x.type} ${x.date} - ${x.line} = ${x.total} сом`).join('\n');
  }
  out += `\n\nНапиши /yagody - сколько каждой ягоды продано`;
  return out;
}
function normalizeName(name) {
  let n = name.toLowerCase();
  for (const c of Object.keys(CLIENT_PRICES)) { if (n.startsWith(c + ' - ')) n = n.slice(c.length + 3); }
  for (const c of Object.keys(CLIENT_ALIASES)) { if (n.startsWith(c + ' - ')) n = n.slice(c.length + 3); }
  n = n.replace(' (исправлено)', '').replace(' (бах, исправлено)', '').replace(' (бах)', '').replace('лёд (кубик)', 'лёд').trim();
  const map = { 'клубники': 'клубника', 'клубнику': 'клубника', 'малины': 'малина', 'малину': 'малина', 'смородины': 'смородина', 'смородину': 'смородина', 'черная смородина': 'смородина черная', 'черной смородины': 'смородина черная', 'красная смородина': 'смородина красная', 'красной смородины': 'смородина красная', 'облепихи': 'облепиха', 'облепиху': 'облепиха', 'ежевики': 'ежевика', 'вишни': 'вишня', 'голубики': 'голубика', 'клюквы': 'клюква', 'черники': 'черника', 'брусники': 'брусника', 'ананаса': 'ананас', 'маракуйи': 'маракуйя', 'маракуя': 'маракуйя', 'маракуй': 'маракуйя', 'маракуйю': 'маракуйя', 'меда': 'мед', 'мёд': 'мед', 'льда': 'лёд', 'лед': 'лёд', 'пюре малины': 'пюре малина', 'пюре вишни': 'пюре вишня', 'пюре банана': 'пюре банан', 'пюре клубники': 'пюре клубника', 'пюре облепихи': 'пюре облепиха', 'пюре черники': 'пюре черника', 'пюре смородины': 'пюре смородина', 'пюре яблока': 'пюре яблоко', 'пюре ананаса': 'пюре ананас', 'пюре маракуйи': 'пюре маракуя', 'пюре маракуй': 'пюре маракуя', 'мороженое шин': 'шин лайн', 'мороженое шинлайн': 'шин лайн', 'мороженое шин лайн': 'шин лайн', 'шинлайн мороженое': 'шин лайн', 'шин': 'шин лайн', 'мороженое': 'шин лайн', 'шин лайн': 'шин лайн', 'шинлайн': 'шин лайн' };
  if (map[n]) n = map[n];
  return n;
}
function yagodyText() {
  if (!berries.length) return 'По ягодам еще ничего не продано.\n\nЧтобы обнулить ягоды: /sbros_yagody';
  const groups = {};
  for (const item of berries) {
    const key = normalizeName(item.name);
    if (!groups[key]) groups[key] = { qty: 0, total: 0 };
    groups[key].qty += item.qty; groups[key].total += item.total;
  }
  const sorted = Object.entries(groups).sort((a,b) => b[1].qty - a[1].qty);
  let lines = sorted.map(([name, v]) => { const pretty = name.charAt(0).toUpperCase() + name.slice(1); return `${pretty}: ${v.qty}кг - ${v.total} сом`; });
  const totalQty = berries.reduce((s,x) => s + x.qty, 0);
  const totalSum = berries.reduce((s,x) => s + x.total, 0);
  return `🍓 *ПРОДАЖИ - ПО ЯГОДАМ*\n\n${lines.join('\n')}\n—————————\n📦 Всего: *${totalQty}кг - ${totalSum} сом*\n\nЧтобы обнулить только ягоды: /sbros_yagody`;
}
function findPrice(line, forcedClient) {
  let low = line.toLowerCase();
  let icePrice = getIcePrice(line, forcedClient);
  if (fuzzyContains(low, 'мороженое шин лайн') || fuzzyContains(low, 'мороженое шинлайн') || fuzzyContains(low, 'мороженое шин') || fuzzyContains(low, 'шин лайн') || fuzzyContains(low, 'шинлайн')) {
    return { name: 'шин лайн', price: 300 };
  }
  const wordsShin = low.split(/[\s,\-:\/]+/).filter(Boolean);
  for (const w of wordsShin) {
    if (isFuzzyMatch(w, 'шин') || isFuzzyMatch(w, 'шинлайн') || isFuzzyMatch(w, 'мороженое')) {
      return { name: 'шин лайн', price: 300 };
    }
  }
  let isBakh = fuzzyContains(low, 'бах') || low.includes('бах');
  if (isBakh) {
    let clean = low.replace(/бах/g, '').trim();
    const keysPure = Object.keys(PRICES).filter(k => k.startsWith('пюре')).sort((a,b) => b.length - a.length);
    for (const k of keysPure) { let prod = k.replace('пюре ', ''); if (fuzzyContains(clean, prod)) return { name: `${k} (бах)`, price: PRICES[k] }; }
    const words = clean.split(/[\s-]+/);
    for (const w of words) { const f = fuzzyFind(w, keysPure.map(k => k.replace('пюре ',''))); if (f) { const full = 'пюре ' + f; return { name: `${full} (бах, исправлено)`, price: PRICES[full] || 580 }; } }
  }
  let clientName = extractClientFuzzy(line) || extractClientFuzzy(forcedClient);
  if (clientName) {
    const cp = CLIENT_PRICES[clientName] || {};
    const keys = Object.keys(cp).sort((a,b) => b.length - a.length);
    for (const k of keys) if (fuzzyContains(low, k)) return { name: `${clientName} - ${k}`, price: cp[k] };
    const words = low.split(/[\s-]+/);
    for (const w of words) { const f = fuzzyFind(w, Object.keys(cp)); if (f) return { name: `${clientName} - ${f} (исправлено)`, price: cp[f] }; }
    const keysAll = Object.keys(PRICES).sort((a,b) => b.length - a.length);
    for (const k of keysAll) { if (k === 'кубик' || k === 'лед' || k === 'лёд' || k === 'льда') continue; if (fuzzyContains(low, k)) return { name: `${clientName} - ${k}`, price: PRICES[k] }; }
    for (const w of words) { const f = fuzzyFind(w, Object.keys(PRICES)); if (f) return { name: `${clientName} - ${f} (исправлено)`, price: PRICES[f] }; }
    // Товар не указан, только адрес + кг - значит лёд. Джал тут - адрес, а не товар.
    return { name: `${clientName} - лёд (кубик)`, price: icePrice };
  }
  if (fuzzyContains(low, 'лёд') || fuzzyContains(low, 'лед') || fuzzyContains(low, 'кубик') || fuzzyContains(low, 'гурме') || fuzzyContains(low, 'гурмэ') || fuzzyContains(low, 'льда')) return { name: 'лёд (кубик)', price: icePrice };
  const keys = Object.keys(PRICES).sort((a,b) => b.length - a.length);
  for (const k of keys) { if (k === 'кубик' || k === 'лед' || k === 'лёд' || k === 'льда') continue; if (fuzzyContains(low, k)) return { name: k, price: PRICES[k] }; }
  const words = low.split(/[\s-]+/);
  for (const w of words) { const f = fuzzyFind(w, Object.keys(PRICES)); if (f) return { name: `${f} (исправлено)`, price: PRICES[f] }; }
  return { name: 'лёд (кубик)', price: icePrice };
}
function addOne(line, type, client) {
  const all = [...line.matchAll(/(\d+[.,]?\d*)\s*(кг|kg)?/gi)];
  if (!all.length) return { error: 'нет количества' };
  let withKg = all.filter(x => x[2]);
  let m = withKg.length ? withKg[withKg.length-1] : all[all.length-1];
  const qty = parseFloat(m[1].replace(',', '.'));
  const found = findPrice(line, client);
  const total = Math.round(qty * found.price);
  const date = nowDate();
  const fullLine = client ? `${client}: ${line}` : line;
  day[type].push({ line: fullLine, qty, name: found.name, price: found.price, total, date });
  berries.push({ qty, name: found.name, price: found.price, total, date });
  return { ok: true, qty, name: found.name, price: found.price, total, date, typeTotal: totalOf(day[type]) };
}
function isClientHeader(line) {
  const t = line.trim();
  if (t.endsWith(':') && !t.toLowerCase().includes('кг') && !t.toLowerCase().includes('kg')) return true;
  if (/\d/.test(t)) return false;
  if (extractClientFuzzy(t)) return true;
  if (t.includes(',')) return true;
  return false;
}

bot.start((ctx) => ctx.reply('Привет! Бот сверки.\n\nНапиши: наличка\nПотом кидай заявки.\n\n/sverka - итог по деньгам\n/yagody - итог по ягодам\n/sbros - сбросить только деньги\n/sbros_yagody - сбросить только ягоды\n/sbros_all - сбросить всё'));
bot.command('sverka', (ctx) => ctx.replyWithMarkdown(sverkaText()));
bot.command('yagody', (ctx) => ctx.replyWithMarkdown(yagodyText()));
bot.command('prodazhi', (ctx) => ctx.replyWithMarkdown(yagodyText()));
bot.command('sbros', (ctx) => { day = { nalichka: [], beznal: [], dolg: [] }; userState[ctx.from.id] = { mode: null, client: null }; ctx.reply('Деньги обнулены ✅\nЯгоды НЕ тронуты.'); });
bot.command('sbros_yagody', (ctx) => { berries = []; ctx.reply('Ягоды обнулены ✅\nДеньги НЕ тронуты.'); });
bot.command('sbros_all', (ctx) => { day = { nalichka: [], beznal: [], dolg: [] }; berries = []; userState = {}; ctx.reply('Всё обнулено ✅ Деньги + ягоды.'); });

bot.on('text', (ctx) => {
  const userId = ctx.from.id;
  const st = getState(userId);
  const text = ctx.message.text.trim();
  const low = text.toLowerCase();
  if (low.includes('наличка')) { st.mode = 'nalichka'; st.client = null; return ctx.reply('✅ Режим: НАЛИЧКА\nКидай заявки по одной.'); }
  if (low.includes('безнал')) { st.mode = 'beznal'; st.client = null; return ctx.reply('✅ Режим: БЕЗНАЛ\nКидай заявки по одной.'); }
  if (low.includes('долг')) { st.mode = 'dolg'; st.client = null; return ctx.reply('✅ Режим: ДОЛГ\nКидай заявки по одной.'); }
  if (low.includes('сверка') || low === '/sverka') return ctx.replyWithMarkdown(sverkaText());
  if (low.includes('ягоды') || low.includes('по ягодам') || low.includes('продажи') || low === '/yagody' || low === '/prodazhi') return ctx.replyWithMarkdown(yagodyText());
  if (low.includes('сброс') && low.includes('ягод')) { berries = []; return ctx.reply('Ягоды обнулены ✅ Деньги не тронуты.'); }
  if (low.includes('сброс') && low.includes('все')) { day = { nalichka: [], beznal: [], dolg: [] }; berries = []; userState = {}; return ctx.reply('Всё обнулено ✅'); }
  if (low.includes('сброс')) { day = { nalichka: [], beznal: [], dolg: [] }; st.mode = null; st.client = null; return ctx.reply('Деньги обнулены ✅ Ягоды не тронуты.'); }
  if (low.startsWith('сдал') || low.includes('сдал')) {
    const m = text.match(/(\d+)/);
    if (!m) return ctx.reply('Напиши: Сдал 12000');
    const sdal = parseInt(m[1]);
    const nuzhno = totalOf(day.nalichka);
    const razn = sdal - nuzhno;
    if (razn === 0) return ctx.reply(`✅ Сошлось! Сдал ${sdal}, нужно ${nuzhno}.`);
    if (razn < 0) return ctx.reply(`❌ Не хватает: ${Math.abs(razn)} сом\nСдал: ${sdal}\nНужно: ${nuzhno}`);
    return ctx.reply(`⚠️ Лишнее: +${razn} сом\nСдал: ${sdal}\nНужно: ${nuzhno}`);
  }
  const mode = st.mode;
  if (!mode) return ctx.reply('Сначала напиши: наличка / безнал / долг');
  if (text.includes('\n')) {
    const lines = text.split('\n').map(s => s.trim()).filter(Boolean);
    let startIdx = 0;
    if (/^(наличка|безнал|долг)/i.test(lines[0]) || lines[0].toLowerCase().includes('наличка') || lines[0].toLowerCase().includes('безнал') || lines[0].toLowerCase().includes('долг')) startIdx = 1;
    let currentClient = st.client || null;
    let msgs = []; let notes = []; let orderTotal = 0;
    for (let i = startIdx; i < lines.length; i++) {
      const line = lines[i];
      const cp = parseClientProduct(line);
      if (cp) {
        currentClient = cp.client; st.client = currentClient;
        const r = addOne(cp.product, mode, currentClient);
        if (r.error) msgs.push(`⚠️ ${r.error}`);
        else { msgs.push(`  ${line} = ${r.total} сом (${r.qty}кг x ${r.price} - ${r.name}) [${r.date}]`); orderTotal += r.total; }
        continue;
      }
      if (isClientHeader(line)) { currentClient = clientPart(line.replace(':', '').trim()); st.client = currentClient; msgs.push(`📍 ${currentClient}:`); continue; }
      if (isIgnoreLine(line)) { notes.push(line); continue; }
      const r = addOne(line, mode, currentClient);
      if (r.error) msgs.push(`⚠️ ${r.error}`);
      else { msgs.push(`  ${line} = ${r.total} сом (${r.qty}кг x ${r.price} - ${r.name}) [${r.date}]`); orderTotal += r.total; }
    }
    let out = msgs.join('\n') + `\n\nСумма этой заявки: ${orderTotal} сом\nИтого ${mode}: ${totalOf(day[mode])} сом`;
    if (notes.length) out += `\n📝 Заметка (не считалось): ${notes.join(', ')}`;
    return ctx.reply(out);
  }
  const singleCp = parseClientProduct(text);
  if (singleCp) {
    st.client = singleCp.client;
    const r = addOne(singleCp.product, mode, singleCp.client);
    if (r.error) return ctx.reply(`⚠️ ${r.error}`);
    const names = { nalichka: 'Наличка', beznal: 'Безнал', dolg: 'Долг' };
    return ctx.reply(`✅ ${text} = ${r.total} сом (${r.qty}кг x ${r.price} - ${r.name}) [${r.date}]\nИтого ${names[mode]}: ${r.typeTotal} сом`);
  }
  if (isIgnoreLine(text)) return ctx.reply(`📝 Понял, заметка: ${text}\nНе считал как товар.`);
  if (isClientHeader(text)) { const c = clientPart(text.replace(':', '').trim()); st.client = c; return ctx.reply(`📍 Клиент: ${c}\nКидай теперь его товары по одному.`); }
  const r = addOne(text, mode, st.client);
  if (r.error) return ctx.reply(`⚠️ ${r.error}`);
  const names = { nalichka: 'Наличка', beznal: 'Безнал', dolg: 'Долг' };
  ctx.reply(`✅ ${text} = ${r.total} сом (${r.qty}кг x ${r.price} - ${r.name}) [${r.date}]\nИтого ${names[mode]}: ${r.typeTotal} сом`);
});

bot.launch().then(() => console.log('Bot started!'));
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
