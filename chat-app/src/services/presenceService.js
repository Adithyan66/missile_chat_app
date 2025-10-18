// import { store } from '../store/store';
// import { updateUserStatus } from '../store/authSlice';
// import { updateUserPresence, updateMultipleUsersPresence } from '../store/presenceSlice';
// import { getUserPresence } from './rocketchat';

// class PresenceService {
//   constructor() {
//     this.pollingInterval = null;
//     this.isPolling = false;
//     this.pollInterval = 2000; // 2 seconds
//     this.subscribers = new Map();
//     this.trackedUserIds = new Set();
//   }

//   // Start polling for user presence updates
//   startPolling() {
//     if (this.isPolling) {
//       console.log('Presence polling already active');
//       return;
//     }

//     console.log('Starting presence polling every', this.pollInterval, 'ms');
//     this.isPolling = true;
    
//     // Start polling immediately
//     this.pollPresence();
    
//     // Set up interval
//     this.pollingInterval = setInterval(() => {
//       this.pollPresence();
//     }, this.pollInterval);
//   }

//   // Stop polling
//   stopPolling() {
//     if (this.pollingInterval) {
//       clearInterval(this.pollingInterval);
//       this.pollingInterval = null;
//     }
//     this.isPolling = false;
//     console.log('Stopped presence polling');
//   }

//   // Add user IDs to track
//   addUsersToTrack(userIds) {
//     const userIdArray = Array.isArray(userIds) ? userIds : [userIds];
//     userIdArray.forEach(id => this.trackedUserIds.add(id));
//     console.log('Added users to track:', userIdArray);
//   }

//   // Remove user IDs from tracking
//   removeUsersFromTrack(userIds) {
//     const userIdArray = Array.isArray(userIds) ? userIds : [userIds];
//     userIdArray.forEach(id => this.trackedUserIds.delete(id));
//     console.log('Removed users from tracking:', userIdArray);
//   }

//   // Subscribe to presence updates
//   subscribe(callback) {
//     const subscriptionId = `presence-${Date.now()}-${Math.random()}`;
//     this.subscribers.set(subscriptionId, callback);
//     console.log('Subscribed to presence updates:', subscriptionId);
//     return subscriptionId;
//   }

//   // Unsubscribe from presence updates
//   unsubscribe(subscriptionId) {
//     if (this.subscribers.has(subscriptionId)) {
//       this.subscribers.delete(subscriptionId);
//       console.log('Unsubscribed from presence updates:', subscriptionId);
//     }
//   }

//   // Poll presence for all tracked users
//   async pollPresence() {
//     if (this.trackedUserIds.size === 0) {
//       return;
//     }

//     const state = store.getState();
//     const { authToken, userId } = state.auth;
    
//     if (!authToken || !userId) {
//       console.warn('No auth credentials available for presence polling');
//       return;
//     }

//     try {
//       const userIds = Array.from(this.trackedUserIds);
//       const result = await getUserPresence(userIds, authToken, userId);
      
//       if (result.success) {
//         this.processPresenceUpdates(result.users);
//       } else {
//         console.error('Failed to fetch presence data:', result.error);
//       }
//     } catch (error) {
//       console.error('Error polling presence:', error);
//     }
//   }

//   // Process presence updates and notify subscribers
//   processPresenceUpdates(users) {
//     if (!users || users.length === 0) {
//       return;
//     }

//     console.log('Processing presence updates for', users.length, 'users');

//     // Update Redux store with all user presence data
//     store.dispatch(updateMultipleUsersPresence(users));

//     users.forEach(user => {
//       const { _id, status, statusText, username, name } = user;
      
//       if (!_id || !status) {
//         return;
//       }

//       console.log('User presence update:', { 
//         userId: _id, 
//         username: username || name, 
//         status, 
//         statusText 
//       });

//       // Update current user status in auth slice if it's the current user
//       const state = store.getState();
//       if (_id === state.auth.userId) {
//         store.dispatch(updateUserStatus({
//           status: status,
//           statusText: statusText || ''
//         }));
//         console.log('Updated current user status in Redux');
//       }

