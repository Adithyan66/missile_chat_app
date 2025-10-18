// import { store } from '../store/store';
// import { updateUserStatus } from '../store/authSlice';

// class WebSocketService {
//   constructor() {
//     this.ws = null;
//     this.isConnected = false;
//     this.reconnectAttempts = 0;
//     this.maxReconnectAttempts = 5;
//     this.reconnectInterval = 3000;
//     this.subscriptions = new Map();
//     this.messageId = 0;
//   }

//   connect() {
//     const baseUrl = import.meta.env.VITE_ROCKETCHAT_URL;
//     const wsUrl = baseUrl.replace(/^https?:\/\//, 'ws://').replace(/^https:\/\//, 'wss://') + '/websocket';
    
//     console.log('Connecting to WebSocket:', wsUrl);
    
//     try {
//       this.ws = new WebSocket(wsUrl);
      
//       this.ws.onopen = () => {
//         console.log('WebSocket connected');
//         this.isConnected = true;
//         this.reconnectAttempts = 0;
//         this.initializeConnection();
//       };

//       this.ws.onmessage = (event) => {
//         this.handleMessage(event);
//       };

//       this.ws.onclose = (event) => {
//         console.log('WebSocket disconnected:', event.code, event.reason);
//         this.isConnected = false;
//         this.handleReconnect();
//       };

//       this.ws.onerror = (error) => {
//         console.error('WebSocket error:', error);
//       };
//     } catch (error) {
//       console.error('Failed to create WebSocket connection:', error);
//       this.handleReconnect();
//     }
//   }

//   initializeConnection() {
//     if (!this.isConnected) return;

//     // Send initial connection message
//     this.sendMessage({
//       msg: 'connect',
//       version: '1',
//       support: ['1', 'pre2', 'pre1']
//     });
//   }

//   sendMessage(message) {
//     if (this.ws && this.ws.readyState === WebSocket.OPEN) {
//       const messageWithId = {
//         ...message,
//         id: this.messageId++
//       };
//       this.ws.send(JSON.stringify(messageWithId));
//       return messageWithId.id;
//     } else {
//       console.warn('WebSocket not connected, cannot send message:', message);
//       return null;
//     }
//   }

//   handleMessage(event) {
//     try {
//       const data = JSON.parse(event.data);
      
//       switch (data.msg) {
//         case 'connected':
//           console.log('WebSocket connected successfully');
//           this.setupUserStatusSubscription();
//           break;
          
//         case 'changed':
//           this.handleStatusChange(data);
//           break;
          
//         case 'ping':
//           this.sendMessage({ msg: 'pong' });
//           break;
          
//         default:
//           console.log('Unhandled WebSocket message:', data);
//       }
//     } catch (error) {
//       console.error('Error parsing WebSocket message:', error);
//     }
//   }

//   // Enhanced WebSocket listener for status changes
//   setupStatusListener() {
//     if (this.ws) {
//       this.ws.onmessage = (event) => {
//         const data = JSON.parse(event.data);
        
//         if (data.collection === 'stream-user-presence') {
//           const statusUpdate = data.fields.args[0];
          
//           if (statusUpdate.status === 'busy') {
//             // User enabled DND
//             this.showDNDIndicator(true, statusUpdate);
//           } else {
//             // User disabled DND
//             this.showDNDIndicator(false, statusUpdate);
//           }
//         }
//       };
//     }
//   }

//   showDNDIndicator(isDND, statusUpdate) {
//     // Notify all subscribers about DND status change
//     this.subscriptions.forEach((subscription, key) => {
//       if (key.startsWith('user-status-') && subscription.callback) {
//         subscription.callback({
//           _id: statusUpdate.id,
//           status: statusUpdate.status,
//           statusText: statusUpdate.statusText || '',
//           isDND: isDND
//         });
//       }
//     });
//   }

//   setupUserStatusSubscription() {
//     const state = store.getState();
//     const userId = state.auth.userId;
    
//     if (!userId) {
//       console.warn('No user ID available for status subscription');
//       return;
//     }

//     // Subscribe to user status changes
//     const subscriptionId = this.sendMessage({
//       msg: 'sub',
//       id: 'user-status-subscription',
//       name: 'stream-user-presence',
//       params: [{ userIds: [userId] }]
//     });

//     if (subscriptionId) {
//       this.subscriptions.set('user-status', subscriptionId);
//       console.log('Subscribed to user status changes');
//     }
//   }

