import React from 'react';

const ChatMessage = ({ message }) => {
  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className={`mb-3 ${message.sender === 'user' ? 'text-right' : 'text-left'}`}>
      <div className={`inline-block p-2 rounded-lg max-w-xs ${
        message.sender === 'user' ? 'bg-primary text-white' : 'bg-gray-200 text-gray-800'
      }`}>
        <div className="text-sm">{message.text}</div>
        <div className={`text-xs mt-1 ${
          message.sender === 'user' ? 'text-primary-foreground/70' : 'text-gray-500'
        }`}>
          {formatTime(message.timestamp)}
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;
