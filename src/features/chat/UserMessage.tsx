import React from 'react';
import { UserMessage as UserMessageType } from '../../lib/types';

interface UserMessageProps {
  message: UserMessageType;
}

export const UserMessage: React.FC<UserMessageProps> = ({ message }) => {
  return (
    <div className="flex justify-end">
      <div className="max-w-2xl bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-2xl rounded-br-md px-6 py-4 shadow-lg">
        <p className="text-sm leading-relaxed">{message.content}</p>
        <p className="text-xs text-pink-100 mt-2">
          {message.timestamp.toLocaleTimeString('fr-FR', { 
            hour: '2-digit', 
            minute: '2-digit' 
          })}
        </p>
      </div>
    </div>
  );
};