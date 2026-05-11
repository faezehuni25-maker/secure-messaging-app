'use client';

import { useState } from 'react';
import CryptoProvider from '../components/CryptoProvider';
import MessageStore from '../components/MessageStore';

export default function HomePage() {
  const [inputValue, setInputValue] = useState('');
  const [currentUser, setCurrentUser] = useState('User 1');

  return (
    <CryptoProvider
      render={({ encrypt, decrypt }) => (
        <MessageStore
          render={({ messages, addMessage }) => {
            
            const handleSend = () => {
              if (!inputValue.trim()) return;
              const encryptedMsg = encrypt(inputValue);
              addMessage(encryptedMsg, currentUser);
              setInputValue('');
              setCurrentUser(currentUser === 'User 1' ? 'User 2' : 'User 1');
            };

            return (
              <div style={{ padding: '24px', maxWidth: '720px', margin: '0 auto', fontFamily: 'sans-serif' }}>
                <h1 style={{ textAlign: 'center' }}>Secure Chat System</h1>

                <div style={{ marginBottom: '20px', textAlign: 'center' }}>
                  <label style={{ marginRight: '10px', fontWeight: 'bold' }}>Sending as: </label>
                  <select
                    value={currentUser}
                    onChange={(e) => setCurrentUser(e.target.value)}
                    style={{ padding: '5px', borderRadius: '5px' }}
                  >
                    <option value="User 1">User 1</option>
                    <option value="User 2">User 2</option>
                  </select>
                </div>

                <div style={{ marginBottom: '20px' }}>
                  <textarea
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSend();
                      }
                    }}
                    placeholder="Type message... (Enter to send, Shift+Enter for newline)"
                    style={{ 
                      width: '100%', 
                      height: '100px', 
                      padding: '12px', 
                      marginBottom: '10px', 
                      borderRadius: '8px',
                      border: '1px solid #ccc',
                      fontFamily: 'inherit',
                      fontSize: '15px'
                    }}
                  />
                  <button
                    onClick={handleSend}
                    style={{ 
                      padding: '12px', 
                      backgroundColor: '#0070f3', 
                      color: 'white', 
                      border: 'none', 
                      borderRadius: '8px', 
                      cursor: 'pointer', 
                      width: '100%', 
                      fontWeight: 'bold' 
                    }}
                  >
                    Encrypt & Send
                  </button>
                </div>

                <div style={{ backgroundColor: '#f9f9f9', padding: '20px', borderRadius: '12px', border: '1px solid #ddd' }}>
                  <h3 style={{ marginTop: 0 }}>Message History</h3>
                  {messages.length === 0 ? (
                    <p style={{ color: '#999', textAlign: 'center' }}>No messages in this session.</p>
                  ) : (
                    messages.map((msg) => (
                      <div
                        key={msg.id}
                        style={{
                          marginBottom: '15px',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: msg.sender === 'User 1' ? 'flex-start' : 'flex-end',
                        }}
                      >
                        <div style={{
                          maxWidth: '80%',
                          padding: '10px 15px',
                          borderRadius: '15px',
                          backgroundColor: msg.sender === 'User 1' ? '#e6f7ff' : '#f6ffed',
                          border: '1px solid',
                          borderColor: msg.sender === 'User 1' ? '#91d5ff' : '#b7eb8f',
                        }}>
                          <p style={{ margin: '0 0 5px 0', fontSize: '11px', color: '#888' }}>
                            <strong>{msg.sender}</strong> • {msg.timestamp}
                          </p>
                          <div style={{ 
                            margin: '0 0 10px 0', 
                            fontSize: '14px',
                            whiteSpace: 'pre-wrap',
                            wordBreak: 'break-word'
                          }}>
                            {msg.text}
                          </div>
                          <button
                            onClick={() => {
                              try {
                                const decrypted = decrypt(msg.text);
                                alert(`Decrypted Content:\n\n${decrypted}`);
                              } catch (e) {
                                alert('Error during decryption');
                              }
                            }}
                            style={{ 
                              padding: '5px 10px', 
                              backgroundColor: '#52c41a', 
                              color: 'white', 
                              border: 'none', 
                              borderRadius: '4px', 
                              cursor: 'pointer', 
                              fontSize: '11px' 
                            }}
                          >
                            Decrypt Message
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          }}
        />
      )}
    />
  );
}