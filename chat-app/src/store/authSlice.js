// import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// // Initial state
// const initialState = {
//   user: null,
//   authToken: null,
//   userId: null,
//   loading: true,
//   role : [null],
//   isAuthenticated: false,
// };

// // Async thunks
// export const initializeAuthThunk = createAsyncThunk(
//   'auth/initializeAuth',
//   async () => {
//     const token = localStorage.getItem('authToken');
//     const userId = localStorage.getItem('userId');
//     const userData = localStorage.getItem('user');

//     if (token && userId && userData) {
//       return {
//         authToken: token,
//         userId: userId,
//         user: JSON.parse(userData),
//       };
//     }
//     return null;
//   }
// );

// export const loginThunk = createAsyncThunk(
//   'auth/login',
//   async (authData) => {
//     const { authToken, userId, user } = authData;
    
//     // Store in localStorage
//     localStorage.setItem('authToken', authToken);
//     localStorage.setItem('userId', userId);
//     localStorage.setItem('user', JSON.stringify(user));
    
//     return { authToken, userId, user };
//   }
// );

// export const logoutThunk = createAsyncThunk(
//   'auth/logout',
//   async () => {
//     // Clear localStorage
//     localStorage.removeItem('authToken');
//     localStorage.removeItem('userId');
//     localStorage.removeItem('user');
//   }
// );

// // Auth slice
// const authSlice = createSlice({
//   name: 'auth',
//   initialState,
//   reducers: {
//     setCredentials: (state, action) => {
//       const { authToken, userId, user } = action.payload;
//       state.authToken = authToken;
//       state.userId = userId;
//       state.user = user;
//       state.role = action.payload.me.roles
//       state.isAuthenticated = !!authToken;
//     },
//     clearCredentials: (state) => {
//       state.user = null;
//       state.authToken = null;
//       state.userId = null;
//       state.isAuthenticated = false;
//     },
//     setLoading: (state, action) => {
//       state.loading = action.payload;
//     },
//   },
//   extraReducers: (builder) => {
//     builder
//       // Initialize auth
//       .addCase(initializeAuthThunk.pending, (state) => {
//         state.loading = true;
//       })
//       .addCase(initializeAuthThunk.fulfilled, (state, action) => {
//         state.loading = false;
//         if (action.payload) {
//           const { authToken, userId, user } = action.payload;
//           state.authToken = authToken;
//           state.userId = userId;
//           state.user = user;
//           state.isAuthenticated = true;
//         }
//       })
//       .addCase(initializeAuthThunk.rejected, (state) => {
//         state.loading = false;
//       })
//       // Login
//       .addCase(loginThunk.fulfilled, (state, action) => {
//         const { authToken, userId, user } = action.payload;
//         state.authToken = authToken;
//         state.userId = userId;
//         state.user = user;
//         state.isAuthenticated = true;
//       })
//       // Logout
//       .addCase(logoutThunk.fulfilled, (state) => {
//         state.user = null;
//         state.authToken = null;
//         state.userId = null;
//         state.isAuthenticated = false;
//       });
//   },
// });

// export const { setCredentials, clearCredentials, setLoading } = authSlice.actions;

// // Selectors
// export const selectAuth = (state) => state.auth;
// export const selectUser = (state) => state.auth.user;
// export const selectAuthToken = (state) => state.auth.authToken;
// export const selectUserId = (state) => state.auth.userId;
// export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;
// export const selectAuthLoading = (state) => state.auth.loading;

// export default authSlice.reducer;




















import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Initial state
const initialState = {
  user: null,
  authToken: null,
  userId: null,
  loading: true,
  roles: [], // Changed from role: [null] to roles: []
  isAuthenticated: false,
};

// Async thunks
export const initializeAuthThunk = createAsyncThunk(
  'auth/initializeAuth',
  async () => {
    const token = localStorage.getItem('authToken');
    const userId = localStorage.getItem('userId');
    const userData = localStorage.getItem('user');
    const userRoles = localStorage.getItem('roles'); // Add roles to localStorage
    const userStatus = localStorage.getItem('userStatus');
    const userStatusText = localStorage.getItem('userStatusText');

    if (token && userId && userData) {
      const user = JSON.parse(userData);
      
      // Restore user status if available
      if (userStatus) {
        user.status = userStatus;
      }
      if (userStatusText) {
        user.statusText = userStatusText;
      }
      
      return {
        authToken: token,
        userId: userId,
        user: user,
        roles: userRoles ? JSON.parse(userRoles) : [],
      };
    }
    return null;
  }
);

