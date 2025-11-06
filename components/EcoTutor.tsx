// Add types for the Web Speech API to fix TypeScript errors.
// These are not available in standard DOM typings.
interface SpeechRecognitionResult {
  isFinal: boolean;
  [index: number]: SpeechRecognitionAlternative;
  length: number;
}

interface SpeechRecognitionResultList {
  [index: number]: SpeechRecognitionResult;
  length: number;
}

interface SpeechRecognitionEvent extends Event {
  resultIndex: number;
  results: SpeechRecognitionResultList;
}

interface SpeechRecognitionAlternative {
  transcript: string;
  confidence: number;
}

interface SpeechRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start(): void;
  stop(): void;
  onstart: () => void;
  onend: () => void;
  onerror: (event: { error: string }) => void;
  onresult: (event: SpeechRecognitionEvent) => void;
}

declare global {
  interface Window {
    SpeechRecognition: { new(): SpeechRecognition; };
    webkitSpeechRecognition: { new(): SpeechRecognition; };
  }
}

import React, { useState, useRef, useEffect } from 'react';
import type { ChatMessage } from '../types';
import { getEcoTutorResponse } from '../services/geminiService';
import { MicrophoneIcon, UserAvatarIcon, AiAvatarIcon, ClipboardIcon, CheckIcon } from './icons/ChatIcons';

const EcoTutor: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      text: "Hello! I'm your Eco-AI Tutor. Ask me anything about sustainability, climate change, or how to live a greener life!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [copiedMessageIndex, setCopiedMessageIndex] = useState<number | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<SpeechRecognition | null>(null);

  // Check for browser support
  const isSpeechRecognitionSupported = 'SpeechRecognition' in window || 'webkitSpeechRecognition' in window;

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (!isSpeechRecognitionSupported) return;

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    recognitionRef.current = new SpeechRecognition();
    const recognition = recognitionRef.current;
    
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      setIsListening(false);
    };

    recognition.onresult = (event) => {
      let interimTranscript = '';
      let finalTranscript = '';

      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          finalTranscript += event.results[i][0].transcript;
        } else {
          interimTranscript += event.results[i][0].transcript;
        }
      }
      setInput(input + finalTranscript + interimTranscript);
    };

    return () => {
      recognition.stop();
    };
  }, [isSpeechRecognitionSupported, input]);

  const handleListen = () => {
    if (isListening) {
      recognitionRef.current?.stop();
    } else {
      setInput('');
      recognitionRef.current?.start();
    }
  };
  
  const handleCopy = (textToCopy: string, index: number) => {
    if (copiedMessageIndex === index) return;
    navigator.clipboard.writeText(textToCopy).then(() => {
        setCopiedMessageIndex(index);
        setTimeout(() => {
            setCopiedMessageIndex(null);
        }, 2000); // Reset icon after 2 seconds
    }).catch(err => {
        console.error('Failed to copy text:', err);
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    // Stop listening if user submits while recording
    if (isListening) {
      recognitionRef.current?.stop();
    }
    
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const userMessage: ChatMessage = { role: 'user', text: input, timestamp };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const modelResponse = await getEcoTutorResponse(messages, input);
      const modelMessage: ChatMessage = { role: 'model', text: modelResponse, timestamp };
      setMessages((prev) => [...prev, modelMessage]);
    } catch (error) {
      let errorMessageText: string;
      if (!navigator.onLine) {
        errorMessageText = "You seem to be offline. Please check your internet connection and try again.";
      } else {
        errorMessageText = "I'm having a little trouble connecting to my knowledge base right now. Please try again in a moment.";
      }
      const errorMessage: ChatMessage = { role: 'model', text: errorMessageText, isError: true, timestamp };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 max-w-4xl mx-auto transition-colors duration-300">
      <div className="h-[60vh] overflow-y-auto pr-4 space-y-6 mb-4">
        {messages.map((msg, index) => (
          <div key={index} className={`flex items-end gap-2 animate-fade-in ${msg.role === 'user' ? 'justify-end flex-row-reverse' : 'justify-start'}`}>
            <div className="flex-shrink-0">
                {msg.role === 'user' ? <UserAvatarIcon /> : <AiAvatarIcon />}
            </div>
            <div className={`flex flex-col space-y-1 ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
              <div
                className={`relative group max-w-lg px-4 py-3 rounded-2xl transition-colors duration-300 ${
                  msg.role === 'user'
                    ? 'bg-green-600 text-white rounded-br-none'
                    : msg.isError
                      ? 'bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-300 rounded-bl-none'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-bl-none'
                }`}
              >
                {msg.text}
                 {msg.role === 'model' && !msg.isError && (
                    <button
                        onClick={() => handleCopy(msg.text, index)}
                        className="absolute top-1.5 right-1.5 p-1.5 rounded-full bg-gray-200/50 dark:bg-gray-800/50 text-gray-500 dark:text-gray-400 opacity-0 group-hover:opacity-100 focus:opacity-100 hover:bg-gray-300/70 dark:hover:bg-gray-600/70 transition-all duration-200"
                        aria-label="Copy message"
                    >
                        {copiedMessageIndex === index ? <CheckIcon /> : <ClipboardIcon />}
                    </button>
                )}
              </div>
              <span className="text-xs text-gray-400 dark:text-gray-500 px-1">{msg.timestamp}</span>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex items-end gap-2 justify-start animate-fade-in">
             <div className="flex-shrink-0"><AiAvatarIcon /></div>
            <div className="max-w-lg px-4 py-3 rounded-2xl bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-bl-none">
                <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse delay-150"></div>
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse delay-300"></div>
                </div>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>
      <form onSubmit={handleSubmit} className="flex items-center space-x-2 sm:space-x-4">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={isListening ? "Listening..." : "Ask about eco-friendly habits..."}
          className="flex-grow p-3 border border-gray-300 dark:border-gray-600 rounded-full focus:outline-none focus:ring-2 focus:ring-green-500 bg-white dark:bg-gray-700 dark:text-white transition-colors duration-300"
          disabled={isLoading}
        />
         {isSpeechRecognitionSupported && (
            <button
                type="button"
                onClick={handleListen}
                className={`flex-shrink-0 p-3 rounded-full transition-colors duration-300 ${
                    isListening
                        ? 'bg-green-600 text-white animate-pulse'
                        : 'bg-gray-200 dark:bg-gray-600 text-gray-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-500'
                }`}
                aria-label={isListening ? 'Stop listening' : 'Start listening'}
            >
                <MicrophoneIcon />
            </button>
        )}
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          className="bg-green-600 text-white px-4 sm:px-6 py-3 rounded-full font-semibold hover:bg-green-700 disabled:bg-green-300 disabled:cursor-not-allowed transition-colors duration-300"
        >
          Send
        </button>
      </form>
    </div>
  );
};

export default EcoTutor;