



// // import React from 'react';
// // import { useDispatch } from 'react-redux';
// // import { setCurrentRoomId, setShowPinnedView } from '../store/pinnedSlice';
// // import MessageList from './MessageList';
// // import MessageInput from './MessageInput';
// // import PinnedMessagesView from './PinnedMessagesView';
// // import { getDMMessages, createDirectMessage } from '../services/rocketchat';

// // const ChatArea = ({
// //   centerSection,
// //   setCenterSection,
// //   userLoading,
// //   setUserLoading,
// //   userError,
// //   setUserError,
// //   dmRoomId,
// //   setDmRoomId,
// //   onNewMessage,
// //   onPinToggle,
// //   onBackFromPinned,
// //   onPinnedMessageClick,
// //   roomType,
// //   userId,
// //   authToken
// // }) => {
// //   const dispatch = useDispatch();

// //   const handleUserSelectInternal = async (user) => {
// //     setUserLoading(true);
// //     setUserError('');
// //     setCenterSection({
// //       type: 'user',
// //       data: user,
// //       messages: []
// //     });

// //     try {
// //       // Create or get direct message room
// //       const result = await createDirectMessage(user.username, authToken, userId);
// //       if (result.success) {
// //         setDmRoomId(result.room._id);
// //         // Load messages for the DM room using the correct API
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
// //         // Still allow user to see the interface even if room creation fails
// //         // They can retry or the room might be created when they send first message
// //       }
// //     } catch (err) {
// //       setUserError('Failed to start conversation');
// //     } finally {
// //       setUserLoading(false);
// //     }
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

// //   const handleBackFromPinnedInternal = () => {
// //     // Reset showPinnedView state
// //     dispatch(setShowPinnedView(false));

// //     setCenterSection({
// //       type: 'none',
// //       data: null,
// //       messages: []
// //     });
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

// //   if (centerSection.type === 'pinned') {
// //     return (
// //       <div className="w-full h-full flex flex-col bg-black">
// //         <PinnedMessagesView onBack={handleBackFromPinnedInternal} onRoomSelect={onPinnedMessageClick} />
// //       </div>
// //     );
// //   }

// //   const [isSearchOpen, setIsSearchOpen] = useState(false);
// //   const [searchQuery, setSearchQuery] = useState('');
// //   const [fromDate, setFromDate] = useState('');
// //   const [toDate, setToDate] = useState('');

// //   const centerSection = {
// //     type: 'channel',
// //     data: {
// //       name: 'general',
// //       topic: 'General discussion channel'
// //     }
// //   };

// //   const handleSearch = (e) => {
// //     e.preventDefault();
// //     console.log('Search:', { query: searchQuery, fromDate, toDate });




// //     if (centerSection.type === 'none') {
// //       return (
// //         <div className="w-full h-full flex flex-col items-center justify-center text-gray-400 p-8 bg-black">
// //           <div className="text-center">
// //             <div className="w-16 h-16 mx-auto mb-4 text-gray-600">
// //               <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
// //               </svg>
// //             </div>
// //             <h3 className="text-xl font-semibold text-gray-600 mb-2">Welcome to Chat</h3>
// //             <p className="text-gray-500 mb-4">Select a room or channel from the sidebar to start chatting</p>
// //             <div className="text-sm text-gray-400">
// //               <p>• Click on any room to view messages</p>
// //               <p>• Start a direct message with a user</p>
// //               <p>• View pinned messages across all rooms</p>
// //             </div>
// //           </div>
// //         </div>
// //       );
// //     }

// //     if (centerSection.type === 'channel' || centerSection.type === 'room') {
// //       return (
// //         <div className="w-full bg-gray-900 border-b border-gray-800 p-4 flex-shrink-0">
// //           {!isSearchOpen ? (
// //             <div className="flex items-center justify-between">
// //               <div>
// //                 <h3 className="text-xl font-semibold">#{centerSection.data?.name}</h3>
// //                 <p className="text-gray-400">{centerSection.data?.topic || 'No topic set'}</p>
// //               </div>
// //               <button
// //                 onClick={() => setIsSearchOpen(true)}
// //                 className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
// //                 aria-label="Search messages"
// //               >
// //                 <Search size={20} className="text-gray-400 hover:text-white" />
// //               </button>
// //             </div>
// //           ) : (
// //             <div className="space-y-3">
// //               <div className="flex items-center gap-2">
// //                 <Search size={20} className="text-gray-400" />
// //                 <input
// //                   type="text"
// //                   placeholder="Search messages..."
// //                   value={searchQuery}
// //                   onChange={(e) => setSearchQuery(e.target.value)}
// //                   autoFocus
// //                   className="flex-1 bg-gray-800 text-white placeholder-gray-500 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
// //                 />
// //                 <button
// //                   onClick={() => {
// //                     setIsSearchOpen(false);
// //                     setSearchQuery('');
// //                     setFromDate('');
// //                     setToDate('');
// //                   }}
// //                   className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
// //                   aria-label="Close search"
// //                 >
// //                   <X size={20} className="text-gray-400" />
// //                 </button>
// //               </div>

// //               <div className="flex items-center gap-2">
// //                 <label className="text-sm text-gray-400">From:</label>
// //                 <input
// //                   type="date"
// //                   value={fromDate}
// //                   onChange={(e) => setFromDate(e.target.value)}
// //                   className="bg-gray-800 text-white rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
// //                 />
// //                 <label className="text-sm text-gray-400">To:</label>
// //                 <input
// //                   type="date"
// //                   value={toDate}
// //                   onChange={(e) => setToDate(e.target.value)}
// //                   className="bg-gray-800 text-white rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
// //                 />
// //                 <button
// //                   onClick={handleSearch}
// //                   className="ml-auto px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition-colors text-sm"
// //                 >
// //                   Search
// //                 </button>
// //               </div>
// //             </div>
// //           )}
// //         </div>
// //       );
// //     }

