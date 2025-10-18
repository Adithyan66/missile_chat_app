# Real-Time DND (Do Not Disturb) Implementation

This document describes the implementation of real-time DND status updates using the RocketChat API endpoint `api/v1/users.presence?userIds=userId1,userId2`.

## Overview

The implementation provides real-time presence updates by polling the RocketChat presence API every 2 seconds, ensuring that user DND status changes are reflected immediately across all connected clients.

## Architecture

### 1. Presence Service (`src/services/presenceService.js`)
- **Purpose**: Handles polling of user presence data from RocketChat API
- **Key Features**:
  - Polls presence API every 2 seconds
  - Tracks multiple user IDs
  - Manages subscriptions and callbacks
  - Updates Redux store with presence data
  - Handles errors and reconnection

### 2. WebSocket Service Integration (`src/services/websocket.js`)
- **Purpose**: Integrates presence polling with existing WebSocket functionality
- **Key Features**:
  - Starts presence polling when WebSocket connects
  - Manages user subscriptions for presence updates
  - Provides fallback when WebSocket is unavailable
  - Handles cleanup on disconnect

### 3. Redux Store (`src/store/presenceSlice.js`)
- **Purpose**: Manages presence state in Redux store
- **Key Features**:
  - Stores user presence data by user ID
  - Provides selectors for different user statuses
  - Handles bulk updates and individual user updates
  - Tracks last updated timestamps

### 4. API Integration (`src/services/rocketchat.js`)
- **Purpose**: Provides API function for presence polling
- **Key Features**:
  - `getUserPresence(userIds, authToken, userId)` function
  - Handles API authentication
  - Returns formatted presence data

## Usage

### Starting Presence Polling
```javascript
import websocketService from '../services/websocket';

// Start polling (automatically started when WebSocket connects)
websocketService.startPresencePolling();

// Add users to track
websocketService.addUsersToPresenceTracking(['userId1', 'userId2']);
```

### Subscribing to Presence Updates
```javascript
// Subscribe to presence updates
const subscriptionKey = websocketService.subscribeToUserStatuses(userIds, (updatedUser) => {
  console.log('User status updated:', updatedUser);
  // Handle status update
});

// Unsubscribe when done
websocketService.unsubscribe(subscriptionKey);
```

### Using Redux Selectors
```javascript
import { useSelector } from 'react-redux';
import { selectAllUsersPresence, selectDNDUsers, selectOnlineUsers } from '../store/presenceSlice';

const MyComponent = () => {
  const allUsers = useSelector(selectAllUsersPresence);
  const dndUsers = useSelector(selectDNDUsers);
  const onlineUsers = useSelector(selectOnlineUsers);
  
  // Use presence data
};
```

## Configuration

### Polling Interval
The default polling interval is 2 seconds (2000ms). This can be configured:

```javascript
import presenceService from '../services/presenceService';

// Change polling interval to 5 seconds
presenceService.setPollInterval(5000);
```

### User Tracking
Users are automatically added to tracking when:
- Subscribing to user status updates
- Loading users in the UsersList component
- Manually adding users via `addUsersToPresenceTracking()`

## Testing

The implementation includes a test component (`PresenceTest.jsx`) that provides:
- Start/Stop polling controls
- DND status toggle buttons
- Real-time user status display
- Polling status information

## API Endpoint

The implementation uses the RocketChat API endpoint:
```
GET /api/v1/users.presence?userIds=userId1,userId2,userId3
```

**Headers Required:**
- `X-Auth-Token`: User authentication token
- `X-User-Id`: User ID
- `Content-Type`: application/json

**Response Format:**
```json
{
  "success": true,
  "users": [
    {
      "_id": "userId1",
      "status": "busy",
      "statusText": "Do not disturb",
      "username": "user1",
      "name": "User One"
    }
  ]
}
```

## Error Handling

The implementation includes comprehensive error handling:
- API request failures are logged and don't stop polling
- WebSocket disconnections trigger presence polling as fallback
- Invalid user data is filtered out
- Network errors are handled gracefully

## Performance Considerations

- **Polling Frequency**: 2-second intervals provide good balance between real-time updates and API load
- **User Tracking**: Only tracks users that are actively being monitored
- **Redux Updates**: Batched updates to prevent excessive re-renders
- **Memory Management**: Proper cleanup of subscriptions and timers

## Browser Compatibility

- Requires modern browsers with ES6+ support
- Uses `setInterval` for polling (widely supported)
- Redux store requires Redux Toolkit
- WebSocket support required for full functionality

## Future Enhancements

1. **Adaptive Polling**: Adjust polling frequency based on activity
2. **Caching**: Implement local caching for offline scenarios
3. **Push Notifications**: Integrate with browser push notifications
4. **Status History**: Track status change history
5. **Custom Intervals**: Allow per-user polling intervals
