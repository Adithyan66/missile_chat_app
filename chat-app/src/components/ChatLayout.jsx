// import React, { useState, useEffect } from 'react';
// import { useSelector, useDispatch } from 'react-redux';
// import { selectAuthToken, selectUserId, selectUser, logoutThunk } from '../store/authSlice';
// import { selectShowPinnedView, setShowPinnedView, setCurrentRoomId, setPinnedCount } from '../store/pinnedSlice';
// import { getRooms, getMessages } from '../services/rocketchat';
// import { getPinnedMessagesCount } from '../services/pinnedMessages';
// import RoomList from './RoomList';
// import MessageList from './MessageList';
// import MessageInput from './MessageInput';
// import PinnedMessagesView from './PinnedMessagesView';
// import ErrorNotification from './ErrorNotification';

// const UserChat = () => {
//   const dispatch = useDispatch();
//   const authToken = useSelector(selectAuthToken);
//   const userId = useSelector(selectUserId);
//   const user = useSelector(selectUser);
//   const showPinnedView = useSelector(selectShowPinnedView);
//   const [rooms, setRooms] = useState([]);
//   const [currentRoom, setCurrentRoom] = useState(null);
//   const [messages, setMessages] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');

//   // Load rooms on mount
//   useEffect(() => {
//     const loadRooms = async () => {
//       if (!authToken || !userId) return;
      
//       try {
//         const result = await getRooms(authToken, userId);
//         if (result.success) {
//           setRooms(result.rooms);
//           // Select the first room by default
//           if (result.rooms.length > 0) {
//             const firstRoom = result.rooms[0];
//             setCurrentRoom(firstRoom);
//             dispatch(setCurrentRoomId(firstRoom._id));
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
//   }, [authToken, userId]);

//   // Load messages when room changes
//   useEffect(() => {
//     const loadMessages = async () => {
//       if (!currentRoom || !authToken || !userId) return;
      
//       try {
//         const result = await getMessages(currentRoom._id, authToken, userId);
//         if (result.success) {
//           setMessages(result.messages.reverse()); // Reverse to show oldest first
//         } else {
//           setError(result.error);
//         }
//       } catch (err) {
//         setError('Failed to load messages');
//       }
//     };

//     loadMessages();
//   }, [currentRoom, authToken, userId]);

//   // Load pinned messages count when room changes
//   useEffect(() => {
//     const loadPinnedCount = async () => {
//       if (!currentRoom || !authToken || !userId) return;
      
//       try {
//         const result = await getPinnedMessagesCount(currentRoom._id, authToken, userId);
//         if (result.success) {
//           dispatch(setPinnedCount({ roomId: currentRoom._id, count: result.count }));
//         }
//       } catch (err) {
//         console.error('Failed to load pinned count:', err);
//       }
//     };

//     loadPinnedCount();
//   }, [currentRoom, authToken, userId, dispatch]);

//   // Poll for new messages every 3 seconds
//   useEffect(() => {
//     if (!currentRoom || !authToken || !userId) return;

//     const pollMessages = async () => {
//       try {
//         const result = await getMessages(currentRoom._id, authToken, userId);
//         if (result.success) {
//           const newMessages = result.messages.reverse();
//           setMessages(prevMessages => {
//             // Only update if we have new messages
//             if (newMessages.length !== prevMessages.length) {
//               return newMessages;
//             }
//             return prevMessages;
//           });
//         }
//       } catch (err) {
//         console.error('Error polling messages:', err);
//       }
//     };

//     const interval = setInterval(pollMessages, 3000);
//     return () => clearInterval(interval);
//   }, [currentRoom, authToken, userId]);

//   const handleRoomSelect = (room) => {
//     setCurrentRoom(room);
//     setMessages([]);
//     dispatch(setCurrentRoomId(room._id));
//   };

//   const handleNewMessage = (message) => {
//     setMessages(prevMessages => [...prevMessages, message]);
//   };

//   const handlePinnedClick = () => {
//     console.log('handlePinnedClick called, dispatching setShowPinnedView(true)');
//     console.log('Current room:', currentRoom);
    
