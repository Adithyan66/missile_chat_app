
// // import React, { useState, useEffect } from 'react';
// // import { useDispatch, useSelector } from 'react-redux';
// // import { selectAuthToken, selectUserId, selectUser, logoutThunk } from '../store/authSlice';
// // import { setCurrentRoomId, setPinnedCount, setShowPinnedView } from '../store/pinnedSlice';
// // import { getMessages } from '../services/rocketchat';
// // import { getPinnedMessagesCount } from '../services/pinnedMessages';
// // import { useRooms } from '../hooks/useRooms';
// // import { useProfile } from '../hooks/useProfile';
// // import { useWebSocket } from '../hooks/useWebSocket';
// // import { useMessagePolling } from '../hooks/useMessagePolling';
// // import { usePinnedCount } from '../hooks/usePinnedCount';
// // import Sidebar from '../components/Sidebar';
// // import ChatArea from '../components/ChatArea';
// // import { UserIcon } from '../components/Icons';

// // const HomePage = () => {
// //   const dispatch = useDispatch();
// //   const authToken = useSelector(selectAuthToken);
// //   const userId = useSelector(selectUserId);
// //   const user = useSelector(selectUser);

// //   // Chat state
// //   const { rooms, loading, error } = useRooms();
// //   const [centerSection, setCenterSection] = useState({
// //     type: 'none', // 'none', 'room', 'channel', 'user', 'pinned'
// //     data: null,   // room/channel/user object or null
// //     messages: []  // messages for current section
// //   });

// //   // User chat state
// //   const [userLoading, setUserLoading] = useState(false);
// //   const [userError, setUserError] = useState('');
// //   const [dmRoomId, setDmRoomId] = useState(null);

// //   // Track recently sent messages to prevent duplicates
// //   const [recentlySentMessages, setRecentlySentMessages] = useState(new Set());

// //   // Profile hook
// //   const profile = useProfile(authToken, userId);
// //   const { isProfileOpen, setIsProfileOpen } = profile;

// //   // Hooks
// //   useWebSocket(authToken, userId);
// //   usePinnedCount(centerSection);
// //   useMessagePolling(centerSection, setCenterSection, recentlySentMessages);

// //   // Load rooms on mount (without loading messages) - already in hook

// //   const handleRoomSelect = async (room) => {
// //     dispatch(setCurrentRoomId(room._id));
// //     setCenterSection({
// //       type: 'room',
// //       data: room,
// //       messages: []
// //     });
// //     setUserError(''); // Clear user error

// //     // Load messages for the room
// //     try {
// //       const result = await getMessages(room._id, authToken, userId);
// //       if (result.success) {
// //         setCenterSection(prev => ({
// //           ...prev,
// //           messages: result.messages.reverse()
// //         }));
// //       }
// //     } catch (err) {
// //       console.error('Failed to load room messages:', err);
// //     }
// //   };

// //   const handleChannelSelect = async (channel) => {
// //     dispatch(setCurrentRoomId(channel._id));
// //     setCenterSection({
// //       type: 'channel',
// //       data: channel,
// //       messages: []
// //     });
// //     setUserError(''); // Clear user error

// //     // Load messages for the channel
// //     try {
// //       const result = await getMessages(channel._id, authToken, userId);
// //       if (result.success) {
// //         setCenterSection(prev => ({
// //           ...prev,
// //           messages: result.messages.reverse()
// //         }));
// //       }
// //     } catch (err) {
// //       console.error('Failed to load channel messages:', err);
// //     }
// //   };

// //   const handleUserSelect = async (user) => {
// //     // This is now handled in ChatArea, but for sidebar, pass it
// //     // Actually, since UsersList calls onUserSelect, which is handleUserSelect here, but moved to ChatArea for state
// //     // To avoid duplication, perhaps keep in parent and pass setCenterSection etc, but for now, call a wrapper
// //     // Simplified: Since ChatArea handles its own, but to not change logic, keep here and update state
// //     setUserLoading(true);
// //     setUserError('');