// //     if (centerSection.type === 'user') {
// //       return (
// //         <div className="w-full h-full flex flex-col bg-black">
// //           {/* Header */}
// //           <div className="bg-gray-900 border-b border-gray-800 p-4 flex-shrink-0">
// //             <div className="flex items-center justify-between">
// //               <div className="flex items-center space-x-3">
// //                 <div className="relative">
// //                   {centerSection.data?.avatarETag ? (
// //                     <img
// //                       src={`${import.meta.env.VITE_ROCKETCHAT_URL}/avatar/${centerSection.data.username}?etag=${centerSection.data.avatarETag}`}
// //                       alt={centerSection.data.name}
// //                       className="w-10 h-10 rounded-full object-cover"
// //                     />
// //                   ) : (
// //                     <div className="w-10 h-10 rounded-full bg-gray-600 flex items-center justify-center">
// //                       <span className="text-gray-300 text-sm font-semibold">
// //                         {centerSection.data?.name ? centerSection.data.name.charAt(0).toUpperCase() : centerSection.data?.username?.charAt(0).toUpperCase()}
// //                       </span>
// //                     </div>
// //                   )}
// //                   <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-gray-900 ${getStatusColor(centerSection.data?.status)}`}></div>
// //                 </div>
// //                 <div>
// //                   <h3 className="text-xl font-semibold">{centerSection.data?.name || centerSection.data?.username}</h3>
// //                   <div className="flex items-center space-x-2">
// //                     <p className="text-gray-400">{getStatusText(centerSection.data?.status)}</p>
// //                     {centerSection.data?.status === 'busy' && centerSection.data?.statusText && (
// //                       <span className="text-xs text-gray-500">- {centerSection.data.statusText}</span>
// //                     )}
// //                   </div>
// //                 </div>
// //               </div>

// //               {/* Real-time status indicator */}
// //               <div className="flex items-center space-x-2">
// //                 <div className={`w-2 h-2 rounded-full ${getStatusColor(centerSection.data?.status)}`}></div>
// //                 <span className="text-xs text-gray-400">Live</span>
// //               </div>
// //             </div>
// //           </div>

// //           {/* Content Area */}
// //           <div className="flex-1 overflow-hidden flex flex-col min-h-0">
// //             {userLoading ? (
// //               <div className="flex items-center justify-center h-full">
// //                 <div className="text-center">
// //                   <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto mb-4"></div>
// //                   <p>Loading conversation...</p>
// //                 </div>
// //               </div>
// //             ) : (
// //               <div className="h-full flex flex-col min-h-0">
// //                 {userError && (
// //                   <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-3 m-4 flex-shrink-0">
// //                     <div className="flex items-center justify-between">
// //                       <div className="flex items-center space-x-2">
// //                         <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
// //                         </svg>
// //                         <span className="text-red-400 text-sm">{userError}</span>
// //                       </div>
// //                       <button
// //                         onClick={() => handleUserSelectInternal(centerSection.data)}
// //                         className="text-red-400 hover:text-red-300 text-sm underline"
// //                       >
// //                         Retry
// //                       </button>
// //                     </div>
// //                   </div>
// //                 )}

// //                 {/* Messages Scroll Area */}
// //                 <div className="flex-1 overflow-y-auto min-h-0">
// //                   {centerSection.messages.length === 0 && !userError ? (
// //                     <div className="flex items-center justify-center h-full">
// //                       <div className="text-center">
// //                         <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
// //                           <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
// //                           </svg>
// //                         </div>
// //                         <h3 className="text-lg font-semibold mb-2">No messages yet</h3>
// //                         <p className="text-gray-400">Start the conversation by sending a message below</p>
// //                       </div>
// //                     </div>
// //                   ) : (
// //                     <MessageList
// //                       messages={centerSection.messages}
// //                       currentUserId={userId}
// //                       onPinToggle={onPinToggle}
// //                     />
// //                   )}
// //                 </div>
// //               </div>
// //             )}
// //           </div>

// //           {/* Input */}
// //           {dmRoomId && (
// //             <div className="border-t border-gray-800 flex-shrink-0">
// //               <MessageInput
// //                 roomId={dmRoomId}
// //                 onNewMessage={onNewMessage}
// //               />
// //             </div>
// //           )}
// //         </div>
// //       );
// //     }

// //     return (
// //       <div className="w-full h-full flex flex-col items-center justify-center bg-black">
// //         <div className="text-center">
// //           <h3 className="text-xl font-semibold mb-2">Select a channel, room, or user to start chatting</h3>
// //           <p className="text-gray-400">Choose a channel, room, or user from the sidebar to view messages</p>
// //         </div>
// //       </div>
// //     );
// //   };

// //   export default ChatArea;





















// // import React, { useState } from 'react';
// // import { useDispatch } from 'react-redux';
// // import { Search, X } from 'lucide-react';
// // import { setCurrentRoomId, setShowPinnedView } from '../store/pinnedSlice';
// // import MessageList from './MessageList';
// // import MessageInput from './MessageInput';
// // import PinnedMessagesView from './PinnedMessagesView';
// // import { getDMMessages, createDirectMessage } from '../services/rocketchat';

// // const ChatArea = ({
// //   centerSection,
// //   setCenterSection,
// //   userLoading,
// //   setUserLoading,
// //   userError,
// //   setUserError,
// //   dmRoomId,
// //   setDmRoomId,
// //   onNewMessage,
// //   onPinToggle,
// //   onBackFromPinned,
// //   onPinnedMessageClick,
// //   roomType,
// //   userId,
// //   authToken
// // }) => {
// //   const dispatch = useDispatch();
// //   const [isSearchOpen, setIsSearchOpen] = useState(false);
// //   const [searchQuery, setSearchQuery] = useState('');
// //   const [fromDate, setFromDate] = useState('');
// //   const [toDate, setToDate] = useState('');

// //   const handleUserSelectInternal = async (user) => {
// //     setUserLoading(true);
// //     setUserError('');
// //     setCenterSection({
// //       type: 'user',
// //       data: user,
// //       messages: []
// //     });

