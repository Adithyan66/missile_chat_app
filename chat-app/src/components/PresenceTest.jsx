// import React, { useState, useEffect } from 'react';
// import { useSelector, useDispatch } from 'react-redux';
// import { selectAllUsersPresence, selectDNDUsers, selectOnlineUsers } from '../store/presenceSlice';
// import { selectAuthToken, selectUserId } from '../store/authSlice';
// import websocketService from '../services/websocket';

// const PresenceTest = () => {
//   const dispatch = useDispatch();
//   const authToken = useSelector(selectAuthToken);
//   const userId = useSelector(selectUserId);
//   const allUsers = useSelector(selectAllUsersPresence);
//   const dndUsers = useSelector(selectDNDUsers);
//   const onlineUsers = useSelector(selectOnlineUsers);
  
//   const [isPolling, setIsPolling] = useState(false);
//   const [pollStatus, setPollStatus] = useState(null);

//   useEffect(() => {
//     // Get presence service status
//     const status = websocketService.getPresenceStatus();
//     setPollStatus(status);
//     setIsPolling(status.isPolling);
//   }, []);

//   const handleStartPolling = () => {
//     websocketService.startPresencePolling();
//     const status = websocketService.getPresenceStatus();
//     setPollStatus(status);
//     setIsPolling(status.isPolling);
//   };

//   const handleStopPolling = () => {
//     websocketService.stopPresencePolling();
//     const status = websocketService.getPresenceStatus();
//     setPollStatus(status);
//     setIsPolling(status.isPolling);
//   };

//   const handleTestDND = async () => {
//     if (!authToken || !userId) {
//       alert('Not authenticated');
//       return;
//     }

//     try {
//       // Toggle DND status
//       const result = await websocketService.toggleDNDMode(true, 'Test DND from PresenceTest');
//       if (result.success) {
//         console.log('DND status updated successfully');
//       } else {
//         console.error('Failed to update DND status:', result.error);
//       }
//     } catch (error) {
//       console.error('Error updating DND status:', error);
//     }
//   };

//   const handleTestOnline = async () => {
//     if (!authToken || !userId) {
//       alert('Not authenticated');
//       return;
//     }

//     try {
//       // Set to online
//       const result = await websocketService.toggleDNDMode(false, 'Available');
//       if (result.success) {
//         console.log('Status updated to online successfully');
//       } else {
//         console.error('Failed to update status:', result.error);
//       }
//     } catch (error) {
//       console.error('Error updating status:', error);
//     }
//   };

//   return (
//     <div className="p-4 bg-gray-800 rounded-lg">
//       <h3 className="text-lg font-semibold text-white mb-4">Presence Test Component</h3>
      
//       {/* Polling Controls */}
//       <div className="mb-4">
//         <h4 className="text-md font-medium text-gray-300 mb-2">Polling Controls</h4>
//         <div className="flex gap-2 mb-2">
//           <button
//             onClick={handleStartPolling}
//             disabled={isPolling}
//             className="px-3 py-1 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 text-white text-sm rounded"
//           >
//             Start Polling
//           </button>
//           <button
//             onClick={handleStopPolling}
//             disabled={!isPolling}
//             className="px-3 py-1 bg-red-600 hover:bg-red-700 disabled:bg-gray-600 text-white text-sm rounded"
//           >
//             Stop Polling
//           </button>
//         </div>
//         {pollStatus && (
//           <div className="text-xs text-gray-400">
//             <p>Polling: {pollStatus.isPolling ? 'Active' : 'Inactive'}</p>
//             <p>Interval: {pollStatus.pollInterval}ms</p>
//             <p>Tracked Users: {pollStatus.trackedUsers.length}</p>
//             <p>Subscribers: {pollStatus.subscribers}</p>
//           </div>
//         )}
//       </div>

//       {/* DND Test Controls */}
//       <div className="mb-4">
//         <h4 className="text-md font-medium text-gray-300 mb-2">DND Test Controls</h4>
//         <div className="flex gap-2">
//           <button
//             onClick={handleTestDND}
//             className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white text-sm rounded"
//           >
//             Set DND
//           </button>
//           <button
//             onClick={handleTestOnline}
//             className="px-3 py-1 bg-green-600 hover:bg-green-700 text-white text-sm rounded"
//           >
//             Set Online
//           </button>
//         </div>
//       </div>

//       {/* User Status Display */}
//       <div className="mb-4">
//         <h4 className="text-md font-medium text-gray-300 mb-2">User Status Summary</h4>
//         <div className="grid grid-cols-3 gap-4 text-sm">
//           <div className="bg-gray-700 p-2 rounded">
//             <div className="text-green-400 font-medium">Online: {onlineUsers.length}</div>
//           </div>
//           <div className="bg-gray-700 p-2 rounded">
//             <div className="text-red-400 font-medium">DND: {dndUsers.length}</div>
//           </div>
//           <div className="bg-gray-700 p-2 rounded">
//             <div className="text-gray-400 font-medium">Total: {Object.keys(allUsers).length}</div>
//           </div>
//         </div>
//       </div>

//       {/* Detailed User List */}
//       <div>
//         <h4 className="text-md font-medium text-gray-300 mb-2">All Users</h4>
//         <div className="max-h-48 overflow-y-auto">
//           {Object.keys(allUsers).length === 0 ? (
//             <p className="text-gray-400 text-sm">No users tracked</p>
//           ) : (
//             Object.values(allUsers).map(user => (
//               <div key={user._id} className="flex items-center justify-between p-2 bg-gray-700 rounded mb-1">
//                 <div className="flex items-center gap-2">
//                   <div className={`w-2 h-2 rounded-full ${
//                     user.status === 'online' ? 'bg-green-500' :
//                     user.status === 'busy' ? 'bg-red-500' :
//                     user.status === 'away' ? 'bg-yellow-500' :
//                     'bg-gray-500'
//                   }`}></div>
//                   <span className="text-white text-sm">{user.username || user.name}</span>
//                 </div>
//                 <div className="text-xs text-gray-400">
//                   {user.status} {user.statusText && `- ${user.statusText}`}
//                 </div>
//               </div>
//             ))
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default PresenceTest;
