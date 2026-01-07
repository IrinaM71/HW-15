import { log } from "console";
import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";

const app = express();
const server = createServer(app);
const io = new Server(server);

// Раздача статических файлов из папки public
app.use(express.static("public"));

// Обработка подключения клиентов
io.on("connection", (socket) => {
  console.log("Новый пользователь подключился:", socket.id);

  // Получение сообщения от клиента
  socket.on("chatMessage", (smg) => {
    console.log("Сообщение от клиента:", msg);

    // Отправляем подтверждение обратно
    socket.emit("messageReceived", `Сообщение получено: ${msg}`);
  });

  // Обработка отключения
  socket.on("disconnect", () => {
    console.log("Пользователь отключился:", socket.id);
  });
});

server.listen(3000, () => {
  console.log("Сервер запущен на http://localhost:3000");
});