// //     setCenterSection({
// //       type: 'user',
// //       data: user,
// //       messages: []
// //     });

// //     try {
// //       // Create or get direct message room
// //       const { createDirectMessage } = await import('../services/rocketchat');
// //       const result = await createDirectMessage(user.username, authToken, userId);
// //       if (result.success) {
// //         setDmRoomId(result.room._id);
// //         // Load messages for the DM room using the correct API
// //         const { getDMMessages } = await import('../services/rocketchat');
// //         const messagesResult = await getDMMessages(result.room._id, authToken, userId);
// //         if (messagesResult.success) {
// //           setCenterSection(prev => ({
// //             ...prev,
// //             messages: messagesResult.messages.reverse()
// //           }));
// //         } else {
// //           setUserError(messagesResult.error);
// //         }
// //       } else {
// //         setUserError(result.error);
// //       }

// //       // Subscribe to this user's status updates
// //       // websocketService.subscribeToUserStatuses([user._id], (updatedUser) => {
// //       //   setCenterSection(prev => ({
// //       //     ...prev,
// //       //     data: {
// //       //       ...prev.data,
// //       //       status: updatedUser.status,
// //       //       statusText: updatedUser.statusText
// //       //     }
// //       //   }));
// //       // });
// //     } catch (err) {
// //       setUserError('Failed to start conversation');
// //     } finally {
// //       setUserLoading(false);
// //     }
// //   };

// //   const handleNewMessage = (message) => {
// //     console.log('handleNewMessage called with:', message);
// //     console.log('Message timestamp (ts):', message.ts);
// //     console.log('Message ID:', message._id);

// //     // Track this message as recently sent
// //     setRecentlySentMessages(prev => new Set([...prev, message._id]));

// //     // Remove from recently sent after 5 seconds
// //     setTimeout(() => {
// //       setRecentlySentMessages(prev => {
// //         const newSet = new Set(prev);
// //         newSet.delete(message._id);
// //         return newSet;
// //       });
// //     }, 5000);

// //     setCenterSection(prev => {
// //       console.log('Adding message to state. Current message count:', prev.messages.length);
// //       return {
// //         ...prev,
// //         messages: [...prev.messages, message]
// //       };
// //     });
// //   };

// //   const handlePinnedClick = () => {
// //     // Moved to ChatArea, but for PinnedMessages in sidebar, call it here? No, PinnedMessages calls onPinnedClick
// //     // So pass handlePinnedClick to Sidebar
// //     handlePinnedClickInternal();
// //   };

// //   const handlePinnedClickInternal = () => {
// //     console.log('handlePinnedClick called, showing pinned messages');
// //     console.log('Current center section data:', centerSection.data);

// //     // Ensure we have a current room to show pinned messages for
// //     if (centerSection.data && centerSection.data._id) {
// //       console.log('Setting current room ID for pinned messages:', centerSection.data._id);
// //       dispatch(setCurrentRoomId(centerSection.data._id));
// //     }

// //     // Set showPinnedView to true so PinnedMessagesView knows to load
// //     dispatch(setShowPinnedView(true));

// //     setCenterSection({
// //       type: 'pinned',
// //       data: centerSection.data, // Keep the current room data
// //       messages: []
// //     });
// //   };

// //   const handleBackFromPinned = () => {
// //     // Reset showPinnedView state
// //     dispatch(setShowPinnedView(false));

// //     setCenterSection({
// //       type: 'none',
// //       data: null,
// //       messages: []
// //     });
// //   };

// //   const handlePinToggle = (messageId, isPinned) => {
// //     // Update the message in the current center section messages
// //     setCenterSection(prev => ({
// //       ...prev,
// //       messages: prev.messages.map(msg =>
// //         msg._id === messageId
// //           ? { ...msg, pinned: isPinned }
// //           : msg
// //       )
// //     }));
// //   };

