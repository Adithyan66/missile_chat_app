import React from 'react';

const Message = ({ message, isOwn }) => {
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
    <div className={`flex mb-2 ${isOwn ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-[70%] px-4 py-3 rounded-2xl relative break-words ${
        isOwn 
          ? 'bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-br-md' 
          : 'bg-white text-gray-800 border border-gray-200 rounded-bl-md shadow-sm'
      }`}>
        <div className="flex justify-between items-center mb-1">
          <span className={`font-semibold text-xs mr-2 ${
            isOwn ? 'text-white/90' : 'text-indigo-500'
          }`}>
            {message.u?.name || message.u?.username || 'Unknown User'}
          </span>
          <span className="text-xs opacity-70">
            {formatTime(message.ts)}
          </span>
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

