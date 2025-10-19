
// src/hooks/useWebSocket.js
import { useEffect } from 'react';
import websocketService from '../services/websocket';

export const useWebSocket = (authToken, userId) => {
  useEffect(() => {
    if (authToken && userId) {
      websocketService.connect();
    }

    return () => {
      websocketService.disconnect();
    };
  }, [authToken, userId]);
};