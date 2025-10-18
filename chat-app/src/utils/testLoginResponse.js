// Test utility to simulate the login response structure you provided
export const mockLoginResponse = {
  "status": "success",
  "data": {
    "userId": "Qec4JCdYk8BGXALPP",
    "authToken": "n8sGEUZ0HOAzsH8D97tygGCdDOrabD3B7j5_5-cmYFz",
    "me": {
      "_id": "Qec4JCdYk8BGXALPP",
      "services": {
        "email2fa": {
          "enabled": true
        },
        "password": {
          "exists": true
        }
      },
      "username": "sample",
      "emails": [
        {
          "address": "sample@gmail.com",
          "verified": false
        }
      ],
      "roles": [
        "user"
      ],
      "status": "offline",
      "active": true,
      "name": "sample",
      "_updatedAt": "2025-10-18T14:40:16.139Z",
      "requirePasswordChange": false,
      "settings": {
        "profile": {},
        "preferences": {
          "enableAutoAway": true,
          "idleTimeLimit": 300,
          "desktopNotificationRequireInteraction": false,
          "desktopNotifications": "all",
          "pushNotifications": "all",
          "unreadAlert": true,
          "useEmojis": true,
          "convertAsciiEmoji": true,
          "autoImageLoad": true,
          "saveMobileBandwidth": true,
          "collapseMediaByDefault": false,
          "hideUsernames": false,
          "hideRoles": false,
          "hideFlexTab": false,
          "displayAvatars": true,
          "sidebarGroupByType": true,
          "themeAppearence": "auto",
          "sidebarViewMode": "medium",
          "sidebarDisplayAvatar": true,
          "sidebarShowUnread": false,
          "sidebarSortby": "activity",
          "showThreadsInMainChannel": false,
          "alsoSendThreadToChannel": "default",
          "sidebarShowFavorites": true,
          "sendOnEnter": "normal",
          "emailNotificationMode": "mentions",
          "newRoomNotification": "door",
          "newMessageNotification": "chime",
          "muteFocusedConversations": true,
          "masterVolume": 100,
          "notificationsSoundVolume": 100,
          "voipRingerVolume": 100,
          "omnichannelTranscriptEmail": false,
          "notifyCalendarEvents": true,
          "enableMobileRinging": true,
          "sidebarSectionsOrder": [
            "Incoming_Calls",
            "Incoming_Livechats",
            "Open_Livechats",
            "On_Hold_Chats",
            "Unread",
            "Favorites",
            "Teams",
            "Discussions",
            "Channels",
            "Direct_Messages",
            "Conversations"
          ],
          "featuresPreview": "[]",
          "omnichannelTranscriptPDF": false
        },
        "calendar": {}
      },
      "bio": "i am not using any bio , i dont like that",
      "nickname": "nickyy",
      "statusText": "THIS IS STATUS",
      "avatarETag": "Ni2kT3hCLAJWspCPh",
      "avatarOrigin": "rest",
      "avatarUrl": "http://localhost:3000/avatar/sample",
      "isOAuthUser": false
    }
  },
  "success": true
};

// Function to test the login response parsing
export const testLoginResponseParsing = () => {
  console.log('Testing login response parsing...');
  
  // Simulate what the login service should return
  const parsedResponse = {
    success: mockLoginResponse.status === 'success',
    authToken: mockLoginResponse.data.authToken,
    userId: mockLoginResponse.data.userId,
    user: mockLoginResponse.data.me,
    roles: mockLoginResponse.data.me.roles || [],
  };
  
  console.log('Parsed response:', parsedResponse);
  console.log('User roles:', parsedResponse.roles);
  console.log('User name:', parsedResponse.user.name);
  console.log('User username:', parsedResponse.user.username);
  
  return parsedResponse;
};

// Function to test Redux state structure
export const testReduxStateStructure = () => {
  console.log('Testing Redux state structure...');
  
  const mockReduxState = {
    auth: {
      user: mockLoginResponse.data.me,
      authToken: mockLoginResponse.data.authToken,
      userId: mockLoginResponse.data.userId,
      roles: mockLoginResponse.data.me.roles,
      isAuthenticated: true,
      loading: false,
    }
  };
  
  console.log('Mock Redux state:', mockReduxState);
  return mockReduxState;
};