export const loginThunk = createAsyncThunk(
  'auth/login',
  async (authData) => {
    const { authToken, userId, user, roles } = authData;
    
    // Store in localStorage
    localStorage.setItem('authToken', authToken);
    localStorage.setItem('userId', userId);
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('roles', JSON.stringify(roles)); // Store roles
    
    // Store user status for persistence
    if (user.status) {
      localStorage.setItem('userStatus', user.status);
    }
    if (user.statusText) {
      localStorage.setItem('userStatusText', user.statusText);
    }
    
    return { authToken, userId, user, roles };
  }
);

export const logoutThunk = createAsyncThunk(
  'auth/logout',
  async () => {
    // Clear localStorage
    localStorage.removeItem('authToken');
    localStorage.removeItem('userId');
    localStorage.removeItem('user');
    localStorage.removeItem('roles');
    localStorage.removeItem('userStatus');
    localStorage.removeItem('userStatusText');
  }
);

export const googleOAuthLoginThunk = createAsyncThunk(
  'auth/googleOAuthLogin',
  async (accessToken, { rejectWithValue }) => {
    try {
      // Import the googleOAuthLogin function dynamically to avoid circular dependencies
      const { googleOAuthLogin } = await import('../services/rocketchat');
      
      const result = await googleOAuthLogin(accessToken);
      
      if (result.success) {
        const { authToken, userId, user, roles } = result;
        
        // Store in localStorage
        localStorage.setItem('authToken', authToken);
        localStorage.setItem('userId', userId);
        localStorage.setItem('user', JSON.stringify(user));
        localStorage.setItem('roles', JSON.stringify(roles));
        
        // Store user status if available
        if (user.status) {
          localStorage.setItem('userStatus', user.status);
        }
        if (user.statusText) {
          localStorage.setItem('userStatusText', user.statusText);
        }
        
        return { authToken, userId, user, roles };
      } else {
        return rejectWithValue(result.error || 'Google OAuth login failed');
      }
    } catch (error) {
      return rejectWithValue(error.message || 'Google OAuth login failed');
    }
  }
);

// Auth slice
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      const { authToken, userId, user, roles } = action.payload;
      state.authToken = authToken;
      state.userId = userId;
      state.user = user;
      state.roles = roles || [];
      state.isAuthenticated = !!authToken;
    },
    clearCredentials: (state) => {
      state.user = null;
      state.authToken = null;
      state.userId = null;
      state.roles = [];
      state.isAuthenticated = false;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    updateUserStatus: (state, action) => {
      if (state.user) {
        state.user.status = action.payload.status;
        state.user.statusText = action.payload.statusText || state.user.statusText;
        
        // Persist status to localStorage
        localStorage.setItem('userStatus', action.payload.status);
        if (action.payload.statusText) {
          localStorage.setItem('userStatusText', action.payload.statusText);
        }
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Initialize auth
      .addCase(initializeAuthThunk.pending, (state) => {
        state.loading = true;
      })
      .addCase(initializeAuthThunk.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload) {
          const { authToken, userId, user, roles } = action.payload;
          state.authToken = authToken;
          state.userId = userId;
          state.user = user;
          state.roles = roles || [];
          state.isAuthenticated = true;
        }
      })
      .addCase(initializeAuthThunk.rejected, (state) => {
        state.loading = false;
      })
      // Login
      .addCase(loginThunk.fulfilled, (state, action) => {
        const { authToken, userId, user, roles } = action.payload;
        state.authToken = authToken;
        state.userId = userId;
        state.user = user;
        state.roles = roles || [];
        state.isAuthenticated = true;
      })
      // Logout
      .addCase(logoutThunk.fulfilled, (state) => {
        state.user = null;
        state.authToken = null;
        state.userId = null;
        state.roles = [];
        state.isAuthenticated = false;
      })
      // Google OAuth Login
      .addCase(googleOAuthLoginThunk.pending, (state) => {
        state.loading = true;
      })
      .addCase(googleOAuthLoginThunk.fulfilled, (state, action) => {
        state.loading = false;
        const { authToken, userId, user, roles } = action.payload;
        state.authToken = authToken;
        state.userId = userId;
        state.user = user;
        state.roles = roles || [];
        state.isAuthenticated = true;
      })
      .addCase(googleOAuthLoginThunk.rejected, (state, action) => {
        state.loading = false;
        state.isAuthenticated = false;
      });
  },
});

export const { setCredentials, clearCredentials, setLoading, updateUserStatus } = authSlice.actions;

// Selectors
export const selectAuth = (state) => state.auth;
export const selectUser = (state) => state.auth.user;
export const selectAuthToken = (state) => state.auth.authToken;
export const selectUserId = (state) => state.auth.userId;
export const selectRoles = (state) => state.auth.roles;
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;
export const selectAuthLoading = (state) => state.auth.loading;

export default authSlice.reducer;
