import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { 
  selectPinnedMessages, 
  selectPinnedLoading, 
  selectPinnedError,
  selectCurrentRoomId,
  selectShowPinnedView,
  setPinnedMessages,
  setLoading,
  setError,
  setShowPinnedView
} from '../store/pinnedSlice';
import { selectAuthToken, selectUserId } from '../store/authSlice';
import { getPinnedMessages } from '../services/pinnedMessages';
import { getRoomById, getAllRoomTypesForPinned } from '../services/rocketchat';
import Message from './Message';

const PinnedMessagesView = ({ onBack, onRoomSelect }) => {
  const dispatch = useDispatch();
  const authToken = useSelector(selectAuthToken);
  const userId = useSelector(selectUserId);
  const pinnedMessages = useSelector(selectPinnedMessages);
  const loading = useSelector(selectPinnedLoading);
  const error = useSelector(selectPinnedError);
  const currentRoomId = useSelector(selectCurrentRoomId);
  const showPinnedView = useSelector(selectShowPinnedView);
  const [selectedRoomId, setSelectedRoomId] = useState(null);
  const [roomInfo, setRoomInfo] = useState({});
  const [allPinnedMessages, setAllPinnedMessages] = useState([]);

  // Load pinned messages from ALL rooms when component mounts or when showPinnedView becomes true
  useEffect(() => {
    console.log('PinnedMessagesView useEffect triggered:', { showPinnedView });
    if (showPinnedView && authToken && userId) {
      console.log('Loading pinned messages from all rooms');
      loadAllPinnedMessages();
    } else {
      console.log('Not loading pinned messages - missing requirements:', { 
        showPinnedView,
        authToken: !!authToken,
        userId: !!userId
      });
    }
  }, [showPinnedView, authToken, userId]);

  const loadRoomInfo = async (roomId) => {
    if (!authToken || !userId || !roomId) return;

    try {
      const result = await getRoomById(roomId, authToken, userId);
      if (result.success) {
        setRoomInfo(prev => ({
          ...prev,
          [roomId]: result.room
        }));
      }
    } catch (err) {
      console.error('Failed to load room info:', err);
    }
  };

  const loadAllPinnedMessages = async () => {
    console.log('loadAllPinnedMessages called');
    if (!authToken || !userId) {
      console.log('Missing required data for loadAllPinnedMessages');
      return;
    }

    dispatch(setLoading(true));
    dispatch(setError(null));

    try {
      console.log('Fetching all room types for pinned messages...');
      
      // Use the independent function to get all room types
      const roomsResult = await getAllRoomTypesForPinned(authToken, userId);
      if (!roomsResult.success) {
        throw new Error(roomsResult.error || 'Failed to get all room types');
      }

      const rooms = roomsResult.rooms || [];
      console.log('Found all room types:', rooms.length);

      // Load room info for all rooms
      const roomInfoMap = {};
      rooms.forEach(room => {
        roomInfoMap[room._id] = room;
      });
      setRoomInfo(roomInfoMap);

      // Fetch pinned messages from each room
      const allPinned = [];
      const roomPromises = rooms.map(async (room) => {
        try {
          console.log(`Fetching pinned messages for room: ${room.name} (${room._id})`);
          const result = await getPinnedMessages(room._id, authToken, userId);
          if (result.success && result.messages && result.messages.length > 0) {
            console.log(`Found ${result.messages.length} pinned messages in room ${room.name}`);
            return result.messages.map(msg => ({
              ...msg,
              roomInfo: room // Add room info to each message
            }));
          }
          return [];
        } catch (err) {
          console.error(`Error fetching pinned messages for room ${room.name}:`, err);
          return [];
        }
      });

      const roomResults = await Promise.all(roomPromises);
      roomResults.forEach(messages => {
        allPinned.push(...messages);
      });

      // Sort by pinned date (most recent first)
      allPinned.sort((a, b) => new Date(b.pinnedAt || b.ts) - new Date(a.pinnedAt || a.ts));

      console.log('Total pinned messages found:', allPinned.length);
      setAllPinnedMessages(allPinned);

    } catch (err) {
      console.error('Error loading all pinned messages:', err);
      dispatch(setError('Failed to load pinned messages'));
    } finally {
      dispatch(setLoading(false));
    }
  };

  const loadPinnedMessages = async (roomId) => {
    console.log('loadPinnedMessages called with:', { roomId, authToken: !!authToken, userId });
    if (!authToken || !userId || !roomId) {
      console.log('Missing required data for loadPinnedMessages');
      return;
    }

    dispatch(setLoading(true));
    dispatch(setError(null));

    try {
      console.log('Fetching pinned messages for room:', roomId);
      console.log('Auth token present:', !!authToken);
      console.log('User ID:', userId);
      
      const result = await getPinnedMessages(roomId, authToken, userId);
      console.log('Pinned messages result:', result);
      
      if (result.success) {
        console.log('Successfully fetched pinned messages:', result.messages);
        dispatch(setPinnedMessages({ roomId, messages: result.messages }));
        
        // Load room info for each unique room in pinned messages
        const uniqueRoomIds = [...new Set(result.messages.map(msg => msg.rid))];
        console.log('Unique room IDs in pinned messages:', uniqueRoomIds);
        uniqueRoomIds.forEach(rid => {
          if (!roomInfo[rid]) {
            loadRoomInfo(rid);
          }
        });
      } else {
        console.error('Failed to fetch pinned messages:', result.error);
        dispatch(setError(result.error));
      }
    } catch (err) {
      console.error('Error loading pinned messages:', err);
      dispatch(setError('Failed to load pinned messages'));
    } finally {
      dispatch(setLoading(false));
    }
  };

  const handleBack = () => {
    dispatch(setShowPinnedView(false));
    if (onBack) {
      onBack();
    }
  };

  const handleRoomSelect = async (roomId) => {
    if (onRoomSelect) {
      // Get room info if not already loaded
      if (!roomInfo[roomId]) {
        await loadRoomInfo(roomId);
      }
      
      const room = roomInfo[roomId];
      if (room) {
        onRoomSelect(room);
        // Close pinned view
        dispatch(setShowPinnedView(false));
      }
    }
  };

  const getRoomTypeIcon = (roomType) => {
    switch (roomType) {
      case 'c':
        return '#'; // Channel
      case 'd':
        return '@'; // Direct message
      case 'p':
        return '🔒'; // Private group
      default:
        return '💬'; // Default
    }
  };

  const getRoomTypeName = (roomType) => {
    switch (roomType) {
      case 'c':
        return 'Channel';
      case 'd':
        return 'Direct Message';
      case 'p':
        return 'Private Group';
      default:
        return 'Room';
    }
  };

  const getCurrentRoomMessages = () => {
    // Return all pinned messages from all rooms
    return allPinnedMessages;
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

  const currentMessages = getCurrentRoomMessages();

  if (loading) {
    return (
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-between p-4 bg-white border-b border-gray-200">
          {/* <button
            onClick={handleBack}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Chat
          </button> */}
          <h2 className="text-lg font-semibold text-gray-800">Pinned Messages</h2>
          <div></div>
        </div>
        <div className="flex flex-col justify-center items-center h-full text-gray-500">
          <div className="w-10 h-10 border-4 border-gray-300 border-t-indigo-500 rounded-full animate-spin mb-4"></div>
          <p>Loading pinned messages...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col h-full ">
        <div className="flex items-center justify-between p-4 bg-white border-b border-gray-200">
          {/* <button
            onClick={handleBack}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Chat
          </button> */}
          <h2 className="text-lg font-semibold text-gray-800">Pinned Messages</h2>
          <div></div>
        </div>
        <div className="flex flex-col justify-center items-center h-full text-gray-500 text-center p-5">
          <h3 className="text-red-500 mb-4">Error</h3>
          <p>{error}</p>
          <button 
            onClick={() => loadPinnedMessages(selectedRoomId)} 
            className="bg-indigo-500 text-white border-none px-6 py-3 rounded-md cursor-pointer text-base mt-4 transition-colors hover:bg-indigo-600"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full ">
      <div className="flex items-center justify-between p-4 bg-white border-b border-gray-200">
        {/* <button
          onClick={handleBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Chat
        </button> */}
        <h2 className="text-lg font-semibold text-gray-800">Pinned Messages</h2>
        <div className="text-sm text-gray-500">
          {allPinnedMessages.length} pinned
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4">
        {currentMessages.length === 0 ? (
          <div className="flex flex-col justify-center items-center h-full text-gray-500 text-center">
            <div className="w-16 h-16 text-gray-300 mb-4">
              <svg fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 2L3 7v11h4v-6h6v6h4V7l-7-5z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-800 mb-2">No Pinned Messages</h3>
            <p>Pin important messages to see them here</p>
          </div>
        ) : (
          <div className="space-y-4">
            {currentMessages.map((message, index) => {
              const isOwn = message.u?._id === userId;
              const previousMessage = index > 0 ? currentMessages[index - 1] : null;
              const showDate = shouldShowDate(message, previousMessage);

              return (
                <div key={message._id}>
                  {showDate && (
                    <div className="flex justify-center my-4">
                      <span className="bg-gray-200 text-gray-600 px-3 py-1 rounded-full text-sm">
                        {formatDate(message.ts)}
                      </span>
                    </div>
                  )}
                  
                  <div className="relative">
                    <div className="absolute -left-2 top-2 w-4 h-4 text-yellow-500 z-10">
                      <svg fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10 2L3 7v11h4v-6h6v6h4V7l-7-5z" />
                      </svg>
                    </div>
                    
                    {/* Room Information */}
                    <div 
                      className="bg-gray-100 border border-gray-200 rounded-lg p-3 mb-2 cursor-pointer hover:bg-gray-200 transition-colors"
                      onClick={() => handleRoomSelect(message.rid)}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <div className="w-6 h-6 rounded-md bg-indigo-500 text-white flex items-center justify-center font-semibold text-xs flex-shrink-0">
                          {getRoomTypeIcon(message.roomInfo?.t || roomInfo[message.rid]?.t)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium text-gray-800 whitespace-nowrap overflow-hidden text-ellipsis">
                            {message.roomInfo?.name || message.roomInfo?.fname || roomInfo[message.rid]?.name || roomInfo[message.rid]?.fname || 'Loading...'}
                          </div>
                          <div className="text-xs text-gray-500">
                            {getRoomTypeName(message.roomInfo?.t || roomInfo[message.rid]?.t)}
                          </div>
                        </div>
                        <div className="text-xs text-gray-400">
                          Click to open
                        </div>
                      </div>
                    </div>
                    
                    {/* Pin Information */}
                    <div className="bg-yellow-50 border-l-4 border-yellow-400 p-2 mb-2">
                      <div className="text-xs text-yellow-600 font-medium">
                        Pinned by {message.pinnedBy?.username || 'Unknown'} • {formatTime(message.pinnedAt)}
                      </div>
                    </div>
                    
                    {/* Message */}
                    <div onClick={() => handleRoomSelect(message.rid)} className="cursor-pointer">
                      <Message message={message} isOwn={isOwn} roomType="room" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default PinnedMessagesView;
