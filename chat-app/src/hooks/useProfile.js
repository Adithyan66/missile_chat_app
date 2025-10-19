

// src/hooks/useProfile.js
import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectUser } from '../store/authSlice';
import { updateUserStatus } from '../store/authSlice';
import { setUserStatus } from '../services/rocketchat';

export const useProfile = (authToken, userId) => {
  const dispatch = useDispatch();
  const user = useSelector(selectUser);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: '',
    username: '',
    bio: '',
    nickname: '',
    statusText: '',
    status: 'online'
  });

  useEffect(() => {
    if (user) {
      setProfileData({
        name: user.name || '',
        username: user.username || '',
        bio: user.bio || '',
        nickname: user.nickname || '',
        statusText: user.statusText || '',
        status: user.status || 'offline'
      });
    }
  }, [user]);

  const handleProfileChange = (field, value) => {
    setProfileData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleStatusChange = async (newStatus) => {
    try {
      const result = await setUserStatus(authToken, userId, {
        status: newStatus,
        message: profileData.statusText
      });

      if (result.success) {
        setProfileData(prev => ({
          ...prev,
          status: newStatus
        }));
        // Update Redux store
        dispatch(updateUserStatus({
          status: newStatus,
          statusText: profileData.statusText
        }));
      }
    } catch (err) {
      console.error('Failed to update status:', err);
    }
  };

  const handleSaveProfile = () => {
    // Here you would typically save to backend
    setIsEditing(false);
    // For now, just close editing mode
  };

  return {
    isProfileOpen,
    setIsProfileOpen,
    isEditing,
    setIsEditing,
    profileData,
    handleProfileChange,
    handleStatusChange,
    handleSaveProfile,
    user
  };
};