// //     try {
// //       const result = await createDirectMessage(user.username, authToken, userId);
// //       if (result.success) {
// //         setDmRoomId(result.room._id);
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
// //     } catch (err) {
// //       setUserError('Failed to start conversation');
// //     } finally {
// //       setUserLoading(false);
// //     }
// //   };

// //   const handlePinnedClickInternal = () => {
// //     if (centerSection.data && centerSection.data._id) {
// //       dispatch(setCurrentRoomId(centerSection.data._id));
// //     }
// //     dispatch(setShowPinnedView(true));
// //     setCenterSection({
// //       type: 'pinned',
// //       data: centerSection.data,
// //       messages: []
// //     });
// //   };

// //   const handleBackFromPinnedInternal = () => {
// //     dispatch(setShowPinnedView(false));
// //     setCenterSection({
// //       type: 'none',
// //       data: null,
// //       messages: []
// //     });
// //   };

// //   const handleSearch = (e) => {
// //     e.preventDefault();
// //     console.log('Search:', { query: searchQuery, fromDate, toDate });
// //     // Add your search logic here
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

// //   if (centerSection.type === 'pinned') {
// //     return (
// //       <div className="w-full h-full flex flex-col bg-black">
// //         <PinnedMessagesView onBack={handleBackFromPinnedInternal} onRoomSelect={onPinnedMessageClick} />
// //       </div>
// //     );
// //   }

// //   if (centerSection.type === 'none') {
// //     return (
// //       <div className="w-full h-full flex flex-col items-center justify-center text-gray-400 p-8 bg-black">
// //         <div className="text-center">
// //           <div className="w-16 h-16 mx-auto mb-4 text-gray-600">
// //             <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
// //             </svg>
// //           </div>
// //           <h3 className="text-xl font-semibold text-gray-600 mb-2">Welcome to Chat</h3>
// //           <p className="text-gray-500 mb-4">Select a room or channel from the sidebar to start chatting</p>
// //           <div className="text-sm text-gray-400">
// //             <p>• Click on any room to view messages</p>
// //             <p>• Start a direct message with a user</p>
// //             <p>• View pinned messages across all rooms</p>
// //           </div>
// //         </div>
// //       </div>
// //     );
// //   }

// //   if (centerSection.type === 'channel' || centerSection.type === 'room') {
// //     return (
// //       <div className="w-full h-full flex flex-col bg-black">
// //         {/* Header */}
// //         <div className="w-full bg-gray-900 border-b border-gray-800 p-4 flex-shrink-0">
// //           {!isSearchOpen ? (
// //             <div className="flex items-center justify-between">
// //               <div>
// //                 <h3 className="text-xl font-semibold">#{centerSection.data?.name}</h3>
// //                 <p className="text-gray-400">{centerSection.data?.topic || 'No topic set'}</p>
// //               </div>
// //               <button
// //                 onClick={() => setIsSearchOpen(true)}
// //                 className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
// //                 aria-label="Search messages"
// //               >
// //                 <Search size={20} className="text-gray-400 hover:text-white" />
// //               </button>
// //             </div>
// //           ) : (
// //             <div className="space-y-3">
// //               <div className="flex items-center gap-2">
// //                 <Search size={20} className="text-gray-400" />
// //                 <input
// //                   type="text"
// //                   placeholder="Search messages..."
// //                   value={searchQuery}
// //                   onChange={(e) => setSearchQuery(e.target.value)}
// //                   autoFocus
// //                   className="flex-1 bg-gray-800 text-white placeholder-gray-500 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
// //                 />
// //                 <button
// //                   onClick={() => {
// //                     setIsSearchOpen(false);
// //                     setSearchQuery('');
// //                     setFromDate('');
// //                     setToDate('');
// //                   }}
// //                   className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
// //                   aria-label="Close search"
// //                 >
// //                   <X size={20} className="text-gray-400" />
// //                 </button>
// //               </div>

// //               <div className="flex items-center gap-2">
// //                 <label className="text-sm text-gray-400">From:</label>
// //                 <input
// //                   type="date"
// //                   value={fromDate}
// //                   onChange={(e) => setFromDate(e.target.value)}
// //                   className="bg-gray-800 text-white rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
// //                 />
// //                 <label className="text-sm text-gray-400">To:</label>
// //                 <input
// //                   type="date"
// //                   value={toDate}
// //                   onChange={(e) => setToDate(e.target.value)}
// //                   className="bg-gray-800 text-white rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
// //                 />
// //                 <button
// //                   onClick={handleSearch}
// //                   className="ml-auto px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition-colors text-sm"
// //                 >
// //                   Search
// //                 </button>
// //               </div>
// //             </div>
// //           )}
// //         </div>

// //         {/* Messages Container */}
// //         <div className="flex-1 overflow-y-auto min-h-0">
// //           <MessageList
// //             messages={centerSection.messages}
// //             currentUserId={userId}
// //             onPinToggle={onPinToggle}
// //             roomType={centerSection.type}
// //           />
// //         </div>

// //         {/* Input */}
// //         <div className="border-t border-gray-800 flex-shrink-0">
// //           <MessageInput
// //             roomId={centerSection.data?._id}
// //             onNewMessage={onNewMessage}
// //           />
// //         </div>
// //       </div>
// //     );
// //   }