// //   const handlePinnedMessageClick = async (roomId) => {
// //     // Find the room by ID
// //     const room = rooms.find(r => r._id === roomId);
// //     if (room) {
// //       // Navigate to the room
// //       await handleRoomSelect(room);
// //     } else {
// //       console.error('Room not found:', roomId);
// //     }
// //   };

// //   const handleLogout = () => {
// //     dispatch(logoutThunk());
// //   };

// //   const getStatusColor = (status) => {
// //     switch (status) {
// //       case 'online': return 'bg-green-500';
// //       case 'away': return 'bg-yellow-500';
// //       case 'busy': return 'bg-red-500';
// //       case 'offline': return 'bg-gray-500';
// //       default: return 'bg-gray-500';
// //     }
// //   };

// //   const getStatusText = (status) => {
// //     switch (status) {
// //       case 'online': return 'Available';
// //       case 'away': return 'Away';
// //       case 'busy': return 'Do Not Disturb';
// //       case 'offline': return 'Offline';
// //       default: return 'Unknown';
// //     }
// //   };

// //   if (loading) {
// //     return (
// //       <div className="min-h-screen bg-black flex items-center justify-center">
// //         <div className="text-white text-xl">Loading chat...</div>
// //       </div>
// //     );
// //   }

// //   if (error && centerSection.type !== 'user') {
// //     return (
// //       <div className="h-50 bg-black flex items-center justify-center">
// //         <div className="text-white text-xl">Error: {error}</div>
// //       </div>
// //     );
// //   }

// //   const currentChannelId = centerSection.type === 'channel' ? centerSection.data?._id : null;
// //   const selectedUser = centerSection.type === 'user' ? centerSection.data : null;
// //   const isPinnedSelected = centerSection.type === 'pinned';

// //   return (
// //     <div className="min-h-screen bg-black text-white flex">
// //       {/* Left Sidebar */}
// //       <Sidebar
// //         onChannelSelect={handleChannelSelect}
// //         currentChannelId={currentChannelId}
// //         onUserSelect={handleUserSelect}
// //         currentUserId={userId}
// //         selectedUser={selectedUser}
// //         onPinnedClick={handlePinnedClick}
// //         isPinnedSelected={isPinnedSelected}
// //         centerSection={centerSection}
// //         authToken={authToken}
// //         userId={userId}
// //         getStatusColor={getStatusColor}
// //         getStatusText={getStatusText}
// //       />

// //       {/* Main Chat Area */}
// //       <div className="flex-1 flex flex-col max-w-4xl">
// //         <ChatArea
// //           centerSection={centerSection}
// //           setCenterSection={setCenterSection}
// //           userLoading={userLoading}
// //           setUserLoading={setUserLoading}
// //           userError={userError}
// //           setUserError={setUserError}
// //           dmRoomId={dmRoomId}
// //           setDmRoomId={setDmRoomId}
// //           onNewMessage={handleNewMessage}
// //           onPinToggle={handlePinToggle}
// //           onBackFromPinned={handleBackFromPinned}
// //           onPinnedMessageClick={handlePinnedMessageClick}
// //           roomType={centerSection.type}
// //           userId={userId}
// //           authToken={authToken}
// //         />
// //       </div>

    
// //     </div>
// //   );
// // };

// // export default HomePage;



















// import React, { useState, useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { selectAuthToken, selectUserId, selectUser, logoutThunk } from '../store/authSlice';
// import { setCurrentRoomId, setPinnedCount, setShowPinnedView } from '../store/pinnedSlice';
// import { getMessages } from '../services/rocketchat';
// import { getPinnedMessagesCount } from '../services/pinnedMessages';
// import { useRooms } from '../hooks/useRooms';
// import { useProfile } from '../hooks/useProfile';
// import { useWebSocket } from '../hooks/useWebSocket';
// import { useMessagePolling } from '../hooks/useMessagePolling';
// import { usePinnedCount } from '../hooks/usePinnedCount';
// import Sidebar from '../components/Sidebar';
// import ChatArea from '../components/ChatArea';
// import { UserIcon } from '../components/Icons';

