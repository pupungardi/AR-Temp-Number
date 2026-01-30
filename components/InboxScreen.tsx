
import React from 'react';
import { Message } from '../types.ts';

interface InboxScreenProps {
  messages: Message[];
}

const MessageCard: React.FC<{ message: Message }> = ({ message }) => {
  const senderInitial = message.sender.charAt(0).toUpperCase();
  return (
    <div className="bg-[--surface] p-4 rounded-[--radius-md] shadow-sm shadow-slate-200/50 flex gap-4 items-start">
      <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-500 flex items-center justify-center font-bold flex-shrink-0">
        {senderInitial}
      </div>
      <div className="flex-grow">
        <div className="flex justify-between items-center">
          <p className="font-bold text-sm text-[--text-main]">{message.sender}</p>
          <p className="text-xs text-[--text-sub]">{message.time}</p>
        </div>
        <p className="text-sm text-[--text-sub] mt-1">{message.body}</p>
        {message.isOTP && (
          <div className="mt-3 inline-block bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded">
            OTP Detected
          </div>
        )}
      </div>
    </div>
  );
};

const InboxScreen: React.FC<InboxScreenProps> = ({ messages }) => {
  if (messages.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[calc(100vh-var(--header-height)-var(--nav-height))] text-center fade-in">
        <i className="fa-regular fa-envelope-open text-6xl text-slate-300 mb-6"></i>
        <h2 className="text-xl font-bold text-[--text-main]">Your Inbox is Empty</h2>
        <p className="text-[--text-sub] mt-2 max-w-xs">Messages from your secure number will appear here.</p>
      </div>
    );
  }

  return (
    <div className="py-6 space-y-4 fade-in">
      {messages.map((msg) => (
        <MessageCard key={msg.id} message={msg} />
      ))}
    </div>
  );
};

export default InboxScreen;
