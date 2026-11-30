const { Telegraf } = require('telegraf');
const bot = new Telegraf(process.env.BOT_TOKEN);

// ===== ПРАЙС =====
// ключ - как ты пишешь в заявке, цена - сом/кг
const PRICES = {
  // Замороженные ягоды
  'клубника': 270,
  'малина': 380,
  'смородина черная': 660,
  'черная смородина': 660,
  'смородина': 660,
  'смородина красная': 310,
  'красная смородина': 310,
  'облепиха': 360,
  'ежевика': 340,
  'вишня': 550,
  'голубика': 590,
  'клюква': 620,
  'черника': 600,
  'брусника': 580,
  'манго': 600,
  'ананас': 500,
  'маракуйя': 790,
  'мед': 350,
  'шин лайн': 300,
  'шинлайн': 300,
  'умут': 280,
  // Пюре Бахчабар
  'пюре манго': 580,
  'пюре маракуя': 780,
  'пюре ананас': 630,
  'пюре малина': 640,
  'пюре вишня': 540,
  'пюре банан': 570,
  'пюре клубника': 480,
  'пюре облепиха': 510,
  'пюре черника': 830,
  'пюре смородина': 730,
  'пюре яблоко': 480,
  // Лёд - будет уточняться, пока так:
  'лед': 30,
  'лёд': 30,
};

// ===== ХРАНИЛИЩЕ ЗА ДЕНЬ =====
let day = { nalichka: [], beznal: [], dolg: [], nepoznano: [] };

function findPrice(line) {
  const low = line.toLowerCase();
  // сначала ищем самые длинные совпадения, чтобы "пюре малина" не спутать с "малина"
  const keys = Object.keys(PRICES).sort((a,b) => b.length - a.length);
  for (const k of keys) {
    if (low.includes(k)) return { name: k, price: PRICES[k] };
  }
  return null;
}

function parseList(text, type) {
  const lines = text.split('\n').map(s => s.trim()).filter(Boolean);
  let added = 0, sum = 0;
  let errors = [];

  for (const line of lines) {
    if (/^(наличка|безнал|долг)/i.test(line)) continue;
    if (/^(сдал|сверка|сброс)/i.test(line)) continue;

    // количество - последнее число в строке
    const m = line.match(/(\d+[.,]?\d*)\s*(кг|kg)?\s*$/i);
    if (!m) { errors.push(line); continue; }
    const qty = parseFloat(m[1].replace(',', '.'));

    const found = findPrice(line);
    if (!found) { errors.push(line + ' - нет в прайсе'); continue; }

    const total = Math.round(qty * found.price);
    day[type].push({ line, qty, name: found.name, price: found.price, total });
    sum += total;
    added++;
  }
  return { added, sum, errors };
}

function totalOf(arr) {
  return arr.reduce((s, x) => s + x.total, 0);
}

function sverkaText() {
  const n = totalOf(day.nalichka);
  const b = totalOf(day.beznal);
  const d = totalOf(day.dolg);
  const itogo = n + b + d;
  return `🧾 *СВЕРКА ЗА ДЕНЬ*\n\n` +
    `💵 Наличка: ${n} сом (${day.nalichka.length} поз.)\n` +
    `💳 Безнал: ${b} сом (${day.beznal.length} поз.)\n` +
    `➖ Долг: ${d} сом (${day.dolg.length} поз.)\n` +
    `—————————\n` +
    `📦 ИТОГО заявок: *${itogo} сом*`;
}

// ===== КОМАНДЫ =====
bot.start((ctx) => {
  ctx.reply(
    'Привет! Я бот сверки выручки.\n\n' +
    'Кидай мне так:\n' +
    'Наличка\nКлубника 20\nМалина 10\n\n' +
    'или\n' +
    'Безнал\nПюре манго 5\n\n' +
    'или\n' +
    'Долг\nВишня 10\n\n' +
    'Команды:\n/sverka - итог за день\n/sbros - обнулить день'
  );
});

bot.command('sverka', (ctx) => ctx.replyWithMarkdown(sverkaText()));
bot.command('sbros', (ctx) => {
  day = { nalichka: [], beznal: [], dolg: [], nepoznano: [] };
  ctx.reply('День обнулен ✅ Кидай новые пачки.');
});

bot.on('text', (ctx) => {
  const text = ctx.message.text.trim();
  const low = text.toLowerCase();

  // Сдал наличку
  if (low.startsWith('сдал')) {
    const m = text.match(/(\d+)/);
    if (!m) return ctx.reply('Напиши так: Сдал 12000');
    const sdal = parseInt(m[1]);
    const nuzhno = totalOf(day.nalichka);
    const razn = sdal - nuzhno;
    if (razn === 0) return ctx.reply(`✅ Наличка сошлась! Сдал ${sdal}, нужно было ${nuzhno}.`);
    if (razn < 0) return ctx.reply(`❌ Не хватает налички: ${Math.abs(razn)} сом\nСдал: ${sdal}\nНужно было: ${nuzhno}`);
    return ctx.reply(`⚠️ Лишняя наличка: +${razn} сом\nСдал: ${sdal}\nНужно было: ${nuzhno}`);
  }

  // Определяем пачку
  let type = null;
  if (low.startsWith('наличка')) type = 'nalichka';
  if (low.startsWith('безнал')) type = 'beznal';
  if (low.startsWith('долг')) type = 'dolg';

  if (!type) {
    return ctx.reply('Начни с одного слова: Наличка / Безнал / Долг\n\nПример:\nНаличка\nКлубника 20\nМалина 10');
  }

  const res = parseList(text, type);
  const names = { nalichka: 'Наличка', beznal: 'Безнал', dolg: 'Долг' };
  let msg = `✅ ${names[type]} принято: ${res.added} поз. на ${res.sum} сом\nВсего ${names[type].toLowerCase()} за день: ${totalOf(day[type])} сом`;
  if (res.errors.length) msg += `\n\n⚠️ Не понял строки:\n` + res.errors.join('\n');
  ctx.reply(msg);
});

bot.launch().then(() => console.log('Bot started!'));
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
