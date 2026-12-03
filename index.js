const { Telegraf, Markup } = require('telegraf');
const http = require('http');
const bot = new Telegraf(process.env.BOT_TOKEN);
const PORT = process.env.PORT || 10000;
http.createServer((req, res) => { res.writeHead(200, { 'Content-Type': 'text/plain' }); res.end('Bot is alive!'); }).listen(PORT, () => console.log('Server on ' + PORT));
const mainKeyboard = Markup.keyboard([
  ['🚗 Машина 1', '🚗 Машина 2', '🚗 Машина 3', '🚗 Машина 4'],
  ['💵 Наличка', '💳 Безнал', '➖ Долг'], ['🧾 Сверка', '🍓 Ягоды', '📋 Товары'],
  ['🏪 Клиенты', '💸 Долги', '📅 За месяц'], ['🗑 Сброс', '🍓 Сброс ягод', '🗑 Сброс долгов'],
]).resize();
bot.telegram.setMyCommands([
  { command: 'start', description: 'Показать кнопки' }, { command: 'sverka', description: 'Сверка за день' },
  { command: 'yagody', description: 'Сколько каждой ягоды продано' }, { command: 'tovary', description: 'Все товары и цены' },
  { command: 'clients', description: 'Все заведения с особым прайсом' }, { command: 'dolgi', description: 'Список должников' },
  { command: 'mesyac', description: 'Кто платит раз в месяц' }, { command: 'oplata', description: 'Оплата долга: /oplata Мубарак 440' },
  { command: 'oplata_mesyac', description: 'Оплата за месяц: /oplata_mesyac Мубарак 45000' },
  { command: 'del_dolg', description: 'Убрать должника: /del_dolg Мубарак' }, { command: 'ne_dolg', description: 'Не записывать в должники: /ne_dolg Васаби' },
  { command: 'add', description: 'Добавить товар: /add Киви 450' }, { command: 'add_zavedenie', description: 'Новое заведение: /add_zavedenie Васаби' },
  { command: 'add_client', description: 'Цена для заведения: /add_client Васаби клубника 250' },
  { command: 'copy_client', description: 'Скопировать прайс: /copy_client Мубарак Тидей' }, { command: 'add_ice25', description: 'Лёд по 25: /add_ice25 Васаби' },
  { command: 'del', description: 'Удалить товар: /del Киви' }, { command: 'del_client', description: 'Удалить заведение: /del_client Васаби' },
  { command: 'sbros', description: 'Сбросить только деньги' }, { command: 'sbros_yagody', description: 'Сбросить только ягоды' }, { command: 'sbros_all', description: 'Сбросить всё' },
  { command: 'mashina', description: 'Выбрать машину: /mashina 1' }, { command: 'sverka1', description: 'Сверка Машина 1' }, { command: 'sverka2', description: 'Сверка Машина 2' }, { command: 'sverka3', description: 'Сверка Машина 3' }, { command: 'sverka4', description: 'Сверка Машина 4' },
]).catch(() => {});

const PRICES = {};
const P = (price, ...forms) => forms.forEach(f => PRICES[f] = price);
P(270, 'клубника', 'клубники', 'клубнику');
P(380, 'малина', 'малины', 'малину');
P(660, 'смородина черная', 'черная смородина', 'смородина', 'смородины', 'смородину', 'черной смородины');
P(310, 'смородина красная', 'красная смородина', 'красной смородины', 'красную смородину', 'красная смородину', 'красной смородину', 'смородины красной', 'смородину красную', 'смородина красной', 'красная смородин', 'красная смородинаа', 'крассная смородина', 'красная смародина', 'красная смародины', 'красная смородины', 'красная смородиной', 'смородина красную', 'красная смородина.', 'крас смор', 'красная смор', 'крас смородина', 'крас смородины', 'крас смородину', 'красмор', 'кр смородина', 'кр смор', 'крас смородиной', 'крас смород', 'крас смородин', 'крас смор.', 'крас. смор', 'красс смор', 'крас смородина красная', 'красная смор-на');
P(360, 'облепиха', 'облепихи', 'облепиху');
P(340, 'ежевика', 'ежевики'); P(550, 'вишня', 'вишни'); P(590, 'голубика', 'голубики'); P(620, 'клюква', 'клюквы');
P(600, 'черника', 'черники'); P(580, 'брусника', 'брусники'); P(600, 'манго'); P(500, 'ананас', 'ананаса');
P(790, 'маракуйя'); P(780, 'маракуя', 'маракуйи', 'маракуй', 'маракуйю');
P(790, 'маракуя техс', 'маракуйя техс', 'маракуя текс', 'маракуйя текс', 'маракуя текст', 'маракуйя текст', 'маракуя тэкс', 'маракуйя тэкс', 'маракуя тех', 'маракуйя тех', 'маракуя tex', 'маракуйя tex', 'маракуя techs', 'маракуйя techs', 'техс маракуя', 'техс маракуйя', 'текс маракуя', 'текс маракуйя', 'текст маракуя', 'текст маракуйя', 'тэкс маракуя', 'тэкс маракуйя');
P(350, 'мед', 'меда', 'мёд');
P(300, 'шин лайн', 'шинлайн', 'шин', 'шина', 'шину', 'шина лайн', 'мороженое шин', 'мороженое шинлайн', 'мороженое шин лайн', 'шинлайн мороженое', 'шин лайн мороженое', 'мороженое');
P(280, 'умут');
P(580, 'пюре манго'); P(780, 'пюре маракуя', 'пюре маракуйи', 'пюре маракуй'); P(630, 'пюре ананас', 'пюре ананаса');
P(640, 'пюре малина', 'пюре малины'); P(540, 'пюре вишня', 'пюре вишни'); P(570, 'пюре банан', 'пюре банана');
P(480, 'пюре клубника', 'пюре клубники'); P(510, 'пюре облепиха', 'пюре облепихи'); P(830, 'пюре черника', 'пюре черники');
P(730, 'пюре смородина', 'пюре смородины'); P(480, 'пюре яблоко', 'пюре яблока');
P(30, 'кубик', 'лед', 'лёд', 'льда'); P(40, 'краш', 'краша');

const CLIENT_ALIASES = {
  'вкус востока': ['вкус востока', 'вкусвостока', 'вкус восток', 'фкус востока'],
  'иксиан': ['иксиан', 'иксианн', 'ксиан', 'икссиан', 'иксиян'],
  'макаронная': ['макаронная', 'макароная', 'макаронна', 'мокаронная'],
  'ван бакс': ['ван бакс', 'ванбакс', 'ван баксс', 'вакбакс', 'вак бакс'], 'ванбакс': ['ванбакс', 'ван бакс', 'вакбакс', 'вак бакс'],
  'мубарак': ['мубарак', 'мубаракк', 'муборак', 'маарек', 'марек', 'мобарак'],
  'трюфель': ['трюфель', 'труфель', 'трюфел'], 'парк паб': ['парк паб', 'паркпаб', 'парк пуб'],
  'васаби': ['васаби', 'всаби', 'васабби', 'восаби'], 'тидей': ['тидей', 'тидэй', 'тидейй', 'тиди'],
  'куликов': ['куликов', 'куликовв', 'куликоф'], 'борис': ['борис', 'барис', 'борисс'],
  'миксология': ['миксология', 'миксологияя', 'миксологиа'], 'ваниль': ['ваниль', 'ванила', 'ванильь', 'ванил'],
  'искендер': ['искендер', 'искандер', 'искендерр'], 'американо': ['американо', 'американоо'],
  'чокос': ['чокос', 'чокосс'], 'старый баку': ['старый баку', 'старый бакуу'],
  'шашлычная': ['шашлычная', 'шашлычнаяя', 'шашлычна'], 'коко': ['коко', 'кокоо', 'коко джин', 'кокоджин'],
};

