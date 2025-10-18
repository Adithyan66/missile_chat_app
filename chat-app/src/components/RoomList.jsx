import React, { useState } from 'react';
import PinnedMessages from './PinnedMessages';

const RoomList = ({ rooms, currentRoom, onRoomSelect, onPinnedClick, showPinnedView }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleToggle = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div className="flex flex-col h-full">
      <PinnedMessages onPinnedClick={onPinnedClick} isSelected={showPinnedView} />
      
      <div className="flex-1 overflow-y-auto">
        <div className="border-b border-gray-700">
          <div 
            className="flex items-center justify-between p-3 cursor-pointer hover:bg-gray-700 transition-colors"
            onClick={handleToggle}
          >
        <div className="flex items-center gap-2">
          <h3 className="m-0 text-sm font-semibold text-gray-400 uppercase tracking-wide">Rooms</h3>
          <span className="bg-gray-700 text-gray-400 px-2 py-1 rounded-full text-xs font-medium">{rooms.length}</span>
        </div>
        <div className={`transition-transform duration-200 text-gray-400 ${isExpanded ? 'rotate-180' : ''}`}>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
      
      {isExpanded && (
        <div className="max-h-72 overflow-y-auto">
          {rooms.length === 0 ? (
            <div className="p-4 text-center text-gray-400 text-sm">
              <p>No rooms available</p>
            </div>
          ) : (
            rooms.map((room) => (
              <div
                key={room._id}
                className={`flex items-center p-2 cursor-pointer hover:bg-gray-700 transition-colors gap-3 ${
                  currentRoom?._id === room._id ? 'bg-gray-700' : ''
                }`}
                onClick={() => onRoomSelect(room)}
              >
                <div className="w-6 h-6 rounded-md bg-indigo-500 text-white flex items-center justify-center font-semibold text-xs flex-shrink-0">
                  {room.t === 'c' ? '#' : room.t === 'd' ? '@' : '🔒'}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-gray-100 whitespace-nowrap overflow-hidden text-ellipsis">
                    {room.name || room.fname || 'Unnamed Room'}
                  </div>
                  <div className="text-xs text-gray-400 whitespace-nowrap overflow-hidden text-ellipsis">
                    {room.topic || room.lastMessage?.msg || 'No recent messages'}
                  </div>
                </div>
                {room.unread > 0 && (
                  <div className="bg-red-500 text-white rounded-full px-2 py-0.5 text-xs font-semibold min-w-[18px] text-center">
                    {room.unread}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}
        </div>
      </div>
    </div>
  );
};

export default RoomList;

