import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectAuthToken, selectUserId } from '../store/authSlice';
import { selectAllUsersPresence, updateUserPresence } from '../store/presenceSlice';
import { getUsers } from '../services/rocketchat';
import websocketService from '../services/websocket';

const UsersList = ({ onUserSelect, currentUserId }) => {
  const dispatch = useDispatch();
  const authToken = useSelector(selectAuthToken);
  const userId = useSelector(selectUserId);
  const presenceUsers = useSelector(selectAllUsersPresence);
  const [users, setUsers] = useState([]);
  const [isExpanded, setIsExpanded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [subscriptionKey, setSubscriptionKey] = useState(null);

  const loadUsers = async () => {
    if (!authToken || !userId) return;
    
    setLoading(true);
    setError('');
    
    try {
      const result = await getUsers(authToken, userId);
      if (result.success) {
        // Filter out the current user
        const otherUsers = result.users.filter(user => user._id !== currentUserId);
        setUsers(otherUsers);
        
        // Subscribe to status updates for all users
        if (otherUsers.length > 0) {
          const userIds = otherUsers.map(user => user._id);
          const key = websocketService.subscribeToUserStatuses(userIds, (updatedUser) => {
            console.log('UsersList received status update:', updatedUser);
            // Update Redux store
            dispatch(updateUserPresence(updatedUser));
            // Update local state
            setUsers(prevUsers => 
              prevUsers.map(user => 
                user._id === updatedUser._id 
                  ? { ...user, status: updatedUser.status, statusText: updatedUser.statusText }
                  : user
              )
            );
          });
          setSubscriptionKey(key);
        }
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  const handleToggle = () => {
    if (!isExpanded && users.length === 0) {
      loadUsers();
    }
    setIsExpanded(!isExpanded);
  };

  const handleUserClick = (user) => {
    onUserSelect(user);
  };

  // Merge presence data with user data
  useEffect(() => {
    if (users.length > 0 && Object.keys(presenceUsers).length > 0) {
      setUsers(prevUsers => 
        prevUsers.map(user => {
          const presenceData = presenceUsers[user._id];
          if (presenceData) {
            return {
              ...user,
              status: presenceData.status || user.status,
              statusText: presenceData.statusText || user.statusText,
            };
          }
          return user;
        })
      );
    }
  }, [presenceUsers, users.length]);

  // Cleanup subscription on unmount
  useEffect(() => {
    return () => {
      if (subscriptionKey) {
        websocketService.unsubscribe(subscriptionKey);
      }
    };
  }, [subscriptionKey]);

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
      case 'online': return 'Online';
      case 'away': return 'Away';
      case 'busy': return 'Busy';
      case 'offline': return 'Offline';
      default: return 'Unknown';
    }
  };

  return (
    <div className="border-t border-gray-700">
      <div 
        className="flex items-center justify-between p-3 cursor-pointer hover:bg-gray-700 transition-colors"
        onClick={handleToggle}
      >
        <div className="flex items-center gap-2">
          <h3 className="m-0 text-sm font-semibold text-gray-400 uppercase tracking-wide">Users</h3>
          <span className="bg-gray-700 text-gray-400 px-2 py-1 rounded-full text-xs font-medium">{users.length}</span>
        </div>
        <div className={`transition-transform duration-200 text-gray-400 ${isExpanded ? 'rotate-180' : ''}`}>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
      
      {isExpanded && (
        <div className="max-h-72 overflow-y-auto">
          {loading ? (
            <div className="p-4 text-center text-gray-400 text-sm">
              <div className="w-5 h-5 border-2 border-gray-700 border-t-gray-400 rounded-full animate-spin mx-auto mb-2"></div>
              <p>Loading users...</p>
            </div>
          ) : error ? (
            <div className="p-4 text-center text-gray-400 text-sm">
              <p>{error}</p>
              <button 
                onClick={loadUsers} 
                className="bg-gray-700 text-gray-400 border-none px-3 py-1 rounded text-xs cursor-pointer mt-2 hover:bg-gray-600 transition-colors"
              >
                Retry
              </button>
            </div>
          ) : users.length === 0 ? (
            <div className="p-4 text-center text-gray-400 text-sm">
              <p>No users available</p>
            </div>
          ) : (
            users.map((user) => (
              <div
                key={user._id}
                className="flex items-center p-2 cursor-pointer hover:bg-gray-700 transition-colors gap-3"
                onClick={() => handleUserClick(user)}
              >
                <div className="relative flex-shrink-0">
                  {user.avatarETag ? (
                    <img
                      src={`${import.meta.env.VITE_ROCKETCHAT_URL}/avatar/${user.username}?etag=${user.avatarETag}`}
                      alt={user.name}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center">
                      <span className="text-gray-300 text-sm font-semibold">
                        {user.name ? user.name.charAt(0).toUpperCase() : user.username.charAt(0).toUpperCase()}
                      </span>
                    </div>
                  )}
                  <div className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-gray-900 ${getStatusColor(user.status)}`}></div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-gray-100 whitespace-nowrap overflow-hidden text-ellipsis">
                    {user.name || user.username}
                  </div>
                  <div className="text-xs text-gray-400 whitespace-nowrap overflow-hidden text-ellipsis">
                    {getStatusText(user.status)}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default UsersList;
