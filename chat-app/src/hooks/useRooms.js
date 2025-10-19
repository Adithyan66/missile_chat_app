
// src/hooks/useRooms.js
import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { selectAuthToken, selectUserId } from '../store/authSlice';
import { getRooms } from '../services/rocketchat';

export const useRooms = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const authToken = useSelector(selectAuthToken);
  const userId = useSelector(selectUserId);

  useEffect(() => {
    const loadRooms = async () => {
      if (!authToken || !userId) return;

      try {
        const result = await getRooms(authToken, userId);
        if (result.success) {
          setRooms(result.rooms);
          // Don't automatically load messages - wait for user to select a room
          if (result.rooms.length > 0) {
            // Just set the first room as selected but don't load messages yet
            // Note: This is handled in parent, but keeping logic here if needed
          }
        } else {
          setError(result.error);
        }
      } catch (err) {
        setError('Failed to load rooms');
      } finally {
        setLoading(false);
      }
    };

    loadRooms();
  }, [authToken, userId]);

  return { rooms, loading, error, setRooms };
};