const BASE250 = { 'клубника': 250, 'клубники': 250, 'малина': 350, 'малины': 350 };
const SM650 = { 'черная смородина': 650, 'смородина': 650, 'смородины': 650, 'красная смородина': 300, 'смородина красная': 300, 'красной смородины': 300, 'красную смородину': 300, 'красная смородину': 300, 'красной смородину': 300, 'смородины красной': 300, 'смородину красную': 300, 'крассная смородина': 300, 'красная смародина': 300, 'красная смородины': 300, 'крас смор': 300, 'красная смор': 300, 'крас смородина': 300, 'крас смородины': 300, 'крас смородину': 300, 'красмор': 300, 'кр смородина': 300, 'кр смор': 300, 'крас смородиной': 300, 'крас смород': 300, 'крас смородин': 300, 'красс смор': 300 };
const SM640 = { 'черная смородина': 640, 'смородина': 640, 'смородины': 640 };
const OB350 = { 'облепиха': 350, 'облепихи': 350 }; const OB340 = { 'облепиха': 340, 'облепихи': 340 };
const YAG = { 'ежевика': 330, 'ежевики': 330, 'вишня': 520, 'вишни': 520, 'голубика': 590, 'голубики': 590, 'клюква': 620, 'клюквы': 620 };
const MARA = { 'маракуйя': 780, 'маракуя': 780, 'маракуйи': 780, 'маракуй': 780, 'маракуя техс': 790, 'маракуйя техс': 790, 'маракуя текс': 790, 'маракуйя текс': 790, 'маракуя текст': 790, 'маракуйя текст': 790, 'маракуя тэкс': 790, 'маракуйя тэкс': 790, 'маракуя тех': 790, 'маракуйя тех': 790 };
const CLIENT_PRICES = {
  'вкус востока': { ...BASE250, ...SM650, ...OB350, ...YAG, ...MARA, 'манго': 600 },
  'иксиан': { ...BASE250, ...SM650, ...OB350, ...YAG, ...MARA, 'манго': 600 },
  'макаронная': { ...BASE250, ...SM640, ...OB340, 'ананас': 500, 'ананаса': 500, 'клюква': 580, 'клюквы': 580 },
  'ван бакс': { ...BASE250, ...OB350, 'мед': 320, 'меда': 320, 'мёд': 320 },
  'ванбакс': { ...BASE250, ...OB350, 'мед': 320, 'меда': 320, 'мёд': 320 },
  'мубарак': { 'клубника': 220, 'клубники': 220, 'малина': 340, 'малины': 340, ...SM640, ...OB340, 'манго': 600, ...MARA },
};

let ICE_25_KEYWORDS = ['мубарак', 'васаби', 'макаронная', 'макарон', 'макароная', 'куликов', 'борис', 'миксология', 'ванила', 'ваниль', 'искендер', 'американо', 'чокос', 'старый баку', 'шашлычная', 'коко', 'коко джин', 'тидей'];
ICE_25_KEYWORDS = ICE_25_KEYWORDS.filter(k => k !== 'шот бар' && k !== 'шотбар' && k !== 'шот-бар' && !k.includes('бакс'));
delete CLIENT_PRICES['шот бар']; delete CLIENT_ALIASES['шот бар'];

let debtors = {}, monthly = {}, excludeDebtors = ['мубарак'], monthlyClients = ['мубарак'];
const CRASH_PRICE = 40;

function clientPart(text) { if (!text) return ''; return (text || '').split(',')[0].trim(); }
function cleanWord(s) { return (s || '').toLowerCase().replace(/[^а-яa-zё]/g, '').replace(/ё/g, 'е'); }
function levenshtein(a, b) {
  a = cleanWord(a); b = cleanWord(b); const m = a.length, n = b.length;
  if (!m) return n; if (!n) return m;
  const dp = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]);
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) {
    const cost = a[i - 1] === b[j - 1] ? 0 : 1; let transp = 99;
    if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) transp = dp[i - 2][j - 2] + 1;
    dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost, transp);
  }
  return dp[m][n];
}
function allowedErrors(len) {
  if (len <= 4) return 0;
  if (len <= 6) return 1;
  if (len <= 8) return 2;
  if (len <= 12) return 3;
  return 4;
}
function isFuzzyMatch(word, candidate) {
  const w = cleanWord(word), c = cleanWord(candidate);
  if (!w || !c) return false; if (w === c) return true;
  if (Math.max(w.length, c.length) <= 4) return false;
  if (Math.abs(w.length - c.length) > 3) return false;
  if (Math.max(w.length, c.length) <= 6 && w[0] !== c[0]) return false;
  const d = levenshtein(w, c); const allow = allowedErrors(Math.max(w.length, c.length));
  if (d <= allow) return true;
  if (w[0] === c[0] && w[w.length - 1] === c[c.length - 1] && Math.abs(w.length - c.length) <= 1 && d <= allow + 1) return true;
  return false;
}
function fuzzyFind(word, candidates) {
  const w = cleanWord(word); if (!w || w.length <= 4) return null;
  let best = null, bestDist = 99;
  for (const c of candidates) { if (!isFuzzyMatch(w, c)) continue; const d = levenshtein(w, cleanWord(c)); if (d < bestDist) { best = c; bestDist = d; } }
  return best;
}
function fuzzyContains(text, keyword) {
  const low = (text || '').toLowerCase(); const kwWords = keyword.toLowerCase().split(/\s+/);
  const txtWords = low.split(/[\s,\-:\/]+/).filter(Boolean);
  if (kwWords.length > 1) {
    const txtJoined = txtWords.join('');
    const kwJoined = kwWords.join('');
    if (txtJoined === kwJoined) return true;
    if (txtWords.some(tw => cleanWord(tw) === kwJoined)) return true;
  }
  if (kwWords.length === 1) { for (const tw of txtWords) { if (tw === keyword.toLowerCase()) return true; if (isFuzzyMatch(tw, keyword.toLowerCase())) return true; } return false; }
  let matched = 0; for (const kw of kwWords) { for (const tw of txtWords) if (tw === kw || isFuzzyMatch(tw, kw)) { matched++; break; } }
  return matched === kwWords.length;
}
function isIceWord(text) { const low = (text || '').toLowerCase(); return low.includes('лёд') || low.includes('лед') || low.includes('льда') || low.includes('кубик') || low.includes('гурме') || low.includes('гурмэ'); }
function isCrashWord(text) { const low = (text || '').toLowerCase(); return low.includes('краш') || low.includes('crash'); }
function isShinWord(text) { const low = (text || '').toLowerCase(); const words = low.split(/[\s,\-:\/]+/).filter(Boolean); return words.includes('шин') || words.includes('шина') || words.includes('шину') || words.includes('шинлайн') || low.includes('шин лайн') || low.includes('мороженое шин'); }
function allowedErrorsIce(len) {
  if (len <= 4) return 0;
  if (len <= 6) return 2;
  if (len <= 9) return 3;
  return 4;
}
function isFuzzyMatchIce(word, candidate) {
  const w = cleanWord(word), c = cleanWord(candidate);
  if (!w || !c) return false; if (w === c) return true;
  if (Math.max(w.length, c.length) <= 4) return false;
  if (Math.abs(w.length - c.length) > 3) return false;
  if (w[0] !== c[0]) return false;
  if (Math.max(w.length, c.length) <= 6 && w[w.length - 1] !== c[c.length - 1]) return false;
  const d = levenshtein(w, c);
  if (d <= allowedErrorsIce(Math.max(w.length, c.length))) return true;
  if (w[0] === c[0] && w[w.length - 1] === c[c.length - 1] && d <= allowedErrorsIce(Math.max(w.length, c.length)) + 1) return true;
  return false;
}
function getIcePrice(line, forcedClient) {
  const fc = clientPart(forcedClient || '').toLowerCase().trim();
  const lineClient = (line && line.includes(',')) ? clientPart(line || '').toLowerCase().trim() : '';
  const isVanbaks = (s) => cleanWord(s || '').includes('бакс');
  if (isVanbaks(fc) || isVanbaks(lineClient) || isVanbaks(line)) return 30;
  if (fc === 'шот бар' || fc === 'шотбар' || fc === 'шот-бар') return 30;
  if (lineClient === 'шот бар' || lineClient === 'шотбар') return 30;
  if (fc.startsWith('мараш') || lineClient.startsWith('мараш')) return 30;
  const splitWords = (s) => (s || '').toLowerCase().split(/[\s,\-:\/]+/).filter(w => w && !/\d/.test(w) && w !== 'кубик' && w !== 'кг' && w !== 'лед' && w !== 'лёд' && w !== 'льда' && w !== 'краш');
  const fcWords = splitWords(fc);
  const lineWords = splitWords(lineClient);
  const lineFullWords = splitWords(line);
  const lineFullJoined = lineFullWords.join('');
  for (const k of ICE_25_KEYWORDS) {
    if (fc === k || lineClient === k) return 25;
    if (fc.includes(' ' + k) || (lineClient && lineClient.includes(' ' + k))) return 25;
    const kw = k.split(/\s+/);
    const kwJoined = kw.join('');
    const fcJoined = fcWords.join('');
    const lineJoined = lineWords.join('');
    if (fcJoined === kwJoined || lineJoined === kwJoined || lineFullJoined === kwJoined) return 25;
    if (kw.every(w => fcWords.some(x => x === w || isFuzzyMatchIce(x, w)))) return 25;
    if (kw.every(w => lineWords.some(x => x === w || isFuzzyMatchIce(x, w)))) return 25;
    if (kw.every(w => lineFullWords.some(x => x === w || isFuzzyMatchIce(x, w)))) return 25;
  }
  if (ICE_25_KEYWORDS.includes(fc)) return 25; return 30;
}
function extractClientFuzzy(text) {
  if (!text) return null; const searchText = clientPart(text); const low = searchText.toLowerCase();
  for (const [correct, aliases] of Object.entries(CLIENT_ALIASES)) { if (low.includes(correct)) return correct; for (const a of aliases) if (low.includes(a)) return correct; }
  for (const [correct, aliases] of Object.entries(CLIENT_ALIASES)) { for (const a of aliases) if (fuzzyContains(searchText, a)) return correct; if (fuzzyContains(searchText, correct)) return correct; }
  for (const c of Object.keys(CLIENT_PRICES)) if (fuzzyContains(searchText, c)) return c; return null;
}
function isExcludedFromDebtors(clientName) { if (!clientName) return false; const low = clientName.toLowerCase(); for (const ex of excludeDebtors) if (fuzzyContains(low, ex) || fuzzyContains(ex, low)) return true; return false; }
function isMonthlyClient(clientName) { if (!clientName) return false; const low = clientName.toLowerCase(); for (const ex of monthlyClients) if (fuzzyContains(low, ex) || fuzzyContains(ex, low)) return true; return false; }
function isIgnoreLine(line) {
  const t = line.trim(); const low = t.toLowerCase();
  if (/^\+?[\d\s\-()]{9,}$/.test(t)) return true; if (/^\+?996/.test(t.replace(/[\s\-()]/g, ''))) return true;
  if (/тел|телефон|номер/.test(low)) return true; if (/^\s*(к|до|в|на)\s*\d{1,2}[:.]\d{2}/.test(low)) return true;
  if (/^\s*к\s*\d{1,2}\s*$/.test(low)) return true; if (/^[^а-яa-z0-9]+$/i.test(t)) return true;
  if (/срочно|пожалуйста|доставка|курьер|позвонить|позвоните/.test(low) && !low.includes('кг') && !low.includes('kg')) return true; return false;
}