//   subscribeToUserStatuses(userIds, callback) {
//     if (!this.isConnected) {
//       console.warn('WebSocket not connected, cannot subscribe to user statuses');
//       return;
//     }

//     const subscriptionId = this.sendMessage({
//       msg: 'sub',
//       id: `user-status-${Date.now()}`,
//       name: 'stream-user-presence',
//       params: [{ userIds: userIds }]
//     });

//     if (subscriptionId) {
//       this.subscriptions.set(`user-status-${subscriptionId}`, { id: subscriptionId, callback });
//       console.log('Subscribed to user statuses for:', userIds);
//     }
//   }

//   handleStatusChange(data) {
//     if (data.collection === 'stream-user-presence' && data.fields) {
//       const { eventName, args } = data.fields;
      
//       if (eventName === 'Users:NameChanged' && args && args.length > 0) {
//         const userData = args[0];
//         const { id, status, statusText } = userData;
        
//         console.log('User status changed:', { id, status, statusText });
        
//         // Check if this is the current user's status change
//         const state = store.getState();
//         if (id === state.auth.userId) {
//           // Update Redux store with new status for current user
//           store.dispatch(updateUserStatus({
//             status: status,
//             statusText: statusText || ''
//           }));
//         }
        
//         // Notify all subscribers about this user's status change
//         this.subscriptions.forEach((subscription, key) => {
//           if (key.startsWith('user-status-') && subscription.callback) {
//             subscription.callback({
//               _id: id,
//               status: status,
//               statusText: statusText || ''
//             });
//           }
//         });
//       }
//     }
//   }

//   handleReconnect() {
//     if (this.reconnectAttempts < this.maxReconnectAttempts) {
//       this.reconnectAttempts++;
//       console.log(`Attempting to reconnect (${this.reconnectAttempts}/${this.maxReconnectAttempts})...`);
      
//       setTimeout(() => {
//         this.connect();
//       }, this.reconnectInterval);
//     } else {
//       console.error('Max reconnection attempts reached. WebSocket connection failed.');
//     }
//   }

//   disconnect() {
//     if (this.ws) {
//       this.ws.close();
//       this.ws = null;
//     }
//     this.isConnected = false;
//     this.subscriptions.clear();
//   }

//   // Enhanced DND toggle function
//   async toggleDNDMode(enable, message = "") {
//     const state = store.getState();
//     const { authToken, userId } = state.auth;
    
//     if (!authToken || !userId) {
//       console.warn('No auth token or user ID available');
//       return { success: false, error: 'No auth credentials' };
//     }

//     const status = enable ? "busy" : "online";
//     const statusMessage = enable ? 
//       message || "Do not disturb" : 
//       "Available";

//     try {
//       const response = await fetch(`${import.meta.env.VITE_ROCKETCHAT_URL}/api/v1/users.setStatus`, {
//         method: 'POST',
//         headers: {
//           'X-Auth-Token': authToken,
//           'X-User-Id': userId,
//           'Content-Type': 'application/json'
//         },
//         body: JSON.stringify({
//           status: status,
//           message: statusMessage
//         })
//       });

//       const data = await response.json();
      
//       if (data.success) {
//         console.log('DND status updated successfully');
//         // Update Redux store immediately
//         store.dispatch(updateUserStatus({
//           status: status,
//           statusText: statusMessage
//         }));
        
//         // Set auto-clear timer if DND is enabled
//         if (enable) {
//           this.setAutoClearTimer();
//         } else {
//           this.clearAutoClearTimer();
//         }
        
//         return { success: true, data };
//       } else {
//         console.error('Failed to update DND status:', data.error);
//         return { success: false, error: data.error };
//       }
//     } catch (error) {
//       console.error('Error updating DND status:', error);
//       return { success: false, error: error.message };
//     }
//   }

//   // Method to manually update user status (legacy)
//   updateUserStatus(status, statusText = '') {
//     return this.toggleDNDMode(status === 'busy', statusText);
//   }

//   // Auto-clear functionality
//   setAutoClearTimer(duration = 7200000) { // Default 2 hours
//     // Clear any existing timer
//     this.clearAutoClearTimer();
    
//     // Set auto-clear after specified duration
//     this.autoClearTimer = setTimeout(() => {
//       console.log('Auto-clearing DND mode after', duration / 1000 / 60, 'minutes');
//       this.toggleDNDMode(false);
//     }, duration);
//   }

