

// src/hooks/usePinnedCount.js
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { selectAuthToken, selectUserId } from '../store/authSlice';
import { setPinnedCount } from '../store/pinnedSlice';
import { getPinnedMessagesCount } from '../services/pinnedMessages';

export const usePinnedCount = (centerSection) => {
  const dispatch = useDispatch();
  const authToken = useSelector(selectAuthToken);
  const userId = useSelector(selectUserId);

  useEffect(() => {
    const loadPinnedCount = async () => {
      if (!centerSection.data || !authToken || !userId || centerSection.type === 'pinned') return;

      try {
        const result = await getPinnedMessagesCount(centerSection.data._id, authToken, userId);
        if (result.success) {
          dispatch(setPinnedCount({ roomId: centerSection.data._id, count: result.count }));
        }
      } catch (err) {
        console.error('Failed to load pinned count:', err);
      }
    };

    loadPinnedCount();
  }, [centerSection.data, centerSection.type, authToken, userId, dispatch]);
};