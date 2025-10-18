import React, { useEffect, useRef } from 'react';
import Message from './Message';

const MessageList = ({ messages, currentUserId, onPinToggle, roomType }) => {
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  if (messages.length === 0) {
    return (
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-2">
        <div className="flex justify-center items-center h-full text-gray-500 text-base text-center">
          <p>No messages yet. Start the conversation!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-2 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100 hover:scrollbar-thumb-gray-400">
      {messages.map((message, index) => (
        <Message
          key={message._id || index}
          message={message}
          isOwn={message.u?._id === currentUserId}
          onPinToggle={onPinToggle}
          roomType={roomType}
        />
      ))}
      <div ref={messagesEndRef} />
    </div>
  );
};

export default MessageList;

