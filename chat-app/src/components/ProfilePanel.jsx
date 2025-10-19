
// // src/components/ProfilePanel.jsx
// import React from 'react';
// import { CloseIcon, EditIcon, UserIcon } from './Icons';
// import { useProfile } from '../hooks/useProfile';
// import DNDToggle from './DNDToggle'; // Assuming this exists

// const ProfilePanel = ({ isOpen, onClose, authToken, userId, getStatusColor, getStatusText }) => {
//   const {
//     isEditing,
//     setIsEditing,
//     profileData,
//     handleProfileChange,
//     handleStatusChange,
//     handleSaveProfile,
//     user
//   } = useProfile(authToken, userId);

//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 z-50">
//       {/* Backdrop */}
//       <div
//         className="absolute inset-0 bg-black bg-opacity-50"
//         onClick={onClose}
//       ></div>

//       {/* Panel */}
//       <div className="absolute left-0 top-0 h-full w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl bg-gray-900 border-r border-gray-800 shadow-2xl transform transition-transform duration-300 ease-in-out">
//         <div className="h-full flex flex-col">
//           {/* Header */}
//           <div className="p-6 border-b border-gray-800 flex items-center justify-between">
//             <h2 className="text-2xl font-bold">Profile</h2>
//             <button
//               onClick={onClose}
//               className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
//             >
//               <CloseIcon className="w-6 h-6" />
//             </button>
//           </div>

//           {/* Content */}
//           <div className="flex-1 overflow-y-auto p-6 space-y-8">
//             {/* Personal Information Section */}
//             <div>
//               <h3 className="text-lg font-semibold mb-4 flex items-center justify-between">
//                 Personal Information
//                 <button
//                   onClick={() => setIsEditing(!isEditing)}
//                   className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
//                 >
//                   <EditIcon className="w-5 h-5" />
//                 </button>
//               </h3>

//               <div className="space-y-4">
//                 {/* Avatar */}
//                 <div className="flex items-center space-x-4">
//                   <div className="relative">
//                     {user?.avatarUrl ? (
//                       <img
//                         src={user.avatarUrl}
//                         alt="Profile"
//                         className="w-20 h-20 rounded-full object-cover"
//                       />
//                     ) : (
//                       <div className="w-20 h-20 rounded-full bg-gray-600 flex items-center justify-center">
//                         <UserIcon className="w-10 h-10 text-gray-300" />
//                       </div>
//                     )}
//                     <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full border-4 border-gray-900 ${getStatusColor(profileData.status)}`}></div>
//                   </div>
//                   <div>
//                     <div className="text-sm text-gray-400">Profile Picture</div>
//                     {isEditing && (
//                       <button className="text-sm text-blue-400 hover:text-blue-300">
//                         Change Picture
//                       </button>
//                     )}
//                   </div>
//                 </div>

//                 {/* Name */}
//                 <div>
//                   <label className="block text-sm font-medium text-gray-400 mb-2">Name</label>
//                   {isEditing ? (
//                     <input
//                       type="text"
//                       value={profileData.name}
//                       onChange={(e) => handleProfileChange('name', e.target.value)}
//                       className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg focus:border-white focus:outline-none text-white"
//                     />
//                   ) : (
//                     <div className="p-3 bg-gray-800 rounded-lg">{profileData.name || 'Not set'}</div>
//                   )}
//                 </div>

//                 {/* Username */}
//                 <div>
//                   <label className="block text-sm font-medium text-gray-400 mb-2">Username</label>
//                   <div className="p-3 bg-gray-800 rounded-lg">{profileData.username || 'Not set'}</div>
//                 </div>

//                 {/* Email */}
//                 <div>
//                   <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
//                   <div className="p-3 bg-gray-800 rounded-lg">
//                     {user?.emails?.[0]?.address || 'Not set'}
//                     {user?.emails?.[0]?.verified ? (
//                       <span className="ml-2 text-green-400 text-sm">✓ Verified</span>
//                     ) : (
//                       <span className="ml-2 text-yellow-400 text-sm">⚠ Unverified</span>
//                     )}
//                   </div>
//                 </div>

