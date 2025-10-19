import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectUser, selectAuthToken, selectUserId, updateUserStatus } from '../store/authSlice';
import websocketService from '../services/websocket';

// Icons
// const DNDIcon = ({ className }) => (
//   <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
//     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728L5.636 5.636m12.728 12.728L18.364 5.636M5.636 18.364l12.728-12.728" />
//   </svg>
// );

// const AvailableIcon = ({ className }) => (
//   <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
//     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
//   </svg>
// );

const DNDIcon = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2"/>
    <line x1="4" y1="20" x2="20" y2="4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
  </svg>
);

const AvailableIcon = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10" fill="currentColor"/>
    <path d="M7 12.5l2.5 2.5 5-5.5" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const DNDToggle = ({ variant = 'button', onStatusChange }) => {
  const dispatch = useDispatch();
  const user = useSelector(selectUser);
  const authToken = useSelector(selectAuthToken);
  const userId = useSelector(selectUserId);
  
  const [isDND, setIsDND] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [statusText, setStatusText] = useState('');
  const [showStatusInput, setShowStatusInput] = useState(false);
  const [autoClearTime, setAutoClearTime] = useState(null);
  const [showAutoClearOptions, setShowAutoClearOptions] = useState(false);

  // Initialize state from user data
  useEffect(() => {
    if (user) {
      setIsDND(user.status === 'busy');
      setStatusText(user.statusText || '');
    }
  }, [user]);

  const handleToggle = async () => {
    if (isLoading) return;
    
    setIsLoading(true);
    const enableDND = !isDND;
    const message = enableDND ? statusText || 'Do not disturb' : '';
    
    try {
      // Use enhanced toggleDNDMode function
      const result = await websocketService.toggleDNDMode(enableDND, message);
      
      if (result.success) {
        // Update local state immediately for better UX
        setIsDND(enableDND);
        
        // Call callback if provided
        if (onStatusChange) {
          onStatusChange(enableDND ? 'busy' : 'online', message);
        }
      } else {
        console.error('Failed to update DND status:', result.error);
        // Show error message to user
        alert(`Failed to update status: ${result.error}`);
      }
    } catch (error) {
      console.error('Failed to update status:', error);
      // Show error message to user
      alert(`Failed to update status: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleStatusTextChange = (e) => {
    setStatusText(e.target.value);
  };

  const handleStatusTextSubmit = () => {
    if (isDND && statusText.trim()) {
      websocketService.toggleDNDMode(true, statusText.trim());
    }
    setShowStatusInput(false);
  };

  const handleAutoClearChange = (minutes) => {
    if (minutes === 0) {
      websocketService.clearAutoClearTimer();
      setAutoClearTime(null);
    } else {
      const ms = minutes * 60 * 1000;
      websocketService.setAutoClearTimer(ms);
      setAutoClearTime(new Date(Date.now() + ms));
    }
    setShowAutoClearOptions(false);
  };

  const formatTimeRemaining = () => {
    if (!autoClearTime) return '';
    const now = new Date();
    const diff = autoClearTime - now;
    if (diff <= 0) return 'Auto-clear active';
    
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours}h ${minutes}m remaining`;
  };

  const getStatusColor = () => {
    return isDND ? 'text-red-500' : 'text-green-500';
  };

  const getStatusText = () => {
    return isDND ? 'Do Not Disturb' : 'Available';
  };

  if (variant === 'button') {
    return (
      <div className="relative">
        <button
          onClick={handleToggle}
          disabled={isLoading}
          className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
            isDND 
              ? 'bg-red-600 hover:bg-red-700 text-white' 
              : 'bg-green-600 hover:bg-green-700 text-white'
          } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {isLoading ? (
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          ) : isDND ? (
            <DNDIcon className="w-4 h-4" />
          ) : (
            <AvailableIcon className="w-4 h-4" />
          )}
          <span className="text-sm font-medium">{getStatusText()}</span>
        </button>
        
        {/* Status text input for DND mode */}
        {isDND && (
          <div className="absolute top-full left-0 mt-2 w-80 bg-gray-800 border border-gray-700 rounded-lg shadow-lg z-50">
            <div className="p-3">
              <div className="flex items-center space-x-2 mb-3">
                <DNDIcon className="w-4 h-4 text-red-500" />
                <span className="text-sm font-medium text-white">DND Settings</span>
              </div>
              
              {/* Status Message Section */}
              <div className="mb-4">
                <div className="text-xs text-gray-400 mb-1">Status Message</div>
                {showStatusInput ? (
                  <div className="space-y-2">
                    <input
                      type="text"
                      value={statusText}
                      onChange={handleStatusTextChange}
                      placeholder="e.g., Do not disturb - Focus time"
                      className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white text-sm focus:border-white focus:outline-none"
                      autoFocus
                      onKeyPress={(e) => e.key === 'Enter' && handleStatusTextSubmit()}
                    />
                    <div className="flex space-x-2">
                      <button
                        onClick={handleStatusTextSubmit}
                        className="px-3 py-1 bg-green-600 hover:bg-green-700 text-white text-xs rounded transition-colors"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => setShowStatusInput(false)}
                        className="px-3 py-1 bg-gray-600 hover:bg-gray-700 text-white text-xs rounded transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="text-sm text-gray-300">
                      {statusText || 'No status message'}
                    </div>
                    <button
                      onClick={() => setShowStatusInput(true)}
                      className="text-xs text-blue-400 hover:text-blue-300"
                    >
                      {statusText ? 'Edit' : 'Add message'}
                    </button>
                  </div>
                )}
              </div>

              {/* Auto-clear Section */}
              <div className="border-t border-gray-700 pt-3">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-xs text-gray-400">Auto-clear</div>
                  <button
                    onClick={() => setShowAutoClearOptions(!showAutoClearOptions)}
                    className="text-xs text-blue-400 hover:text-blue-300"
                  >
                    {showAutoClearOptions ? 'Hide' : 'Configure'}
                  </button>
                </div>
                
                {autoClearTime && (
                  <div className="text-xs text-yellow-400 mb-2">
                    {formatTimeRemaining()}
                  </div>
                )}
                
                {showAutoClearOptions && (
                  <div className="space-y-2">
                    <div className="grid grid-cols-2 gap-1">
                      {[30, 60, 120, 240, 480].map((minutes) => (
                        <button
                          key={minutes}
                          onClick={() => handleAutoClearChange(minutes)}
                          className="px-2 py-1 bg-gray-700 hover:bg-gray-600 text-white text-xs rounded transition-colors"
                        >
                          {minutes < 60 ? `${minutes}m` : `${minutes/60}h`}
                        </button>
                      ))}
                    </div>
                    <button
                      onClick={() => handleAutoClearChange(0)}
                      className="w-full px-2 py-1 bg-red-600 hover:bg-red-700 text-white text-xs rounded transition-colors"
                    >
                      Disable Auto-clear
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      // <button
      //   onClick={handleToggle}
      //   disabled={isLoading}
      //   className={`p-2 rounded-lg transition-colors ${
      //     isDND 
      //       ? 'bg-red-600 hover:bg-red-700 text-white' 
      //       : 'bg-green-600 hover:bg-green-700 text-white'
      //   } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
      //   title={getStatusText()}
      // >
      //   {isLoading ? (
      //     <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
      //   ) : isDND ? (
      //     <DNDIcon className="w-4 h-4" />
      //   ) : (
      //     <AvailableIcon className="w-4 h-4" />
      //   )}
      // </button>
      <button
      onClick={handleToggle}
      disabled={isLoading}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
        isDND 
          ? 'bg-red-600 hover:bg-red-700 text-white' 
          : 'bg-green-600 hover:bg-green-700 text-white'
      } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      {isLoading ? (
        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
      ) : isDND ? (
        <DNDIcon className="w-5 h-5" />
      ) : (
        <AvailableIcon className="w-5 h-5" />
      )}
      <span>{isDND ? 'Do Not Disturb' : 'Available'}</span>
    </button>
    );
  }

  if (variant === 'indicator') {
    return (
      <div className={`flex items-center space-x-2 ${getStatusColor()}`}>
        {isDND ? (
          <DNDIcon className="w-4 h-4" />
        ) : (
          <AvailableIcon className="w-4 h-4" />
        )}
        <span className="text-sm font-medium">{getStatusText()}</span>
        {isDND && statusText && (
          <span className="text-xs text-gray-400">- {statusText}</span>
        )}
      </div>
    );
  }

  return null;
};

export default DNDToggle;
