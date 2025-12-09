import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Plus } from 'lucide-react';

// Import Components and Logic
import ChatMessage from '../../components/chat/ChatMessage';
import ChatInput from '../../components/chat/ChatInput';
import generateResponse from '../../utils/responseLogic';
import aiService from '../../services/aiService';

const AiChat = () => {
  // Data State
  const [sessions, setSessions] = useState([]);
  const [activeSessionId, setActiveSessionId] = useState(null);
  const [messages, setMessages] = useState([]);
  
  // UI State
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // 1. Load Session History from Backend on Mount
  useEffect(() => {
    loadSessions();
  }, []);

  // 2. Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Fetch list of previous chats
  const loadSessions = async () => {
    try {
      const data = await aiService.getSessions();
      setSessions(data);
    } catch (err) {
      console.error("Error loading sessions:", err);
    }
  };

  // Switch to a different chat
  const handleSelectSession = async (sessionId) => {
    setActiveSessionId(sessionId);
    try {
      const history = await aiService.getHistory(sessionId);
      setMessages(history);
    } catch (err) {
      console.error("Error loading history:", err);
    }
  };

  // Create a new blank chat
  const handleNewChat = async () => {
    try {
      const newSession = await aiService.createSession(`Strategy Chat ${sessions.length + 1}`);
      setSessions([newSession, ...sessions]);
      setActiveSessionId(newSession._id);
      setMessages([]);
    } catch (err) {
      console.error("Error creating session:", err);
    }
  };

  // --- CORE LOGIC: Save to DB & Get AI Response ---
  const handleSendMessage = async (text) => {
    // A. Ensure Active Session
    let sessionId = activeSessionId;
    if (!sessionId) {
      const newSession = await aiService.createSession('New Strategy Chat');
      setSessions([newSession, ...sessions]);
      sessionId = newSession._id;
      setActiveSessionId(sessionId);
    }

    // B. UI: Show User Message Immediately
    const userMsgOptimistic = { content: text, sender: 'USER', createdAt: new Date() };
    setMessages(prev => [...prev, userMsgOptimistic]);
    setIsTyping(true);

    try {
      // C. Backend: Save User Message
      await aiService.sendMessage({ sessionId, sender: 'USER', content: text });

      // D. Logic: Generate AI Response
      const botResponseText = await generateResponse(text);

      // E. Backend: Save AI Response (CRITICAL for history)
      await aiService.sendMessage({ sessionId, sender: 'AI', content: botResponseText });

      // F. UI: Show AI Message
      const botMsgOptimistic = { content: botResponseText, sender: 'AI', createdAt: new Date() };
      setMessages(prev => [...prev, botMsgOptimistic]);

    } catch (error) {
      console.error("Error in chat flow:", error);
    } finally {
      setIsTyping(false);
    }
  };

  const suggestions = ["How do I start?", "Financial advice", "Marketing tips", "How to hire?"];

  return (
    <div className="flex h-[calc(100vh-64px)] bg-gray-900 font-sans overflow-hidden">
      
      {/* --- LEFT SIDEBAR (History) --- */}
      <aside className="w-64 bg-gray-800 border-r border-gray-700 hidden md:flex flex-col">
        <div className="p-4 border-b border-gray-700">
          <button 
            onClick={handleNewChat}
            className="w-full flex items-center justify-center gap-2 bg-cyan-600 hover:bg-cyan-500 text-white py-3 rounded-lg transition font-medium shadow-lg"
          >
            <Plus className="w-4 h-4" /> New Chat
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {sessions.length === 0 && <p className="text-gray-500 text-center text-sm mt-4">No history yet</p>}
          {sessions.map(session => (
            <button
              key={session._id}
              onClick={() => handleSelectSession(session._id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition text-left ${
                activeSessionId === session._id 
                  ? 'bg-gray-700 text-white shadow-inner' 
                  : 'text-gray-400 hover:bg-gray-700/50 hover:text-gray-200'
              }`}
            >
              <MessageSquare className="w-4 h-4 opacity-70" />
              <span className="truncate">{session.title}</span>
            </button>
          ))}
        </div>
      </aside>

      {/* --- RIGHT CHAT AREA --- */}
      <div className="flex-1 flex flex-col relative bg-gray-900">
        
        {/* Ambient Glow */}
        <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-cyan-900/10 to-transparent pointer-events-none" />

        {/* Messages Feed */}
        <div className="flex-1 overflow-y-auto p-4 pb-28 scrollbar-thin scrollbar-thumb-gray-700">
          <div className="max-w-4xl mx-auto">
            
            {/* Empty State */}
            {messages.length === 0 && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center justify-center h-[50vh] text-center space-y-6 mt-10"
              >
                <div className="w-20 h-20 bg-gray-800 rounded-2xl flex items-center justify-center shadow-2xl border border-gray-700">
                  <span className="text-4xl">💡</span>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white mb-2">Business Strategy Hub</h2>
                  <p className="text-gray-400 max-w-md mx-auto">
                    Trained on real-world business principles. Ask about strategy, finance, operations, or marketing.
                  </p>
                </div>
                <div className="flex flex-wrap justify-center gap-3 mt-4 z-10">
                  {suggestions.map((text, i) => (
                    <button
                      key={i}
                      onClick={() => handleSendMessage(text)}
                      className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-full text-sm text-cyan-400 hover:border-cyan-500/50 hover:bg-gray-700 transition-all cursor-pointer"
                    >
                      {text}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Chat History */}
            <AnimatePresence>
              {messages.map((msg, index) => (
                <ChatMessage key={index} message={msg} />
              ))}
            </AnimatePresence>

            {/* Typing Indicator */}
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="flex items-center gap-2 mt-2 ml-2"
              >
                <div className="bg-gray-800 px-4 py-3 rounded-2xl rounded-bl-none border border-gray-700 flex gap-1.5 items-center shadow-md">
                  <motion.div className="w-2 h-2 bg-cyan-500 rounded-full" animate={{ y: [0, -5, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0 }} />
                  <motion.div className="w-2 h-2 bg-cyan-500 rounded-full" animate={{ y: [0, -5, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }} />
                  <motion.div className="w-2 h-2 bg-cyan-500 rounded-full" animate={{ y: [0, -5, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }} />
                </div>
                <span className="text-xs text-gray-500 font-medium">Thinking...</span>
              </motion.div>
            )}
            
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input Bar */}
        <ChatInput onSendMessage={handleSendMessage} disabled={isTyping} />
      </div>
    </div>
  );
};

export default AiChat;