// const HomePage = () => {
//   const dispatch = useDispatch();
//   const authToken = useSelector(selectAuthToken);
//   const userId = useSelector(selectUserId);
//   const user = useSelector(selectUser);

//   // Chat state
//   const { rooms, loading, error } = useRooms();
//   const [centerSection, setCenterSection] = useState({
//     type: 'none', // 'none', 'room', 'channel', 'user', 'pinned'
//     data: null,   // room/channel/user object or null
//     messages: []  // messages for current section
//   });

//   // User chat state
//   const [userLoading, setUserLoading] = useState(false);
//   const [userError, setUserError] = useState('');
//   const [dmRoomId, setDmRoomId] = useState(null);

//   // Track recently sent messages to prevent duplicates
//   const [recentlySentMessages, setRecentlySentMessages] = useState(new Set());

//   // Profile hook
//   const profile = useProfile(authToken, userId);
//   const { isProfileOpen, setIsProfileOpen } = profile;

//   // Hooks
//   useWebSocket(authToken, userId);
//   usePinnedCount(centerSection);
//   useMessagePolling(centerSection, setCenterSection, recentlySentMessages);

//   const handleRoomSelect = async (room) => {
//     dispatch(setCurrentRoomId(room._id));
//     setCenterSection({
//       type: 'room',
//       data: room,
//       messages: []
//     });
//     setUserError(''); // Clear user error

//     // Load messages for the room
//     try {
//       const result = await getMessages(room._id, authToken, userId);
//       if (result.success) {
//         setCenterSection(prev => ({
//           ...prev,
//           messages: result.messages.reverse()
//         }));
//       }
//     } catch (err) {
//       console.error('Failed to load room messages:', err);
//     }
//   };

//   const handleChannelSelect = async (channel) => {
//     dispatch(setCurrentRoomId(channel._id));
//     setCenterSection({
//       type: 'channel',
//       data: channel,
//       messages: []
//     });
//     setUserError(''); // Clear user error

//     // Load messages for the channel
//     try {
//       const result = await getMessages(channel._id, authToken, userId);
//       if (result.success) {
//         setCenterSection(prev => ({
//           ...prev,
//           messages: result.messages.reverse()
//         }));
//       }
//     } catch (err) {
//       console.error('Failed to load channel messages:', err);
//     }
//   };

//   const handleUserSelect = async (user) => {
//     setUserLoading(true);
//     setUserError('');

//     setCenterSection({
//       type: 'user',
//       data: user,
//       messages: []
//     });

//     try {
//       // Create or get direct message room
//       const { createDirectMessage } = await import('../services/rocketchat');
//       const result = await createDirectMessage(user.username, authToken, userId);
//       if (result.success) {
//         setDmRoomId(result.room._id);
//         // Load messages for the DM room using the correct API
//         const { getDMMessages } = await import('../services/rocketchat');
//         const messagesResult = await getDMMessages(result.room._id, authToken, userId);
//         if (messagesResult.success) {
//           setCenterSection(prev => ({
//             ...prev,
//             messages: messagesResult.messages.reverse()
//           }));
//         } else {
//           setUserError(messagesResult.error);
//         }
//       } else {
//         setUserError(result.error);
//       }
//     } catch (err) {
//       setUserError('Failed to start conversation');
//     } finally {
//       setUserLoading(false);
//     }
//   };

//   const handleNewMessage = (message) => {
//     console.log('handleNewMessage called with:', message);
//     console.log('Message timestamp (ts):', message.ts);
//     console.log('Message ID:', message._id);

//     // Track this message as recently sent
//     setRecentlySentMessages(prev => new Set([...prev, message._id]));

//     // Remove from recently sent after 5 seconds
//     setTimeout(() => {
//       setRecentlySentMessages(prev => {
//         const newSet = new Set(prev);
//         newSet.delete(message._id);
//         return newSet;
//       });
//     }, 5000);