//       // Update individual user presence in presence slice
//       store.dispatch(updateUserPresence({
//         _id: _id,
//         username: username || name,
//         name: name || username,
//         status: status,
//         statusText: statusText || '',
//         isDND: status === 'busy'
//       }));

//       // Notify all subscribers
//       this.subscribers.forEach((callback, subscriptionId) => {
//         try {
//           callback({
//             _id: _id,
//             username: username || name,
//             status: status,
//             statusText: statusText || '',
//             isDND: status === 'busy'
//           });
//         } catch (error) {
//           console.error('Error in presence subscriber callback:', subscriptionId, error);
//         }
//       });
//     });
//   }

//   // Get current status of tracked users
//   async getCurrentPresence() {
//     if (this.trackedUserIds.size === 0) {
//       return [];
//     }

//     const state = store.getState();
//     const { authToken, userId } = state.auth;
    
//     if (!authToken || !userId) {
//       throw new Error('No auth credentials available');
//     }

//     const userIds = Array.from(this.trackedUserIds);
//     const result = await getUserPresence(userIds, authToken, userId);
    
//     if (result.success) {
//       return result.users;
//     } else {
//       throw new Error(result.error || 'Failed to get current presence');
//     }
//   }

//   // Update polling interval
//   setPollInterval(intervalMs) {
//     this.pollInterval = intervalMs;
//     console.log('Updated polling interval to', intervalMs, 'ms');
    
//     // Restart polling with new interval if currently active
//     if (this.isPolling) {
//       this.stopPolling();
//       this.startPolling();
//     }
//   }

//   // Get service status
//   getStatus() {
//     return {
//       isPolling: this.isPolling,
//       pollInterval: this.pollInterval,
//       trackedUsers: Array.from(this.trackedUserIds),
//       subscribers: this.subscribers.size
//     };
//   }

//   // Clean up all resources
//   cleanup() {
//     this.stopPolling();
//     this.subscribers.clear();
//     this.trackedUserIds.clear();
//     console.log('Presence service cleaned up');
//   }
// }

// // Create singleton instance
// const presenceService = new PresenceService();

// export default presenceService;













import { store } from '../store/store';
import { updateUserStatus } from '../store/authSlice';
import { updateUserPresence, updateMultipleUsersPresence } from '../store/presenceSlice';
import { getUserPresence } from './rocketchat';


class PresenceService {
  constructor() {
    this.pollingInterval = null;
    this.isPolling = false;
    this.pollInterval = 2000; // 2 seconds
    this.subscribers = new Map();
    this.trackedUserIds = new Set();
  }


  // Start polling for user presence updates
  startPolling() {
    if (this.isPolling) {
      console.log('Presence polling already active');
      return;
    }


    console.log('Starting presence polling every', this.pollInterval, 'ms');
    this.isPolling = true;
    
    // Start polling immediately
    this.pollPresence();
    
    // Set up interval
    this.pollingInterval = setInterval(() => {
      this.pollPresence();
    }, this.pollInterval);
  }


  // Stop polling
  stopPolling() {
    if (this.pollingInterval) {
      clearInterval(this.pollingInterval);
      this.pollingInterval = null;
    }
    this.isPolling = false;
    console.log('Stopped presence polling');
  }


  // Add user IDs to track
  addUsersToTrack(userIds) {
    const userIdArray = Array.isArray(userIds) ? userIds : [userIds];
    userIdArray.forEach(id => this.trackedUserIds.add(id));
    console.log('Added users to track:', userIdArray);
  }


  // Remove user IDs from tracking
  removeUsersFromTrack(userIds) {
    const userIdArray = Array.isArray(userIds) ? userIds : [userIds];
    userIdArray.forEach(id => this.trackedUserIds.delete(id));
    console.log('Removed users from tracking:', userIdArray);
  }


