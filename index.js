const { Telegraf } = require('telegraf');
const bot = new Telegraf(process.env.BOT_TOKEN);

// ===== ОБЩИЙ ПРАЙС =====
const PRICES = {
  'клубника': 270, 'малина': 380,
  'смородина черная': 660, 'черная смородина': 660, 'смородина': 660,
  'смородина красная': 310, 'красная смородина': 310,
  'облепиха': 360, 'ежевика': 340, 'вишня': 550, 'голубика': 590,
  'клюква': 620, 'черника': 600, 'брусника': 580,
  'манго': 600, 'ананас': 500, 'маракуйя': 790, 'мед': 350,
  'шин лайн': 300, 'шинлайн': 300, 'умут': 280,
  'пюре манго': 580, 'пюре маракуя': 780, 'пюре ананас': 630,
  'пюре малина': 640, 'пюре вишня': 540, 'пюре банан': 570,
  'пюре клубника': 480, 'пюре облепиха': 510, 'пюре черника': 830,
  'пюре смородина': 730, 'пюре яблоко': 480,
  'лед': 30, 'лёд': 30,
};

// ===== ОСОБЫЕ ПРАЙСЫ =====
const CLIENT_PRICES = {
  // Вкус Востока и Иксиан - один прайс
  'вкус востока': {
    'клубника': 250, 'малина': 350, 'черная смородина': 650, 'смородина': 650,
    'красная смородина': 300, 'смородина красная': 300, 'облепиха': 350,
    'ежевика': 330, 'вишня': 520, 'голубика': 590, 'клюква': 620,
    'маракуйя': 780, 'манго': 600,
  },
  'иксиан': {
    'клубника': 250, 'малина': 350, 'черная смородина': 650, 'смородина': 650,
    'красная смородина': 300, 'смородина красная': 300, 'облепиха': 350,
    'ежевика': 330, 'вишня': 520, 'голубика': 590, 'клюква': 620,
    'маракуйя': 780, 'манго': 600,
  },
  'макаронная': {
    'клубника': 250, 'малина': 350, 'черная смородина': 640, 'смородина': 640,
    'ананас': 500, 'облепиха': 340, 'клюква': 580,
  },
  'ван бакс': {
    'клубника': 250, 'малина': 350, 'облепиха': 350, 'мед': 320,
  },
  'ванбакс': {
    'клубника': 250, 'малина': 350, 'облепиха': 350, 'мед': 320,
  },
  'мубарак': {
    'клубника': 220, 'малина': 340, 'черная смородина': 640, 'смородина': 640,
    'облепиха': 340, 'манго': 600, 'маракуйя': 780,
  },
};

let day = { nalichka: [], beznal: [], dolg: [] };

function findPrice(line) {
  const low = line.toLowerCase();
  // 1. Ищем клиента в строке
  for (const client of Object.keys(CLIENT_PRICES)) {
    if (low.includes(client)) {
      const cp = CLIENT_PRICES[client];
      const keys = Object.keys(cp).sort((a,b) => b.length - a.length);
      for (const k of keys) {
        if (low.includes(k)) return { name: `${client} - ${k}`, price: cp[k] };
      }
    }
  }
  // 2. Если клиента нет - общий прайс
  const keys = Object.keys(PRICES).sort((a,b) => b.length - a.length);
  for (const k of keys) {
    if (low.includes(k)) return { name: k, price: PRICES[k] };
  }
  return null;
}

function parseList(text, type) {
  const lines = text.split('\n').map(s => s.trim()).filter(Boolean);
  let added = 0, sum = 0, errors = [];
  for (const line of lines) {
    if (/^(наличка|безнал|долг)/i.test(line)) continue;
    const m = line.match(/(\d+[.,]?\d*)\s*(кг|kg)?\s*$/i);
    if (!m) { errors.push(line); continue; }
    const qty = parseFloat(m[1].replace(',', '.'));
    const found = findPrice(line);
    if (!found) { errors.push(line + ' - нет в прайсе'); continue; }
    const total = Math.round(qty * found.price);
    day[type].push({ line, qty, name: found.name, price: found.price, total });
    sum += total; added++;
  }
  return { added, sum, errors };
}

function totalOf(arr) { return arr.reduce((s, x) => s + x.total, 0); }

function sverkaText() {
  const n = totalOf(day.nalichka), b = totalOf(day.beznal), d = totalOf(day.dolg);
  return `🧾 *СВЕРКА ЗА ДЕНЬ*\n\n💵 Наличка: ${n} сом (${day.nalichka.length} поз.)\n💳 Безнал: ${b} сом (${day.beznal.length} поз.)\n➖ Долг: ${d} сом (${day.dolg.length} поз.)\n—————————\n📦 ИТОГО: *${n+b+d} сом*`;
}

bot.start((ctx) => ctx.reply(
  'Привет! Бот сверки выручки.\n\nКидай:\nНаличка\nМубарак клубника 20\nКлубника 10\n\nКоманды:\n/sverka - итог\n/sbros - обнулить'
));
bot.command('sverka', (ctx) => ctx.replyWithMarkdown(sverkaText()));
bot.command('sbros', (ctx) => {
  day = { nalichka: [], beznal: [], dolg: [] };
  ctx.reply('День обнулен ✅');
});

bot.on('text', (ctx) => {
  const text = ctx.message.text.trim();
  const low = text.toLowerCase();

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

  let type = null;
  if (low.startsWith('наличка')) type = 'nalichka';
  if (low.startsWith('безнал')) type = 'beznal';
  if (low.startsWith('долг')) type = 'dolg';
  if (!type) return ctx.reply('Начни с: Наличка / Безнал / Долг');

  const res = parseList(text, type);
  const names = { nalichka: 'Наличка', beznal: 'Безнал', dolg: 'Долг' };
  let msg = `✅ ${names[type]}: +${res.added} поз. на ${res.sum} сом\nВсего ${names[type].toLowerCase()}: ${totalOf(day[type])} сом`;
  if (res.errors.length) msg += `\n\n⚠️ Не понял:\n` + res.errors.join('\n');
  ctx.reply(msg);
});

bot.launch().then(() => console.log('Bot started!'));
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
