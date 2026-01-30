import React, { useState, useContext } from 'react';
import ChatWidget from './ChatWidget';
import ChatWindow from './ChatWindow';
import { AuthContext } from '../contexts/AuthContext';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user } = useContext(AuthContext);

  return (
    <>
      <ChatWidget onClick={() => setIsOpen(true)} />
      <ChatWindow
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        user={user}
      />
    </>
  );
};

export default Chatbot;
