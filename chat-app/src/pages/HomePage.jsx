// import React, { useState, useEffect } from 'react';
// import { useSelector, useDispatch } from 'react-redux';
// import { selectAuthToken, selectUserId, selectUser, logoutThunk, updateUserStatus } from '../store/authSlice';
// import { setCurrentRoomId, setPinnedCount, setShowPinnedView } from '../store/pinnedSlice';
// import { getRooms, getMessages, getDMMessages, setUserStatus, createDirectMessage } from '../services/rocketchat';
// import { getPinnedMessagesCount } from '../services/pinnedMessages';
// import websocketService from '../services/websocket';
// import ChannelsList from '../components/ChannelsList';
// import UsersList from '../components/UsersList';
// import MessageList from '../components/MessageList';
// import MessageInput from '../components/MessageInput';
// import PinnedMessagesView from '../components/PinnedMessagesView';
// import DNDToggle from '../components/DNDToggle';
// import PinnedMessages from '../components/PinnedMessages';

// // Icons
// const UserIcon = ({ className }) => (
//   <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
//     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
//   </svg>
// );

// const CloseIcon = ({ className }) => (
//   <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
//     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//   </svg>
// );

// const EditIcon = ({ className }) => (
//   <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
//     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
//   </svg>
// );

// const HomePage = () => {
//   const dispatch = useDispatch();
//   const authToken = useSelector(selectAuthToken);
//   const userId = useSelector(selectUserId);
//   const user = useSelector(selectUser);

//   // Chat state
//   const [rooms, setRooms] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');

//   // Center section state - single source of truth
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

//   // Profile panel state
//   const [isProfileOpen, setIsProfileOpen] = useState(false);
//   const [isEditing, setIsEditing] = useState(false);
//   const [profileData, setProfileData] = useState({
//     name: '',
//     username: '',
//     bio: '',
//     nickname: '',
//     statusText: '',
//     status: 'online'
//   });

//   // Initialize profile data from Redux
//   useEffect(() => {
//     if (user) {
//       setProfileData({
//         name: user.name || '',
//         username: user.username || '',
//         bio: user.bio || '',
//         nickname: user.nickname || '',
//         statusText: user.statusText || '',
//         status: user.status || 'offline'
//       });
//     }
//   }, [user]);

//   // Initialize WebSocket connection
//   useEffect(() => {
//     if (authToken && userId) {
//       websocketService.connect();
//     }

//     return () => {
//       websocketService.disconnect();
//     };
//   }, [authToken, userId]);

//   // Load rooms on mount (without loading messages)
//   useEffect(() => {
//     const loadRooms = async () => {
//       if (!authToken || !userId) return;

//       try {
//         const result = await getRooms(authToken, userId);
//         if (result.success) {
//           setRooms(result.rooms);
//           // Don't automatically load messages - wait for user to select a room
//           if (result.rooms.length > 0) {
//             // Just set the first room as selected but don't load messages yet
//             const firstRoom = result.rooms[0];
//             setCenterSection({
//               type: 'none', // Changed from 'room' to 'none'
//               data: null,   // Don't set data yet
//               messages: []
//             });
//             // Don't set currentRoomId or load messages until user clicks
//           }
//         } else {
//           setError(result.error);
//         }
//       } catch (err) {
//         setError('Failed to load rooms');
//       } finally {
//         setLoading(false);
//       }
//     };

//     loadRooms();
//   }, [authToken, userId, dispatch]);

//   // Load pinned messages count when room changes
//   useEffect(() => {
//     const loadPinnedCount = async () => {
//       if (!centerSection.data || !authToken || !userId || centerSection.type === 'pinned') return;

//       try {
//         const result = await getPinnedMessagesCount(centerSection.data._id, authToken, userId);
//         if (result.success) {
//           dispatch(setPinnedCount({ roomId: centerSection.data._id, count: result.count }));
//         }
//       } catch (err) {
//         console.error('Failed to load pinned count:', err);
//       }
//     };

//     loadPinnedCount();
//   }, [centerSection.data, centerSection.type, authToken, userId, dispatch]);

