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
    console.log('pinMessage called with:', { messageId, authToken: !!authToken, userId });
    
    if (!messageId) {
      console.error('messageId is required for pinMessage');
      return {
        success: false,
        error: 'Message ID is required',
      };
    }
    
    const response = await api.post('/chat.pinMessage', {
      messageId: messageId,
    }, {
      headers: getAuthHeaders(authToken, userId),
    });
    
    console.log('pinMessage response:', response.data);
    
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    console.error('pinMessage error:', error.response?.data || error.message);
    return {
      success: false,
      error: error.response?.data?.error || 'Failed to pin message',
    };
  }
};

// Unpin a message
export const unpinMessage = async (messageId, authToken, userId) => {
  try {
    console.log('unpinMessage called with:', { messageId, authToken: !!authToken, userId });
    
    if (!messageId) {
      console.error('messageId is required for unpinMessage');
      return {
        success: false,
        error: 'Message ID is required',
      };
    }
    
    const response = await api.post('/chat.unPinMessage', {
      messageId: messageId,
    }, {
      headers: getAuthHeaders(authToken, userId),
    });
    
    console.log('unpinMessage response:', response.data);
    
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    console.error('unpinMessage error:', error.response?.data || error.message);
    return {
      success: false,
      error: error.response?.data?.error || 'Failed to unpin message',
    };
  }
};

// Get pinned messages for a room
export const getPinnedMessages = async (roomId, authToken, userId, count = 50, offset = 0) => {
  try {
    console.log('Fetching pinned messages for room:', roomId);
    
    // Try the chat.getPinnedMessages endpoint first
    let response;
    try {
      console.log('Trying chat.getPinnedMessages endpoint...');
      response = await api.get(`/chat.getPinnedMessages?roomId=${roomId}&count=${count}&offset=${offset}`, {
        headers: getAuthHeaders(authToken, userId),
      });
      console.log('chat.getPinnedMessages response:', response.data);
    } catch (chatError) {
      console.log('chat.getPinnedMessages failed, trying rooms.getPinnedMessages...');
      console.log('Chat error:', chatError.response?.data);
      
      // Fallback to rooms.getPinnedMessages
      response = await api.get(`/rooms.getPinnedMessages?roomId=${roomId}&count=${count}&offset=${offset}`, {
        headers: getAuthHeaders(authToken, userId),
      });
      console.log('rooms.getPinnedMessages response:', response.data);
    }
    
    console.log('Final API response:', response.data);
    console.log('Response status:', response.status);
    
    // Handle different response structures
    const messages = response.data.messages || response.data.pinned || [];
    const responseCount = response.data.count || response.data.total || messages.length;
    const total = response.data.total || messages.length;
    
    console.log('Parsed messages:', messages);
    console.log('Parsed count:', responseCount);
    console.log('Parsed total:', total);
    
    return {
      success: true,
      messages: messages,
      count: responseCount,
      total: total,
    };
  } catch (error) {
    console.error('Error fetching pinned messages:', error);
    console.error('Error response:', error.response?.data);
    console.error('Error status:', error.response?.status);
    
    return {
      success: false,
      error: error.response?.data?.error || error.response?.data?.message || 'Failed to get pinned messages',
    };
  }
};

// Get pinned messages count for a room
export const getPinnedMessagesCount = async (roomId, authToken, userId) => {
  try {
    console.log('Fetching pinned messages count for room:', roomId);
    
    // Try the chat.getPinnedMessages endpoint first
    let response;
    try {
      console.log('Trying chat.getPinnedMessages endpoint for count...');
      response = await api.get(`/chat.getPinnedMessages?roomId=${roomId}&count=1&offset=0`, {
        headers: getAuthHeaders(authToken, userId),
      });
      console.log('chat.getPinnedMessages count response:', response.data);
    } catch (chatError) {
      console.log('chat.getPinnedMessages failed for count, trying rooms.getPinnedMessages...');
      console.log('Chat count error:', chatError.response?.data);
      
      // Fallback to rooms.getPinnedMessages
      response = await api.get(`/rooms.getPinnedMessages?roomId=${roomId}&count=1&offset=0`, {
        headers: getAuthHeaders(authToken, userId),
      });
      console.log('rooms.getPinnedMessages count response:', response.data);
    }
    
    console.log('Final count API response:', response.data);
    
    const count = response.data.total || response.data.count || 0;
    
    return {
      success: true,
      count: count,
    };
  } catch (error) {
    console.error('Error fetching pinned messages count:', error);
    console.error('Error response:', error.response?.data);
    
    return {
      success: false,
      error: error.response?.data?.error || error.response?.data?.message || 'Failed to get pinned messages count',
    };
  }
};