//                 {/* Bio */}
//                 <div>
//                   <label className="block text-sm font-medium text-gray-400 mb-2">Bio</label>
//                   {isEditing ? (
//                     <textarea
//                       value={profileData.bio}
//                       onChange={(e) => handleProfileChange('bio', e.target.value)}
//                       rows={3}
//                       className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg focus:border-white focus:outline-none text-white resize-none"
//                     />
//                   ) : (
//                     <div className="p-3 bg-gray-800 rounded-lg min-h-[60px]">
//                       {profileData.bio || 'No bio set'}
//                     </div>
//                   )}
//                 </div>

//                 {/* Nickname */}
//                 <div>
//                   <label className="block text-sm font-medium text-gray-400 mb-2">Nickname</label>
//                   {isEditing ? (
//                     <input
//                       type="text"
//                       value={profileData.nickname}
//                       onChange={(e) => handleProfileChange('nickname', e.target.value)}
//                       className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg focus:border-white focus:outline-none text-white"
//                     />
//                   ) : (
//                     <div className="p-3 bg-gray-800 rounded-lg">{profileData.nickname || 'Not set'}</div>
//                   )}
//                 </div>
//               </div>
//             </div>

//             {/* Status & Presence Section */}
//             <div>
//               <h3 className="text-lg font-semibold mb-4">Status & Presence</h3>

//               <div className="space-y-4">
//                 {/* Current Status */}
//                 <div>
//                   <label className="block text-sm font-medium text-gray-400 mb-2">Current Status</label>
//                   <div className="flex space-x-2">
//                     {['online', 'away', 'busy', 'offline'].map((status) => (
//                       <button
//                         key={status}
//                         onClick={() => handleStatusChange(status)}
//                         className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${profileData.status === status
//                             ? 'bg-white text-black'
//                             : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
//                           }`}
//                       >
//                         {getStatusText(status)}
//                       </button>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Status Message */}
//                 <div>
//                   <label className="block text-sm font-medium text-gray-400 mb-2">Status Message</label>
//                   {isEditing ? (
//                     <input
//                       type="text"
//                       value={profileData.statusText}
//                       onChange={(e) => handleProfileChange('statusText', e.target.value)}
//                       placeholder="What's on your mind?"
//                       className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg focus:border-white focus:outline-none text-white"
//                     />
//                   ) : (
//                     <div className="p-3 bg-gray-800 rounded-lg">
//                       {profileData.statusText || 'No status message'}
//                     </div>
//                   )}
//                 </div>
//               </div>
//             </div>

//             {/* Settings & Preferences Section */}
//             <div>
//               <h3 className="text-lg font-semibold mb-4">Settings & Preferences</h3>

//               <div className="space-y-4">
//                 {/* Notification Settings */}
//                 <div>
//                   <label className="block text-sm font-medium text-gray-400 mb-2">Desktop Notifications</label>
//                   <div className="p-3 bg-gray-800 rounded-lg">
//                     {user?.settings?.preferences?.desktopNotifications || 'Not set'}
//                   </div>
//                 </div>

//                 <div>
//                   <label className="block text-sm font-medium text-gray-400 mb-2">Push Notifications</label>
//                   <div className="p-3 bg-gray-800 rounded-lg">
//                     {user?.settings?.preferences?.pushNotifications || 'Not set'}
//                   </div>
//                 </div>

//                 <div>
//                   <label className="block text-sm font-medium text-gray-400 mb-2">Email Notifications</label>
//                   <div className="p-3 bg-gray-800 rounded-lg">
//                     {user?.settings?.preferences?.emailNotificationMode || 'Not set'}
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Account Information Section */}
//             <div>
//               <h3 className="text-lg font-semibold mb-4">Account Information</h3>

