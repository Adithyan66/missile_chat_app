import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import presenceReducer from './presenceSlice';
import pinnedReducer from './pinnedSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    presence: presenceReducer,
    pinned: pinnedReducer,
  },
});

export default store;
