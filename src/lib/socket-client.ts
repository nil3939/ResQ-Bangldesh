'use client';

import { io, Socket } from 'socket.io-client';

let socket: Socket | null = null;

export function getSocket(): Socket {
  if (!socket && typeof window !== 'undefined') {
    socket = io({
      transports: ['websocket', 'polling'],
      autoConnect: true,
      reconnectionAttempts: 5,
    });

    socket.on('connect', () => {
      console.log('[Socket] Connected to ResQ Realtime Hub, id:', socket?.id);
    });

    socket.on('disconnect', () => {
      console.log('[Socket] Disconnected from ResQ Realtime Hub');
    });
  }

  return socket as Socket;
}
