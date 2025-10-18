import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { selectAuthToken, selectUserId } from '../store/authSlice';
import { getChannels } from '../services/rocketchat';

const ChannelsList = ({ onChannelSelect, currentChannelId }) => {
  const authToken = useSelector(selectAuthToken);
  const userId = useSelector(selectUserId);
  const [channels, setChannels] = useState([]);
  const [isExpanded, setIsExpanded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadChannels = async () => {
    if (!authToken || !userId) return;
    
    setLoading(true);
    setError('');
    
    try {
      const result = await getChannels(authToken, userId);
      if (result.success) {
        setChannels(result.channels);
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError('Failed to load channels');
    } finally {
      setLoading(false);
    }
  };

  const handleToggle = () => {
    if (!isExpanded && channels.length === 0) {
      loadChannels();
    }
    setIsExpanded(!isExpanded);
  };

  const handleChannelClick = (channel) => {
    onChannelSelect(channel);
  };

  return (
    <div className="border-b border-gray-700">
      <div 
        className="flex items-center justify-between p-3 cursor-pointer hover:bg-gray-700 transition-colors"
        onClick={handleToggle}
      >
        <div className="flex items-center gap-2">
          <h3 className="m-0 text-sm font-semibold text-gray-400 uppercase tracking-wide">Channels</h3>
          <span className="bg-gray-700 text-gray-400 px-2 py-1 rounded-full text-xs font-medium">{channels.length}</span>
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
              <p>Loading channels...</p>
            </div>
          ) : error ? (
            <div className="p-4 text-center text-gray-400 text-sm">
              <p>{error}</p>
              <button 
                onClick={loadChannels} 
                className="bg-gray-700 text-gray-400 border-none px-3 py-1 rounded text-xs cursor-pointer mt-2 hover:bg-gray-600 transition-colors"
              >
                Retry
              </button>
            </div>
          ) : channels.length === 0 ? (
            <div className="p-4 text-center text-gray-400 text-sm">
              <p>No channels available</p>
            </div>
          ) : (
            channels.map((channel) => (
              <div
                key={channel._id}
                className={`flex items-center p-2 cursor-pointer hover:bg-gray-700 transition-colors gap-3 ${
                  currentChannelId === channel._id ? 'bg-gray-700' : ''
                }`}
                onClick={() => handleChannelClick(channel)}
              >
                <div className="w-6 h-6 rounded-md bg-indigo-500 text-white flex items-center justify-center font-semibold text-xs flex-shrink-0">
                  #
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-gray-100 whitespace-nowrap overflow-hidden text-ellipsis">
                    {channel.name || 'Unnamed Channel'}
                  </div>
                  <div className="text-xs text-gray-400 whitespace-nowrap overflow-hidden text-ellipsis">
                    {channel.topic || 'No topic set'}
                  </div>
                </div>
                {channel.unread > 0 && (
                  <div className="bg-red-500 text-white rounded-full px-2 py-0.5 text-xs font-semibold min-w-[18px] text-center">
                    {channel.unread}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default ChannelsList;