//   // Poll for new messages every 3 seconds for current center section
//   // Only poll when a room is actually opened (has data and messages are loaded)
//   useEffect(() => {
//     if (!centerSection.data || !authToken || !userId || centerSection.type === 'pinned' || centerSection.type === 'none') return;

//     const pollMessages = async () => {
//       try {
//         const roomId = centerSection.data._id;
//         const result = await getMessages(roomId, authToken, userId);
//         if (result.success) {
//           const serverMessages = result.messages.reverse();

//           setCenterSection(prev => {
//             // Merge server messages with existing messages intelligently
//             const existingMessageIds = new Set(prev.messages.map(msg => msg._id));
//             const existingMessageContent = new Set(prev.messages.map(msg => `${msg.msg}-${msg.ts}`));

//             const newMessagesFromServer = serverMessages.filter(msg => {
//               // Check by ID first
//               if (existingMessageIds.has(msg._id)) {
//                 return false;
//               }
//               // Check if this is a recently sent message (avoid duplicates from polling)
//               if (recentlySentMessages.has(msg._id)) {
//                 console.log('Skipping recently sent message:', msg._id);
//                 return false;
//               }
//               // Also check by content and timestamp to avoid duplicates
//               const contentKey = `${msg.msg}-${msg.ts}`;
//               if (existingMessageContent.has(contentKey)) {
//                 return false;
//               }
//               // Check if this is a fresh message that should replace a pending one
//               if (msg._isFresh) {
//                 console.log('Found fresh message from server:', msg._id);
//                 return true;
//               }
//               return true;
//             });

//             // Only update if we have genuinely new messages from server
//             if (newMessagesFromServer.length > 0) {
//               console.log('New messages from server:', newMessagesFromServer.length);

//               // If we have fresh messages, remove any pending messages with similar content
//               let messagesToAdd = newMessagesFromServer;
//               if (newMessagesFromServer.some(msg => msg._isFresh)) {
//                 const freshMessages = newMessagesFromServer.filter(msg => msg._isFresh);
//                 const pendingMessages = prev.messages.filter(msg => !msg._isFresh);

//                 // Remove any pending messages that might be duplicates
//                 const filteredPending = pendingMessages.filter(pendingMsg => {
//                   return !freshMessages.some(freshMsg =>
//                     freshMsg.msg === pendingMsg.msg &&
//                     Math.abs(new Date(freshMsg.ts) - new Date(pendingMsg.ts)) < 5000 // Within 5 seconds
//                   );
//                 });

//                 messagesToAdd = [...filteredPending, ...newMessagesFromServer];
//                 console.log('Replaced pending messages with fresh ones');
//               }

//               return {
//                 ...prev,
//                 messages: messagesToAdd
//               };
//             }

//             // If no new messages, keep existing state
//             return prev;
//           });
//         }
//       } catch (err) {
//         console.error('Error polling messages:', err);
//       }
//     };

//     const interval = setInterval(pollMessages, 3000);
//     return () => clearInterval(interval);
//   }, [centerSection.data, centerSection.type, authToken, userId, recentlySentMessages]);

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
//     setError(''); // Clear main error when selecting user

//     setCenterSection({
//       type: 'user',
//       data: user,
//       messages: []
//     });

//     try {
//       // Create or get direct message room
//       const result = await createDirectMessage(user.username, authToken, userId);
//       if (result.success) {
//         setDmRoomId(result.room._id);
//         // Load messages for the DM room using the correct API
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
//         // Still allow user to see the interface even if room creation fails
//         // They can retry or the room might be created when they send first message
//       }

//       // Subscribe to this user's status updates
//       websocketService.subscribeToUserStatuses([user._id], (updatedUser) => {
//         setCenterSection(prev => ({
//           ...prev,
//           data: {
//             ...prev.data,
//             status: updatedUser.status,
//             statusText: updatedUser.statusText
//           }
//         }));
//       });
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

//   const handleProfileChange = (field, value) => {
//     setProfileData(prev => ({
//       ...prev,
//       [field]: value
//     }));
//   };