// //   if (centerSection.type === 'user') {
// //     return (
// //       <div className="w-full h-full flex flex-col bg-black">
// //         {/* Header */}
// //         <div className="bg-gray-900 border-b border-gray-800 p-4 flex-shrink-0">
// //           <div className="flex items-center justify-between">
// //             <div className="flex items-center space-x-3">
// //               <div className="relative">
// //                 {centerSection.data?.avatarETag ? (
// //                   <img
// //                     src={`${import.meta.env.VITE_ROCKETCHAT_URL}/avatar/${centerSection.data.username}?etag=${centerSection.data.avatarETag}`}
// //                     alt={centerSection.data.name}
// //                     className="w-10 h-10 rounded-full object-cover"
// //                   />
// //                 ) : (
// //                   <div className="w-10 h-10 rounded-full bg-gray-600 flex items-center justify-center">
// //                     <span className="text-gray-300 text-sm font-semibold">
// //                       {centerSection.data?.name ? centerSection.data.name.charAt(0).toUpperCase() : centerSection.data?.username?.charAt(0).toUpperCase()}
// //                     </span>
// //                   </div>
// //                 )}
// //                 <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-gray-900 ${getStatusColor(centerSection.data?.status)}`}></div>
// //               </div>
// //               <div>
// //                 <h3 className="text-xl font-semibold">{centerSection.data?.name || centerSection.data?.username}</h3>
// //                 <div className="flex items-center space-x-2">
// //                   <p className="text-gray-400">{getStatusText(centerSection.data?.status)}</p>
// //                   {centerSection.data?.status === 'busy' && centerSection.data?.statusText && (
// //                     <span className="text-xs text-gray-500">- {centerSection.data.statusText}</span>
// //                   )}
// //                 </div>
// //               </div>
// //             </div>

// //             <div className="flex items-center space-x-2">
// //               <div className={`w-2 h-2 rounded-full ${getStatusColor(centerSection.data?.status)}`}></div>
// //               <span className="text-xs text-gray-400">Live</span>
// //             </div>
// //           </div>
// //         </div>

// //         {/* Content Area */}
// //         <div className="flex-1 overflow-hidden flex flex-col min-h-0">
// //           {userLoading ? (
// //             <div className="flex items-center justify-center h-full">
// //               <div className="text-center">
// //                 <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto mb-4"></div>
// //                 <p>Loading conversation...</p>
// //               </div>
// //             </div>
// //           ) : (
// //             <div className="h-full flex flex-col min-h-0">
// //               {userError && (
// //                 <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-3 m-4 flex-shrink-0">
// //                   <div className="flex items-center justify-between">
// //                     <div className="flex items-center space-x-2">
// //                       <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
// //                       </svg>
// //                       <span className="text-red-400 text-sm">{userError}</span>
// //                     </div>
// //                     <button
// //                       onClick={() => handleUserSelectInternal(centerSection.data)}
// //                       className="text-red-400 hover:text-red-300 text-sm underline"
// //                     >
// //                       Retry
// //                     </button>
// //                   </div>
// //                 </div>
// //               )}

// //               {/* Messages Scroll Area */}
// //               <div className="flex-1 overflow-y-auto min-h-0">
// //                 {centerSection.messages.length === 0 && !userError ? (
// //                   <div className="flex items-center justify-center h-full">
// //                     <div className="text-center">
// //                       <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
// //                         <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
// //                         </svg>
// //                       </div>
// //                       <h3 className="text-lg font-semibold mb-2">No messages yet</h3>
// //                       <p className="text-gray-400">Start the conversation by sending a message below</p>
// //                     </div>
// //                   </div>
// //                 ) : (
// //                   <MessageList
// //                     messages={centerSection.messages}
// //                     currentUserId={userId}
// //                     onPinToggle={onPinToggle}
// //                   />
// //                 )}
// //               </div>
// //             </div>
// //           )}
// //         </div>

// //         {/* Input */}
// //         {dmRoomId && (
// //           <div className="border-t border-gray-800 flex-shrink-0">
// //             <MessageInput
// //               roomId={dmRoomId}
// //               onNewMessage={onNewMessage}
// //             />
// //           </div>
// //         )}
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="w-full h-full flex flex-col items-center justify-center bg-black">
// //       <div className="text-center">
// //         <h3 className="text-xl font-semibold mb-2">Select a channel, room, or user to start chatting</h3>
// //         <p className="text-gray-400">Choose a channel, room, or user from the sidebar to view messages</p>
// //       </div>
// //     </div>
// //   );
// // };

// // export default ChatArea;













// import React, { useState } from 'react';
// import { useDispatch } from 'react-redux';
// import { Search, X, AlertCircle, Loader2 } from 'lucide-react';
// import { setCurrentRoomId, setShowPinnedView } from '../store/pinnedSlice';
// import MessageList from './MessageList';
// import MessageInput from './MessageInput';
// import PinnedMessagesView from './PinnedMessagesView';
// import { getDMMessages, createDirectMessage } from '../services/rocketchat';

// const ChatArea = ({
//   centerSection,
//   setCenterSection,
//   userLoading,
//   setUserLoading,
//   userError,
//   setUserError,
//   dmRoomId,
//   setDmRoomId,
//   onNewMessage,
//   onPinToggle,
//   onBackFromPinned,
//   onPinnedMessageClick,
//   roomType,
//   userId,
//   authToken
// }) => {
//   const dispatch = useDispatch();
//   const [isSearchOpen, setIsSearchOpen] = useState(false);
//   const [searchQuery, setSearchQuery] = useState('');
//   const [fromDate, setFromDate] = useState('');
//   const [toDate, setToDate] = useState('');
//   const [searchResults, setSearchResults] = useState([]);
//   const [isSearching, setIsSearching] = useState(false);
//   const [searchError, setSearchError] = useState('');
//   const [isShowingSearchResults, setIsShowingSearchResults] = useState(false);

//   // Search messages function
//   const searchMessages = async (roomId, query, startDate, endDate) => {
//     const baseUrl = import.meta.env.VITE_ROCKETCHAT_URL;
//     const headers = {
//       'X-Auth-Token': authToken,
//       'X-User-Id': userId,
//       'Content-Type': 'application/json'
//     };

//     try {
//       // Build query parameters for date filtering
//       const params = new URLSearchParams({
//         roomId,
//         count: '100'
//       });

//       if (startDate) {
//         const startISO = new Date(startDate + 'T00:00:00.000Z').toISOString();
//         params.append('oldest', startISO);
//       }

