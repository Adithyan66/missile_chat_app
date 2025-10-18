# Pinned Messages Feature

This document describes the implementation of the Pinned & Important Messages Dashboard feature for the Rocket.Chat chat application.

## Features Implemented

### 1. Left Sidebar Pinned Messages Section
- Fixed section that's always visible in the left sidebar
- Shows count of pinned messages across all rooms
- Clickable to open the pinned messages view
- Yellow pin icon with count badge

### 2. Pin/Unpin Functionality
- Pin icon appears on hover over messages (right side)
- Pin/unpin button for all message types (text, images, files, etc.)
- Real-time updates via WebSocket
- Visual feedback with loading states

### 3. Pinned Message Indicators
- Different background color (yellow) for pinned messages
- "Pinned" badge/label on pinned messages
- Pin icon always visible on pinned messages

### 4. Pinned Messages View
- Replaces current chat view when clicked
- Shows all pinned messages for the current room
- Displays pin information (who pinned, when)
- Back button to return to chat

### 5. Real-time Updates
- WebSocket subscription for message updates
- Automatic updates when messages are pinned/unpinned
- Redux state management for consistent UI updates

## Technical Implementation

### Files Created/Modified

#### New Files:
- `src/services/pinnedMessages.js` - API service for pin/unpin operations
- `src/store/pinnedSlice.js` - Redux slice for pinned messages state
- `src/components/PinnedMessages.jsx` - Sidebar pinned messages component
- `src/components/PinnedMessagesView.jsx` - Full pinned messages view
- `src/components/ErrorNotification.jsx` - Error notification component

#### Modified Files:
- `src/store/store.js` - Added pinned reducer
- `src/components/Message.jsx` - Added pin/unpin functionality
- `src/components/RoomList.jsx` - Added pinned messages section
- `src/components/ChatLayout.jsx` - Integrated pinned messages functionality
- `src/components/MessageList.jsx` - Pass pin toggle prop to messages
- `src/services/websocket.js` - Added WebSocket subscription for pin events

### API Endpoints Used

1. **Pin Message**: `POST /api/v1/chat.pinMessage`
2. **Unpin Message**: `POST /api/v1/chat.unPinMessage`
3. **Get Pinned Messages**: `GET /api/v1/chat.getPinnedMessages`
4. **Get Pinned Count**: `GET /api/v1/chat.getPinnedMessages?count=1&offset=0`

### WebSocket Subscriptions

- `stream-room-messages` - For real-time message updates including pin/unpin events
- Handles `updated` events to detect pin status changes

### State Management

The pinned messages state is managed in Redux with the following structure:

```javascript
{
  pinnedMessages: {}, // roomId -> array of pinned messages
  pinnedCounts: {}, // roomId -> count of pinned messages
  loading: false,
  error: null,
  showPinnedView: false,
  currentRoomId: null,
}
```

## Usage

1. **Pinning a Message**: Hover over any message and click the pin icon
2. **Viewing Pinned Messages**: Click the "Pinned Messages" section in the left sidebar
3. **Unpinning a Message**: Click the pin icon on a pinned message or in the pinned view

## Error Handling

- Network errors are displayed in a non-intrusive notification
- Errors auto-hide after 5 seconds
- Failed operations don't break the app functionality

## Future Enhancements

- Pin messages from different rooms in the same view
- Search within pinned messages
- Pin message categories/tags
- Bulk pin/unpin operations
- Pin message expiration dates
