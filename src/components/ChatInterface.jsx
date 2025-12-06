import React, { useState, useEffect, useRef } from 'react';
import { Send, CreditCard, DollarSign, FileText, AlertCircle } from 'lucide-react';
import { generateResponse } from '../utils/responseGenerator';

const ChatInterface = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const messagesEndRef = useRef(null);

  // Quick action buttons
  const quickActions = [
    { 
      label: "Check Balance", 
      icon: CreditCard, 
      query: "What's my balance?",
      color: "bg-blue-50 text-blue-700 hover:bg-blue-100"
    },
    { 
      label: "Recent Transactions", 
      icon: DollarSign, 
      query: "Show recent transactions",
      color: "bg-green-50 text-green-700 hover:bg-green-100"
    },
    { 
      label: "Block Card", 
      icon: AlertCircle, 
      query: "Block my card",
      color: "bg-red-50 text-red-700 hover:bg-red-100"
    },
    { 
      label: "Convert to EMI", 
      icon: FileText, 
      query: "Convert to EMI",
      color: "bg-purple-50 text-purple-700 hover:bg-purple-100"
    }
  ];

  // Initialize with welcome message
  useEffect(() => {
    setMessages([{
      role: 'assistant',
      content: "👋 Hello! I'm your Credit Card Assistant. I can help you with account queries, transactions, payments, and more. How can I assist you today?",
      type: 'info',
      timestamp: new Date().toISOString()
    }]);
  }, []);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Handle message send
  const handleSend = async () => {
    if (!input.trim() || isProcessing) return;
    
    const userMsg = { 
      role: 'user', 
      content: input,
      timestamp: new Date().toISOString()
    };
    
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsProcessing(true);
    
    try {
      const response = await generateResponse(input, messages);
      const botMsg = { 
        role: 'assistant', 
        content: response.content, 
        type: response.type,
        action: response.action,
        category: response.category,
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      console.error('Error generating response:', error);
      const errorMsg = { 
        role: 'assistant', 
        content: '❌ Sorry, something went wrong. Please try again or contact support at 1800-XXX-XXXX.',
        type: 'error',
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, errorMsg]);
    }
    
    setIsProcessing(false);
  };

  // Handle quick action click
  const handleQuickAction = (query) => {
    setInput(query);
  };

  // Handle Enter key press
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Render message with proper formatting
  const renderMessage = (msg) => {
    const isUser = msg.role === 'user';
    const isAction = msg.type === 'action';
    const isError = msg.type === 'error';
    
    return (
      <div 
        key={msg.timestamp} 
        className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
      >
        <div className={`max-w-[75%] rounded-2xl px-4 py-3 ${
          isUser 
            ? 'bg-indigo-600 text-white' 
            : isAction
            ? 'bg-green-50 text-gray-800 border border-green-200'
            : isError
            ? 'bg-red-50 text-gray-800 border border-red-200'
            : 'bg-white text-gray-800 shadow-sm'
        }`}>
          <div className="whitespace-pre-line text-sm leading-relaxed">
            {msg.content}
          </div>
          {!isUser && (
            <div className="text-xs opacity-50 mt-2">
              {new Date(msg.timestamp).toLocaleTimeString()}
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Quick Actions Bar */}
      <div className="bg-white px-6 py-3 border-b overflow-x-auto">
        <div className="flex gap-2">
          {quickActions.map((action, idx) => (
            <button
              key={idx}
              onClick={() => handleQuickAction(action.query)}
              disabled={isProcessing}
              className={`flex items-center gap-2 px-4 py-2 ${action.color} rounded-lg whitespace-nowrap text-sm font-medium transition-all disabled:opacity-50`}
            >
              <action.icon className="w-4 h-4" />
              {action.label}
            </button>
          ))}
        </div>
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
        {messages.map((msg) => renderMessage(msg))}
        
        {/* Processing Indicator */}
        {isProcessing && (
          <div className="flex justify-start">
            <div className="bg-white rounded-2xl px-4 py-3 shadow-sm">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                <div className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="bg-white px-6 py-4 border-t">
        <div className="flex gap-2 items-center">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message..."
            className="flex-1 px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-600 text-sm"
            disabled={isProcessing}
          />
          
          <button
            onClick={handleSend}
            disabled={!input.trim() || isProcessing}
            className="p-3 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            title="Send message"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
        
        <div className="text-xs text-gray-500 mt-2 text-center">
          💡 Tip: Ask about balance, transactions, payments, or report issues
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;