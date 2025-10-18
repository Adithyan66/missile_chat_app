# Real-time DND (Do Not Disturb) Features

This document describes the comprehensive real-time DND toggle and status display features implemented in the chat application.

## Features Implemented

### 1. Enhanced Real-time DND Toggle
- **Location**: Next to the user profile button in the left sidebar
- **Functionality**: Toggle between "Available" (online) and "Do Not Disturb" (busy) status
- **Status Messages**: Users can set custom status messages when in DND mode
- **Auto-clear**: Configurable auto-clear functionality (30m, 1h, 2h, 4h, 8h, or disabled)
- **Real-time Updates**: Status changes are immediately reflected across all connected clients
- **Error Handling**: User-friendly error messages for failed status updates

### 2. Advanced WebSocket Integration
- **Connection**: Automatically connects to Rocket.Chat WebSocket on app load
- **Reconnection**: Automatic reconnection with exponential backoff (max 5 attempts)
- **Enhanced Listener**: Improved WebSocket listener matching Rocket.Chat specifications
- **Subscriptions**: Real-time subscriptions to user status changes
- **Status Broadcasting**: Changes are broadcast to all subscribed clients
- **DND Indicators**: Special handling for DND status changes

### 3. Comprehensive Status Display
- **User List**: Real-time status indicators in the expandable users list
- **Chat Headers**: Live status display when chatting with users
- **Status Indicators**: Color-coded status dots (green=online, red=busy, yellow=away, gray=offline)
- **Status Messages**: Custom DND messages are displayed alongside status
- **Live Indicators**: "Live" status indicators show real-time updates
- **Time Remaining**: Auto-clear countdown display

### 4. Status Persistence & Management
- **Local Storage**: User status is saved to localStorage
- **App Restart**: Status is restored when the app is reloaded
- **Cross-session**: Status persists across browser sessions
- **Auto-clear Timer**: Persistent auto-clear timers across sessions

## Technical Implementation

### WebSocket Service (`src/services/websocket.js`)
- Handles WebSocket connection to Rocket.Chat
- Manages subscriptions to user status changes
- Provides methods for updating user status
- Handles reconnection logic

### DND Toggle Component (`src/components/DNDToggle.jsx`)
- Reusable component with multiple variants (button, compact, indicator)
- Handles status updates via WebSocket service
- Supports custom status messages for DND mode
- Integrates with Redux store for state management

### Redux Integration
- Status updates are stored in Redux store
- Real-time updates are dispatched to Redux
- Status persistence via localStorage
- Cross-component state synchronization

## Usage

### For Users
1. **Toggle DND**: Click the DND toggle button next to your profile
2. **Set Status Message**: When in DND mode, click to add/edit a custom message
3. **Configure Auto-clear**: Set automatic DND disable timer (30m, 1h, 2h, 4h, 8h, or disabled)
4. **View Others' Status**: See real-time status updates in the users list and chat headers
5. **Status Persistence**: Your status will be restored when you reload the app
6. **Monitor Auto-clear**: See countdown timer for when DND will auto-disable

### For Developers
1. **WebSocket Connection**: Automatically established on app load
2. **Enhanced DND Toggle**: Use `websocketService.toggleDNDMode(enable, message)`
3. **Auto-clear Management**: Use `websocketService.setAutoClearTimer(duration)` and `clearAutoClearTimer()`
4. **Subscriptions**: Use `websocketService.subscribeToUserStatuses(userIds, callback)`
5. **Redux Integration**: Status changes are automatically dispatched to Redux
6. **Error Handling**: All methods return promise-based results with success/error states

## API Endpoints Used

- `POST /api/v1/users.setStatus` - Update user status
- `GET /api/v1/users.info` - Get current user status
- WebSocket: `ws://localhost:3000/websocket` - Real-time status updates

## Status Types

- `online` - Available (green indicator)
- `away` - Away (yellow indicator)  
- `busy` - Do Not Disturb (red indicator)
- `offline` - Offline (gray indicator)

## Real-time Events

The WebSocket listens for `Users:NameChanged` events in the `stream-user-presence` collection to receive real-time status updates from other users.

## Enhanced Features

### Auto-clear Functionality
- **Configurable Timers**: 30 minutes, 1 hour, 2 hours, 4 hours, 8 hours, or disabled
- **Visual Countdown**: Shows remaining time until auto-clear
- **Persistent Timers**: Auto-clear timers persist across browser sessions
- **Manual Override**: Users can disable auto-clear at any time

### Error Handling
- **User-friendly Messages**: Clear error messages for failed operations
- **Retry Logic**: Automatic retry for WebSocket connection failures
- **Graceful Degradation**: App continues to function even if WebSocket fails

### Multi-device Sync
- **Cross-device Status**: DND status syncs across all user's devices
- **Real-time Updates**: Instant status changes across all connected clients
- **No Polling**: WebSocket eliminates need for constant API calls

### Team Visibility
- **Live Status Indicators**: Real-time status updates in user lists
- **Chat Headers**: Current user status displayed in chat headers
- **Status Messages**: Custom DND messages visible to team members
- **Visual Feedback**: Color-coded indicators for quick status recognition