//   clearAutoClearTimer() {
//     if (this.autoClearTimer) {
//       clearTimeout(this.autoClearTimer);
//       this.autoClearTimer = null;
//     }
//   }

//   // Method to get current user status
//   getCurrentUserStatus() {
//     const state = store.getState();
//     const { authToken, userId } = state.auth;
    
//     if (!authToken || !userId) {
//       console.warn('No auth token or user ID available');
//       return Promise.reject('No auth credentials');
//     }

//     return fetch(`${import.meta.env.VITE_ROCKETCHAT_URL}/api/v1/users.info?userId=${userId}`, {
//       headers: {
//         'X-Auth-Token': authToken,
//         'X-User-Id': userId,
//       }
//     })
//     .then(response => response.json())
//     .then(data => {
//       if (data.success) {
//         return data.user;
//       } else {
//         throw new Error(data.error || 'Failed to get user status');
//       }
//     });
//   }
// }

// // Create singleton instance
// const websocketService = new WebSocketService();

// export default websocketService;






















import { store } from '../store/store';
import { updateUserStatus } from '../store/authSlice';
import presenceService from './presenceService';

class WebSocketService {
  constructor() {
    this.ws = null;
    this.isConnected = false;
    this.isAuthenticated = false;
    this.reconnectAttempts = 0;
    this.maxReconnectAttempts = 5;
    this.reconnectInterval = 3000;
    this.subscriptions = new Map();
    this.messageId = 0;
    this.autoClearTimer = null;
  }

  connect() {
    const baseUrl = import.meta.env.VITE_ROCKETCHAT_URL;
    // Fixed protocol replacement
    const wsUrl = baseUrl.replace(/^http:\/\//, 'ws://').replace(/^https:\/\//, 'wss://') + '/websocket';
    
    console.log('Connecting to WebSocket:', wsUrl);
    
    try {
      this.ws = new WebSocket(wsUrl);
      
      this.ws.onopen = () => {
        console.log('WebSocket connected');
        this.isConnected = true;
        this.reconnectAttempts = 0;
        this.initializeConnection();
        // Start presence polling as backup for real-time updates
        this.startPresencePolling();
      };

      this.ws.onmessage = (event) => {
        this.handleMessage(event);
      };

      this.ws.onclose = (event) => {
        console.log('WebSocket disconnected:', event.code, event.reason);
        this.isConnected = false;
        this.isAuthenticated = false;
        this.handleReconnect();
      };

      this.ws.onerror = (error) => {
        console.error('WebSocket error:', error);
      };
    } catch (error) {
      console.error('Failed to create WebSocket connection:', error);
      this.handleReconnect();
    }
  }

  initializeConnection() {
    if (!this.isConnected) return;

    // Send initial connection message
    this.sendMessage({
      msg: 'connect',
      version: '1',
      support: ['1', 'pre2', 'pre1']
    });
  }

  authenticateConnection() {
    const state = store.getState();
    const { authToken, userId } = state.auth;
    
    if (authToken && userId) {
      console.log('Authenticating WebSocket connection...');
      this.sendMessage({
        msg: 'method',
        method: 'login',
        id: 'login-method',
        params: [{
          resume: authToken
        }]
      });
    } else {
      console.warn('No auth credentials available for WebSocket authentication');
    }
  }

  sendMessage(message) {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      const messageWithId = {
        ...message,
        id: message.id || `msg-${this.messageId++}`
      };
      this.ws.send(JSON.stringify(messageWithId));
      console.log('Sent WebSocket message:', messageWithId);
      return messageWithId.id;
    } else {
      console.warn('WebSocket not connected, cannot send message:', message);
      return null;
    }
  }

  handleMessage(event) {
    try {
      const data = JSON.parse(event.data);
      console.log('Received WebSocket message:', data);
      
      switch (data.msg) {
        case 'connected':
          console.log('WebSocket connected successfully, session ID:', data.session);
          this.authenticateConnection();
          break;
          
        case 'result':
          this.handleMethodResult(data);
          break;
          
        case 'ready':
          console.log('WebSocket ready for subscriptions');
          break;
          
        case 'changed':
          this.handleStatusChange(data);
          break;
          
        case 'added':
          this.handleDataAdded(data);
          break;
          
        case 'updated':
          this.handleDataUpdated(data);
          break;
          
        case 'ping':
          this.sendMessage({ msg: 'pong' });
          break;
          
        case 'error':
          console.error('WebSocket error message:', data);
          break;
          
        default:
          console.log('Unhandled WebSocket message type:', data.msg, data);
      }
    } catch (error) {
      console.error('Error parsing WebSocket message:', error, event.data);
    }
  }

