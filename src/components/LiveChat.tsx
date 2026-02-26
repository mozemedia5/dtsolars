import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { branches } from '@/data/branches';
import type { ChatMessage } from '@/types';

interface LiveChatProps {
  onClose: () => void;
}

const LiveChat: React.FC<LiveChatProps> = ({ onClose }) => {
  const { user, isAuthenticated } = useAuth();
  const [selectedBranch, setSelectedBranch] = useState(branches[0].id);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      chatId: 'chat-1',
      senderId: 'agent',
      senderName: 'DT Support',
      senderRole: 'agent',
      content: `Hello! Welcome to DT Solar & CCTV Cameras. How can I help you today?`,
      timestamp: new Date().toISOString(),
      isRead: true
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const newMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      chatId: 'chat-1',
      senderId: user?.id || 'guest',
      senderName: user?.name || 'Guest',
      senderRole: 'user',
      content: inputMessage.trim(),
      timestamp: new Date().toISOString(),
      isRead: false
    };

    setMessages(prev => [...prev, newMessage]);
    setInputMessage('');

    // Simulate agent typing
    setIsTyping(true);
    
    // Simulate agent response
    setTimeout(() => {
      setIsTyping(false);
      const branch = branches.find(b => b.id === selectedBranch);
      const responses = [
        `Thank you for your message! Our ${branch?.name} team will assist you shortly.`,
        'We\'d be happy to help! Could you provide more details about what you\'re looking for?',
        'Great question! We have various options available. Would you like to schedule a consultation?',
        'You can also reach us directly at ' + branch?.phone + ' or WhatsApp ' + branch?.whatsapp,
        'Feel free to visit our showroom at ' + branch?.address + '. We\'re open Mon-Sat, 8am-6pm.'
      ];
      
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      
      const agentMessage: ChatMessage = {
        id: `msg-${Date.now()}-agent`,
        chatId: 'chat-1',
        senderId: 'agent',
        senderName: 'DT Support',
        senderRole: 'agent',
        content: randomResponse,
        timestamp: new Date().toISOString(),
        isRead: true
      };
      
      setMessages(prev => [...prev, agentMessage]);
    }, 2000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="fixed bottom-24 right-4 z-50 w-80 md:w-96 bg-dt-black-light border border-white/10 rounded-2xl shadow-2xl overflow-hidden">
      {/* Header */}
      <div className="bg-dt-lime p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-dt-black rounded-full flex items-center justify-center">
            <svg className="w-6 h-6 text-dt-lime" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </div>
          <div>
            <h3 className="font-semibold text-dt-black">Live Chat</h3>
            <p className="text-xs text-dt-black/70">We typically reply in minutes</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-1 hover:bg-dt-black/10 rounded transition-colors"
        >
          <svg className="w-5 h-5 text-dt-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Branch Selector */}
      <div className="px-4 py-3 border-b border-white/10">
        <label className="text-xs text-dt-gray uppercase tracking-wider mb-2 block">
          Select Branch
        </label>
        <select
          value={selectedBranch}
          onChange={(e) => setSelectedBranch(e.target.value)}
          className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white text-sm focus:outline-none focus:border-dt-lime"
        >
          {branches.map(branch => (
            <option key={branch.id} value={branch.id} className="bg-dt-black">
              {branch.name}
            </option>
          ))}
        </select>
      </div>

      {/* Messages */}
      <div className="h-80 overflow-y-auto p-4 space-y-4 scrollbar-custom">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.senderRole === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                message.senderRole === 'user'
                  ? 'bg-dt-lime text-dt-black rounded-br-none'
                  : 'bg-white/10 text-white rounded-bl-none'
              }`}
            >
              <p className="text-sm">{message.content}</p>
              <span className={`text-xs mt-1 block ${
                message.senderRole === 'user' ? 'text-dt-black/60' : 'text-dt-gray'
              }`}>
                {formatTime(message.timestamp)}
              </span>
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white/10 rounded-2xl rounded-bl-none px-4 py-3">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-dt-gray rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                <span className="w-2 h-2 bg-dt-gray rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                <span className="w-2 h-2 bg-dt-gray rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-white/10">
        {!isAuthenticated && (
          <div className="mb-3 p-2 bg-dt-lime/10 rounded-lg text-center">
            <p className="text-xs text-dt-lime">
              <a href="/login" className="underline">Login</a> for better support tracking
            </p>
          </div>
        )}
        
        <div className="flex gap-2">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message..."
            className="flex-1 px-4 py-2 bg-white/5 border border-white/20 rounded-full text-white text-sm placeholder:text-dt-gray focus:outline-none focus:border-dt-lime"
          />
          <button
            onClick={handleSendMessage}
            disabled={!inputMessage.trim()}
            className="w-10 h-10 bg-dt-lime rounded-full flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:bg-dt-lime-dark transition-colors"
          >
            <svg className="w-5 h-5 text-dt-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </div>
        
        {/* Quick Actions */}
        <div className="flex gap-2 mt-3 overflow-x-auto scrollbar-hide">
          <button
            onClick={() => setInputMessage('I want to request a quote')}
            className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-white/80 whitespace-nowrap hover:bg-white/10 transition-colors"
          >
            Request quote
          </button>
          <button
            onClick={() => setInputMessage('What are your branch hours?')}
            className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-white/80 whitespace-nowrap hover:bg-white/10 transition-colors"
          >
            Branch hours
          </button>
          <button
            onClick={() => setInputMessage('I need installation service')}
            className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-white/80 whitespace-nowrap hover:bg-white/10 transition-colors"
          >
            Installation
          </button>
        </div>
      </div>
    </div>
  );
};

export default LiveChat;
