

// src/components/ChatArea.jsx
import React from 'react';
import { useDispatch } from 'react-redux';
import { setCurrentRoomId, setShowPinnedView } from '../store/pinnedSlice';
import MessageList from './MessageList';
import MessageInput from './MessageInput';
import PinnedMessagesView from './PinnedMessagesView';
import { getDMMessages, createDirectMessage } from '../services/rocketchat';

const ChatArea = ({ 
  centerSection, 
  setCenterSection, 
  userLoading, 
  setUserLoading, 
  userError, 
  setUserError, 
  dmRoomId, 
  setDmRoomId,
  onNewMessage, 
  onPinToggle, 
  onBackFromPinned, 
  onPinnedMessageClick, 
  roomType,
  userId,
  authToken 
}) => {
  const dispatch = useDispatch();

  const handleUserSelectInternal = async (user) => {
    setUserLoading(true);
    setUserError('');
    setCenterSection({
      type: 'user',
      data: user,
      messages: []
    });

    try {
      // Create or get direct message room
      const result = await createDirectMessage(user.username, authToken, userId);
      if (result.success) {
        setDmRoomId(result.room._id);
        // Load messages for the DM room using the correct API
        const messagesResult = await getDMMessages(result.room._id, authToken, userId);
        if (messagesResult.success) {
          setCenterSection(prev => ({
            ...prev,
            messages: messagesResult.messages.reverse()
          }));
        } else {
          setUserError(messagesResult.error);
        }
      } else {
        setUserError(result.error);
        // Still allow user to see the interface even if room creation fails
        // They can retry or the room might be created when they send first message
      }

      // Subscribe to this user's status updates
      // Assuming websocketService is global or passed
      // websocketService.subscribeToUserStatuses([user._id], (updatedUser) => {
      //   setCenterSection(prev => ({
      //     ...prev,
      //     data: {
      //       ...prev.data,
      //       status: updatedUser.status,
      //       statusText: updatedUser.statusText
      //     }
      //   }));
      // });
    } catch (err) {
      setUserError('Failed to start conversation');
    } finally {
      setUserLoading(false);
    }
  };

  // Note: handleRoomSelect and handleChannelSelect would be passed as props or handled in parent
  // For simplicity, assuming they are handled in parent, but if needed, can add here

  const handlePinnedClickInternal = () => {
    console.log('handlePinnedClick called, showing pinned messages');
    console.log('Current center section data:', centerSection.data);

    // Ensure we have a current room to show pinned messages for
    if (centerSection.data && centerSection.data._id) {
      console.log('Setting current room ID for pinned messages:', centerSection.data._id);
      dispatch(setCurrentRoomId(centerSection.data._id));
    }

    // Set showPinnedView to true so PinnedMessagesView knows to load
    dispatch(setShowPinnedView(true));

    setCenterSection({
      type: 'pinned',
      data: centerSection.data, // Keep the current room data
      messages: []
    });
  };

  const handleBackFromPinnedInternal = () => {
    // Reset showPinnedView state
    dispatch(setShowPinnedView(false));

    setCenterSection({
      type: 'none',
      data: null,
      messages: []
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'away': return 'bg-yellow-500';
      case 'busy': return 'bg-red-500';
      case 'offline': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'online': return 'Available';
      case 'away': return 'Away';
      case 'busy': return 'Do Not Disturb';
      case 'offline': return 'Offline';
      default: return 'Unknown';
    }
  };

  if (centerSection.type === 'pinned') {
    return (
      <PinnedMessagesView onBack={handleBackFromPinnedInternal} onRoomSelect={onPinnedMessageClick} />
    );
  }

  if (centerSection.type === 'none') {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-gray-400 p-8">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 text-gray-600">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-600 mb-2">Welcome to Chat</h3>
          <p className="text-gray-500 mb-4">Select a room or channel from the sidebar to start chatting</p>
          <div className="text-sm text-gray-400">
            <p>• Click on any room to view messages</p>
            <p>• Start a direct message with a user</p>
            <p>• View pinned messages across all rooms</p>
          </div>
        </div>
      </div>
    );
  }

  if (centerSection.type === 'channel' || centerSection.type === 'room') {
    return (
      <>
        <div className="bg-gray-900 border-b border-gray-800 p-4">
          <h3 className="text-xl font-semibold">#{centerSection.data?.name}</h3>
          <p className="text-gray-400">{centerSection.data?.topic || 'No topic set'}</p>
        </div>

        <div className="flex-1 overflow-hidden">
          <MessageList
            messages={centerSection.messages}
            currentUserId={userId}
            onPinToggle={onPinToggle}
            roomType={centerSection.type}
          />
        </div>

        <div className="border-t border-gray-800">
          <MessageInput
            roomId={centerSection.data?._id}
            onNewMessage={onNewMessage}
          />
        </div>
      </>
    );
  }

  if (centerSection.type === 'user') {
    return (
      <>
        <div className="bg-gray-900 border-b border-gray-800 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="relative">
                {centerSection.data?.avatarETag ? (
                  <img
                    src={`${import.meta.env.VITE_ROCKETCHAT_URL}/avatar/${centerSection.data.username}?etag=${centerSection.data.avatarETag}`}
                    alt={centerSection.data.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-gray-600 flex items-center justify-center">
                    <span className="text-gray-300 text-sm font-semibold">
                      {centerSection.data?.name ? centerSection.data.name.charAt(0).toUpperCase() : centerSection.data?.username?.charAt(0).toUpperCase()}
                    </span>
                  </div>
                )}
                <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-gray-900 ${getStatusColor(centerSection.data?.status)}`}></div>
              </div>
              <div>
                <h3 className="text-xl font-semibold">{centerSection.data?.name || centerSection.data?.username}</h3>
                <div className="flex items-center space-x-2">
                  <p className="text-gray-400">{getStatusText(centerSection.data?.status)}</p>
                  {centerSection.data?.status === 'busy' && centerSection.data?.statusText && (
                    <span className="text-xs text-gray-500">- {centerSection.data.statusText}</span>
                  )}
                </div>
              </div>
            </div>

            {/* Real-time status indicator */}
            <div className="flex items-center space-x-2">
              <div className={`w-2 h-2 rounded-full ${getStatusColor(centerSection.data?.status)}`}></div>
              <span className="text-xs text-gray-400">Live</span>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-hidden">
          {userLoading ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto mb-4"></div>
                <p>Loading conversation...</p>
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col">
              {userError && (
                <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-3 m-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-red-400 text-sm">{userError}</span>
                    </div>
                    <button
                      onClick={() => handleUserSelectInternal(centerSection.data)}
                      className="text-red-400 hover:text-red-300 text-sm underline"
                    >
                      Retry
                    </button>
                  </div>
                </div>
              )}
              <div className="flex-1 overflow-hidden">
                {centerSection.messages.length === 0 && !userError ? (
                  <div className="flex items-center justify-center h-full">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                      </div>
                      <h3 className="text-lg font-semibold mb-2">No messages yet</h3>
                      <p className="text-gray-400">Start the conversation by sending a message below</p>
                    </div>
                  </div>
                ) : (
                  <MessageList
                    messages={centerSection.messages}
                    currentUserId={userId}
                    onPinToggle={onPinToggle}
                  />
                )}
              </div>
            </div>
          )}
        </div>

        {dmRoomId && (
          <div className="border-t border-gray-800">
            <MessageInput
              roomId={dmRoomId}
              onNewMessage={onNewMessage}
            />
          </div>
        )}
      </>
    );
  }

  return (
    <div className="flex-1 flex items-center justify-center">
      <div className="text-center">
        <h3 className="text-xl font-semibold mb-2">Select a channel, room, or user to start chatting</h3>
        <p className="text-gray-400">Choose a channel, room, or user from the sidebar to view messages</p>
      </div>
    </div>
  );
};

export default ChatArea;