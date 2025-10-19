
import React, { useState } from 'react';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import { EmbeddedChat } from '@rocket.chat/embedded-chat';
import { useSelector } from 'react-redux';
import { selectUserInfo } from '../store/authSlice';
import 'react-big-calendar/lib/css/react-big-calendar.css';

const localizer = momentLocalizer(moment);

const CalendarChatPage = () => {
  const userInfo = useSelector(selectUserInfo);
  const [currentRoom, setCurrentRoom] = useState('general');
  const [showChat, setShowChat] = useState(false);
  
  const [events, setEvents] = useState([
    {
      id: 1,
      title: 'Team Meeting',
      start: new Date(),
      end: new Date(new Date().setHours(new Date().getHours() + 1)),
      roomId: 'team-meeting-room'
    },
    {
      id: 2,
      title: 'Project Discussion',
      start: new Date(new Date().setDate(new Date().getDate() + 1)),
      end: new Date(new Date().setDate(new Date().getDate() + 1) + 2 * 60 * 60 * 1000),
      roomId: 'project-discussion'
    }
  ]);

  const handleEventSelect = (event) => {
    setCurrentRoom(event.roomId);
    setShowChat(true);
  };

  const handleSlotSelect = ({ start, end }) => {
    const title = prompt('Enter event title:');
    if (title) {
      const newEvent = {
        id: events.length + 1,
        title,
        start,
        end,
        roomId: `event-${Date.now()}`
      };
      setEvents([...events, newEvent]);
    }
  };

  return (
    <div style={{ height: '100vh', display: 'flex', padding: '20px', gap: '20px' }}>
      {/* Calendar Section */}
      <div style={{ 
        flex: showChat ? 1 : 2, 
        display: 'flex', 
        flexDirection: 'column',
        minWidth: '400px'
      }}>
        <div style={{ 
          marginBottom: '10px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <h2>Team Calendar</h2>
          <button 
            onClick={() => setShowChat(!showChat)}
            style={{
              padding: '8px 16px',
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            {showChat ? 'Hide Chat' : 'Show Chat'}
          </button>
        </div>
        
        <Calendar
          localizer={localizer}
          events={events}
          onSelectEvent={handleEventSelect}
          onSelectSlot={handleSlotSelect}
          selectable
          style={{ height: '600px' }}
          eventPropGetter={(event) => ({
            style: {
              backgroundColor: '#007bff',
              borderRadius: '5px',
              opacity: 0.8,
              color: 'white',
              border: '0px',
              display: 'block'
            }
          })}
        />
      </div>

      {/* Chat Section */}
      {showChat && (
        <div style={{ 
          flex: 1, 
          display: 'flex', 
          flexDirection: 'column',
          minWidth: '400px',
          border: '1px solid #ddd',
          borderRadius: '8px',
          overflow: 'hidden'
        }}>
          <div style={{ 
            padding: '10px',
            backgroundColor: '#f8f9fa',
            borderBottom: '1px solid #ddd'
          }}>
            <h3>Chat Room: {currentRoom}</h3>
            <p>Logged in as: {userInfo?.username}</p>
          </div>
          
          <div style={{ flex: 1 }}>
            <EmbeddedChat
              host="your-rocketchat-server.com" // Replace with your server
              roomId={currentRoom}
              anonymousMode={false}
              showRoles={true}
              showAvatar={true}
              enableThreads={true}
              width="100%"
              height="100%"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default CalendarChatPage;