//   const handleStatusChange = async (newStatus) => {
//     try {
//       const result = await setUserStatus(authToken, userId, {
//         status: newStatus,
//         message: profileData.statusText
//       });

//       if (result.success) {
//         setProfileData(prev => ({
//           ...prev,
//           status: newStatus
//         }));
//         // Update Redux store
//         dispatch(updateUserStatus({
//           status: newStatus,
//           statusText: profileData.statusText
//         }));
//       }
//     } catch (err) {
//       console.error('Failed to update status:', err);
//     }
//   };

//   const handleSaveProfile = () => {
//     // Here you would typically save to backend
//     setIsEditing(false);
//     // For now, just close editing mode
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

//   return (
//     <div className="min-h-screen bg-black text-white flex">
//       {/* Left Sidebar */}
//       <div className="w-80 bg-gray-900 border-r border-gray-800 flex flex-col">
//         {/* Profile Button */}
//         <div className="p-4 border-b border-gray-800">
//           <div className="flex items-center space-x-3">
//             <button
//               onClick={() => setIsProfileOpen(true)}
//               className="flex-1 flex items-center space-x-3 p-3 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors"
//             >
//               <div className="relative">
//                 {user?.avatarUrl ? (
//                   <img
//                     src={user.avatarUrl}
//                     alt="Profile"
//                     className="w-10 h-10 rounded-full object-cover"
//                   />
//                 ) : (
//                   <div className="w-10 h-10 rounded-full bg-gray-600 flex items-center justify-center">
//                     <UserIcon className="w-6 h-6 text-gray-300" />
//                   </div>
//                 )}
//                 <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-gray-900 ${getStatusColor(profileData.status)}`}></div>
//               </div>
//               <div className="flex-1 text-left">
//                 <div className="font-semibold text-white">{user?.name || user?.username}</div>
//                 <div className="text-sm text-gray-400">{getStatusText(profileData.status)}</div>
//               </div>
//               <UserIcon className="w-5 h-5 text-gray-400" />
//             </button>

//             {/* DND Toggle */}
//             <DNDToggle
//               variant="compact"
//               onStatusChange={(status, statusText) => {
//                 setProfileData(prev => ({
//                   ...prev,
//                   status: status,
//                   statusText: statusText
//                 }));
//               }}
//             />

//             {/* Debug Button - Remove in production */}

//           </div>
//         </div>

//         {/* Channels List */}
//         <ChannelsList
//           onChannelSelect={handleChannelSelect}
//           currentChannelId={centerSection.type === 'channel' ? centerSection.data?._id : null}
//         />


//         <PinnedMessages onPinnedClick={handlePinnedClick} isSelected={centerSection.type === 'pinned'} />

//         {/* Users List */}
//         <UsersList
//           onUserSelect={handleUserSelect}
//           currentUserId={userId}
//           selectedUser={centerSection.type === 'user' ? centerSection.data : null}
//         />

//         {/* Logout Button */}
//         <div className="p-4 border-t border-gray-800">
//           <button
//             onClick={handleLogout}
//             className="w-full py-2 px-4 bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
//           >
//             Logout
//           </button>
//         </div>
//       </div>

//       {/* Main Chat Area */}
//       <div className="flex-1 flex flex-col">
//         {centerSection.type === 'pinned' ? (
//           <PinnedMessagesView onBack={handleBackFromPinned} onRoomSelect={handlePinnedMessageClick} />
//         ) : centerSection.type === 'none' ? (
//           <div className="flex-1 flex flex-col items-center justify-center text-gray-400 p-8">
//             <div className="text-center">
//               <div className="w-16 h-16 mx-auto mb-4 text-gray-600">
//                 <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
//                 </svg>
//               </div>
//               <h3 className="text-xl font-semibold text-gray-600 mb-2">Welcome to Chat</h3>
//               <p className="text-gray-500 mb-4">Select a room or channel from the sidebar to start chatting</p>
//               <div className="text-sm text-gray-400">
//                 <p>• Click on any room to view messages</p>
//                 <p>• Start a direct message with a user</p>
//                 <p>• View pinned messages across all rooms</p>
//               </div>
//             </div>
//           </div>

