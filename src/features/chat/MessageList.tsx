import React, { useEffect, useRef } from 'react';
import { Message } from '../../lib/types';
import { UserMessage } from './UserMessage';
import { AIMessage } from './AIMessage';
import { CandidateResults } from './CandidateResults';

interface MessageListProps {
  messages: Message[];
}

export const MessageList: React.FC<MessageListProps> = ({ messages }) => {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="h-full overflow-y-auto p-6 space-y-6">
      {messages.map((message) => {
        switch (message.type) {
          case 'user':
            return <UserMessage key={message.id} message={message} />;
          case 'ai':
            return <AIMessage key={message.id} message={message} />;
          case 'candidate-results':
            return <CandidateResults key={message.id} results={message} />;
          default:
            return null;
        }
      })}
      <div ref={bottomRef} />
    </div>
  );
};