import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { selectAuthToken, selectUserId, selectUser } from '../store/authSlice';
import { sendMessage } from '../services/rocketchat';

const MessageInput = ({ roomId, onNewMessage }) => {
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const authToken = useSelector(selectAuthToken);
  const userId = useSelector(selectUserId);
  const user = useSelector(selectUser);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!message.trim() || sending) return;
    
    setSending(true);
    setError('');

    try {
      const result = await sendMessage(roomId, message.trim(), authToken, userId, user);
      
      if (result.success) {
        // Add the message to the local state immediately for better UX
        console.log('Adding message to local state:', result.message);
        onNewMessage(result.message);
        setMessage('');
      } else {
        setError(result.error || 'Failed to send message');
      }
    } catch (err) {
      console.error('Error sending message:', err);
      setError('An unexpected error occurred');
    } finally {
      setSending(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="p-4 bg-black border-t border-gray-200">
      {error && (
        <div className="bg-red-50 text-red-600 px-3 py-2 rounded-md mb-3 text-sm border border-red-200">
          {error}
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="w-full">
        <div className="flex items-end bg-black border-4 border-white rounded-3xl px-4 py-3 transition-colors focus-within:border-indigo-500 shadow-xl" style={{backgroundColor: 'black', borderColor: 'white', borderWidth: '4px'}}>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type a message..."
            disabled={sending}
            className="flex-1 border-none bg-transparent resize-none outline-none text-sm leading-relaxed max-h-32 min-h-6 font-inherit px-2 py-1 placeholder-gray-400 text-white"
            rows="1"
          />
          <button
            type="submit"
            disabled={!message.trim() || sending}
            className="bg-indigo-500 text-white border-none rounded-full w-10 h-10 flex items-center justify-center cursor-pointer transition-all duration-200 ml-2 flex-shrink-0 hover:bg-indigo-600 hover:scale-105 disabled:bg-gray-600 disabled:cursor-not-allowed disabled:transform-none"
          >
            {sending ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path
                  d="M22 2L11 13M22 2L15 22L11 13M22 2L2 9L11 13"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default MessageInput;

