import React, { useState } from 'react';
import { CreditCard, MessageSquare, Phone, Github, Linkedin, Mail } from 'lucide-react';
import ChatInterface from './components/ChatInterface';
import VoiceInterface from './components/VoiceInterface';

function App() {
  const [mode, setMode] = useState('chat'); // 'chat' or 'voice'

  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-md px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-indigo-600 to-purple-600 p-2 rounded-lg">
            <CreditCard className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-800">Credit Card Assistant</h1>
            <p className="text-sm text-gray-500">Powered by GenAI • FPL Technologies</p>
          </div>
        </div>
        
        {/* Mode Toggle */}
        <div className="flex gap-2 bg-gray-100 p-1 rounded-lg">
          <button
            onClick={() => setMode('chat')}
            className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all ${
              mode === 'chat' 
                ? 'bg-white text-indigo-600 shadow-sm' 
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span className="font-medium">Chat</span>
          </button>
          <button
            onClick={() => setMode('voice')}
            className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all ${
              mode === 'voice' 
                ? 'bg-white text-purple-600 shadow-sm' 
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            <Phone className="w-4 h-4" />
            <span className="font-medium">Voice</span>
          </button>
        </div>

        {/* Social Links */}
        <div className="flex gap-3">
          <a
            href="https://github.com/yourusername/credit-card-assistant"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            title="View on GitHub"
          >
            <Github className="w-5 h-5 text-gray-600" />
          </a>
          <a
            href="https://linkedin.com/in/yourprofile"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            title="LinkedIn Profile"
          >
            <Linkedin className="w-5 h-5 text-gray-600" />
          </a>
          <a
            href="mailto:your.email@example.com"
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            title="Email"
          >
            <Mail className="w-5 h-5 text-gray-600" />
          </a>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-hidden">
        {mode === 'chat' ? <ChatInterface /> : <VoiceInterface />}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t px-6 py-3">
        <div className="flex items-center justify-between text-xs text-gray-500">
          <div className="flex items-center gap-4">
            <span>© 2024 Credit Card Assistant</span>
            <span>•</span>
            <span>Product Manager Intern Assignment</span>
            <span>•</span>
            <span>FPL Technologies (OneCard)</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-gray-700">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-gray-700">Terms of Service</a>
            <span>•</span>
            <span className="text-green-600 font-medium">🟢 System Online</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;