//         ) : centerSection.type === 'channel' ? (
//           <>
//             <div className="bg-gray-900 border-b border-gray-800 p-4">
//               <h3 className="text-xl font-semibold">#{centerSection.data?.name}</h3>
//               <p className="text-gray-400">{centerSection.data?.topic || 'No topic set'}</p>
//             </div>

//             <div className="flex-1 overflow-hidden">
//               <MessageList
//                 messages={centerSection.messages}
//                 currentUserId={userId}
//                 onPinToggle={handlePinToggle}
//                 roomType={centerSection.type}
//               />
//             </div>

//             <div className="border-t border-gray-800">
//               <MessageInput
//                 roomId={centerSection.data?._id}
//                 onNewMessage={handleNewMessage}
//               />
//             </div>
//           </>
//         ) : centerSection.type === 'user' ? (
//           <>
//             <div className="bg-gray-900 border-b border-gray-800 p-4">
//               <div className="flex items-center justify-between">
//                 <div className="flex items-center space-x-3">
//                   <div className="relative">
//                     {centerSection.data?.avatarETag ? (
//                       <img
//                         src={`${import.meta.env.VITE_ROCKETCHAT_URL}/avatar/${centerSection.data.username}?etag=${centerSection.data.avatarETag}`}
//                         alt={centerSection.data.name}
//                         className="w-10 h-10 rounded-full object-cover"
//                       />
//                     ) : (
//                       <div className="w-10 h-10 rounded-full bg-gray-600 flex items-center justify-center">
//                         <span className="text-gray-300 text-sm font-semibold">
//                           {centerSection.data?.name ? centerSection.data.name.charAt(0).toUpperCase() : centerSection.data?.username?.charAt(0).toUpperCase()}
//                         </span>
//                       </div>
//                     )}
//                     <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-gray-900 ${getStatusColor(centerSection.data?.status)}`}></div>
//                   </div>
//                   <div>
//                     <h3 className="text-xl font-semibold">{centerSection.data?.name || centerSection.data?.username}</h3>
//                     <div className="flex items-center space-x-2">
//                       <p className="text-gray-400">{getStatusText(centerSection.data?.status)}</p>
//                       {centerSection.data?.status === 'busy' && centerSection.data?.statusText && (
//                         <span className="text-xs text-gray-500">- {centerSection.data.statusText}</span>
//                       )}
//                     </div>
//                   </div>
//                 </div>

//                 {/* Real-time status indicator */}
//                 <div className="flex items-center space-x-2">
//                   <div className={`w-2 h-2 rounded-full ${getStatusColor(centerSection.data?.status).replace('bg-', 'bg-')}`}></div>
//                   <span className="text-xs text-gray-400">Live</span>
//                 </div>
//               </div>
//             </div>

//             <div className="flex-1 overflow-hidden">
//               {userLoading ? (
//                 <div className="flex items-center justify-center h-full">
//                   <div className="text-center">
//                     <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto mb-4"></div>
//                     <p>Loading conversation...</p>
//                   </div>
//                 </div>
//               ) : (
//                 <div className="h-full flex flex-col">
//                   {userError && (
//                     <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-3 m-4">
//                       <div className="flex items-center justify-between">
//                         <div className="flex items-center space-x-2">
//                           <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
//                           </svg>
//                           <span className="text-red-400 text-sm">{userError}</span>
//                         </div>
//                         <button
//                           onClick={() => handleUserSelect(centerSection.data)}
//                           className="text-red-400 hover:text-red-300 text-sm underline"
//                         >
//                           Retry
//                         </button>
//                       </div>
//                     </div>
//                   )}
//                   <div className="flex-1 overflow-hidden">
//                     {centerSection.messages.length === 0 && !userError ? (
//                       <div className="flex items-center justify-center h-full">
//                         <div className="text-center">
//                           <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
//                             <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
//                             </svg>
//                           </div>
//                           <h3 className="text-lg font-semibold mb-2">No messages yet</h3>
//                           <p className="text-gray-400">Start the conversation by sending a message below</p>
//                         </div>
//                       </div>
//                     ) : (
//                       <MessageList
//                         messages={centerSection.messages}
//                         currentUserId={userId}
//                         onPinToggle={handlePinToggle}
//                       />
//                     )}
//                   </div>
//                 </div>
//               )}
//             </div>