//     setCenterSection(prev => {
//       console.log('Adding message to state. Current message count:', prev.messages.length);
//       return {
//         ...prev,
//         messages: [...prev.messages, message]
//       };
//     });
//   };

//   const handlePinnedClick = () => {
//     handlePinnedClickInternal();
//   };

//   const handlePinnedClickInternal = () => {
//     console.log('handlePinnedClick called, showing pinned messages');
//     console.log('Current center section data:', centerSection.data);

//     // Ensure we have a current room to show pinned messages for
//     if (centerSection.data && centerSection.data._id) {
//       console.log('Setting current room ID for pinned messages:', centerSection.data._id);
//       dispatch(setCurrentRoomId(centerSection.data._id));
//     }

//     // Set showPinnedView to true so PinnedMessagesView knows to load
//     dispatch(setShowPinnedView(true));

//     setCenterSection({
//       type: 'pinned',
//       data: centerSection.data, // Keep the current room data
//       messages: []
//     });
//   };

//   const handleBackFromPinned = () => {
//     // Reset showPinnedView state
//     dispatch(setShowPinnedView(false));

//     setCenterSection({
//       type: 'none',
//       data: null,
//       messages: []
//     });
//   };

//   const handlePinToggle = (messageId, isPinned) => {
//     // Update the message in the current center section messages
//     setCenterSection(prev => ({
//       ...prev,
//       messages: prev.messages.map(msg =>
//         msg._id === messageId
//           ? { ...msg, pinned: isPinned }
//           : msg
//       )
//     }));
//   };

//   const handlePinnedMessageClick = async (roomId) => {
//     // Find the room by ID
//     const room = rooms.find(r => r._id === roomId);
//     if (room) {
//       // Navigate to the room
//       await handleRoomSelect(room);
//     } else {
//       console.error('Room not found:', roomId);
//     }
//   };

//   const handleLogout = () => {
//     dispatch(logoutThunk());
//   };

//   const getStatusColor = (status) => {
//     switch (status) {
//       case 'online': return 'bg-green-500';
//       case 'away': return 'bg-yellow-500';
//       case 'busy': return 'bg-red-500';
//       case 'offline': return 'bg-gray-500';
//       default: return 'bg-gray-500';
//     }
//   };

//   const getStatusText = (status) => {
//     switch (status) {
//       case 'online': return 'Available';
//       case 'away': return 'Away';
//       case 'busy': return 'Do Not Disturb';
//       case 'offline': return 'Offline';
//       default: return 'Unknown';
//     }
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-black flex items-center justify-center">
//         <div className="text-white text-xl">Loading chat...</div>
//       </div>
//     );
//   }

//   if (error && centerSection.type !== 'user') {
//     return (
//       <div className="h-50 bg-black flex items-center justify-center">
//         <div className="text-white text-xl">Error: {error}</div>
//       </div>
//     );
//   }

//   const currentChannelId = centerSection.type === 'channel' ? centerSection.data?._id : null;
//   const selectedUser = centerSection.type === 'user' ? centerSection.data : null;
//   const isPinnedSelected = centerSection.type === 'pinned';

//   return (
//     <div className="min-h-screen bg-black text-white flex justify-center">
//       {/* Centered Container with equal spacing */}
//       <div className="flex w-full max-w-7xl">
//         {/* Left Sidebar */}
//         <div className="w-80">
//           <Sidebar
//             onChannelSelect={handleChannelSelect}
//             currentChannelId={currentChannelId}
//             onUserSelect={handleUserSelect}
//             currentUserId={userId}
//             selectedUser={selectedUser}
//             onPinnedClick={handlePinnedClick}
//             isPinnedSelected={isPinnedSelected}
//             centerSection={centerSection}
//             authToken={authToken}
//             userId={userId}
//             getStatusColor={getStatusColor}
//             getStatusText={getStatusText}
//           />
//         </div>

