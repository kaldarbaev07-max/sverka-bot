const TelegramBot = require('node-telegram-bot-api');
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

const token = process.env.BOT_TOKEN;
const bot = new TelegramBot(token, { polling: true });

const ADMIN_ID = 7658553826;

bot.onText(/\/start/, (msg) => {
  bot.sendMessage(msg.chat.id, `Привет! 👋\n\nЯ бот для сверки.\n\nКоманды:\n/sverka - начать сверку\n/help - помощь`);
});

bot.onText(/\/help/, (msg) => {
  bot.sendMessage(msg.chat.id, `Как пользоваться:\n1. Нажми /sverka\n2. Отправь мне 2 фото чеков\n3. Я отправлю их админу на проверку`);
});

bot.onText(/\/sverka/, (msg) => {
  bot.sendMessage(msg.chat.id, `Отправь 2 фото чеков одним сообщением или по очереди. Я перешлю их на проверку.`);
});

let photos = {};
bot.on('photo', (msg) => {
  const chatId = msg.chat.id;
  if (!photos[chatId]) photos[chatId] = [];
  photos[chatId].push(msg.photo[msg.photo.length-1].file_id);
  if (photos[chatId].length === 1) {
    bot.sendMessage(chatId, `Фото 1 принято ✅\nОтправь второе фото.`);
  } else if (photos[chatId].length >= 2) {
    bot.sendMessage(chatId, `Оба фото получены ✅\nОтправляю на проверку...`);
    bot.sendMessage(ADMIN_ID, `Новая сверка от @${msg.from.username || msg.from.first_name} (ID: ${chatId})`);
    photos[chatId].forEach(fid => bot.sendPhoto(ADMIN_ID, fid));
    photos[chatId] = [];
    bot.sendMessage(chatId, `Готово! Ожидай результат.`);
  }
});

app.get('/', (req, res) => res.send('Bot is running!'));
app.listen(PORT, () => console.log('Server on ' + PORT));
