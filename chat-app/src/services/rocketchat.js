import axios from 'axios';

const BASE_URL = import.meta.env.VITE_ROCKETCHAT_URL;

const api = axios.create({
  baseURL: `${BASE_URL}/api/v1`,
});

// Helper function to get auth headers
const getAuthHeaders = (authToken, userId) => ({
  'X-Auth-Token': authToken,
  'X-User-Id': userId,
  'Content-Type': 'application/json',
});

// Authentication
export const login = async (username, password) => {
  try {
    const response = await api.post('/login', {
      user: username,
      password: password,
    });
    
    if (response.data.status === 'success') {
      return {
        success: true,
        authToken: response.data.data.authToken,
        userId: response.data.data.userId,
        user: response.data.data.me,
        roles: response.data.data.me.roles || [],
      };
    } else {
      return {
        success: false,
        error: response.data.error || 'Login failed',
      };
    }
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.error || 'Network error during login',
    };
  }
};

// Get user info
export const getUserInfo = async (authToken, userId) => {
  try {
    const response = await api.get('/me', {
      headers: getAuthHeaders(authToken, userId),
    });
    return {
      success: true,
      user: response.data,
    };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.error || 'Failed to get user info',
    };
  }
};

// Get private groups only
export const getRooms = async (authToken, userId) => {
  try {
    const response = await api.get('/groups.list', {
      headers: getAuthHeaders(authToken, userId),
    });
    return {
      success: true,
      rooms: response.data.groups || [],
    };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.error || 'Failed to get private groups',
    };
  }
};

// Get all room types for pinned messages (independent function)
export const getAllRoomTypesForPinned = async (authToken, userId) => {
  try {
    console.log('Fetching all room types for pinned messages...');
    
    // Fetch all room types in parallel
    const [channelsResult, groupsResult, imsResult] = await Promise.all([
      api.get('/channels.list', { headers: getAuthHeaders(authToken, userId) }),
      api.get('/groups.list', { headers: getAuthHeaders(authToken, userId) }),
      api.get('/im.list', { headers: getAuthHeaders(authToken, userId) })
    ]);
    
    // Combine all room types
    const allRooms = [
      ...(channelsResult.data.channels || []),
      ...(groupsResult.data.groups || []),
      ...(imsResult.data.ims || [])
    ];
    
    console.log('Found all room types:', {
      channels: channelsResult.data.channels?.length || 0,
      groups: groupsResult.data.groups?.length || 0,
      ims: imsResult.data.ims?.length || 0,
      total: allRooms.length
    });
    
    return {
      success: true,
      rooms: allRooms,
    };
  } catch (error) {
    console.error('Error fetching all room types for pinned messages:', error);
    return {
      success: false,
      error: error.response?.data?.error || 'Failed to get all room types for pinned messages',
    };
  }
};

// Get messages for a room
export const getMessages = async (roomId, authToken, userId, count = 50) => {
  try {
    const response = await api.get(`/channels.history?roomId=${roomId}&count=${count}`, {
      headers: getAuthHeaders(authToken, userId),
    });
    return {
      success: true,
      messages: response.data.messages || [],
    };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.error || 'Failed to get messages',
    };
  }
};

// Get messages for a DM room
export const getDMMessages = async (roomId, authToken, userId, count = 50) => {
  try {
    const response = await api.get(`/im.history?roomId=${roomId}&count=${count}`, {
      headers: getAuthHeaders(authToken, userId),
    });
    return {
      success: true,
      messages: response.data.messages || [],
    };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.error || 'Failed to get DM messages',
    };
  }
};

