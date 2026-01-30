import React from 'react';
import { MessageCircle } from 'lucide-react';

const ChatWidget = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-4 right-4 bg-primary text-white p-4 rounded-full shadow-lg hover:bg-primary/80 transition-colors z-50"
    >
      <MessageCircle className="h-6 w-6" />
    </button>
  );
};

export default ChatWidget;
