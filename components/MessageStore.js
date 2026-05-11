import { useState } from 'react';

export default function MessageStore({ render }) {
  const [messages, setMessages] = useState([]);

  const addMessage = (message, sender = 'User 1') => {
    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        text: message,
        sender: sender, 
        timestamp: new Date().toLocaleTimeString(),
      },
    ]);
  };

  const clearMessages = () => setMessages([]);

  return render({
    messages,
    addMessage,
    clearMessages,
  });
}