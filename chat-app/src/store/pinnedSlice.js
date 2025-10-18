import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  pinnedMessages: {}, // roomId -> array of pinned messages
  pinnedCounts: {}, // roomId -> count of pinned messages
  loading: false,
  error: null,
  showPinnedView: false,
  currentRoomId: null,
};

const pinnedSlice = createSlice({
  name: 'pinned',
  initialState,
  reducers: {
    setPinnedMessages: (state, action) => {
      const { roomId, messages } = action.payload;
      state.pinnedMessages[roomId] = messages;
    },
    setPinnedCount: (state, action) => {
      const { roomId, count } = action.payload;
      state.pinnedCounts[roomId] = count;
    },
    addPinnedMessage: (state, action) => {
      const { roomId, message } = action.payload;
      if (!state.pinnedMessages[roomId]) {
        state.pinnedMessages[roomId] = [];
      }
      // Check if message is already pinned to avoid duplicates
      const existingIndex = state.pinnedMessages[roomId].findIndex(m => m._id === message._id);
      if (existingIndex === -1) {
        state.pinnedMessages[roomId].unshift(message);
        state.pinnedCounts[roomId] = (state.pinnedCounts[roomId] || 0) + 1;
      }
    },
    removePinnedMessage: (state, action) => {
      const { roomId, messageId } = action.payload;
      if (state.pinnedMessages[roomId]) {
        state.pinnedMessages[roomId] = state.pinnedMessages[roomId].filter(m => m._id !== messageId);
        state.pinnedCounts[roomId] = Math.max(0, (state.pinnedCounts[roomId] || 0) - 1);
      }
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    setShowPinnedView: (state, action) => {
      state.showPinnedView = action.payload;
    },
    setCurrentRoomId: (state, action) => {
      state.currentRoomId = action.payload;
    },
    clearPinnedMessages: (state) => {
      state.pinnedMessages = {};
      state.pinnedCounts = {};
      state.showPinnedView = false;
      state.currentRoomId = null;
    },
  },
});

export const {
  setPinnedMessages,
  setPinnedCount,
  addPinnedMessage,
  removePinnedMessage,
  setLoading,
  setError,
  setShowPinnedView,
  setCurrentRoomId,
  clearPinnedMessages,
} = pinnedSlice.actions;

export const selectPinnedMessages = (state) => state.pinned.pinnedMessages;
export const selectPinnedCounts = (state) => state.pinned.pinnedCounts;
export const selectPinnedLoading = (state) => state.pinned.loading;
export const selectPinnedError = (state) => state.pinned.error;
export const selectShowPinnedView = (state) => state.pinned.showPinnedView;
export const selectCurrentRoomId = (state) => state.pinned.currentRoomId;

export default pinnedSlice.reducer;