//       if (endDate) {
//         const endISO = new Date(endDate + 'T23:59:59.999Z').toISOString();
//         params.append('latest', endISO);
//       }

//       // First try channels.history for date filtering
//       let endpoint = `${baseUrl}/api/v1/channels.history?${params}`;
//       let response = await fetch(endpoint, { headers });
//       let data = await response.json();

//       // If channels.history fails, try groups.history (for private channels)
//       if (!data.success || response.status === 403) {
//         endpoint = `${baseUrl}/api/v1/groups.history?${params}`;
//         response = await fetch(endpoint, { headers });
//         data = await response.json();
//       }

//       if (!data.success) {
//         throw new Error(data.error || 'Failed to fetch messages');
//       }

//       let messages = data.messages || [];

//       // Filter by search query if provided
//       if (query.trim()) {
//         const searchLower = query.toLowerCase();
//         messages = messages.filter(msg => 
//           msg.msg && msg.msg.toLowerCase().includes(searchLower)
//         );
//       }

//       // Sort by timestamp (newest first)
//       return messages.sort((a, b) => 
//         new Date(b.ts).getTime() - new Date(a.ts).getTime()
//       );

//     } catch (error) {
//       console.error('Search error:', error);
//       throw error;
//     }
//   };

//   const handleUserSelectInternal = async (user) => {
//     setUserLoading(true);
//     setUserError('');
//     setCenterSection({
//       type: 'user',
//       data: user,
//       messages: []
//     });

//     try {
//       const result = await createDirectMessage(user.username, authToken, userId);
//       if (result.success) {
//         setDmRoomId(result.room._id);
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

//   const handlePinnedClickInternal = () => {
//     if (centerSection.data && centerSection.data._id) {
//       dispatch(setCurrentRoomId(centerSection.data._id));
//     }
//     dispatch(setShowPinnedView(true));
//     setCenterSection({
//       type: 'pinned',
//       data: centerSection.data,
//       messages: []
//     });
//   };

//   const handleBackFromPinnedInternal = () => {
//     dispatch(setShowPinnedView(false));
//     setCenterSection({
//       type: 'none',
//       data: null,
//       messages: []
//     });
//   };

//   const handleSearch = async (e) => {
//     e.preventDefault();

//     if (!centerSection.data?._id) {
//       setSearchError('No room selected');
//       return;
//     }

//     if (!searchQuery.trim() && !fromDate && !toDate) {
//       setSearchError('Please enter a search query or select date range');
//       return;
//     }

//     setIsSearching(true);
//     setSearchError('');

//     try {
//       const results = await searchMessages(
//         centerSection.data._id,
//         searchQuery,
//         fromDate,
//         toDate
//       );

//       setSearchResults(results);
//       setIsShowingSearchResults(true);

//       // Update the center section to show search results
//       setCenterSection(prev => ({
//         ...prev,
//         messages: results
//       }));

//     } catch (error) {
//       setSearchError(error.message || 'Search failed');
//     } finally {
//       setIsSearching(false);
//     }
//   };

//   const clearSearch = () => {
//     setIsSearchOpen(false);
//     setSearchQuery('');
//     setFromDate('');
//     setToDate('');
//     setSearchResults([]);
//     setSearchError('');
//     setIsShowingSearchResults(false);

//     // Restore original messages if this is a channel/room
//     if (centerSection.type === 'channel' || centerSection.type === 'room') {
//       // You might want to reload the original messages here
//       // For now, we'll just clear the search results
//       // setCenterSection(prev => ({ ...prev, messages: originalMessages }));
//     }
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

//   if (centerSection.type === 'pinned') {
//     return (
//       <div className="w-full h-full flex flex-col bg-black">
//         <PinnedMessagesView onBack={handleBackFromPinnedInternal} onRoomSelect={onPinnedMessageClick} />
//       </div>
//     );
//   }

//   if (centerSection.type === 'none') {
//     return (
//       <div className="w-full h-full flex flex-col items-center justify-center text-gray-400 p-8 bg-black">
//         <div className="text-center">
//           <div className="w-16 h-16 mx-auto mb-4 text-gray-600">
//             <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
//             </svg>
//           </div>
//           <h3 className="text-xl font-semibold text-gray-600 mb-2">Welcome to Chat</h3>
//           <p className="text-gray-500 mb-4">Select a room or channel from the sidebar to start chatting</p>
//           <div className="text-sm text-gray-400">
//             <p>• Click on any room to view messages</p>
//             <p>• Start a direct message with a user</p>
//             <p>• View pinned messages across all rooms</p>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   if (centerSection.type === 'channel' || centerSection.type === 'room') {
//     return (
//       <div className="w-full h-full flex flex-col bg-black">
//         {/* Header */}
//         <div className="w-full bg-gray-900 border-b border-gray-800 p-4 flex-shrink-0">
//           {!isSearchOpen ? (
//             <div className="flex items-center justify-between">
//               <div>
//                 <div className="flex items-center gap-2">
//                   <h3 className="text-xl font-semibold">#{centerSection.data?.name}</h3>
//                   {isShowingSearchResults && (
//                     <span className="text-sm bg-blue-600 text-white px-2 py-1 rounded">
//                       Search Results ({searchResults.length})
//                     </span>
//                   )}
//                 </div>
//                 <p className="text-gray-400">{centerSection.data?.topic || 'No topic set'}</p>
//               </div>
//               <div className="flex items-center gap-2">
//                 {isShowingSearchResults && (
//                   <button
//                     onClick={clearSearch}
//                     className="px-3 py-1 bg-gray-700 hover:bg-gray-600 text-white rounded text-sm transition-colors"
//                   >
//                     Clear Search
//                   </button>
//                 )}
//                 <button
//                   onClick={() => setIsSearchOpen(true)}
//                   className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
//                   aria-label="Search messages"
//                 >
//                   <Search size={20} className="text-gray-400 hover:text-white" />
//                 </button>
//               </div>
//             </div>
//           ) : (
//             <div className="space-y-3">
//               <div className="flex items-center gap-2">
//                 <Search size={20} className="text-gray-400" />
//                 <input
//                   type="text"
//                   placeholder="Search messages..."
//                   value={searchQuery}
//                   onChange={(e) => setSearchQuery(e.target.value)}
//                   onKeyPress={(e) => e.key === 'Enter' && handleSearch(e)}
//                   autoFocus
//                   className="flex-1 bg-gray-800 text-white placeholder-gray-500 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//                 <button
//                   onClick={clearSearch}
//                   className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
//                   aria-label="Close search"
//                 >
//                   <X size={20} className="text-gray-400" />
//                 </button>
//               </div>

