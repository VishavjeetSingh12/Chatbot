import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Volume2, VolumeX, Phone, PhoneOff } from 'lucide-react';
import { generateResponse } from '../utils/responseGenerator';

const VoiceInterface = () => {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [response, setResponse] = useState('');
  const [conversationLog, setConversationLog] = useState([]);
  const [isCallActive, setIsCallActive] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  
  const recognitionRef = useRef(null);
  const synthesisRef = useRef(null);

  // Initialize speech recognition and synthesis
  useEffect(() => {
    // Check browser support
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'en-IN'; // Indian English
      
      recognitionRef.current.onresult = handleSpeechResult;
      recognitionRef.current.onerror = handleSpeechError;
      recognitionRef.current.onend = handleSpeechEnd;
    }

    // Initialize speech synthesis
    synthesisRef.current = window.speechSynthesis;

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      if (synthesisRef.current) {
        synthesisRef.current.cancel();
      }
    };
  }, []);

  // Handle speech recognition result
  const handleSpeechResult = (event) => {
    const current = event.resultIndex;
    const transcriptText = event.results[current][0].transcript;
    
    if (event.results[current].isFinal) {
      setTranscript(transcriptText);
      processVoiceCommand(transcriptText);
    } else {
      setTranscript(transcriptText + '...');
    }
  };

  // Handle speech recognition error
  const handleSpeechError = (event) => {
    console.error('Speech recognition error:', event.error);
    setIsListening(false);
    
    let errorMessage = 'Sorry, I couldn\'t hear you properly.';
    if (event.error === 'no-speech') {
      errorMessage = 'No speech detected. Please try again.';
    } else if (event.error === 'not-allowed') {
      errorMessage = 'Microphone access denied. Please enable it in browser settings.';
    }
    
    speakText(errorMessage);
  };

  // Handle speech recognition end
  const handleSpeechEnd = () => {
    if (isCallActive && !isMuted) {
      // Automatically restart listening during an active call
      setTimeout(() => {
        startListening();
      }, 500);
    } else {
      setIsListening(false);
    }
  };

  // Start listening
  const startListening = () => {
    if (!recognitionRef.current) {
      alert('Speech recognition not supported in this browser. Please use Chrome or Edge.');
      return;
    }

    try {
      recognitionRef.current.start();
      setIsListening(true);
      setTranscript('Listening...');
    } catch (error) {
      console.error('Error starting speech recognition:', error);
    }
  };

  // Stop listening
  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    setIsListening(false);
  };

  // Process voice command
  const processVoiceCommand = async (command) => {
    setTranscript(command);
    
    // Add to conversation log
    const userEntry = {
      role: 'user',
      content: command,
      timestamp: new Date().toISOString()
    };
    setConversationLog(prev => [...prev, userEntry]);

    try {
      // Generate response
      const aiResponse = await generateResponse(command, conversationLog);
      
      // Clean response for speech (remove markdown and emojis)
      const cleanResponse = cleanTextForSpeech(aiResponse.content);
      
      setResponse(cleanResponse);
      
      // Add to conversation log
      const botEntry = {
        role: 'assistant',
        content: aiResponse.content,
        timestamp: new Date().toISOString()
      };
      setConversationLog(prev => [...prev, botEntry]);
      
      // Speak the response
      speakText(cleanResponse);
      
    } catch (error) {
      console.error('Error processing command:', error);
      const errorText = 'Sorry, I encountered an error. Please try again.';
      setResponse(errorText);
      speakText(errorText);
    }
  };

  // Clean text for speech synthesis
  const cleanTextForSpeech = (text) => {
    return text
      .replace(/[*#_~`]/g, '') // Remove markdown
      .replace(/[\u{1F300}-\u{1F9FF}]/gu, '') // Remove emojis
      .replace(/\n+/g, '. ') // Replace newlines with pauses
      .replace(/₹/g, 'Rupees ') // Convert currency symbol
      .replace(/\s+/g, ' ') // Normalize spaces
      .trim();
  };

  // Text-to-speech
  const speakText = (text) => {
    if (!synthesisRef.current) return;

    // Cancel any ongoing speech
    synthesisRef.current.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-IN';
    utterance.rate = 0.9;
    utterance.pitch = 1;
    utterance.volume = 1;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    synthesisRef.current.speak(utterance);
  };

  // Stop speaking
  const stopSpeaking = () => {
    if (synthesisRef.current) {
      synthesisRef.current.cancel();
      setIsSpeaking(false);
    }
  };

  // Toggle call
  const toggleCall = () => {
    if (isCallActive) {
      // End call
      stopListening();
      stopSpeaking();
      setIsCallActive(false);
      setTranscript('');
      setResponse('');
      speakText('Call ended. Thank you for using Credit Card Assistant.');
    } else {
      // Start call
      setIsCallActive(true);
      const greeting = 'Hello! Welcome to Credit Card Assistant. How can I help you today?';
      setResponse(greeting);
      speakText(greeting);
      setTimeout(() => {
        startListening();
      }, 3000);
    }
  };

  // Toggle mute
  const toggleMute = () => {
    if (isMuted) {
      setIsMuted(false);
      startListening();
    } else {
      setIsMuted(true);
      stopListening();
    }
  };

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-purple-50 to-pink-100">
      {/* Header */}
      <div className="bg-white px-6 py-4 border-b">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-gray-800">Voice Assistant</h2>
            <p className="text-sm text-gray-500">
              {isCallActive ? 'Call Active' : 'Start a voice call'}
            </p>
          </div>
          <div className={`px-4 py-2 rounded-full ${
            isCallActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
          }`}>
            {isCallActive ? '🟢 Active' : '⚫ Inactive'}
          </div>
        </div>
      </div>

      {/* Voice Visualizer */}
      <div className="flex-1 flex flex-col items-center justify-center p-8">
        {/* Status Display */}
        <div className="text-center mb-8">
          {isListening && (
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-red-600 font-medium">Listening...</span>
            </div>
          )}
          
          {isSpeaking && (
            <div className="flex items-center justify-center gap-2 mb-4">
              <Volume2 className="w-5 h-5 text-blue-600 animate-pulse" />
              <span className="text-blue-600 font-medium">Speaking...</span>
            </div>
          )}
        </div>

        {/* Voice Animation Circle */}
        <div className={`relative w-64 h-64 rounded-full mb-8 flex items-center justify-center ${
          isListening 
            ? 'bg-red-500 shadow-lg shadow-red-300 animate-pulse' 
            : isSpeaking
            ? 'bg-blue-500 shadow-lg shadow-blue-300 animate-pulse'
            : 'bg-purple-500 shadow-lg shadow-purple-300'
        }`}>
          <div className="absolute inset-4 rounded-full bg-white/20"></div>
          <div className="absolute inset-8 rounded-full bg-white/20"></div>
          {isListening ? (
            <Mic className="w-24 h-24 text-white" />
          ) : isSpeaking ? (
            <Volume2 className="w-24 h-24 text-white" />
          ) : (
            <Phone className="w-24 h-24 text-white" />
          )}
        </div>

        {/* Transcript Display */}
        {transcript && (
          <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg p-6 mb-4">
            <div className="text-sm text-gray-500 mb-2">You said:</div>
            <div className="text-lg text-gray-800">{transcript}</div>
          </div>
        )}

        {/* Response Display */}
        {response && (
          <div className="w-full max-w-2xl bg-purple-50 rounded-2xl shadow-lg p-6 border border-purple-200">
            <div className="text-sm text-purple-600 mb-2">Assistant:</div>
            <div className="text-lg text-gray-800 whitespace-pre-line">{response}</div>
          </div>
        )}
      </div>

      {/* Control Panel */}
      <div className="bg-white px-6 py-6 border-t">
        <div className="flex items-center justify-center gap-4">
          {/* Mute/Unmute Button */}
          {isCallActive && (
            <button
              onClick={toggleMute}
              className={`p-4 rounded-full ${
                isMuted ? 'bg-yellow-500' : 'bg-gray-200'
              } hover:opacity-80 transition-all`}
              title={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted ? (
                <MicOff className="w-6 h-6 text-white" />
              ) : (
                <Mic className="w-6 h-6 text-gray-700" />
              )}
            </button>
          )}

          {/* Main Call Button */}
          <button
            onClick={toggleCall}
            className={`p-6 rounded-full ${
              isCallActive 
                ? 'bg-red-500 hover:bg-red-600' 
                : 'bg-green-500 hover:bg-green-600'
            } shadow-lg transition-all`}
            title={isCallActive ? 'End Call' : 'Start Call'}
          >
            {isCallActive ? (
              <PhoneOff className="w-8 h-8 text-white" />
            ) : (
              <Phone className="w-8 h-8 text-white" />
            )}
          </button>

          {/* Stop Speaking Button */}
          {isSpeaking && (
            <button
              onClick={stopSpeaking}
              className="p-4 rounded-full bg-blue-500 hover:bg-blue-600 transition-all"
              title="Stop Speaking"
            >
              <VolumeX className="w-6 h-6 text-white" />
            </button>
          )}
        </div>

        <div className="text-center mt-4 text-sm text-gray-600">
          {!isCallActive && (
            <p>🎙️ Click the green button to start a voice call</p>
          )}
          {isCallActive && !isListening && !isSpeaking && (
            <p>💬 Speak your query now</p>
          )}
        </div>
      </div>

      {/* Conversation Log */}
      {conversationLog.length > 0 && (
        <div className="bg-gray-50 px-6 py-4 border-t max-h-48 overflow-y-auto">
          <div className="text-xs font-semibold text-gray-500 mb-2">CONVERSATION LOG</div>
          {conversationLog.slice(-5).map((entry, idx) => (
            <div 
              key={idx} 
              className={`text-xs mb-2 ${
                entry.role === 'user' ? 'text-indigo-600' : 'text-purple-600'
              }`}
            >
              <span className="font-semibold">
                {entry.role === 'user' ? '👤 You: ' : '🤖 Assistant: '}
              </span>
              {entry.content.substring(0, 100)}
              {entry.content.length > 100 && '...'}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default VoiceInterface;