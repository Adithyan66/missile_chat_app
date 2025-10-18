import React from 'react';

const RoomList = ({ rooms, currentRoom, onRoomSelect }) => {
  return (
    <div className="flex flex-col h-full">
      <div className="flex justify-between items-center p-4 border-b border-gray-200 bg-gray-50">
        <h3 className="m-0 text-gray-800 text-base font-semibold">Channels</h3>
        <span className="bg-indigo-500 text-white px-2 py-1 rounded-xl text-xs font-semibold">{rooms.length}</span>
      </div>
      
      <div className="flex-1 overflow-y-auto py-2 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100 hover:scrollbar-thumb-gray-400">
        {rooms.length === 0 ? (
          <div className="flex justify-center items-center h-48 text-gray-500 text-sm">
            <p>No rooms available</p>
          </div>
        ) : (
          rooms.map((room) => (
            <div
              key={room._id}
              className={`flex items-center p-3 cursor-pointer transition-colors border-l-3 border-transparent ${
                currentRoom?._id === room._id 
                  ? 'bg-blue-50 border-l-indigo-500' 
                  : 'hover:bg-gray-50'
              }`}
              onClick={() => onRoomSelect(room)}
            >
              <div className="w-8 h-8 rounded-md bg-indigo-500 text-white flex items-center justify-center font-semibold text-sm mr-3 flex-shrink-0">
                {room.t === 'c' ? '#' : room.t === 'd' ? '@' : '🔒'}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-gray-800 text-sm mb-0.5 whitespace-nowrap overflow-hidden text-ellipsis">
                  {room.name || room.fname || 'Unnamed Room'}
                </div>
                <div className="text-gray-500 text-xs whitespace-nowrap overflow-hidden text-ellipsis">
                  {room.topic || room.lastMessage?.msg || 'No recent messages'}
                </div>
              </div>
              {room.unread > 0 && (
                <div className="bg-red-500 text-white rounded-full px-2 py-0.5 text-xs font-semibold min-w-[18px] text-center ml-2">
                  {room.unread}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default RoomList;