//               <div className="flex items-center gap-2">
//                 <label className="text-sm text-gray-400">From:</label>
//                 <input
//                   type="date"
//                   value={fromDate}
//                   onChange={(e) => setFromDate(e.target.value)}
//                   className="bg-gray-800 text-white rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//                 <label className="text-sm text-gray-400">To:</label>
//                 <input
//                   type="date"
//                   value={toDate}
//                   onChange={(e) => setToDate(e.target.value)}
//                   className="bg-gray-800 text-white rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//                 <button
//                   onClick={handleSearch}
//                   disabled={isSearching}
//                   className="ml-auto px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white rounded transition-colors text-sm flex items-center gap-2"
//                 >
//                   {isSearching ? (
//                     <>
//                       <Loader2 size={16} className="animate-spin" />
//                       Searching...
//                     </>
//                   ) : (
//                     'Search'
//                   )}
//                 </button>
//               </div>

//               {searchError && (
//                 <div className="flex items-center gap-2 text-red-400 text-sm">
//                   <AlertCircle size={16} />
//                   {searchError}
//                 </div>
//               )}
//             </div>
//           )}
//         </div>

//         {/* Messages Container */}
//         <div className="flex-1 overflow-y-auto min-h-0">
//           {isSearching ? (
//             <div className="flex items-center justify-center h-full">
//               <div className="text-center">
//                 <Loader2 size={32} className="animate-spin text-blue-500 mx-auto mb-4" />
//                 <p className="text-gray-400">Searching messages...</p>
//               </div>
//             </div>
//           ) : (
//             <MessageList
//               messages={centerSection.messages}
//               currentUserId={userId}
//               onPinToggle={onPinToggle}
//               roomType={centerSection.type}
//             />
//           )}
//         </div>

//         {/* Input */}
//         {!isShowingSearchResults && (
//           <div className="border-t border-gray-800 flex-shrink-0">
//             <MessageInput
//               roomId={centerSection.data?._id}
//               onNewMessage={onNewMessage}
//             />
//           </div>
//         )}
//       </div>
//     );
//   }

//   if (centerSection.type === 'user') {
//     return (
//       <div className="w-full h-full flex flex-col bg-black">
//         {/* Header */}
//         <div className="bg-gray-900 border-b border-gray-800 p-4 flex-shrink-0">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center space-x-3">
//               <div className="relative">
//                 {centerSection.data?.avatarETag ? (
//                   <img
//                     src={`${import.meta.env.VITE_ROCKETCHAT_URL}/avatar/${centerSection.data.username}?etag=${centerSection.data.avatarETag}`}
//                     alt={centerSection.data.name}
//                     className="w-10 h-10 rounded-full object-cover"
//                   />
//                 ) : (
//                   <div className="w-10 h-10 rounded-full bg-gray-600 flex items-center justify-center">
//                     <span className="text-gray-300 text-sm font-semibold">
//                       {centerSection.data?.name ? centerSection.data.name.charAt(0).toUpperCase() : centerSection.data?.username?.charAt(0).toUpperCase()}
//                     </span>
//                   </div>
//                 )}
//                 <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-gray-900 ${getStatusColor(centerSection.data?.status)}`}></div>
//               </div>
//               <div>
//                 <h3 className="text-xl font-semibold">{centerSection.data?.name || centerSection.data?.username}</h3>
//                 <div className="flex items-center space-x-2">
//                   <p className="text-gray-400">{getStatusText(centerSection.data?.status)}</p>
//                   {centerSection.data?.status === 'busy' && centerSection.data?.statusText && (
//                     <span className="text-xs text-gray-500">- {centerSection.data.statusText}</span>
//                   )}
//                 </div>
//               </div>
//             </div>

//             <div className="flex items-center space-x-2">
//               <div className={`w-2 h-2 rounded-full ${getStatusColor(centerSection.data?.status)}`}></div>
//               <span className="text-xs text-gray-400">Live</span>
//             </div>
//           </div>
//         </div>

//         {/* Content Area */}
//         <div className="flex-1 overflow-hidden flex flex-col min-h-0">
//           {userLoading ? (
//             <div className="flex items-center justify-center h-full">
//               <div className="text-center">
//                 <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto mb-4"></div>
//                 <p>Loading conversation...</p>
//               </div>
//             </div>
//           ) : (
//             <div className="h-full flex flex-col min-h-0">
//               {userError && (
//                 <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-3 m-4 flex-shrink-0">
//                   <div className="flex items-center justify-between">
//                     <div className="flex items-center space-x-2">
//                       <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
//                       </svg>
//                       <span className="text-red-400 text-sm">{userError}</span>
//                     </div>
//                     <button
//                       onClick={() => handleUserSelectInternal(centerSection.data)}
//                       className="text-red-400 hover:text-red-300 text-sm underline"
//                     >
//                       Retry
//                     </button>
//                   </div>
//                 </div>
//               )}