// НОВОЕ: 4 машины - деньги отдельно по каждой
let days = { '1': { nalichka: [], beznal: [], dolg: [] }, '2': { nalichka: [], beznal: [], dolg: [] }, '3': { nalichka: [], beznal: [], dolg: [] }, '4': { nalichka: [], beznal: [], dolg: [] } };
let berries = []; let userMode = {}; let userClient = {}; let userMachine = {};
function getUserMachine(userId) { return userMachine[userId] || '1'; }
function getDay(machine) { return days[machine] || days['1']; }
function extractClient(text) { return extractClientFuzzy(text); }
function tovaryText() {
  const seen = new Set(); let lines = [];
  for (const [k, v] of Object.entries(PRICES)) { const base = k.toLowerCase(); if (seen.has(base)) continue; seen.add(base); if (['кубик', 'лед', 'лёд', 'льда', 'краш', 'краша'].includes(base)) continue; lines.push(`${k} - ${v} сом`); }
  lines.push(`Лёд (кубик / гурме) - 30 сом, для списка 25 - 25 сом`); lines.push(`Краш - 40 сом для всех`);
  return `📋 ТОВАРЫ И ЦЕНЫ\n\n${lines.join('\n')}\n\nДобавить: /add Киви 450\nДля клиента: /add_client Мубарак киви 400\nУдалить: /del Киви`;
}
function clientsText() {
  let out = `🏪 КЛИЕНТЫ С ОСОБЫМ ПРАЙСОМ\n\n`;
  for (const [client, prices] of Object.entries(CLIENT_PRICES)) {
    const ice = getIcePrice('', client) === 25 ? 'лёд 25' : 'лёд 30'; const items = Object.entries(prices).map(([k, v]) => `${k} ${v}`).join(', ');
    const excl = isExcludedFromDebtors(client) ? ' (НЕ в должники)' : ''; const mon = isMonthlyClient(client) ? ' (ПЛАТИТ РАЗ В МЕСЯЦ)' : '';
    out += `${client} (${ice})${excl}${mon}\n${items}\n\n`;
  }
  out += `Лёд по 25 также у: ${ICE_25_KEYWORDS.join(', ')}\nНе в должники: ${excludeDebtors.join(', ')}\nПлатят раз в месяц: ${monthlyClients.join(', ')}\n\nДобавить заведение: /add_zavedenie Васаби\nДобавить цену: /add_client Васаби клубника 250\nЛёд 25: /add_ice25 Васаби`; return out;
}
function dolgiText() {
  const keys = Object.keys(debtors);
  if (!keys.length) return `💸 ДОЛЖНИКИ\n\nДолжников нет ✅\n\nЧтобы добавить: нажми ➖ Долг и кинь заявку с именем клиента.\nЧтобы убрать: /del_dolg Мубарак\nЧастичная оплата: /oplata Мубарак 500\n\nКто платит раз в месяц - смотри в 📅 За месяц, они тут не показываются.`;
  let total = 0, lines = [];
  for (const k of keys) { const d = debtors[k]; total += d.total; lines.push(`${k} - ${d.total} сом\n  ${d.items.join(', ')}`); }
  return `💸 ДОЛЖНИКИ\n\n${lines.join('\n\n')}\n\n—————————\nИТОГО ДОЛГ: ${total} сом\n\nОплата: /oplata Мубарак 500\nУбрать: /del_dolg Мубарак\nУбрать всех: 🗑 Сброс долгов`;
}
function mesyacText() {
  const keys = Object.keys(monthly);
  if (!keys.length) return `📅 ЗА МЕСЯЦ\n\nПока ничего не накоплено.\n\nКто платит раз в месяц: ${monthlyClients.join(', ')}\nКинь их в режиме ➖ Долг - они будут копиться тут весь месяц.\nОплата: /oplata_mesyac Мубарак 45000`;
  let total = 0, lines = [];
  for (const k of keys) { const d = monthly[k]; total += d.total; lines.push(`${k} - ${d.total} сом\n  ${d.items.slice(-10).join(', ')}`); }
  return `📅 ЗА МЕСЯЦ (платят раз в месяц)\n\n${lines.join('\n\n')}\n\n—————————\nИТОГО ЗА МЕСЯЦ: ${total} сом\n\nОплата: /oplata_mesyac Мубарак 45000\nИли текстом: Мубарак оплатил за месяц 45000\nСброс месяца: /sbros_mesyac`;
}
function findPrice(line, forcedClient) {
  let low = line.toLowerCase(); let icePrice = getIcePrice(line, forcedClient);
  if (isCrashWord(low)) return { name: 'краш', price: CRASH_PRICE };
  if (isShinWord(low)) return { name: 'шин лайн', price: 300 };
  let isBakh = low.includes('бах');
  if (isBakh) {
    let clean = low.replace(/бах/g, '').trim(); const keysPure = Object.keys(PRICES).filter(k => k.startsWith('пюре')).sort((a, b) => b.length - a.length);
    for (const k of keysPure) { let prod = k.replace('пюре ', ''); if (fuzzyContains(clean, prod)) return { name: `${k} (бах)`, price: PRICES[k] }; }
    const words = clean.split(/[\s-]+/); for (const w of words) { const f = fuzzyFind(w, keysPure.map(k => k.replace('пюре ', ''))); if (f) { const full = 'пюре ' + f; return { name: `${full} (бах, исправлено)`, price: PRICES[full] || 580 }; } }
  }
  let clientName = extractClient(line) || extractClient(forcedClient);
  if (clientName) {
    const cp = CLIENT_PRICES[clientName] || {}; const keys = Object.keys(cp).sort((a, b) => b.length - a.length);
    for (const k of keys) if (fuzzyContains(low, k)) return { name: `${clientName} - ${k}`, price: cp[k] };
    const words = low.split(/[\s-]+/); for (const w of words) { const f = fuzzyFind(w, Object.keys(cp)); if (f) return { name: `${clientName} - ${f} (исправлено)`, price: cp[f] }; }
    const keysAll = Object.keys(PRICES).sort((a, b) => b.length - a.length);
    for (const k of keysAll) { if (k === 'кубик' || k === 'лед' || k === 'лёд' || k === 'льда' || k === 'краш' || k === 'краша') continue; if (fuzzyContains(low, k)) return { name: `${clientName} - ${k}`, price: PRICES[k] }; }
    for (const w of words) { const f = fuzzyFind(w, Object.keys(PRICES)); if (f && f !== 'кубик' && f !== 'лед' && f !== 'лёд' && f !== 'льда' && f !== 'краш') return { name: `${clientName} - ${f} (исправлено)`, price: PRICES[f] }; }
    return { name: `${clientName} - лёд (кубик)`, price: icePrice };
  }
  const keys = Object.keys(PRICES).sort((a, b) => b.length - a.length);
  for (const k of keys) { if (k === 'кубик' || k === 'лед' || k === 'лёд' || k === 'льда' || k === 'краш' || k === 'краша') continue; if (fuzzyContains(low, k)) return { name: k, price: PRICES[k] }; }
  const words = low.split(/[\s-]+/); for (const w of words) { const f = fuzzyFind(w, Object.keys(PRICES)); if (f && f !== 'кубик' && f !== 'лед' && f !== 'лёд' && f !== 'льда' && f !== 'краш') return { name: `${f} (исправлено)`, price: PRICES[f] }; }
  if (isIceWord(low)) return { name: 'лёд (кубик)', price: icePrice }; return { name: 'лёд (кубик)', price: icePrice };
}
function totalOf(arr) { return arr.reduce((s, x) => s + x.total, 0); }
function sverkaOneMachine(m) {
  const d = getDay(m); const n = totalOf(d.nalichka), b = totalOf(d.beznal), dg = totalOf(d.dolg);
  return `🚗 Машина ${m}\n💵 Наличка: ${n} сом (${d.nalichka.length} поз.)\n💳 Безнал: ${b} сом (${d.beznal.length} поз.)\n➖ Долг за день: ${dg} сом (${d.dolg.length} поз.)\n📦 Итого: ${n + b + dg} сом`;
}
function sverkaText() {
  const dolgTotal = Object.values(debtors).reduce((s, x) => s + x.total, 0); const mesyacTotal = Object.values(monthly).reduce((s, x) => s + x.total, 0);
  let allN = 0, allB = 0, allD = 0;
  for (const m of ['1', '2', '3', '4']) { const d = getDay(m); allN += totalOf(d.nalichka); allB += totalOf(d.beznal); allD += totalOf(d.dolg); }
  return `🧾 СВЕРКА ЗА ДЕНЬ - ВСЕ МАШИНЫ\n\n${['1', '2', '3', '4'].map(m => sverkaOneMachine(m)).join('\n\n')}\n\n—————————\n📦 ИТОГО ЗА ДЕНЬ: ${allN + allB + allD} сом\n💵 Наличка всего: ${allN} сом\n💳 Безнал всего: ${allB} сом\n➖ Долг за день всего: ${allD} сом\n💸 ВСЕГО ДОЛГОВ: ${dolgTotal} сом\n💸 ДОЛГИ ПЕРЕЧИСЛЕНИЕМ: ${mesyacTotal} сом\n\nДолжники: /dolgi\nЗа месяц: /mesyac\nЯгоды: /yagody\nСверка одной машины: /sverka1 /sverka2 /sverka3 /sverka4`;
}
function normalizeName(name) {
  let n = name.toLowerCase();
  for (const c of Object.keys(CLIENT_PRICES)) { if (n.startsWith(c + ' - ')) n = n.slice(c.length + 3); }
  for (const c of Object.keys(CLIENT_ALIASES)) { if (n.startsWith(c + ' - ')) n = n.slice(c.length + 3); }
  n = n.replace(' (исправлено)', '').replace(' (бах, исправлено)', '').replace(' (бах)', '').replace('лёд (кубик)', 'лёд').trim();
  const map = { 'клубники': 'клубника', 'клубнику': 'клубника', 'малины': 'малина', 'малину': 'малина', 'смородины': 'смородина', 'смородину': 'смородина', 'черная смородина': 'смородина черная', 'черной смородины': 'смородина черная', 'красная смородина': 'смородина красная', 'красной смородины': 'смородина красная', 'красную смородину': 'смородина красная', 'красная смородину': 'смородина красная', 'красной смородину': 'смородина красная', 'смородины красной': 'смородина красная', 'смородину красную': 'смородина красная', 'смородина красной': 'смородина красная', 'красная смородин': 'смородина красная', 'крассная смородина': 'смородина красная', 'красная смародина': 'смородина красная', 'красная смародины': 'смородина красная', 'красная смородины': 'смородина красная', 'красная смородиной': 'смородина красная', 'смородина красную': 'смородина красная', 'крас смор': 'смородина красная', 'красная смор': 'смородина красная', 'крас смородина': 'смородина красная', 'крас смородины': 'смородина красная', 'крас смородину': 'смородина красная', 'красмор': 'смородина красная', 'кр смородина': 'смородина красная', 'кр смор': 'смородина красная', 'крас смородиной': 'смородина красная', 'крас смород': 'смородина красная', 'крас смородин': 'смородина красная', 'красс смор': 'смородина красная', 'облепихи': 'облепиха', 'облепиху': 'облепиха', 'ежевики': 'ежевика', 'вишни': 'вишня', 'голубики': 'голубика', 'клюквы': 'клюква', 'черники': 'черника', 'брусники': 'брусника', 'ананаса': 'ананас', 'маракуйи': 'маракуйя', 'маракуя': 'маракуйя', 'маракуй': 'маракуйя', 'маракуйю': 'маракуйя', 'маракуйя техс': 'маракуя техс', 'маракуя текс': 'маракуя техс', 'маракуйя текс': 'маракуя техс', 'маракуя текст': 'маракуя техс', 'маракуйя текст': 'маракуя техс', 'маракуя тэкс': 'маракуя техс', 'маракуйя тэкс': 'маракуя техс', 'маракуя тех': 'маракуя техс', 'маракуйя тех': 'маракуя техс', 'техс маракуя': 'маракуя техс', 'техс маракуйя': 'маракуя техс', 'текс маракуя': 'маракуя техс', 'текс маракуйя': 'маракуя техс', 'текст маракуя': 'маракуя техс', 'текст маракуйя': 'маракуя техс', 'меда': 'мед', 'мёд': 'мед', 'льда': 'лёд', 'лед': 'лёд', 'краша': 'краш', 'шин': 'шин лайн', 'шина': 'шин лайн', 'шину': 'шин лайн', 'шинлайн': 'шин лайн', 'мороженое шин': 'шин лайн', 'мороженое шинлайн': 'шин лайн', 'мороженое шин лайн': 'шин лайн', 'мороженое': 'шин лайн', 'пюре малины': 'пюре малина', 'пюре вишни': 'пюре вишня', 'пюре банана': 'пюре банан', 'пюре клубники': 'пюре клубника', 'пюре облепихи': 'пюре облепиха', 'пюре черники': 'пюре черника', 'пюре смородины': 'пюре смородина', 'пюре яблока': 'пюре яблоко', 'пюре ананаса': 'пюре ананас', 'пюре маракуйи': 'пюре маракуя', 'пюре маракуй': 'пюре маракуя' };
  if (map[n]) n = map[n]; return n;
}
function yagodyText() {
  if (!berries.length) return 'По ягодам еще ничего не продано.\n\nЧтобы обнулить ягоды: /sbros_yagody';
  const groups = {};
  for (const item of berries) { const key = normalizeName(item.name); if (!groups[key]) groups[key] = { qty: 0, total: 0 }; groups[key].qty += item.qty; groups[key].total += item.total; }
  const sorted = Object.entries(groups).sort((a, b) => b[1].qty - a[1].qty);
  let lines = sorted.map(([name, v]) => { const pretty = name.charAt(0).toUpperCase() + name.slice(1); return `${pretty}: ${v.qty}кг - ${v.total} сом`; });
  const totalQty = berries.reduce((s, x) => s + x.qty, 0); const totalSum = berries.reduce((s, x) => s + x.total, 0);
  return `🍓 ПРОДАЖИ - ПО ЯГОДАМ\n\n${lines.join('\n')}\n—————————\n📦 Всего: ${totalQty}кг - ${totalSum} сом\n\nЧтобы обнулить только ягоды: /sbros_yagody`;
}
function parseStrictLine(line) {
  const t = line.trim(); if (!t) return null;
  if (t.endsWith(':')) { if (t.includes(',')) { const client = t.split(',')[0].trim(); const address = t.slice(t.indexOf(',') + 1).replace(/:$/, '').trim(); return { kind: 'header', client, address, raw: t }; } return { kind: 'header', client: t.replace(/:$/, '').trim(), address: '', raw: t }; }
  if (t.includes(',')) {
    const client = t.split(',')[0].trim(); const rest = t.slice(t.indexOf(',') + 1).trim();
    if (!rest.includes('-') && !/\d/.test(rest)) return { kind: 'header', client, address: rest, raw: t };
    const parts = rest.split('-').map(s => s.trim()).filter(Boolean);
    if (parts.length >= 2) { const product = parts[parts.length - 1]; const address = parts.slice(0, -1).join(' - '); if (!/\d/.test(product)) return { kind: 'header', client, address: rest, raw: t }; return { kind: 'order', client, address, product, raw: t }; }
    return { kind: 'order', client, address: '', product: rest, raw: t };
  }
  return { kind: 'product', product: t, raw: t };
}
function addToDebtors(clientName, lineText, total) { if (!clientName) clientName = 'Без имени'; if (isExcludedFromDebtors(clientName)) return false; const key = clientName.toLowerCase(); if (!debtors[key]) debtors[key] = { total: 0, items: [] }; debtors[key].total += total; debtors[key].items.push(`${lineText} = ${total} сом`); return true; }
function addToMonthly(clientName, lineText, total) { if (!clientName) return false; if (!isMonthlyClient(clientName)) return false; const key = clientName.toLowerCase(); if (!monthly[key]) monthly[key] = { total: 0, items: [] }; monthly[key].total += total; monthly[key].items.push(`${lineText} = ${total} сом`); return true; }
function addOne(line, type, client, machine) {
  const parsed = parseStrictLine(line); let effectiveClient = client; let effectiveLine = line; let qtyFromProduct = null;
  if (parsed && parsed.kind === 'order') { effectiveClient = extractClient(parsed.client) || parsed.client; effectiveLine = parsed.product; const qm = [...parsed.product.matchAll(/(\d+[.,]?\d*)\s*(кг|kg)?/gi)]; if (qm.length) { const withKg = qm.filter(x => x[2]); const m = withKg.length ? withKg[withKg.length - 1] : qm[qm.length - 1]; qtyFromProduct = Math.abs(parseFloat(m[1].replace(',', '.'))); } }
  else if (parsed && parsed.kind === 'product') effectiveLine = parsed.product;
  let productForPrice = effectiveLine; if (parsed && parsed.kind === 'order') { const onlyQty = /^[\d\s.,]+(кг|kg)?$/i.test(parsed.product.trim()); if (onlyQty) productForPrice = 'лёд'; }
  const all = [...effectiveLine.matchAll(/-?\s*(\d+[.,]?\d*)\s*(кг|kg)?/gi)]; if (!all.length && qtyFromProduct === null) return { error: 'нет количества' };
  let qty = qtyFromProduct; if (qty === null) { let withKg = all.filter(x => x[2]); let m = withKg.length ? withKg[withKg.length - 1] : all[all.length - 1]; qty = Math.abs(parseFloat(m[1].replace(',', '.'))); }
  const found = findPrice(productForPrice, effectiveClient); const total = Math.round(qty * found.price);
  const fullLine = effectiveClient ? `${effectiveClient}: ${line}` : line;
  const d = getDay(machine || '1');
  d[type].push({ line: fullLine, qty, name: found.name, price: found.price, total }); berries.push({ qty, name: found.name, price: found.price, total });
  let inDebtors = false, inMonthly = false; if (type === 'dolg') { inDebtors = addToDebtors(effectiveClient, line, total); inMonthly = addToMonthly(effectiveClient, line, total); }
  return { ok: true, qty, name: found.name, price: found.price, total, typeTotal: totalOf(d[type]), inDebtors, inMonthly, debtorName: effectiveClient };
}
function isClientHeader(line) { const parsed = parseStrictLine(line); return parsed && parsed.kind === 'header'; }