  handleMethodResult(data) {
    if (data.id === 'login-method') {
      if (data.result && data.result.id) {
        console.log('WebSocket authenticated successfully');
        this.isAuthenticated = true;
        this.setupUserStatusSubscription();
      } else {
        console.error('WebSocket authentication failed:', data.error);
      }
    }
  }

  handleDataAdded(data) {
    // Handle initial data when subscription is established
    if (data.collection === 'users') {
      console.log('User data added:', data.fields);
    }
  }

  handleDataUpdated(data) {
    // Handle data updates, including message pin/unpin events
    if (data.collection === 'stream-room-messages') {
      console.log('Room message updated:', data.fields);
      this.handleMessageUpdate(data.fields);
    }
  }

  handleMessageUpdate(fields) {
    // Handle message updates, particularly pin/unpin events
    if (fields && fields.args && fields.args.length > 0) {
      const messageData = fields.args[0];
      if (messageData.pinned !== undefined) {
        console.log('Message pin status changed:', messageData);
        // Dispatch Redux action to update pinned messages
        const { addPinnedMessage, removePinnedMessage } = require('../store/pinnedSlice');
        
        if (messageData.pinned) {
          store.dispatch(addPinnedMessage({ 
            roomId: messageData.rid, 
            message: messageData 
          }));
        } else {
          store.dispatch(removePinnedMessage({ 
            roomId: messageData.rid, 
            messageId: messageData._id 
          }));
        }
      }
    }
  }

  setupUserStatusSubscription() {
    if (!this.isAuthenticated) {
      console.warn('Not authenticated, cannot setup user status subscription');
      return;
    }

    const state = store.getState();
    const userId = state.auth.userId;
    
    if (!userId) {
      console.warn('No user ID available for status subscription');
      return;
    }

    // Subscribe to user status notifications for current user
    const statusSubId = this.sendMessage({
      msg: 'sub',
      name: 'stream-notify-user',
      id: 'user-status-sub',
      params: [`${userId}/status`, false] // Subscribe to current user's status changes
    });

    // Subscribe to all users' presence changes
    const allUsersSubId = this.sendMessage({
      msg: 'sub',
      name: 'stream-user-presence',
      id: 'user-presence-sub',
      params: [] // Subscribe to all users' presence
    });

    // Subscribe to users collection for status changes
    const usersSubId = this.sendMessage({
      msg: 'sub',
      name: 'users',
      id: 'users-sub',
      params: [] // Subscribe to all users
    });

    // Subscribe to room messages for pin/unpin events
    const messagesSubId = this.sendMessage({
      msg: 'sub',
      name: 'stream-room-messages',
      id: 'room-messages-sub',
      params: ['__my_messages__'] // Subscribe to all room messages
    });

    if (statusSubId) {
      this.subscriptions.set('user-status', statusSubId);
      console.log('Subscribed to user status notifications');
    }
    
    if (allUsersSubId) {
      this.subscriptions.set('user-presence', allUsersSubId);
      console.log('Subscribed to user presence stream');
    }
    
    if (usersSubId) {
      this.subscriptions.set('users', usersSubId);
      console.log('Subscribed to users collection');
    }

    if (messagesSubId) {
      this.subscriptions.set('room-messages', messagesSubId);
      console.log('Subscribed to room messages for pin events');
    }
  }

  subscribeToUserStatuses(userIds, callback) {
    if (!this.isAuthenticated) {
      console.warn('Not authenticated, cannot subscribe to user statuses');
      return;
    }

    const subscriptionKey = `user-status-${Date.now()}`;
    
    // Add users to presence polling service
    if (userIds && userIds.length > 0) {
      presenceService.addUsersToTrack(userIds);
    }
    
    // Subscribe to presence updates via polling service
    const presenceSubscriptionId = presenceService.subscribe(callback);
    
    // Subscribe to stream-user-presence for all users (WebSocket backup)
    const presenceSubId = this.sendMessage({
      msg: 'sub',
      name: 'stream-user-presence',
      id: subscriptionKey,
      params: [] // Subscribe to all users
    });

    // Also subscribe to users collection for status changes
    const usersSubId = this.sendMessage({
      msg: 'sub',
      name: 'users',
      id: `${subscriptionKey}-users`,
      params: [] // Subscribe to all users
    });

    if (presenceSubId || usersSubId) {
      this.subscriptions.set(subscriptionKey, { 
        id: presenceSubId, 
        callback,
        usersId: usersSubId,
        presenceSubscriptionId: presenceSubscriptionId
      });
      console.log('Subscribed to user statuses for all users');
      return subscriptionKey;
    }
  }