//               {/* Messages Scroll Area */}
//               <div className="flex-1 overflow-y-auto min-h-0">
//                 {centerSection.messages.length === 0 && !userError ? (
//                   <div className="flex items-center justify-center h-full">
//                     <div className="text-center">
//                       <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
//                         <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
//                         </svg>
//                       </div>
//                       <h3 className="text-lg font-semibold mb-2">No messages yet</h3>
//                       <p className="text-gray-400">Start the conversation by sending a message below</p>
//                     </div>
//                   </div>
//                 ) : (
//                   <MessageList
//                     messages={centerSection.messages}
//                     currentUserId={userId}
//                     onPinToggle={onPinToggle}
//                   />
//                 )}
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Input */}
//         {dmRoomId && (
//           <div className="border-t border-gray-800 flex-shrink-0">
//             <MessageInput
//               roomId={dmRoomId}
//               onNewMessage={onNewMessage}
//             />
//           </div>
//         )}
//       </div>
//     );
//   }

//   return (
//     <div className="w-full h-full flex flex-col items-center justify-center bg-black">
//       <div className="text-center">
//         <h3 className="text-xl font-semibold mb-2">Select a channel, room, or user to start chatting</h3>
//         <p className="text-gray-400">Choose a channel, room, or user from the sidebar to view messages</p>
//       </div>
//     </div>
//   );
// };

// export default ChatArea;
























