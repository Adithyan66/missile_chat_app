
// src/hooks/useMessagePolling.js
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { selectAuthToken, selectUserId } from '../store/authSlice';
import { getMessages } from '../services/rocketchat';

export const useMessagePolling = (centerSection, setCenterSection, recentlySentMessages) => {
  const [recentlySentMessagesState, setRecentlySentMessages] = useState(new Set(recentlySentMessages || []));

  useEffect(() => {
    if (!centerSection.data || !centerSection.type || centerSection.type === 'pinned' || centerSection.type === 'none') return;

    const pollMessages = async () => {
      try {
        const roomId = centerSection.data._id;
        const authToken = useSelector(selectAuthToken);
        const userId = useSelector(selectUserId);
        const result = await getMessages(roomId, authToken, userId);
        if (result.success) {
          const serverMessages = result.messages.reverse();

          setCenterSection(prev => {
            // Merge server messages with existing messages intelligently
            const existingMessageIds = new Set(prev.messages.map(msg => msg._id));
            const existingMessageContent = new Set(prev.messages.map(msg => `${msg.msg}-${msg.ts}`));

            const newMessagesFromServer = serverMessages.filter(msg => {
              // Check by ID first
              if (existingMessageIds.has(msg._id)) {
                return false;
              }
              // Check if this is a recently sent message (avoid duplicates from polling)
              if (recentlySentMessagesState.has(msg._id)) {
                console.log('Skipping recently sent message:', msg._id);
                return false;
              }
              // Also check by content and timestamp to avoid duplicates
              const contentKey = `${msg.msg}-${msg.ts}`;
              if (existingMessageContent.has(contentKey)) {
                return false;
              }
              // Check if this is a fresh message that should replace a pending one
              if (msg._isFresh) {
                console.log('Found fresh message from server:', msg._id);
                return true;
              }
              return true;
            });

            // Only update if we have genuinely new messages from server
            if (newMessagesFromServer.length > 0) {
              console.log('New messages from server:', newMessagesFromServer.length);

              // If we have fresh messages, remove any pending messages with similar content
              let messagesToAdd = newMessagesFromServer;
              if (newMessagesFromServer.some(msg => msg._isFresh)) {
                const freshMessages = newMessagesFromServer.filter(msg => msg._isFresh);
                const pendingMessages = prev.messages.filter(msg => !msg._isFresh);

                // Remove any pending messages that might be duplicates
                const filteredPending = pendingMessages.filter(pendingMsg => {
                  return !freshMessages.some(freshMsg =>
                    freshMsg.msg === pendingMsg.msg &&
                    Math.abs(new Date(freshMsg.ts) - new Date(pendingMsg.ts)) < 5000 // Within 5 seconds
                  );
                });

                messagesToAdd = [...filteredPending, ...newMessagesFromServer];
                console.log('Replaced pending messages with fresh ones');
              }

              return {
                ...prev,
                messages: messagesToAdd
              };
            }

            // If no new messages, keep existing state
            return prev;
          });
        }
      } catch (err) {
        console.error('Error polling messages:', err);
      }
    };

    const interval = setInterval(pollMessages, 3000);
    return () => clearInterval(interval);
  }, [centerSection.data, centerSection.type, recentlySentMessagesState]);

  return { recentlySentMessagesState, setRecentlySentMessages };
};