//             {dmRoomId && (
//               <div className="border-t border-gray-800">
//                 <MessageInput
//                   roomId={dmRoomId}
//                   onNewMessage={handleNewMessage}
//                 />
//               </div>
//             )}
//           </>
//         ) : (
//           <div className="flex-1 flex items-center justify-center">
//             <div className="text-center">
//               <h3 className="text-xl font-semibold mb-2">Select a channel, room, or user to start chatting</h3>
//               <p className="text-gray-400">Choose a channel, room, or user from the sidebar to view messages</p>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* Right Panel - Presence Test */}
//       <div className="w-80 bg-gray-900 border-l border-gray-800 flex flex-col">
//         <div className="p-4 border-b border-gray-800">
//           <h3 className="text-lg font-semibold">Presence Test</h3>
//         </div>
//         {/* <div className="flex-1 p-4 overflow-y-auto">
//           <PresenceTest />
//         </div> */}
//       </div>

//       {/* Profile Slide-out Panel */}
//       {isProfileOpen && (
//         <div className="fixed inset-0 z-50">
//           {/* Backdrop */}
//           <div
//             className="absolute inset-0 bg-black bg-opacity-50"
//             onClick={() => setIsProfileOpen(false)}
//           ></div>

//           {/* Panel */}
//           <div className="absolute left-0 top-0 h-full w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl bg-gray-900 border-r border-gray-800 shadow-2xl transform transition-transform duration-300 ease-in-out">
//             <div className="h-full flex flex-col">
//               {/* Header */}
//               <div className="p-6 border-b border-gray-800 flex items-center justify-between">
//                 <h2 className="text-2xl font-bold">Profile</h2>
//                 <button
//                   onClick={() => setIsProfileOpen(false)}
//                   className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
//                 >
//                   <CloseIcon className="w-6 h-6" />
//                 </button>
//               </div>

//               {/* Content */}
//               <div className="flex-1 overflow-y-auto p-6 space-y-8">
//                 {/* Personal Information Section */}
//                 <div>
//                   <h3 className="text-lg font-semibold mb-4 flex items-center justify-between">
//                     Personal Information
//                     <button
//                       onClick={() => setIsEditing(!isEditing)}
//                       className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
//                     >
//                       <EditIcon className="w-5 h-5" />
//                     </button>
//                   </h3>

//                   <div className="space-y-4">
//                     {/* Avatar */}
//                     <div className="flex items-center space-x-4">
//                       <div className="relative">
//                         {user?.avatarUrl ? (
//                           <img
//                             src={user.avatarUrl}
//                             alt="Profile"
//                             className="w-20 h-20 rounded-full object-cover"
//                           />
//                         ) : (
//                           <div className="w-20 h-20 rounded-full bg-gray-600 flex items-center justify-center">
//                             <UserIcon className="w-10 h-10 text-gray-300" />
//                           </div>
//                         )}
//                         <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full border-4 border-gray-900 ${getStatusColor(profileData.status)}`}></div>
//                       </div>
//                       <div>
//                         <div className="text-sm text-gray-400">Profile Picture</div>
//                         {isEditing && (
//                           <button className="text-sm text-blue-400 hover:text-blue-300">
//                             Change Picture
//                           </button>
//                         )}
//                       </div>
//                     </div>

//                     {/* Name */}
//                     <div>
//                       <label className="block text-sm font-medium text-gray-400 mb-2">Name</label>
//                       {isEditing ? (
//                         <input
//                           type="text"
//                           value={profileData.name}
//                           onChange={(e) => handleProfileChange('name', e.target.value)}
//                           className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg focus:border-white focus:outline-none text-white"
//                         />
//                       ) : (
//                         <div className="p-3 bg-gray-800 rounded-lg">{profileData.name || 'Not set'}</div>
//                       )}
//                     </div>