//         {/* Main Chat Area */}
//         <div className="flex-1">
//           <ChatArea
//             centerSection={centerSection}
//             setCenterSection={setCenterSection}
//             userLoading={userLoading}
//             setUserLoading={setUserLoading}
//             userError={userError}
//             setUserError={setUserError}
//             dmRoomId={dmRoomId}
//             setDmRoomId={setDmRoomId}
//             onNewMessage={handleNewMessage}
//             onPinToggle={handlePinToggle}
//             onBackFromPinned={handleBackFromPinned}
//             onPinnedMessageClick={handlePinnedMessageClick}
//             roomType={centerSection.type}
//             userId={userId}
//             authToken={authToken}
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default HomePage;






















import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { selectAuthToken, selectUserId, selectUser, logoutThunk } from '../store/authSlice';
import { setCurrentRoomId, setPinnedCount, setShowPinnedView } from '../store/pinnedSlice';
import { getMessages } from '../services/rocketchat';
import { getPinnedMessagesCount } from '../services/pinnedMessages';
import { useRooms } from '../hooks/useRooms';
import { useProfile } from '../hooks/useProfile';
import { useWebSocket } from '../hooks/useWebSocket';
import { useMessagePolling } from '../hooks/useMessagePolling';
import { usePinnedCount } from '../hooks/usePinnedCount';
import Sidebar from '../components/Sidebar';
import ChatArea from '../components/ChatArea';
import { UserIcon } from '../components/Icons';