  unsubscribe(subscriptionKey) {
    const subscription = this.subscriptions.get(subscriptionKey);
    if (subscription) {
      this.sendMessage({
        msg: 'unsub',
        id: subscription.id
      });
      
      // Unsubscribe from presence service
      if (subscription.presenceSubscriptionId) {
        presenceService.unsubscribe(subscription.presenceSubscriptionId);
      }
      
      this.subscriptions.delete(subscriptionKey);
      console.log('Unsubscribed from:', subscriptionKey);
    }
  }

  handleStatusChange(data) {
    console.log('Handling status change:', data);
    
    // Handle stream-notify-user events (status changes)
    if (data.collection === 'stream-notify-user' && data.fields) {
      const { eventName, args } = data.fields;
      console.log('User notification event:', eventName, args);
      
      if (eventName === 'user-status' && args && args.length >= 2) {
        const [userId, status] = args;
        this.processUserStatusUpdate({
          _id: userId,
          status: status
        });
      }
    }
    // Handle stream-user-presence events
    else if (data.collection === 'stream-user-presence' && data.fields) {
      if (data.fields.eventName) {
        // Handle event-based status changes
        const { eventName, args } = data.fields;
        console.log('Presence change event:', eventName, args);
        
        if (args && args.length > 0) {
          const userData = args[0];
          this.processUserStatusUpdate(userData);
        }
      } else if (data.fields.status !== undefined) {
        // Handle direct status field changes
        console.log('Direct presence status change:', data.fields);
        this.processUserStatusUpdate(data.fields);
      }
    }
    // Handle users collection changes
    else if (data.collection === 'users' && data.fields) {
      // Handle user data changes that might include status
      if (data.fields.status !== undefined) {
        console.log('User status update from users collection:', data.fields);
        this.processUserStatusUpdate(data.fields);
      }
    }
  }

  processUserStatusUpdate(userData) {
    const { _id, id, status, statusText, username, name } = userData;
    const userId = _id || id;
    
    if (!userId || !status) {
      console.log('Invalid user data for status update:', userData);
      return;
    }
    
    console.log('Processing user status update:', { 
      userId, 
      username: username || name, 
      status, 
      statusText 
    });
    
    // Check if this is the current user's status change
    const state = store.getState();
    if (userId === state.auth.userId) {
      // Update Redux store with new status for current user
      store.dispatch(updateUserStatus({
        status: status,
        statusText: statusText || ''
      }));
      
      console.log('Updated current user status in Redux');
    }
    
    // Notify all subscribers about this user's status change
    this.subscriptions.forEach((subscription, key) => {
      if (key.startsWith('user-status-') && subscription.callback) {
        console.log('Notifying subscriber:', key, 'about user:', userId, 'status:', status);
        subscription.callback({
          _id: userId,
          username: username || name,
          status: status,
          statusText: statusText || '',
          isDND: status === 'busy'
        });
      }
    });
  }

