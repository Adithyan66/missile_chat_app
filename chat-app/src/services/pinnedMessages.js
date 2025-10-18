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

// Pin a message
export const pinMessage = async (messageId, authToken, userId) => {
  try {
    const response = await api.post('/chat.pinMessage', {
      messageId: messageId,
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
      error: error.response?.data?.error || 'Failed to pin message',
    };
  }
};

// Unpin a message
export const unpinMessage = async (messageId, authToken, userId) => {
  try {
    const response = await api.post('/chat.unPinMessage', {
      messageId: messageId,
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
      error: error.response?.data?.error || 'Failed to unpin message',
    };
  }
};

// Get pinned messages for a room
export const getPinnedMessages = async (roomId, authToken, userId, count = 50, offset = 0) => {
  try {
    const response = await api.get(`/chat.getPinnedMessages?roomId=${roomId}&count=${count}&offset=${offset}`, {
      headers: getAuthHeaders(authToken, userId),
    });
    
    return {
      success: true,
      messages: response.data.messages || [],
      count: response.data.count || 0,
      total: response.data.total || 0,
    };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.error || 'Failed to get pinned messages',
    };
  }
};

// Get pinned messages count for a room
export const getPinnedMessagesCount = async (roomId, authToken, userId) => {
  try {
    const response = await api.get(`/chat.getPinnedMessages?roomId=${roomId}&count=1&offset=0`, {
      headers: getAuthHeaders(authToken, userId),
    });
    
    return {
      success: true,
      count: response.data.total || 0,
    };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.error || 'Failed to get pinned messages count',
    };
  }
};
