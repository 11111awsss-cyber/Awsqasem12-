const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

let rooms = {};

io.on('connection', (socket) => {
  socket.on('joinGame', (roomId) => {
    socket.join(roomId);
    if (!rooms[roomId]) rooms[roomId] = [];
    rooms[roomId].push(socket.id);
    io.to(roomId).emit('players', rooms[roomId]);
  });

  socket.on('move', ({ roomId, index, symbol }) => {
    socket.to(roomId).emit('opponentMove', { index, symbol });
  });
});

server.listen(5000, () => console.log('Server running on 5000'));