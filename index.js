const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// !!! ПОМЕНЯЙ НА СВОЙ НОМЕР АДМИНА !!!
// Формат: код страны без + , например для Кыргызстана 996700123456
const ADMIN_NUMBER = 'const ADMIN_NUMBER = '996501800801@c.us';';

const client = new Client({
  authStrategy: new LocalAuth(),
  puppeteer: {
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage', '--disable-gpu']
  }
});

client.on('qr', (qr) => {
  console.log('QR CODE:');
  qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
  console.log('Бот готов! WhatsApp подключен ✅');
});

let photos = {};

client.on('message', async (msg) => {
  // Игнорируем свои сообщения и группы
  if (msg.fromMe) return;
  const chatId = msg.from;
  const text = msg.body ? msg.body.toLowerCase().trim() : '';

  if (text === 'привет' || text === 'hi' || text === 'старт' || text === 'start') {
    await msg.reply('Привет! 👋\n\nЯ бот для сверки.\n\nНапиши *сверка* чтобы начать.\nНапиши *помощь* для помощи.');
    return;
  }

  if (text === 'помощь' || text === 'help') {
    await msg.reply('Как пользоваться:\n1. Напиши *сверка*\n2. Отправь мне 2 фото чеков\n3. Я отправлю их админу на проверку');
    return;
  }

  if (text === 'сверка' || text === 'sverka') {
    photos[chatId] = [];
    await msg.reply('Отправь 2 фото чеков. Я перешлю их на проверку.');
    return;
  }

  if (msg.hasMedia) {
    if (!photos[chatId]) photos[chatId] = [];
    const media = await msg.downloadMedia();
    photos[chatId].push(media);

    if (photos[chatId].length === 1) {
      await msg.reply('Фото 1 принято ✅\nОтправь второе фото.');
    } else if (photos[chatId].length >= 2) {
      await msg.reply('Оба фото получены ✅\nОтправляю на проверку...');
      await client.sendMessage(ADMIN_NUMBER, `Новая сверка от ${chatId}`);
      for (let m of photos[chatId]) {
        await client.sendMessage(ADMIN_NUMBER, m);
      }
      photos[chatId] = [];
      await msg.reply('Готово! Ожидай результат.');
    }
  }
});

client.initialize();

app.get('/', (req, res) => res.send('WhatsApp Bot is running!'));
app.listen(PORT, () => console.log('Server on ' + PORT));