const HomePage = () => {
  const dispatch = useDispatch();
  const authToken = useSelector(selectAuthToken);
  const userId = useSelector(selectUserId);
  const user = useSelector(selectUser);

  // Chat state
  const { rooms, loading, error } = useRooms();
  const [centerSection, setCenterSection] = useState({
    type: 'pinned', // 'none', 'room', 'channel', 'user', 'pinned'
    data: null,   // room/channel/user object or null
    messages: []  // messages for current section
  });

  // User chat state
  const [userLoading, setUserLoading] = useState(false);
  const [userError, setUserError] = useState('');
  const [dmRoomId, setDmRoomId] = useState(null);

  // Track recently sent messages to prevent duplicates
  const [recentlySentMessages, setRecentlySentMessages] = useState(new Set());

  // Profile hook
  const profile = useProfile(authToken, userId);
  const { isProfileOpen, setIsProfileOpen } = profile;

  // Hooks
  useWebSocket(authToken, userId);
  usePinnedCount(centerSection);
  useMessagePolling(centerSection, setCenterSection, recentlySentMessages);

  const handleRoomSelect = async (room) => {
    dispatch(setCurrentRoomId(room._id));
    setCenterSection({
      type: 'room',
      data: room,
      messages: []
    });
    setUserError(''); // Clear user error

    // Load messages for the room
    try {
      const result = await getMessages(room._id, authToken, userId);
      if (result.success) {
        setCenterSection(prev => ({
          ...prev,
          messages: result.messages.reverse()
        }));
      }
    } catch (err) {
      console.error('Failed to load room messages:', err);
    }
  };

  const handleChannelSelect = async (channel) => {
    dispatch(setCurrentRoomId(channel._id));
    setCenterSection({
      type: 'channel',
      data: channel,
      messages: []
    });
    setUserError(''); // Clear user error

    // Load messages for the channel
    try {
      const result = await getMessages(channel._id, authToken, userId);
      if (result.success) {
        setCenterSection(prev => ({
          ...prev,
          messages: result.messages.reverse()
        }));
      }
    } catch (err) {
      console.error('Failed to load channel messages:', err);
    }
  };

  const handleUserSelect = async (user) => {
    setUserLoading(true);
    setUserError('');

    setCenterSection({
      type: 'user',
      data: user,
      messages: []
    });

    try {
      // Create or get direct message room
      const { createDirectMessage } = await import('../services/rocketchat');
      const result = await createDirectMessage(user.username, authToken, userId);
      if (result.success) {
        setDmRoomId(result.room._id);
        // Load messages for the DM room using the correct API
        const { getDMMessages } = await import('../services/rocketchat');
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
      }
    } catch (err) {
      setUserError('Failed to start conversation');
    } finally {
      setUserLoading(false);
    }
  };

  const handleNewMessage = (message) => {
    console.log('handleNewMessage called with:', message);
    console.log('Message timestamp (ts):', message.ts);
    console.log('Message ID:', message._id);

    // Track this message as recently sent
    setRecentlySentMessages(prev => new Set([...prev, message._id]));

    // Remove from recently sent after 5 seconds
    setTimeout(() => {
      setRecentlySentMessages(prev => {
        const newSet = new Set(prev);
        newSet.delete(message._id);
        return newSet;
      });
    }, 5000);

    setCenterSection(prev => {
      console.log('Adding message to state. Current message count:', prev.messages.length);
      return {
        ...prev,
        messages: [...prev.messages, message]
      };
    });
  };

  const handlePinnedClick = () => {
    handlePinnedClickInternal();
  };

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

  const handleBackFromPinned = () => {
    // Reset showPinnedView state
    dispatch(setShowPinnedView(false));

    setCenterSection({
      type: 'none',
      data: null,
      messages: []
    });
  };

  const handlePinToggle = (messageId, isPinned) => {
    // Update the message in the current center section messages
    setCenterSection(prev => ({
      ...prev,
      messages: prev.messages.map(msg =>
        msg._id === messageId
          ? { ...msg, pinned: isPinned }
          : msg
      )
    }));
  };

  const handlePinnedMessageClick = async (roomId) => {
    // Find the room by ID
    const room = rooms.find(r => r._id === roomId);
    if (room) {
      // Navigate to the room
      await handleRoomSelect(room);
    } else {
      console.error('Room not found:', roomId);
    }
  };

  const handleLogout = () => {
    dispatch(logoutThunk());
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

  useEffect(()=>{
    handlePinnedClick()
  },[])
  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-xl">Loading chat...</div>
      </div>
    );
  }

  if (error && centerSection.type !== 'user') {
    return (
      <div className="h-50 bg-black flex items-center justify-center">
        <div className="text-white text-xl">Error: {error}</div>
      </div>
    );
  }

  const currentChannelId = centerSection.type === 'channel' ? centerSection.data?._id : null;
  const selectedUser = centerSection.type === 'user' ? centerSection.data : null;
  const isPinnedSelected = centerSection.type === 'pinned';

  return (
    <div className="w-screen h-screen bg-black text-white flex justify-center overflow-hidden">
      {/* Centered Container with equal spacing */}
      <div className="flex w-full max-w-7xl">
        {/* Left Sidebar */}
        <div className="w-[514px] flex-shrink-0 h-full overflow-hidden">
          <Sidebar
            onChannelSelect={handleChannelSelect}
            currentChannelId={currentChannelId}
            onUserSelect={handleUserSelect}
            currentUserId={userId}
            selectedUser={selectedUser}
            onPinnedClick={handlePinnedClick}
            isPinnedSelected={isPinnedSelected}
            centerSection={centerSection}
            authToken={authToken}
            userId={userId}
            getStatusColor={getStatusColor}
            getStatusText={getStatusText}
          />
        </div>

        {/* Main Chat Area */}
        <div className="flex-1 h-full overflow-hidden mx-5">
          <ChatArea
            centerSection={centerSection}
            setCenterSection={setCenterSection}
            userLoading={userLoading}
            setUserLoading={setUserLoading}
            userError={userError}
            setUserError={setUserError}
            dmRoomId={dmRoomId}
            setDmRoomId={setDmRoomId}
            onNewMessage={handleNewMessage}
            onPinToggle={handlePinToggle}
            onBackFromPinned={handleBackFromPinned}
            onPinnedMessageClick={handlePinnedMessageClick}
            roomType={centerSection.type}
            userId={userId}
            authToken={authToken}
          />
        </div>
      </div>
    </div>
  );
};

export default HomePage;