//     // Ensure we have a current room to show pinned messages for
//     if (currentRoom && currentRoom._id) {
//       console.log('Setting current room ID for pinned messages:', currentRoom._id);
//       dispatch(setCurrentRoomId(currentRoom._id));
//     }
    
//     dispatch(setShowPinnedView(true));
//   };

//   const handleBackFromPinned = () => {
//     dispatch(setShowPinnedView(false));
//   };

//   const handlePinToggle = (messageId, isPinned) => {
//     // Update the message in the current messages list
//     setMessages(prevMessages => 
//       prevMessages.map(msg => 
//         msg._id === messageId 
//           ? { ...msg, pinned: isPinned }
//           : msg
//       )
//     );
//   };

//   const handleLogout = () => {
//     dispatch(logoutThunk());
//   };

//   if (loading) {
//     return (
//       <div className="flex flex-col h-screen bg-gray-50">
//         <div className="flex flex-col justify-center items-center h-screen text-gray-500">
//           <div className="w-10 h-10 border-4 border-gray-300 border-t-indigo-500 rounded-full animate-spin mb-4"></div>
//           <p>Loading chat...</p>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="flex flex-col h-screen bg-gray-50">
//         <div className="flex flex-col justify-center items-center h-screen text-gray-500 text-center p-5">
//           <h2 className="text-red-500 mb-4">Error</h2>
//           <p>{error}</p>
//           <button 
//             onClick={() => window.location.reload()} 
//             className="bg-indigo-500 text-white border-none px-6 py-3 rounded-md cursor-pointer text-base mt-4 transition-colors hover:bg-indigo-600"
//           >
//             Retry
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="flex flex-col h-screen bg-gray-50">
//       <ErrorNotification />
//       <div className="flex justify-between items-center p-4 bg-white border-b border-gray-200 shadow-sm">
//         <div className="flex flex-col">
//           <span className="font-semibold text-gray-800 text-base">{user?.name || user?.username}</span>
//           <span className="text-xs text-green-500 mt-0.5">Online</span>
//         </div>
//         <button 
//           onClick={handleLogout} 
//           className="bg-red-500 text-white border-none px-4 py-2 rounded-md cursor-pointer text-sm transition-colors hover:bg-red-600"
//         >
//           Logout
//         </button>
//       </div>
// {/*       
//       <div className="flex flex-1 overflow-hidden">
//         <div className="w-1/4 min-w-64 bg-white border-r border-gray-200 flex flex-col"> */}
//           {/* <RoomList 
//             rooms={rooms} 
//             currentRoom={currentRoom} 
//             onRoomSelect={handleRoomSelect}
//             onPinnedClick={handlePinnedClick}
//             showPinnedView={showPinnedView}
//           />
//         </div> */}
        
//         {/* <div className="flex-1 flex flex-col bg-gray-50">
//           {showPinnedView ? (
//             <PinnedMessagesView onBack={handleBackFromPinned} onRoomSelect={handleRoomSelect} />
//           ) : currentRoom ? (
//             <>
//               <div className="p-4 bg-white border-b border-gray-200">
//                 <h3 className="m-0 mb-1 text-gray-800 text-lg">#{currentRoom.name}</h3>
//                 <p className="m-0 text-gray-500 text-sm">{currentRoom.topic || 'No topic set'}</p>
//               </div>
              
//               <MessageList 
//                 messages={messages} 
//                 currentUserId={userId}
//                 onPinToggle={handlePinToggle}
//                 roomType={currentRoom?.t === 'd' ? 'user' : currentRoom?.t === 'c' ? 'channel' : 'room'}
//               />
              
//               <MessageInput 
//                 roomId={currentRoom._id}
//                 onNewMessage={handleNewMessage}
//               />
//             </> */}
//           {/* ) : (
//             <div className="flex flex-col justify-center items-center h-full text-gray-500 text-center">
//               <h3 className="mb-2 text-gray-800">Select a room to start chatting</h3>
//               <p>Choose a room from the sidebar to view messages</p>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   ); */}
// };

// export default UserChat;