bot.start((ctx) => ctx.reply('Привет! Бот сверки.\n\nСначала жми машину внизу 👇\n🚗 Машина 1 / 2 / 3 / 4\n\nПотом режим:\n💵 Наличка / 💳 Безнал / ➖ Долг\n\nПиши строго:\nЗаведение, адрес - товар', mainKeyboard));
bot.command('sverka', (ctx) => ctx.reply(sverkaText(), mainKeyboard));
bot.command('sverka1', (ctx) => ctx.reply(`🧾 СВЕРКА ЗА ДЕНЬ\n\n${sverkaOneMachine('1')}`, mainKeyboard));
bot.command('sverka2', (ctx) => ctx.reply(`🧾 СВЕРКА ЗА ДЕНЬ\n\n${sverkaOneMachine('2')}`, mainKeyboard));
bot.command('sverka3', (ctx) => ctx.reply(`🧾 СВЕРКА ЗА ДЕНЬ\n\n${sverkaOneMachine('3')}`, mainKeyboard));
bot.command('sverka4', (ctx) => ctx.reply(`🧾 СВЕРКА ЗА ДЕНЬ\n\n${sverkaOneMachine('4')}`, mainKeyboard));
bot.command('mashina', (ctx) => { const m = ctx.message.text.replace(/^\/mashina\s*/i, '').trim(); if (!['1', '2', '3', '4'].includes(m)) return ctx.reply('Пиши так: /mashina 1 (от 1 до 4)', mainKeyboard); userMachine[ctx.from.id] = m; return ctx.reply(`✅ Выбрана 🚗 Машина ${m}\nТеперь кидай заявки этой машины.`, mainKeyboard); });
bot.command('yagody', (ctx) => ctx.reply(yagodyText(), mainKeyboard));
bot.command('prodazhi', (ctx) => ctx.reply(yagodyText(), mainKeyboard));
bot.command('tovary', (ctx) => ctx.reply(tovaryText(), mainKeyboard));
bot.command('clients', (ctx) => ctx.reply(clientsText(), mainKeyboard));
bot.command('dolgi', (ctx) => ctx.reply(dolgiText(), mainKeyboard));
bot.command('mesyac', (ctx) => ctx.reply(mesyacText(), mainKeyboard));
bot.command('sbros', (ctx) => { const m = getUserMachine(ctx.from.id); days[m] = { nalichka: [], beznal: [], dolg: [] }; ctx.reply(`Деньги Машины ${m} обнулены ✅\nРежим остался - кидай дальше.\nЯгоды, Долги и За месяц НЕ тронуты.\nДругие машины НЕ тронуты.\nДолги: 🗑 Сброс долгов\nЗа месяц: /sbros_mesyac`, mainKeyboard); });
bot.command('sbros_yagody', (ctx) => { berries = []; ctx.reply('Ягоды обнулены ✅\nДеньги НЕ тронуты.', mainKeyboard); });
bot.command('sbros_dolgi', (ctx) => { debtors = {}; ctx.reply('Все долги обнулены ✅', mainKeyboard); });
bot.command('sbros_mesyac', (ctx) => { monthly = {}; ctx.reply('За месяц обнулено ✅\nВсе ежемесячные клиенты сброшены.', mainKeyboard); });
bot.command('sbros_all', (ctx) => { days = { '1': { nalichka: [], beznal: [], dolg: [] }, '2': { nalichka: [], beznal: [], dolg: [] }, '3': { nalichka: [], beznal: [], dolg: [] }, '4': { nalichka: [], beznal: [], dolg: [] } }; berries = []; debtors = {}; monthly = {}; ctx.reply('Всё обнулено ✅ Деньги всех машин + ягоды + долги + за месяц.', mainKeyboard); });
bot.command('oplata', (ctx) => {
  const rest = ctx.message.text.replace(/^\/oplata\s*/i, '').trim(); const m = rest.match(/^(.+?)\s+(\d+)\s*$/);
  if (!m) return ctx.reply('Пиши так: /oplata Мубарак 500', mainKeyboard); const nameRaw = m[1].toLowerCase().trim(); const sum = parseFloat(m[2]);
  const key = Object.keys(debtors).find(k => fuzzyContains(k, nameRaw) || fuzzyContains(nameRaw, k)) || nameRaw;
  if (!debtors[key]) return ctx.reply(`У ${nameRaw} долга нет. Если он платит раз в месяц - смотри /mesyac и пиши /oplata_mesyac`, mainKeyboard);
  debtors[key].total -= sum; debtors[key].items.push(`Оплата -${sum} сом`);
  if (debtors[key].total <= 0) { delete debtors[key]; return ctx.reply(`✅ ${key} - долг закрыт! Убран из списка должников.`, mainKeyboard); }
  ctx.reply(`✅ ${key} оплатил ${sum} сом\nОсталось должен: ${debtors[key].total} сом`, mainKeyboard);
});
bot.command('oplata_mesyac', (ctx) => {
  const rest = ctx.message.text.replace(/^\/oplata_mesyac\s*/i, '').trim(); const m = rest.match(/^(.+?)\s+(\d+)\s*$/);
  if (!m) return ctx.reply('Пиши так: /oplata_mesyac Мубарак 45000', mainKeyboard); const nameRaw = m[1].toLowerCase().trim(); const sum = parseFloat(m[2]);
  const key = Object.keys(monthly).find(k => fuzzyContains(k, nameRaw) || fuzzyContains(nameRaw, k)) || nameRaw;
  if (!monthly[key]) return ctx.reply(`У ${nameRaw} за месяц ничего нет.`, mainKeyboard);
  monthly[key].total -= sum; monthly[key].items.push(`Оплата за месяц -${sum} сом`);
  if (monthly[key].total <= 0) { delete monthly[key]; return ctx.reply(`✅ ${key} - оплатил весь месяц! Сброшен.`, mainKeyboard); }
  ctx.reply(`✅ ${key} оплатил за месяц ${sum} сом\nОсталось за месяц: ${monthly[key].total} сом`, mainKeyboard);
});
bot.command('del_dolg', (ctx) => { const nameRaw = ctx.message.text.replace(/^\/del_dolg\s*/i, '').trim().toLowerCase(); if (!nameRaw) return ctx.reply('Пиши так: /del_dolg Мубарак', mainKeyboard); const key = Object.keys(debtors).find(k => fuzzyContains(k, nameRaw) || fuzzyContains(nameRaw, k)); if (!key) return ctx.reply(`Не нашел должника: ${nameRaw}`, mainKeyboard); delete debtors[key]; ctx.reply(`✅ Убран из должников: ${key}`, mainKeyboard); });
bot.command('del_mesyac', (ctx) => { const nameRaw = ctx.message.text.replace(/^\/del_mesyac\s*/i, '').trim().toLowerCase(); if (!nameRaw) return ctx.reply('Пиши так: /del_mesyac Мубарак', mainKeyboard); const key = Object.keys(monthly).find(k => fuzzyContains(k, nameRaw) || fuzzyContains(nameRaw, k)); if (!key) return ctx.reply(`Не нашел в за месяц: ${nameRaw}`, mainKeyboard); delete monthly[key]; ctx.reply(`✅ Убран из за месяц: ${key}`, mainKeyboard); });
bot.command('ne_dolg', (ctx) => { const name = ctx.message.text.replace(/^\/ne_dolg\s*/i, '').trim().toLowerCase(); if (!name) return ctx.reply('Пиши так: /ne_dolg Васаби', mainKeyboard); if (!excludeDebtors.includes(name)) excludeDebtors.push(name); if (!monthlyClients.includes(name)) monthlyClients.push(name); const key = Object.keys(debtors).find(k => fuzzyContains(k, name)); if (key) delete debtors[key]; ctx.reply(`✅ ${name} больше НЕ будет записываться в должники.\nТеперь он платит раз в месяц и будет копиться в 📅 За месяц.\nВернуть в должники: /dolg_da ${name}`, mainKeyboard); });
bot.command('dolg_da', (ctx) => { const name = ctx.message.text.replace(/^\/dolg_da\s*/i, '').trim().toLowerCase(); excludeDebtors = excludeDebtors.filter(e => e !== name); monthlyClients = monthlyClients.filter(e => e !== name); ctx.reply(`✅ ${name} снова будет записываться в должники.\nИз 📅 За месяц убран.`, mainKeyboard); });
bot.command('add_mesyac', (ctx) => { const name = ctx.message.text.replace(/^\/add_mesyac\s*/i, '').trim().toLowerCase(); if (!name) return ctx.reply('Пиши так: /add_mesyac Васаби', mainKeyboard); if (!monthlyClients.includes(name)) monthlyClients.push(name); if (!excludeDebtors.includes(name)) excludeDebtors.push(name); ctx.reply(`✅ ${name} теперь платит раз в месяц.\nОн не будет в должниках, а будет копиться в 📅 За месяц.`, mainKeyboard); });
bot.command('del_mesyac_client', (ctx) => { const name = ctx.message.text.replace(/^\/del_mesyac_client\s*/i, '').trim().toLowerCase(); monthlyClients = monthlyClients.filter(e => e !== name); excludeDebtors = excludeDebtors.filter(e => e !== name); ctx.reply(`✅ ${name} убран из ежемесячных. Теперь он снова обычный должник.`, mainKeyboard); });
bot.command('spisok_ne_dolg', (ctx) => { ctx.reply(`Не в должники: ${excludeDebtors.length ? excludeDebtors.join(', ') : 'никого'}\nПлатят раз в месяц: ${monthlyClients.length ? monthlyClients.join(', ') : 'никого'}\n\nДобавить ежемесячного: /add_mesyac Васаби\nДобавить в не-должники: /ne_dolg Васаби`, mainKeyboard); });
bot.command('add', (ctx) => { const args = ctx.message.text.replace(/^\/add\s*/i, '').trim().split(/\s+/); const price = parseFloat(args.pop()); const name = args.join(' ').toLowerCase().trim(); if (!name || isNaN(price)) return ctx.reply('Пиши так: /add Киви 450', mainKeyboard); PRICES[name] = price; ctx.reply(`✅ Добавлено: ${name} - ${price} сом\nТеперь можно кидать: ${name} - 2кг`, mainKeyboard); });
bot.command('add_zavedenie', (ctx) => { const name = ctx.message.text.replace(/^\/add_zavedenie\s*/i, '').trim().toLowerCase(); if (!name) return ctx.reply('Пиши так: /add_zavedenie Васаби', mainKeyboard); if (CLIENT_PRICES[name]) return ctx.reply(`Заведение ${name} уже есть. Добавь ему цены: /add_client ${name} клубника 250`, mainKeyboard); CLIENT_PRICES[name] = {}; ctx.reply(`✅ Заведение создано: ${name}\nТеперь добавь ему цены:\n/add_client ${name} клубника 250\n/add_client ${name} малина 350\nЕсли лёд по 25: /add_ice25 ${name}`, mainKeyboard); });
bot.command('copy_client', (ctx) => { const rest = ctx.message.text.replace(/^\/copy_client\s*/i, '').trim(); const parts = rest.split(/\s+/); if (parts.length < 2) return ctx.reply('Пиши так: /copy_client Мубарак НовоеЗаведение', mainKeyboard); const from = parts[0].toLowerCase(); const to = parts.slice(1).join(' ').toLowerCase(); const fromKey = Object.keys(CLIENT_PRICES).find(c => c === from) || extractClientFuzzy(from); if (!fromKey) return ctx.reply(`Не нашел заведение: ${from}`, mainKeyboard); CLIENT_PRICES[to] = { ...CLIENT_PRICES[fromKey] }; ctx.reply(`✅ Скопировано: прайс ${fromKey} -> ${to}\nТеперь можешь менять цены: /add_client ${to} клубника 240`, mainKeyboard); });
bot.command('add_client', (ctx) => { const rest = ctx.message.text.replace(/^\/add_client\s*/i, '').trim(); const m = rest.match(/^(.+?)\s+(.+?)\s+(\d+)\s*$/); if (!m) return ctx.reply('Пиши так: /add_client Мубарак киви 400', mainKeyboard); const clientRaw = m[1].toLowerCase().trim(); const prodRaw = m[2].toLowerCase().trim(); const price = parseFloat(m[3]); let clientKey = Object.keys(CLIENT_PRICES).find(c => c === clientRaw) || extractClientFuzzy(clientRaw) || clientRaw; if (!CLIENT_PRICES[clientKey]) CLIENT_PRICES[clientKey] = {}; CLIENT_PRICES[clientKey][prodRaw] = price; ctx.reply(`✅ Для клиента ${clientKey}: ${prodRaw} - ${price} сом`, mainKeyboard); });
bot.command('add_ice25', (ctx) => { const name = ctx.message.text.replace(/^\/add_ice25\s*/i, '').trim().toLowerCase(); if (!name) return ctx.reply('Пиши так: /add_ice25 Васаби', mainKeyboard); if (!ICE_25_KEYWORDS.includes(name)) ICE_25_KEYWORDS.push(name); ctx.reply(`✅ ${name} - теперь лёд по 25 сом\nКраш всё равно по 40 для всех.`, mainKeyboard); });
bot.command('del_ice25', (ctx) => { const name = ctx.message.text.replace(/^\/del_ice25\s*/i, '').trim().toLowerCase(); ICE_25_KEYWORDS = ICE_25_KEYWORDS.filter(k => k !== name); ctx.reply(`✅ ${name} - теперь лёд по 30 сом`, mainKeyboard); });
bot.command('del', (ctx) => { const name = ctx.message.text.replace(/^\/del\s*/i, '').trim().toLowerCase(); if (!name) return ctx.reply('Пиши так: /del Киви', mainKeyboard); if (PRICES[name]) { delete PRICES[name]; return ctx.reply(`✅ Удалено: ${name}`, mainKeyboard); } return ctx.reply(`Не нашел товар: ${name}`, mainKeyboard); });
bot.command('del_client', (ctx) => { const name = ctx.message.text.replace(/^\/del_client\s*/i, '').trim().toLowerCase(); if (!name) return ctx.reply('Пиши так: /del_client Васаби', mainKeyboard); if (CLIENT_PRICES[name]) { delete CLIENT_PRICES[name]; return ctx.reply(`✅ Заведение удалено: ${name}`, mainKeyboard); } return ctx.reply(`Не нашел заведение: ${name}`, mainKeyboard); });