// Send a message
export const sendMessage = async (roomId, message, authToken, userId, userInfo = null) => {
  try {
    console.log('sendMessage called with:', { roomId, message: message.substring(0, 50) + '...' });
    
    const response = await api.post('/chat.sendMessage', {
      message: {
        rid: roomId,
        msg: message,
      },
    }, {
      headers: getAuthHeaders(authToken, userId),
    });
    
    console.log('sendMessage API response:', response.data);
    
    // The API response might be nested, let's check the structure
    let messageData = response.data;
    
    // If response.data has a 'message' property, use that
    if (response.data.message) {
      messageData = response.data.message;
    }
    
    // Ensure we have a proper message object
    if (!messageData._id) {
      console.error('Invalid message data from API:', response.data);
      throw new Error('Invalid message response from server');
    }
    
    // Use the actual message data from the server response
    const formattedMessage = {
      ...messageData,
      rid: roomId,
      msg: message,
      ts: messageData.ts || new Date().toISOString(),
      u: messageData.u || {
        _id: userId,
        username: userInfo?.username || 'You',
        name: userInfo?.name || userInfo?.username || 'You'
      },
      _updatedAt: messageData._updatedAt || new Date().toISOString(),
      urls: messageData.urls || [],
      mentions: messageData.mentions || [],
      channels: messageData.channels || [],
      md: messageData.md || [
        {
          type: "PARAGRAPH",
          value: [
            {
              type: "PLAIN_TEXT",
              value: message
            }
          ]
        }
      ],
      // Add a flag to indicate this is a fresh message from server
      _isFresh: true
    };
    
    console.log('Formatted message:', formattedMessage);
    
    return {
      success: true,
      message: formattedMessage,
    };
  } catch (error) {
    console.error('sendMessage error:', error.response?.data || error.message);
    return {
      success: false,
      error: error.response?.data?.error || 'Failed to send message',
    };
  }
};

// Get room info
export const getRoomInfo = async (roomId, authToken, userId) => {
  try {
    const response = await api.get(`/rooms.info?roomId=${roomId}`, {
      headers: getAuthHeaders(authToken, userId),
    });
    return {
      success: true,
      room: response.data.room,
    };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.error || 'Failed to get room info',
    };
  }
};

// Set user status
export const setUserStatus = async (authToken, userId, statusData) => {
  try {
    const response = await api.post('/users.setStatus', {
      status: statusData.status,
      message: statusData.message || '',
    }, {
      headers: getAuthHeaders(authToken, userId),
    });
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.error || 'Failed to update status',
    };
  }
};

// Get all users
export const getUsers = async (authToken, userId) => {
  try {
    const response = await api.get('/users.list', {
      headers: getAuthHeaders(authToken, userId),
    });
    return {
      success: true,
      users: response.data.users || [],
    };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.error || 'Failed to get users',
    };
  }
};

// Get all channels
export const getChannels = async (authToken, userId) => {
  try {
    const response = await api.get('/channels.list', {
      headers: getAuthHeaders(authToken, userId),
    });
    return {
      success: true,
      channels: response.data.channels || [],
    };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.error || 'Failed to get channels',
    };
  }
};

// Create or get direct message room
export const createDirectMessage = async (username, authToken, userId) => {
  try {
    const response = await api.post('/im.create', {
      username: username,
    }, {
      headers: getAuthHeaders(authToken, userId),
    });
    return {
      success: true,
      room: response.data.room,
    };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.error || 'Failed to create direct message',
    };
  }
};

// Get user presence status
export const getUserPresence = async (userIds, authToken, userId) => {
  try {
    const userIdsParam = Array.isArray(userIds) ? userIds.join(',') : userIds;
    const response = await api.get(`/users.presence?userIds=${userIdsParam}`, {
      headers: getAuthHeaders(authToken, userId),
    });
    return {
      success: true,
      users: response.data.users || [],
    };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.error || 'Failed to get user presence',
    };
  }
};

// Get room info by ID
export const getRoomById = async (roomId, authToken, userId) => {
  try {
    const response = await api.get(`/rooms.info?roomId=${roomId}`, {
      headers: getAuthHeaders(authToken, userId),
    });
    return {
      success: true,
      room: response.data.room,
    };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.error || 'Failed to get room info',
    };
  }
};

// Logout
export const logout = async (authToken, userId) => {
  try {
    await api.post('/logout', {}, {
      headers: getAuthHeaders(authToken, userId),
    });
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.error || 'Logout failed',
    };
  }
};