import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Search, X, AlertCircle, Loader2, Regex } from 'lucide-react';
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
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState('');
  const [isShowingSearchResults, setIsShowingSearchResults] = useState(false);
  const [useRegex, setUseRegex] = useState(false);

  // Enhanced search function with regex support
  const searchMessages = async (roomId, query, startDate, endDate, isRegexSearch = false) => {
    const baseUrl = import.meta.env.VITE_ROCKETCHAT_URL;
    const headers = {
      'X-Auth-Token': authToken,
      'X-User-Id': userId,
      'Content-Type': 'application/json'
    };

    try {
      // Build query parameters for date filtering
      const params = new URLSearchParams({
        roomId,
        count: '500' // Increased for better regex filtering
      });

      if (startDate) {
        const startISO = new Date(startDate + 'T00:00:00.000Z').toISOString();
        params.append('oldest', startISO);
      }

      if (endDate) {
        const endISO = new Date(endDate + 'T23:59:59.999Z').toISOString();
        params.append('latest', endISO);
      }

      // Try channels.history first
      let endpoint = `${baseUrl}/api/v1/channels.history?${params}`;
      let response = await fetch(endpoint, { headers });
      let data = await response.json();

      // If channels.history fails, try groups.history
      if (!data.success || response.status === 403) {
        endpoint = `${baseUrl}/api/v1/groups.history?${params}`;
        response = await fetch(endpoint, { headers });
        data = await response.json();
      }

      if (!data.success) {
        throw new Error(data.error || 'Failed to fetch messages');
      }

      let messages = data.messages || [];

      // Apply search filtering
      if (query.trim()) {
        if (isRegexSearch) {
          messages = applyRegexSearch(messages, query);
        } else {
          const searchLower = query.toLowerCase();
          messages = messages.filter(msg =>
            msg.msg && msg.msg.toLowerCase().includes(searchLower)
          );
        }
      }

      // Sort by timestamp (newest first)
      return messages.sort((a, b) =>
        new Date(b.ts).getTime() - new Date(a.ts).getTime()
      );

    } catch (error) {
      console.error('Search error:', error);
      throw error;
    }
  };

  // Regex search implementation
  const applyRegexSearch = (messages, regexPattern) => {
    try {
      let regex;

      // Check if pattern is wrapped in forward slashes (Rocket.Chat format)
      const regexMatch = regexPattern.match(/^\/(.+)\/([gimsuxy]*)$/);

      if (regexMatch) {
        // Extract pattern and flags from /pattern/flags format
        const [, pattern, flags] = regexMatch;
        regex = new RegExp(pattern, flags);
      } else {
        // Treat as plain regex pattern with case-insensitive flag
        regex = new RegExp(regexPattern, 'i');
      }

      return messages.filter(msg => {
        if (!msg.msg) return false;
        return regex.test(msg.msg);
      });

    } catch (error) {
      console.error('Invalid regex pattern:', error);
      throw new Error('Invalid regular expression pattern');
    }
  };

  

  // Rest of your existing functions remain the same...
  // const handleUserSelectInternal = async (user) => {
  //   // ... existing code
  // };
  const handleUserSelectInternal = async (user) => {
    setUserLoading(true);
    setUserError('');
    setCenterSection({
      type: 'user',
      data: user,
      messages: []
    });

    try {
      const result = await createDirectMessage(user.username, authToken, userId);
      if (result.success) {
        setDmRoomId(result.room._id);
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
  // const handlePinnedClickInternal = () => {
  //   // ... existing code  
  // };

  // const handleBackFromPinnedInternal = () => {
  //   // ... existing code
  // };

  
  const handlePinnedClickInternal = () => {
    if (centerSection.data && centerSection.data._id) {
      dispatch(setCurrentRoomId(centerSection.data._id));
    }
    dispatch(setShowPinnedView(true));
    setCenterSection({
      type: 'pinned',
      data: centerSection.data,
      messages: []
    });
  };

  const handleBackFromPinnedInternal = () => {
    dispatch(setShowPinnedView(false));
    setCenterSection({
      type: 'none',
      data: null,
      messages: []
    });
  };

  const handleSearch = async (e) => {
    e.preventDefault();

    if (!centerSection.data?._id) {
      setSearchError('No room selected');
      return;
    }

    if (!searchQuery.trim() && !fromDate && !toDate) {
      setSearchError('Please enter a search query or select date range');
      return;
    }

    setIsSearching(true);
    setSearchError('');

    try {
      const results = await searchMessages(
        centerSection.data._id,
        searchQuery,
        fromDate,
        toDate,
        useRegex
      );

      setSearchResults(results);
      setIsShowingSearchResults(true);

      // Update the center section to show search results
      setCenterSection(prev => ({
        ...prev,
        messages: results
      }));

    } catch (error) {
      setSearchError(error.message || 'Search failed');
    } finally {
      setIsSearching(false);
    }
  };

  const clearSearch = () => {
    setIsSearchOpen(false);
    setSearchQuery('');
    setFromDate('');
    setToDate('');
    setSearchResults([]);
    setSearchError('');
    setIsShowingSearchResults(false);
    setUseRegex(false);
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

  // Handle pinned messages view
  if (centerSection.type === 'pinned') {
    return (
      <div className="w-full h-full flex flex-col bg-black">
        <PinnedMessagesView onBack={handleBackFromPinnedInternal} onRoomSelect={onPinnedMessageClick} />
      </div>
    );
  }

  // Updated search UI with regex toggle
  if (centerSection.type === 'channel' || centerSection.type === 'room') {
    return (
      <div className="w-full h-full flex flex-col bg-black">
        {/* Header */}
        <div className="w-full bg-gray-900 border-b border-gray-800 p-4 flex-shrink-0">
          {!isSearchOpen ? (
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-semibold">#{centerSection.data?.name}</h3>
                  {isShowingSearchResults && (
                    <span className="text-sm bg-blue-600 text-white px-2 py-1 rounded">
                      {useRegex ? 'Regex ' : ''}Search Results ({searchResults.length})
                    </span>
                  )}
                </div>
                <p className="text-gray-400">{centerSection.data?.topic || 'No topic set'}</p>
              </div>
              <div className="flex items-center gap-2">
                {isShowingSearchResults && (
                  <button
                    onClick={clearSearch}
                    className="px-3 py-1 bg-gray-700 hover:bg-gray-600 text-white rounded text-sm transition-colors"
                  >
                    Clear Search
                  </button>
                )}
                <button
                  onClick={() => setIsSearchOpen(true)}
                  className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
                  aria-label="Search messages"
                >
                  <Search size={20} className="text-gray-400 hover:text-white" />
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Search size={20} className="text-gray-400" />
                <input
                  type="text"
                  placeholder={useRegex ? "Enter regex pattern (e.g., /pattern/flags)" : "Search messages..."}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch(e)}
                  autoFocus
                  className="flex-1 bg-gray-800 text-white placeholder-gray-500 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                {/* Regex Toggle */}
                <button
                  onClick={() => setUseRegex(!useRegex)}
                  className={`p-2 rounded-lg transition-colors ${useRegex
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
                    }`}
                  title={useRegex ? 'Disable Regex Search' : 'Enable Regex Search'}
                >
                  <Regex size={20} />
                </button>

                <button
                  onClick={clearSearch}
                  className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
                  aria-label="Close search"
                >
                  <X size={20} className="text-gray-400" />
                </button>
              </div>

              <div className="flex items-center gap-2">
                <label className="text-sm text-gray-400">From:</label>
                <input
                  type="date"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  className="bg-gray-800 text-white rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <label className="text-sm text-gray-400">To:</label>
                <input
                  type="date"
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                  className="bg-gray-800 text-white rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  onClick={handleSearch}
                  disabled={isSearching}
                  className="ml-auto px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white rounded transition-colors text-sm flex items-center gap-2"
                >
                  {isSearching ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Searching...
                    </>
                  ) : (
                    'Search'
                  )}
                </button>
              </div>

              {/* Regex Examples */}
              {useRegex && (
                <div className="text-xs text-gray-400 bg-gray-800 p-2 rounded">
                  <div className="font-semibold mb-1">Regex Examples:</div>
                  <div>• <code>/hello/i</code> - Case-insensitive "hello"</div>
                  <div>• <code>/\d{4}-\d{2}-\d{2}/</code> - Date format YYYY-MM-DD</div>
                  <div>• <code>/project.*meeting/</code> - "project" followed by "meeting"</div>
                  <div>• <code>/^@\w+/</code> - Messages starting with @username</div>
                </div>
              )}

              {searchError && (
                <div className="flex items-center gap-2 text-red-400 text-sm">
                  <AlertCircle size={16} />
                  {searchError}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Messages Container */}
         <div className="flex-1 overflow-y-auto min-h-0">
            {isSearching ? (
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <Loader2 size={32} className="animate-spin text-blue-500 mx-auto mb-4" />
                  <p className="text-gray-400">Searching messages...</p>
                </div>
              </div>
            ) : (
              <MessageList
                messages={centerSection.messages}
                currentUserId={userId}
                onPinToggle={onPinToggle}
                roomType={centerSection.type}
              />
            )}
          </div>

          {/* Input */}
          {!isShowingSearchResults && (
            <div className="border-t border-gray-800 flex-shrink-0">
              <MessageInput
                roomId={centerSection.data?._id}
                onNewMessage={onNewMessage}
              />
            </div>
          )}
        </div>
      );
    }

    if (centerSection.type === 'user') {
      return (
        <div className="w-full h-full flex flex-col bg-black">
          {/* Header */}
          <div className="bg-gray-900 border-b border-gray-800 p-4 flex-shrink-0">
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

              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${getStatusColor(centerSection.data?.status)}`}></div>
                <span className="text-xs text-gray-400">Live</span>
              </div>
            </div>
          </div>

          {/* Content Area */}
          <div className="flex-1 overflow-hidden flex flex-col min-h-0">
            {userLoading ? (
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto mb-4"></div>
                  <p>Loading conversation...</p>
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col min-h-0">
                {userError && (
                  <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-3 m-4 flex-shrink-0">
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

                {/* Messages Scroll Area */}
                <div className="flex-1 overflow-y-auto min-h-0">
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

          {/* Input */}
          {/* {dmRoomId || searchResults&& ( */}
            <div className="border-t border-gray-800 flex-shrink-0">
              <MessageInput
                roomId={dmRoomId}
                onNewMessage={onNewMessage}
              />
            </div>
          {/* // //)}// */}
        </div>
      );
    }

    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-black">
        <div className="text-center">
          <h3 className="text-xl font-semibold mb-2">Select a channel, room, or user to start chatting</h3>
          <p className="text-gray-400">Choose a channel, room, or user from the sidebar to view messages</p>
        </div>
      </div>
    );

};

export default ChatArea;
