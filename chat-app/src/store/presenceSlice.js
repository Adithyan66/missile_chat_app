import { createSlice } from '@reduxjs/toolkit';

// Initial state
const initialState = {
  users: {}, // userId -> user presence data
  loading: false,
  error: null,
  lastUpdated: null,
};

// Presence slice
const presenceSlice = createSlice({
  name: 'presence',
  initialState,
  reducers: {
    // Update user presence data
    updateUserPresence: (state, action) => {
      const { _id, status, statusText, username, name, isDND } = action.payload;
      
      if (_id) {
        state.users[_id] = {
          _id,
          status,
          statusText: statusText || '',
          username: username || name,
          name: name || username,
          isDND: isDND || status === 'busy',
          lastUpdated: Date.now(),
        };
        state.lastUpdated = Date.now();
      }
    },

    // Update multiple users at once
    updateMultipleUsersPresence: (state, action) => {
      const users = action.payload;
      users.forEach(user => {
        if (user._id) {
          state.users[user._id] = {
            _id: user._id,
            status: user.status,
            statusText: user.statusText || '',
            username: user.username || user.name,
            name: user.name || user.username,
            isDND: user.isDND || user.status === 'busy',
            lastUpdated: Date.now(),
          };
        }
      });
      state.lastUpdated = Date.now();
    },

    // Set loading state
    setPresenceLoading: (state, action) => {
      state.loading = action.payload;
    },

    // Set error state
    setPresenceError: (state, action) => {
      state.error = action.payload;
    },

    // Clear all presence data
    clearPresenceData: (state) => {
      state.users = {};
      state.loading = false;
      state.error = null;
      state.lastUpdated = null;
    },

    // Remove specific user from presence tracking
    removeUserPresence: (state, action) => {
      const userId = action.payload;
      if (state.users[userId]) {
        delete state.users[userId];
      }
    },

    // Update specific user status
    updateUserStatus: (state, action) => {
      const { userId, status, statusText } = action.payload;
      if (state.users[userId]) {
        state.users[userId].status = status;
        state.users[userId].statusText = statusText || '';
        state.users[userId].isDND = status === 'busy';
        state.users[userId].lastUpdated = Date.now();
        state.lastUpdated = Date.now();
      }
    },
  },
});

export const {
  updateUserPresence,
  updateMultipleUsersPresence,
  setPresenceLoading,
  setPresenceError,
  clearPresenceData,
  removeUserPresence,
  updateUserStatus,
} = presenceSlice.actions;

// Selectors
export const selectAllUsersPresence = (state) => state.presence.users;
export const selectUserPresence = (userId) => (state) => state.presence.users[userId];
export const selectPresenceLoading = (state) => state.presence.loading;
export const selectPresenceError = (state) => state.presence.error;
export const selectPresenceLastUpdated = (state) => state.presence.lastUpdated;

// Selector to get users by status
export const selectUsersByStatus = (status) => (state) => {
  return Object.values(state.presence.users).filter(user => user.status === status);
};

// Selector to get DND users
export const selectDNDUsers = (state) => {
  return Object.values(state.presence.users).filter(user => user.isDND);
};

// Selector to get online users
export const selectOnlineUsers = (state) => {
  return Object.values(state.presence.users).filter(user => user.status === 'online');
};

// Selector to get offline users
export const selectOfflineUsers = (state) => {
  return Object.values(state.presence.users).filter(user => user.status === 'offline');
};

export default presenceSlice.reducer;