  async toggleDNDMode(enable, message = "") {
    const state = store.getState();
    const { authToken, userId } = state.auth;
    
    if (!authToken || !userId) {
      console.warn('No auth token or user ID available');
      return { success: false, error: 'No auth credentials' };
    }

    const status = enable ? "busy" : "online";
    const statusMessage = enable ? 
      (message || "Do not disturb") : 
      "Available";

    try {
      const response = await fetch(`${import.meta.env.VITE_ROCKETCHAT_URL}/api/v1/users.setStatus`, {
        method: 'POST',
        headers: {
          'X-Auth-Token': authToken,
          'X-User-Id': userId,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          status: status,
          message: statusMessage
        })
      });

      const data = await response.json();
      
      if (data.success) {
        console.log('DND status updated successfully:', { status, statusMessage });
        
        // Update Redux store immediately (will be confirmed by WebSocket)
        store.dispatch(updateUserStatus({
          status: status,
          statusText: statusMessage
        }));
        
        // Handle auto-clear timer
        if (enable) {
          this.setAutoClearTimer();
        } else {
          this.clearAutoClearTimer();
        }
        
        return { success: true, data };
      } else {
        console.error('Failed to update DND status:', data.error);
        return { success: false, error: data.error };
      }
    } catch (error) {
      console.error('Error updating DND status:', error);
      return { success: false, error: error.message };
    }
  }

  setAutoClearTimer(duration = 7200000) { // Default 2 hours
    this.clearAutoClearTimer();
    
    console.log(`Setting auto-clear DND timer for ${duration / 1000 / 60} minutes`);
    this.autoClearTimer = setTimeout(() => {
      console.log('Auto-clearing DND mode');
      this.toggleDNDMode(false, "Auto-cleared after timeout");
    }, duration);
  }

  clearAutoClearTimer() {
    if (this.autoClearTimer) {
      clearTimeout(this.autoClearTimer);
      this.autoClearTimer = null;
      console.log('Auto-clear timer cleared');
    }
  }

  async getCurrentUserStatus() {
    const state = store.getState();
    const { authToken, userId } = state.auth;
    
    if (!authToken || !userId) {
      throw new Error('No auth credentials available');
    }

    try {
      const response = await fetch(`${import.meta.env.VITE_ROCKETCHAT_URL}/api/v1/users.info?userId=${userId}`, {
        headers: {
          'X-Auth-Token': authToken,
          'X-User-Id': userId,
        }
      });

      const data = await response.json();
      
      if (data.success) {
        return {
          status: data.user.status,
          statusText: data.user.statusText || '',
          isDND: data.user.status === 'busy'
        };
      } else {
        throw new Error(data.error || 'Failed to get user status');
      }
    } catch (error) {
      console.error('Error getting current user status:', error);
      throw error;
    }
  }

  handleReconnect() {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      console.log(`Attempting to reconnect (${this.reconnectAttempts}/${this.maxReconnectAttempts})...`);
      
      setTimeout(() => {
        this.connect();
      }, this.reconnectInterval * this.reconnectAttempts); // Exponential backoff
    } else {
      console.error('Max reconnection attempts reached. WebSocket connection failed.');
    }
  }

  disconnect() {
    console.log('Disconnecting WebSocket...');
    
    // Clear auto-clear timer
    this.clearAutoClearTimer();
    
    // Stop presence polling
    this.stopPresencePolling();
    
    // Unsubscribe from all subscriptions
    this.subscriptions.forEach((subscription, key) => {
      this.unsubscribe(key);
    });
    
    // Close WebSocket connection
    if (this.ws) {
      this.ws.close(1000, 'Client disconnect');
      this.ws = null;
    }
    
    this.isConnected = false;
    this.isAuthenticated = false;
    this.subscriptions.clear();
  }

  // Start presence polling service
  startPresencePolling() {
    console.log('Starting presence polling service...');
    presenceService.startPolling();
  }

  // Stop presence polling service
  stopPresencePolling() {
    console.log('Stopping presence polling service...');
    presenceService.stopPolling();
  }

  // Add users to presence tracking
  addUsersToPresenceTracking(userIds) {
    presenceService.addUsersToTrack(userIds);
  }

  // Remove users from presence tracking
  removeUsersFromPresenceTracking(userIds) {
    presenceService.removeUsersFromTrack(userIds);
  }

  // Get presence service status
  getPresenceStatus() {
    return presenceService.getStatus();
  }

  // Utility methods
  isReady() {
    return this.isConnected && this.isAuthenticated;
  }

  getConnectionStatus() {
    return {
      connected: this.isConnected,
      authenticated: this.isAuthenticated,
      reconnectAttempts: this.reconnectAttempts
    };
  }

  // Debug method to test status updates
  testStatusUpdate() {
    console.log('Testing status update...');
    console.log('Connection status:', this.getConnectionStatus());
    console.log('Active subscriptions:', Array.from(this.subscriptions.keys()));
    
    // Test with a simple status change
    this.toggleDNDMode(true, 'Test DND status');
  }

  // Method to manually trigger status update for testing
  triggerTestStatusUpdate(userId, status) {
    console.log('Manually triggering status update for testing:', userId, status);
    this.processUserStatusUpdate({
      _id: userId,
      status: status,
      statusText: 'Test status update'
    });
  }
}

// Create singleton instance
const websocketService = new WebSocketService();

export default websocketService;
