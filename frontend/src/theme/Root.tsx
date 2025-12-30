import React from 'react';
import ChatBot from '../components/ChatBot';

// Default implementation, that you can customize
export default function Root({children}: {children: React.ReactNode}) {
  return (
    <>
      {children}
      <ChatBot />
    </>
  );
}
