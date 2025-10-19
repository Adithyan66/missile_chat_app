import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectPinnedCounts, selectShowPinnedView, selectCurrentRoomId } from '../store/pinnedSlice';
import { selectAuthToken, selectUserId } from '../store/authSlice';
import { getPinnedMessagesCount } from '../services/pinnedMessages';

const PinnedMessages = ({ onPinnedClick, isSelected }) => {
  const dispatch = useDispatch();
  const authToken = useSelector(selectAuthToken);
  const userId = useSelector(selectUserId);
  const pinnedCounts = useSelector(selectPinnedCounts);
  const showPinnedView = useSelector(selectShowPinnedView);
  const currentRoomId = useSelector(selectCurrentRoomId);
  const [totalPinnedCount, setTotalPinnedCount] = useState(0);

  console.log('PinnedMessages rendered with:', { onPinnedClick: !!onPinnedClick, isSelected, showPinnedView });

  // Calculate total pinned count across all rooms
  useEffect(() => {
    const total = Object.values(pinnedCounts).reduce((sum, count) => sum + count, 0);
    setTotalPinnedCount(total);
  }, [pinnedCounts]);

  const handlePinnedClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    console.log('Pinned messages clicked!', { onPinnedClick, showPinnedView });
    if (onPinnedClick) {
      onPinnedClick();
    } else {
      console.error('onPinnedClick is not defined');
    }
  };

  return (
    <div className="border-b border-gray-700 ">
      <div 
        className={`flex items-center justify-between p-3 cursor-pointer transition-colors ${
          isSelected ? 'bg-gray-600' : 'hover:bg-gray-700'
        }`}
        onClick={handlePinnedClick}
      >
        <div className="flex items-center gap-2 h-10">
          <div className="w-5 h-5 text-yellow-400">
            <svg fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 2L3 7v11h4v-6h6v6h4V7l-7-5z" />
            </svg>
          </div>
          <h3 className="m-0 text-sm font-semibold text-gray-400 uppercase tracking-wide">
            Pinned Messages
          </h3>
          {totalPinnedCount > 0 && (
            <span className="bg-yellow-500 text-white px-2 py-1 rounded-full text-xs font-medium">
              {totalPinnedCount}
            </span>
          )}
        </div>
        <div className="text-gray-400">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default PinnedMessages;