//                     {/* Username */}
//                     <div>
//                       <label className="block text-sm font-medium text-gray-400 mb-2">Username</label>
//                       <div className="p-3 bg-gray-800 rounded-lg">{profileData.username || 'Not set'}</div>
//                     </div>

//                     {/* Email */}
//                     <div>
//                       <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
//                       <div className="p-3 bg-gray-800 rounded-lg">
//                         {user?.emails?.[0]?.address || 'Not set'}
//                         {user?.emails?.[0]?.verified ? (
//                           <span className="ml-2 text-green-400 text-sm">✓ Verified</span>
//                         ) : (
//                           <span className="ml-2 text-yellow-400 text-sm">⚠ Unverified</span>
//                         )}
//                       </div>
//                     </div>

//                     {/* Bio */}
//                     <div>
//                       <label className="block text-sm font-medium text-gray-400 mb-2">Bio</label>
//                       {isEditing ? (
//                         <textarea
//                           value={profileData.bio}
//                           onChange={(e) => handleProfileChange('bio', e.target.value)}
//                           rows={3}
//                           className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg focus:border-white focus:outline-none text-white resize-none"
//                         />
//                       ) : (
//                         <div className="p-3 bg-gray-800 rounded-lg min-h-[60px]">
//                           {profileData.bio || 'No bio set'}
//                         </div>
//                       )}
//                     </div>

//                     {/* Nickname */}
//                     <div>
//                       <label className="block text-sm font-medium text-gray-400 mb-2">Nickname</label>
//                       {isEditing ? (
//                         <input
//                           type="text"
//                           value={profileData.nickname}
//                           onChange={(e) => handleProfileChange('nickname', e.target.value)}
//                           className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg focus:border-white focus:outline-none text-white"
//                         />
//                       ) : (
//                         <div className="p-3 bg-gray-800 rounded-lg">{profileData.nickname || 'Not set'}</div>
//                       )}
//                     </div>
//                   </div>
//                 </div>

//                 {/* Status & Presence Section */}
//                 <div>
//                   <h3 className="text-lg font-semibold mb-4">Status & Presence</h3>

//                   <div className="space-y-4">
//                     {/* Current Status */}
//                     <div>
//                       <label className="block text-sm font-medium text-gray-400 mb-2">Current Status</label>
//                       <div className="flex space-x-2">
//                         {['online', 'away', 'busy', 'offline'].map((status) => (
//                           <button
//                             key={status}
//                             onClick={() => handleStatusChange(status)}
//                             className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${profileData.status === status
//                                 ? 'bg-white text-black'
//                                 : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
//                               }`}
//                           >
//                             {getStatusText(status)}
//                           </button>
//                         ))}
//                       </div>
//                     </div>

//                     {/* Status Message */}
//                     <div>
//                       <label className="block text-sm font-medium text-gray-400 mb-2">Status Message</label>
//                       {isEditing ? (
//                         <input
//                           type="text"
//                           value={profileData.statusText}
//                           onChange={(e) => handleProfileChange('statusText', e.target.value)}
//                           placeholder="What's on your mind?"
//                           className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg focus:border-white focus:outline-none text-white"
//                         />
//                       ) : (
//                         <div className="p-3 bg-gray-800 rounded-lg">
//                           {profileData.statusText || 'No status message'}
//                         </div>
//                       )}
//                     </div>
//                   </div>
//                 </div>

//                 {/* Settings & Preferences Section */}
//                 <div>
//                   <h3 className="text-lg font-semibold mb-4">Settings & Preferences</h3>

//                   <div className="space-y-4">
//                     {/* Notification Settings */}
//                     <div>
//                       <label className="block text-sm font-medium text-gray-400 mb-2">Desktop Notifications</label>
//                       <div className="p-3 bg-gray-800 rounded-lg">
//                         {user?.settings?.preferences?.desktopNotifications || 'Not set'}
//                       </div>
//                     </div>