  // Subscribe to presence updates
  subscribe(callback) {
    const subscriptionId = `presence-${Date.now()}-${Math.random()}`;
    this.subscribers.set(subscriptionId, callback);
    console.log('Subscribed to presence updates:', subscriptionId);
    return subscriptionId;
  }


  // Unsubscribe from presence updates
  unsubscribe(subscriptionId) {
    if (this.subscribers.has(subscriptionId)) {
      this.subscribers.delete(subscriptionId);
      console.log('Unsubscribed from presence updates:', subscriptionId);
    }
  }


  // Poll presence for all tracked users
  async pollPresence() {
    if (this.trackedUserIds.size === 0) {
      return;
    }


    const state = store.getState();
    const { authToken, userId } = state.auth;
    
    if (!authToken || !userId) {
      console.warn('No auth credentials available for presence polling');
      return;
    }


    try {
      const userIds = Array.from(this.trackedUserIds);
      const result = await getUserPresence(userIds, authToken, userId);
      
      if (result.success) {
        this.processPresenceUpdates(result.users);
      } else {
        console.error('Failed to fetch presence data:', result.error);
      }
    } catch (error) {
      console.error('Error polling presence:', error);
    }
  }


  // Process presence updates and notify subscribers
  processPresenceUpdates(users) {
    if (!users || users.length === 0) {
      return;
    }


    console.log('Processing presence updates for', users.length, 'users');


    // Update Redux store with all user presence data
    store.dispatch(updateMultipleUsersPresence(users));


    users.forEach(user => {
      const { _id, status, statusText, username, name } = user;
      
      if (!_id || !status) {
        return;
      }


      console.log('User presence update:', { 
        userId: _id, 
        username: username || name, 
        status, 
        statusText 
      });


      // Update current user status in auth slice if it's the current user
      const state = store.getState();
      if (_id === state.auth.userId) {
        store.dispatch(updateUserStatus({
          status: status,
          statusText: statusText || ''
        }));
        console.log('Updated current user status in Redux');
      }


      // Update individual user presence in presence slice
      store.dispatch(updateUserPresence({
        _id: _id,
        username: username || name,
        name: name || username,
        status: status,
        statusText: statusText || '',
        isDND: status === 'busy'
      }));


      // Notify all subscribers
      this.subscribers.forEach((callback, subscriptionId) => {
        try {
          callback({
            _id: _id,
            username: username || name,
            status: status,
            statusText: statusText || '',
            isDND: status === 'busy'
          });
        } catch (error) {
          console.error('Error in presence subscriber callback:', subscriptionId, error);
        }
      });
    });
  }


  // Get current status of tracked users
  async getCurrentPresence() {
    if (this.trackedUserIds.size === 0) {
      return [];
    }


    const state = store.getState();
    const { authToken, userId } = state.auth;
    
    if (!authToken || !userId) {
      throw new Error('No auth credentials available');
    }


    const userIds = Array.from(this.trackedUserIds);
    const result = await getUserPresence(userIds, authToken, userId);
    
    if (result.success) {
      return result.users;
    } else {
      throw new Error(result.error || 'Failed to get current presence');
    }
  }


  // Update polling interval
  setPollInterval(intervalMs) {
    this.pollInterval = intervalMs;
    console.log('Updated polling interval to', intervalMs, 'ms');
    
    // Restart polling with new interval if currently active
    if (this.isPolling) {
      this.stopPolling();
      this.startPolling();
    }
  }


  // Get service status
  getStatus() {
    return {
      isPolling: this.isPolling,
      pollInterval: this.pollInterval,
      trackedUsers: Array.from(this.trackedUserIds),
      subscribers: this.subscribers.size
    };
  }


  // Clean up all resources
  cleanup() {
    this.stopPolling();
    this.subscribers.clear();
    this.trackedUserIds.clear();
    console.log('Presence service cleaned up');
  }
}


// Create singleton instance
const presenceService = new PresenceService();


export default presenceService;