bot.on('text', (ctx) => {
  const userId = ctx.from.id; const text = ctx.message.text.trim(); const low = text.toLowerCase(); const machine = getUserMachine(userId);
  if (['ayy', 'ау', 'ауу', 'привет', 'hello', 'hi', 'ку', 'эй', 'ты тут', 'ты здесь', 'ало', 'алло'].includes(low)) return ctx.reply('Я тут ✅\nЖми машину внизу 👇\n🚗 Машина 1 / 2 / 3 / 4', mainKeyboard);
  const mashinaMatch = low.match(/машина\s*([1-4])/);
  if (mashinaMatch) { userMachine[userId] = mashinaMatch[1]; userClient[userId] = null; return ctx.reply(`✅ Выбрана 🚗 Машина ${mashinaMatch[1]}\nТеперь жми 💵 Наличка / 💳 Безнал / ➖ Долг`, mainKeyboard); }
  if (low.includes('наличка')) { userMode[userId] = 'nalichka'; userClient[userId] = null; return ctx.reply(`✅ Режим: НАЛИЧКА | 🚗 Машина ${machine}\nКидай заявки строго:\nЗаведение, адрес - товар`, mainKeyboard); }
  if (low.includes('безнал')) { userMode[userId] = 'beznal'; userClient[userId] = null; return ctx.reply(`✅ Режим: БЕЗНАЛ | 🚗 Машина ${machine}\nКидай заявки строго:\nЗаведение, адрес - товар`, mainKeyboard); }
  if (low.includes('долг') && !low.includes('долги') && !low.includes('сброс долгов')) { userMode[userId] = 'dolg'; userClient[userId] = null; return ctx.reply(`✅ Режим: ДОЛГ | 🚗 Машина ${machine}\nКидай заявки строго:\nЗаведение, адрес - товар`, mainKeyboard); }
  if (low.includes('сброс долгов')) { debtors = {}; return ctx.reply('Все долги обнулены ✅', mainKeyboard); }
  if (low.includes('сброс ягод') || low.includes('сброс ягоды')) { berries = []; return ctx.reply('Ягоды обнулены ✅ Деньги не тронуты.', mainKeyboard); }
  if (low.includes('сброс')) { days[machine] = { nalichka: [], beznal: [], dolg: [] }; return ctx.reply(`Деньги Машины ${machine} обнулены ✅ Режим остался - кидай дальше.\nЯгоды, Долги и За месяц НЕ тронуты.\nДругие машины НЕ тронуты.`, mainKeyboard); }
  if (low.includes('сверка')) return ctx.reply(sverkaText(), mainKeyboard);
  if (low.includes('за месяц') || low === 'месяц' || low.includes('месяц')) return ctx.reply(mesyacText(), mainKeyboard);
  if (low.includes('долги') || low.includes('должники')) return ctx.reply(dolgiText(), mainKeyboard);
  if (low.includes('ягоды') || low.includes('по ягодам') || low.includes('продажи')) return ctx.reply(yagodyText(), mainKeyboard);
  if (low.includes('товары')) return ctx.reply(tovaryText(), mainKeyboard);
  if (low.includes('клиенты') || low.includes('заведения')) return ctx.reply(clientsText(), mainKeyboard);
  if (low.includes('оплатил за месяц') || low.includes('оплата за месяц')) {
    const m = text.match(/(\d+)\s*$/); const namePart = text.replace(/оплатил за месяц|оплата за месяц/gi, '').replace(/\d+/g, '').trim();
    if (m && namePart) { const sum = parseFloat(m[1]); const key = Object.keys(monthly).find(k => fuzzyContains(k, namePart) || fuzzyContains(namePart, k)); if (!key) return ctx.reply(`У ${namePart} за месяц ничего нет.`, mainKeyboard); monthly[key].total -= sum; if (monthly[key].total <= 0) { delete monthly[key]; return ctx.reply(`✅ ${key} - оплатил весь месяц! Сброшен.`, mainKeyboard); } return ctx.reply(`✅ ${key} оплатил за месяц ${sum} сом\nОсталось за месяц: ${monthly[key].total} сом`, mainKeyboard); }
  }
  if (low.includes('оплатил') || low.startsWith('оплата')) {
    const m = text.match(/(\d+)\s*$/); const namePart = text.replace(/оплатил|оплата/gi, '').replace(/\d+/g, '').trim();
    if (m && namePart) { const sum = parseFloat(m[1]); const key = Object.keys(debtors).find(k => fuzzyContains(k, namePart) || fuzzyContains(namePart, k)); if (!key) return ctx.reply(`У ${namePart} долга нет. Если он платит раз в месяц - пиши: ${namePart} оплатил за месяц ${sum}`, mainKeyboard); debtors[key].total -= sum; if (debtors[key].total <= 0) { delete debtors[key]; return ctx.reply(`✅ ${key} - долг закрыт! Убран из списка.`, mainKeyboard); } return ctx.reply(`✅ ${key} оплатил ${sum} сом\nОсталось: ${debtors[key].total} сом`, mainKeyboard); }
  }
  if (low.startsWith('добавить ') || low.startsWith('добавь ')) { const rest = text.replace(/^добавить\s+/i, '').replace(/^добавь\s+/i, '').trim(); const parts = rest.split(/\s+/); const price = parseFloat(parts.pop()); const name = parts.join(' ').toLowerCase().trim(); if (!name || isNaN(price)) return ctx.reply('Пиши так: добавить Киви 450', mainKeyboard); PRICES[name] = price; return ctx.reply(`✅ Добавлено: ${name} - ${price} сом`, mainKeyboard); }
  if (low.startsWith('сдал')) { const m = text.match(/(\d+)/); if (!m) return ctx.reply('Напиши: Сдал 12000', mainKeyboard); const sdal = parseInt(m[1]); const nuzhno = totalOf(getDay(machine).nalichka); const razn = sdal - nuzhno; if (razn === 0) return ctx.reply(`✅ Сошлось! Машина ${machine} сдал ${sdal}, нужно ${nuzhno}.`, mainKeyboard); if (razn < 0) return ctx.reply(`❌ Не хватает: ${Math.abs(razn)} сом\nМашина ${machine} сдал: ${sdal}\nНужно: ${nuzhno}`, mainKeyboard); return ctx.reply(`⚠️ Лишнее: +${razn} сом\nМашина ${machine} сдал: ${sdal}\nНужно: ${nuzhno}`, mainKeyboard); }
  const mode = userMode[userId]; if (!mode) return ctx.reply('Жми машину внизу 👇\n🚗 Машина 1 / 2 / 3 / 4\nПотом 💵 Наличка / 💳 Безнал / ➖ Долг', mainKeyboard);
  if (text.includes('\n')) {
    const lines = text.split('\n').map(s => s.trim()).filter(Boolean); let startIdx = 0; if (/^(наличка|безнал|долг)/i.test(lines[0])) startIdx = 1;
    let currentClient = userClient[userId] || null; let msgs = []; let notes = []; let orderTotal = 0;
    for (let i = startIdx; i < lines.length; i++) {
      const line = lines[i]; const parsed = parseStrictLine(line);
      if (parsed && parsed.kind === 'header') { currentClient = extractClient(parsed.client) || parsed.client; userClient[userId] = currentClient; msgs.push(`📍 ${currentClient}, ${parsed.address}:`); continue; }
      if (isIgnoreLine(line)) { notes.push(line); continue; }
      if (line.includes(',') && !line.includes('-') && /\d/.test(line) && !line.trim().endsWith(':')) { msgs.push(`⚠️ Неправильный формат: ${line}\nПиши строго: Заведение, адрес - товар`); continue; }
      const r = addOne(line, mode, currentClient, machine);
      if (r.error) msgs.push(`⚠️ ${r.error} - ${line}`);
      else { let extra = ''; if (mode === 'dolg') { if (r.inMonthly) extra = ` 📅 за месяц: ${r.debtorName} за месяц теперь ${monthly[r.debtorName.toLowerCase()]?.total} сом`; else if (r.inDebtors) extra = ` 💸 в должники: ${r.debtorName} должен теперь ${debtors[r.debtorName.toLowerCase()]?.total} сом`; else extra = ` (не в должники)`; } msgs.push(`  ${line} = ${r.total} сом (${r.qty}кг x ${r.price} - ${r.name})${extra}`); orderTotal += r.total; }
    }
    let out = `🚗 Машина ${machine}\n${msgs.join('\n')}\n\nСумма этой заявки: ${orderTotal} сом\nИтого ${mode} Машина ${machine}: ${totalOf(getDay(machine)[mode])} сом`; if (notes.length) out += `\n📝 Заметка (не считалось): ${notes.join(', ')}`; return ctx.reply(out, mainKeyboard);
  }
  const parsedSingle = parseStrictLine(text);
  if (parsedSingle && parsedSingle.kind === 'header') { const c = extractClient(parsedSingle.client) || parsedSingle.client; userClient[userId] = c; return ctx.reply(`📍 Клиент: ${c}, ${parsedSingle.address}\nКидай теперь его товары.`, mainKeyboard); }
  if (text.includes(',') && !text.includes('-') && /\d/.test(text)) return ctx.reply(`⚠️ Неправильный формат: ${text}\nПиши строго: Заведение, адрес - товар\nПример: Васаби, аламедин - 10кг`, mainKeyboard);
  if (isIgnoreLine(text)) return ctx.reply(`📝 Понял, заметка: ${text}\nНе считал как товар.`, mainKeyboard);
  const r = addOne(text, mode, userClient[userId], machine); if (r.error) return ctx.reply(`⚠️ ${r.error}`, mainKeyboard);
  const names = { nalichka: 'Наличка', beznal: 'Безнал', dolg: 'Долг' }; let extra = '';
  if (mode === 'dolg') { if (r.inMonthly) extra = `\n📅 За месяц: ${r.debtorName} за месяц теперь ${monthly[r.debtorName.toLowerCase()]?.total} сом`; else if (r.inDebtors) extra = `\n💸 В должники: ${r.debtorName} должен теперь ${debtors[r.debtorName.toLowerCase()]?.total} сом`; else extra = `\n(не в должники)`; }
  ctx.reply(`✅ 🚗 Машина ${machine} | ${text} = ${r.total} сом (${r.qty}кг x ${r.price} - ${r.name})\nИтого ${names[mode]} Машина ${machine}: ${r.typeTotal} сом${extra}`, mainKeyboard);
});
bot.catch((err) => console.log('Ошибка бота:', err.message));
bot.launch().then(() => console.log('Bot started!'));
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