//                     <div>
//                       <label className="block text-sm font-medium text-gray-400 mb-2">Push Notifications</label>
//                       <div className="p-3 bg-gray-800 rounded-lg">
//                         {user?.settings?.preferences?.pushNotifications || 'Not set'}
//                       </div>
//                     </div>

//                     <div>
//                       <label className="block text-sm font-medium text-gray-400 mb-2">Email Notifications</label>
//                       <div className="p-3 bg-gray-800 rounded-lg">
//                         {user?.settings?.preferences?.emailNotificationMode || 'Not set'}
//                       </div>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Account Information Section */}
//                 <div>
//                   <h3 className="text-lg font-semibold mb-4">Account Information</h3>

//                   <div className="space-y-4">
//                     <div>
//                       <label className="block text-sm font-medium text-gray-400 mb-2">User ID</label>
//                       <div className="p-3 bg-gray-800 rounded-lg font-mono text-sm">
//                         {user?._id || 'Not available'}
//                       </div>
//                     </div>

//                     <div>
//                       <label className="block text-sm font-medium text-gray-400 mb-2">Roles</label>
//                       <div className="p-3 bg-gray-800 rounded-lg">
//                         {user?.roles?.join(', ') || 'No roles'}
//                       </div>
//                     </div>

//                     <div>
//                       <label className="block text-sm font-medium text-gray-400 mb-2">Account Status</label>
//                       <div className="p-3 bg-gray-800 rounded-lg">
//                         <span className={`px-2 py-1 rounded text-sm ${user?.active ? 'bg-green-600 text-white' : 'bg-red-600 text-white'
//                           }`}>
//                           {user?.active ? 'Active' : 'Inactive'}
//                         </span>
//                       </div>
//                     </div>

//                     <div>
//                       <label className="block text-sm font-medium text-gray-400 mb-2">Last Updated</label>
//                       <div className="p-3 bg-gray-800 rounded-lg">
//                         {user?._updatedAt ? new Date(user._updatedAt).toLocaleString() : 'Not available'}
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               {/* Footer */}
//               {isEditing && (
//                 <div className="p-6 border-t border-gray-800 flex space-x-4">
//                   <button
//                     onClick={handleSaveProfile}
//                     className="flex-1 py-3 bg-white text-black font-semibold rounded-lg hover:bg-gray-100 transition-colors"
//                   >
//                     Save Changes
//                   </button>
//                   <button
//                     onClick={() => setIsEditing(false)}
//                     className="flex-1 py-3 bg-gray-800 text-white font-semibold rounded-lg hover:bg-gray-700 transition-colors"
//                   >
//                     Cancel
//                   </button>
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default HomePage;















// src/pages/HomePage.jsx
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
    type: 'none', // 'none', 'room', 'channel', 'user', 'pinned'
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

  // Load rooms on mount (without loading messages) - already in hook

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
    // This is now handled in ChatArea, but for sidebar, pass it
    // Actually, since UsersList calls onUserSelect, which is handleUserSelect here, but moved to ChatArea for state
    // To avoid duplication, perhaps keep in parent and pass setCenterSection etc, but for now, call a wrapper
    // Simplified: Since ChatArea handles its own, but to not change logic, keep here and update state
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

      // Subscribe to this user's status updates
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
    // Moved to ChatArea, but for PinnedMessages in sidebar, call it here? No, PinnedMessages calls onPinnedClick
    // So pass handlePinnedClick to Sidebar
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
    <div className="min-h-screen bg-black text-white flex">
      {/* Left Sidebar */}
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

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col max-w-4xl">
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

      {/* Right Panel - Presence Test */}
      <div className="w-80 bg-gray-900 border-l border-gray-800 flex flex-col">
        <div className="p-4 border-b border-gray-800">
          <h3 className="text-lg font-semibold">Presence Test</h3>
        </div>
        {/* <div className="flex-1 p-4 overflow-y-auto">
          <PresenceTest />
        </div> */}
      </div>
    </div>
  );
};

export default HomePage;