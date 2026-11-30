const { Telegraf } = require('telegraf');
const bot = new Telegraf(process.env.BOT_TOKEN);

const PRICES = {
  'клубника': 270, 'малина': 380,
  'смородина черная': 660, 'черная смородина': 660, 'смородина': 660,
  'смородина красная': 310, 'красная смородина': 310,
  'облепиха': 360, 'ежевика': 340, 'вишня': 550, 'голубика': 590,
  'клюква': 620, 'черника': 600, 'брусника': 580,
  'манго': 600, 'ананас': 500, 'маракуйя': 790, 'маракуя': 780, 'мед': 350,
  'шин лайн': 300, 'шинлайн': 300, 'умут': 280,
  'пюре манго': 580, 'пюре маракуя': 780, 'пюре ананас': 630,
  'пюре малина': 640, 'пюре вишня': 540, 'пюре банан': 570,
  'пюре клубника': 480, 'пюре облепиха': 510, 'пюре черника': 830,
  'пюре смородина': 730, 'пюре яблоко': 480,
  'кубик': 30, 'лед': 30, 'лёд': 30,
};

const CLIENT_PRICES = {
  'вкус востока': { 'клубника': 250, 'малина': 350, 'черная смородина': 650, 'смородина': 650, 'красная смородина': 300, 'смородина красная': 300, 'облепиха': 350, 'ежевика': 330, 'вишня': 520, 'голубика': 590, 'клюква': 620, 'маракуйя': 780, 'маракуя': 780, 'манго': 600 },
  'иксиан': { 'клубника': 250, 'малина': 350, 'черная смородина': 650, 'смородина': 650, 'красная смородина': 300, 'смородина красная': 300, 'облепиха': 350, 'ежевика': 330, 'вишня': 520, 'голубика': 590, 'клюква': 620, 'маракуйя': 780, 'маракуя': 780, 'манго': 600 },
  'макаронная': { 'клубника': 250, 'малина': 350, 'черная смородина': 640, 'смородина': 640, 'ананас': 500, 'облепиха': 340, 'клюква': 580 },
  'ван бакс': { 'клубника': 250, 'малина': 350, 'облепиха': 350, 'мед': 320 },
  'ванбакс': { 'клубника': 250, 'малина': 350, 'облепиха': 350, 'мед': 320 },
  'мубарак': { 'клубника': 220, 'малина': 340, 'черная смородина': 640, 'смородина': 640, 'облепиха': 340, 'манго': 600, 'маракуйя': 780, 'маракуя': 780 },
};

const ICE_PRICE = 30;
let day = { nalichka: [], beznal: [], dolg: [] };
let userMode = {}; // userId -> nalichka/beznal/dolg
let userClient = {}; // userId -> "Ихсанет, Политех" - текущий клиент для многострочных заявок

function findPrice(line, forcedClient) {
  let low = line.toLowerCase();
  let isBakh = low.includes('бах'); // бах = пюре Бахчабар

  // Если в строке "бах" - ищем как пюре: "манго бах" -> "пюре манго"
  // Сначала пробуем найти товар как пюре
  if (isBakh) {
    // убираем слово бах, чтобы найти чистый товар
    let clean = low.replace(/бах/g, '').trim();
    const keysPure = Object.keys(PRICES).filter(k => k.startsWith('пюре')).sort((a,b) => b.length - a.length);
    for (const k of keysPure) {
      let prod = k.replace('пюре ', '');
      if (clean.includes(prod)) return { name: `${k} (бах)`, price: PRICES[k] };
    }
  }

  // Клиент из шапки или из самой строки
  let clientName = forcedClient ? forcedClient.toLowerCase() : null;
  if (!clientName) {
    for (const c of Object.keys(CLIENT_PRICES)) if (low.includes(c)) { clientName = c; break; }
  }
  if (clientName && CLIENT_PRICES[clientName]) {
    const cp = CLIENT_PRICES[clientName];
    const keys = Object.keys(cp).sort((a,b) => b.length - a.length);
    for (const k of keys) if (low.includes(k)) return { name: `${clientName} - ${k}`, price: cp[k] };
    // клиент есть, товара нет -> лёд
    return { name: `${clientName} - лёд (кубик)`, price: ICE_PRICE };
  }

  // Общий прайс
  const keys = Object.keys(PRICES).sort((a,b) => b.length - a.length);
  for (const k of keys) if (low.includes(k)) return { name: k, price: PRICES[k] };

  // Вообще нет товара -> лёд
  return { name: 'лёд (кубик)', price: ICE_PRICE };
}

function totalOf(arr) { return arr.reduce((s, x) => s + x.total, 0); }
function sverkaText() {
  const n = totalOf(day.nalichka), b = totalOf(day.beznal), d = totalOf(day.dolg);
  return `🧾 *СВЕРКА ЗА ДЕНЬ*\n\n💵 Наличка: ${n} сом (${day.nalichka.length} поз.)\n💳 Безнал: ${b} сом (${day.beznal.length} поз.)\n➖ Долг: ${d} сом (${day.dolg.length} поз.)\n—————————\n📦 ИТОГО: *${n+b+d} сом*`;
}

