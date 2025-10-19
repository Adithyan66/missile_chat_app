
// // src/components/Sidebar.jsx
// import React from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { selectUser } from '../store/authSlice';
// import { logoutThunk } from '../store/authSlice';
// import { UserIcon } from './Icons';
// import ChannelsList from './ChannelsList';
// import UsersList from './UsersList';
// import PinnedMessages from './PinnedMessages';
// import DNDToggle from './DNDToggle';
// import ProfilePanel from './ProfilePanel';
// import { useProfile } from '../hooks/useProfile';

// const Sidebar = ({ 
//   onChannelSelect, 
//   currentChannelId, 
//   onUserSelect, 
//   currentUserId, 
//   selectedUser, 
//   onPinnedClick, 
//   isPinnedSelected,
//   centerSection,
//   authToken,
//   userId,
//   getStatusColor,
//   getStatusText
// }) => {
//   const dispatch = useDispatch();
//   const user = useSelector(selectUser);
//   const { isProfileOpen, setIsProfileOpen } = useProfile(authToken, userId);

//   const handleLogout = () => {
//     dispatch(logoutThunk());
//   };

//   return (
//     <>
//       <div className="w-[514px] bg-gray-900 border-r border-gray-800 flex flex-col">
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
//                 <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-gray-900 ${getStatusColor(user?.status || 'offline')}`}></div>
//               </div>
//               <div className="flex-1 text-left">
//                 <div className="font-semibold text-white">{user?.name || user?.username}</div>
//                 <div className="text-sm text-gray-400">{getStatusText(user?.status || 'offline')}</div>
//               </div>
//               <UserIcon className="w-5 h-5 text-gray-400" />
//             </button>

//             {/* DND Toggle */}
//             <DNDToggle
//               variant="compact"
//               onStatusChange={(status, statusText) => {
//                 // This would update profile data, but since hook handles it, assume it's wired
//               }}
//             />
//           </div>
//         </div>

//         {/* Channels List */}
//         <ChannelsList
//           onChannelSelect={onChannelSelect}
//           currentChannelId={currentChannelId}
//         />

//         <PinnedMessages onPinnedClick={onPinnedClick} isSelected={isPinnedSelected} />

//         {/* Users List */}
//         <UsersList
//           onUserSelect={onUserSelect}
//           currentUserId={currentUserId}
//           selectedUser={selectedUser}
//         />

//         {/* Logout Button */}
//         <div className="p-4 border-t border-gray-800 mt-auto">
//           <button
//             onClick={handleLogout}
//             className="w-full py-2 px-4 bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
//           >
//             Logout
//           </button>
//         </div>
//       </div>

//       {/* Profile Panel */}
//       <ProfilePanel 
//         isOpen={isProfileOpen} 
//         onClose={() => setIsProfileOpen(false)}
//         authToken={authToken}
//         userId={userId}
//         getStatusColor={getStatusColor}
//         getStatusText={getStatusText}
//       />
//     </>
//   );
// };

// export default Sidebar;













// src/components/Sidebar.jsx
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { selectUser } from '../store/authSlice';
import { logoutThunk } from '../store/authSlice';
import { UserIcon } from './Icons';
import ChannelsList from './ChannelsList';
import UsersList from './UsersList';
import PinnedMessages from './PinnedMessages';
import DNDToggle from './DNDToggle';
import ProfilePanel from './ProfilePanel';
import { useProfile } from '../hooks/useProfile';

const Sidebar = ({ 
  onChannelSelect, 
  currentChannelId, 
  onUserSelect, 
  currentUserId, 
  selectedUser, 
  onPinnedClick, 
  isPinnedSelected,
  centerSection,
  authToken,
  userId,
  getStatusColor,
  getStatusText
}) => {
  const dispatch = useDispatch();
  const user = useSelector(selectUser);
  const { isProfileOpen, setIsProfileOpen } = useProfile(authToken, userId);

  const handleLogout = () => {
    dispatch(logoutThunk());
  };

  return (
    <>
      <div className="w-full h-full bg-gray-900 border-r border-gray-800 flex flex-col overflow-hidden">
        {/* Profile Button */}
        <div className="p-4 border-b border-gray-800 flex-shrink-0">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setIsProfileOpen(true)}
              className="flex-1 flex items-center space-x-3 p-3 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors"
            >
              <div className="relative flex-shrink-0">
                {user?.avatarUrl ? (
                  <img
                    src={user.avatarUrl}
                    alt="Profile"
                    className="w-10 h-10 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-gray-600 flex items-center justify-center">
                    <UserIcon className="w-6 h-6 text-gray-300" />
                  </div>
                )}
                <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-gray-900 ${getStatusColor(user?.status || 'offline')}`}></div>
              </div>
              <div className="flex-1 text-left min-w-0">
                <div className="font-semibold text-white truncate">{user?.name || user?.username}</div>
                <div className="text-sm text-gray-400">{getStatusText(user?.status || 'offline')}</div>
              </div>
              {/* <UserIcon className="w-5 h-5 text-gray-400 flex-shrink-0" /> */}
              
            </button>

            {/* DND Toggle */}
            <DNDToggle
              variant="compact"
              onStatusChange={(status, statusText) => {
                // This would update profile data, but since hook handles it, assume it's wired
              }}
            />
          </div>
        </div>

          <PinnedMessages onPinnedClick={onPinnedClick} isSelected={isPinnedSelected} />
        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto min-h-0">
          {/* Channels List */}
          <ChannelsList
            onChannelSelect={onChannelSelect}
            currentChannelId={currentChannelId}
          />


          {/* Users List */}
          <UsersList
            onUserSelect={onUserSelect}
            currentUserId={currentUserId}
            selectedUser={selectedUser}
          />
        </div>

        {/* Logout Button */}
        <div className="p-4 border-t border-gray-800 flex-shrink-0">
          <button
            onClick={handleLogout}
            className="w-full py-2 px-4 bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Profile Panel */}
      <ProfilePanel 
        isOpen={isProfileOpen} 
        onClose={() => setIsProfileOpen(false)}
        authToken={authToken}
        userId={userId}
        getStatusColor={getStatusColor}
        getStatusText={getStatusText}
      />
    </>
  );
};

export default Sidebar;