import React, { createContext, useContext, useEffect, useState, useRef } from 'react';
import { Platform } from 'react-native';
import Config from 'react-native-config';
import { io, Socket } from 'socket.io-client';
import { useAppStore } from '../app/store/useAppStore';

interface SocketContextType {
  socket: Socket | null;
  isConnected: boolean;
}

const SocketContext = createContext<SocketContextType>({
  socket: null,
  isConnected: false,
});

export const useSocket = () => useContext(SocketContext);

const getSocketUrl = () => {
  if (Config.API_URL) {
    return Config.API_URL.replace(/\/api$/, '');
  }
  if (Platform.OS === 'ios') {
    return Config.API_URL_IOS ? Config.API_URL_IOS.replace(/\/api$/, '') : 'http://localhost:3000';
  } else {
    return Config.API_URL_ANDROID ? Config.API_URL_ANDROID.replace(/\/api$/, '') : 'http://10.0.2.2:3000';
  }
};

export const SocketProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, token } = useAppStore();
  const [isConnected, setIsConnected] = useState(false);
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    if (isAuthenticated && token) {
      const socketUrl = getSocketUrl();
      console.log(`[Socket] Connecting to ${socketUrl} with token...`);

      // Initialize Socket.io client
      const socket = io(socketUrl, {
        auth: { token },
        transports: ['websocket'], // Use WebSocket for best performance
        autoConnect: false,
      });

      socketRef.current = socket;

      socket.on('connect', () => {
        console.log('[Socket] Connected!');
        setIsConnected(true);
      });

      socket.on('disconnect', (reason) => {
        console.log('[Socket] Disconnected:', reason);
        setIsConnected(false);
      });

      socket.on('connect_error', (error) => {
        console.error('[Socket] Connection error:', error.message);
        setIsConnected(false);
      });

      socket.connect();

      return () => {
        console.log('[Socket] Cleaning up socket connection...');
        socket.off('connect');
        socket.off('disconnect');
        socket.off('connect_error');
        socket.disconnect();
        socketRef.current = null;
        setIsConnected(false);
      };
    } else {
      if (socketRef.current) {
        console.log('[Socket] User logged out, disconnecting socket...');
        socketRef.current.disconnect();
        socketRef.current = null;
        setIsConnected(false);
      }
    }
  }, [isAuthenticated, token]);

  return (
    <SocketContext.Provider value={{ socket: socketRef.current, isConnected }}>
      {children}
    </SocketContext.Provider>
  );
};