//               <div className="space-y-4">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-400 mb-2">User ID</label>
//                   <div className="p-3 bg-gray-800 rounded-lg font-mono text-sm">
//                     {user?._id || 'Not available'}
//                   </div>
//                 </div>

//                 <div>
//                   <label className="block text-sm font-medium text-gray-400 mb-2">Roles</label>
//                   <div className="p-3 bg-gray-800 rounded-lg">
//                     {user?.roles?.join(', ') || 'No roles'}
//                   </div>
//                 </div>

//                 <div>
//                   <label className="block text-sm font-medium text-gray-400 mb-2">Account Status</label>
//                   <div className="p-3 bg-gray-800 rounded-lg">
//                     <span className={`px-2 py-1 rounded text-sm ${user?.active ? 'bg-green-600 text-white' : 'bg-red-600 text-white'
//                       }`}>
//                       {user?.active ? 'Active' : 'Inactive'}
//                     </span>
//                   </div>
//                 </div>

//                 <div>
//                   <label className="block text-sm font-medium text-gray-400 mb-2">Last Updated</label>
//                   <div className="p-3 bg-gray-800 rounded-lg">
//                     {user?._updatedAt ? new Date(user._updatedAt).toLocaleString() : 'Not available'}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Footer */}
//           {isEditing && (
//             <div className="p-6 border-t border-gray-800 flex space-x-4">
//               <button
//                 onClick={handleSaveProfile}
//                 className="flex-1 py-3 bg-white text-black font-semibold rounded-lg hover:bg-gray-100 transition-colors"
//               >
//                 Save Changes
//               </button>
//               <button
//                 onClick={() => setIsEditing(false)}
//                 className="flex-1 py-3 bg-gray-800 text-white font-semibold rounded-lg hover:bg-gray-700 transition-colors"
//               >
//                 Cancel
//               </button>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProfilePanel;




















// src/components/ProfilePanel.jsx
import React from 'react';
import { CloseIcon, EditIcon, UserIcon } from './Icons';
import { useProfile } from '../hooks/useProfile';

