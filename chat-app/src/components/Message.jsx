import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectAuthToken, selectUserId } from '../store/authSlice';
import { addPinnedMessage, removePinnedMessage, setError } from '../store/pinnedSlice';
import { pinMessage, unpinMessage } from '../services/pinnedMessages';

const Message = ({ message, isOwn, onPinToggle, roomType }) => {
  const dispatch = useDispatch();
  const authToken = useSelector(selectAuthToken);
  const userId = useSelector(selectUserId);
  const [isHovered, setIsHovered] = useState(false);
  const [isPinning, setIsPinning] = useState(false);

  // Check if pinning is allowed for this room type
  const isPinningAllowed = () => {
    // Don't allow pinning in direct messages (roomType === 'user')
    return roomType !== 'user';
  };

  const handlePinToggle = async (e) => {
    e.stopPropagation();
    if (isPinning || !authToken || !userId) return;

    console.log('handlePinToggle called with message:', message);
    console.log('Message ID:', message._id);
    console.log('Message pinned status:', message.pinned);

    setIsPinning(true);
    try {
      if (message.pinned) {
        // Unpin message
        console.log('Unpinning message:', message._id);
        const result = await unpinMessage(message._id, authToken, userId);
        if (result.success) {
          dispatch(removePinnedMessage({ roomId: message.rid, messageId: message._id }));
          if (onPinToggle) onPinToggle(message._id, false);
        } else {
          dispatch(setError(result.error));
        }
      } else {
        // Pin message
        console.log('Pinning message:', message._id);
        const result = await pinMessage(message._id, authToken, userId);
        if (result.success) {
          dispatch(addPinnedMessage({ roomId: message.rid, message: { ...message, pinned: true, pinnedAt: new Date().toISOString(), pinnedBy: { _id: userId, username: 'You' } } }));
          if (onPinToggle) onPinToggle(message._id, true);
        } else {
          dispatch(setError(result.error));
        }
      }
    } catch (error) {
      console.error('Error in handlePinToggle:', error);
      dispatch(setError('Failed to toggle pin status'));
    } finally {
      setIsPinning(false);
    }
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString();
    }
  };

  const getMessageDate = (timestamp) => {
    const date = new Date(timestamp);
    return date.toDateString();
  };

  const shouldShowDate = (currentMessage, previousMessage) => {
    if (!previousMessage) return true;
    
    const currentDate = getMessageDate(currentMessage.ts);
    const previousDate = getMessageDate(previousMessage.ts);
    
    return currentDate !== previousDate;
  };

  return (
    <div 
      className={`flex mb-2 ${isOwn ? 'justify-end' : 'justify-start'}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={`max-w-[50%] px-4 py-3 rounded-2xl relative break-words ${
        message.pinned && isPinningAllowed()
          ? 'bg-yellow-50 border-2 border-yellow-300 text-gray-800 shadow-md' 
          : isOwn 
            ? 'bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-br-md' 
            : 'bg-white text-gray-800 border border-gray-200 rounded-bl-md shadow-sm'
      }`}>
        <div className="flex justify-between items-center mb-1">
          <div className="flex items-center gap-2">
            <span className={`font-semibold text-xs ${
              message.pinned && isPinningAllowed() ? 'text-yellow-700' : isOwn ? 'text-white/90' : 'text-indigo-500'
            }`}>
              {message.u?.name || message.u?.username || (isOwn ? 'You' : 'User')}
            </span>
            {message.pinned && isPinningAllowed() && (
              <span className="bg-yellow-500 text-white text-xs px-2 py-0.5 rounded-full font-medium">
                Pinned
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <span className={`text-xs ${message.pinned && isPinningAllowed() ? 'text-yellow-600' : 'opacity-70'}`}>
              {formatTime(message.ts)}
            </span>
            {(isHovered || message.pinned) && isPinningAllowed() && (
              <button
                onClick={handlePinToggle}
                disabled={isPinning}
                className={`p-1 rounded-full transition-colors ${
                  message.pinned 
                    ? 'text-yellow-600 hover:text-yellow-700' 
                    : 'text-gray-400 hover:text-yellow-500'
                } ${isPinning ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                title={message.pinned ? 'Unpin message' : 'Pin message'}
              >
                {isPinning ? (
                  <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 2L3 7v11h4v-6h6v6h4V7l-7-5z" />
                  </svg>
                )}
              </button>
            )}
          </div>
        </div>
        
        <div className="text-sm leading-relaxed whitespace-pre-wrap">
          {message.msg}
        </div>
        
        {message.attachments && message.attachments.length > 0 && (
          <div className="mt-2">
            {message.attachments.map((attachment, index) => (
              <div key={index} className={`mt-2 p-2 rounded-lg border ${
                isOwn 
                  ? 'bg-white/10 border-white/20' 
                  : 'bg-gray-50 border-gray-200'
              }`}>
                {attachment.image_url && (
                  <img 
                    src={attachment.image_url} 
                    alt="Attachment" 
                    className="max-w-full rounded mb-1"
                  />
                )}
                {attachment.title && (
                  <div className="font-semibold text-xs mb-0.5">{attachment.title}</div>
                )}
                {attachment.description && (
                  <div className="text-xs opacity-80">{attachment.description}</div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Message;

