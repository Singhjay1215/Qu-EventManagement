// backend/src/services/socket.js
export function initSocket(io) {
  io.on('connection', (socket) => {
    console.log('New client connected:', socket.id);

    // Example: send a welcome message
    socket.emit('message', 'Welcome to EMS live updates!');

    // Handle custom events
    socket.on('joinRoom', (room) => {
      socket.join(room);
      console.log(`${socket.id} joined room ${room}`);
    });

    socket.on('disconnect', () => {
      console.log('Client disconnected:', socket.id);
    });
  });
}