const ProfilePanel = ({ isOpen, onClose, authToken, userId, getStatusColor, getStatusText }) => {
  const {
    isEditing,
    setIsEditing,
    profileData,
    handleProfileChange,
    handleStatusChange,
    handleSaveProfile,
    user
  } = useProfile(authToken, userId);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black bg-opacity-50"
        onClick={onClose}
      ></div>

      {/* Panel */}
      <div className="absolute left-0 top-0 h-screen w-full max-w-md bg-gray-900 border-r border-gray-800 shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-gray-800 flex items-center justify-between flex-shrink-0">
          <h2 className="text-2xl font-bold">Profile</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
          >
            <CloseIcon className="w-6 h-6" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto min-h-0 p-6 space-y-6">
          {/* Personal Information Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4 flex items-center justify-between">
              Personal Information
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
              >
                <EditIcon className="w-5 h-5" />
              </button>
            </h3>

            <div className="space-y-4">
              {/* Avatar */}
              <div className="flex items-center space-x-4">
                <div className="relative flex-shrink-0">
                  {user?.avatarUrl ? (
                    <img
                      src={user.avatarUrl}
                      alt="Profile"
                      className="w-16 h-16 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-full bg-gray-600 flex items-center justify-center">
                      <UserIcon className="w-8 h-8 text-gray-300" />
                    </div>
                  )}
                  <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-3 border-gray-900 ${getStatusColor(profileData.status)}`}></div>
                </div>
                <div>
                  <div className="text-sm text-gray-400">Profile Picture</div>
                  {isEditing && (
                    <button className="text-sm text-blue-400 hover:text-blue-300">
                      Change Picture
                    </button>
                  )}
                </div>
              </div>

              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Name</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={profileData.name}
                    onChange={(e) => handleProfileChange('name', e.target.value)}
                    className="w-full p-2 bg-gray-800 border border-gray-700 rounded-lg focus:border-white focus:outline-none text-white text-sm"
                  />
                ) : (
                  <div className="p-2 bg-gray-800 rounded-lg text-sm">{profileData.name || 'Not set'}</div>
                )}
              </div>

              {/* Username */}
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Username</label>
                <div className="p-2 bg-gray-800 rounded-lg text-sm">{profileData.username || 'Not set'}</div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                <div className="p-2 bg-gray-800 rounded-lg text-sm">
                  {user?.emails?.[0]?.address || 'Not set'}
                  {user?.emails?.[0]?.verified ? (
                    <span className="ml-2 text-green-400 text-xs">✓ Verified</span>
                  ) : (
                    <span className="ml-2 text-yellow-400 text-xs">⚠ Unverified</span>
                  )}
                </div>
              </div>

              {/* Bio */}
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Bio</label>
                {isEditing ? (
                  <textarea
                    value={profileData.bio}
                    onChange={(e) => handleProfileChange('bio', e.target.value)}
                    rows={2}
                    className="w-full p-2 bg-gray-800 border border-gray-700 rounded-lg focus:border-white focus:outline-none text-white text-sm resize-none"
                  />
                ) : (
                  <div className="p-2 bg-gray-800 rounded-lg text-sm min-h-[40px]">
                    {profileData.bio || 'No bio set'}
                  </div>
                )}
              </div>

              {/* Nickname */}
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Nickname</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={profileData.nickname}
                    onChange={(e) => handleProfileChange('nickname', e.target.value)}
                    className="w-full p-2 bg-gray-800 border border-gray-700 rounded-lg focus:border-white focus:outline-none text-white text-sm"
                  />
                ) : (
                  <div className="p-2 bg-gray-800 rounded-lg text-sm">{profileData.nickname || 'Not set'}</div>
                )}
              </div>
            </div>
          </div>

          {/* Settings & Preferences Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Settings & Preferences</h3>

            <div className="space-y-4">
              {/* Notification Settings */}
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Desktop Notifications</label>
                <div className="p-2 bg-gray-800 rounded-lg text-sm">
                  {user?.settings?.preferences?.desktopNotifications || 'Not set'}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Push Notifications</label>
                <div className="p-2 bg-gray-800 rounded-lg text-sm">
                  {user?.settings?.preferences?.pushNotifications || 'Not set'}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Email Notifications</label>
                <div className="p-2 bg-gray-800 rounded-lg text-sm">
                  {user?.settings?.preferences?.emailNotificationMode || 'Not set'}
                </div>
              </div>
            </div>
          </div>

          {/* Account Information Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Account Information</h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">User ID</label>
                <div className="p-2 bg-gray-800 rounded-lg font-mono text-xs">
                  {user?._id || 'Not available'}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Roles</label>
                <div className="p-2 bg-gray-800 rounded-lg text-sm">
                  {user?.roles?.join(', ') || 'No roles'}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Account Status</label>
                <div className="p-2 bg-gray-800 rounded-lg text-sm">
                  <span className={`px-2 py-1 rounded text-xs ${user?.active ? 'bg-green-600 text-white' : 'bg-red-600 text-white'
                    }`}>
                    {user?.active ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Last Updated</label>
                <div className="p-2 bg-gray-800 rounded-lg text-sm">
                  {user?._updatedAt ? new Date(user._updatedAt).toLocaleString() : 'Not available'}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        {isEditing && (
          <div className="p-4 border-t border-gray-800 flex gap-3 flex-shrink-0">
            <button
              onClick={handleSaveProfile}
              className="flex-1 py-2 bg-white text-black font-semibold rounded-lg hover:bg-gray-100 transition-colors text-sm"
            >
              Save Changes
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="flex-1 py-2 bg-gray-800 text-white font-semibold rounded-lg hover:bg-gray-700 transition-colors text-sm"
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfilePanel;