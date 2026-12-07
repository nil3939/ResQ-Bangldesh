const { createServer } = require('http');
const { parse } = require('url');
const next = require('next');
const { Server } = require('socket.io');

const dev = process.env.NODE_ENV !== 'production';
const hostname = 'localhost';
const port = parseInt(process.env.PORT || '3000', 10);

const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const server = createServer(async (req, res) => {
    try {
      const parsedUrl = parse(req.url, true);
      await handle(req, res, parsedUrl);
    } catch (err) {
      console.error('Error occurred handling', req.url, err);
      res.statusCode = 500;
      res.end('Internal Server Error');
    }
  });

  const io = new Server(server, {
    cors: {
      origin: '*',
      methods: ['GET', 'POST'],
    },
  });

  // Global access to io for API routes if needed
  global.__resq_io = io;

  io.on('connection', (socket) => {
    console.log(`[Socket.IO] Client connected: ${socket.id}`);

    // Join room based on role
    socket.on('join:role', (role) => {
      socket.join(`role:${role}`);
      console.log(`[Socket.IO] Client ${socket.id} joined role:${role}`);
    });

    // Join mission-specific chat room
    socket.on('join:mission', (requestId) => {
      socket.join(`mission:${requestId}`);
      console.log(`[Socket.IO] Client ${socket.id} joined mission:${requestId}`);
    });

    // Live volunteer location broadcast
    socket.on('volunteer:location:update', (data) => {
      io.emit('volunteer:location', data);
    });

    // Chat message sent from client
    socket.on('chat:send', (messageData) => {
      io.to(`mission:${messageData.requestId}`).emit('chat:message', messageData);
      io.emit('chat:message:global', messageData);
    });

    socket.on('disconnect', () => {
      console.log(`[Socket.IO] Client disconnected: ${socket.id}`);
    });
  });

  server.once('error', (err) => {
    console.error(err);
    process.exit(1);
  });

  server.listen(port, () => {
    console.log(`> ResQ Bangladesh ready on http://${hostname}:${port}`);
    console.log(`> Real-time Socket.IO active on port ${port}`);
  });
});