function addOne(line, type, client) {
  const m = line.match(/(\d+[.,]?\d*)\s*(кг|kg)?/i);
  if (!m) return { error: 'нет количества' };
  const qty = parseFloat(m[1].replace(',', '.'));
  const found = findPrice(line, client);
  const total = Math.round(qty * found.price);
  const fullLine = client ? `${client}: ${line}` : line;
  day[type].push({ line: fullLine, qty, name: found.name, price: found.price, total });
  return { ok: true, qty, name: found.name, price: found.price, total, typeTotal: totalOf(day[type]) };
}

// Шапка клиента? "Ихсанет, Политех:" - заканчивается на : и нет цифр
function isClientHeader(line) {
  return line.trim().endsWith(':') && !/\d/.test(line);
}

bot.start((ctx) => ctx.reply('Привет! Бот сверки.\n\nНапиши: наличка\nПотом кидай заявки.\n\nМожно так:\nИхсанет, Политех:\nМанго бах 5 кг\n\nИли по одной:\nжираф, боконбаева - 30кг\n\n/sverka - итог\n/sbros - обнулить'));
bot.command('sverka', (ctx) => ctx.replyWithMarkdown(sverkaText()));
bot.command('sbros', (ctx) => { day = { nalichka: [], beznal: [], dolg: [] }; userMode = {}; userClient = {}; ctx.reply('День обнулен ✅ Напиши: наличка'); });

bot.on('text', (ctx) => {
  const userId = ctx.from.id;
  const text = ctx.message.text.trim();
  const low = text.toLowerCase();

  if (low === 'наличка') { userMode[userId] = 'nalichka'; userClient[userId] = null; return ctx.reply('✅ Режим: НАЛИЧКА\nКидай заявки по одной.'); }
  if (low === 'безнал') { userMode[userId] = 'beznal'; userClient[userId] = null; return ctx.reply('✅ Режим: БЕЗНАЛ\nКидай заявки по одной.'); }
  if (low === 'долг') { userMode[userId] = 'dolg'; userClient[userId] = null; return ctx.reply('✅ Режим: ДОЛГ\nКидай заявки по одной.'); }
  if (low === 'сверка' || low === '/sverka') return ctx.replyWithMarkdown(sverkaText());
  if (low === 'сброс' || low === '/sbros') { day = { nalichka: [], beznal: [], dolg: [] }; userMode = {}; userClient = {}; return ctx.reply('День обнулен ✅'); }

  if (low.startsWith('сдал')) {
    const m = text.match(/(\d+)/);
    if (!m) return ctx.reply('Напиши: Сдал 12000');
    const sdal = parseInt(m[1]);
    const nuzhno = totalOf(day.nalichka);
    const razn = sdal - nuzhno;
    if (razn === 0) return ctx.reply(`✅ Сошлось! Сдал ${sdal}, нужно ${nuzhno}.`);
    if (razn < 0) return ctx.reply(`❌ Не хватает: ${Math.abs(razn)} сом\nСдал: ${sdal}\nНужно: ${nuzhno}`);
    return ctx.reply(`⚠️ Лишнее: +${razn} сом\nСдал: ${sdal}\nНужно: ${nuzhno}`);
  }

  const mode = userMode[userId];
  if (!mode) return ctx.reply('Сначала напиши: наличка / безнал / долг');

  // Многострочное сообщение: шапка + список или просто список
  if (text.includes('\n')) {
    const lines = text.split('\n').map(s => s.trim()).filter(Boolean);
    // Если первая строка - режим (наличка\n...), пропускаем ее
    let startIdx = 0;
    if (/^(наличка|безнал|долг)/i.test(lines[0])) startIdx = 1;

    let currentClient = userClient[userId] || null;
    let msgs = [];
    let orderTotal = 0;
    for (let i = startIdx; i < lines.length; i++) {
      const line = lines[i];
      if (isClientHeader(line)) {
        currentClient = line.replace(':', '').trim();
        userClient[userId] = currentClient;
        msgs.push(`📍 ${currentClient}:`);
        continue;
      }
      const r = addOne(line, mode, currentClient);
      if (r.error) msgs.push(`⚠️ ${r.error}`);
      else { msgs.push(`  ${line} = ${r.total} сом (${r.qty}кг x ${r.price} - ${r.name})`); orderTotal += r.total; }
    }
    return ctx.reply(msgs.join('\n') + `\n\nСумма этой заявки: ${orderTotal} сом\nИтого ${mode}: ${totalOf(day[mode])} сом`);
  }

  // Одна строка - шапка клиента
  if (isClientHeader(text)) {
    const c = text.replace(':', '').trim();
    userClient[userId] = c;
    return ctx.reply(`📍 Клиент: ${c}\nКидай теперь его товары по одному, каждый отдельной строкой.`);
  }

  // Одна строка - обычная заявка
  const r = addOne(text, mode, userClient[userId]);
  if (r.error) return ctx.reply(`⚠️ ${r.error}`);
  const names = { nalichka: 'Наличка', beznal: 'Безнал', dolg: 'Долг' };
  ctx.reply(`✅ ${text} = ${r.total} сом (${r.qty}кг x ${r.price} - ${r.name})\nИтого ${names[mode]}: ${r.typeTotal} сом`);
});

bot.launch().then(() => console.log('Bot started!'));
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
