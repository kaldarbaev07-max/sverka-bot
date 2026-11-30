const { Telegraf } = require('telegraf');

const bot = new Telegraf(process.env.BOT_TOKEN);

bot.start((ctx) => {
  ctx.reply('Привет! Я бот для сверки.\n\nПришли мне 2 файла для сверки - сначала первый, потом второй.');
});

bot.on('document', async (ctx) => {
  ctx.reply('Файл получил. Пришли второй файл.');
});

bot.on('text', (ctx) => {
  ctx.reply('Понял: ' + ctx.message.text + '\nПришли файл для сверки.');
});

bot.launch().then(() => {
  console.log('Bot started!');
});

// Чтобы Render не выключал бота
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
