import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { selectAuthToken, selectUserId } from '../store/authSlice';
import { getUsers } from '../services/rocketchat';
import './UsersList.css';

const UsersList = ({ onUserSelect, currentUserId }) => {
  const authToken = useSelector(selectAuthToken);
  const userId = useSelector(selectUserId);
  const [users, setUsers] = useState([]);
  const [isExpanded, setIsExpanded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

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
    <div className="users-list">
      <div 
        className="users-list-header"
        onClick={handleToggle}
      >
        <div className="users-header-content">
          <h3>Users</h3>
          <span className="users-count">{users.length}</span>
        </div>
        <div className={`expand-icon ${isExpanded ? 'expanded' : ''}`}>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
      
      {isExpanded && (
        <div className="users-list-content">
          {loading ? (
            <div className="users-loading">
              <div className="loading-spinner"></div>
              <p>Loading users...</p>
            </div>
          ) : error ? (
            <div className="users-error">
              <p>{error}</p>
              <button onClick={loadUsers} className="retry-button">
                Retry
              </button>
            </div>
          ) : users.length === 0 ? (
            <div className="no-users">
              <p>No users available</p>
            </div>
          ) : (
            users.map((user) => (
              <div
                key={user._id}
                className="user-item"
                onClick={() => handleUserClick(user)}
              >
                <div className="user-avatar">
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
                  <div className={`status-dot ${getStatusColor(user.status)}`}></div>
                </div>
                <div className="user-info">
                  <div className="user-name">
                    {user.name || user.username}
                  </div>
                  <div className="user-status">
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
